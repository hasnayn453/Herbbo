"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { buildWhatsappUrl } from "@/lib/config";
import { API_BASE_URL } from "@/lib/config";

export default function FloatingWhatsApp() {
  const [whatsappUrl, setWhatsAppUrl] = useState<string | null>(null);

  useEffect(() => {
    // Try fetching from Django backend first
    fetch(`${API_BASE_URL}/api/settings/`)
      .then((res) => {
        if (!res.ok) throw new Error("Settings not available");
        return res.json();
      })
      .then((data: { whatsapp_number?: string; whatsapp_message?: string }) => {
        const number = data?.whatsapp_number || "";
        const greeting = data?.whatsapp_message || "Hello";
        if (number) {
          setWhatsAppUrl(buildWhatsappUrl(number, greeting));
        } else {
          setWhatsAppUrl(`https://wa.me/?text=${encodeURIComponent(greeting)}`);
        }
      })
      .catch(() => {
        // Fallback: always show WhatsApp button with default number and message
        setWhatsAppUrl(buildWhatsappUrl("+92 371 1327029", "Hello"));
      });
  }, [API_BASE_URL]);

  if (!whatsappUrl) return null;

  return (
    <Link
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full bg-[#25D366] shadow-xl hover:bg-[#1eb555] transition-colors transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2"
      aria-label="Chat on WhatsApp"
    >
      <img
        src="/images/whattsapp.png"
        alt="WhatsApp"
        className="w-10 h-10 mx-auto mt-1.5 object-contain"
        onError={(e) => {
          const target = e.target as HTMLImageElement;
          target.style.display = "none";
        }}
      />
    </Link>
  );
}