"use client";

import Link from "next/link";
import Image from "next/image";
import { useCart } from "./CartContext";
import { useState } from "react";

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

type ProductCardProps = {
  product: Product;
  viewMode?: "grid" | "list";
};

const StarRating = ({ rating }: { rating: number }) => {
  const fullStars = Math.floor(rating);
  const hasHalf = rating % 1 !== 0;
  const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0);

  return (
    <div className="flex items-center gap-1">
      {[...Array(fullStars)].map((_, i) => (
        <svg
          key={i}
          xmlns="http://www.w3.org/2000/svg"
          className="h-3.5 w-3.5 fill-current text-amber-500"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M12 .587l3.668 7.568 8.332 1.151-6.064 5.828 1.48 8.279-7.416-3.967-7.417 3.967 1.481-8.279-6.064-5.828 8.332-1.151z" />
        </svg>
      ))}
      {hasHalf && (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-3.5 w-3.5 fill-current text-amber-500"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M12 17.27L18.18 21l1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
        </svg>
      )}
      {[...Array(emptyStars)].map((_, i) => (
        <svg
          key={i}
          xmlns="http://www.w3.org/2000/svg"
          className="h-3.5 w-3.5 text-amber-200"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M12 .587l3.668 7.568 8.332 1.151-6.064 5.828 1.48 8.279-7.416-3.967-7.417 3.967 1.481-8.279-6.064-5.828 8.332-1.151z" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
      ))}
      <span className="ml-1 text-xs font-medium text-accent/80">
        ({rating.toFixed(1)})
      </span>
    </div>
  );
};

const OrderNowButton = ({ isSoldOut, onClick }: { isSoldOut: boolean; onClick: (e: React.MouseEvent) => void }) => {
  return (
    <button
      type="button"
      disabled={isSoldOut}
      onClick={onClick}
      className={`w-full flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 font-bold text-sm motion-safe:transition-all motion-safe:duration-150 motion-safe:active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed ${
        isSoldOut
          ? "bg-accent text-accent border border-solid border-accent/50"
          : "bg-emerald-600 text-white hover:bg-emerald-700 border border-solid border-transparent"
      }`}
    >
      Order Now - Cash on Delivery
    </button>
  );
};

