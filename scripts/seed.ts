#!/usr/bin/env tsx
import { createDbClient } from "@/lib/db/client";
import * as schema from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";

async function main() {
  const db = createDbClient();

  const adminEmail = process.env.ADMIN_EMAIL || "admin@herbbo.pk";
  const adminPassword = process.env.ADMIN_PASSWORD;
  if (!adminPassword) {
    throw new Error("ADMIN_PASSWORD environment variable is required");
  }

  const passwordHash = await bcrypt.hash(adminPassword, 10);

  // Upsert admin user
  const existingAdmin = await db
    .select()
    .from(schema.users)
    .where(eq(schema.users.email, adminEmail))
    .limit(1);

  if (existingAdmin.length === 0) {
    await db.insert(schema.users).values({
      email: adminEmail,
      passwordHash,
      role: "admin",
    });
    console.log(`Admin user created: ${adminEmail}`);
  } else {
    await db
      .update(schema.users)
      .set({ passwordHash, role: "admin" })
      .where(eq(schema.users.email, adminEmail));
    console.log(`Admin user updated: ${adminEmail}`);
  }

  // Seed products if empty
  const existingProducts = await db.select().from(schema.products).limit(1);
  if (existingProducts.length === 0) {
    const products = [
      {
        title: "Hungrez Weight Gain",
        slug: "hungrez-weight-gain",
        description: "Natural weight gain supplement crafted for your wellness journey.",
        price: 2450,
        category: "weight-gain",
        stockQuantity: 50,
        isOnSale: false,
        status: "in-stock" as const,
        rating: 4.5,
        reviews: 128,
        image: "/images/products/product-placeholder.svg",
      },
      {
        title: "Ashwagandha Capsules",
        slug: "ashwagandha-capsules",
        description: "Premium Ashwagandha capsules for stress relief and vitality.",
        price: 1200,
        compareAtPrice: 1500,
        category: "health-guides",
        stockQuantity: 30,
        isOnSale: true,
        status: "sale" as const,
        rating: 4.7,
        reviews: 204,
        image: "/images/products/product-placeholder.svg",
      },
      {
        title: "Fertilex",
        slug: "fertilex",
        description: "Fertility support supplement for reproductive health.",
        price: 1850,
        category: "health-guides",
        stockQuantity: 0,
        isOnSale: false,
        status: "sold-out" as const,
        rating: 4.3,
        reviews: 86,
        image: "/images/products/product-placeholder.svg",
      },
      {
        title: "Maca Root",
        slug: "maca-root",
        description: "Maca root powder for energy and stamina.",
        price: 1550,
        category: "weight-loss",
        stockQuantity: 25,
        isOnSale: false,
        status: "in-stock" as const,
        rating: 4.6,
        reviews: 157,
        image: "/images/products/product-placeholder.svg",
      },
      {
        title: "Sperm Count Kit",
        slug: "sperm-count-kit",
        description: "Comprehensive sperm count and fertility testing kit.",
        price: 3200,
        category: "health-guides",
        stockQuantity: 15,
        isOnSale: true,
        status: "sale" as const,
        rating: 4.8,
        reviews: 92,
        image: "/images/products/product-placeholder.svg",
      },
      {
        title: "Royal Jelly",
        slug: "royal-jelly",
        description: "Pure royal jelly for immune system support.",
        price: 1900,
        category: "health-guides",
        stockQuantity: 40,
        isOnSale: false,
        status: "in-stock" as const,
        rating: 4.4,
        reviews: 113,
        image: "/images/products/product-placeholder.svg",
      },
      {
        title: "Herbbo Shifa Hazma",
        slug: "herbbo-shifa-hazma",
        description: "Digestive health supplement for stomach wellness.",
        price: 1100,
        category: "digestive-health",
        stockQuantity: 35,
        isOnSale: false,
        status: "in-stock" as const,
        rating: 4.2,
        reviews: 67,
        image: "/images/products/product-placeholder.svg",
      },
    ];

    await db.insert(schema.products).values(products);
    console.log(`${products.length} products seeded`);
  }

  // Seed site settings if empty
  const existingSettings = await db.select().from(schema.siteSettings).limit(1);
  if (existingSettings.length === 0) {
    await db.insert(schema.siteSettings).values({
      whatsappNumber: "+92 371 1327029",
      whatsappMessage:
        "Hi Herbbo! I would like to ask about your products, availability, and delivery across Pakistan.",
      instagramUrl: "https://www.instagram.com/herbbo.commm",
      tiktokUrl: "https://www.tiktok.com/@herbbo3242",
    });
    console.log("Site settings seeded");
  }

  // Seed testimonials if empty
  const existingTestimonials = await db.select().from(schema.testimonials).limit(1);
  if (existingTestimonials.length === 0) {
    const testimonials = [
      {
        customerName: "Aisha Khan",
        locationOrRole: "Lahore, Pakistan",
        productName: "Ashwagandha Capsules",
        rating: 5,
        quote: "These ashwagandha capsules have helped me manage my stress significantly. I feel calmer and more focused throughout the day.",
        isFeatured: true,
      },
      {
        customerName: "Ahmed Malik",
        locationOrRole: "Karachi, Pakistan",
        productName: "Maca Root Powder",
        rating: 5,
        quote: "I've been using Maca Root for a month now and my energy levels have improved dramatically. Highly recommend!",
        isFeatured: true,
      },
      {
        customerName: "Fatima Ali",
        productName: "Royal Jelly",
        rating: 4,
        quote: "Great product for immunity. My family and I take it regularly during flu season.",
        is_featured: true,
      },
      {
        customerName: "Ali Raza",
        locationOrRole: "Karachi, Pakistan",
        productName: "Hungrez Weight Gain",
        rating: 5,
        quote: "Finally found a weight gain supplement that actually works. I've gained 5kg in 2 months!",
        isFeatured: true,
      },
    ];

    await db.insert(schema.testimonials).values(testimonials);
    console.log(`${testimonials.length} testimonials seeded`);
  }

  console.log("Seed complete");
}

main().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});