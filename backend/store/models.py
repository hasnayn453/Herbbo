"""Store app models."""

from django.core.exceptions import ValidationError
from django.db import models
from django.utils.text import slugify


def validate_image_file(image):
    """Validate uploaded image file size and type for Cloudinary free tier (1 GB storage/bandwidth)."""
    if not image:
        return

    # Max 2 MB per image
    max_size = 2 * 1024 * 1024
    if image.size > max_size:
        raise ValidationError(
            f"Image file too large ({image.size / 1024 / 1024:.1f} MB). "
            f"Maximum size is {max_size / 1024 / 1024:.0f} MB."
        )

    # Only allow common image formats
    valid_extensions = ['.jpg', '.jpeg', '.png', '.webp']
    import os
    ext = os.path.splitext(image.name)[1].lower()
    if ext not in valid_extensions:
        raise ValidationError(
            f"Unsupported file type '{ext}'. "
            f"Allowed types: {', '.join(valid_extensions)}."
        )


class Product(models.Model):
    """Product model for store items."""

    STATUS_CHOICES = [
        ('in-stock', 'In Stock'),
        ('sale', 'Sale'),
        ('sold-out', 'Sold Out'),
    ]

    title = models.CharField(max_length=200)
    slug = models.SlugField(max_length=200, unique=True, blank=True)
    description = models.TextField(blank=True)
    price = models.DecimalField(max_digits=10, decimal_places=2)
    compare_at_price = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    image = models.ImageField(upload_to="products/", blank=True, null=True, validators=[validate_image_file])
    is_on_sale = models.BooleanField(default=False)
    in_stock = models.BooleanField(default=True)
    stock_quantity = models.PositiveIntegerField(default=0)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default="in-stock")
    category = models.CharField(max_length=100, blank=True)
    rating = models.DecimalField(max_digits=3, decimal_places=2, default=0)
    reviews = models.PositiveIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return self.title

    def save(self, *args, **kwargs):
        if not self.slug:
            base_slug = slugify(self.title)
            slug = base_slug
            counter = 1
            while Product.objects.filter(slug=slug).exclude(pk=self.pk).exists():
                slug = f"{base_slug}-{counter}"
                counter += 1
            self.slug = slug
        super().save(*args, **kwargs)


class Order(models.Model):
    """Guest checkout order model."""

    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('confirmed', 'Confirmed'),
        ('shipped', 'Shipped'),
        ('delivered', 'Delivered'),
        ('cancelled', 'Cancelled'),
    ]

    full_name = models.CharField(max_length=200)
    phone_number = models.CharField(max_length=50)
    delivery_address = models.TextField()
    email = models.EmailField()
    items = models.JSONField(default=list)  # Store cart items as JSON
    total_amount = models.DecimalField(max_digits=10, decimal_places=2)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"Order {self.id} - {self.full_name}"


class SiteSettings(models.Model):
    """Site-wide settings model."""

    whatsapp_number = models.CharField(max_length=50, blank=True)
    whatsapp_message = models.CharField(max_length=500, default="Hello")
    instagram_url = models.URLField(max_length=500, blank=True)
    tiktok_url = models.URLField(max_length=500, blank=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Site Settings"
        verbose_name_plural = "Site Settings"

    def __str__(self):
        return "Site Settings"

    def save(self, *args, **kwargs):
        # Ensure only one settings record exists
        if not self.pk and SiteSettings.objects.exists():
            self.pk = SiteSettings.objects.first().pk
        return super().save(*args, **kwargs)


class Testimonial(models.Model):
    """Customer testimonial model."""

    customer_name = models.CharField(max_length=200)
    location_or_role = models.CharField(max_length=200, blank=True)
    product_name = models.CharField(max_length=200, blank=True)
    rating = models.IntegerField(default=5, choices=[(i, i) for i in range(1, 6)])
    quote = models.TextField()
    is_featured = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']
        verbose_name = "Testimonial"
        verbose_name_plural = "Testimonials"

    def __str__(self):
        return f"{self.customer_name} - {self.title_or_truncated_quote}"

    @property
    def title_or_truncated_quote(self):
        return self.quote[:50] + "..." if len(self.quote) > 50 else self.quote
