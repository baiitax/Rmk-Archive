import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, ExternalLink, Lock, ShieldCheck } from "lucide-react";
import { archiveRepository } from "@/lib/database/repository";
import { TRANSLATION_STATUS_LABELS } from "@/lib/archive/constants";
import {
  CatalogIdBadge,
  SourceTierBadge,
  VerificationBadge,
} from "@/components/archive/ArchivalBadges";

export const dynamicParams = false;

export function generateStaticParams() {
  return archiveRepository.getDocuments().map((d) => ({ id: d.id }));
}

export const metadata: Metadata = {
  title: "Document Editorial Review",
};

export default async function AdminDocumentReviewPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const doc = archiveRepository.getDocumentById(id);
  if (!doc) notFound();

  const checks = [
    {
      label: "Citation Attachment Check",
      passed: doc.citations.length > 0,
      note: `${doc.citations.length} traceable source citation(s) attached.`,
    },
    {
      label: "Copyright & Download Safeguard",
      passed: !doc.canDownload || Boolean(doc.storageReference),
      note: `${doc.copyrightStatus} · Direct download ${doc.canDownload ? "enabled" : "safely disabled"}.`,
    },
    {
      label: "Hausa Translation Honesty Check",
      passed: Boolean(doc.transcriptHa) || doc.transcriptHaStatus === "translation_pending",
      note: `EN: ${TRANSLATION_STATUS_LABELS[doc.transcriptEnStatus].en} · HA: ${TRANSLATION_STATUS_LABELS[doc.transcriptHaStatus].en}`,
    },
    {
      label: "Original Publisher / Source Provenance",
      passed: Boolean(doc.originalUrl || doc.issuingInstitution),
      note: doc.issuingInstitution,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link
          href="/admin/library"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-crimson-deep hover:underline"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Back to Manage Documents</span>
        </Link>
        <div className="flex items-center gap-3 font-mono text-xs">
          <Link href={`/admin/library/${doc.id}/edit`} className="text-slate-archival hover:text-crimson-deep">
            Edit Metadata
          </Link>
          <Link href={`/library/${doc.id}/read`} className="text-crimson-deep hover:underline">
            Open Public Reader →
          </Link>
        </div>
      </div>

      <header className="pb-4 border-b border-stone-warm/70 space-y-2">
        <p className="font-mono text-[11px] uppercase tracking-widest text-crimson-deep font-semibold">
          Admin Group D · Document Verification &amp; Rights Audit (Page 78)
        </p>
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-ink">
          Review: {doc.title}
        </h1>
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <CatalogIdBadge catalogId={doc.catalogId} />
          <SourceTierBadge tier={doc.sourceTier} />
          <VerificationBadge status={doc.verificationStatus} compact />
        </div>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {checks.map((chk) => (
          <div
            key={chk.label}
            className="bg-gallery-white border border-stone-warm/80 rounded-sm p-4 space-y-1.5"
          >
            <p className="font-mono text-xs font-semibold text-ink flex items-center gap-2">
              {chk.passed ? (
                <CheckCircle2 className="w-4 h-4 text-olive shrink-0" aria-hidden="true" />
              ) : (
                <Lock className="w-4 h-4 text-ochre shrink-0" aria-hidden="true" />
              )}
              <span>{chk.label}</span>
            </p>
            <p className="text-xs text-slate-archival pl-6">{chk.note}</p>
          </div>
        ))}
      </section>

      <section className="bg-gallery-white border border-stone-warm/80 rounded-sm p-5 space-y-3">
        <h2 className="font-serif text-lg font-bold text-ink flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-crimson-deep" aria-hidden="true" />
          <span>Copyright Notice &amp; Archival Abstract Preview</span>
        </h2>
        <p className="text-xs text-brand-deep bg-brand-light border border-brand-primary/25 p-3 rounded-sm">
          {doc.copyrightNotice}
        </p>
        <div className="whitespace-pre-line text-sm text-ink/90 leading-relaxed max-h-72 overflow-y-auto bg-ivory p-4 rounded-sm border border-stone-warm/60">
          {doc.transcriptEn}
        </div>
        {doc.originalUrl ? (
          <a
            href={doc.originalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-crimson-deep hover:underline"
          >
            <span>Inspect Original External Source</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        ) : null}
      </section>
    </div>
  );
}
