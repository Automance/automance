import { Zap } from "lucide-react";
import { problems } from "@/data/content";
import type { LucideIcon } from "lucide-react";

export function Problems() {
  return (
    <section id="problemes" className="section relative overflow-hidden">
      <div className="container max-w-6xl">
        {/* Top promise pill */}
        <div className="flex justify-center">
          <span className="inline-flex items-start gap-2.5 rounded-full md:rounded-full border border-accent-teal/25 bg-accent-teal/[0.05] px-4 py-2.5 md:py-2 text-[12px] md:text-sm text-white/90 leading-snug text-left max-w-md md:max-w-none">
            <Zap className="h-4 w-4 text-accent-teal flex-shrink-0 mt-0.5 md:mt-0" />
            <span>{problems.outro}</span>
          </span>
        </div>

        <div className="mt-14 md:mt-20 text-center">
          <span className="eyebrow">{problems.eyebrow}</span>
          <h2 className="mt-6 md:mt-7 font-semibold tracking-tight text-display-lg text-balance">
            {problems.title}{" "}
            <span className="text-white/45">{problems.titleAccent}</span>
          </h2>
          <p className="mt-5 md:mt-6 mx-auto max-w-2xl text-[15px] md:text-lg text-white/65 leading-relaxed">
            {problems.description}
          </p>
        </div>

        <div className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
          {problems.items.map((p) => (
            <ProblemCard key={p.title} icon={p.icon} title={p.title} desc={p.desc} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProblemCard({
  icon: Icon,
  title,
  desc,
}: {
  icon: LucideIcon;
  title: string;
  desc: string;
}) {
  return (
    <div className="card-dark p-6 md:p-8 group">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-accent-red/25 bg-accent-red/[0.08]">
        <Icon className="h-5 w-5 text-accent-red" strokeWidth={2} />
      </div>
      <h3 className="mt-5 md:mt-7 text-[17px] md:text-lg font-semibold tracking-tight">
        {title}
      </h3>
      <p className="mt-2.5 md:mt-3 text-sm md:text-[15px] text-white/60 leading-relaxed">
        {desc}
      </p>
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-12 -right-12 h-32 w-32 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(closest-side, rgba(239,68,68,0.25), transparent)",
        }}
      />
    </div>
  );
}
