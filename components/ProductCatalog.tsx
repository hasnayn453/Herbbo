"use client";

import Link from "next/link";
import Image from "next/image";
import ProductCard from "./ProductCard";
import { useEffect, useState } from "react";
import { API_BASE_URL } from "@/lib/config";
import { StaggeredReveal } from "./ScrollReveal";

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

type DjangoProduct = {
  id: number;
  title: string;
  image?: string | null;
  price: number | string;
  rating?: number | string;
  reviews?: number | string;
  is_on_sale?: boolean;
  in_stock?: boolean;
  category?: string | null;
  compare_at_price?: number | string;
  stock_quantity?: number | string;
};

export default function ProductCatalog() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(`${API_BASE_URL}/api/products/`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data: DjangoProduct[]) => {
        const mapped = data.map((p) => ({
          id: String(p.id),
          name: p.title,
          image: p.image || "/images/products/product-placeholder.svg",
          price: Number(p.price),
          rating: Number(p.rating || 0),
          reviews: Number(p.reviews || 0),
          status: (p.in_stock ? (p.is_on_sale ? "sale" : "in-stock") : "sold-out") as "in-stock" | "sold-out" | "sale",
          category: p.category || "",
          originalPrice: p.compare_at_price ? Number(p.compare_at_price) : undefined,
          stock: p.stock_quantity ? Number(p.stock_quantity) : undefined,
        }));
        setProducts(mapped);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch products:", err);
        let errorMsg = "Unable to load products.";
        if (err.message) {
          if (err.message.startsWith("HTTP ")) {
            errorMsg = `Unable to load products. Server returned ${err.message}.`;
          } else if (err.message.includes("fetch")) {
            errorMsg = "Unable to connect to the Django backend. Is it running on port 8001?";
          } else {
            errorMsg = `Unable to load products: ${err.message}`;
          }
        }
        setError(errorMsg);
        setLoading(false);
      });
  }, [API_BASE_URL]);

  return (
    <section className="py-16 bg-white">
      <div className="px-4 mx-auto max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0f172a] tracking-tight">
            Laboratory-Certified Nutritional &amp; Wellness Supplements:
          </h2>
          <p className="mt-3 text-sm text-secondary font-medium uppercase tracking-wider">
            Quality you can trust
          </p>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <p className="text-[#0f172a]/70">Loading products...</p>
          </div>
        ) : error ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="bg-red-50 border border-solid border-red-200 rounded-lg p-6 max-w-md mx-auto">
              <h3 className="text-red-800 font-bold text-lg mb-2">Unable to load products</h3>
              <p className="text-red-700 text-sm mb-4">{error}</p>
              <button
                onClick={() => {
                  setLoading(true);
                  setError(null);
                  window.location.reload();
                }}
                className="px-4 py-2 rounded-md bg-red-600 text-white text-sm font-medium hover:bg-red-700 transition-colors"
              >
                Retry
              </button>
            </div>
          </div>
        ) : products.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <p className="text-[#0f172a]/70">No products available.</p>
          </div>
        ) : (
          <StaggeredReveal staggerDelay={80} className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </StaggeredReveal>
        )}
      </div>
    </section>
  );
}
