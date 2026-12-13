import Link from "next/link";

export const metadata = {
  title: "Shipping & Delivery Policy | Herbbo",
  description: "Herbbo's Shipping & Delivery Policy. Nationwide delivery across Pakistan, 2-5 working days, free shipping on orders over Rs. 3,000, and Cash on Delivery confirmation via WhatsApp/SMS/call.",
};

export default function ShippingPolicy() {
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
          Shipping & Delivery Policy
        </h1>

        <div className="prose prose-lg text-[#0f172a]/90 max-w-none">
          <h2 className="text-2xl font-bold text-[#0f172a] mt-8 mb-4">
            1. Order Processing
          </h2>
          <p>
            All orders are processed within <strong>1–3 business days</strong>
            after payment confirmation. Orders placed on weekends or public
            holidays will be processed on the next business day.
          </p>

          <h2 className="text-2xl font-bold text-[#0f172a] mt-8 mb-4">
            2. Delivery Coverage (Nationwide)
          </h2>
          <p>
            We deliver across all of Pakistan. Our courier partners cover all
            major cities and towns. If your location is in a remote area,
            delivery may take longer and additional charges may apply.
          </p>

          <h2 className="text-2xl font-bold text-[#0f172a] mt-8 mb-4">
            3. Estimated Delivery Windows
          </h2>
          <ul className="list-disc pl-6 mb-4 text-[#0f172a]/90">
            <li>
              <strong>Within Lahore:</strong> 1–2 working days
            </li>
            <li>
              <strong>Other cities in Pakistan:</strong> 3–5 working days
            </li>
            <li><strong>Remote areas:</strong> 5–7 working days</li>
          </ul>
          <p>
            Delivery times are estimates and may vary due to factors beyond our
            control, such as weather conditions, courier delays, or public
            holidays.
          </p>

          <h2 className="text-2xl font-bold text-[#0f172a] mt-8 mb-4">
            4. Shipping Charges & Free Shipping
          </h2>
          <ul className="list-disc pl-6 mb-4 text-[#0f172a]/90">
            <li>
              Standard shipping charges apply based on weight, size, and
              destination, calculated at checkout.
            </li>
            <li>
              <strong>Free shipping</strong> on all orders above
              <strong>Rs. 3,000</strong> within Pakistan.
            </li>
            <li>
              Cash on Delivery (COD) orders may include a nominal handling fee
              depending on order value and location.
            </li>
          </ul>

          <h2 className="text-2xl font-bold text-[#0f172a] mt-8 mb-4">
            5. Cash on Delivery (COD) Confirmation
          </h2>
          <p>
            All Cash on Delivery orders require confirmation before dispatch. Our
            team will contact you via <strong>WhatsApp, SMS, or phone call</strong>
            to verify your order and delivery address. Please ensure your phone
            number is correct and you are available to confirm. Unconfirmed COD
            orders may be cancelled after 48 hours.
          </p>

          <h2 className="text-2xl font-bold text-[#0f172a] mt-8 mb-4">
            6. Order Tracking
          </h2>
          <p>
            Once your order is shipped, you will receive a tracking number via
            email or WhatsApp. You can use this tracking number to monitor the
            status of your delivery on the courier&rsquo;s website.
          </p>

          <h2 className="text-2xl font-bold text-[#0f172a] mt-8 mb-4">
            7. Delivery Issues
          </h2>
          <p>
            If your delivery is delayed or you encounter any issues with your
            delivery, please contact us and we will investigate and assist you
            promptly.
          </p>

          <h2 className="text-2xl font-bold text-[#0f172a] mt-8 mb-4">
            8. Contact Us
          </h2>
          <p>
            If you have any questions about shipping or delivery, please contact
            us:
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
