import { NextResponse } from "next/server";
import { createDbClient } from "@/lib/db/client";
import * as schema from "@/lib/db/schema";

export async function GET() {
  const db = createDbClient();

  const products = await db.select({ category: schema.products.category }).from(schema.products);

  // Get unique categories
  const uniqueCategories = Array.from(
    new Set(products.map((p) => p.category).filter(Boolean)),
  ).map((cat, i) => ({
    id: `cat-${i}`,
    name: cat || "Uncategorized",
  }));

  return NextResponse.json(uniqueCategories);
}
