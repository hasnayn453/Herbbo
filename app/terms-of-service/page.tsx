"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function TermsOfServiceRedirect() {
  useEffect(() => {
    window.location.replace("/terms");
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-accent font-sans">
      <main className="flex-1 max-w-3xl mx-auto px-4 md:px-8 py-12 text-center">
        <h1 className="text-2xl font-bold text-[#0f172a] mb-4">
          Redirecting...
        </h1>
        <p className="text-[#0f172a]/70 mb-6">
          Please wait while we redirect you to our updated Terms & Conditions
          page.
        </p>
        <Link
          href="/terms"
          className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-primary text-white font-semibold hover:bg-secondary transition-colors"
        >
          Continue to Terms & Conditions <span aria-hidden="true">→</span>
        </Link>
      </main>
    </div>
  );
}
