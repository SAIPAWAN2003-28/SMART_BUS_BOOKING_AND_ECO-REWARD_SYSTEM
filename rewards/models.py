from django.db import models
from django.conf import settings
from django.utils import timezone

class Coupon(models.Model):
    code = models.CharField(max_length=20, unique=True)
    title = models.CharField(max_length=100)
    points_required = models.IntegerField()
    discount_percent = models.IntegerField(default=0)
    flat_discount = models.IntegerField(default=0)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.code

    def to_dict(self):
        return {
            'id': self.id,
            'code': self.code,
            'title': self.title,
            'points_required': self.points_required,
            'discount': self.discount_percent,
            'flat': self.flat_discount,
        }

class Reward(models.Model):
    user = models.OneToOneField(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    points = models.IntegerField(default=0)
    total_trips = models.IntegerField(default=0)
    badges = models.JSONField(default=list)
    created_at = models.DateTimeField(default=timezone.now)
    updated_at = models.DateTimeField(auto_now=True)

    BADGE_RULES = [
        ('First Journey', 1),
        ('Explorer', 5),
        ('Frequent Traveler', 10),
        ('Super Commuter', 25),
        ('Road Warrior', 50),
    ]

    def update_badges(self):
        if not isinstance(self.badges, list):
            self.badges = []
        for badge_name, trips_needed in self.BADGE_RULES:
            if self.total_trips >= trips_needed and badge_name not in self.badges:
                self.badges.append(badge_name)

    def to_dict(self):
        return {
            'id': self.id,
            'user_id': self.user.id,
            'points': self.points,
            'total_trips': self.total_trips,
            'badges': self.badges,
        }
