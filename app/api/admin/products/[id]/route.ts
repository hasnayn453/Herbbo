import { NextResponse, type NextRequest } from "next/server";
import { createDbClient } from "@/lib/db/client";
import * as schema from "@/lib/db/schema";
import { requireAdmin } from "@/lib/auth/middleware";
import { z } from "zod";
import { eq, desc } from "drizzle-orm";

const updateProductSchema = z.object({
  title: z.string().min(1).optional(),
  slug: z.string().min(1).optional(),
  description: z.string().optional(),
  price: z.number().positive().optional(),
  compareAtPrice: z.number().optional().nullable(),
  image: z.string().optional(),
  category: z.string().optional(),
  stockQuantity: z.number().int().nonnegative().optional(),
  isOnSale: z.boolean().optional(),
  status: z.enum(["in-stock", "sale", "sold-out"]).optional(),
  rating: z.number().min(0).max(5).optional(),
  reviews: z.number().int().nonnegative().optional(),
});

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const auth = await requireAdmin();
  if (!auth.authorized) return auth.response;

  const { id } = await params;
  const db = createDbClient();

  const product = await db
    .select()
    .from(schema.products)
    .where(eq(schema.products.id, id))
    .limit(1);

  if (product.length === 0) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }

  return NextResponse.json(product[0]);
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const auth = await requireAdmin();
  if (!auth.authorized) return auth.response;

  const { id } = await params;
  const db = createDbClient();

  try {
    const body = await req.json();
    const validated = updateProductSchema.parse(body);

    // Check slug uniqueness if slug is being changed
    if (validated.slug) {
      const existing = await db
        .select()
        .from(schema.products)
        .where(eq(schema.products.slug, validated.slug))
        .limit(1);

      if (existing.length > 0 && existing[0].id !== id) {
        return NextResponse.json(
          { error: "A product with this slug already exists" },
          { status: 409 },
        );
      }
    }

    const [product] = await db
      .update(schema.products)
      .set({
        ...(validated.title !== undefined && { title: validated.title }),
        ...(validated.slug !== undefined && { slug: validated.slug }),
        ...(validated.description !== undefined && {
          description: validated.description,
        }),
        ...(validated.price !== undefined && { price: validated.price }),
        ...(validated.compareAtPrice !== undefined && {
          compareAtPrice: validated.compareAtPrice,
        }),
        ...(validated.image !== undefined && { image: validated.image }),
        ...(validated.category !== undefined && { category: validated.category }),
        ...(
          validated.stockQuantity !== undefined && {
            stockQuantity: validated.stockQuantity,
          }
        ),
        ...(validated.isOnSale !== undefined && {
          isOnSale: validated.isOnSale,
        }),
        ...(validated.status !== undefined && { status: validated.status }),
        ...(validated.rating !== undefined && { rating: validated.rating }),
        ...(validated.reviews !== undefined && { reviews: validated.reviews }),
        updatedAt: new Date(),
      })
      .where(eq(schema.products.id, id))
      .returning();

    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    return NextResponse.json(product);
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Validation failed", details: err.issues },
        { status: 400 },
      );
    }
    console.error("Product update error:", err);
    return NextResponse.json(
      { error: "Failed to update product" },
      { status: 500 },
    );
  }
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const auth = await requireAdmin();
  if (!auth.authorized) return auth.response;

  const { id } = await params;
  const db = createDbClient();

  const deleted = await db
    .delete(schema.products)
    .where(eq(schema.products.id, id))
    .returning();

  if (deleted.length === 0) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }

  return NextResponse.json({ message: "Product deleted" });
}
