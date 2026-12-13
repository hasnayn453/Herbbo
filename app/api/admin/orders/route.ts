import { NextResponse } from "next/server";
import { createDbClient } from "@/lib/db/client";
import * as schema from "@/lib/db/schema";
import { requireAdmin } from "@/lib/auth/middleware";
import { desc } from "drizzle-orm";

export async function GET() {
  const auth = await requireAdmin();
  if (!auth.authorized) return auth.response;

  const db = createDbClient();
  const orders = await db
    .select()
    .from(schema.orders)
    .orderBy(desc(schema.orders.createdAt));

  return NextResponse.json(orders);
}
