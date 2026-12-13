"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useCart } from "@/components/CartContext";
import { buildWhatsappUrl, getImageUrl } from "@/lib/config";
import HealthDisclaimer from "@/components/HealthDisclaimer";

// Fallback WhatsApp number used when settings API is unavailable.
const DEFAULT_WHATSAPP_NUMBER = "+92 371 1327029";

// Fetch with timeout and retry for resilience on cold-started Render services
async function fetchWithRetry(
  url: string,
  options: RequestInit,
  maxRetries = 3,
  timeoutMs = 15000
): Promise<Response> {
  let lastError: Error | null = null;
  for (let attempt = 0; attempt < maxRetries; attempt++) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const res = await fetch(url, { ...options, signal: controller.signal });
      clearTimeout(timeoutId);
      if (res.ok) return res;
      // Don't retry on client errors (4xx)
      if (res.status >= 400 && res.status < 500) {
        throw new Error(`HTTP ${res.status}`);
      }
      throw new Error(`HTTP ${res.status}`);
    } catch (err) {
      lastError = err as Error;
      clearTimeout(timeoutId);
      if (attempt < maxRetries - 1) {
        // Exponential backoff: 1s, 2s, 4s
        await new Promise((resolve) => setTimeout(resolve, 1000 * (attempt + 1)));
      }
    }
  }
  throw lastError || new Error("Request failed after retries");
}

export default function CheckoutPage() {
  const { state, clear } = useCart();
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [whatsappUrl, setWhatsAppUrl] = useState<string | null>(null);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const subtotal = state.items.reduce((sum, i) => sum + i.price * i.qty, 0);

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("en-PK", {
      style: "currency",
      currency: "PKR",
      minimumFractionDigits: 2,
    }).format(price).replace("PKR", "Rs.");

  useEffect(() => {
    let cancelled = false;
    fetch("/api/settings")
      .then((res) => res.json())
      .then((data: { whatsapp_number?: string; whatsapp_message?: string }) => {
        if (!cancelled) {
          const number = data?.whatsapp_number || process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "";
          const greeting = data?.whatsapp_message || process.env.WHATSAPP_DEFAULT_MESSAGE || "Hello";
          setWhatsAppUrl(buildWhatsappUrl(number, greeting));
        }
      })
      .catch(() => {
        setWhatsAppUrl(null);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting || orderPlaced) return;
    setSubmitting(true);
    setMessage("");

    const formData = new FormData(e.currentTarget);
    const name = formData.get("name") as string;
    const phone = formData.get("phone") as string;
    const email = formData.get("email") as string;
    const address = formData.get("address") as string;
    const note = formData.get("note") as string;

    // Validate phone number format (basic international format)
    const phoneRegex = /^\+?[1-9]\d{6,14}$/;
    const phoneDigits = phone.replace(/\s/g, "");
    if (!phoneRegex.test(phoneDigits)) {
      setMessage("Please enter a valid phone number (e.g., +923711327029).");
      setSubmitting(false);
      return;
    }

    // Generate idempotency key to prevent duplicate orders on retry
    const idempotencyKey = crypto.randomUUID();

    try {
      const orderResponse = await fetchWithRetry("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Idempotency-Key": idempotencyKey,
        },
        body: JSON.stringify({
          full_name: name,
          phone_number: phone,
          delivery_address: address,
          email: email,
          customer_note: note,
          items: state.items.map((item) => ({
            id: item.id,
            name: item.name,
            image: getImageUrl(item.image),
            price: item.price,
            qty: item.qty,
          })),
          total_amount: subtotal,
          status: "pending",
        }),
      });

      await orderResponse.json();

      setOrderPlaced(true);
      setMessage("Opening WhatsApp to complete your order...");
      window.open(whatsappUrl || buildWhatsappUrl(DEFAULT_WHATSAPP_NUMBER, "Hello"), "_blank");
      clear();
      setMessage("Order placed! WhatsApp opened to confirm your order.");
    } catch (err) {
      console.error("Checkout error:", err);
      setMessage("Failed to place order. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const isEmpty = state.items.length === 0;

  return (
    <div className="flex flex-col min-h-screen bg-accent font-sans">
      <main className="flex-1 max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-2xl font-bold text-[#0f172a] mb-6">Checkout</h1>

        {isEmpty ? (
          <div className="bg-white rounded-xl border border-solid border-accent p-6 shadow-sm">
            <h2 className="text-lg font-semibold mb-4">Your cart is empty</h2>
            <p className="text-[#0f172a]/70 mb-6">
              Add some products to your cart before checking out.
            </p>
            <Link
              href="/collection"
              className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-primary text-white font-semibold hover:bg-secondary transition-colors"
            >
              Browse Products <span aria-hidden="true">→</span>
            </Link>
          </div>
        ) : (
          <>
            <div className="bg-white rounded-xl border border-solid border-accent p-6 shadow-sm">
              <h2 className="text-lg font-semibold mb-4">Your Order</h2>
              <div className="space-y-4">
                {state.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-4"
                  >
                    <div className="relative h-12 w-12 flex-shrink-0 rounded-lg overflow-hidden border border-solid border-accent">
                      <img
                        src={getImageUrl(item.image)}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-[#0f172a] line-clamp-1">
                        {item.name}
                      </h3>
                      <p className="text-sm text-accent/70">
                        {formatPrice(item.price)} × {item.qty}
                      </p>
                    </div>
                    <span className="font-bold text-[#0f172a]">
                      {formatPrice(item.price * item.qty)}
                    </span>
                  </div>
                ))}
                <div className="border-t border-solid border-accent pt-4 flex justify-between text-lg font-bold text-[#0f172a]">
                  <span>Total</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
              </div>
            </div>

            <div className="mt-6 bg-white rounded-xl border border-solid border-accent p-6 shadow-sm">
              <h2 className="text-lg font-semibold mb-4">Customer Details</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-[#0f172a] mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    className="w-full rounded-md border border-solid border-accent bg-white px-3 py-2 text-sm text-[#0f172a] focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#0f172a] mb-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    pattern="^\+?[1-9]\d{6,14}$"
                    placeholder="+923711327029"
                    className="w-full rounded-md border border-solid border-accent bg-white px-3 py-2 text-sm text-[#0f172a] focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#0f172a] mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    className="w-full rounded-md border border-solid border-accent bg-white px-3 py-2 text-sm text-[#0f172a] focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#0f172a] mb-1">
                    Delivery Address
                  </label>
                  <textarea
                    name="address"
                    required
                    rows={3}
                    className="w-full rounded-md border border-solid border-accent bg-white px-3 py-2 text-sm text-[#0f172a] focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#0f172a] mb-1">
                    Order Note (optional)
                  </label>
                  <textarea
                    name="note"
                    rows={2}
                    placeholder="Any special instructions for your order..."
                    className="w-full rounded-md border border-solid border-accent bg-white px-3 py-2 text-sm text-[#0f172a] focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  />
                </div>
                <button
                  type="submit"
                  disabled={submitting || orderPlaced}
                  className="w-full flex items-center justify-center gap-2 rounded-lg px-4 py-3 font-bold text-sm motion-safe:transition-all motion-safe:duration-150 motion-safe:active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed bg-primary text-white hover:bg-secondary"
                >
                  {submitting ? "Placing Order..." : orderPlaced ? "Order Placed!" : "Place Order (Cash on Delivery)"}
                </button>
                <HealthDisclaimer compact />
              </form>
            </div>

            {message && (
              <div className="mt-4 p-4 rounded-md bg-blue-50 text-blue-700 border border-solid border-blue-100 text-sm">
                {message}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
