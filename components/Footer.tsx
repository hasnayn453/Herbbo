"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { SOCIAL_LINKS } from "@/lib/config";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "Collection", href: "/collection" },
  { name: "Top selling", href: "/top-selling" },
  { name: "Weight Loss", href: "/weight-loss" },
  { name: "Health Guides", href: "/health-guides" },
];

export default function Footer() {
  const [year, setYear] = useState("");

  useEffect(() => {
    // One-time mount initialization; client-only date access is required by Next.js
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setYear(new Date().getFullYear().toString());
  }, []);
  return (
    <footer className="bg-secondary border-t border-solid border-primary/30 mt-auto">
      <div className="px-4 mx-auto max-w-7xl py-10 md:py-16">
        {/* Top grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mb-10">
          {/* Column 1: Brand */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex flex-col items-start gap-2 mb-6">
              <Link href="/" className="flex items-center gap-2">
                <img
                  src="/images/herbbo.png"
                  alt="Herbbo logo"
                  className="h-8 w-auto object-contain"
                />
                <span className="font-bold text-xl text-primary tracking-wider">
                  HERBBO
                </span>
              </Link>
              <p className="text-sm text-accent/90 leading-relaxed max-w-xs">
                Your source for natural health and wellness supplements.
              </p>
            </div>
            {/* Social links */}
            <div className="flex gap-3">
              <Link
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center hover:opacity-70 transition-opacity"
                aria-label="Instagram"
              >
                <img
                  src="/images/instagram.png"
                  alt="Instagram"
                  className="w-6 h-6 object-contain"
                />
              </Link>
              <Link
                href={SOCIAL_LINKS.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center hover:opacity-70 transition-opacity"
                aria-label="TikTok"
              >
                <img
                  src="/images/tiktok.png"
                  alt="TikTok"
                  className="w-6 h-6 object-contain"
                />
              </Link>
            </div>
          </div>

          {/* Column 2: Quick links */}
          <div>
            <h3 className="text-sm font-bold text-[#0f172a] uppercase tracking-wider mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-accent/90 hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div>
            <h3 className="text-sm font-bold text-[#0f172a] uppercase tracking-wider mb-4">
              Contact Us
            </h3>
            <ul className="space-y-2 text-sm text-white">
              <li className="flex items-start gap-2">
                <span className="flex-shrink-0 mt-[3px] text-white">📍</span>
                <span className="text-white">Multan, Punjab, Pakistan</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="flex-shrink-0 text-white">📞</span>
                <span className="text-white">+92 371 1327029</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="flex-shrink-0 text-white">✉️</span>
                <span className="text-white">herbbo3241@gmail.com</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Empty for spacing */}
          <div />
        </div>

        {/* Bottom bar: copyright */}
        <div className="border-t border-solid border-primary/30 pt-8 md:pt-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4" />
          {year && (
            <p className="text-xs text-accent/70">
              &copy; {year} Herbbo. All rights reserved.
            </p>
          )}
        </div>
      </div>
    </footer>
  );
}