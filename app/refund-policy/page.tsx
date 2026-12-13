import Link from "next/link";

export const metadata = {
  title: "Return, Refund & Exchange Policy | Herbbo",
  description: "Herbbo's Return & Refund Policy. Eligible products are 100% refundable. Approved refunds processed within 5-7 working days. Learn about return eligibility and how to request a return.",
};

export default function RefundPolicy() {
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
          Return, Refund & Exchange Policy
        </h1>

        <div className="prose prose-lg text-[#0f172a]/90 max-w-none">
          <h2 className="text-2xl font-bold text-[#0f172a] mt-8 mb-4">
            1. Our Guarantee
          </h2>
          <p>
            We stand behind the quality of our herbal products. Eligible products
            are <strong>100% refundable</strong> under our store return
            conditions. If you are not completely satisfied with your purchase,
            you may be eligible for a refund or exchange under the terms below.
          </p>

          <h2 className="text-2xl font-bold text-[#0f172a] mt-8 mb-4">
            2. Return Eligibility Rules
          </h2>
          <p>
            To be eligible for a return, your item must meet all of the following
            criteria:
          </p>
          <ul className="list-disc pl-6 mb-4 text-[#0f172a]/90">
            <li>
              The product must be unused and in its original condition
            </li>
            <li>
              The item must be in its original, unopened packaging
            </li>
            <li>
              The return request must be made within <strong>7 days of
              delivery</strong>
            </li>
            <li>
              Perishable or consumable herbal products that have been opened or
              used cannot be returned for hygiene and safety reasons
            </li>
          </ul>

          <h2 className="text-2xl font-bold text-[#0f172a] mt-8 mb-4">
            3. What Qualifies for a Full Refund
          </h2>
          <ul className="list-disc pl-6 mb-4 text-[#0f172a]/90">
            <li>
              Damaged or defective items received
            </li>
            <li>
              Incorrect items shipped (wrong product or variant)
            </li>
            <li>
              Unopened, unused items returned within the 7-day window
            </li>
          </ul>

          <h2 className="text-2xl font-bold text-[#0f172a] mt-8 mb-4">
            4. Refund Timeline
          </h2>
          <p>
            Once we receive and inspect your returned item, we will notify you of
            the approval or rejection of your refund. If approved, your refund
            will be processed within <strong>5–7 working days</strong>, and the
            credit will be applied to your original method of payment.
          </p>

          <h2 className="text-2xl font-bold text-[#0f172a] mt-8 mb-4">
            5. How to Request a Return or Refund
          </h2>
          <ol className="list-decimal pl-6 mb-4 text-[#0f172a]/90">
            <li>
              Contact us at{" "}
              {process.env.NEXT_PUBLIC_SUPPORT_EMAIL ||
                "herbbo3241@gmail.com"} or via WhatsApp at{" "}
              {process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ||
                "+92 371 1327029"} with your order number and reason for return.
            </li>
            <li>
              Our team will review your request and provide return instructions
              if eligible.
            </li>
            <li>
              Ship the item back to us in its original packaging. You are
              responsible for return shipping costs unless the item is defective
              or incorrect.
            </li>
            <li>
              Once we receive and inspect the item, we will process your refund.
            </li>
          </ol>

          <h2 className="text-2xl font-bold text-[#0f172a] mt-8 mb-4">
            6. Exchanges
          </h2>
          <p>
            If you wish to exchange an item for a different size or variant,
            please contact us. We will do our best to accommodate your request
            subject to product availability.
          </p>

          <h2 className="text-2xl font-bold text-[#0f172a] mt-8 mb-4">
            7. Damaged or Incorrect Items
          </h2>
          <p>
            If you receive a damaged or incorrect item, please contact us
            immediately with photos of the item and packaging. We will arrange a
            replacement or refund at no additional cost to you, including return
            shipping.
          </p>

          <h2 className="text-2xl font-bold text-[#0f172a] mt-8 mb-4">
            8. Non-Refundable Items
          </h2>
          <ul className="list-disc pl-6 mb-4 text-[#0f172a]/90">
            <li>Opened or used herbal/consumable products</li>
            <li>Items returned after the 7-day window</li>
            <li>Items not in original packaging</li>
            <li>Gift cards or promotional items</li>
          </ul>

          <h2 className="text-2xl font-bold text-[#0f172a] mt-8 mb-4">
            9. Contact Us
          </h2>
          <p>
            If you have any questions about our return and refund policy, please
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
