from django.db.models import Q
from django.shortcuts import get_object_or_404
from rest_framework import generics, permissions
from rest_framework.response import Response
from rest_framework.views import APIView
from .models import Booking
from .serializers import BookingSerializer


class BookingListCreate(generics.ListCreateAPIView):
    serializer_class = BookingSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        role = self.request.query_params.get('role')
        sent = Q(client=user)
        received = Q(provider__user=user)
        if role == 'sent':
            query = sent
        elif role == 'received':
            query = received
        else:
            query = sent | received
        return (Booking.objects.filter(query)
                .select_related('provider', 'client')
                .order_by('-created_at'))

    def perform_create(self, serializer):
        serializer.save(client=self.request.user)


class BookingAction(APIView):
    """Accept, decline, complete (provider) or cancel (client) a booking."""
    permission_classes = [permissions.IsAuthenticated]
    action = None

    def post(self, request, pk):
        user = request.user
        # Only the client or the provider of this booking can see it
        booking = get_object_or_404(
            Booking.objects.filter(Q(client=user) | Q(provider__user=user)), pk=pk
        )
        is_provider = booking.provider.user_id == user.id
        is_client = booking.client_id == user.id

        rules = {
            'accept':   (is_provider, ['pending'], 'accepted'),
            'decline':  (is_provider, ['pending'], 'declined'),
            'complete': (is_provider, ['accepted'], 'completed'),
            'cancel':   (is_client, ['pending', 'accepted'], 'cancelled'),
        }
        allowed, from_states, new_status = rules[self.action]

        if not allowed:
            return Response({'detail': 'You are not allowed to do this.'}, status=403)
        if booking.status not in from_states:
            return Response(
                {'detail': f'Cannot {self.action} a booking that is {booking.status}.'},
                status=400,
            )

        booking.status = new_status
        booking.save()
        return Response(BookingSerializer(booking, context={'request': request}).data)
