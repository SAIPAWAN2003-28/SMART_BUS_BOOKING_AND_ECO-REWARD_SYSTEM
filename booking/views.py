from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from .models import Bus, Booking, Payment
from datetime import datetime
import uuid


@api_view(['GET'])
@permission_classes([AllowAny])
def get_buses(request):
    source = request.query_params.get('source', '').strip()
    destination = request.query_params.get('destination', '').strip()
    date = request.query_params.get('date', '').strip()
    bus_type = request.query_params.get('bus_type', '').strip()
    min_price = request.query_params.get('min_price')
    max_price = request.query_params.get('max_price')

    qs = Bus.objects.filter(is_active=True)
    if source:
        qs = qs.filter(source__icontains=source)
    if destination:
        qs = qs.filter(destination__icontains=destination)
    if bus_type:
        qs = qs.filter(bus_type=bus_type)
    if min_price:
        try:
            qs = qs.filter(price__gte=float(min_price))
        except ValueError:
            pass
    if max_price:
        try:
            qs = qs.filter(price__lte=float(max_price))
        except ValueError:
            pass

    buses = qs

    # Compute available seats per bus for the given date
    result = []
    for bus in buses:
        booked_seats = []
        if date:
            try:
                bookings = Booking.objects.filter(bus=bus, travel_date=date, status='confirmed')
                for b in bookings:
                    booked_seats.extend(b.seat_numbers)
            except Exception:
                pass
        available = bus.capacity - len(booked_seats)
        d = bus.to_dict()
        d['available_seats'] = max(available, 0)
        d['travel_date'] = date
        result.append(d)

    return Response({'buses': result, 'count': len(result)})


@api_view(['GET'])
@permission_classes([AllowAny])
def get_bus(request, bus_id):
    try:
        bus = Bus.objects.get(id=bus_id)
        return Response({'bus': bus.to_dict()})
    except Bus.DoesNotExist:
        return Response({'error': 'Bus not found'}, status=404)


@api_view(['GET'])
@permission_classes([AllowAny])
def get_seats(request, bus_id):
    """Return seat layout with availability for given date."""
    date = request.query_params.get('date', '')
    try:
        bus = Bus.objects.get(id=bus_id)
    except Bus.DoesNotExist:
        return Response({'error': 'Bus not found'}, status=404)

    bookings = Booking.objects.filter(bus=bus, travel_date=date, status='confirmed')
    booked_seats = []
    for b in bookings:
        booked_seats.extend(b.seat_numbers)

    # Generate seat layout
    seats = []
    rows = bus.capacity // 4
    for row in range(1, rows + 1):
        for col in ['A', 'B', 'C', 'D']:
            seat_num = f"{row}{col}"
            seats.append({
                'seat_number': seat_num,
                'is_booked': seat_num in booked_seats,
                'type': 'Window' if col in ['A', 'D'] else 'Aisle',
            })

    return Response({'seats': seats, 'booked_seats': booked_seats})


@api_view(['POST'])
def book_bus(request):
    if not request.user.is_authenticated:
        return Response({'error': 'Authentication required'}, status=401)

    data = request.data
    bus_id = data.get('bus_id')
    seat_numbers = data.get('seat_numbers', [])
    travel_date = data.get('travel_date', '')
    payment_method = data.get('payment_method', 'UPI')

    if not bus_id or not seat_numbers or not travel_date:
        return Response({'error': 'bus_id, seat_numbers, and travel_date are required.'}, status=400)

    try:
        bus = Bus.objects.get(id=bus_id)
    except Bus.DoesNotExist:
        return Response({'error': 'Bus not found'}, status=404)

    # Check seat availability
    existing = Booking.objects.filter(bus=bus, travel_date=travel_date, status='confirmed')
    already_booked = []
    for b in existing:
        already_booked.extend(b.seat_numbers)

    conflicts = [s for s in seat_numbers if s in already_booked]
    if conflicts:
        return Response({'error': f'Seats already booked: {conflicts}'}, status=400)

    total_price = bus.price * len(seat_numbers)
    booking_id = 'BK' + str(uuid.uuid4())[:12].upper()
    transaction_id = 'TXN' + str(uuid.uuid4())[:14].upper()

    booking = Booking.objects.create(
        user=request.user,
        bus=bus,
        bus_name=bus.bus_name,
        source=bus.source,
        destination=bus.destination,
        departure_time=bus.departure_time,
        travel_date=travel_date,
        seat_numbers=seat_numbers,
        total_price=total_price,
        payment_status=True,
        payment_method=payment_method,
        status='confirmed',
        booking_id=booking_id,
    )

    payment = Payment.objects.create(
        booking_id=booking_id,
        user=request.user,
        amount=total_price,
        payment_method=payment_method,
        status='success',
        transaction_id=transaction_id,
    )

    # Update rewards
    from rewards.models import Reward
    reward, created = Reward.objects.get_or_create(user=request.user)
    reward.points += 50 * len(seat_numbers)
    reward.total_trips += 1
    reward.update_badges()
    reward.save()

    return Response({
        'message': 'Booking confirmed!',
        'booking': booking.to_dict(),
        'payment': payment.to_dict(),
    }, status=201)


