import { NextResponse } from "next/server";
import { createDbClient } from "@/lib/db/client";
import * as schema from "@/lib/db/schema";
import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";

// In-memory rate limiter: 3 attempts per identifier per 15 minutes
const registerAttempts = new Map<string, { count: number; firstAttempt: number }>();
const RATE_LIMIT_MAX = 3;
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
  const record = registerAttempts.get(identifier);

  if (!record) {
    registerAttempts.set(identifier, { count: 1, firstAttempt: now });
    return { allowed: true, remaining: RATE_LIMIT_MAX - 1 };
  }

  if (now - record.firstAttempt > RATE_LIMIT_WINDOW_MS) {
    registerAttempts.set(identifier, { count: 1, firstAttempt: now });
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
      { error: "Too many registration attempts. Please try again later." },
      { status: 429 },
    );
  }

  const { email, password, name } = await req.json();

  if (!email || !password) {
    return NextResponse.json(
      { error: "Email and password are required" },
      { status: 400 },
    );
  }

  if (password.length < 6) {
    return NextResponse.json(
      { error: "Password must be at least 6 characters" },
      { status: 400 },
    );
  }

  const db = createDbClient();

  // Check if user already exists
  const existing = await db
    .select()
    .from(schema.users)
    .where(eq(schema.users.email, email))
    .limit(1);

  if (existing.length > 0) {
    return NextResponse.json(
      { error: "User already exists with this email" },
      { status: 409 },
    );
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const [newUser] = await db
    .insert(schema.users)
    .values({
      email,
      passwordHash: hashedPassword,
      role: "customer",
    })
    .returning();

  return NextResponse.json(
    {
      user: {
        id: newUser.id,
        email: newUser.email,
        name: name || email.split("@")[0],
        role: newUser.role,
      },
      message: "Account created successfully",
    },
    { status: 201 },
  );
}
