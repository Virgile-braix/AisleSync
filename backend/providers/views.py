from rest_framework import generics, permissions
from .models import Category, ProviderProfile
from .serializers import CategorySerializer, ProviderProfileSerializer


class CategoryList(generics.ListAPIView):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    permission_classes = [permissions.AllowAny]


class ProviderList(generics.ListAPIView):
    serializer_class = ProviderProfileSerializer
    permission_classes = [permissions.AllowAny]

    def get_queryset(self):
        qs = ProviderProfile.objects.filter(status='approved')
        category = self.request.query_params.get('category')
        location = self.request.query_params.get('location')
        if category:
            qs = qs.filter(category_id=category)
        if location:
            qs = qs.filter(location__icontains=location)
        return qs


class ProviderDetail(generics.RetrieveAPIView):
    queryset = ProviderProfile.objects.filter(status='approved')
    serializer_class = ProviderProfileSerializer
    permission_classes = [permissions.AllowAny]


class ProviderApply(generics.CreateAPIView):
    serializer_class = ProviderProfileSerializer
    permission_classes = [permissions.IsAuthenticated]

    def perform_create(self, serializer):
        user = self.request.user
        serializer.save(user=user)
        user.is_provider = True
        user.save()


class MyProviderProfile(generics.RetrieveUpdateAPIView):
    serializer_class = ProviderProfileSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_object(self):
        return self.request.user.provider_profile
