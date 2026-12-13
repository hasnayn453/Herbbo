# Herbbo - Deployment Guide

This guide covers deploying Herbbo to production with **$0/month hosting costs** using free-tier infrastructure.

## Overview

Herbbo is a full-stack Next.js application with:
- **Frontend**: Next.js 16 (App Router, Turbopack)
- **Backend**: Next.js Route Handlers + Server Actions
- **Database**: SQLite (local) or Turso/libSQL (production, free tier)
- **Auth**: Session-based JWT with HttpOnly cookies
- **API**: Zero external paid dependencies (WhatsApp via free `wa.me` deep links)

---

## 1. Environment Variables

Create a `.env.production` file with the following variables:

| Variable | Required | Description | Example |
|----------|----------|-------------|---------|
| `DATABASE_URL` | Yes | Turso database URL (or local SQLite path) | `libsql://my-db.turso.io` |
| `DATABASE_AUTH_TOKEN` | No | Turso auth token (if using remote DB) | `your_turso_token` |
| `JWT_SECRET` | Yes | Secret for signing session tokens (min 32 chars) | `openssl rand -base64 48` |
| `ADMIN_EMAIL` | Yes | Admin email for bootstrap | `admin@yourdomain.com` |
| `ADMIN_PASSWORD` | Yes | Admin password for bootstrap | `secure-password-here` |
| `NEXT_PUBLIC_SITE_URL` | Yes | Your production site URL | `https://yourdomain.com` |
| `NEXT_PUBLIC_API_BASE_URL` | Yes | API base URL (same as site URL in production) | `https://yourdomain.com` |
| `WHATSAPP_NUMBER` | No | WhatsApp number (default: `+92 371 1327029`) | `+1234567890` |
| `WHATSAPP_MESSAGE` | No | Default WhatsApp message | `Hello! I want to order...` |
| `WHATSAPP_DEFAULT_MESSAGE` | No | Default inquiry message | `Hi Herbbo! ...` |
| `INSTAGRAM_URL` | No | Instagram profile URL | `https://instagram.com/yourbrand` |
| `TIKTOK_URL` | No | TikTok profile URL | `https://tiktok.com/@yourbrand` |

### Generate a JWT secret

```bash
openssl rand -base64 48
```

---

## 2. Free-Tier Hosting Options

### Option A: Vercel (Recommended)

Vercel has a generous free tier for personal projects:

1. **Connect your GitHub repository** to Vercel
2. **Add environment variables** in Vercel Project Settings > Environment Variables
3. **Deploy** - automatic on git push

Vercel free tier includes:
- 100 GB bandwidth/month
- Unlimited builds
- Hobbyist plan (free)

### Option B: Railway

Railway offers a $5 free credit tier:

1. **Connect your GitHub repository** to Railway
2. **Add environment variables** in Railway dashboard
3. **Deploy** - automatic on git push

### Option C: Self-Hosted VPS

If you have your own VPS, you can run the app with Docker:

```bash
# Build the Docker image
docker build -t herbbo .

# Run with environment variables
docker run -d \
  -p 3000:3000 \
  -e DATABASE_URL=file:./local.db \
  -e JWT_SECRET=your-secret \
  -e ADMIN_EMAIL=admin@yourdomain.com \
  -e ADMIN_PASSWORD=secure-password \
  herbbo
```

---

## 3. Database Setup (Turso - Free Tier)

Turso offers a free tier with 500MB storage and 1 billion rows read/month.

### Create a Turso database

```bash
# Install Turso CLI
curl -sSfL https://turso.ci/v1/sh | sh

# Create a database
turso create herbbo-db

# Get the database URL
turso show herbbo-db --url

# Get the auth token
turso tokens create
```

### Add to environment variables

```
DATABASE_URL=libsql://herbbo-db-yourusername.turso.io
DATABASE_AUTH_TOKEN=your_turso_token
```

### Run migrations

```bash
# Install dependencies
npm install

# Generate and run migrations
npx drizzle-kit generate
npx drizzle-kit migrate
```

Or use the built-in migration command:
```bash
npm run db:migrate
```

### Seed the database

```bash
ADMIN_EMAIL=admin@yourdomain.com \
ADMIN_PASSWORD=secure-password \
npx tsx scripts/seed.ts
```

