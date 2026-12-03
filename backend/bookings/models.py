from django.conf import settings
from django.db import models
from providers.models import ProviderProfile

class Booking(models.Model):
    class Status(models.TextChoices):
        PENDING = 'pending', 'Pending'
        ACCEPTED = 'accepted', 'Accepted'
        DECLINED = 'declined', 'Declined'
        COMPLETED = 'completed', 'Completed'
        CANCELLED = 'cancelled', 'Cancelled'

    client = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='bookings_made')
    provider = models.ForeignKey(ProviderProfile, on_delete=models.CASCADE, related_name='bookings_received')
    event_type = models.CharField(max_length=100)
    event_date = models.DateField()
    location = models.CharField(max_length=150)
    guests = models.PositiveIntegerField()
    notes = models.TextField(blank=True)
    status = models.CharField(max_length=10, choices=Status.choices, default=Status.PENDING)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.event_type} on {self.event_date} ({self.status})"