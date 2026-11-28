import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { AlertCircle, ArrowRight, ShieldCheck, Users } from "lucide-react";
import { EditorialPageShell } from "@/components/templates/EditorialPageShell";

export const metadata: Metadata = {
  title: "About the Research Structure & Editorial Governance",
  description:
    "Institutional editorial governance units and separation of verification responsibilities for The Rabiu Musa Kwankwaso Digital Archive.",
};

export default function ResearchTeamPage() {
  const desks = [
    {
      role: "Historical Research Unit (Kano & Federal Desks)",
      responsibilities:
        "Locates Tier 1 primary gazettes, legislative Hansard, audited budgets, and institutional reports; drafts structured records and flags date or financial uncertainties.",
      authority: "Creates drafts and proposes citations; cannot independently publish records.",
    },
    {
      role: "Editorial Verification & Citations Board",
      responsibilities:
        "Audits source independence, six-tier classifications, project lifecycle separation, copyright compliance, and neutral tone across English and Hausa records.",
      authority: "Approves records for Chief Archivist sign-off or returns drafts for revision.",
    },
    {
      role: "Chief Archivist & Standards Council",
      responsibilities:
        "Enforces citation-gating policies, adjudicates contested-record classifications, oversees public correction logs, and maintains immutable audit trails.",
      authority: "Sole publication authorization role in the archive governance workflow.",
    },
    {
      role: "Bilingual Translation & Accessibility Desk (EN / HA)",
      responsibilities:
        "Prepares and labels editorial Hausa summaries transparently, maintains WCAG 2.2 AA document readability, and guards against conflating editorial summaries with official translations.",
      authority: "Maintains translation provenance metadata across all library records.",
    },
  ];

  return (
    <EditorialPageShell
      eyebrow="Institutional Governance · Editorial Units (Page 42)"
      title="Research Structure & Editorial Governance"
      subtitle="How archival verification, citation review, translation provenance, and publication authorization are separated to protect historical neutrality."
      breadcrumbs={[
        { label: "About the Archive", href: "/about" },
        { label: "Research Structure" },
      ]}
      ambient
      subNav={[
        { label: "About", href: "/about" },
        { label: "Research Structure", href: "/research-team", active: true },
        { label: "Editorial Policy", href: "/methodology/editorial-policy" },
        { label: "Contact", href: "/contact" },
      ]}
    >
      {/* Transparency Notice — Never Invent Real People */}
      <aside className="bg-brand-light/70 border border-brand-primary/20 rounded-sm p-4 sm:p-5 flex items-start gap-3 text-xs sm:text-sm text-ink">
        <AlertCircle className="w-5 h-5 text-ochre shrink-0 mt-0.5" aria-hidden="true" />
        <div className="space-y-1">
          <p className="font-semibold text-ochre">
            Public Governance Disclosure
          </p>
          <p className="text-slate-archival leading-relaxed">
            Individual named researcher biographies have{" "}
            <strong>not yet been publicly established</strong> for publication.
            In accordance with our zero-fabrication standard, this page
            documents the institutional editorial unit structure without
            inventing fictional staff profiles or credentials.
          </p>
        </div>
      </aside>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {desks.map((desk) => (
          <article key={desk.role} className="glass-panel rounded-sm p-6 space-y-3">
            <h2 className="font-serif text-xl font-bold text-ink flex items-start gap-2">
              <Users className="w-4 h-4 text-crimson-deep shrink-0 mt-1" aria-hidden="true" />
              <span>{desk.role}</span>
            </h2>
            <p className="text-sm text-slate-archival leading-relaxed">
              {desk.responsibilities}
            </p>
            <p className="text-xs font-mono text-ink bg-parchment/75 border border-stone-warm/65 p-3 rounded-sm flex items-start gap-2">
              <ShieldCheck className="w-3.5 h-3.5 text-crimson-deep shrink-0 mt-0.5" aria-hidden="true" />
              <span>{desk.authority}</span>
            </p>
          </article>
        ))}
      </div>

      <section className="archive-surface rounded-sm p-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-slate-archival max-w-2xl">
          Interested in contributing documented primary sources, library
          catalog pointers, or scholarly corrections?
        </p>
        <Link
          href="/contribute"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-crimson-deep text-gallery-white text-xs font-medium hover:bg-crimson-obsidian"
        >
          <span>Submit Evidence or Reference</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
      </section>
    </EditorialPageShell>
  );
}
