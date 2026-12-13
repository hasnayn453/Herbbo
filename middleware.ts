import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Build CSP connect-src from environment variables with localhost fallbacks
const apiOrigin = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:3000";
const siteOrigin = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

const connectSrcList = ["'self'"];
if (apiOrigin && apiOrigin !== "http://localhost:3000") {
  connectSrcList.push(apiOrigin);
}
if (siteOrigin && siteOrigin !== "http://localhost:3000") {
  connectSrcList.push(siteOrigin);
}

export function middleware(_request: NextRequest) {
  const response = NextResponse.next();

  // Strict Content Security Policy — no unsafe-inline, no unsafe-eval
  response.headers.set(
    "Content-Security-Policy",
    [
      "default-src 'self'",
      "script-src 'self'",
      "style-src 'self'",
      "font-src 'self' https://fonts.googleapis.com https://fonts.gstatic.com",
      "img-src 'self' data: https: blob:",
      `connect-src ${connectSrcList.join(" ")}`,
      "frame-ancestors 'none'",
      "base-uri 'self'",
      "form-action 'self'",
    ].join("; ")
  );

  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set(
    "Permissions-Policy",
    "camera=(), microphone=(), geolocation=(), payment=()"
  );
  response.headers.set(
    "Strict-Transport-Security",
    "max-age=31536000; includeSubDomains; preload"
  );

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|_next/data|favicon.ico).*)"],
};
