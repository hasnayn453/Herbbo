import { NextResponse } from "next/server";
import { createDbClient } from "@/lib/db/client";
import * as schema from "@/lib/db/schema";

export async function GET() {
  const db = createDbClient();

  const testimonials = await db
    .select()
    .from(schema.testimonials)
    .orderBy(schema.testimonials.createdAt);

  return NextResponse.json(testimonials);
}
