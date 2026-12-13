import Link from "next/link";
import ProductPageClient from "./ProductPageClient";

// Fetch with timeout and retry for resilience on cold-started Render services
async function fetchWithRetry(
  url: string,
  maxRetries = 3,
  timeoutMs = 15000
): Promise<Response> {
  let lastError: Error | null = null;
  for (let attempt = 0; attempt < maxRetries; attempt++) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const res = await fetch(url, { signal: controller.signal });
      clearTimeout(timeoutId);
      if (res.ok) return res;
      throw new Error(`HTTP ${res.status}`);
    } catch (err) {
      lastError = err as Error;
      clearTimeout(timeoutId);
      if (attempt < maxRetries - 1) {
        await new Promise((resolve) => setTimeout(resolve, 1000 * (attempt + 1)));
      }
    }
  }
  throw lastError || new Error("Request failed after retries");
}

export const metadata = {
  title: "Product Details | Herbbo",
  description: "Discover Herbbo's natural herbal supplements. Quality ingredients, clear usage instructions, and safe storage guidance for your wellness journey.",
};

export default async function ProductPage({
  params,
}: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const res = await fetchWithRetry(`${process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8001"}/api/products/${id}`);
  if (!res.ok) {
    return (
      <div className="flex flex-col min-h-screen bg-accent font-sans">
        <main className="flex-1 max-w-2xl mx-auto px-4 py-12">
          <h1 className="text-2xl font-bold text-[#0f172a] mb-6">
            Product Not Found
          </h1>
          <div className="bg-white rounded-xl border border-solid border-accent p-6 shadow-sm">
            <p className="text-[#0f172a]/70 mb-4">
              The product you&rsquo;re looking for doesn&rsquo;t exist.
            </p>
            <Link
              href="/collection"
              className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-primary text-white font-semibold hover:bg-secondary transition-colors"
            >
              Browse Collection <span aria-hidden="true">→</span>
            </Link>
          </div>
        </main>
      </div>
    );
  }

  const data = await res.json();

  const product = {
    id: data.id,
    name: data.title,
    image: data.image,
    price: data.price,
    rating: data.rating,
    reviews: data.reviews,
    status: data.status as "in-stock" | "sold-out" | "sale",
    category: data.category,
    description: data.description,
  };

  return <ProductPageClient product={product} />;
}
