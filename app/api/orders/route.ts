import { NextResponse } from "next/server";
import { createDbClient } from "@/lib/db/client";
import * as schema from "@/lib/db/schema";
import { z } from "zod";
import { eq } from "drizzle-orm";

// In-memory rate limiter: 10 order attempts per IP per 15 minutes
const orderAttempts = new Map<string, { count: number; firstAttempt: number }>();
const ORDER_RATE_LIMIT_MAX = 10;
const ORDER_RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;

function getClientIdentifier(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for");
  const ip = forwarded ? forwarded.split(",")[0].trim() : "unknown";
  return ip;
}

function checkOrderRateLimit(identifier: string): { allowed: boolean; remaining: number } {
  const now = Date.now();
  const record = orderAttempts.get(identifier);

  if (!record) {
    orderAttempts.set(identifier, { count: 1, firstAttempt: now });
    return { allowed: true, remaining: ORDER_RATE_LIMIT_MAX - 1 };
  }

  if (now - record.firstAttempt > ORDER_RATE_LIMIT_WINDOW_MS) {
    orderAttempts.set(identifier, { count: 1, firstAttempt: now });
    return { allowed: true, remaining: ORDER_RATE_LIMIT_MAX - 1 };
  }

  if (record.count >= ORDER_RATE_LIMIT_MAX) {
    return { allowed: false, remaining: 0 };
  }

  record.count++;
  return { allowed: true, remaining: ORDER_RATE_LIMIT_MAX - record.count };
}

export const orderSchema = z.object({
  full_name: z.string().min(1, "Full name is required"),
  phone_number: z.string().min(1, "Phone number is required"),
  delivery_address: z.string().min(1, "Delivery address is required"),
  email: z.string().email("Invalid email address"),
  items: z.array(
    z.object({
      id: z.string(),
      name: z.string(),
      image: z.string().optional(),
      price: z.number().positive(),
      qty: z.number().int().positive(),
    }),
  ).min(1, "At least one item is required"),
  customerNote: z.string().optional(),
});

export async function POST(req: Request) {
  const db = createDbClient();

  try {
    // Rate limiting: prevent order spam
    const identifier = getClientIdentifier(req);
    const rateLimit = checkOrderRateLimit(identifier);
    if (!rateLimit.allowed) {
      return NextResponse.json(
        { error: "Too many order attempts. Please try again later." },
        { status: 429 },
      );
    }

    const idempotencyKey = req.headers.get("idempotency-key");

    // Check for duplicate submission (idempotency)
    if (idempotencyKey) {
      const existing = await db
        .select()
        .from(schema.orders)
        .where(eq(schema.orders.idempotencyKey, idempotencyKey))
        .limit(1);
      if (existing.length > 0) {
        return NextResponse.json(existing[0], { status: 200 });
      }
    }

    const body = await req.json();
    const validated = orderSchema.parse(body);

    // Fetch all products from database - never trust client-supplied prices
    // Drizzle SQLite doesn't support `IN` clause directly, so fetch all and filter in memory
    const allProducts = await db
      .select({
        id: schema.products.id,
        title: schema.products.title,
        image: schema.products.image,
        price: schema.products.price,
        stockQuantity: schema.products.stockQuantity,
        status: schema.products.status,
      })
      .from(schema.products);

    const productMap = new Map(allProducts.map((p) => [p.id, p]));

    let totalAmount = 0;
    const lineItems: Array<{
      id: string;
      name: string;
      image: string | null;
      price: number;
      qty: number;
    }> = [];
    const stockUpdates: Array<{
      id: string;
      newStock: number;
    }> = [];

    for (const item of validated.items) {
      const product = productMap.get(item.id);

      // Reject unknown product IDs - never fall back to client-supplied price
      if (!product) {
        return NextResponse.json(
          { error: `Product ${item.id} not found` },
          { status: 400 },
        );
      }

      // Reject out-of-stock items
      if (product.status === "sold-out" || product.stockQuantity <= 0) {
        return NextResponse.json(
          { error: `Product ${product.title} is out of stock` },
          { status: 400 },
        );
      }

      // Reject insufficient stock
      if (product.stockQuantity < item.qty) {
        return NextResponse.json(
          {
            error: `Insufficient stock for ${product.title} (available: ${product.stockQuantity})`,
          },
          { status: 400 },
        );
      }

      // Compute total strictly from database price - never trust client price
      const unitPrice = Number(product.price);
      totalAmount += unitPrice * item.qty;

      lineItems.push({
        id: item.id,
        name: product.title,
        image: product.image,
        price: unitPrice,
        qty: item.qty,
      });

      stockUpdates.push({
        id: product.id,
        newStock: product.stockQuantity - item.qty,
      });
    }

    // Single transaction: create order and decrement stock atomically
    const [order] = await db.transaction(async (tx) => {
      const [createdOrder] = await tx
        .insert(schema.orders)
        .values({
          fullName: validated.full_name,
          phoneNumber: validated.phone_number,
          deliveryAddress: validated.delivery_address,
          email: validated.email,
          items: JSON.stringify(lineItems),
          totalAmount,
          status: "pending",
          customerNote: validated.customerNote ?? null,
          idempotencyKey,
        })
        .returning();

      // Decrement stock for each product within the same transaction
      for (const update of stockUpdates) {
        await tx
          .update(schema.products)
          .set({ stockQuantity: update.newStock })
          .where(eq(schema.products.id, update.id));
      }

      return [createdOrder];
    });

    return NextResponse.json(order, { status: 201 });
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Validation failed", details: err.issues },
        { status: 400 },
      );
    }
    console.error("Order creation error:", err);
    return NextResponse.json(
      { error: "Failed to create order" },
      { status: 500 },
    );
  }
}
