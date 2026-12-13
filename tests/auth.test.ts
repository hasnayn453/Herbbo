// Set JWT_SECRET before importing modules that use it
process.env.JWT_SECRET = "test-jwt-secret-key-that-is-at-least-32-chars-long";

import { describe, it, expect, vi, beforeEach } from "vitest";

// Mock next/headers
import type { cookies as cookiesFn } from "next/headers";
type Cookies = ReturnType<typeof cookiesFn>;

vi.mock("next/headers", () => ({
  cookies: vi.fn(),
}));

// Mock jose
vi.mock("jose", () => ({
  jwtVerify: vi.fn(),
  SignJWT: vi.fn(),
}));

describe("Authentication middleware", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("requireAdmin", () => {
    it("should return 401 when no session cookie exists", async () => {
      const { requireAdmin } = await import("@/lib/auth/middleware");
      const { cookies } = await import("next/headers");
      vi.mocked(cookies).mockReturnValue({
        get: vi.fn().mockReturnValue(undefined as string | undefined),
      } as unknown as Cookies);

      const result = await requireAdmin();
      expect(result.authorized).toBe(false);
      if (!result.authorized) {
        expect(result.response.status).toBe(401);
      }
    });

    it("should return 403 when session exists but user is not admin", async () => {
      const { requireAdmin } = await import("@/lib/auth/middleware");
      const { cookies } = await import("next/headers");
      vi.mocked(cookies).mockReturnValue({
        get: vi.fn().mockReturnValue({ value: "valid-token" } as string | undefined),
      } as unknown as Cookies);

      const { jwtVerify } = await import("jose");
      vi.mocked(jwtVerify).mockResolvedValue({
        payload: { id: "1", email: "user@test.com", role: "customer" },
      });

      const result = await requireAdmin();
      expect(result.authorized).toBe(false);
      if (!result.authorized) {
        expect(result.response.status).toBe(403);
      }
    });

    it("should return authorized session when user is admin", async () => {
      const { requireAdmin } = await import("@/lib/auth/middleware");
      const { cookies } = await import("next/headers");
      vi.mocked(cookies).mockReturnValue({
        get: vi.fn().mockReturnValue({ value: "valid-token" } as string | undefined),
      } as unknown as Cookies);

      const { jwtVerify } = await import("jose");
      vi.mocked(jwtVerify).mockResolvedValue({
        payload: { id: "1", email: "admin@test.com", role: "admin" },
      });

      const result = await requireAdmin();
      expect(result.authorized).toBe(true);
      if (result.authorized) {
        expect(result.session.role).toBe("admin");
        expect(result.session.email).toBe("admin@test.com");
      }
    });
  });

  describe("requireAuth", () => {
    it("should return 401 when no session cookie exists", async () => {
      const { requireAuth } = await import("@/lib/auth/middleware");
      const { cookies } = await import("next/headers");
      vi.mocked(cookies).mockReturnValue({
        get: vi.fn().mockReturnValue(undefined as string | undefined),
      } as unknown as Cookies);

      const result = await requireAuth();
      expect(result.authorized).toBe(false);
      if (!result.authorized) {
        expect(result.response.status).toBe(401);
      }
    });

    it("should return authorized session when valid", async () => {
      const { requireAuth } = await import("@/lib/auth/middleware");
      const { cookies } = await import("next/headers");
      vi.mocked(cookies).mockReturnValue({
        get: vi.fn().mockReturnValue({ value: "valid-token" } as string | undefined),
      } as unknown as Cookies);

      const { jwtVerify } = await import("jose");
      vi.mocked(jwtVerify).mockResolvedValue({
        payload: { id: "1", email: "user@test.com", role: "customer" },
      });

      const result = await requireAuth();
      expect(result.authorized).toBe(true);
      if (result.authorized) {
        expect(result.session.role).toBe("customer");
      }
    });
  });
});

describe("Session validation", () => {
  it("getSession should return null for invalid token", async () => {
    const { cookies } = await import("next/headers");
    vi.mocked(cookies).mockReturnValue({
      get: vi.fn().mockReturnValue({ value: "invalid-token" } as string | undefined),
    } as unknown as Cookies);

    const { jwtVerify } = await import("jose");
    vi.mocked(jwtVerify).mockRejectedValue(new Error("Invalid token"));

    const { getSession } = await import("@/app/actions/auth");
    const result = await getSession();
    expect(result).toBeNull();
  });
});
