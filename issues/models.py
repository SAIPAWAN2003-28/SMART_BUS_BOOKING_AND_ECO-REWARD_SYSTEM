from django.db import models
from django.conf import settings
from django.utils import timezone

class Issue(models.Model):
    ISSUE_TYPES = [
        ('Bus Delay', 'Bus Delay'),
        ('Seat Issue', 'Seat Issue'),
        ('Driver Behavior', 'Driver Behavior'),
        ('Safety Concern', 'Safety Concern'),
        ('Other', 'Other'),
    ]
    STATUS_CHOICES = [
        ('open', 'Open'),
        ('in_progress', 'In Progress'),
        ('resolved', 'Resolved'),
        ('closed', 'Closed'),
        ('pending', 'Pending'),
    ]
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    passenger_name = models.CharField(max_length=200, blank=True, null=True)
    booking_id = models.CharField(max_length=50, blank=True, null=True)
    issue_type = models.CharField(max_length=50, choices=ISSUE_TYPES)
    description = models.TextField(max_length=2000)
    image_path = models.CharField(max_length=255, blank=True, null=True)
    status = models.CharField(max_length=20, default='open', choices=STATUS_CHOICES)
    admin_response = models.TextField(blank=True, null=True)
    created_at = models.DateTimeField(default=timezone.now)
    updated_at = models.DateTimeField(auto_now=timezone.now)

    def to_dict(self):
        return {
            'id': self.id,
            'user_id': self.user.id,
            'passenger_name': self.passenger_name,
            'booking_id': self.booking_id,
            'issue_type': self.issue_type,
            'description': self.description,
            'image_path': self.image_path,
            'status': self.status,
            'admin_response': self.admin_response,
            'created_at': self.created_at.isoformat(),
            'updated_at': self.updated_at.isoformat(),
        }
