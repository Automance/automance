"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { services } from "@/data/content";
import { serviceMockups } from "@/components/mockups/service-mockups";
import type { ServiceTone } from "@/data/content";
import { cn } from "@/lib/utils";

const toneBg: Record<ServiceTone, string> = {
  teal: "bg-accent-teal text-background",
  violet: "bg-accent-violet text-white",
  blue: "bg-accent-blue text-white",
  pink: "bg-accent-pink text-white",
  cyan: "bg-accent-cyan text-background",
  amber: "bg-accent-amber text-background",
};

const toneBorder: Record<ServiceTone, string> = {
  teal: "border-accent-teal/30 bg-accent-teal/[0.05] text-accent-teal",
  violet: "border-accent-violet/30 bg-accent-violet/[0.05] text-accent-violet",
  blue: "border-accent-blue/30 bg-accent-blue/[0.05] text-accent-blue",
  pink: "border-accent-pink/30 bg-accent-pink/[0.05] text-accent-pink",
  cyan: "border-accent-cyan/30 bg-accent-cyan/[0.05] text-accent-cyan",
  amber: "border-accent-amber/30 bg-accent-amber/[0.05] text-accent-amber",
};

const toneCheck: Record<ServiceTone, string> = {
  teal: "border-accent-teal/40 text-accent-teal",
  violet: "border-accent-violet/40 text-accent-violet",
  blue: "border-accent-blue/40 text-accent-blue",
  pink: "border-accent-pink/40 text-accent-pink",
  cyan: "border-accent-cyan/40 text-accent-cyan",
  amber: "border-accent-amber/40 text-accent-amber",
};

const toneLink: Record<ServiceTone, string> = {
  teal: "text-accent-teal",
  violet: "text-accent-violet",
  blue: "text-accent-blue",
  pink: "text-accent-pink",
  cyan: "text-accent-cyan",
  amber: "text-accent-amber",
};

const toneRightTint: Record<ServiceTone, string> = {
  teal: "rgba(46,232,180,0.05)",
  violet: "rgba(124,95,255,0.05)",
  blue: "rgba(59,130,246,0.06)",
  pink: "rgba(236,72,153,0.05)",
  cyan: "rgba(34,211,238,0.05)",
  amber: "rgba(245,158,11,0.06)",
};

export function Services() {
  const [active, setActive] = useState(services.items[0].id);
  const current = services.items.find((s) => s.id === active)!;
  const Mockup = serviceMockups[current.id];

  return (
    <section id="services" className="section relative overflow-hidden">
      <div className="container max-w-6xl">
        <div className="text-center">
          <span className="eyebrow">{services.eyebrow}</span>
          <h2 className="mt-7 font-semibold tracking-tight text-display-lg text-balance">
            {services.title}
            <br />
            <span className="text-gradient">{services.titleAccent}</span>
          </h2>
          <p className="mt-6 mx-auto max-w-xl text-base md:text-lg text-white/65 leading-relaxed">
            {services.description}
          </p>
        </div>

        {/* Tabs — horizontal scroll on mobile, wrap-center on md+ */}
        <div className="mt-10 md:mt-12 -mx-6 md:mx-0 overflow-x-auto md:overflow-visible no-scrollbar">
          <div className="inline-flex md:flex md:flex-wrap md:justify-center gap-2 px-6 md:px-0">
            {services.items.map((s) => {
              const isActive = s.id === active;
              return (
                <button
                  key={s.id}
                  onClick={() => setActive(s.id)}
                  className={cn(
                    "rounded-full px-4 py-2 text-[13px] md:text-sm font-medium transition-all duration-300 whitespace-nowrap flex-shrink-0",
                    isActive
                      ? toneBg[s.tone]
                      : "text-white/70 border border-white/10 bg-white/[0.02] hover:text-white hover:border-white/20"
                  )}
                >
                  {s.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Card — split 2 columns: left content / right mockup with tone tint */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 md:mt-10 grid grid-cols-1 md:grid-cols-2 overflow-hidden rounded-2xl md:rounded-3xl border border-white/[0.08]"
          >
            {/* Left half */}
            <div className="relative bg-[#0a0d14] p-6 sm:p-8 md:p-12">
              <span
                className={cn(
                  "inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em]",
                  toneBorder[current.tone]
                )}
              >
                {current.label}
              </span>
              <h3 className="mt-6 font-semibold tracking-tight text-3xl md:text-4xl text-balance">
                {current.title}
              </h3>
              <p className="mt-5 text-[15px] md:text-base text-white/65 leading-relaxed max-w-md">
                {current.desc}
              </p>
              <ul className="mt-8 space-y-3.5">
                {current.bullets.map((b) => (
                  <li
                    key={b}
                    className="flex items-start gap-3 text-[14px] md:text-[15px] text-white/85"
                  >
                    <span
                      className={cn(
                        "mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full border bg-white/[0.02]",
                        toneCheck[current.tone]
                      )}
                    >
                      <Check className="h-3 w-3" />
                    </span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={cn(
                  "group mt-8 inline-flex items-center gap-1.5 text-[14px] font-medium",
                  toneLink[current.tone]
                )}
              >
                En savoir plus
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>
            </div>

            {/* Right half — mockup with tone tint */}
            <div
              className="relative flex items-center justify-center p-6 sm:p-8 md:p-12 border-t md:border-t-0 md:border-l border-white/[0.06]"
              style={{
                backgroundColor: toneRightTint[current.tone],
              }}
            >
              <div className="w-full max-w-md">
                <Mockup />
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
