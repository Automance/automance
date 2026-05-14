import Script from "next/script";
import { Check } from "lucide-react";
import { contact } from "@/data/content";

export function Contact() {
  return (
    <section id="contact" className="section relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div
          className="absolute left-1/2 top-1/3 h-[500px] w-[900px] -translate-x-1/2 rounded-full opacity-40 blur-3xl"
          style={{
            background:
              "radial-gradient(closest-side at 30% 40%, rgba(46,232,180,0.18), transparent 60%), radial-gradient(closest-side at 70% 60%, rgba(124,95,255,0.18), transparent 60%)",
          }}
        />
      </div>

      <div className="container max-w-3xl text-center relative">
        <span className="eyebrow">{contact.eyebrow}</span>
        <h2 className="mt-7 font-semibold tracking-tight text-display-lg text-balance">
          {contact.title}{" "}
          <span className="text-gradient">{contact.titleAccent}</span>
        </h2>
        <p className="mt-6 mx-auto max-w-xl text-base md:text-lg text-white/65 leading-relaxed">
          {contact.description}
        </p>

        <ul className="mt-10 mx-auto max-w-md space-y-3 text-left">
          {contact.benefits.map((b) => (
            <li key={b} className="flex items-start gap-3 text-[14px] md:text-[15px] text-white/85">
              <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full border border-accent-teal/40 bg-accent-teal/[0.06]">
                <Check className="h-3 w-3 text-accent-teal" />
              </span>
              <span>{b}</span>
            </li>
          ))}
        </ul>

        {/* Calendly inline widget */}
        <div className="mt-10 md:mt-12 overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.02]">
          <div
            className="calendly-inline-widget"
            data-url="https://calendly.com/contact-automance/30min"
            style={{ width: "100%", minWidth: 0, height: 700 }}
          />
        </div>
        <Script
          src="https://assets.calendly.com/assets/external/widget.js"
          strategy="afterInteractive"
        />
      </div>
    </section>
  );
}
