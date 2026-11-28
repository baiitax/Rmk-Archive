"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Mic, RotateCcw, Search } from "lucide-react";
import type { ArchiveDocument, EraChapter, SourceTier } from "@/types/archive";
import {
  CatalogIdBadge,
  SourceTierBadge,
  VerificationBadge,
} from "@/components/archive/ArchivalBadges";
import { EmptyArchiveState } from "@/components/archive/ArchivalPlacard";

export function SpeechesClient({
  speeches,
  eras,
}: {
  speeches: ArchiveDocument[];
  eras: EraChapter[];
}) {
  const [query, setQuery] = useState("");
  const [selectedEra, setSelectedEra] = useState("ALL");
  const [selectedType, setSelectedType] = useState("ALL");
  const [selectedLanguage, setSelectedLanguage] = useState("ALL");
  const [selectedTier, setSelectedTier] = useState<string>("ALL");

  const languages = useMemo(
    () => Array.from(new Set(speeches.map((s) => s.language))),
    [speeches]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return speeches.filter((doc) => {
      if (selectedEra !== "ALL" && !doc.relatedEraIds.includes(selectedEra)) {
        return false;
      }
      if (selectedType !== "ALL" && doc.documentType !== selectedType) {
        return false;
      }
      if (selectedLanguage !== "ALL" && doc.language !== selectedLanguage) {
        return false;
      }
      if (selectedTier !== "ALL" && String(doc.sourceTier) !== selectedTier) {
        return false;
      }
      if (q) {
        const hay = [
          doc.title,
          doc.titleHa ?? "",
          doc.catalogId,
          doc.issuingInstitution,
          doc.description,
          doc.transcriptEn,
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [speeches, query, selectedEra, selectedType, selectedLanguage, selectedTier]);

  const reset = () => {
    setQuery("");
    setSelectedEra("ALL");
    setSelectedType("ALL");
    setSelectedLanguage("ALL");
    setSelectedTier("ALL");
  };

  return (
    <div className="space-y-6">
      {/* Filter Bar */}
      <section
        aria-label="Speeches and statements filters"
        className="glass-panel rounded-sm p-4 sm:p-5 space-y-4"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-4">
            <label htmlFor="speech-search" className="block font-mono text-[11px] uppercase text-slate-archival mb-1">
              Search Speeches &amp; Interviews
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-slate-archival absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
              <input
                id="speech-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Chatham House, BBC Hausa, NDDC…"
                className="w-full bg-gallery-white border border-stone-warm/80 rounded-sm pl-9 pr-3 py-2 text-sm text-ink"
              />
            </div>
          </div>

          <div className="md:col-span-3">
            <label htmlFor="speech-era" className="block font-mono text-[11px] uppercase text-slate-archival mb-1">
              Era
            </label>
            <select
              id="speech-era"
              value={selectedEra}
              onChange={(e) => setSelectedEra(e.target.value)}
              className="w-full bg-gallery-white border border-stone-warm/80 rounded-sm px-3 py-2 text-sm text-ink"
            >
              <option value="ALL">All Eras</option>
              {eras.map((e) => (
                <option key={e.id} value={e.id}>
                  Era {e.eraNumber}: {e.title}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <label htmlFor="speech-type" className="block font-mono text-[11px] uppercase text-slate-archival mb-1">
              Category
            </label>
            <select
              id="speech-type"
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="w-full bg-gallery-white border border-stone-warm/80 rounded-sm px-3 py-2 text-sm text-ink"
            >
              <option value="ALL">All Types</option>
              <option value="Official speech">Official Speech</option>
              <option value="Interview">Broadcast Interview</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <label htmlFor="speech-lang" className="block font-mono text-[11px] uppercase text-slate-archival mb-1">
              Language
            </label>
            <select
              id="speech-lang"
              value={selectedLanguage}
              onChange={(e) => setSelectedLanguage(e.target.value)}
              className="w-full bg-gallery-white border border-stone-warm/80 rounded-sm px-3 py-2 text-sm text-ink"
            >
              <option value="ALL">All Languages</option>
              {languages.map((lang) => (
                <option key={lang} value={lang}>
                  {lang}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-1">
            <label htmlFor="speech-tier" className="block font-mono text-[11px] uppercase text-slate-archival mb-1">
              Tier
            </label>
            <select
              id="speech-tier"
              value={selectedTier}
              onChange={(e) => setSelectedTier(e.target.value)}
              className="w-full bg-gallery-white border border-stone-warm/80 rounded-sm px-2 py-2 text-sm text-ink"
            >
              <option value="ALL">All</option>
              {([1, 2, 3, 4, 5, 6] as SourceTier[]).map((t) => (
                <option key={t} value={String(t)}>
                  T{t}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-stone-warm/60 text-xs font-mono text-slate-archival">
          <span>
            Showing <strong className="text-ink">{filtered.length}</strong> of{" "}
            {speeches.length} cataloged speeches &amp; recorded statements
          </span>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1 text-crimson-deep hover:underline"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset Filters</span>
          </button>
        </div>
      </section>

      {filtered.length === 0 ? (
        <EmptyArchiveState />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((doc) => (
            <article
              key={doc.id}
              className="glass-panel glass-panel--interactive rounded-sm p-6 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-crimson-deep font-semibold">
                    <Mic className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{doc.documentType}</span>
                  </span>
                  <CatalogIdBadge catalogId={doc.catalogId} />
                </div>

                <h2 className="font-serif text-xl font-bold text-ink leading-snug">
                  <Link href={`/speeches/${doc.id}`} className="hover:text-crimson-deep">
                    {doc.title}
                  </Link>
                </h2>

                <p className="font-mono text-xs text-slate-archival">
                  {doc.issuingInstitution} ·{" "}
                  {doc.eventDate?.displayEn ?? doc.publicationDate?.displayEn ?? "Date Undocumented"}
                </p>

                <p className="text-sm text-slate-archival leading-relaxed">
                  {doc.description}
                </p>
              </div>

              <div className="pt-4 border-t border-stone-warm/60 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <SourceTierBadge tier={doc.sourceTier} />
                  <VerificationBadge status={doc.verificationStatus} compact />
                </div>
                <Link
                  href={`/speeches/${doc.id}`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-sm bg-crimson-deep text-gallery-white text-xs font-medium hover:bg-crimson-obsidian"
                >
                  <span>Open Speech Record</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
