"use client";

import Link from "next/link";
import { useMemo } from "react";
import { buildWhatsappUrl, WHATSAPP_NUMBER, WHATSAPP_DEFAULT_MESSAGE } from "@/lib/config";

// Fallback WhatsApp number used when env var is not configured.
// This ensures the floating button is always visible with a clear config path.
const DEFAULT_WHATSAPP_NUMBER = "+92 371 1327029";

export default function FloatingWhatsApp({
  productName,
}: {
  productName?: string;
} = {}) {
  const number = WHATSAPP_NUMBER || DEFAULT_WHATSAPP_NUMBER;
  const whatsappUrl = useMemo(() => {
    const message = productName
      ? `Hi Herbbo! I am interested in "${productName}". Could you please let me know about its availability and delivery across Pakistan?`
      : WHATSAPP_DEFAULT_MESSAGE;
    return buildWhatsappUrl(number, message);
  }, [productName, number]);

  return (
    <Link
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-4 right-4 z-40 w-12 h-12 rounded-full bg-white shadow-lg transition-all duration-300 hover:scale-110 flex items-center justify-center focus:outline-none focus:ring-2 focus-ring-[#0B552B] focus:ring-offset-2"
      aria-label="Chat on WhatsApp"
    >
      <img
        src="/images/whattsapp.png"
        alt="WhatsApp"
        className="w-6 h-6 object-contain"
        loading="lazy"
      />
    </Link>
  );
}
