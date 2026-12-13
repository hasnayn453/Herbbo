import { NextResponse, type NextRequest } from "next/server";
import { createDbClient } from "@/lib/db/client";
import * as schema from "@/lib/db/schema";
import { requireAdmin } from "@/lib/auth/middleware";
import { z } from "zod";
import { eq, desc } from "drizzle-orm";

const productSchema = z.object({
  title: z.string().min(1, "Product title is required"),
  slug: z.string().min(1, "Slug is required"),
  description: z.string().optional(),
  price: z.number().positive("Price must be positive"),
  compareAtPrice: z.number().optional().nullable(),
  image: z.string().optional(),
  category: z.string().optional(),
  stockQuantity: z.number().int().nonnegative().default(0),
  isOnSale: z.boolean().default(false),
  status: z.enum(["in-stock", "sale", "sold-out"]).default("in-stock"),
  rating: z.number().min(0).max(5).default(0),
  reviews: z.number().int().nonnegative().default(0),
});

export async function GET() {
  const auth = await requireAdmin();
  if (!auth.authorized) return auth.response;

  const db = createDbClient();
  const products = await db
    .select()
    .from(schema.products)
    .orderBy(desc(schema.products.createdAt));

  return NextResponse.json(products);
}

export async function POST(req: NextRequest) {
  const auth = await requireAdmin();
  if (!auth.authorized) return auth.response;

  const db = createDbClient();

  try {
    const body = await req.json();
    const validated = productSchema.parse(body);

    // Check slug uniqueness
    const existing = await db
      .select()
      .from(schema.products)
      .where(eq(schema.products.slug, validated.slug))
      .limit(1);

    if (existing.length > 0) {
      return NextResponse.json(
        { error: "A product with this slug already exists" },
        { status: 409 },
      );
    }

    const [product] = await db
      .insert(schema.products)
      .values({
        title: validated.title,
        slug: validated.slug,
        description: validated.description ?? "",
        price: validated.price,
        compareAtPrice: validated.compareAtPrice ?? null,
        image: validated.image ?? "",
        category: validated.category ?? "",
        stockQuantity: validated.stockQuantity,
        isOnSale: validated.isOnSale,
        status: validated.status,
        rating: validated.rating,
        reviews: validated.reviews,
      })
      .returning();

    return NextResponse.json(product, { status: 201 });
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Validation failed", details: err.issues },
        { status: 400 },
      );
    }
    console.error("Product creation error:", err);
    return NextResponse.json(
      { error: "Failed to create product" },
      { status: 500 },
    );
  }
}
