"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Search,
} from "lucide-react";
import {
  SEARCH_SUGGESTIONS,
  searchArchive,
  type SearchResultCategory,
} from "@/lib/search/engine";
import { VERIFICATION_STATUSES } from "@/lib/archive/constants";
import type { VerificationStatus } from "@/types/archive";
import { useLanguage } from "@/lib/i18n/context";
import {
  CatalogIdBadge,
  VerificationBadge,
} from "@/components/archive/ArchivalBadges";
import { EmptyArchiveState } from "@/components/archive/ArchivalPlacard";
import { AmbientArchivalBackdrop } from "@/components/motion/AmbientArchivalBackdrop";

const ALL_CATEGORIES: SearchResultCategory[] = [
  "Era",
  "Timeline Event",
  "Legacy Project",
  "Document",
  "Source",
  "Contested Record",
  "Research Backlog",
];

function HighlightedText({ text, query }: { text: string; query: string }) {
  const tokens = query
    .trim()
    .split(/\s+/)
    .filter((t) => t.length >= 2);

  if (tokens.length === 0) return <>{text}</>;

  const escaped = tokens.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const regex = new RegExp(`(${escaped.join("|")})`, "gi");
  const parts = text.split(regex);

  return (
    <>
      {parts.map((part, i) =>
        regex.test(part) ? (
          <mark key={i} className="archive-highlight">
            {part}
          </mark>
        ) : (
          <React.Fragment key={i}>{part}</React.Fragment>
        )
      )}
    </>
  );
}

