import Link from "next/link";

export const metadata = {
  title: "Terms & Conditions | Herbbo",
  description: "Herbbo's Terms & Conditions. Website usage, pricing in PKR, payment methods (COD, JazzCash, EasyPaisa, Raast, Bank Transfer), and liability limits.",
};

export default function TermsOfService() {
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
        <h1 className="text-3xl md:text-4xl font-bold text-[#0f172a] mb-6 text-center">
          Terms & Conditions
        </h1>

        <div className="prose prose-lg text-[#0f172a]/90 max-w-none">
          <h2 className="text-2xl font-bold text-[#0f172a] mt-8 mb-4">
            1. Acceptance of Terms
          </h2>
          <p>
            By accessing or using the Herbbo website and placing orders through
            our website, you agree to be bound by these Terms & Conditions. If
            you do not agree to these terms, please do not use our website or
            place an order.
          </p>

          <h2 className="text-2xl font-bold text-[#0f172a] mt-8 mb-4">
            2. Eligibility
          </h2>
          <p>
            You must be at least 18 years of age to use our website and place an
            order. By using our website, you represent that you are at least 18
            years old and have the legal capacity to enter into this agreement.
          </p>

          <h2 className="text-2xl font-bold text-[#0f172a] mt-8 mb-4">
            3. Orders and Acceptance
          </h2>
          <p>
            Placing an order through our website constitutes an offer to
            purchase the product(s) listed in your order. All orders are subject
            to acceptance by Herbbo. We reserve the right to accept or decline
            your order for any reason, including if the product is out of stock,
            priced incorrectly, or unavailable for shipping to your location.
          </p>

          <h2 className="text-2xl font-bold text-[#0f172a] mt-8 mb-4">
            4. Pricing and Payment Methods
          </h2>
          <p>
            All prices are displayed in Pakistani Rupees (PKR) and are inclusive
            of applicable taxes unless otherwise stated. We reserve the right to
            change prices at any time without prior notice. Prices displayed at
            the time of order placement will be honored.
          </p>
          <p>
            Accepted payment methods include:
          </p>
          <ul className="list-disc pl-6 mb-4 text-[#0f172a]/90">
            <li>Cash on Delivery (COD)</li>
            <li>JazzCash</li>
            <li>EasyPaisa</li>
            <li>Raast</li>
            <li>Bank Transfer / Debit/Credit Card</li>
          </ul>

          <h2 className="text-2xl font-bold text-[#0f172a] mt-8 mb-4">
            5. Product Information
          </h2>
          <p>
            We strive to display accurate product descriptions, images, and
            prices on our website. However, we do not guarantee that product
            descriptions, images, or other content is completely accurate,
            current, or complete. Actual product appearance may vary slightly
            from images shown.
          </p>

          <h2 className="text-2xl font-bold text-[#0f172a] mt-8 mb-4">
            6. Availability
          </h2>
          <p>
            All products are subject to availability. We reserve the right to
            discontinue any product at any time without notice. If a product you
            ordered becomes unavailable, we will notify you and issue a full
            refund for that item.
          </p>

          <h2 className="text-2xl font-bold text-[#0f172a] mt-8 mb-4">
            7. Shipping and Delivery
          </h2>
          <p>
            Orders are typically processed within 1–3 business days. Delivery
            times vary depending on your location and product availability.
            Please refer to our Shipping & Delivery Policy for more details.
          </p>

          <h2 className="text-2xl font-bold text-[#0f172a] mt-8 mb-4">
            8. Returns and Refunds
          </h2>
          <p>
            Returns and refunds are governed by our Return, Refund & Exchange
            Policy, which is incorporated into these Terms by reference. Please
            refer to that policy for full details on returns, refunds, and
            exchanges.
          </p>

          <h2 className="text-2xl font-bold text-[#0f172a] mt-8 mb-4">
            9. Health & Herbal Disclaimer
          </h2>
          <p>
            Herbbo products are natural herbal supplements intended to support
            general wellness. They are not intended to diagnose, treat, cure, or
            prevent any medical disease. If you are pregnant, nursing, taking
            medication, or have a medical condition, please consult a qualified
            doctor before use.
          </p>

          <h2 className="text-2xl font-bold text-[#0f172a] mt-8 mb-4">
            10. Disclaimer of Warranties
          </h2>
          <p>
            Our products and website are provided on an &quot;as is&quot; and
            &quot;as available&quot; basis without warranties of any kind,
            either express or implied, to the fullest extent permitted by law.
          </p>

          <h2 className="text-2xl font-bold text-[#0f172a] mt-8 mb-4">
            11. Limitation of Liability
          </h2>
          <p>
            To the fullest extent permitted by law, Herbbo shall not be liable
            for any indirect, incidental, special, consequential, or punitive
            damages, or any loss of profits or revenue, whether incurred
            directly or indirectly, or any loss of data, use, goodwill, or other
            intangible losses, resulting from your access to or use of our
            website or products.
          </p>

          <h2 className="text-2xl font-bold text-[#0f172a] mt-8 mb-4">
            12. Governing Law
          </h2>
          <p>
            These Terms shall be governed by and construed in accordance with
            the laws of Pakistan, without regard to its conflict of law
            provisions.
          </p>

          <h2 className="text-2xl font-bold text-[#0f172a] mt-8 mb-4">
            13. Contact Us
          </h2>
          <p>
            If you have any questions about these Terms & Conditions, please
            contact us:
          </p>
          <ul className="list-disc pl-6 mb-4 text-[#0f172a]/90">
            <li>
              <strong>Email:</strong>
              {process.env.NEXT_PUBLIC_SUPPORT_EMAIL ||
                "herbbo3241@gmail.com"}
            </li>
            <li>
              <strong>WhatsApp:</strong>
              {process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ||
                "+92 371 1327029"}
            </li>
            <li>
              <strong>Address:</strong> Multan, Punjab, Pakistan
            </li>
          </ul>
        </div>
      </main>
    </div>
  );
}
