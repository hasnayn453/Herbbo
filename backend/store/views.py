"""Store app views."""

from django.shortcuts import get_object_or_404
from rest_framework import status
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Product, Order, SiteSettings
from .serializers import ProductSerializer, OrderSerializer, SiteSettingsSerializer


@api_view(['GET', 'POST'])
def product_list(request):
    """List all products or create a new product."""
    if request.method == 'GET':
        products = Product.objects.all()

        # Availability filter
        availability = request.query_params.get('availability')
        if availability == 'in-stock':
            products = products.filter(in_stock=True)
        elif availability == 'out-of-stock':
            products = products.filter(in_stock=False)

        # Price filter
        price_filter = request.query_params.get('price')
        if price_filter == 'under-1000':
            products = products.filter(price__lt=1000)
        elif price_filter == '1000-2000':
            products = products.filter(price__gte=1000, price__lte=2000)
        elif price_filter == 'over-2000':
            products = products.filter(price__gt=2000)

        # Sort
        sort = request.query_params.get('sort')
        if sort == 'price-low':
            products = products.order_by('price')
        elif sort == 'price-high':
            products = products.order_by('-price')
        elif sort == 'rating':
            products = products.order_by('-rating')

        serializer = ProductSerializer(products, many=True)
        return Response(serializer.data)

    elif request.method == 'POST':
        serializer = ProductSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['GET', 'PUT', 'DELETE'])
def product_detail(request, pk):
    """Retrieve, update or delete a product."""
    product = get_object_or_404(Product, pk=pk)

    if request.method == 'GET':
        serializer = ProductSerializer(product)
        return Response(serializer.data)

    elif request.method == 'PUT':
        serializer = ProductSerializer(product, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    elif request.method == 'DELETE':
        product.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)


@api_view(['GET', 'POST'])
def order_list(request):
    """List all orders or create a new order."""
    if request.method == 'GET':
        orders = Order.objects.all()
        serializer = OrderSerializer(orders, many=True)
        return Response(serializer.data)

    elif request.method == 'POST':
        serializer = OrderSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['GET', 'PATCH', 'DELETE'])
def order_detail(request, pk):
    """Retrieve, update or delete an order."""
    order = get_object_or_404(Order, pk=pk)

    if request.method == 'GET':
        serializer = OrderSerializer(order)
        return Response(serializer.data)

    elif request.method == 'PATCH':
        serializer = OrderSerializer(order, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    elif request.method == 'DELETE':
        order.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)


@api_view(['GET', 'POST'])
def site_settings(request):
    """Get or update site settings."""
    settings = SiteSettings.objects.first()

    if request.method == 'GET':
        if settings:
            serializer = SiteSettingsSerializer(settings)
            return Response(serializer.data)
        return Response({})

    elif request.method == 'POST':
        if settings:
            serializer = SiteSettingsSerializer(settings, data=request.data)
        else:
            serializer = SiteSettingsSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
