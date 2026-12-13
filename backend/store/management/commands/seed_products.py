"""Seed sample products into the database."""

from django.core.management.base import BaseCommand
from store.models import Product


class Command(BaseCommand):
    help = "Seed sample product data into the database"

    def handle(self, *args, **options):
        products = [
            {
                "title": "Hungrez Weight Gain",
                "category": "weight-gain",
                "price": 2450,
                "rating": 4.5,
                "reviews": 128,
                "status": "in-stock",
                "image": "/images/products/product-placeholder.svg",
                "stock_quantity": 50,
            },
            {
                "title": "Ashwagandha Capsules",
                "category": "health-guides",
                "price": 1200,
                "rating": 4.7,
                "reviews": 204,
                "status": "sale",
                "image": "/images/products/product-placeholder.svg",
                "stock_quantity": 100,
            },
            {
                "title": "Fertilex",
                "category": "health-guides",
                "price": 1850,
                "rating": 4.3,
                "reviews": 86,
                "status": "sold-out",
                "image": "/images/products/product-placeholder.svg",
                "stock_quantity": 0,
            },
            {
                "title": "Maca Root",
                "category": "weight-loss",
                "price": 1550,
                "rating": 4.6,
                "reviews": 157,
                "status": "in-stock",
                "image": "/images/products/product-placeholder.svg",
                "stock_quantity": 75,
            },
            {
                "title": "Sperm Count Kit",
                "category": "health-guides",
                "price": 3200,
                "rating": 4.8,
                "reviews": 92,
                "status": "sale",
                "image": "/images/products/product-placeholder.svg",
                "stock_quantity": 30,
            },
            {
                "title": "Royal Jelly",
                "category": "health-guides",
                "price": 1900,
                "rating": 4.4,
                "reviews": 113,
                "status": "in-stock",
                "image": "/images/products/product-placeholder.svg",
                "stock_quantity": 60,
            },
        ]

        created = 0
        for p in products:
            obj, was_created = Product.objects.get_or_create(
                title=p["title"],
                defaults={
                    "category": p["category"],
                    "price": p["price"],
                    "rating": p["rating"],
                    "reviews": p["reviews"],
                    "status": p["status"],
                    "image": p["image"],
                    "stock_quantity": p["stock_quantity"],
                },
            )
            if was_created:
                created += 1
                self.stdout.write(
                    self.style.SUCCESS(f'Created product: "{p["title"]}"')
                )
            else:
                self.stdout.write(
                    self.style.WARNING(f'Skipped (already exists): "{p["title"]}"')
                )

        self.stdout.write(
            self.style.SUCCESS(f"\nSuccessfully seeded {created} new products.")
        )
        self.stdout.write(
            self.style.SUCCESS(f"Total products in database: {Product.objects.count()}")
        )
