import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { EditorialPageShell } from "@/components/templates/EditorialPageShell";

export const metadata: Metadata = {
  title: "Accessibility Statement — WCAG 2.2 AA Commitment",
  description:
    "Accessibility architecture, keyboard navigation, reduced-motion safeguards, bilingual English/Hausa readability, and transparent known limitations.",
};

const GOVERNANCE_SUBNAV = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Use", href: "/terms" },
  { label: "Accessibility", href: "/accessibility", active: true },
  { label: "Copyright & Attribution", href: "/copyright" },
];

export default function AccessibilityStatementPage() {
  const features = [
    "Semantic HTML5 landmarks (header, nav, main, article, aside, footer) and skip-to-content navigation link.",
    "Full keyboard access across navigation links, modal search (Cmd+K / Ctrl+K, Escape-to-close, focus restoration), slide-over timeline dossier drawers, and bilingual transcript tabs.",
    "Strict prefers-reduced-motion: reduce compliance disabling scroll-linked parallax travel, ambient orb motion, hover lifts, and specular sweeps.",
    "CSS @supports not (backdrop-filter: blur(1px)) high-contrast opaque fallbacks for browsers without frosted-glass support.",
    "High-contrast typography adhering to WCAG 2.2 AA foreground/background ratios across Warm Ivory, Gallery White, and Obsidian Crimson surfaces.",
    "Descriptive English and Hausa alternative text on every rendered archival photograph, plus transparent translation-status labeling.",
  ];

  return (
    <EditorialPageShell
      eyebrow="Inclusive Design · WCAG 2.2 AA Target"
      title="Accessibility Statement"
      subtitle="The Rabiu Musa Kwankwaso Digital Archive is engineered to be readable, navigable, and usable across assistive technologies, keyboard-only workflows, and Nigerian mobile networks."
      breadcrumbs={[{ label: "Accessibility Statement" }]}
      subNav={GOVERNANCE_SUBNAV}
    >
      <div className="space-y-6 max-w-4xl">
        <section className="glass-panel rounded-sm p-6 space-y-3">
          <h2 className="font-serif text-xl font-bold text-ink">
            Implemented Accessibility Measures
          </h2>
          <ul className="space-y-2.5 text-sm text-slate-archival">
            {features.map((f, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-crimson-deep shrink-0 mt-0.5" aria-hidden="true" />
                <span className="leading-relaxed">{f}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="glass-panel rounded-sm p-6 space-y-2.5">
          <h2 className="font-serif text-xl font-bold text-ink">
            Known Limitations &amp; Ongoing Testing
          </h2>
          <p className="text-sm text-slate-archival leading-relaxed">
            Some external primary source links (such as scanned government PDFs
            or external news portals) are hosted by third parties outside our
            control and may lack tagged PDF structure. Furthermore, full live
            screen-reader walkthroughs (NVDA, VoiceOver, TalkBack) remain part
            of our pre-deployment QA schedule.
          </p>
        </section>

        <section className="archive-surface rounded-sm p-5 text-sm text-slate-archival">
          Encountered an accessibility barrier? Report the exact page URL and
          assistive technology context via our{" "}
          <Link href="/contact" className="text-crimson-deep underline font-medium">
            Editorial Enquiries page
          </Link>
          .
        </section>
      </div>
    </EditorialPageShell>
  );
}
