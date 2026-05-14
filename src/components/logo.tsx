import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg
        viewBox="0 0 32 32"
        className="h-7 w-7 flex-shrink-0"
        fill="none"
        aria-hidden
      >
        <defs>
          <linearGradient id="logo-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#2ee8b4" />
            <stop offset="100%" stopColor="#22d3ee" />
          </linearGradient>
        </defs>
        <path
          d="M16 4 L27 9 L16 14 L5 9 Z"
          fill="url(#logo-grad)"
          opacity="0.95"
        />
        <path
          d="M16 13 L27 18 L16 23 L5 18 Z"
          fill="url(#logo-grad)"
          opacity="0.75"
        />
        <path
          d="M16 22 L27 27 L16 32 L5 27 Z"
          fill="url(#logo-grad)"
          opacity="0.5"
        />
      </svg>
      <span className="font-display text-[17px] font-semibold tracking-tight">
        <span className="text-white">Auto</span>
        <span className="text-accent-teal">mance</span>
      </span>
    </span>
  );
}
