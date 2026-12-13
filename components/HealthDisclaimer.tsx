"use client";

export default function HealthDisclaimer({
  compact = false,
}: { compact?: boolean } = {}) {
  return (
    <div
      className={`rounded-lg border border-solid border-amber-100 bg-amber-50 p-4 md:p-6 ${
        compact ? "text-xs sm:text-sm" : "text-sm md:text-base"
      }`}
    >
      <div className="flex items-start gap-3 mb-2">
        <span className="flex-shrink-0 mt-[2px] text-amber-600">⚠️</span>
        <div>
          <h3
            className={`font-bold text-amber-800 ${
              compact ? "text-sm md:text-base" : "text-base md:text-lg"
            }`}
          >
            Health & Herbal Wellness Disclaimer
          </h3>
          <p
            className={`text-amber-700/90 leading-relaxed mt-1 ${
              compact ? "text-xs sm:text-sm" : "text-sm md:text-base"
            }`}
          >
            Herbbo products are natural herbal supplements intended to support
            general wellness. They are <strong>not intended to diagnose, treat,
            cure, or prevent any medical disease</strong>. If you are pregnant,
            nursing, taking medication, or have a medical condition, please
            consult a qualified doctor before use. Results may vary from person
            to person.
          </p>
        </div>
      </div>
    </div>
  );
}
