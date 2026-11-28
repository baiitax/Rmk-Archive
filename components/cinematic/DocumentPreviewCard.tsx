"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  Download,
  FileText,
  Lock,
} from "lucide-react";
import type { ArchiveDocument } from "@/types/archive";
import {
  SourceTierBadge,
  VerificationBadge,
} from "@/components/archive/ArchivalBadges";

/**
 * Editorial Document Cover Preview Card (Section 3.9 & 4.8).
 * Renders an architectural folio cover with catalog ID, tier badge, issuing body,
 * bilingual transcript badge, and honest copyright/download availability.
 */
export function DocumentPreviewCard({ doc }: { doc: ArchiveDocument }) {
  const isSpeech =
    doc.documentType === "Official speech" || doc.documentType === "Interview";

  return (
    <article className="group bg-gallery-white border border-stone-warm/80 hover:border-crimson/55 rounded-sm overflow-hidden shadow-museum-sm hover:shadow-museum-md transition-all hover:-translate-y-1 flex flex-col">
      {/* Architectural Folio Cover Preview */}
      <Link
        href={`/library/${doc.id}`}
        className="relative block p-5 sm:p-6 surface-burgundy-cinema border-b border-gold/25 overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="absolute right-4 bottom-3 opacity-10 pointer-events-none"
        >
          <FileText className="w-20 h-20 text-gold-light" />
        </div>
        <div className="relative z-10 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-gold-light font-semibold">
              {doc.catalogId}
            </span>
            <span className="font-mono text-[10px] px-2 py-0.5 rounded-[2px] bg-ivory/10 text-ivory/90 border border-ivory/20">
              {doc.documentType}
            </span>
          </div>
          <h3 className="font-display text-xl sm:text-2xl font-semibold text-ivory leading-snug group-hover:text-gold-light transition-colors line-clamp-2">
            {doc.title}
          </h3>
          <p className="font-mono text-[11px] text-ivory/72 truncate">
            {doc.issuingInstitution} ·{" "}
            {doc.publicationDate?.displayEn ?? "Date Pending"}
          </p>
        </div>
      </Link>

      {/* Metadata & Reading Room Controls */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <SourceTierBadge tier={doc.sourceTier} />
            <VerificationBadge status={doc.verificationStatus} compact />
            <span className="font-mono text-[10px] px-2 py-0.5 rounded-[2px] bg-parchment/80 text-ink border border-stone-warm/70">
              {doc.transcriptHa ? "EN + Hausa" : "EN Only"}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-archival leading-relaxed line-clamp-3">
            {doc.description}
          </p>
        </div>

        <div className="pt-3 border-t border-stone-warm/60 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="inline-flex items-center gap-1 font-mono text-[10px] text-slate-archival">
            {doc.canDownload ? (
              <>
                <Download className="w-3 h-3 text-olive" aria-hidden="true" />
                <span>Download Permitted</span>
              </>
            ) : (
              <>
                <Lock className="w-3 h-3 text-ochre" aria-hidden="true" />
                <span>Reference / Reader</span>
              </>
            )}
          </span>

          <div className="flex items-center gap-3 font-mono text-[11px]">
            <Link
              href={isSpeech ? `/speeches/${doc.id}` : `/library/${doc.id}/read`}
              className="inline-flex items-center gap-1 font-semibold text-crimson-deep hover:underline"
            >
              <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isSpeech ? "Speech" : "Read"}</span>
            </Link>
            <Link
              href={`/library/${doc.id}`}
              className="inline-flex items-center gap-0.5 text-slate-archival hover:text-ink"
            >
              <span>Metadata</span>
              <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
