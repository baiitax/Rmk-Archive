"use client";

import React from "react";
import { ExternalLink, FileSearch, Landmark } from "lucide-react";
import type { SourceCitation, SourceRecord } from "@/types/archive";
import { SourceTierBadge } from "./ArchivalBadges";
import { useLanguage } from "@/lib/i18n/context";

/**
 * Neutral Archival Portrait Placeholder Frame (Section 7 Module 01 & Section 12)
 *
 * Strictly avoids presenting AI-generated illustrations as historical photographs.
 */
export function ArchivalPortraitPlaceholder({
  caption,
  catalogId = "RMK-MED-0001",
}: {
  caption?: string;
  catalogId?: string;
}) {
  const { locale } = useLanguage();

  return (
    <figure className="archive-surface p-4 rounded-sm">
      <div className="relative aspect-[4/5] w-full bg-[#F2ECE0] border border-hairline flex flex-col items-center justify-center p-6 text-center overflow-hidden">
        {/* Double museum border frame */}
        <div
          className="pointer-events-none absolute inset-3 border border-gold/50"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-4 border border-hairline"
          aria-hidden="true"
        />

        {/* Institutional archival seal SVG (geometric emblem, never a fabricated photo) */}
        <svg
          viewBox="0 0 120 120"
          className="w-24 h-24 text-burgundy/85 mb-4"
          role="img"
          aria-label="Institutional Archival Seal Placeholder"
        >
          <circle
            cx="60"
            cy="60"
            r="54"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle
            cx="60"
            cy="60"
            r="46"
            fill="none"
            stroke="#A6834B"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
          <path
            d="M36 78 L36 46 L60 32 L84 46 L84 78 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <line x1="46" y1="52" x2="46" y2="74" stroke="currentColor" strokeWidth="1.5" />
          <line x1="60" y1="52" x2="60" y2="74" stroke="currentColor" strokeWidth="1.5" />
          <line x1="74" y1="52" x2="74" y2="74" stroke="currentColor" strokeWidth="1.5" />
          <line x1="32" y1="78" x2="88" y2="78" stroke="currentColor" strokeWidth="2" />
          <text
            x="60"
            y="96"
            textAnchor="middle"
            fontSize="8.5"
            letterSpacing="2.5"
            fill="#5C564F"
            fontFamily="monospace"
          >
            RMK ARCHIVE
          </text>
        </svg>

        <p className="font-mono text-[11px] uppercase tracking-widest text-gold-accessible mb-2">
          {catalogId}
        </p>
        <p className="font-serif text-base text-ink font-medium max-w-[22ch]">
          {locale === "ha"
            ? "Wurin Hoto na Tarihi (Yana Jiran Izinin Mallaka)"
            : "Archival Portrait Frame (Rights Clearance Pending)"}
        </p>
        <p className="text-xs text-slate-archival mt-2 max-w-[28ch] leading-relaxed">
          {caption ??
            (locale === "ha"
              ? "Ba a amfani da hotunan kirkira a matsayin hotunan tarihi. Za a dora sahihin hoto da zarar an kammala tantance haƙƙin mallaka."
              : "Neutral institutional placeholder displayed per archival integrity standards. Authenticated photography will be ingested upon copyright and provenance clearance.")}
        </p>
      </div>
      <figcaption className="mt-3 pt-2.5 border-t border-hairline flex items-center justify-between gap-2 text-[11px] text-slate-archival font-mono">
        <span className="inline-flex items-center gap-1.5">
          <Landmark className="w-3.5 h-3.5 text-gold-accessible" aria-hidden="true" />
          <span>PROVENANCE PROTOCOL · SEC. 12</span>
        </span>
        <span>NO SYNTHETIC PHOTOS</span>
      </figcaption>
    </figure>
  );
}

/**
 * Museum Placard Metadata Key-Value Box
 */
