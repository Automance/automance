import { Button } from "@/components/ui/button";
import { hero } from "@/data/content";

export function Hero() {
  return (
    <section id="top" className="relative pt-28 md:pt-44 pb-16 md:pb-24 overflow-hidden">
      {/* Subtle grid background with radial vignette */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 mask-radial">
        <div className="absolute inset-0 grid-bg" />
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[420px] md:h-[520px]"
        style={{
          background:
            "radial-gradient(ellipse 60% 60% at 50% 0%, rgba(46,232,180,0.10), transparent 60%), radial-gradient(ellipse 50% 60% at 80% 20%, rgba(124,95,255,0.08), transparent 60%)",
        }}
      />

      <div className="container max-w-6xl text-center relative">
        <div className="inline-flex max-w-full">
          <span className="inline-flex items-center gap-2 rounded-full border border-accent-teal/25 bg-accent-teal/[0.06] px-3 py-1.5 text-[10px] md:text-[11px] font-semibold uppercase tracking-[0.14em] md:tracking-[0.16em] text-accent-teal whitespace-nowrap max-w-full">
            <span className="relative flex h-1.5 w-1.5 flex-shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-teal/60 opacity-80" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent-teal" />
            </span>
            <span className="truncate">{hero.eyebrow}</span>
          </span>
        </div>

        <h1 className="mt-6 md:mt-8 font-semibold tracking-tight text-display-xl text-balance">
          {hero.title}
          <br />
          <span className="text-gradient">{hero.titleAccent}</span>
        </h1>

        <p className="mt-6 md:mt-8 mx-auto max-w-2xl text-[15px] md:text-lg text-white/65 leading-relaxed text-pretty">
          {hero.description}
        </p>

        <div className="mt-8 md:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 max-w-md sm:max-w-none mx-auto">
          <Button size="lg" variant="primary" asLink href="#contact" className="w-full sm:w-auto">
            {hero.ctaPrimary}
          </Button>
          <Button size="lg" variant="secondary" asLink href="#services" className="w-full sm:w-auto">
            {hero.ctaSecondary}
          </Button>
        </div>

        <div className="mt-14 md:mt-20 grid grid-cols-3 gap-3 md:gap-10 max-w-2xl mx-auto">
          {hero.stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-2xl md:text-4xl font-bold tracking-tight">
                {s.value}
              </div>
              <div className="mt-1.5 md:mt-2 text-[11px] md:text-sm text-white/55 leading-snug">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
