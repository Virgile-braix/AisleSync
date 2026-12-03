from django.contrib import admin
from .models import Booking


@admin.register(Booking)
class BookingAdmin(admin.ModelAdmin):
    list_display = ('event_type', 'event_date', 'client', 'provider', 'status')
    list_filter = ('status', 'event_type')
