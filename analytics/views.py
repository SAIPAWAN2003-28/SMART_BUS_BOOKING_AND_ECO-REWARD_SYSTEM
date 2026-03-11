from rest_framework.decorators import api_view
from rest_framework.response import Response
from booking.models import Booking
from django.utils import timezone
from datetime import timedelta
from collections import defaultdict


@api_view(['GET'])
def get_analytics(request):
    if not request.user.is_authenticated:
        return Response({'error': 'Authentication required'}, status=401)

    bookings = Booking.objects.filter(user=request.user, status='confirmed')

    # Trips per month (last 6 months)
    monthly_trips = defaultdict(int)
    for b in bookings:
        if b.booking_date:
            key = b.booking_date.strftime('%b %Y')
            monthly_trips[key] += 1

    # Labels for last 6 months
    months = []
    now = timezone.now()
    for i in range(5, -1, -1):
        # Rough estimation for months
        dt = now - timedelta(days=i * 30)
        months.append(dt.strftime('%b %Y'))

    trips_per_month = [monthly_trips.get(m, 0) for m in months]

    # Popular routes
    route_count = defaultdict(int)
    for b in bookings:
        if b.source and b.destination:
            route = f"{b.source} → {b.destination}"
            route_count[route] += 1

    popular_routes = sorted(route_count.items(), key=lambda x: x[1], reverse=True)[:5]

    # Carbon saved: assume avg 500km per trip, 0.12 kg CO2/km vs car 0.21  saving = 0.09 kg/km
    total_trips = bookings.count()
    carbon_saved_kg = total_trips * 500 * 0.09

    # Total distance (estimated)
    total_distance_km = total_trips * 500

    # Preferred travel days
    day_count = defaultdict(int)
    for b in bookings:
        if b.booking_date:
            day_count[b.booking_date.strftime('%A')] += 1

    preferred_days = sorted(day_count.items(), key=lambda x: x[1], reverse=True)

    return Response({
        'total_trips': total_trips,
        'monthly_labels': months,
        'trips_per_month': trips_per_month,
        'popular_routes': [{'route': r, 'count': c} for r, c in popular_routes],
        'carbon_saved_kg': round(carbon_saved_kg, 2),
        'total_distance_km': total_distance_km,
        'preferred_days': [{'day': d, 'count': c} for d, c in preferred_days],
    })


@api_view(['GET'])
def admin_analytics(request):
    """Admin-level analytics across all users."""
    if not request.user.is_authenticated or request.user.role != 'admin':
        return Response({'error': 'Forbidden'}, status=403)

    from accounts.models import User
    from issues.models import Issue

    total_users = User.objects.count()
    total_bookings = Booking.objects.count()
    total_issues = Issue.objects.count()
    open_issues = Issue.objects.filter(status__in=['open', 'pending']).count()

    monthly = defaultdict(int)
    for b in Booking.objects.all():
        if b.booking_date:
            key = b.booking_date.strftime('%b %Y')
            monthly[key] += 1

    months = []
    now = timezone.now()
    for i in range(5, -1, -1):
        dt = now - timedelta(days=i * 30)
        months.append(dt.strftime('%b %Y'))

    return Response({
        'total_users': total_users,
        'total_bookings': total_bookings,
        'total_issues': total_issues,
        'open_issues': open_issues,
        'monthly_labels': months,
        'bookings_per_month': [monthly.get(m, 0) for m in months],
    })
