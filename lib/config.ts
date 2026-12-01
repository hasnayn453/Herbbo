// Single source of truth for contact details.
// All sensitive values should be set via environment variables.
export const WHATSAPP_NUMBER = process.env.WHATSAPP_NUMBER || "+92 371 1327029";
export const WHATSAPP_MESSAGE =
  process.env.WHATSAPP_MESSAGE || "Hello! I want to order some products from our store.";

// Django backend API base URL
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8001";

export function formatWhatsappNumber(raw: string): string {
  if (!raw) return "";
  // Strip leading +, spaces, dashes, and parentheses for wa.me compatibility
  return raw.replace(/[+\s\-()]/g, "");
}

export function buildWhatsappUrl(phone: string, message: string): string {
  const formatted = formatWhatsappNumber(phone);
  const encoded = encodeURIComponent(message);
  return formatted ? `https://wa.me/${formatted}?text=${encoded}` : `https://wa.me/?text=${encoded}`;
}

export const SOCIAL_LINKS = {
  instagram:
    process.env.INSTAGRAM_URL ||
    "https://www.instagram.com/herbbo.commm?utm_source=qr&gwpx=MW9waGx5aHk1b3M2",
  tiktok:
    process.env.TIKTOK_URL ||
    "https://www.tiktok.com/@herbbo3242?_r=1&_t=ZS-95dgMlHRCjc",
};
