# HERBBO - Django Backend + Next.js Frontend Testing Guide

## Overview

This guide covers testing the complete Herbbo e-commerce system with a Django backend and Next.js frontend.

## Prerequisites

- Python 3.9+ installed
- Node.js 18+ installed
- Both servers running (see `setup-and-run.bat`)

## Quick Start

```bash
# Windows
setup-and-run.bat

# Or manually:
cd backend && python -m venv venv && venv\Scripts\activate.bat
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver 8000

# In another terminal:
npm install
npm run dev
```

---

## Backend Testing (Django)

### 1. Django Admin Access

**URL:** `http://localhost:8001/admin/`

**Credentials:**
- Set via environment variables: `ADMIN_USER`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`
- Create superuser: `python manage.py shell` then use `create_superuser`
- Never hardcode credentials in scripts or documentation

**What to test:**
- [ ] Login successfully
- [ ] View Products list
- [ ] Add/edit/delete a product
- [ ] View Orders list
- [ ] Change order status (Pending → Confirmed → Shipped → Delivered)
- [ ] View Site Settings
- [ ] Update WhatsApp number, Instagram, TikTok URLs

### 2. API Endpoint Testing

Test each endpoint with curl, Postman, or browser:

#### GET /api/products/
```bash
curl http://localhost:8001/api/products/
```
**Expected:** JSON array of products with fields: id, title, slug, price, status, category, image, etc.

#### GET /api/products/?availability=in-stock
```bash
curl "http://localhost:8001/api/products/?availability=in-stock"
```
**Expected:** Only in-stock products

#### GET /api/products/?price=under-1000
```bash
curl "http://localhost:8001/api/products/?price=under-1000"
```
**Expected:** Products under Rs. 1,000

#### GET /api/products/?sort=price-low
```bash
curl "http://localhost:8001/api/products/?sort=price-low"
```
**Expected:** Products sorted by price ascending

#### GET /api/settings/
```bash
curl http://localhost:8001/api/settings/
```
**Expected:** JSON with whatsapp_number, whatsapp_message, instagram_url, tiktok_url

#### POST /api/orders/
```bash
curl -X POST http://localhost:8001/api/orders/ \
  -H "Content-Type: application/json" \
  -d '{
    "full_name": "Test User",
    "phone_number": "+923001234567",
    "delivery_address": "123 Test Street, Lahore",
    "email": "test@example.com",
    "items": [{"id": 1, "name": "Test Product", "price": 1000, "qty": 1}],
    "total_amount": 1000,
    "status": "pending"
  }'
```
**Expected:** JSON with created order including id

#### GET /api/orders/
```bash
curl http://localhost:8001/api/orders/
```
**Expected:** JSON array of all orders

---

## Frontend Testing (Next.js)

### 1. Homepage (`http://localhost:3000`)

**What to test:**
- [ ] Page loads without errors
- [ ] Banner carousel shows banner images (banner.png, banner2.png)
- [ ] Banner images slide left-to-right automatically
- [ ] Banner pagination dots work when clicked
- [ ] "SHOP NOW" button navigates to `/collection`
- [ ] No text overlay covers banner images

### 2. Product Catalog (`http://localhost:3000/collection`)

**What to test:**
- [ ] Products load from Django API
- [ ] Product cards show: image, name, price, status badge (Sale/Sold out)
- [ ] "Order Now - Cash on Delivery" button visible below each product
- [ ] Grid view (4 columns desktop, responsive on mobile)
- [ ] List view toggle works
- [ ] Filter dropdowns work: Availability, Price, Sort
- [ ] Item count updates when filters change
- [ ] "Reset filters" button clears all filters

### 3. Product Detail Page (`http://localhost:3000/product/[id]`)

**What to test:**
- [ ] Product details load correctly
- [ ] Image displays properly
- [ ] Price and stock status shown
- [ ] "Add to Cart" button works for in-stock items
- [ ] "Sold out" state blocks add to cart

### 4. Shopping Cart

