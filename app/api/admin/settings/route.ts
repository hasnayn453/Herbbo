import { NextResponse, type NextRequest } from "next/server";
import { createDbClient } from "@/lib/db/client";
import * as schema from "@/lib/db/schema";
import { requireAdmin } from "@/lib/auth/middleware";
import { z } from "zod";
import { eq } from "drizzle-orm";

const settingsSchema = z.object({
  whatsappNumber: z.string().optional(),
  whatsappMessage: z.string().optional(),
  instagramUrl: z.string().optional(),
  tiktokUrl: z.string().optional(),
});

export async function GET() {
  const auth = await requireAdmin();
  if (!auth.authorized) return auth.response;

  const db = createDbClient();
  const settings = await db.select().from(schema.siteSettings).limit(1);

  if (settings.length === 0) {
    return NextResponse.json({
      whatsappNumber: process.env.WHATSAPP_NUMBER || "",
      whatsappMessage: process.env.WHATSAPP_DEFAULT_MESSAGE || "",
      instagramUrl: "",
      tiktokUrl: "",
    });
  }

  return NextResponse.json(settings[0]);
}

export async function POST(req: NextRequest) {
  const auth = await requireAdmin();
  if (!auth.authorized) return auth.response;

  const db = createDbClient();

  try {
    const body = await req.json();
    const validated = settingsSchema.parse(body);

    const existing = await db.select().from(schema.siteSettings).limit(1);

    let result;
    if (existing.length === 0) {
      const inserted = await db.insert(schema.siteSettings).values({
        whatsappNumber: validated.whatsappNumber ?? (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || ""),
        whatsappMessage:
          validated.whatsappMessage ??
          "Hi Herbbo! I would like to ask about your products, availability, and delivery across Pakistan.",
        instagramUrl: validated.instagramUrl ?? "",
        tiktokUrl: validated.tiktokUrl ?? "",
      });
      result = inserted;
    } else {
      const updated = await db
        .update(schema.siteSettings)
        .set({
          ...(validated.whatsappNumber !== undefined && {
            whatsappNumber: validated.whatsappNumber,
          }),
          ...(validated.whatsappMessage !== undefined && {
            whatsappMessage: validated.whatsappMessage,
          }),
          ...(validated.instagramUrl !== undefined && {
            instagramUrl: validated.instagramUrl,
          }),
          ...(validated.tiktokUrl !== undefined && {
            tiktokUrl: validated.tiktokUrl,
          }),
          updatedAt: new Date(),
        })
        .where(eq(schema.siteSettings.id, existing[0].id));
      result = updated;
    }

    return NextResponse.json(result);
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Validation failed", details: err.issues },
        { status: 400 },
      );
    }
    console.error("Settings update error:", err);
    return NextResponse.json(
      { error: "Failed to update settings" },
      { status: 500 },
    );
  }
}
