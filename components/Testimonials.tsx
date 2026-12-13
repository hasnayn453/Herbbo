"use client";

import { useEffect, useState } from "react";

type Testimonial = {
  id: string;
  customer_name: string;
  location_or_role: string;
  product_name: string;
  rating: number;
  quote: string;
  is_featured: boolean;
  created_at: string;
};

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/testimonials/")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch testimonials");
        return res.json();
      })
      .then((data: Testimonial[]) => {
        if (!cancelled) {
          setTestimonials(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err.message || "Failed to load testimonials");
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const starRating = (rating: number) => {
    const full = Math.floor(rating);
    const hasHalf = rating % 1 !== 0;
    const empty = 5 - Math.ceil(rating);
    return (
      <span className="flex items-center gap-1 text-amber-500">
        {[...Array(full)].map((_, i) => (
          <svg key={i} className="h-3.5 w-3.5 fill-current text-amber-500" viewBox="0 0 24 24">
            <path d="M12 .587l3.668 7.568 8.332 1.151-6.064 5.828 1.48 8.279-7.416-3.967-7.417 3.967 1.481-8.279-6.064-5.828 8.332-1.151z" />
          </svg>
        ))}
        {hasHalf && (
          <svg className="h-3.5 w-3.5 fill-current text-amber-500" viewBox="0 0 24 24">
            <path d="M12 17.27L18.18 21l1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
          </svg>
        )}
        {[...Array(empty)].map((_, i) => (
          <svg key={i} className="h-3.5 w-3.5 text-amber-200" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path d="M12 .587l3.668 7.568 8.332 1.151-6.064 5.828 1.48 8.279-7.416-3.967-7.417 3.967 1.481-8.279-6.064-5.828 8.332-1.151z" fill="none" stroke="currentColor" />
          </svg>
        ))}
      </span>
    );
  };

  if (loading) {
    return (
      <section className="py-12 md:py-16 bg-white">
        <div className="px-4 mx-auto max-w-7xl">
          <div className="text-center py-12">
            <p className="text-lg text-[#0f172a]/60">Loading testimonials...</p>
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="py-12 md:py-16 bg-accent">
        <div className="px-4 mx-auto max-w-7xl">
          <div className="text-center py-12">
            <p className="text-lg text-[#0f172a]/70">{error}</p>
          </div>
        </div>
      </section>
    );
  }

  if (testimonials.length === 0) {
    return null;
  }

  return (
    <section className="py-12 md:py-16 bg-white">
      <div className="px-4 mx-auto max-w-7xl">
        <div className="text-center mb-10">
          <h2 className="mb-4 text-3xl md:text-4xl font-bold text-[#0f172a] leading-tight">
            What Our Customers Say
          </h2>
          <p className="text-lg text-[#0f172a]/80">
            Trusted by thousands across Pakistan
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((item) => (
            <div
              key={item.id}
              className="bg-[#0f172a]/5 rounded-xl p-6 border border-solid border-[#0f172a]/10 transition-all hover:border-primary/30"
            >
              <div className="h-32 w-full overflow-hidden rounded-lg mb-4">
                <div className="w-full h-full object-cover">
                  <div className="w-full h-full bg-[#0f172a]/10 flex items-center justify-center">
                    <span className="text-[#0f172a]/30 text-xl font-bold uppercase">
                      {item.customer_name.charAt(0)}
                    </span>
                  </div>
                </div>
                <div className="text-sm text-[#0f172a]/90 leading-relaxed">
                  “{item.quote}”
                </div>
                <div className="mt-3 flex items-center gap-2">
                  {starRating(item.rating)}
                  <span className="ml-auto text-xs text-[#0f172a]/60 font-medium">
                    {item.customer_name}
                    {item.location_or_role ? `, ${item.location_or_role}` : ""}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
