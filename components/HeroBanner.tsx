"use client";

import Image from "next/image";
import { useState, useEffect, useCallback } from "react";

export default function HeroBanner() {
  const [currentBanner, setCurrentBanner] = useState(0);
  // Using the actual banner images from public/images/
  const banners = [
    "/images/banner1.jpeg",
    "/images/banner2.jpeg",
    "/images/banner3.jpeg",
    "/images/banner4.png",
  ];

  // Auto-rotate carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBanner((prev) => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [banners.length]);

  const goToNext = useCallback(() => {
    setCurrentBanner((prev) => (prev + 1) % banners.length);
  }, []);

  const goToPrev = useCallback(() => {
    setCurrentBanner((prev) => (prev - 1 + banners.length) % banners.length);
  }, []);

  const goToSlide = useCallback((index: number) => {
    setCurrentBanner(index);
  }, []);

  return (
    <section className="relative w-full overflow-hidden">
      <div className="relative w-full overflow-hidden">
        {/* Responsive height: smaller on mobile, larger on desktop */}
        <div className="relative h-[350px] sm:h-[450px] md:h-[550px] lg:h-[650px] w-full overflow-hidden">
          {/* Banner slider images — left-to-right translateX transition with smooth animation */}
          {banners.map((src, idx) => (
            <Image
              key={src}
              src={src}
              alt={`Herbbo banner ${idx + 1}`}
              className={`
                absolute inset-0 w-full h-full object-cover
                motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-in-out
                ${idx === currentBanner ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"}
              `}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 1200px"
              priority={idx === 0}
            />
          ))}
          
          {/* Next/Previous Navigation Controls */}
          <button
            onClick={goToPrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 transition-colors motion-safe:transition-colors motion-safe:duration-300 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-green-900"
            aria-label="Previous banner"
            onMouseDown={(e) => e.preventDefault()}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          
          <button
            onClick={goToNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 transition-colors motion-safe:transition-colors motion-safe:duration-300 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-green-900"
            aria-label="Next banner"
            onMouseDown={(e) => e.preventDefault()}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
          
          {/* Banner navigation dots */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
            {banners.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentBanner(idx)}
                className={`w-2.5 h-2.5 rounded-full transition-colors duration-300 motion-safe:transition-colors motion-safe:duration-300 ${
                  idx === currentBanner ? "bg-white" : "bg-white/50"
                }`}
                aria-label={`Go to banner ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}