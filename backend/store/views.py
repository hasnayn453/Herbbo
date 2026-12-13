"""Store app views."""

from decimal import Decimal

from django.db import transaction
from django.shortcuts import get_object_or_404
from rest_framework import status
from rest_framework.decorators import api_view, permission_classes, throttle_classes
from rest_framework.permissions import AllowAny, IsAdminUser, IsAuthenticated
from rest_framework.throttling import AnonRateThrottle, UserRateThrottle
from rest_framework.response import Response
from .models import Product, Order, SiteSettings, Testimonial
from .serializers import ProductSerializer, OrderSerializer, SiteSettingsSerializer, TestimonialSerializer


def _require_admin(request) -> Response | None:
    """Return a 403 response if the caller is not an authenticated admin."""
    if not (request.user.is_authenticated and request.user.is_staff):
        return Response(
            {"error": "Admin only"}, status=status.HTTP_403_FORBIDDEN
        )
    return None


@api_view(['GET', 'POST'])
@permission_classes([AllowAny])
def product_list(request):
    """List all products (public) or create a new product (admin only)."""
    if request.method == 'GET':
        products = Product.objects.all()

        # Availability filter
        availability = request.query_params.get('availability')
        if availability == 'in-stock':
            products = products.filter(in_stock=True)
        elif availability == 'out-of-stock':
            products = products.filter(in_stock=False)
        elif availability == 'sale':
            products = products.filter(status='sale')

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

        serializer = ProductSerializer(products, many=True, context={'request': request})
        return Response(serializer.data)

    elif request.method == 'POST':
        admin_err = _require_admin(request)
        if admin_err:
            return admin_err
        serializer = ProductSerializer(data=request.data, context={'request': request})
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['GET', 'PUT', 'DELETE'])
@permission_classes([AllowAny])
def product_detail(request, pk):
    """Retrieve a product (public) or update/delete (admin only)."""
    product = get_object_or_404(Product, pk=pk)

    if request.method == 'GET':
        serializer = ProductSerializer(product, context={'request': request})
        return Response(serializer.data)

    admin_err = _require_admin(request)
    if admin_err:
        return admin_err

    if request.method == 'PUT':
        serializer = ProductSerializer(product, data=request.data, context={'request': request})
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    elif request.method == 'DELETE':
        product.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)


@api_view(['GET', 'POST'])
@permission_classes([AllowAny])
@throttle_classes([AnonRateThrottle, UserRateThrottle])
def order_list(request):
    """List orders (owner/admin only) or create a new order (guest allowed)."""
    if request.method == 'GET':
        if request.user.is_authenticated and request.user.is_staff:
            orders = Order.objects.all()
        elif request.user.is_authenticated:
            orders = Order.objects.filter(email=request.user.email)
        else:
            # Anonymous users cannot list orders
            return Response(
                {'error': 'Authentication required to list orders'},
                status=status.HTTP_401_UNAUTHORIZED,
            )
        serializer = OrderSerializer(orders, many=True)
        return Response(serializer.data)

    elif request.method == 'POST':
        # Guest checkout: allow anonymous order creation
        # Server computes total_amount and status; ignore client-supplied values
        items = request.data.get('items', [])

        # Validate and compute totals strictly from database product records
        product_ids = [item.get('id') for item in items if item.get('id')]
        products = Product.objects.filter(id__in=product_ids)
        product_map = {str(p.id): p for p in products}

        total_amount = Decimal('0')
        line_items = []
        stock_updates = []

        for item in items:
            product = product_map.get(str(item.get('id')))
            if not product:
                return Response(
                    {'error': f"Product {item.get('id')} not found"},
                    status=status.HTTP_400_BAD_REQUEST,
                )

            if product.status == 'sold-out' or product.stock_quantity <= 0:
                return Response(
                    {'error': f"Product {product.title} is out of stock"},
                    status=status.HTTP_400_BAD_REQUEST,
                )

            if product.stock_quantity < int(item.get('qty', 1)):
                return Response(
                    {
                        'error': f"Insufficient stock for {product.title} (available: {product.stock_quantity})"
                    },
                    status=status.HTTP_400_BAD_REQUEST,
                )

            unit_price = Decimal(str(product.price))
            qty = int(item.get('qty', 1))
            total_amount += unit_price * qty

            line_items.append({
                'id': item.get('id'),
                'name': product.title,
                'image': product.image,
                'price': str(unit_price),
                'qty': qty,
            })

            stock_updates.append({
                'id': product.id,
                'new_stock': product.stock_quantity - qty,
            })

        # Atomic transaction: create order and decrement stock together
        try:
            with transaction.atomic():
                serializer = OrderSerializer(data={
                    'full_name': request.data.get('full_name'),
                    'phone_number': request.data.get('phone_number'),
                    'delivery_address': request.data.get('delivery_address'),
                    'email': request.data.get('email'),
                    'items': line_items,
                })
                if serializer.is_valid():
                    order = serializer.save(
                        total_amount=total_amount,
                        status='pending',
                    )
                    # Decrement stock within the same transaction
                    for update in stock_updates:
                        Product.objects.filter(id=update['id']).update(
                            stock_quantity=update['new_stock']
                        )
                    return Response(OrderSerializer(order).data, status=status.HTTP_201_CREATED)
                return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
        except Exception as e:
            return Response(
                {'error': 'Failed to create order'},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR,
            )


@api_view(['GET', 'PATCH', 'DELETE'])
@permission_classes([AllowAny])
def order_detail(request, pk):
    """Retrieve/update/delete an order (owner or admin only)."""
    order = get_object_or_404(Order, pk=pk)

    # Permission check: admin or order owner
    if not (request.user.is_authenticated and (
        request.user.is_staff or order.email == request.user.email
    )):
        return Response(
            {'error': 'Not authorized to view this order'},
            status=status.HTTP_403_FORBIDDEN,
        )

    if request.method == 'GET':
        serializer = OrderSerializer(order)
        return Response(serializer.data)

    admin_err = _require_admin(request)
    if admin_err:
        return admin_err

    if request.method == 'PATCH':
        # Admin can only update status, not total_amount or other fields
        allowed_fields = {'status'}
        update_data = {k: v for k, v in request.data.items() if k in allowed_fields}
        serializer = OrderSerializer(order, data=update_data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    elif request.method == 'DELETE':
        order.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)


@api_view(['GET', 'POST'])
@permission_classes([AllowAny])
def site_settings(request):
    """Get site settings (public) or update (admin only)."""
    settings = SiteSettings.objects.first()

    if request.method == 'GET':
        if settings:
            serializer = SiteSettingsSerializer(settings)
            return Response(serializer.data)
        return Response({})

    elif request.method == 'POST':
        admin_err = _require_admin(request)
        if admin_err:
            return admin_err
        if settings:
            serializer = SiteSettingsSerializer(settings, data=request.data)
        else:
            serializer = SiteSettingsSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['GET'])
@permission_classes([AllowAny])
def testimonial_list(request):
    """List featured testimonials (public, read-only)."""
    testimonials = Testimonial.objects.filter(is_featured=True).order_by('-created_at')
    serializer = TestimonialSerializer(testimonials, many=True)
    return Response(serializer.data)
