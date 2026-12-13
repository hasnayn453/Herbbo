import Link from "next/link";
import FAQAccordion from "@/components/FAQAccordion";

export const metadata = {
  title: "FAQ | Herbbo",
  description: "Frequently asked questions about Herbbo - delivery across Pakistan, COD verification, order tracking, product usage, ingredients, and refund process.",
};

type FAQ = {
  question: string;
  answer: string;
};

const FAQS: FAQ[] = [
  {
    question: "Do you deliver across Pakistan?",
    answer:
      "Yes, we deliver nationwide across Pakistan. Our courier partners cover all major cities and towns. Estimated delivery is 1–5 working days depending on your location.",
  },
  {
    question: "How does Cash on Delivery (COD) work?",
    answer:
      "With COD, you pay when your order is delivered. Before dispatch, our team will contact you via WhatsApp, SMS, or phone call to confirm your order and delivery address. Please ensure your phone number is correct and you're available to confirm.",
  },
  {
    question: "How can I track my order?",
    answer:
      "Once your order is shipped, you'll receive a tracking number via email or WhatsApp. You can use it to monitor your delivery on the courier's website.",
  },
  {
    question: "What is your refund process?",
    answer:
      "Eligible products are 100% refundable. Approved refunds are processed within 5–7 working days. Items must be unopened, unused, and returned within 7 days of delivery. Contact us via email or WhatsApp to start a return request.",
  },
  {
    question: "Are your herbal products safe?",
    answer:
      "Our products are natural herbal supplements made with laboratory-certified ingredients. They are not intended to diagnose, treat, cure, or prevent any disease. If you are pregnant, nursing, taking medication, or have a medical condition, consult a qualified doctor before use.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept Cash on Delivery (COD), JazzCash, EasyPaisa, Raast, and Bank Transfer/Debit/Credit Card.",
  },
  {
    question: "How can I contact customer support?",
    answer:
      "You can reach us via email, WhatsApp, or visit our contact page. Our support team is available Mon–Sat, 10:00 AM – 6:00 PM PKT.",
  },
  {
    question: "Do you have a physical store?",
    answer:
      "Currently, Herbbo operates online with delivery across Pakistan. You can place orders through our website and pay via Cash on Delivery or online payment methods.",
  },
];

export default function FAQPage() {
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

      <main className="flex-1 max-w-3xl mx-auto px-4 md:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-[#0f172a] mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-[#0f172a]/80">
            Find answers to common questions about ordering, delivery, and our
            herbal products.
          </p>
        </div>

        <FAQAccordion items={FAQS} />

        <div className="mt-12 bg-accent rounded-xl border border-solid border-primary/30 p-8 md:p-12">
          <h3 className="text-xl font-bold text-[#0f172a] mb-3 text-center">
            Still have questions?
          </h3>
          <p className="text-[#0f172a]/80 text-center mb-6">
            Contact us directly — we&rsquo;re happy to help.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "923711327029"}?text=Hello`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-emerald-500 text-white font-semibold hover:bg-emerald-600 transition-colors"
            >
              <span>💬</span> WhatsApp Support
            </a>
            <a
              href={`mailto:${process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "herbbo3241@gmail.com"}`}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-solid border-accent bg-white text-[#0f172a] font-semibold hover:bg-accent/50 transition-colors"
            >
              <span>✉️</span> Email Support
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
