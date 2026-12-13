import Link from "next/link";

export const metadata = {
  title: "About Us | Herbbo",
  description: "About Herbbo - Natural herbal supplements for wellness. Quality sourcing, natural formulation standards, and commitment to Pakistani customers.",
};

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen bg-accent font-sans">
      <header className="bg-white shadow-sm border-b border-solid border-primary/30">
        <div className="px-4 mx-auto max-w-7xl py-6 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <img
              src="/images/herbbo.png"
              alt="Herbbo logo"
              className="h-8 w-auto object-contain"
            />
          </Link>
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-accent text-[#0f172a] text-sm font-medium hover:bg-accent/50 transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto px-4 md:px-8 py-12">
        <h1 className="text-3xl md:text-4xl font-bold text-[#0f172a] mb-6 text-center">
          About Herbbo
        </h1>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-[#0f172a] mb-2">
              Our Story
            </h2>
            <p className="text-[#0f172a]/90 leading-relaxed">
              Herbbo was born from a simple belief: nature holds the answers to
              many of our wellness challenges. Founded in Multan, Punjab,
              Pakistan, we set out to bring honest, effective, and accessible
              herbal supplements to every home across the country.
            </p>
            <p className="text-[#0f172a]/90 leading-relaxed">
              We saw too many products making empty promises with synthetic
              ingredients. So we chose a different path — one rooted in quality
              sourcing, natural formulation, and transparency. Every product we
              offer is crafted with care, using laboratory-certified ingredients
              and the highest standards of purity and safety.
            </p>
          </div>

          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-[#0f172a] mb-2">
              Our Commitment
            </h2>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <span className="flex-shrink-0 mt-[2px] text-emerald-600">
                  ✓
                </span>
                <div>
                  <h4 className="font-bold text-[#0f172a]">
                    Quality Sourcing
                  </h4>
                  <p className="text-[#0f172a]/80 text-sm">
                    We source our herbal ingredients from trusted farms and
                    suppliers across Pakistan, ensuring freshness and potency in
                    every batch.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="flex-shrink-0 mt-[2px] text-emerald-600">
                  ✓
                </span>
                <div>
                  <h4 className="font-bold text-[#0f172a]">
                    Natural Formulation
                  </h4>
                  <p className="text-[#0f172a]/80 text-sm">
                    No synthetic fillers, no artificial additives — just pure,
                    natural herbal formulations designed to support your
                    wellness journey.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="flex-shrink-0 mt-[2px] text-emerald-600">
                  ✓
                </span>
                <div>
                  <h4 className="font-bold text-[#0f172a]">
                    Pakistani Customers First
                  </h4>
                  <p className="text-[#0f172a]/80 text-sm">
                    From COD payment options to nationwide delivery and WhatsApp
                    support, we&rsquo;re built for customers across Pakistan.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 bg-accent rounded-xl border border-solid border-primary/30 p-8 md:p-12">
          <h2 className="text-2xl font-bold text-[#0f172a] mb-4 text-center">
            Ready to Begin Your Wellness Journey?
          </h2>
          <p className="text-[#0f172a]/80 text-center mb-6">
            Explore our range of natural herbal supplements and experience the
            Herbbo difference.
          </p>
          <Link
            href="/collection"
            className="block text-center inline-flex items-center justify-center gap-2 px-8 py-3 bg-primary text-white font-bold rounded-full hover:bg-secondary transition-colors"
          >
            Shop Now <span aria-hidden="true">→</span>
          </Link>
        </div>
      </main>
    </div>
  );
}
