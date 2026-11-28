import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        /* Kwankwasiyya Brand Colour System (Master Prompt 05) */
        brand: {
          primary: "var(--brand-primary)",
          deep: "var(--brand-deep)",
          dark: "var(--brand-dark)",
          light: "var(--brand-light)",
          accent: "var(--brand-accent)",
        },
        surface: {
          white: "var(--surface-white)",
          warm: "var(--surface-warm)",
          elevated: "var(--surface-elevated)",
          subtle: "var(--surface-subtle)",
          dark: "var(--surface-dark)",
          burgundy: "var(--surface-burgundy)",
        },
        /* Harmonized Legacy Semantic Aliases (zero breakage across all 93 routes) */
        charcoal: {
          DEFAULT: "var(--color-charcoal)",
          deep: "var(--color-charcoal-deep)",
          elevated: "var(--color-charcoal-elevated)",
        },
        crimson: {
          DEFAULT: "var(--brand-primary)",
          deep: "var(--brand-primary)",
          obsidian: "var(--brand-deep)",
        },
        burgundy: {
          DEFAULT: "var(--brand-deep)",
          hover: "var(--brand-dark)",
        },
        "gallery-white": "#ffffff",
        ivory: "#faf8f6",
        parchment: "var(--surface-subtle)",
        stone: {
          warm: "var(--color-border)",
        },
        gold: {
          DEFAULT: "var(--brand-accent)",
          light: "var(--brand-light)",
          accessible: "var(--text-brand)",
        },
        ink: "var(--text-primary)",
        slate: {
          archival: "var(--text-secondary)",
        },
        muted: "var(--text-muted)",
        hairline: "var(--color-border)",
        olive: "var(--color-olive)",
        navy: "var(--color-navy)",
        ochre: "var(--color-ochre)",
      },
      fontFamily: {
        /* Unified Editorial Font System: Playfair Display + Manrope + JetBrains Mono */
        display: [
          "var(--font-display)",
          "Georgia",
          "Cambria",
          "Times New Roman",
          "serif",
        ],
        serif: [
          "var(--font-display)",
          "Georgia",
          "Cambria",
          "Times New Roman",
          "serif",
        ],
        sans: [
          "var(--font-sans)",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "sans-serif",
        ],
        mono: [
          "var(--font-mono)",
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "monospace",
        ],
      },
      fontSize: {
        "hero-fluid": [
          "clamp(2.375rem, 5.4vw, 5.25rem)",
          { lineHeight: "1.03", letterSpacing: "-0.02em" },
        ],
        "page-fluid": [
          "clamp(2.125rem, 4vw, 3.75rem)",
          { lineHeight: "1.07", letterSpacing: "-0.018em" },
        ],
        "section-fluid": [
          "clamp(1.75rem, 3vw, 2.75rem)",
          { lineHeight: "1.12", letterSpacing: "-0.015em" },
        ],
        "card-fluid": [
          "clamp(1.25rem, 1.8vw, 1.625rem)",
          { lineHeight: "1.22", letterSpacing: "-0.01em" },
        ],
        "sub-fluid": [
          "clamp(1.0625rem, 1.4vw, 1.3125rem)",
          { lineHeight: "1.35" },
        ],
      },
      spacing: {
        navbar: "var(--navbar-height)",
      },
      maxWidth: {
        archive: "84rem",
        reading: "46rem",
      },
      boxShadow: {
        "brand-sm":
          "0 4px 16px -4px rgba(200, 16, 46, 0.24), 0 1px 3px rgba(32, 33, 36, 0.08)",
        "brand-md":
          "0 14px 34px -10px rgba(143, 13, 37, 0.28), 0 4px 12px -4px rgba(32, 33, 36, 0.08)",
        "museum-sm":
          "0 4px 20px -4px rgba(101, 9, 27, 0.08), 0 1px 3px rgba(32, 33, 36, 0.05)",
        "museum-md":
          "0 16px 40px -12px rgba(101, 9, 27, 0.14), 0 4px 12px -4px rgba(32, 33, 36, 0.08)",
        "museum-lg":
          "0 28px 64px -16px rgba(32, 33, 36, 0.28), 0 10px 24px -8px rgba(101, 9, 27, 0.2)",
        "cinema-glow":
          "0 24px 60px -15px rgba(20, 9, 12, 0.55), 0 0 0 1px rgba(200, 16, 46, 0.25)",
      },
    },
  },
  plugins: [],
};

export default config;