export function SearchClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { t } = useLanguage();

  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const [category, setCategory] = useState<SearchResultCategory | "ALL">(
    (searchParams.get("category") as SearchResultCategory) || "ALL"
  );
  const [status, setStatus] = useState<VerificationStatus | "ALL">(
    (searchParams.get("status") as VerificationStatus) || "ALL"
  );
  const [page, setPage] = useState<number>(() => {
    const raw = parseInt(searchParams.get("page") ?? "1", 10);
    return Number.isNaN(raw) || raw < 1 ? 1 : raw;
  });
  const [sortBy, setSortBy] = useState<"relevance" | "catalog" | "title">("relevance");
  const [recentQueries, setRecentQueries] = useState<string[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("rmk_archive_recent_searches");
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setRecentQueries(parsed.filter((x): x is string => typeof x === "string").slice(0, 6));
        }
      }
    } catch {
      // Ignore storage unavailable
    }
  }, []);

  useEffect(() => {
    const cleaned = query.trim();
    if (cleaned.length < 3) return;
    const timer = window.setTimeout(() => {
      setRecentQueries((prev) => {
        const next = [cleaned, ...prev.filter((q) => q.toLowerCase() !== cleaned.toLowerCase())].slice(0, 6);
        try {
          localStorage.setItem("rmk_archive_recent_searches", JSON.stringify(next));
        } catch {
          // Ignore
        }
        return next;
      });
    }, 800);
    return () => window.clearTimeout(timer);
  }, [query]);

  const clearRecent = () => {
    setRecentQueries([]);
    try {
      localStorage.removeItem("rmk_archive_recent_searches");
    } catch {
      // Ignore
    }
  };

  useEffect(() => {
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (category !== "ALL") params.set("category", category);
    if (status !== "ALL") params.set("status", status);
    if (page > 1) params.set("page", String(page));
    const qs = params.toString();
    router.replace(qs ? `/search?${qs}` : "/search", { scroll: false });
  }, [query, category, status, page, router]);

  const result = useMemo(
    () =>
      searchArchive({
        q: query,
        category,
        verificationStatus: status,
        page,
        pageSize: 10,
      }),
    [query, category, status, page]
  );

  const sortedItems = useMemo(() => {
    if (sortBy === "relevance") return result.items;
    return [...result.items].sort((a, b) =>
      sortBy === "catalog"
        ? a.catalogId.localeCompare(b.catalogId)
        : a.title.localeCompare(b.title)
    );
  }, [result.items, sortBy]);

  const exactCatalogMatch = useMemo(() => {
    const cleaned = query.trim().toUpperCase();
    if (!cleaned.startsWith("RMK-")) return null;
    return result.items.find((i) => i.catalogId.toUpperCase() === cleaned) ?? null;
  }, [query, result.items]);

  const totalAcrossCategories = useMemo(
    () => Object.values(result.categoryCounts).reduce((sum, n) => sum + n, 0),
    [result.categoryCounts]
  );

  return (
    <div className="relative overflow-hidden">
      <AmbientArchivalBackdrop variant="gallery" />
      <div className="relative z-10 max-w-archive mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <header className="pb-6 border-b border-stone-warm/70">
        <p className="font-mono text-[11px] uppercase tracking-widest text-crimson-deep font-semibold">
          Unified Archive Discovery Engine · Press Cmd+K / Ctrl+K Anywhere
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-ink mt-1">
          Search the Digital Archive
        </h1>
        <p className="text-sm sm:text-base text-slate-archival mt-2 max-w-3xl leading-relaxed">
          Query across historical eras, chronological events, public projects,
          Kano LGAs, institutions, documents, master sources, contested records,
          and logged research gaps by keyword or catalog identifier.
        </p>
      </header>

      {/* Search & Facet Controls */}
      <section className="glass-panel rounded-sm p-5 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-8">
            <label htmlFor="unified-search-input" className="block text-[11px] font-mono uppercase text-slate-archival mb-1">
              Archive Query
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-slate-archival absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
              <input
                id="unified-search-input"
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setPage(1);
                }}
                placeholder={t.common.searchPlaceholder}
                className="w-full bg-ivory border border-hairline rounded-sm pl-10 pr-4 py-2.5 text-sm text-ink"
              />
            </div>
          </div>

          <div className="md:col-span-4">
            <label htmlFor="unified-status-filter" className="block text-[11px] font-mono uppercase text-slate-archival mb-1">
              {t.common.verificationStatus}
            </label>
            <select
              id="unified-status-filter"
              value={status}
              onChange={(e) => {
                setStatus(e.target.value as VerificationStatus | "ALL");
                setPage(1);
              }}
              className="w-full bg-ivory border border-hairline rounded-sm px-3 py-2.5 text-sm text-ink"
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
        </div>

        {/* Suggestions & Privacy-Compliant Local Search History */}
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            <span className="font-mono text-[11px] text-slate-archival mr-1">
              Suggested Queries:
            </span>
            {SEARCH_SUGGESTIONS.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => {
                  setQuery(term);
                  setCategory("ALL");
                  setPage(1);
                }}
                className="px-2 py-0.5 rounded-sm bg-ivory border border-hairline text-slate-archival hover:text-burgundy hover:border-burgundy font-mono text-[11px]"
              >
                {term}
              </button>
            ))}
          </div>

          {recentQueries.length > 0 ? (
            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              <span className="font-mono text-[11px] text-slate-archival mr-1">
                Recent (Local Browser Only):
              </span>
              {recentQueries.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => {
                    setQuery(term);
                    setPage(1);
                  }}
                  className="px-2 py-0.5 rounded-sm bg-parchment/80 border border-stone-warm/70 text-ink hover:border-crimson font-mono text-[11px]"
                >
                  {term}
                </button>
              ))}
              <button
                type="button"
                onClick={clearRecent}
                className="font-mono text-[11px] text-crimson-deep hover:underline ml-1"
              >
                Clear History
              </button>
            </div>
          ) : null}
        </div>

        {/* Category Facet Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-hairline">
          <button
            type="button"
            onClick={() => {
              setCategory("ALL");
              setPage(1);
            }}
            className={`px-3 py-1.5 rounded-sm font-mono text-xs border transition-colors ${
              category === "ALL"
                ? "bg-burgundy text-ivory border-burgundy"
                : "bg-ivory text-ink border-hairline hover:border-burgundy"
            }`}
          >
            All Categories ({totalAcrossCategories})
          </button>
          {ALL_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setCategory(cat);
                setPage(1);
              }}
              className={`px-3 py-1.5 rounded-sm font-mono text-xs border transition-colors ${
                category === cat
                  ? "bg-burgundy text-ivory border-burgundy"
                  : "bg-ivory text-ink border-hairline hover:border-burgundy"
              }`}
            >
              {cat} ({result.categoryCounts[cat]})
            </button>
          ))}
        </div>
      </section>

      {/* Direct Catalog ID Lookup Banner */}
      {exactCatalogMatch ? (
        <div className="glass-crimson rounded-sm p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-0.5">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#F5C2C2]">
              Exact Catalog ID Match · {exactCatalogMatch.catalogId}
            </p>
            <p className="font-serif text-lg font-bold text-gallery-white">
              {exactCatalogMatch.title}
            </p>
          </div>
          <Link
            href={exactCatalogMatch.href}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-gallery-white text-crimson-obsidian text-xs font-semibold hover:bg-ivory"
          >
            <span>Open Record Directly</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      ) : null}

      {/* Result Count & Sort Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-slate-archival">
        <span>
          {result.total} archival {result.total === 1 ? "result" : "results"}
          {query.trim() ? ` matching "${query.trim()}"` : " indexed"}
        </span>
        <div className="flex flex-wrap items-center gap-3">
          <label className="inline-flex items-center gap-1.5">
            <span>Sort:</span>
            <select
              value={sortBy}
              onChange={(e) =>
                setSortBy(e.target.value as "relevance" | "catalog" | "title")
              }
              className="bg-gallery-white border border-stone-warm/80 rounded-sm px-2 py-1 text-xs text-ink"
            >
              <option value="relevance">Relevance</option>
              <option value="catalog">Catalog ID</option>
              <option value="title">Title (A–Z)</option>
            </select>
          </label>
          {(query || category !== "ALL" || status !== "ALL") ? (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setCategory("ALL");
                setStatus("ALL");
                setPage(1);
              }}
              className="inline-flex items-center gap-1 text-burgundy hover:underline font-sans font-medium"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.common.clearFilters}</span>
            </button>
          ) : null}
        </div>
      </div>

      {/* Results List */}
      {result.items.length === 0 ? (
        <EmptyArchiveState />
      ) : (
        <ol className="space-y-4">
          {sortedItems.map((item) => (
            <li
              key={`${item.category}-${item.id}`}
              className="glass-panel glass-panel--interactive rounded-sm p-5 space-y-2"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-sm bg-parchment border border-gold/60 text-gold-accessible font-semibold">
                    {item.category}
                  </span>
                  <CatalogIdBadge catalogId={item.catalogId} />
                  <span className="font-mono text-xs text-slate-archival">
                    {item.dateLabel}
                  </span>
                </div>
                <VerificationBadge status={item.verificationStatus} compact />
              </div>

              <h2 className="font-serif text-lg sm:text-xl font-bold text-ink">
                <Link href={item.href} className="hover:text-burgundy">
                  <HighlightedText text={item.title} query={query} />
                </Link>
              </h2>

              <p className="text-xs font-medium text-slate-archival">
                <HighlightedText text={item.subtitle} query={query} />
              </p>

              <p className="text-sm text-ink/85 leading-relaxed">
                <HighlightedText text={item.excerpt} query={query} />
              </p>

              <div className="pt-1">
                <Link
                  href={item.href}
                  className="inline-flex items-center gap-1 text-xs font-medium text-burgundy hover:underline"
                >
                  <span>{t.common.viewRecord}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </li>
          ))}
        </ol>
      )}

      {/* Pagination */}
      {result.totalPages > 1 ? (
        <nav
          aria-label="Search results pagination"
          className="pt-4 flex items-center justify-between border-t border-hairline text-xs font-mono"
        >
          <button
            type="button"
            disabled={result.page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="inline-flex items-center gap-1 px-3 py-2 rounded-sm border border-hairline bg-parchment text-ink disabled:opacity-40"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            <span>{t.common.previous}</span>
          </button>
          <span className="text-slate-archival">
            {t.common.page} {result.page} {t.common.of} {result.totalPages}
          </span>
          <button
            type="button"
            disabled={result.page >= result.totalPages}
            onClick={() => setPage((p) => Math.min(result.totalPages, p + 1))}
            className="inline-flex items-center gap-1 px-3 py-2 rounded-sm glass-pill disabled:opacity-40"
          >
            <span>{t.common.next}</span>
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </nav>
      ) : null}
      </div>
    </div>
  );
}