export function ArchivalPlacard({
  title,
  items,
  className = "",
}: {
  title: string;
  items: { label: string; value: React.ReactNode }[];
  className?: string;
}) {
  return (
    <section
      className={`glass-panel rounded-sm p-5 ${className}`}
      aria-label={title}
    >
      <div className="flex items-center justify-between pb-3 mb-4 border-b border-stone-warm/70">
        <h3 className="font-serif text-base font-semibold text-ink">{title}</h3>
        <span className="h-1 w-8 bg-crimson rounded-full" aria-hidden="true" />
      </div>
      <dl className="space-y-3 text-sm">
        {items.map((item) => (
          <div
            key={item.label}
            className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-3 pb-2.5 border-b border-stone-warm/50 last:border-b-0 last:pb-0"
          >
            <dt className="sm:col-span-4 font-mono text-[11px] uppercase tracking-wider text-slate-archival pt-0.5">
              {item.label}
            </dt>
            <dd className="sm:col-span-8 text-ink break-words">{item.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function EmptyArchiveState({
  title,
  body,
  action,
}: {
  title?: string;
  body?: string;
  action?: React.ReactNode;
}) {
  const { t } = useLanguage();
  return (
    <div className="archive-surface rounded-sm p-10 text-center max-w-2xl mx-auto">
      <FileSearch className="w-9 h-9 text-gold-accessible mx-auto mb-3" aria-hidden="true" />
      <h3 className="font-serif text-xl font-semibold text-ink mb-2">
        {title ?? t.common.noResultsTitle}
      </h3>
      <p className="text-sm text-slate-archival leading-relaxed max-w-lg mx-auto">
        {body ?? t.common.noResultsBody}
      </p>
      {action ? <div className="mt-5">{action}</div> : null}
    </div>
  );
}

export function CitationList({
  citations,
  sourcesById,
  sources,
}: {
  citations: SourceCitation[];
  sourcesById?: Map<string, SourceRecord>;
  sources?: SourceRecord[];
}) {
  const { t } = useLanguage();
  const resolvedMap = React.useMemo(() => {
    if (sourcesById) return sourcesById;
    const m = new Map<string, SourceRecord>();
    for (const src of sources ?? []) {
      m.set(src.id, src);
    }
    return m;
  }, [sourcesById, sources]);

  if (citations.length === 0) {
    return (
      <p className="text-sm text-brand-deep bg-brand-light border border-brand-primary/25 px-4 py-3 rounded-sm">
        No traceable source citations attached yet. Record requires primary archival research.
      </p>
    );
  }

  return (
    <ol className="space-y-3">
      {citations.map((cit, index) => {
        const source = resolvedMap.get(cit.sourceId);
        if (!source) return null;
        return (
          <li
            key={`${cit.sourceId}-${index}`}
            className="archive-card rounded-sm p-4 text-sm"
          >
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <span className="font-mono text-xs text-slate-archival">
                [{index + 1}] {source.catalogId}
              </span>
              <SourceTierBadge tier={source.sourceTier} />
              {cit.isIndependent ? (
                <span className="font-mono text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded-sm bg-[#E9EFF6] text-navy border border-[#BCCBDC]">
                  Independent Source
                </span>
              ) : (
                <span className="font-mono text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded-sm bg-parchment text-slate-archival border border-hairline">
                  Contextual / Secondary Corroboration
                </span>
              )}
            </div>

            <p className="font-medium text-ink">{source.title}</p>
            <p className="text-xs text-slate-archival mt-1">
              {source.author ? `${source.author} · ` : ""}
              {source.institution}
              {source.publicationDate
                ? ` · ${source.publicationDate.displayEn}`
                : ""}
            </p>
            <p className="text-xs text-ink/90 mt-2 bg-parchment/70 px-3 py-1.5 rounded-sm border-l-2 border-gold">
              <strong className="font-medium">Evidentiary Scope:</strong>{" "}
              {cit.claimScope}
            </p>
            <p className="text-xs text-slate-archival mt-1.5">
              {source.verificationNotes}
            </p>
            {source.originalUrl ? (
              <div className="mt-2.5">
                <a
                  href={source.originalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-burgundy hover:text-burgundy-hover underline underline-offset-2"
                >
                  <span>{t.common.externalSource}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}
