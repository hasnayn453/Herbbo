"""Store app serializers."""

from rest_framework import serializers
from .models import Product, Order, SiteSettings, Testimonial


class ProductSerializer(serializers.ModelSerializer):
    """Serializer for Product model.

    Returns absolute URLs for the image field so the frontend can use them directly.
    """

    image = serializers.SerializerMethodField()

    class Meta:
        model = Product
        fields = [
            'id', 'title', 'slug', 'description', 'price', 'compare_at_price',
            'image', 'is_on_sale', 'in_stock', 'stock_quantity', 'category',
            'rating', 'reviews', 'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'slug', 'created_at', 'updated_at']

    def get_image(self, obj):
        if obj.image:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.image.url)
            return obj.image.url
        return ''


class OrderSerializer(serializers.ModelSerializer):
    """Serializer for Order model.

    total_amount and status are server-computed; clients cannot override them.
    """

    class Meta:
        model = Order
        fields = [
            'id', 'full_name', 'phone_number', 'delivery_address', 'email',
            'items', 'total_amount', 'status', 'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'total_amount', 'status', 'created_at', 'updated_at']


class SiteSettingsSerializer(serializers.ModelSerializer):
    """Serializer for SiteSettings model."""

    class Meta:
        model = SiteSettings
        fields = [
            'id', 'whatsapp_number', 'whatsapp_message',
            'instagram_url', 'tiktok_url', 'updated_at'
        ]
        read_only_fields = ['id', 'updated_at']


class TestimonialSerializer(serializers.ModelSerializer):
    """Serializer for Testimonial model."""

    class Meta:
        model = Testimonial
        fields = [
            'id', 'customer_name', 'location_or_role',
            'product_name', 'rating', 'quote',
            'is_featured', 'created_at'
        ]
        read_only_fields = ['id', 'created_at']
