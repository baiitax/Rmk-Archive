import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, FileCheck2 } from "lucide-react";
import { EditorialPageShell } from "@/components/templates/EditorialPageShell";
import { archiveRepository } from "@/lib/database/repository";
import {
  CatalogIdBadge,
  VerificationBadge,
} from "@/components/archive/ArchivalBadges";

export const metadata: Metadata = {
  title: "Corrections & Historical Clarifications",
  description:
    "Public log of approved archival clarifications, date-precision adjudications, financial attribution separations, and correction submission procedures.",
};

export default function CorrectionsIndexPage() {
  const corrections = archiveRepository.getCorrections();

  return (
    <EditorialPageShell
      eyebrow="Editorial Accountability · Public Corrections Log (Page 38)"
      title="Corrections & Historical Clarifications"
      subtitle="Every substantive factual clarification, date-variance adjudication, or financial-attribution correction is logged publicly here. Private editorial drafts and submitter personal data are never exposed."
      breadcrumbs={[
        { label: "Research Methodology", href: "/methodology" },
        { label: "Corrections & Clarifications" },
      ]}
      ambient
      headerActions={
        <Link
          href="/contribute?type=Correction"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-crimson-deep text-gallery-white text-xs font-medium hover:bg-crimson-obsidian"
        >
          <span>Request a Factual Correction</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
      }
      subNav={[
        { label: "Methodology", href: "/methodology" },
        { label: "Editorial Policy", href: "/methodology/editorial-policy" },
        { label: "Research Gaps", href: "/research-gaps" },
        { label: "Corrections Log", href: "/corrections", active: true },
      ]}
    >
      <section className="archive-surface rounded-sm p-5 space-y-2 text-sm text-slate-archival">
        <p className="font-serif text-base font-bold text-ink flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-crimson-deep" aria-hidden="true" />
          <span>How Our Correction Policy Works</span>
        </p>
        <p className="leading-relaxed">
          Correction requests require a named record Catalog ID and supporting
          documentary evidence (Tier 1–4 preferred). Approved decisions update
          the underlying record while publishing an immutable public summary
          below so historical citations remain traceable.
        </p>
      </section>

      <div className="space-y-4">
        {corrections.map((cor) => (
          <article
            key={cor.id}
            className="glass-panel glass-panel--interactive rounded-sm p-6 space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 font-mono text-[11px] uppercase px-2 py-0.5 rounded-sm bg-crimson-deep/10 text-crimson-deep border border-crimson/25 font-semibold">
                  <FileCheck2 className="w-3 h-3" aria-hidden="true" />
                  <span>{cor.correctionType}</span>
                </span>
                <CatalogIdBadge catalogId={cor.relatedRecordCatalogId} />
                <span className="font-mono text-xs text-slate-archival">
                  Published {cor.publicationDate}
                </span>
              </div>
              <VerificationBadge status={cor.resultingStatus} compact />
            </div>

            <h2 className="font-serif text-xl font-bold text-ink">
              <Link
                href={`/corrections/${cor.id}`}
                className="hover:text-crimson-deep"
              >
                {cor.title}
              </Link>
            </h2>

            <p className="text-sm text-slate-archival leading-relaxed">
              {cor.clarificationSummary}
            </p>

            <div className="pt-3 border-t border-stone-warm/60 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-mono text-ink">
                Decision: <strong>{cor.editorialDecision}</strong>
              </span>
              <div className="flex items-center gap-4">
                <Link
                  href={cor.relatedRecordHref}
                  className="text-slate-archival hover:text-crimson-deep hover:underline font-mono"
                >
                  Open Record ({cor.relatedRecordCatalogId})
                </Link>
                <Link
                  href={`/corrections/${cor.id}`}
                  className="inline-flex items-center gap-1 font-medium text-crimson-deep hover:underline"
                >
                  <span>Full Clarification Dossier</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </EditorialPageShell>
  );
}