---

## 4. Database Schema

The application uses the following tables:

| Table | Description |
|-------|-------------|
| `users` | Admin and customer accounts |
| `products` | Store catalog (title, price, stock, status, etc.) |
| `orders` | Customer orders (guest checkout supported) |
| `site_settings` | Singleton for WhatsApp, social links |

---

## 5. Custom Domain & DNS

### On Vercel

1. Go to Project Settings > Domains
2. Add your custom domain
3. Follow the DNS configuration instructions
4. Vercel automatically provisions SSL (HTTPS)

### DNS Records

| Type | Name | Value |
|------|------|-------|
| A | @ | `76.76.21.21` (Vercel) |
| CNAME | www | `cname.vercel-dns.com` |

---

## 5. Security Checklist

Before going live, verify the following:

### Content Security Policy (CSP)

The middleware sets a strict CSP:

```
default-src 'self'
script-src 'self'
style-src 'self'
font-src 'self' https://fonts.googleapis.com https://fonts.gstatic.com
img-src 'self' data: https: blob:
connect-src 'self' http://localhost:8001 http://127.0.0.1:8001
frame-ancestors 'none'
base-uri 'self'
form-action 'self'
```

Update `connect-src` in `middleware.ts` to include your production API URL:
```
connect-src 'self' https://yourdomain.com
```

### Security Headers

The following headers are set on all responses:
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()`
- `Strict-Transport-Security: max-age=31536000; includeSubDomains; preload`

### Cookies

- `session` cookie: `HttpOnly`, `Secure` (production), `SameSite=Strict`
- 7-day expiration

### No Hardcoded Credentials

- Admin credentials come from `ADMIN_EMAIL` / `ADMIN_PASSWORD` env vars only
- No default passwords in the codebase
- JWT secret must be set via `JWT_SECRET` env var

---

## 6. Go-Live Checklist

- [ ] `DATABASE_URL` is set
- `JWT_SECRET` is set (32+ characters)
- `ADMIN_EMAIL` and `ADMIN_PASSWORD` are set
- `NEXT_PUBLIC_SITE_URL` is set to your production URL
- Database migrations have been run (`npx drizzle-kit migrate`)
- Admin user has been seeded (`npx tsx scripts/seed.ts`)
- CSP `connect-src` includes your production domain
- SSL/HTTPS is working on your custom domain
- Admin panel is accessible at `/admin`
- WhatsApp button opens `https://wa.me/...` correctly
- Guest checkout posts orders successfully

---

## 7. Admin Panel Access

After deployment:

1. Visit `https://yourdomain.com/admin`
2. Login with your `ADMIN_EMAIL` and `ADMIN_PASSWORD`
3. Manage products, orders, and site settings

### Admin Features

| Feature | Description |
|---------|-------------|
| Products CRUD | Create, edit, delete products with slug collision protection |
| Orders Management | View all orders, update status (pending → confirmed → shipped → delivered → cancelled) |
| Site Settings | Update WhatsApp number, message, Instagram, TikTok URLs |
| Cache Revalidation | Automatic revalidation after admin edits |

---

## 7. Troubleshooting

### Database connection fails

```bash
# Check if DATABASE_URL is correct
echo $DATABASE_URL

# Test connection
npx tsx -e "import { createDbClient } from './lib/db/client'; const db = createDbClient(); db.select().from(users).limit(1).then(console.log)"
```

### Admin login fails

- Verify `ADMIN_EMAIL` and `ADMIN_PASSWORD` are set correctly
- Run the seed script: `npx tsx scripts/seed.ts`
- Check browser console for JWT errors

### Build fails on Vercel

- Check that `drizzle-kit` is in `devDependencies`
- Verify `DATABASE_URL` is set in Vercel environment variables
- Check build logs for migration errors

---

## 8. Cost Summary

| Service | Free Tier | Monthly Cost |
|---------|-----------|--------------|
| Vercel Hosting | 100 GB bandwidth, unlimited builds | $0 |
| Turso Database | 500 MB storage, 1B rows read/month | $0 |
| Domain Name | - | ~$10-15/year (optional) |
| WhatsApp API | `wa.me` deep links (free) | $0 |
| **Total** | | **$0/month** |
