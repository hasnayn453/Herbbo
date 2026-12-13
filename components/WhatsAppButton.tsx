"use client";

import Link from "next/link";
import { WhatsAppIcon } from "./Icons";
import { buildWhatsappUrl } from "@/lib/config";
import { API_BASE_URL } from "@/lib/config";
import { useEffect, useState } from "react";

// Fallback WhatsApp number used when settings API is unavailable or returns no number.
const DEFAULT_WHATSAPP_NUMBER = "+92 371 1327029";

export default function WhatsAppButton({
  className,
  label = "Chat on WhatsApp",
}: {
  className?: string;
  label?: string;
}) {
  const [whatsappUrl, setWhatsAppUrl] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch(`${API_BASE_URL}/api/settings/`)
      .then((res) => {
        if (!res.ok) throw new Error("Settings not available");
        return res.json();
      })
      .then((data: { whatsapp_number?: string; whatsapp_message?: string }) => {
        if (cancelled) return;
        const number = data?.whatsapp_number || DEFAULT_WHATSAPP_NUMBER;
        const greeting = data?.whatsapp_message || "Hello";
        setWhatsAppUrl(buildWhatsappUrl(number, greeting));
      })
      .catch(() => {
        if (cancelled) return;
        setWhatsAppUrl(buildWhatsappUrl(DEFAULT_WHATSAPP_NUMBER, "Hello"));
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (!whatsappUrl) return null;

  return (
    <Link
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`flex items-center gap-2 rounded-lg border border-solid border-accent bg-white px-5 py-2.5 text-sm font-medium text-[#0B552B] hover:bg-[#0B552B]/10 transition-colors ${className ?? ""}`}
      aria-label={label}
    >
      <WhatsAppIcon className="h-5 w-5 text-[#25D366]" />
      <span>{label}</span>
    </Link>
  );
}
