"use client";

import Link from "next/link";
import { useEffect, useState, useRef } from "react";
import { buildWhatsappUrl } from "@/lib/config";

const announcementItems = [
  { text: "100% Organic", href: "/" },
  { text: "Delivery all across Pakistan", href: "/" },
  { text: "Contact on WhatsApp", href: buildWhatsappUrl(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "+92 371 1327029", "Hello") },
];

const AnnouncementItem = ({ item }: { item: (typeof announcementItems)[number] }) => (
  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-solid border-white/20 text-white/90 text-sm font-medium hover:bg-white/20 transition-colors cursor-pointer">
    <span
      className="flex h-4 w-4 items-center justify-center rounded-full bg-white text-[#0B552B] text-[10px] font-bold uppercase tracking-tighter"
      aria-hidden="true"
    >
      ✓
    </span>
    {item.text.startsWith("Contact") ? (
      <Link
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-white hover:text-white/90 transition-colors"
        onClick={(e) => e.stopPropagation()}
      >
        {item.text}
      </Link>
    ) : (
      <Link
        href={item.href}
        className="text-white hover:text-white/90 transition-colors"
        onClick={(e) => e.stopPropagation()}
      >
        {item.text}
      </Link>
    )}
  </div>
);

export default function AnnouncementBar() {
  const [isHidden, setIsHidden] = useState(false);
  const lastScrollY = useRef(0);
  const ticking = useRef(false);

  const handleScroll = () => {
    if (ticking.current) return;
    ticking.current = true;

    window.requestAnimationFrame(() => {
      const currentScrollY = window.scrollY;
      const isScrollingDown = currentScrollY > lastScrollY.current;
      const shouldHide = isScrollingDown && currentScrollY > 10;

      setIsHidden(shouldHide);
      lastScrollY.current = currentScrollY;
      ticking.current = false;
    });
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`bg-primary transition-transform duration-300 ease-out ${
        isHidden ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <div className="flex flex-nowrap px-4 animate-[marquee-ltr_20s_linear_infinite] hover:[animation-play-state:paused]">
        {announcementItems.map((item, i) => (
          <>
            <AnnouncementItem key={i} item={item} />
            <div key={`spacer-${i}`} className="w-8" />
          </>
        ))}
        {announcementItems.map((item, i) => (
          <>
            <AnnouncementItem key={`dup-${i}`} item={item} />
            <div key={`dup-spacer-${i}`} className="w-8" />
          </>
        ))}
      </div>
    </div>
  );
}
