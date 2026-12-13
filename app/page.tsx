import CategoryGrid from "@/components/CategoryGrid";
import Testimonials from "@/components/Testimonials";
import TrustBanner from "@/components/TrustBanner";
import ProductCatalog from "@/components/ProductCatalog";
import MissionSection from "@/components/MissionSection";
import CustomerReviews from "@/components/CustomerReviews";
import BlogSection from "@/components/BlogSection";
import ScrollReveal from "@/components/ScrollReveal";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 bg-accent font-sans">
      <ScrollReveal threshold={0.1}>
        <section className="py-12 md:py-16 bg-accent">
          <div className="px-4 mx-auto max-w-7xl">
            <div className="text-center mb-10">
              <h2 className="mb-4 text-3xl md:text-4xl font-bold text-[#0f172a] leading-tight">
                Shop by Category
              </h2>
              <p className="text-lg text-[#0f172a]/80">
                Explore our curated wellness categories
              </p>
            </div>
            <CategoryGrid />
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal threshold={0.1}>
        <Testimonials />
      </ScrollReveal>

      {/* Promotional overlay moved here (was inside hero banner) */}
      <ScrollReveal threshold={0.1}>
        <section className="py-12 md:py-16 bg-accent">
          <div className="px-4 mx-auto max-w-7xl">
            <div className="text-center max-w-2xl mx-auto">
              <span className="inline-block mb-4 px-4 py-1.5 rounded-full bg-emerald-500/90 text-white text-sm font-bold border border-solid border-white/50 uppercase tracking-wider">
                New Collection
              </span>
              <h1 className="mb-6 text-4xl md:text-6xl font-bold text-[#0f172a] leading-tight">
                Achieve Your Best Look Easily
              </h1>
              <p className="mb-8 text-lg md:text-xl text-[#0f172a]/90 max-w-lg mx-auto">
                Natural health supplements for your wellness journey.
              </p>
              <Link
                href="/collection"
                className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-emerald-500 text-white font-bold text-lg rounded-full shadow-xl motion-safe:transition-all motion-safe:duration-150 motion-safe:active:scale-95 hover:bg-emerald-600"
              >
                SHOP NOW <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal threshold={0.1}>
        <TrustBanner />
      </ScrollReveal>

      <ScrollReveal threshold={0.1}>
        <ProductCatalog />
      </ScrollReveal>

      <ScrollReveal threshold={0.1}>
        <MissionSection />
      </ScrollReveal>

      <ScrollReveal threshold={0.1}>
        <CustomerReviews />
      </ScrollReveal>

      <ScrollReveal threshold={0.1}>
        <BlogSection />
      </ScrollReveal>
    </div>
  );
}
