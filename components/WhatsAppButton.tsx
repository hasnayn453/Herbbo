"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { buildWhatsappUrl } from "@/lib/config";
import { API_BASE_URL } from "@/lib/config";

export default function WhatsAppButton({
  onClose,
}: {
  onClose?: () => void;
}) {
  const [whatsappUrl, setWhatsAppUrl] = useState<string | null>(null);

  useEffect(() => {
    fetch(`${API_BASE_URL}/api/settings/`)
      .then((res) => {
        if (!res.ok) throw new Error("Settings not available");
        return res.json();
      })
      .then((data: { whatsapp_number?: string; whatsapp_message?: string; defaultGreeting?: string }) => {
        const number = data?.whatsapp_number || "";
        const greeting = data?.defaultGreeting || data?.whatsapp_message || "Hello";
        if (number) {
          setWhatsAppUrl(buildWhatsappUrl(number, greeting));
        } else {
          setWhatsAppUrl(`https://wa.me/?text=${encodeURIComponent(greeting)}`);
        }
      })
      .catch(() => {
        // Always show with fallback URL
        setWhatsAppUrl(buildWhatsappUrl("+92 371 1327029", "Hello"));
      });
  }, [API_BASE_URL]);

  if (!whatsappUrl) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          className="absolute top-1 right-1 p-1 text-white/80 hover:text-white"
          aria-label="Close"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-3 w-3"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      )}
      <Link
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg hover:bg-[#1eb555] transition-all hover:scale-110 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2"
        aria-label="Chat with us on WhatsApp"
      >
        <img
          src="/images/whattsapp.png"
          alt="WhatsApp"
          className="h-8 w-8 object-contain"
        />
      </Link>
    </div>
  );
}