export default function ProductCard({
  product,
  viewMode = "grid",
}: ProductCardProps) {
  const { add } = useCart();
  const isSoldOut = product.status === "sold-out";
  const isSale = product.status === "sale";
  const priceText = new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: "PKR",
    minimumFractionDigits: 2,
  }).format(product.price).replace("PKR", "Rs.");

  const originalPriceText = product.originalPrice
    ? new Intl.NumberFormat("en-PK", {
        style: "currency",
        currency: "PKR",
        minimumFractionDigits: 2,
      }).format(product.originalPrice).replace("PKR", "Rs.")
    : null;

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isSoldOut) return;
    add({
      id: product.id,
      name: product.name,
      image: product.image,
      price: product.price,
    });
  };

  if (viewMode === "list") {
    return (
      <div className="flex items-center gap-4 p-4 bg-white border border-solid border-accent rounded-xl shadow-sm motion-safe:transition-all motion-safe:duration-300 hover:shadow-md hover:-translate-x-1 hover:bg-accent/10">
        <div className="relative h-24 w-32 flex-shrink-0 rounded-lg overflow-hidden border border-solid border-accent bg-accent">
          <Image
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-103 motion-safe:transition-transform motion-safe:duration-400 motion-safe:ease-out"
            fill
            sizes="(max-width: 768px) 33vw, (max-width: 1200px) 25vw, 20vw"
            priority={false}
          />
          {isSoldOut && (
            <div className="absolute top-2 left-2 flex items-center gap-1 rounded-md bg-red-600 px-2 py-1 text-xs font-bold text-white shadow-md">
              <span className="flex h-2.5 w-2.5 rounded-full bg-white" />
              Sold out
            </div>
          )}
          {isSale && (
            <div className="absolute top-2 left-2 flex items-center gap-1 rounded-md bg-emerald-600 px-2 py-1 text-xs font-bold text-white shadow-md">
              <span className="flex h-2.5 w-2.5 rounded-full bg-white" />
              Sale
            </div>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start gap-2">
            <h3 className="font-bold text-[#0f172a] leading-tight line-clamp-2 motion-safe:group-hover:text-primary motion-safe:transition-colors">
              {product.name}
            </h3>
            {isSale && (
              <span className="ml-2 px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 text-xs font-bold uppercase">
                Sale
              </span>
            )}
          </div>
          <div className="mt-2 flex items-center gap-2">
            <p className="text-lg font-bold text-secondary">{priceText}</p>
            {isSale && originalPriceText && (
              <span className="text-sm text-accent/70 line-through">
                Rs. {originalPriceText.split("Rs. ")[1]}
              </span>
            )}
            {product.stock !== undefined && (
              <span className={`ml-auto text-xs font-medium ${isSoldOut ? "text-red-600" : "text-emerald-600"}`}>
                {isSoldOut ? "Out of Stock" : `In Stock (${product.stock})`}
              </span>
            )}
          </div>
        </div>
        <OrderNowButton isSoldOut={isSoldOut} onClick={handleAdd} />
      </div>
    );
  }

  // Grid view
  return (
    <div className="group relative block rounded-xl overflow-hidden border border-solid border-accent bg-white shadow-sm motion-safe:transition-all motion-safe:duration-300 hover:shadow-lg hover:-translate-y-1 hover:border-primary/50">
      {/* Product Image + Link */}
      <Link
        href={`/product/${product.id}`}
        className="block rounded-xl overflow-hidden border border-solid border-accent bg-white"
      >
        <div className="relative h-48 overflow-hidden bg-accent">
          <Image
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-103 motion-safe:transition-transform motion-safe:duration-400 motion-safe:ease-out"
            fill
            sizes="(max-width: 768px) 33vw, (max-width: 1200px) 25vw, 20vw"
            priority={false}
          />
          {isSoldOut && (
            <div className="absolute top-3 left-3 flex items-center gap-1 rounded-md bg-red-600 px-2 py-1 text-xs font-bold text-white shadow-md">
              <span className="flex h-3 w-3 rounded-full bg-white" />
              Sold out
            </div>
          )}
          {isSale && (
            <div className="absolute top-3 left-3 flex items-center gap-1 rounded-md bg-emerald-600 px-2 py-1 text-xs font-bold text-white shadow-md">
              <span className="flex h-3 w-3 rounded-full bg-white" />
              Sale
            </div>
          )}
        </div>
      </Link>

      <div className="p-4 flex flex-col gap-2 motion-safe:transition-all motion-safe:duration-200">
        <div className="flex items-start gap-2">
          <h3 className="font-bold text-[#0f172a] leading-tight line-clamp-2 group-hover:text-primary motion-safe:transition-colors motion-safe:duration-200">
            {product.name}
          </h3>
          {isSale && (
            <span className="ml-2 px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 text-xs font-bold uppercase motion-safe:transition-colors motion-safe:duration-200">
              Sale
            </span>
          )}
        </div>
        <div className="flex items-center gap-2 mt-1">
          <p className="text-lg font-bold text-secondary motion-safe:transition-colors">{priceText}</p>
          {isSale && originalPriceText && (
            <span className="text-sm text-accent/70 line-through motion-safe:transition-colors">
              Rs. {originalPriceText.split("Rs. ")[1]}
            </span>
          )}
          {product.stock !== undefined && (
            <span className={`ml-auto text-xs font-medium ${isSoldOut ? "text-red-600" : "text-emerald-600"} motion-safe:transition-colors`}>
              {isSoldOut ? "Out of Stock" : `In Stock (${product.stock})`}
            </span>
          )}
        </div>
        <div className="mt-2">
          <OrderNowButton isSoldOut={isSoldOut} onClick={handleAdd} />
        </div>
      </div>
    </div>
  );
}
