import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ExternalLink } from "lucide-react";
import { EditorialPageShell } from "@/components/templates/EditorialPageShell";
import { archiveRepository } from "@/lib/database/repository";
import {
  CatalogIdBadge,
  SourceTierBadge,
  VerificationBadge,
} from "@/components/archive/ArchivalBadges";

export const dynamicParams = false;

export function generateStaticParams() {
  return archiveRepository.getCorrections().map((c) => ({ id: c.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const cor = archiveRepository.getCorrectionById(id);
  if (!cor) return { title: "Correction Record Not Found" };
  return {
    title: `${cor.title} — Correction Record`,
    description: cor.clarificationSummary.slice(0, 160),
  };
}

export default async function CorrectionDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const cor = archiveRepository.getCorrectionById(id);
  if (!cor) notFound();

  const supportingSources = archiveRepository.getSourcesByIds(
    cor.supportingSourceIds
  );

  return (
    <EditorialPageShell
      eyebrow={`Approved Public Correction Record · ${cor.correctionType}`}
      title={cor.title}
      breadcrumbs={[
        { label: "Research Methodology", href: "/methodology" },
        { label: "Corrections", href: "/corrections" },
        { label: cor.id },
      ]}
      headerActions={
        <div className="flex flex-wrap items-center gap-2">
          <CatalogIdBadge catalogId={cor.relatedRecordCatalogId} />
          <VerificationBadge status={cor.resultingStatus} compact />
        </div>
      }
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-6">
          <section className="glass-panel rounded-sm p-6 space-y-2">
            <p className="font-mono text-[11px] uppercase tracking-wider text-ochre font-semibold">
              Original Discrepancy / Claim Identified
            </p>
            <p className="text-sm text-ink leading-relaxed">
              {cor.originalStatement}
            </p>
          </section>

          <section className="glass-panel rounded-sm p-6 space-y-2">
            <p className="font-mono text-[11px] uppercase tracking-wider text-crimson-deep font-semibold">
              Editorial Decision: {cor.editorialDecision}
            </p>
            <p className="text-sm text-ink leading-relaxed">
              {cor.clarificationSummary}
            </p>
          </section>

          <section className="archive-card rounded-sm p-6 space-y-4">
            <h2 className="font-serif text-xl font-bold text-ink">
              Supporting Evidence ({supportingSources.length})
            </h2>
            <ul className="space-y-3">
              {supportingSources.map((src) => (
                <li key={src.id} className="pb-3 border-b border-stone-warm/60 last:border-0 last:pb-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <CatalogIdBadge catalogId={src.catalogId} />
                    <SourceTierBadge tier={src.sourceTier} />
                  </div>
                  <p className="text-sm font-semibold text-ink">{src.title}</p>
                  <p className="text-xs text-slate-archival">
                    {src.institution}
                    {src.publicationDate ? ` · ${src.publicationDate.displayEn}` : ""}
                  </p>
                  {src.originalUrl ? (
                    <a
                      href={src.originalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-crimson-deep hover:underline"
                    >
                      <span>External Source</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  ) : null}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="lg:col-span-4 space-y-5">
          <section className="glass-panel rounded-sm p-5 space-y-3 text-sm">
            <h2 className="font-mono text-xs uppercase tracking-wider text-crimson-deep font-semibold">
              Affected Archival Record
            </h2>
            <p className="font-serif text-base font-bold text-ink">
              {cor.relatedRecordTitle}
            </p>
            <p className="font-mono text-xs text-slate-archival">
              Published Clarification: {cor.publicationDate}
            </p>
            <Link
              href={cor.relatedRecordHref}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-sm bg-crimson-deep text-gallery-white text-xs font-medium hover:bg-crimson-obsidian"
            >
              <span>Inspect Related Archive Record</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </section>

          <p className="text-xs text-slate-archival archive-surface rounded-sm p-4 leading-relaxed">
            <strong>Privacy Notice:</strong> Internal reviewer correspondence and
            submitter contact details are intentionally excluded from public
            correction records.
          </p>
        </aside>
      </div>
    </EditorialPageShell>
  );
}
