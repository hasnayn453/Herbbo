import { NextResponse } from "next/server";
import { createDbClient } from "@/lib/db/client";
import * as schema from "@/lib/db/schema";

export async function GET() {
  const db = createDbClient();

  const settings = await db.select().from(schema.siteSettings).limit(1);

  if (settings.length === 0) {
    return NextResponse.json({
      whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "",
      whatsappMessage: process.env.WHATSAPP_DEFAULT_MESSAGE || "",
      instagramUrl: "",
      tiktokUrl: "",
    });
  }

  return NextResponse.json(settings[0]);
}