**What to test:**
- [ ] Add product to cart from product card
- [ ] Cart drawer opens showing items
- [ ] Cart shows correct item count badge
- [ ] Adjust quantity works
- [ ] Remove item works
- [ ] Cart persists across page reloads

### 5. Guest Checkout (`http://localhost:3000/checkout`)

**What to test:**
- [ ] Cart must have items to access checkout
- [ ] Order summary shows items and total
- [ ] Customer Details form has 4 required fields:
  - [ ] Full Name
  - [ ] Phone Number
  - [ ] Email Address
  - [ ] Delivery Address
- [ ] "Place Order (Cash on Delivery)" button submits order
- [ ] Order posts to Django `/api/orders/`
- [ ] On success: WhatsApp opens with prefilled message
- [ ] On success: Cart clears
- [ ] On success: Confirmation message shows
- [ ] Form validation works (required fields)

### 6. Floating WhatsApp Button

**What to test:**
- [ ] Button visible bottom-right on all pages
- [ ] Button uses WhatsApp logo image
- [ ] Clicking opens `https://wa.me/923711327029?text=Hello` in new tab
- [ ] Button has hover scale effect
- [ ] Button stays fixed on scroll

### 7. Footer Social Icons

**What to test:**
- [ ] Instagram and TikTok icons visible in footer
- [ ] Icons are square boxes (not circular)
- [ ] Clicking opens respective profile in new tab
- [ ] Icons have hover effect

---

## API Testing with curl

### Get all products
```bash
curl -X GET http://localhost:8001/api/products/ | python -m json.tool
```

### Create a product via API
```bash
curl -X POST http://localhost:8001/api/products/ \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Test Product",
    "price": 1500,
    "category": "weight-loss",
    "status": "in-stock",
    "image": "/images/products/product-placeholder.svg"
  }'
```

### Create an order via API
```bash
curl -X POST http://localhost:8001/api/orders/ \
  -H "Content-Type: application/json" \
  -d '{
    "full_name": "John Doe",
    "phone_number": "03001234567",
    "delivery_address": "123 Main St, Lahore",
    "email": "john@example.com",
    "items": [{"id": 1, "name": "Test Product", "price": 1000, "qty": 2}],
    "total_amount": 2000,
    "status": "pending"
  }'
```

### Update site settings via API
```bash
curl -X POST http://localhost:8001/api/settings/ \
  -H "Content-Type: application/json" \
  -d '{
    "whatsapp_number": "+923001234567",
    "whatsapp_message": "Hello! I want to order.",
    "instagram_url": "https://instagram.com/mybrand",
    "tiktok_url": "https://tiktok.com/@mybrand"
  }'
```

---

## Troubleshooting

### Django server won't start
```bash
cd backend
venv\Scripts\activate.bat
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver 8000
```

### Next.js won't start
```bash
npm install
npm run dev
```

### CORS errors
If frontend can't reach Django API, ensure `CORS_ALLOWED_ORIGINS` in `backend/backend/settings.py` includes `http://localhost:3000`.

### Port already in use
```bash
# Kill process on port 8000
netstat -ano | findstr :8000
taskkill /PID <PID> /F

# Kill process on port 3000
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Database reset
```bash
cd backend
venv\Scripts\activate.bat
python manage.py migrate --run-syncdb
# Or delete db.sqlite3 and remigrate
del db.sqlite3
python manage.py migrate
```

---

## Expected Behavior Summary

| Feature | Expected Result |
|---------|----------------|
| Homepage loads | Banner carousel with images, no text overlay |
| Product catalog | Products from Django API, grid/list toggle |
| Filters | Availability, Price, Sort all work |
| Add to cart | Cart updates, badge shows count |
| Checkout | Form submits to Django API |
| Order success | WhatsApp opens, cart clears |
| WhatsApp button | Opens `wa.me/923711327029?text=Hello` |
| Django Admin | Full CRUD for products, orders, settings |
| Social icons | Instagram/TikTok open in new tab |
