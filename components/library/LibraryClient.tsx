"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  BookOpen,
  Check,
  Copy,
  ExternalLink,
  FileText,
  Filter,
  RotateCcw,
  Search,
} from "lucide-react";
import type {
  ArchiveDocument,
  SourceCategory,
  SourceRecord,
  SourceTier,
  VerificationStatus,
} from "@/types/archive";
import {
  DOCUMENT_CATEGORIES,
  SOURCE_TIERS,
  VERIFICATION_STATUSES,
} from "@/lib/archive/constants";
import { formatSourceCitation } from "@/lib/citations/formatter";
import { useLanguage } from "@/lib/i18n/context";
import {
  CatalogIdBadge,
  SourceTierBadge,
} from "@/components/archive/ArchivalBadges";
import { EmptyArchiveState } from "@/components/archive/ArchivalPlacard";
import { DocumentPreviewCard } from "@/components/cinematic/DocumentPreviewCard";
import { motion } from "framer-motion";
import { ARCHIVE_EASE, useAdaptiveMotion } from "@/components/motion/MotionProvider";
import { AmbientArchivalBackdrop } from "@/components/motion/AmbientArchivalBackdrop";

export function LibraryClient({
  documents,
  sources,
}: {
  documents: ArchiveDocument[];
  sources: SourceRecord[];
}) {
  const searchParams = useSearchParams();
  const { t } = useLanguage();
  const { prefersReduced } = useAdaptiveMotion();

  const [activeTab, setActiveTab] = useState<"documents" | "sources">(
    searchParams.get("tab") === "sources" ? "sources" : "documents"
  );
  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const [category, setCategory] = useState<string>("ALL");
  const [tier, setTier] = useState<string>("ALL");
  const [language, setLanguage] = useState<string>("ALL");
  const [status, setStatus] = useState<string>("ALL");
  const [copiedSourceId, setCopiedSourceId] = useState<string | null>(null);

  const filteredDocs = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return documents.filter((d) => {
      if (category !== "ALL" && d.sourceCategory !== (category as SourceCategory))
        return false;
      if (tier !== "ALL" && String(d.sourceTier) !== tier) return false;
      if (language !== "ALL" && !d.language.includes(language)) return false;
      if (status !== "ALL" && d.verificationStatus !== (status as VerificationStatus))
        return false;
      if (needle) {
        const hay = [
          d.title,
          d.titleHa ?? "",
          d.catalogId,
          d.author ?? "",
          d.issuingInstitution,
          d.documentType,
          d.description,
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(needle)) return false;
      }
      return true;
    });
  }, [documents, query, category, tier, language, status]);

  const filteredSources = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return sources.filter((s) => {
      if (tier !== "ALL" && String(s.sourceTier) !== tier) return false;
      if (language !== "ALL" && !s.language.includes(language)) return false;
      if (needle) {
        const hay = [
          s.title,
          s.catalogId,
          s.author ?? "",
          s.institution,
          s.sourceCategory,
          s.verificationNotes,
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(needle)) return false;
      }
      return true;
    });
  }, [sources, query, tier, language]);

  const resetFilters = () => {
    setQuery("");
    setCategory("ALL");
    setTier("ALL");
    setLanguage("ALL");
    setStatus("ALL");
  };

  const copySourceApa = async (src: SourceRecord) => {
    try {
      await navigator.clipboard.writeText(formatSourceCitation(src, "APA"));
      setCopiedSourceId(src.id);
      setTimeout(() => setCopiedSourceId(null), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div className="relative overflow-hidden">
      <AmbientArchivalBackdrop variant="gallery" />
      <div className="relative z-10 max-w-archive mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <header className="pb-6 border-b border-stone-warm/70">
        <p className="font-mono text-[11px] uppercase tracking-widest text-crimson-deep font-semibold">
          Module 05 · Unified Archival Repository &amp; Source Registry
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-ink mt-1">
          {t.library.heading}
        </h1>
        <p className="text-sm sm:text-base text-slate-archival mt-2 max-w-3xl leading-relaxed">
          {t.library.intro}
        </p>
        <nav aria-label="Library sub-collections" className="flex flex-wrap gap-2 mt-4">
          <Link href="/speeches" className="glass-pill px-3 py-1.5 rounded-sm font-mono text-xs hover:text-crimson-deep">
            Speeches &amp; Broadcast Interviews
          </Link>
          <Link href="/visual-archive" className="glass-pill px-3 py-1.5 rounded-sm font-mono text-xs hover:text-crimson-deep">
            Visual Archive (Authenticated Photography)
          </Link>
          <Link href="/copyright" className="glass-pill px-3 py-1.5 rounded-sm font-mono text-xs hover:text-crimson-deep">
            Copyright &amp; Attribution Guide
          </Link>
        </nav>

        {/* Repository View Switcher with Framer Motion layoutId */}
        <div className="mt-5 inline-flex flex-wrap gap-1 glass-pill p-1 rounded-sm">
          {(
            [
              {
                id: "documents",
                label: `Document & Speech Catalog (${documents.length})`,
                Icon: FileText,
              },
              {
                id: "sources",
                label: `Master Source Registry (${sources.length})`,
                Icon: BookOpen,
              },
            ] as const
          ).map(({ id, label, Icon }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setActiveTab(id)}
                aria-pressed={active}
                className={`relative z-10 inline-flex items-center gap-2 px-4 py-2 text-xs font-mono uppercase tracking-wider rounded-[2px] transition-colors ${
                  active
                    ? "text-gallery-white font-semibold"
                    : "text-ink/80 hover:text-crimson-deep"
                }`}
              >
                {active ? (
                  <motion.span
                    layoutId={prefersReduced ? undefined : "library-repo-tab"}
                    transition={{ duration: 0.22, ease: ARCHIVE_EASE }}
                    className="absolute inset-0 -z-10 rounded-[2px] bg-crimson-deep"
                  />
                ) : null}
                <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      </header>

      {/* Filter Panel */}
      <section
        aria-label="Library filters"
        className="glass-panel rounded-sm p-4 sm:p-5 space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 font-mono text-xs text-slate-archival">
            <Filter className="w-3.5 h-3.5 text-gold-accessible" aria-hidden="true" />
            {activeTab === "documents"
              ? `Showing ${filteredDocs.length} of ${documents.length} cataloged document dossiers`
              : `Showing ${filteredSources.length} of ${sources.length} master source records`}
          </span>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-burgundy hover:underline"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.common.clearFilters}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
          <div className="sm:col-span-2">
            <label htmlFor="library-search" className="block text-[11px] font-mono uppercase text-slate-archival mb-1">
              Search Title, Institution, Author, or Catalog ID
            </label>
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-archival absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
              <input
                id="library-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="e.g., Chatham House, Dubawa, Wudil, Daily Trust…"
                className="w-full bg-ivory border border-hairline rounded-sm pl-9 pr-3 py-2 text-sm text-ink"
              />
            </div>
          </div>

          {activeTab === "documents" ? (
            <div>
              <label htmlFor="library-category" className="block text-[11px] font-mono uppercase text-slate-archival mb-1">
                {t.library.filterCategory}
              </label>
              <select
                id="library-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-ivory border border-hairline rounded-sm px-2.5 py-2 text-sm text-ink"
              >
                <option value="ALL">{t.common.all}</option>
                {DOCUMENT_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          ) : null}

          <div>
            <label htmlFor="library-tier" className="block text-[11px] font-mono uppercase text-slate-archival mb-1">
              {t.library.filterTier}
            </label>
            <select
              id="library-tier"
              value={tier}
              onChange={(e) => setTier(e.target.value)}
              className="w-full bg-ivory border border-hairline rounded-sm px-2.5 py-2 text-sm text-ink"
            >
              <option value="ALL">{t.common.all}</option>
              {([1, 2, 3, 4, 5, 6] as SourceTier[]).map((st) => (
                <option key={st} value={String(st)}>
                  {SOURCE_TIERS[st].shortLabelEn}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="library-lang" className="block text-[11px] font-mono uppercase text-slate-archival mb-1">
              {t.library.filterLanguage}
            </label>
            <select
              id="library-lang"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="w-full bg-ivory border border-hairline rounded-sm px-2.5 py-2 text-sm text-ink"
            >
              <option value="ALL">{t.common.all}</option>
              <option value="English">English</option>
              <option value="Hausa">Hausa</option>
            </select>
          </div>

          {activeTab === "documents" ? (
            <div>
              <label htmlFor="library-status" className="block text-[11px] font-mono uppercase text-slate-archival mb-1">
                {t.library.filterStatus}
              </label>
              <select
                id="library-status"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full bg-ivory border border-hairline rounded-sm px-2.5 py-2 text-sm text-ink"
              >
                <option value="ALL">{t.common.all}</option>
                {(Object.keys(VERIFICATION_STATUSES) as VerificationStatus[]).map(
                  (st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  )
                )}
              </select>
            </div>
          ) : null}
        </div>
      </section>

      {/* Catalog Display */}
      {activeTab === "documents" ? (
        filteredDocs.length === 0 ? (
          <EmptyArchiveState
            action={
              <button
                type="button"
                onClick={resetFilters}
                className="px-4 py-2 rounded-sm bg-burgundy text-ivory text-xs font-medium"
              >
                {t.common.clearFilters}
              </button>
            }
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDocs.map((doc) => (
              <DocumentPreviewCard key={doc.id} doc={doc} />
            ))}
          </div>
        )
      ) : filteredSources.length === 0 ? (
        <EmptyArchiveState />
      ) : (
        /* Master Source Registry Ledger */
        <div className="space-y-4">
          {filteredSources.map((src) => (
            <article
              key={src.id}
              className="glass-panel rounded-sm p-5 space-y-2.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <CatalogIdBadge catalogId={src.catalogId} />
                  <SourceTierBadge tier={src.sourceTier} compact={false} />
                  <span className="font-mono text-[10px] uppercase px-1.5 py-0.5 rounded-sm bg-parchment border border-hairline text-slate-archival">
                    {src.language}
                  </span>
                </div>
                <span className="font-mono text-[11px] text-slate-archival">
                  {src.isCompleteCitation
                    ? "Complete Bibliographic Metadata"
                    : "Incomplete Metadata — Verification Pending"}
                </span>
              </div>

              <h2 className="font-serif text-lg font-bold text-ink">
                {src.title}
              </h2>

              <p className="text-xs text-slate-archival">
                {src.author ? `${src.author} · ` : ""}
                <strong className="text-ink">{src.institution}</strong>
                {src.publicationDate
                  ? ` · ${src.publicationDate.displayEn}`
                  : ""}
                {src.dateAccessed ? ` · Accessed ${src.dateAccessed}` : ""}
              </p>

              <p className="text-xs text-ink/90 leading-relaxed">
                {src.verificationNotes}
              </p>

              <p className="text-[11px] text-slate-archival italic">
                Independence Note: {src.independenceNote}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3 text-xs">
                {src.originalUrl ? (
                  <a
                    href={src.originalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-burgundy hover:underline"
                  >
                    <span>Visit Original Source</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                ) : null}
                <button
                  type="button"
                  onClick={() => copySourceApa(src)}
                  className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-archival hover:text-burgundy"
                >
                  {copiedSourceId === src.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-olive" aria-hidden="true" />
                      <span>APA Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy APA Citation</span>
                    </>
                  )}
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
      </div>
    </div>
  );
}
