"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { signToken, verifyToken, createSessionCookie, clearSessionCookie, type SessionUser } from "@/lib/auth";
import { readDb, writeDb } from "@/lib/db";
import bcrypt from "bcryptjs";

// In-memory rate limiter: 5 attempts per IP per 15 minutes
const loginAttempts = new Map<string, { count: number; firstAttempt: number }>();
const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;

function getClientIp(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  return "unknown";
}

function checkRateLimit(ip: string): { allowed: boolean; remaining: number } {
  const now = Date.now();
  const record = loginAttempts.get(ip);

  if (!record) {
    loginAttempts.set(ip, { count: 1, firstAttempt: now });
    return { allowed: true, remaining: RATE_LIMIT_MAX - 1 };
  }

  if (now - record.firstAttempt > RATE_LIMIT_WINDOW_MS) {
    loginAttempts.set(ip, { count: 1, firstAttempt: now });
    return { allowed: true, remaining: RATE_LIMIT_MAX - 1 };
  }

  if (record.count >= RATE_LIMIT_MAX) {
    return { allowed: false, remaining: 0 };
  }

  record.count++;
  return { allowed: true, remaining: RATE_LIMIT_MAX - record.count };
}

export async function login(email: string, password: string) {
  if (!email || !password) {
    return { error: "Email and password are required" };
  }

  const db = readDb();
  const user = db.users.find((u: { email: string }) => u.email === email);

  if (!user) {
    return { error: "Invalid credentials" };
  }

  const isValid = await bcrypt.compare(password, user.password);
  if (!isValid) {
    return { error: "Invalid credentials" };
  }

  const token = await signToken({
    id: user.id,
    email: user.email,
    role: user.role,
  });

  const cookieStore = await cookies();
  cookieStore.set("session", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 60 * 60 * 24 * 7, // 7 days
    path: "/",
  });

  return { success: true, user: { id: user.id, email: user.email, role: user.role } };
}

export async function register(email: string, password: string, name: string) {
  if (!email || !password) {
    return { error: "Email and password are required" };
  }

  if (password.length < 6) {
    return { error: "Password must be at least 6 characters" };
  }

  const db = readDb();

  if (db.users.find((u: { email: string }) => u.email === email)) {
    return { error: "User already exists with this email" };
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = {
    id: `user-${Date.now()}`,
    email,
    name: name || email.split("@")[0],
    password: hashedPassword,
    role: "customer" as "admin" | "customer",
  };

  db.users.push(newUser);
  writeDb(db);

  const token = await signToken({
    id: newUser.id,
    email: newUser.email,
    role: newUser.role,
  });

  const cookieStore = await cookies();
  cookieStore.set("session", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 60 * 60 * 24 * 7,
    path: "/",
  });

  return { success: true, user: { id: newUser.id, email: newUser.email, role: newUser.role } };
}

export async function logout() {
  const cookieStore = await cookies();
  cookieStore.delete("session");
  return { success: true };
}

export async function getSession(): Promise<SessionUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get("session")?.value;
  if (!token) return null;
  return verifyToken(token);
}

export async function requireRole(allowedRoles: ("admin" | "customer")[]) {
  const session = await getSession();
  if (!session) {
    return { unauthorized: true };
  }
  if (!allowedRoles.includes(session.role)) {
    return { forbidden: true };
  }
  return { session };
}
