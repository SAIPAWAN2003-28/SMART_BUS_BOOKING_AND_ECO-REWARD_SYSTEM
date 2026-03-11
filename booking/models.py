from django.db import models
from django.conf import settings
from django.utils import timezone

class Bus(models.Model):
    BUS_TYPES = [
        ('AC Sleeper', 'AC Sleeper'),
        ('Non-AC Sleeper', 'Non-AC Sleeper'),
        ('AC Seater', 'AC Seater'),
        ('Non-AC Seater', 'Non-AC Seater'),
        ('Volvo', 'Volvo'),
    ]
    bus_name = models.CharField(max_length=200)
    bus_number = models.CharField(max_length=50, unique=True)
    bus_type = models.CharField(max_length=50, choices=BUS_TYPES, default='AC Seater')
    capacity = models.IntegerField(default=40)
    source = models.CharField(max_length=100)
    destination = models.CharField(max_length=100)
    departure_time = models.CharField(max_length=20)  # "06:00 AM"
    arrival_time = models.CharField(max_length=20)    # "12:00 PM"
    duration = models.CharField(max_length=20, default='6h 0m')
    price = models.FloatField()
    rating = models.FloatField(default=4.0)
    amenities = models.JSONField(default=list)
    available_dates = models.JSONField(default=list)  # ["2024-03-15"]
    is_active = models.BooleanField(default=True)

    def __str__(self):
        return f"{self.bus_name} ({self.bus_number})"

    def to_dict(self):
        return {
            'id': self.id,
            'bus_name': self.bus_name,
            'bus_number': self.bus_number,
            'bus_type': self.bus_type,
            'capacity': self.capacity,
            'source': self.source,
            'destination': self.destination,
            'departure_time': self.departure_time,
            'arrival_time': self.arrival_time,
            'duration': self.duration,
            'price': self.price,
            'rating': self.rating,
            'amenities': self.amenities,
        }


class Booking(models.Model):
    STATUS_CHOICES = [
        ('confirmed', 'Confirmed'),
        ('cancelled', 'Cancelled'),
        ('pending', 'Pending'),
    ]
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    bus = models.ForeignKey(Bus, on_delete=models.CASCADE)
    bus_name = models.CharField(max_length=200, blank=True, null=True)
    source = models.CharField(max_length=100, blank=True, null=True)
    destination = models.CharField(max_length=100, blank=True, null=True)
    departure_time = models.CharField(max_length=20, blank=True, null=True)
    travel_date = models.CharField(max_length=20)
    seat_numbers = models.JSONField(default=list)
    total_price = models.FloatField(blank=True, null=True)
    payment_status = models.BooleanField(default=False)
    payment_method = models.CharField(max_length=50, blank=True, null=True)
    booking_date = models.DateTimeField(default=timezone.now)
    status = models.CharField(max_length=20, default='confirmed', choices=STATUS_CHOICES)
    booking_id = models.CharField(max_length=50, unique=True)

    def to_dict(self):
        return {
            'id': self.id,
            'booking_id': self.booking_id,
            'user_id': self.user.id,
            'bus_id': self.bus.id,
            'bus_name': self.bus_name,
            'source': self.source,
            'destination': self.destination,
            'departure_time': self.departure_time,
            'travel_date': self.travel_date,
            'seat_numbers': self.seat_numbers,
            'total_price': self.total_price,
            'payment_status': self.payment_status,
            'payment_method': self.payment_method,
            'booking_date': self.booking_date.isoformat() if self.booking_date else None,
            'status': self.status,
        }


class Payment(models.Model):
    METHODS = [('UPI', 'UPI'), ('Card', 'Card'), ('Net Banking', 'Net Banking')]
    STATUS = [('success', 'Success'), ('failed', 'Failed'), ('pending', 'Pending')]
    
    booking_id = models.CharField(max_length=50) # Reference to Booking.booking_id
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    amount = models.FloatField()
    payment_method = models.CharField(max_length=50, choices=METHODS)
    status = models.CharField(max_length=20, default='success', choices=STATUS)
    transaction_id = models.CharField(max_length=100, unique=True)
    created_at = models.DateTimeField(default=timezone.now)

    def to_dict(self):
        return {
            'id': self.id,
            'booking_id': self.booking_id,
            'amount': self.amount,
            'payment_method': self.payment_method,
            'status': self.status,
            'transaction_id': self.transaction_id,
            'created_at': self.created_at.isoformat(),
        }
