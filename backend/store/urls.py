"""Store app URL configuration."""

from django.urls import path
from . import views

urlpatterns = [
    path('products/', views.product_list, name='product-list'),
    path('products/<int:pk>/', views.product_detail, name='product-detail'),
    path('orders/', views.order_list, name='order-list'),
    path('orders/<int:pk>/', views.order_detail, name='order-detail'),
    path('settings/', views.site_settings, name='site-settings'),
    path('testimonials/', views.testimonial_list, name='testimonial-list'),
]