@api_view(['GET'])
def my_bookings(request):
    if not request.user.is_authenticated:
        return Response({'error': 'Authentication required'}, status=401)

    bookings = Booking.objects.filter(user=request.user).order_by('-booking_date')
    return Response({'bookings': [b.to_dict() for b in bookings]})


@api_view(['GET'])
def admin_bookings(request):
    """Admin: all bookings."""
    if not request.user.is_authenticated or request.user.role != 'admin':
        return Response({'error': 'Forbidden'}, status=403)

    bookings = Booking.objects.all().order_by('-booking_date')
    return Response({'bookings': [b.to_dict() for b in bookings]})


@api_view(['GET', 'POST'])
@permission_classes([AllowAny])
def admin_buses(request):
    """Admin: list or create buses."""
    if request.method == 'GET':
        buses = Bus.objects.all().order_by('bus_name')
        return Response({'buses': [b.to_dict() for b in buses]})

    # POST - create bus
    data = request.data
    bus = Bus.objects.create(
        bus_name=data.get('bus_name', ''),
        bus_number=data.get('bus_number', ''),
        bus_type=data.get('bus_type', 'AC Seater'),
        capacity=int(data.get('capacity', 40)),
        source=data.get('source', ''),
        destination=data.get('destination', ''),
        departure_time=data.get('departure_time', ''),
        arrival_time=data.get('arrival_time', ''),
        duration=data.get('duration', ''),
        price=float(data.get('price', 0)),
        rating=float(data.get('rating', 4.0)),
        amenities=data.get('amenities', []),
    )
    return Response({'bus': bus.to_dict()}, status=201)


@api_view(['PUT', 'DELETE'])
def admin_bus_detail(request, bus_id):
    """Admin: update or delete a bus."""
    if not request.user.is_authenticated or request.user.role != 'admin':
        return Response({'error': 'Forbidden'}, status=403)

    try:
        bus = Bus.objects.get(id=bus_id)
    except Bus.DoesNotExist:
        return Response({'error': 'Bus not found'}, status=404)

    if request.method == 'DELETE':
        bus.delete()
        return Response({'message': 'Deleted successfully'})

    # PUT - update bus
    data = request.data
    for field in ['bus_name', 'bus_number', 'bus_type', 'capacity', 'source', 'destination', 'departure_time', 'arrival_time', 'duration', 'price', 'rating']:
        if field in data:
            setattr(bus, field, data[field])
    if 'amenities' in data:
        bus.amenities = data['amenities']
    bus.save()
    return Response({'bus': bus.to_dict()})


@api_view(['PATCH', 'DELETE'])
def booking_detail(request, booking_id):
    """User: Modify or Cancel their booking."""
    if not request.user.is_authenticated:
        return Response({'error': 'Authentication required'}, status=401)

    try:
        booking = Booking.objects.get(id=booking_id)
    except Booking.DoesNotExist:
        return Response({'error': 'Booking not found'}, status=404)
        
    if booking.user != request.user:
        return Response({'error': 'Forbidden'}, status=403)

    if request.method == 'DELETE':
        booking.status = 'cancelled'
        booking.save()
        return Response({'message': 'Booking cancelled', 'id': booking.id})

    # PATCH - modify booking
    data = request.data
    if 'travel_date' in data:
        booking.travel_date = data['travel_date']
    if 'seat_numbers' in data:
        booking.seat_numbers = data['seat_numbers']
    booking.save()
    return Response({'message': 'Booking updated successfully', 'id': booking.id})
@api_view(['GET'])
@permission_classes([AllowAny])
def get_search_filters(request):
    sources = Bus.objects.filter(is_active=True).values_list('source', flat=True).distinct()
    destinations = Bus.objects.filter(is_active=True).values_list('destination', flat=True).distinct()
    bus_types = Bus.objects.filter(is_active=True).values_list('bus_type', flat=True).distinct()
    
    return Response({
        'sources': sorted(list(sources)),
        'destinations': sorted(list(destinations)),
        'bus_types': sorted(list(bus_types))
    })
