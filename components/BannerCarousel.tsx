"use client";

import Image from "next/image";
import { useState, useEffect, useCallback, useRef } from "react";

export default function BannerCarousel() {
  const [currentBanner, setCurrentBanner] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef<number | null>(null);

  const banners = [
    {
      src: "/images/banner1.jpeg",
      alt: "Herbbo herbal supplement banner 1",
    },
    {
      src: "/images/banner2.jpeg",
      alt: "Herbbo herbal supplement banner 2",
    },
    {
      src: "/images/banner3.jpeg",
      alt: "Herbbo herbal supplement banner 3",
    },
    {
      src: "/images/banner4.png",
      alt: "Herbbo herbal supplement banner 4",
    },
  ];

  const translateX = -(currentBanner * 100);

  useEffect(() => {
    if (isPaused) return;

    intervalRef.current = window.setInterval(() => {
      setCurrentBanner((prev) => (prev + 1) % banners.length);
    }, 5000);

    return () => {
      if (intervalRef.current !== null) {
        window.clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [banners.length, isPaused]);

  const goToNext = useCallback(() => {
    setCurrentBanner((prev) => (prev + 1) % banners.length);
  }, [banners.length]);

  const goToPrev = useCallback(() => {
    setCurrentBanner((prev) => (prev - 1 + banners.length) % banners.length);
  }, [banners.length]);

  return (
    <section className="relative w-full overflow-hidden bg-white">
      <div
        className="relative h-[350px] sm:h-[450px] md:h-[550px] lg:h-[650px] w-full overflow-hidden"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Banner slider track */}
        <div
          className="flex transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(${translateX}%)` }}
        >
          {banners.map((banner, idx) => (
            <div key={banner.src} className="min-w-full shrink-0">
              <Image
                src={banner.src}
                alt={banner.alt}
                className="w-full h-full object-cover"
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 1200px"
                priority={idx === 0}
              />
            </div>
          ))}
        </div>

        {/* Navigation Controls */}
        <button
          onClick={goToPrev}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-white/20 backdrop-blur-md text-white hover:bg-white/40 transition-colors focus:outline-none focus:ring-2 focus-ring-white focus:ring-offset-2 focus:ring-offset-green-900"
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
          className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-white/20 backdrop-blur-md text-white hover:bg-white/40 transition-colors motion-safe:transition-colors motion-safe:duration-300 focus:outline-none focus:ring-2 focus-ring-white focus:ring-offset-2 focus:ring-offset-green-900"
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

        {/* Navigation Dots */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-30">
    { banners.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentBanner(idx)}
              className={`w-2.5 h-2.5 rounded-full transition-colors duration-300 ${
                idx === currentBanner ? "bg-white" : "bg-white/50"
              }`}
              aria-label={`Go to banner ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
