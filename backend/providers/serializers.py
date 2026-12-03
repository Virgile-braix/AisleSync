from rest_framework import serializers
from .models import Category, ProviderProfile


class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ('id', 'name')


class ProviderProfileSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(source='category.name', read_only=True)

    class Meta:
        model = ProviderProfile
        fields = ('id', 'category', 'category_name', 'business_name', 'description',
                  'location', 'starting_price', 'status', 'rejection_reason')
        read_only_fields = ('status', 'rejection_reason')
