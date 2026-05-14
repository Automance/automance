import { industries } from "@/data/content";

export function Industries() {
  return (
    <section id="secteurs" className="section relative overflow-hidden">
      <div className="container max-w-6xl">
        <div className="text-center">
          <span className="eyebrow">{industries.eyebrow}</span>
          <h2 className="mt-7 font-semibold tracking-tight text-display-lg text-balance">
            {industries.title}{" "}
            <span className="text-gradient">{industries.titleAccent}</span>
          </h2>
          <p className="mt-6 mx-auto max-w-2xl text-base md:text-lg text-white/65 leading-relaxed">
            {industries.description}
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {industries.items.map((it) => (
            <div key={it.name} className="card-dark p-6 group">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden
                  className="text-2xl leading-none"
                  style={{ filter: "saturate(1.1)" }}
                >
                  {it.emoji}
                </span>
                <h3 className="text-base md:text-[17px] font-semibold tracking-tight">
                  {it.name}
                </h3>
              </div>
              <p className="mt-3 text-sm text-white/60 leading-relaxed">
                {it.desc}
              </p>
              <div
                aria-hidden
                className="pointer-events-none absolute -bottom-12 -right-12 h-28 w-28 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(closest-side, rgba(46,232,180,0.25), transparent)",
                }}
              />
            </div>
          ))}
        </div>

        <p className="mt-12 text-center text-sm text-white/55">
          {industries.outro}
        </p>
      </div>
    </section>
  );
}
