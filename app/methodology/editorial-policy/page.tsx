import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Scale, ShieldCheck } from "lucide-react";
import { EditorialPageShell } from "@/components/templates/EditorialPageShell";

export const metadata: Metadata = {
  title: "Research & Editorial Policy",
  description:
    "Institutional editorial standards governing neutrality, attribution, handling of contested history, corrections, and publication gating.",
};

const METHODOLOGY_SUBNAV = [
  { label: "Methodology Overview", href: "/methodology" },
  { label: "Source Classification", href: "/methodology/source-classification" },
  { label: "Verification Framework", href: "/methodology/verification" },
  { label: "Editorial Policy", href: "/methodology/editorial-policy", active: true },
  { label: "Copyright & Reuse", href: "/methodology/copyright" },
  { label: "Research Gaps", href: "/research-gaps" },
  { label: "Corrections", href: "/corrections" },
];

export default function EditorialPolicyPage() {
  const pillars = [
    {
      title: "1. Neutral Documentary Tone",
      body: "Editorial prose avoids campaign slogans, partisan praise, adjectival superlatives, or polemical condemnations. Statements by political actors, successor administrations, auditors, or critics are always attributed explicitly to their named sources.",
    },
    {
      title: "2. Strict Separation of Fact, Official Claims & Independent Evaluation",
      body: "Every project and policy record separates (a) verifiable statutory or institutional facts, (b) official administration claims or announced budgets, and (c) independent journalistic, judicial, fact-checking, or academic evaluations.",
    },
    {
      title: "3. Handling Contested Historical Issues",
      body: "Where credible sources disagree—including debt stock disputes, judicial commission proceedings, scholarship arrears, or satellite-city financing—the archive publishes dedicated Contested Record dossiers preserving each documented position neutrally alongside its citations.",
    },
    {
      title: "4. Date-Precision Integrity",
      body: "The archive never invents missing days or months to satisfy database fields. When secondary sources disagree on an exact date (such as June 2015 Senate swearing-in dates or 2007 ministerial departure), the uncertainty is displayed prominently until a Tier 1 primary gazette resolves it.",
    },
    {
      title: "5. Multi-Stage Publication Gating",
      body: "Records progress through Draft → Research Review → Citation Review → Editorial Approval → Published. Public submissions never auto-publish. Only a Chief Archivist may authorize publication after citation verification.",
    },
    {
      title: "6. Transparent Corrections & Supersession",
      body: "When newly recovered primary records clarify or supersede an earlier entry, the record is updated transparently and documented in the Public Corrections & Clarifications Registry without silently erasing historiographical context.",
    },
  ];

  return (
    <EditorialPageShell
      eyebrow="Research Methodology · Editorial Governance Charter (Page 35)"
      title="Research & Editorial Policy"
      subtitle="Published governance rules binding researchers, verification editors, and archivists contributing to The Rabiu Musa Kwankwaso Digital Archive."
      breadcrumbs={[
        { label: "Research Methodology", href: "/methodology" },
        { label: "Editorial Policy" },
      ]}
      subNav={METHODOLOGY_SUBNAV}
      ambient
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {pillars.map((pillar) => (
          <article key={pillar.title} className="glass-panel rounded-sm p-6 space-y-2.5">
            <h2 className="font-serif text-xl font-bold text-ink flex items-start gap-2">
              <Scale className="w-4 h-4 text-crimson-deep shrink-0 mt-1" aria-hidden="true" />
              <span>{pillar.title}</span>
            </h2>
            <p className="text-sm text-slate-archival leading-relaxed">
              {pillar.body}
            </p>
          </article>
        ))}
      </div>

      <section className="archive-surface rounded-sm p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="font-serif text-lg font-bold text-ink flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-crimson-deep" aria-hidden="true" />
            <span>Identify a Factual Discrepancy or Missing Gazette?</span>
          </p>
          <p className="text-xs sm:text-sm text-slate-archival">
            Review approved public clarifications or submit primary source
            documentation for editorial review.
          </p>
        </div>
        <div className="flex flex-wrap gap-2 shrink-0">
          <Link
            href="/corrections"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-sm glass-pill text-xs font-medium"
          >
            <span>View Corrections Log</span>
          </Link>
          <Link
            href="/contribute"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-crimson-deep text-gallery-white text-xs font-medium hover:bg-crimson-obsidian"
          >
            <span>Submit Evidence</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </EditorialPageShell>
  );
}
