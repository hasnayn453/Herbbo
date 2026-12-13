"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState, useMemo, useCallback } from "react";
import ProductCard from "@/components/ProductCard";
import { getImageUrl } from "@/lib/config";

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

type Product = {
  id: string;
  name: string;
  image: string;
  price: number;
  rating: number;
  reviews: number;
  status: "in-stock" | "sold-out" | "sale";
  category: string;
  originalPrice?: number;
  stock?: number;
};

type ViewMode = "grid" | "list";
type AvailabilityFilter = "all" | "in-stock" | "out-of-stock";
type PriceFilter = "all" | "under-1000" | "1000-2000" | "over-2000";
type SortOrder = "featured" | "price-low" | "price-high" | "rating";

export default function CollectionPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [availabilityFilter, setAvailabilityFilter] = useState<AvailabilityFilter>("all");
  const [priceFilter, setPriceFilter] = useState<PriceFilter>("all");
  const [sortOrder, setSortOrder] = useState<SortOrder>("featured");

  useEffect(() => {
    let cancelled = false;
    fetchWithRetry("/api/products")
      .then((res) => res.json())
      .then((data: { id: string; title: string; image: string; price: number; rating: number; reviews: number; status: string; category: string; compare_at_price?: number; stock_quantity?: number }[]) => {
        if (!cancelled) {
          setProducts(
            data.map((p) => ({
              id: p.id,
              name: p.title,
              image: getImageUrl(p.image),
              price: p.price,
              rating: p.rating,
              reviews: p.reviews,
              status: p.status as "in-stock" | "sold-out" | "sale",
              category: p.category,
              originalPrice: p.compare_at_price,
              stock: p.stock_quantity,
            }))
          );
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) setLoading(false);
      });
  }, []);

  const filteredAndSorted = useMemo(() => {
    let result = [...products];

    // Availability filter
    if (availabilityFilter === "in-stock") {
      result = result.filter((p) => p.status === "in-stock" || p.status === "sale");
    } else if (availabilityFilter === "out-of-stock") {
      result = result.filter((p) => p.status === "sold-out");
    }

    // Price filter
    if (priceFilter === "under-1000") {
      result = result.filter((p) => p.price < 1000);
    } else if (priceFilter === "1000-2000") {
      result = result.filter((p) => p.price >= 1000 && p.price <= 2000);
    } else if (priceFilter === "over-2000") {
      result = result.filter((p) => p.price > 2000);
    }

    // Sort
    if (sortOrder === "price-low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortOrder === "price-high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortOrder === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [products, availabilityFilter, priceFilter, sortOrder]);

  const hasActiveFilters =
    availabilityFilter !== "all" ||
    priceFilter !== "all" ||
    sortOrder !== "featured";

  const resetFilters = useCallback(() => {
    setAvailabilityFilter("all");
    setPriceFilter("all");
    setSortOrder("featured");
  }, []);

  const viewContent = (
    <div>
      {viewMode === "grid" ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredAndSorted.map((product) => (
            <ProductCard key={product.id} product={product} viewMode="grid" />
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {filteredAndSorted.map((product) => (
            <ProductCard key={product.id} product={product} viewMode="list" />
          ))}
        </div>
      )}
    </div>
  );

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("en-PK", {
      style: "currency",
      currency: "PKR",
      minimumFractionDigits: 2,
    }).format(price).replace("PKR", "Rs.");

  if (loading) {
    return (
      <div className="flex flex-col min-h-screen bg-accent font-sans">
        <main className="flex-1 max-w-7xl mx-auto px-4 py-12">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="rounded-xl overflow-hidden border border-solid border-accent bg-white shadow-sm animate-pulse">
                <div className="h-48 bg-accent" />
                <div className="p-4 flex flex-col gap-2">
                  <div className="h-4 bg-accent/50 rounded w-3/4" />
                  <div className="h-3 bg-accent/50 rounded w-1/2 mt-2" />
                  <div className="h-3 bg-accent/50 rounded w-full mt-1" />
                  <div className="mt-2">
                    <div className="h-8 w-full rounded-lg bg-accent/50" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-accent font-sans">
      <main className="flex-1 max-w-7xl mx-auto px-4 py-12">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-[#0f172a] tracking-tight">
            Our Collection
          </h1>
          <p className="mt-3 text-sm text-secondary font-medium uppercase tracking-wider">
            Quality you can trust
          </p>
        </div>

        {/* Toolbar: view toggle, filters, sort, item count */}
        <div className="flex flex-wrap items-center gap-4 mb-6">
          <div className="flex items-center gap-2 text-sm font-medium text-[#0f172a]">
            <span>View:</span>
            <div className="flex bg-white border border-solid border-accent rounded-lg p-1">
              <button
                onClick={() => setViewMode("grid")}
                className={`px-3 py-1.5 rounded-md text-sm transition-colors ${
                  viewMode === "grid"
                    ? "bg-emerald-600 text-white"
                    : "text-[#0f172a]/70 hover:text-[#0f172a]"
                }`}
                aria-label="Grid view"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`px-3 py-1.5 rounded-md text-sm transition-colors ${
                  viewMode === "list"
                    ? "bg-emerald-600 text-white"
                    : "text-[#0f172a]/70 hover:text-[#0f172a]"
                }`}
                aria-label="List view"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>

          {/* Availability filter */}
          <div className="relative">
            <button
              onClick={() => {
                if (availabilityFilter === "all") setAvailabilityFilter("in-stock");
                else if (availabilityFilter === "in-stock") setAvailabilityFilter("out-of-stock");
                else setAvailabilityFilter("all");
              }}
              className="flex items-center gap-2 px-3 py-1.5 rounded-md border border-solid border-accent bg-white text-sm text-[#0f172a] hover:bg-accent/50 transition-colors"
            >
              {availabilityFilter === "all" ? "All Availability" : availabilityFilter === "in-stock" ? "In Stock" : "Out of Stock"}
              <svg className="w-4 h-4 text-[#0f172a]/50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>

          {/* Price filter */}
          <div className="relative">
            <button
              onClick={() => {
                if (priceFilter === "all") setPriceFilter("under-1000" as const);
                else if (priceFilter === "under-1000") setPriceFilter("1000-2000" as const);
                else if (priceFilter === "1000-2000") setPriceFilter("over-2000" as const);
                else setPriceFilter("all" as const);
              }}
              className="flex items-center gap-2 px-3 py-1.5 rounded-md border border-solid border-accent bg-white text-sm text-[#0f172a] hover:bg-accent/50 transition-colors"
            >
              {priceFilter === "all"
                ? "Price: All"
                : priceFilter === "under-1000"
                ? "Under Rs. 1,000"
                : priceFilter === "1000-2000"
                ? "Rs. 1,000 - 2,000"
                : "Over Rs. 2,000"}
              <svg className="w-4 h-4 text-[#0f172a]/50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>

          {/* Sort */}
          <div className="relative">
            <button
              onClick={() => {
                if (sortOrder === "featured") setSortOrder("price-low" as const);
                else if (sortOrder === "price-low") setSortOrder("price-high" as const);
                else if (sortOrder === "price-high") setSortOrder("rating" as const);
                else setSortOrder("featured" as const);
              }}
              className="flex items-center gap-2 px-3 py-1.5 rounded-md border border-solid border-accent bg-white text-sm text-[#0f172a] hover:bg-accent/50 transition-colors"
            >
              {sortOrder === "featured"
                ? "Sort: Featured"
                : sortOrder === "price-low"
                ? "Price: Low → High"
                : sortOrder === "price-high"
                ? "Price: High → Low"
                : "Top Rated"}
              <svg className="w-4 h-4 text-[#0f172a]/50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>

          {/* Item count */}
          <div className="ml-auto text-sm text-[#0f172a]/70 font-medium">
            {filteredAndSorted.length} item{filteredAndSorted.length !== 1 ? "s" : ""}
          </div>

          {hasActiveFilters && (
            <button
              onClick={resetFilters}
              className="text-emerald-600 text-sm font-medium hover:underline"
            >
              Reset filters
            </button>
          )}
        </div>

        {filteredAndSorted.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <p className="text-[#0f172a]/70">No products match your filters.</p>
            <button
              onClick={resetFilters}
              className="mt-4 px-4 py-2 rounded-md bg-emerald-600 text-white text-sm font-medium hover:bg-emerald-700 transition-colors"
            >
              Reset filters
            </button>
          </div>
        ) : viewContent}
      </main>
    </div>
  );
}
