export default function MissionSection() {
  return (
    <section className="bg-secondary py-16 border-b border-solid border-primary/30">
      <div className="px-4 mx-auto max-w-7xl">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="space-y-4">
            <h2
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-solid border-primary/20 text-primary font-bold text-lg uppercase tracking-wider"
            >
              Our Mission
            </h2>
            <p className="text-lg text-white/90 leading-relaxed">
              At Herbbo, we believe true wellness begins with nature. All our
              products are herbal supplements, formulated with
              laboratory-certified ingredients and crafted to the highest
              standards of purity and safety.
            </p>
            <p className="text-lg text-white/90 leading-relaxed">
              Our brand philosophy is simple: deliver honest, effective, and
              accessible herbal wellness to every home. From men&rsquo;s and
              women&rsquo;s health to weight management and beauty, we are
              committed to helping you achieve your best self — naturally.
            </p>
            <p className="text-xs text-white/70 mt-4 italic">
              Disclaimer: Our products are herbal supplements. They are not
              intended to diagnose, treat, cure, or prevent any disease. Always
              consult with a qualified healthcare professional before starting
              any supplement regimen.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
