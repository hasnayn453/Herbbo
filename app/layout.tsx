import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ClientLayout from "@/components/ClientLayout";
import type { ReactNode } from "react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    template: "%s | Herbbo",
    default: "Herbbo - Natural Health & Wellness Supplements",
  },
  description:
    "Herbbo - Your trusted source for natural health supplements and wellness products.",
  keywords: [
    "herbal supplements",
    "natural health",
    "wellness products",
    "herbbo",
  ],
  authors: [{ name: "Herbbo" }],
  openGraph: {
    title: "Herbbo - Natural Health & Wellness Supplements",
    description:
      "Herbbo - Your trusted source for natural health supplements and wellness products.",
    type: "website",
    locale: "en_PK",
  },
  twitter: {
    card: "summary_large_image",
    title: "Herbbo - Natural Health & Wellness Supplements",
    description:
      "Herbbo - Your trusted source for natural health supplements and wellness products.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-accent">
        <link rel="icon" href="/images/new-logo.jpeg" sizes="any" />
        <link rel="apple-touch-icon" href="/images/new-logo.jpeg" />
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
