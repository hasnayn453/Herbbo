"""Store app serializers."""

from rest_framework import serializers
from .models import Product, Order, SiteSettings


class ProductSerializer(serializers.ModelSerializer):
    """Serializer for Product model."""

    class Meta:
        model = Product
        fields = [
            'id', 'title', 'slug', 'description', 'price', 'compare_at_price',
            'image', 'is_on_sale', 'in_stock', 'stock_quantity', 'category',
            'rating', 'reviews', 'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'slug', 'created_at', 'updated_at']


class OrderSerializer(serializers.ModelSerializer):
    """Serializer for Order model."""

    class Meta:
        model = Order
        fields = [
            'id', 'full_name', 'phone_number', 'delivery_address', 'email',
            'items', 'total_amount', 'status', 'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']


class SiteSettingsSerializer(serializers.ModelSerializer):
    """Serializer for SiteSettings model."""

    class Meta:
        model = SiteSettings
        fields = [
            'id', 'whatsapp_number', 'whatsapp_message',
            'instagram_url', 'tiktok_url', 'updated_at'
        ]
        read_only_fields = ['id', 'updated_at']
