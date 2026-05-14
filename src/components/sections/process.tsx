import { BarChart3, LayoutGrid, Phone, Play } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { process } from "@/data/content";

type StepConf = {
  icon: LucideIcon;
  color: string;
  ring: string;
  bg: string;
};

const stepConf: StepConf[] = [
  { icon: Phone, color: "#2ee8b4", ring: "rgba(46,232,180,0.35)", bg: "rgba(46,232,180,0.04)" },
  { icon: LayoutGrid, color: "#7c5fff", ring: "rgba(124,95,255,0.35)", bg: "rgba(124,95,255,0.04)" },
  { icon: Play, color: "#22d3ee", ring: "rgba(34,211,238,0.35)", bg: "rgba(34,211,238,0.04)" },
  { icon: BarChart3, color: "#f59e0b", ring: "rgba(245,158,11,0.35)", bg: "rgba(245,158,11,0.04)" },
];

export function Process() {
  return (
    <section id="process" className="section relative overflow-hidden">
      <div className="container max-w-7xl">
        <div className="text-center">
          <span className="eyebrow">{process.eyebrow}</span>
          <h2 className="mt-7 font-semibold tracking-tight text-display-lg text-balance">
            {process.title}
            <br />
            <span className="text-white/40">{process.titleAccent}</span>
          </h2>
          <p className="mt-6 mx-auto max-w-2xl text-base md:text-lg text-white/65 leading-relaxed">
            {process.description}
          </p>
        </div>

        {/* Horizontal timeline */}
        <div className="mt-24 relative">
          {/* Gradient line between circles */}
          <div
            aria-hidden
            className="absolute top-14 left-[12%] right-[12%] hidden md:block h-px"
            style={{
              background:
                "linear-gradient(to right, #2ee8b4 0%, #7c5fff 35%, #22d3ee 65%, #f59e0b 100%)",
              opacity: 0.55,
            }}
          />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-14 md:gap-6 relative">
            {process.steps.map((s, i) => {
              const conf = stepConf[i];
              const Icon = conf.icon;
              const stepNum = parseInt(s.step, 10);
              return (
                <div
                  key={s.step}
                  className="flex flex-col items-center text-center relative"
                >
                  {/* Circle wrapper + numbered badge */}
                  <div className="relative">
                    {/* Soft halo behind */}
                    <div
                      aria-hidden
                      className="absolute inset-0 rounded-full blur-xl opacity-50"
                      style={{ background: conf.bg }}
                    />
                    {/* Hollow circle */}
                    <div
                      className="relative flex h-28 w-28 items-center justify-center rounded-full border-2 bg-background"
                      style={{
                        borderColor: conf.ring,
                      }}
                    >
                      <Icon
                        className="h-7 w-7"
                        style={{ color: conf.color }}
                        strokeWidth={1.8}
                      />
                    </div>
                    {/* Numbered badge */}
                    <span
                      className="absolute -top-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-bold text-background tabular-nums shadow-lg"
                      style={{
                        backgroundColor: conf.color,
                        boxShadow: `0 0 12px -2px ${conf.color}`,
                      }}
                    >
                      {stepNum}
                    </span>
                  </div>

                  <h3 className="mt-8 text-[17px] md:text-lg font-semibold tracking-tight">
                    {s.title}
                  </h3>
                  <p className="mt-4 text-sm md:text-[15px] text-white/55 leading-relaxed max-w-[260px]">
                    {s.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-20 flex justify-center">
          <Button size="lg" variant="primary" asLink href="#contact">
            {process.cta}
          </Button>
        </div>
      </div>
    </section>
  );
}
