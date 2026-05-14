import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: { "2xl": "1240px" },
    },
    extend: {
      colors: {
        background: "#06070a",
        foreground: "#ffffff",
        muted: "#9aa0ac",
        "muted-foreground": "#a3a8b5",
        border: "rgba(255,255,255,0.08)",
        surface: "#0a0c12",
        elevated: "#0e1118",
        primary: {
          DEFAULT: "#2ee8b4",
          foreground: "#06070a",
        },
        accent: {
          teal: "#2ee8b4",
          cyan: "#22d3ee",
          blue: "#3b82f6",
          violet: "#7c5fff",
          pink: "#ec4899",
          amber: "#f59e0b",
          red: "#ef4444",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-xl": ["clamp(2.25rem, 8vw, 6.5rem)", { lineHeight: "1", letterSpacing: "-0.035em" }],
        "display-lg": ["clamp(2rem, 6vw, 5rem)", { lineHeight: "1.05", letterSpacing: "-0.03em" }],
        "display-md": ["clamp(1.625rem, 5vw, 3.5rem)", { lineHeight: "1.1", letterSpacing: "-0.025em" }],
      },
      backgroundImage: {
        "brand-gradient":
          "linear-gradient(110deg, #2ee8b4 0%, #22d3ee 30%, #60a5fa 60%, #a78bfa 100%)",
      },
      boxShadow: {
        "glow-teal": "0 0 0 1px rgba(46,232,180,0.35), 0 12px 40px -8px rgba(46,232,180,0.55), 0 0 60px -10px rgba(46,232,180,0.45)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "gradient-x": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "0.6" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) both",
        "gradient-x": "gradient-x 10s ease infinite",
        "pulse-soft": "pulse-soft 3s ease-in-out infinite",
      },
    },
  },
  plugins: [animate],
};

export default config;
