import { NextResponse } from "next/server";
import { requireRole } from "@/app/actions/auth";
import { readDb, writeDb } from "@/lib/db";

export async function GET() {
  const db = readDb();
  return NextResponse.json(db.site_settings || {});
}

export async function POST(req: Request) {
  const auth = await requireRole(["admin"]);
  if ("unauthorized" in auth) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if ("forbidden" in auth) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await req.json();
  const { whatsappNumber, defaultGreeting, instagramUrl, tiktokUrl } = body;

  const db = readDb();
  db.site_settings = {
    whatsappNumber: whatsappNumber || "",
    defaultGreeting: defaultGreeting || "Hello",
    instagramUrl: instagramUrl || "",
    tiktokUrl: tiktokUrl || "",
  };
  writeDb(db);

  return NextResponse.json(db.site_settings);
}
