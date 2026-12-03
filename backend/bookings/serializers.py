from datetime import date
from rest_framework import serializers
from .models import Booking


class BookingSerializer(serializers.ModelSerializer):
    provider_name = serializers.CharField(source='provider.business_name', read_only=True)
    client_name = serializers.CharField(source='client.username', read_only=True)

    class Meta:
        model = Booking
        fields = ('id', 'provider', 'provider_name', 'client_name', 'event_type',
                  'event_date', 'location', 'guests', 'notes', 'status', 'created_at')
        read_only_fields = ('status', 'created_at')

    def validate_provider(self, value):
        if value.status != 'approved':
            raise serializers.ValidationError("This provider is not available.")
        return value

    def validate_event_date(self, value):
        if value < date.today():
            raise serializers.ValidationError("The event date cannot be in the past.")
        return value

    def validate(self, data):
        request = self.context['request']
        provider = data.get('provider')
        if provider and provider.user_id == request.user.id:
            raise serializers.ValidationError("You cannot book your own service.")
        return data
