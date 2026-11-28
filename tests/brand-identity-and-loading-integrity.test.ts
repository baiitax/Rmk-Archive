import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const read = (rel: string) => fs.readFileSync(path.join(ROOT, rel), "utf8");

describe("Kwankwasiyya Brand Identity, Typography, Navigation & Global Loading (Master Prompt 05)", () => {
  it("defines the complete Kwankwasiyya light & intentional dark mode colour tokens in globals.css", () => {
    const css = read("app/globals.css").toLowerCase();
    for (const hex of [
      "#c8102e",
      "#8f0d25",
      "#65091b",
      "#fce9ed",
      "#e63950",
      "#ffffff",
      "#faf8f6",
      "#202124",
      "#5f6368",
      "#e7e2e2",
    ]) {
      expect(css).toContain(hex);
    }
    expect(css).toContain('[data-theme="dark"]');
    expect(css).toContain("@media (prefers-reduced-motion: reduce)");
  });

  it("loads only the standardized editorial font pairing (Playfair Display + Manrope + JetBrains Mono) with responsive clamp() scale", () => {
    const layout = read("app/layout.tsx");
    expect(layout).toContain("Playfair_Display");
    expect(layout).toContain("Manrope");
    expect(layout).toContain("JetBrains_Mono");
    expect(layout).not.toContain("Cormorant_Garamond");

    const tw = read("tailwind.config.ts");
    expect(tw).toContain("hero-fluid");
    expect(tw).toContain("page-fluid");
    expect(tw).toContain("section-fluid");
    expect(tw).toContain("clamp(");
  });

  it("implements the 7-slot Kwankwasiyya navbar with dropdowns, search, theme toggle, CTA, and intentional mobile overlay", () => {
    const header = read("components/navigation/ArchiveHeader.tsx");
    for (const label of [
      '"Home"',
      '"The Journey"',
      '"Administrations"',
      '"Projects"',
      '"Sectors"',
      '"Timeline"',
      '"Archive"',
      "Explore Archive",
    ]) {
      expect(header).toContain(label);
    }
    expect(header).toContain("BrandWordmark");
    expect(header).toContain("toggleTheme");
    expect(header).toContain("mobile-navigation-overlay");
    expect(header).toContain('document.body.style.overflow = "hidden"');
  });

  it("provides the branded initial preloader, route transition controller, contextual skeletons, and error recovery files", () => {
    const preloader = read("components/loading/GlobalPreloader.tsx");
    expect(preloader).toContain("THE KWANKWASO LEGACY");
    expect(preloader).toContain("Opening the historical archive");
    expect(preloader).toContain("MAX_TIMEOUT_MS");
    expect(preloader).toContain("shouldReduceMotion");

    const transition = read("components/loading/RouteTransitionController.tsx");
    expect(transition).toContain("popstate");
    expect(transition).toContain("shouldReduceMotion");

    const requiredLoadingAndErrorFiles = [
      "app/loading.tsx",
      "app/legacy/loading.tsx",
      "app/legacy/[id]/loading.tsx",
      "app/library/loading.tsx",
      "app/timeline/loading.tsx",
      "app/admin/loading.tsx",
      "app/error.tsx",
      "app/admin/error.tsx",
      "components/loading/ArchiveSkeletons.tsx",
      "components/branding/BrandMark.tsx",
      "lib/theme/context.tsx",
      "public/brand/kwankwaso-legacy-logo.png",
      "public/brand/kwankwaso-legacy-logo-dark.png",
      "public/brand/kwankwaso-legacy-emblem.png",
      "public/brand/kwankwaso-legacy-og.png",
      "app/icon.png",
      "app/apple-icon.png",
    ];
    for (const rel of requiredLoadingAndErrorFiles) {
      expect(fs.existsSync(path.join(ROOT, rel))).toBe(true);
    }

    const footer = read("components/navigation/ArchiveFooter.tsx");
    expect(footer).toContain("BrandLockup");
    expect(footer).toContain("Powered by:");
    expect(footer).toContain("Kwankwasiyya Twitter Forum");
    expect(footer).toContain("Sponsored by:");
    expect(footer).toContain("Farouk Sufi");
  });

  it("contains zero undefined legacy utility classes (bg-cinema-obsidian, gold-antique) across app/ and components/", () => {
    const scanDir = (dir: string): string[] => {
      const results: string[] = [];
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) {
          results.push(...scanDir(full));
        } else if (/\.(tsx?|css)$/.test(entry.name)) {
          const text = fs.readFileSync(full, "utf8");
          if (
            text.includes("bg-cinema-obsidian") ||
            text.includes("gold-antique")
          ) {
            results.push(path.relative(ROOT, full));
          }
        }
      }
      return results;
    };

    const hits = [
      ...scanDir(path.join(ROOT, "app")),
      ...scanDir(path.join(ROOT, "components")),
    ];
    expect(hits).toEqual([]);
  });
});
