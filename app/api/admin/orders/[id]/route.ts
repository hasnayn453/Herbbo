import { NextResponse, type NextRequest } from "next/server";
import { createDbClient } from "@/lib/db/client";
import * as schema from "@/lib/db/schema";
import { requireAdmin } from "@/lib/auth/middleware";
import { z } from "zod";
import { eq } from "drizzle-orm";

// Valid order status transitions
const VALID_TRANSITIONS: Record<string, string[]> = {
  pending: ["confirmed", "cancelled"],
  confirmed: ["shipped", "cancelled"],
  shipped: ["delivered", "cancelled"],
  delivered: [],
  cancelled: [],
};

export const statusSchema = z.object({
  status: z.enum([
    "pending",
    "confirmed",
    "shipped",
    "delivered",
    "cancelled",
  ]),
});

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const auth = await requireAdmin();
  if (!auth.authorized) return auth.response;

  const { id } = await params;
  const db = createDbClient();

  try {
    const body = await req.json();
    const validated = statusSchema.parse(body);

    const [order] = await db
      .select()
      .from(schema.orders)
      .where(eq(schema.orders.id, id))
      .limit(1);

    if (!order) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    // Enforce valid status transitions
    const allowedNext = VALID_TRANSITIONS[order.status] ?? [];
    if (!allowedNext.includes(validated.status)) {
      return NextResponse.json(
        {
          error: `Invalid status transition from "${order.status}" to "${validated.status}". Allowed: ${allowedNext.join(", ") || "none"}`,
        },
        { status: 400 },
      );
    }

    const [updated] = await db
      .update(schema.orders)
      .set({
        status: validated.status,
        updatedAt: new Date(),
      })
      .where(eq(schema.orders.id, id))
      .returning();

    return NextResponse.json(updated);
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Validation failed", details: err.issues },
        { status: 400 },
      );
    }
    console.error("Order update error:", err);
    return NextResponse.json(
      { error: "Failed to update order" },
      { status: 500 },
    );
  }
}
