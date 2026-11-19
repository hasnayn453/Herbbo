"use client";

export default function CustomerReviews() {
  return (
    <section className="py-16 bg-accent">
      <div className="px-4 mx-auto max-w-7xl">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0f172a] tracking-tight">
            Customer Reviews
          </h2>
        </div>
        <div className="bg-white rounded-xl border border-solid border-accent p-8 shadow-sm text-center">
          <p className="text-lg text-[#0f172a]/80 leading-relaxed">
            We&rsquo;re building our community of happy customers. Be among the
            first to share your experience with Herbbo products!
          </p>
          <p className="text-xs text-[#0f172a]/60 mt-3">
            Reviews will appear here once customers start sharing their
            feedback.
          </p>
        </div>
      </div>
    </section>
  );
}
