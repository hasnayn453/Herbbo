"""Store app admin."""

from django.contrib import admin
from .models import Product, Order, SiteSettings, Testimonial


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ['title', 'price', 'compare_at_price', 'category', 'is_on_sale', 'in_stock', 'created_at']
    list_filter = ['is_on_sale', 'in_stock', 'category', 'created_at']
    search_fields = ['title', 'description', 'category']
    list_editable = ['price', 'is_on_sale', 'in_stock']
    prepopulated_fields = {'slug': ('title',)}
    readonly_fields = ['created_at', 'updated_at']
    fieldsets = (
        (None, {
            'fields': ('title', 'slug', 'description', 'price', 'compare_at_price', 'image')
        }),
        ('Inventory', {
            'fields': ('category', 'is_on_sale', 'in_stock', 'stock_quantity')
        }),
        ('Ratings', {
            'fields': ('rating', 'reviews')
        }),
        ('Timestamps', {
            'fields': ('created_at', 'updated_at'),
            'classes': ('collapse',),
        }),
    )


@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = ['id', 'full_name', 'phone_number', 'email', 'total_amount', 'status', 'created_at']
    list_filter = ['status', 'created_at']
    search_fields = ['full_name', 'phone_number', 'email', 'delivery_address']
    list_editable = ['status']
    readonly_fields = ['created_at', 'updated_at']
    fieldsets = (
        (None, {
            'fields': ('full_name', 'phone_number', 'delivery_address', 'email')
        }),
        ('Order Details', {
            'fields': ('items', 'total_amount', 'status')
        }),
        ('Timestamps', {
            'fields': ('created_at', 'updated_at'),
            'classes': ('collapse',),
        }),
    )


@admin.register(SiteSettings)
class SiteSettingsAdmin(admin.ModelAdmin):
    list_display = ['whatsapp_number', 'whatsapp_message', 'instagram_url', 'tiktok_url', 'updated_at']
    search_fields = ['whatsapp_number', 'instagram_url', 'tiktok_url']
    readonly_fields = ['updated_at']
    fieldsets = (
        (None, {
            'fields': ('whatsapp_number', 'whatsapp_message', 'instagram_url', 'tiktok_url')
        }),
        ('Timestamps', {
            'fields': ('updated_at',),
            'classes': ('collapse',),
        }),
    )


@admin.register(Testimonial)
class TestimonialAdmin(admin.ModelAdmin):
    list_display = ['customer_name', 'location_or_role', 'product_name', 'rating', 'is_featured', 'created_at']
    list_filter = ['is_featured', 'rating', 'created_at']
    search_fields = ['customer_name', 'location_or_role', 'product_name', 'quote']
    list_editable = ['is_featured', 'rating']
    readonly_fields = ['created_at']
    fieldsets = (
        (None, {
            'fields': ('customer_name', 'location_or_role', 'product_name', 'rating', 'quote', 'is_featured')
        }),
        ('Timestamps', {
            'fields': ('created_at',),
            'classes': ('collapse',),
        }),
    )
