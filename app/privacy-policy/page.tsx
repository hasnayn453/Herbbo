import Link from "next/link";

export const metadata = {
  title: "Privacy Policy | Herbbo",
  description: "Read Herbbo's Privacy Policy. We never sell or share your personal information. Your data is used solely to process your orders and provide customer service.",
};

export default function PrivacyPolicy() {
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
          Privacy Policy
        </h1>

        <div className="prose prose-lg text-[#0f172a]/90 max-w-none">
          <h2 className="text-2xl font-bold text-[#0f172a] mt-8 mb-4">
            1. Introduction
          </h2>
          <p>
            Welcome to Herbbo. We are committed to protecting your privacy and
            ensuring your personal information is handled in a safe and
            responsible manner. This Privacy Policy explains how we collect, use,
            disclose, and safeguard the information you provide when you visit our
            website or place an order with us.
          </p>

          <h2 className="text-2xl font-bold text-[#0f172a] mt-8 mb-4">
            2. Information We Collect
          </h2>
          <p>
            We may collect the following types of personal information when you
            visit our site or place an order:
          </p>
          <ul className="list-disc pl-6 mb-4 text-[#0f172a]/90">
            <li>
              Name and contact details (name, email address, phone number)
            </li>
            <li>Delivery address for shipping your order</li>
            <li>
              Order history and purchase details (items, quantities, total)
            </li>
            <li>Any messages or inquiries you send via contact forms or email</li>
          </ul>

          <h2 className="text-2xl font-bold text-[#0f172a] mt-8 mb-4">
            3. How We Use Your Information
          </h2>
          <p>We use the information we collect to:</p>
          <ul className="list-disc pl-6 mb-4 text-[#0f172a]/90">
            <li>Process and fulfill your orders</li>
            <li>
              Communicate with you about your orders, shipping, and delivery
            </li>
            <li>
              Provide customer support and respond to your inquiries
            </li>
            <li>Improve our website, products, and services</li>
            <li>
              Send occasional updates about new products or promotions (you may
              opt out at any time)
            </li>
          </ul>

          <h2 className="text-2xl font-bold text-[#0f172a] mt-8 mb-4">
            4. Your Information Is Never Sold or Shared
          </h2>
          <p>
            <strong
              >We never sell, rent, trade, or share your personal information
              with any third party.</strong
            >
            Your data is used solely by Herbbo to process your orders and provide
            customer service. We do not share your information with advertising
            networks, data brokers, telemarketers, or any other external
            organizations. The only exception is when disclosure is necessary to
            fulfill your order (for example, sharing your delivery address with
            our courier partner) or as required by law.
          </p>

          <h2 className="text-2xl font-bold text-[#0f172a] mt-8 mb-4">
            5. Data Storage and Security
          </h2>
          <p>
            We store your information securely using industry-standard security
            measures to protect it from unauthorized access, alteration,
            disclosure, or destruction. All payment processing is handled by
            secure, trusted third-party payment processors, and we do not store
            your full payment card details on our servers.
          </p>

          <h2 className="text-2xl font-bold text-[#0f172a] mt-8 mb-4">
            6. Cookies and Session Usage
          </h2>
          <p>
            We may use cookies and similar technologies to improve your browsing
            experience, remember your preferences, maintain your shopping cart,
            and analyze site traffic. We also use a secure session cookie to keep
            you logged in if you create an account. You can manage or disable
            cookies through your browser settings at any time, though disabling
            cookies may affect some site functionality.
          </p>

          <h2 className="text-2xl font-bold text-[#0f172a] mt-8 mb-4">
            7. Your Rights
          </h2>
          <p>You have the right to:</p>
          <ul className="list-disc pl-6 mb-4 text-[#0f172a]/90">
            <li>Request access to the personal data we hold about you</li>
            <li>Request correction or deletion of your personal data</li>
            <li>Object to or restrict the processing of your data</li>
            <li>Withdraw your consent at any time</li>
          </ul>
          <p>
            To exercise any of these rights, please contact us using the details
            in our Contact section below.
          </p>

          <h2 className="text-2xl font-bold text-[#0f172a] mt-8 mb-4">
            8. Changes to This Policy
          </h2>
          <p>
            We may update this Privacy Policy from time to time to reflect
            changes in our practices or legal requirements. We encourage you to
            review this page periodically for any changes. Changes are effective
            immediately upon posting.
          </p>

          <h2 className="text-2xl font-bold text-[#0f172a] mt-8 mb-4">
            9. Contact Us
          </h2>
          <p>
            If you have any questions about this Privacy Policy or how we handle
            your personal information, please contact us:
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
