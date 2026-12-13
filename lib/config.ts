// Single source of truth for contact details.
// All sensitive values should be set via environment variables.
export const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "";
export const WHATSAPP_MESSAGE =
  process.env.WHATSAPP_MESSAGE || "Hello! I want to order some products from our store.";
export const WHATSAPP_DEFAULT_MESSAGE =
  process.env.WHATSAPP_DEFAULT_MESSAGE ||
  "Hi Herbbo! I would like to ask about your products, availability, and delivery across Pakistan.";

// Next.js frontend API base URL
export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8001";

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
  instagram: process.env.INSTAGRAM_URL || "",
  tiktok: process.env.TIKTOK_URL || "",
};

// Support contact details (from env or backend settings)
export const SUPPORT_EMAIL = process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "";
export const SUPPORT_PHONE = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "";
export const SUPPORT_ADDRESS = "Multan, Punjab, Pakistan";
export const SUPPORT_HOURS = "Mon–Sat, 10:00 AM – 6:00 PM PKT";

/**
 * Resolve a product image URL for the frontend.
 *
 * Handles three cases:
 * 1. Absolute URLs (http://...) from Django API – returned as-is.
 * 2. Media paths (/media/...) from Django – prefixed with API_BASE_URL.
 * 3. Local paths (/images/...) served by Next.js – returned as-is.
 */
export function getImageUrl(image: string | null | undefined): string {
  if (!image) return "";
  if (image.startsWith("http://") || image.startsWith("https://")) return image;
  if (image.startsWith("/media/")) {
    return API_BASE_URL + image;
  }
  return image;
}
