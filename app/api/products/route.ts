import { NextResponse, type NextRequest } from "next/server";
import { createDbClient } from "@/lib/db/client";
import * as schema from "@/lib/db/schema";
import { eq, and, gte, lte, asc, desc, like } from "drizzle-orm";

export async function GET(req: NextRequest) {
  const db = createDbClient();
  const { searchParams } = new URL(req.url);

  // Parse filters
  const availability = searchParams.get("availability");
  const priceFilter = searchParams.get("price");
  const sort = searchParams.get("sort");
  const category = searchParams.get("category");
  const search = searchParams.get("search");

  // Build conditions
  const conditions = [];

  if (availability === "in-stock") {
    conditions.push(eq(schema.products.status, "in-stock"));
  } else if (availability === "out-of-stock") {
    conditions.push(eq(schema.products.status, "sold-out"));
  } else if (availability === "sale") {
    conditions.push(eq(schema.products.status, "sale"));
  }

  if (category && category !== "all") {
    conditions.push(eq(schema.products.category, category));
  }

  if (search) {
    conditions.push(like(schema.products.title, `%${search}%`));
  }

  if (priceFilter === "under-1000") {
    conditions.push(lte(schema.products.price, 1000));
  } else if (priceFilter === "1000-2000") {
    conditions.push(and(gte(schema.products.price, 1000), lte(schema.products.price, 2000)));
  } else if (priceFilter === "over-2000") {
    conditions.push(gte(schema.products.price, 2000));
  }

  // Build order
  let orderBy;
  if (sort === "price-low") {
    orderBy = asc(schema.products.price);
  } else if (sort === "price-high") {
    orderBy = desc(schema.products.price);
  } else if (sort === "rating") {
    orderBy = desc(schema.products.rating);
  } else {
    orderBy = desc(schema.products.createdAt);
  }

  const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

  const products = await db
    .select()
    .from(schema.products)
    .where(whereClause)
    .orderBy(orderBy);

  return NextResponse.json(products);
}
