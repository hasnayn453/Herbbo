import { cookies } from "next/headers";
import { jwtVerify } from "jose";
import { NextResponse, type NextRequest } from "next/server";
import { createDbClient } from "@/lib/db/client";
import * as schema from "@/lib/db/schema";
import { eq } from "drizzle-orm";

const SECRET = new TextEncoder().encode(process.env.JWT_SECRET);

if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
  throw new Error("JWT_SECRET must be at least 32 characters long");
}

export type SessionUser = {
  id: string;
  email: string;
  role: "admin" | "customer";
};

export async function getSessionFromCookie(): Promise<SessionUser | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("session")?.value;
    if (!token) return null;

    const { payload } = await jwtVerify(token, SECRET, {
      clockTolerance: 30,
    });
    return payload as unknown as SessionUser;
  } catch {
    return null;
  }
}

export async function requireAdmin(): Promise<{
  authorized: true;
  session: SessionUser;
} | { authorized: false; response: Response }> {
  const session = await getSessionFromCookie();
  if (!session) {
    return {
      authorized: false,
      response: NextResponse.json(
        { error: "Authentication required" },
        { status: 401 },
      ),
    };
  }
  if (session.role !== "admin") {
    return {
      authorized: false,
      response: NextResponse.json(
        { error: "Admin role required" },
        { status: 403 },
      ),
    };
  }

  // Re-verify the user's current role against the database on every admin
  // request. A demoted or deleted admin must not retain access through a
  // stale JWT that lives up to 7 days.
  const db = createDbClient();
  const user = await db
    .select()
    .from(schema.users)
    .where(eq(schema.users.id, session.id))
    .limit(1);

  if (user.length === 0 || user[0].role !== "admin") {
    return {
      authorized: false,
      response: NextResponse.json(
        { error: "Admin role required" },
        { status: 403 },
      ),
    };
  }

  return { authorized: true, session };
}

export async function requireAuth(): Promise<{
  authorized: true;
  session: SessionUser;
} | { authorized: false; response: Response }> {
  const session = await getSessionFromCookie();
  if (!session) {
    return {
      authorized: false,
      response: NextResponse.json(
        { error: "Authentication required" },
        { status: 401 },
      ),
    };
  }
  return { authorized: true, session };
}
