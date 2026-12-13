import { NextResponse } from "next/server";
import { getSessionFromCookie } from "@/lib/auth/middleware";

export async function GET() {
  const session = await getSessionFromCookie();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ user: session });
}
