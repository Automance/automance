import * as React from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
  withArrow?: boolean;
  asLink?: boolean;
  href?: string;
};

const sizeMap: Record<Size, string> = {
  sm: "h-9 px-4 text-[13px]",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-7 text-[15px]",
};

const variants: Record<Variant, string> = {
  primary:
    "bg-accent-teal text-background hover:brightness-110 shadow-glow-teal",
  secondary:
    "bg-white/[0.04] text-white border border-white/10 hover:border-white/25 hover:bg-white/[0.07]",
  ghost: "text-muted-foreground hover:text-foreground",
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { className, variant = "primary", size = "md", withArrow = false, asLink = false, href, children, ...props },
    ref
  ) => {
    const base =
      "group inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-tight transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-teal/40 disabled:opacity-50 disabled:pointer-events-none whitespace-nowrap";

    const content = (
      <>
        {children}
        {withArrow && (
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
        )}
      </>
    );

    if (asLink && href) {
      return (
        <a href={href} className={cn(base, sizeMap[size], variants[variant], className)}>
          {content}
        </a>
      );
    }
    return (
      <button ref={ref} className={cn(base, sizeMap[size], variants[variant], className)} {...props}>
        {content}
      </button>
    );
  }
);
Button.displayName = "Button";
