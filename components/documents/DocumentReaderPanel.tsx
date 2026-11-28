"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  Check,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Languages,
  Lock,
  Quote,
} from "lucide-react";
import type {
  ArchiveDocument,
  EraChapter,
  LegacyProject,
  SourceRecord,
  TimelineEvent,
} from "@/types/archive";
import {
  formatDocumentCitation,
  type CitationFormat,
} from "@/lib/citations/formatter";
import { TRANSLATION_STATUS_LABELS } from "@/lib/archive/constants";
import { useLanguage } from "@/lib/i18n/context";
import {
  CatalogIdBadge,
  SourceTierBadge,
  VerificationBadge,
} from "@/components/archive/ArchivalBadges";
import {
  ArchivalPlacard,
  CitationList,
} from "@/components/archive/ArchivalPlacard";
import { motion } from "framer-motion";
import { ARCHIVE_EASE, useAdaptiveMotion } from "@/components/motion/MotionProvider";

export function DocumentReaderPanel({
  doc,
  sources,
  relatedEras = [],
  relatedEvents = [],
  relatedProjects = [],
}: {
  doc: ArchiveDocument;
  sources: SourceRecord[];
  relatedEras?: EraChapter[];
  relatedEvents?: TimelineEvent[];
  relatedProjects?: LegacyProject[];
}) {
  const { locale, t } = useLanguage();
  const { prefersReduced } = useAdaptiveMotion();
  const [activeTranscriptTab, setActiveTranscriptTab] = useState<"en" | "ha">(
    locale === "ha" ? "ha" : "en"
  );
  const [citationFormat, setCitationFormat] = useState<CitationFormat>("APA");
  const [copied, setCopied] = useState(false);

  const sourcesById = useMemo(
    () => new Map(sources.map((s) => [s.id, s])),
    [sources]
  );

  const formattedCitation = useMemo(
    () => formatDocumentCitation(doc, citationFormat),
    [doc, citationFormat]
  );

  const handleCopyCitation = async () => {
    try {
      await navigator.clipboard.writeText(formattedCitation);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Main Document Reader Column */}
      <div className="lg:col-span-8 space-y-6">
        <div className="space-y-3 pb-5 border-b border-hairline">
          <div className="flex flex-wrap items-center gap-2">
            <CatalogIdBadge catalogId={doc.catalogId} />
            <SourceTierBadge tier={doc.sourceTier} compact={false} />
            <VerificationBadge status={doc.verificationStatus} compact />
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-ink leading-snug">
            {locale === "ha" && doc.titleHa ? doc.titleHa : doc.title}
          </h1>
          <p className="text-sm text-slate-archival leading-relaxed">
            {locale === "ha" && doc.descriptionHa
              ? doc.descriptionHa
              : doc.description}
          </p>
        </div>

        {/* Document Preview & Copyright Provenance Box */}
        <section
          aria-label="Document preview and rights notice"
          className="archive-surface rounded-sm p-5 space-y-3"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-burgundy font-semibold">
              <FileText className="w-4 h-4" aria-hidden="true" />
              <span>{t.library.copyrightNoticeHeading}</span>
            </span>
            <span className="font-mono text-[11px] px-2 py-0.5 rounded-sm bg-ivory border border-hairline text-slate-archival">
              {doc.fileType ?? "Archival Reference"}
            </span>
          </div>

          <p className="text-xs text-ink/90 leading-relaxed">
            <strong>Rights Status:</strong> {doc.copyrightStatus}.{" "}
            {doc.copyrightNotice}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href={`/library/${doc.id}/read`}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-crimson-deep text-gallery-white text-xs font-medium hover:bg-crimson-obsidian transition-colors"
            >
              <FileText className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Dedicated Document Reader</span>
            </Link>

            {doc.originalUrl ? (
              <a
                href={doc.originalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm glass-pill text-ink text-xs font-medium hover:text-crimson-deep transition-colors"
              >
                <span>{t.common.externalSource}</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            ) : null}

            {doc.canDownload && doc.storageReference ? (
              <a
                href={doc.storageReference}
                download
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-ivory border border-hairline text-ink text-xs font-medium hover:border-burgundy"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Download Authorized File</span>
              </a>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-3 py-2 rounded-sm bg-ivory border border-hairline text-xs text-slate-archival">
                <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Direct download disabled (copyright / primary scan pending)</span>
              </span>
            )}
          </div>
        </section>

        {/* Accessible Bilingual Transcript & Archival Summary Reader */}
        <section
          aria-label="Document transcript reader"
          className="glass-panel rounded-sm overflow-hidden"
        >
          <div
            role="tablist"
            aria-label="Transcript language tabs"
            className="flex border-b border-stone-warm/70 bg-parchment/60"
          >
            {(
              [
                { id: "en", label: t.library.englishTab },
                { id: "ha", label: t.library.hausaTab },
              ] as const
            ).map(({ id, label }) => {
              const active = activeTranscriptTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTranscriptTab(id)}
                  className={`relative flex-1 sm:flex-none px-4 py-3 text-xs font-mono uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors ${
                    active
                      ? "text-crimson-deep bg-gallery-white/85 font-semibold"
                      : "text-slate-archival hover:text-ink"
                  }`}
                >
                  <Languages className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{label}</span>
                  {active ? (
                    <motion.span
                      layoutId={prefersReduced ? undefined : "reader-lang-tab"}
                      transition={{ duration: 0.22, ease: ARCHIVE_EASE }}
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-crimson"
                    />
                  ) : null}
                </button>
              );
            })}
          </div>

          <div role="tabpanel" className="p-5 sm:p-6 space-y-4">
            {activeTranscriptTab === "en" ? (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-archival pb-2 border-b border-hairline">
                  <span>
                    Provenance:{" "}
                    {TRANSLATION_STATUS_LABELS[doc.transcriptEnStatus].en}
                  </span>
                  <span>Original Language: {doc.originalLanguage}</span>
                </div>
                <div className="whitespace-pre-line text-sm text-ink leading-relaxed font-sans max-w-reading">
                  {doc.transcriptEn}
                </div>
              </>
            ) : doc.transcriptHa ? (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-archival pb-2 border-b border-hairline">
                  <span>
                    Matsayi:{" "}
                    {TRANSLATION_STATUS_LABELS[doc.transcriptHaStatus][locale]}
                  </span>
                  <span>Harshen Asali: {doc.originalLanguage}</span>
                </div>
                {doc.transcriptHaStatus === "editorial_translation" ? (
                  <p className="text-xs text-navy bg-[#E9EFF6] border border-[#BCCBDC] p-3 rounded-sm">
                    {t.common.editorialHausaNotice}
                  </p>
                ) : null}
                <div className="whitespace-pre-line text-sm text-ink leading-relaxed font-sans max-w-reading">
                  {doc.transcriptHa}
                </div>
              </>
            ) : (
              <div className="space-y-4">
                <div className="bg-brand-light/70 border border-brand-primary/20 p-4 rounded-sm flex items-start gap-2.5 text-xs text-ink">
                  <AlertCircle className="w-4 h-4 text-ochre shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="space-y-1">
                    <p className="font-semibold text-ochre">
                      {TRANSLATION_STATUS_LABELS.translation_pending[locale]}
                    </p>
                    <p className="leading-relaxed">
                      {t.common.translationPendingNotice}
                    </p>
                  </div>
                </div>
                <div className="whitespace-pre-line text-sm text-ink/85 leading-relaxed font-sans border-t border-hairline pt-4">
                  {doc.transcriptEn}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* APA / Chicago / MLA Citation Exporter */}
        <section
          aria-labelledby="citation-export-heading"
          className="glass-panel rounded-sm p-5 space-y-3"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2
              id="citation-export-heading"
              className="font-serif text-lg font-bold text-ink flex items-center gap-2"
            >
              <Quote className="w-4 h-4 text-crimson-deep" aria-hidden="true" />
              <span>{t.library.citationExportHeading}</span>
            </h2>
            <div className="relative inline-flex rounded-sm glass-pill p-0.5">
              {(["APA", "Chicago", "MLA"] as CitationFormat[]).map((fmt) => {
                const active = citationFormat === fmt;
                return (
                  <button
                    key={fmt}
                    type="button"
                    onClick={() => setCitationFormat(fmt)}
                    aria-pressed={active}
                    className={`relative z-10 px-3 py-1 text-xs font-mono rounded-[2px] transition-colors ${
                      active
                        ? "text-gallery-white font-semibold"
                        : "text-slate-archival hover:text-ink"
                    }`}
                  >
                    {active ? (
                      <motion.span
                        layoutId={prefersReduced ? undefined : "reader-cite-fmt"}
                        transition={{ duration: 0.2, ease: ARCHIVE_EASE }}
                        className="absolute inset-0 -z-10 rounded-[2px] bg-crimson-deep"
                      />
                    ) : null}
                    {fmt}
                  </button>
                );
              })}
            </div>
          </div>

          <p className="font-mono text-xs bg-ivory border border-hairline p-4 rounded-sm text-ink leading-relaxed break-words">
            {formattedCitation}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] text-slate-archival">
              Generated strictly from verified archival metadata (unavailable fields
              omitted, never fabricated).
            </span>
            <button
              type="button"
              onClick={handleCopyCitation}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-sm bg-burgundy text-ivory text-xs font-medium hover:bg-burgundy-hover transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.common.copied}</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>
                    {t.common.copyCitation} ({citationFormat})
                  </span>
                </>
              )}
            </button>
          </div>
        </section>

        {/* Supporting Source Citations */}
        <section className="space-y-3">
          <h2 className="font-serif text-xl font-bold text-ink">
            Underlying Source Provenance
          </h2>
          <CitationList citations={doc.citations} sourcesById={sourcesById} />
        </section>
      </div>

      {/* Metadata & Related Records Sidebar */}
      <aside className="lg:col-span-4 space-y-6">
        <ArchivalPlacard
          title={t.library.metadataHeading}
          items={[
            { label: "Catalog ID", value: <span className="font-mono">{doc.catalogId}</span> },
            { label: "Document Type", value: doc.documentType },
            { label: "Category", value: doc.sourceCategory },
            { label: "Author", value: doc.author ?? "Institutional / Unspecified" },
            { label: "Issuing Body", value: doc.issuingInstitution },
            {
              label: "Publication Date",
              value: doc.publicationDate?.displayEn ?? "Not established",
            },
            {
              label: "Event Date",
              value: doc.eventDate?.displayEn ?? "Not established",
            },
            { label: "Language", value: doc.language },
            {
              label: "Storage Location",
              value:
                doc.storageReference ??
                "External publisher reference (R2 hosting not applicable / pending)",
            },
          ]}
        />

        {relatedEras.length > 0 ? (
          <div className="archive-card rounded-sm p-5 space-y-2.5">
            <h3 className="font-mono text-xs uppercase tracking-wider text-slate-archival font-semibold">
              Related Era Chapters
            </h3>
            <ul className="space-y-2 text-sm">
              {relatedEras.map((era) => (
                <li key={era.id}>
                  <Link
                    href={`/eras/${era.slug}`}
                    className="text-burgundy hover:underline font-medium"
                  >
                    Era {era.eraNumber}: {era.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {relatedProjects.length > 0 ? (
          <div className="archive-card rounded-sm p-5 space-y-2.5">
            <h3 className="font-mono text-xs uppercase tracking-wider text-slate-archival font-semibold">
              Related Project Dossiers
            </h3>
            <ul className="space-y-2 text-sm">
              {relatedProjects.map((prj) => (
                <li key={prj.id}>
                  <Link
                    href={`/legacy/${prj.id}`}
                    className="text-burgundy hover:underline font-medium"
                  >
                    {prj.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {relatedEvents.length > 0 ? (
          <div className="archive-card rounded-sm p-5 space-y-2.5">
            <h3 className="font-mono text-xs uppercase tracking-wider text-slate-archival font-semibold">
              Related Timeline Events
            </h3>
            <ul className="space-y-2 text-sm">
              {relatedEvents.map((ev) => (
                <li key={ev.id}>
                  <Link
                    href={`/timeline?event=${encodeURIComponent(ev.catalogId)}`}
                    className="text-burgundy hover:underline font-medium"
                  >
                    {ev.eventDate.displayEn} — {ev.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </aside>
    </div>
  );
}
