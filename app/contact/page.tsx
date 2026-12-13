import Link from "next/link";
import { buildWhatsappUrl } from "@/lib/config";
import ContactForm from "@/components/ContactForm";

export const metadata = {
  title: "Contact Us | Herbbo",
  description: "Contact Herbbo customer support. Email, WhatsApp, phone, and business hours. Based in Multan, Punjab, Pakistan. Available Mon-Sat, 10:00 AM - 6:00 PM PKT.",
};

export default function ContactPage() {
  const whatsappNumber =
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "+92 371 1327029";
  const supportEmail =
    process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "herbbo3241@gmail.com";
  const whatsappUrl = buildWhatsappUrl(whatsappNumber, "Hello");

  return (
    <div className="flex flex-col min-h-screen bg-accent font-sans">
      <header className="bg-white shadow-sm border-b border-solid border-primary/30">
        <div className="px-4 mx-auto max-w-7xl py-6 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <img
              src="/images/herbbo.png"
              alt="Herbbo logo"
              className="h-8 w-auto object-contain"
            />
          </Link>
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-accent text-[#0f172a] text-sm font-medium hover:bg-accent/50 transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto px-4 md:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-[#0f172a] mb-6">
              Contact Us
            </h1>
            <p className="text-lg text-[#0f172a]/80 mb-8">
              Have a question or need help? We&rsquo;re here to help. Reach out
              to us using any of the methods below.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-accent/50 flex items-center justify-center">
                  <span className="text-[#0f172a]/60">📞</span>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#0f172a]">Phone</h3>
                  <p className="text-[#0f172a]/90">{whatsappNumber}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-accent/50 flex items-center justify-center">
                  <span className="text-[#0f172a]/60">✉️</span>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#0f172a]">Email</h3>
                  <p className="text-[#0f172a]/90">{supportEmail}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-accent/50 flex items-center justify-center">
                  <span className="text-[#0f172a]/60">📍</span>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#0f172a]">Address</h3>
                  <p className="text-[#0f172a]/90">
                    Multan, Punjab, Pakistan
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-accent/50 flex items-center justify-center">
                  <span className="text-[#0f172a]/60">💬</span>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#0f172a]">WhatsApp</h3>
                  <p className="text-[#0f172a]/90">
                    Message us directly on WhatsApp
                  </p>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
                  >
                    Open WhatsApp Chat →
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-accent/50 flex items-center justify-center">
                  <span className="text-[#0f172a]/60">🕒</span>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#0f172a]">Hours</h3>
                  <p className="text-[#0f172a]/90">
                    Mon–Sat, 10:00 AM – 6:00 PM PKT
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <ContactForm supportEmail={supportEmail} />
          </div>
        </div>
      </main>
    </div>
  );
}
