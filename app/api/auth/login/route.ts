import { NextResponse } from "next/server";
import { createDbClient } from "@/lib/db/client";
import * as schema from "@/lib/db/schema";
import { signToken } from "@/lib/auth";
import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";

// In-memory rate limiter: 5 attempts per identifier per 15 minutes
const loginAttempts = new Map<string, { count: number; firstAttempt: number }>();
const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;

function getClientIdentifier(req: Request): string {
  // Use Vercel's trusted x-vercel-ip header when available; fall back to
  // x-forwarded-for only in local/dev environments. Never trust x-forwarded-for
  // alone as it is client-spoofable.
  const vercelIp = req.headers.get("x-vercel-ip");
  const forwarded = req.headers.get("x-forwarded-for");
  const ip = vercelIp
    ? vercelIp.trim()
    : forwarded
    ? forwarded.split(",")[0].trim()
    : "unknown";
  const ua = req.headers.get("user-agent") || "";
  return `${ip}|${ua.slice(0, 50)}`;
}

function checkRateLimit(identifier: string): { allowed: boolean; remaining: number } {
  const now = Date.now();
  const record = loginAttempts.get(identifier);

  if (!record) {
    loginAttempts.set(identifier, { count: 1, firstAttempt: now });
    return { allowed: true, remaining: RATE_LIMIT_MAX - 1 };
  }

  if (now - record.firstAttempt > RATE_LIMIT_WINDOW_MS) {
    loginAttempts.set(identifier, { count: 1, firstAttempt: now });
    return { allowed: true, remaining: RATE_LIMIT_MAX - 1 };
  }

  if (record.count >= RATE_LIMIT_MAX) {
    return { allowed: false, remaining: 0 };
  }

  record.count++;
  return { allowed: true, remaining: RATE_LIMIT_MAX - record.count };
}

export async function POST(req: Request) {
  const identifier = getClientIdentifier(req);
  const rateLimit = checkRateLimit(identifier);

  if (!rateLimit.allowed) {
    return NextResponse.json(
      { error: "Too many login attempts. Please try again later." },
      { status: 429 },
    );
  }

  const { email, password } = await req.json();

  if (!email || !password) {
    return NextResponse.json(
      { error: "Email and password are required" },
      { status: 400 },
    );
  }

  const db = createDbClient();
  const user = await db
    .select()
    .from(schema.users)
    .where(eq(schema.users.email, email))
    .limit(1);

  if (user.length === 0) {
    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
  }

  const isValid = await bcrypt.compare(password, user[0].passwordHash);
  if (!isValid) {
    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
  }

  const token = await signToken({
    id: user[0].id,
    email: user[0].email,
    role: user[0].role as "admin" | "customer",
  });

  const response = NextResponse.json({
    user: {
      id: user[0].id,
      email: user[0].email,
      role: user[0].role,
    },
  });
  response.cookies.set("session", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 60 * 60 * 24 * 7,
    path: "/",
  });

  return response;
}
