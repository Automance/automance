import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { footer } from "@/data/content";

export function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06] py-14 md:py-16 overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/12 to-transparent"
      />
      <div className="container max-w-6xl relative">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10">
          <div className="md:col-span-6">
            <Logo />
            <p className="mt-4 md:mt-5 text-sm text-white/55 max-w-sm leading-relaxed">
              {footer.tagline}
            </p>
            <div className="mt-6 md:hidden">
              <Button size="md" variant="primary" asLink href="#contact">
                {footer.cta}
              </Button>
            </div>
          </div>

          <nav className="md:col-span-4 grid grid-cols-2 md:flex md:flex-col gap-3 text-sm">
            {footer.links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-white/65 hover:text-white transition-colors w-fit"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:col-span-2 md:flex md:justify-end items-start">
            <Button size="md" variant="primary" asLink href="#contact">
              {footer.cta}
            </Button>
          </div>
        </div>

        <div className="mt-10 md:mt-12 pt-6 border-t border-white/[0.06] text-xs text-white/45">
          © {new Date().getFullYear()} Automance. Tous droits réservés.
        </div>
      </div>
    </footer>
  );
}
