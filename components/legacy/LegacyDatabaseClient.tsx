"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ChevronLeft,
  ChevronRight,
  Filter,
  LayoutGrid,
  RotateCcw,
  Search,
  Table2,
} from "lucide-react";
import type {
  EraChapter,
  LegacyProject,
  ProjectLifecycleStage,
  ProjectSector,
  VerificationStatus,
} from "@/types/archive";
import { KANO_44_LGAS, NON_LGA_LOCATION_SCOPES } from "@/data/kano-lgas";
import {
  PROJECT_LIFECYCLE_STAGES,
  PROJECT_SECTORS,
  VERIFICATION_STATUSES,
} from "@/lib/archive/constants";
import { useLanguage } from "@/lib/i18n/context";
import { VerificationBadge } from "@/components/archive/ArchivalBadges";
import { EmptyArchiveState } from "@/components/archive/ArchivalPlacard";
import { FeaturedProjectCard } from "@/components/cinematic/FeaturedProjectCard";
import { motion } from "framer-motion";
import { ARCHIVE_EASE, useAdaptiveMotion } from "@/components/motion/MotionProvider";
import { getCuratedPhotoForProject } from "@/data/media";

type SortMode =
  | "chronological_asc"
  | "chronological_desc"
  | "title_asc"
  | "catalog_asc";

const PAGE_SIZE = 6;

export function LegacyDatabaseClient({
  projects,
  eras,
  preserveTabParam,
}: {
  projects: LegacyProject[];
  eras: EraChapter[];
  preserveTabParam?: string;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { locale, t } = useLanguage();
  const { prefersReduced } = useAdaptiveMotion();

  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const [eraId, setEraId] = useState(searchParams.get("era") ?? "ALL");
  const [sector, setSector] = useState<string>(
    searchParams.get("sector") ?? "ALL"
  );
  const [lga, setLga] = useState(searchParams.get("lga") ?? "ALL");
  const [lifecycleStage, setLifecycleStage] = useState<string>(
    searchParams.get("stage") ?? "ALL"
  );
  const [status, setStatus] = useState<string>(
    searchParams.get("status") ?? "ALL"
  );
  const [financeFilter, setFinanceFilter] = useState<string>(
    searchParams.get("finance") ?? "ALL"
  );
  const [sort, setSort] = useState<SortMode>(
    (searchParams.get("sort") as SortMode) || "chronological_asc"
  );
  const [viewMode, setViewMode] = useState<"cards" | "ledger">(
    searchParams.get("view") === "ledger" ? "ledger" : "cards"
  );
  const [page, setPage] = useState<number>(() => {
    const raw = parseInt(searchParams.get("page") ?? "1", 10);
    return Number.isNaN(raw) || raw < 1 ? 1 : raw;
  });

  // Sync filters and pagination to URL query string for bookmarkable research queries
  useEffect(() => {
    const params = new URLSearchParams();
    if (preserveTabParam) params.set("tab", preserveTabParam);
    if (query.trim()) params.set("q", query.trim());
    if (eraId !== "ALL") params.set("era", eraId);
    if (sector !== "ALL") params.set("sector", sector);
    if (lga !== "ALL") params.set("lga", lga);
    if (lifecycleStage !== "ALL") params.set("stage", lifecycleStage);
    if (status !== "ALL") params.set("status", status);
    if (financeFilter !== "ALL") params.set("finance", financeFilter);
    if (sort !== "chronological_asc") params.set("sort", sort);
    if (viewMode === "ledger") params.set("view", "ledger");
    if (page > 1) params.set("page", String(page));

    const qs = params.toString();
    router.replace(qs ? `/legacy?${qs}` : "/legacy", { scroll: false });
  }, [preserveTabParam, query, eraId, sector, lga, lifecycleStage, status, financeFilter, sort, viewMode, page, router]);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const list = projects.filter((p) => {
      if (eraId !== "ALL" && p.eraId !== eraId) return false;
      if (sector !== "ALL" && p.sector !== (sector as ProjectSector)) return false;
      if (lga !== "ALL" && p.lga !== lga) return false;
      if (
        lifecycleStage !== "ALL" &&
        !p.lifecycleEvents.some(
          (lc) => lc.stage === (lifecycleStage as ProjectLifecycleStage)
        )
      ) {
        return false;
      }
      if (status !== "ALL" && p.verificationStatus !== (status as VerificationStatus))
        return false;
      if (financeFilter === "documented" && p.financialRecords.length === 0)
        return false;
      if (financeFilter === "none" && p.financialRecords.length > 0)
        return false;
      if (needle) {
        const hay = [
          p.title,
          p.titleHa ?? "",
          p.catalogId,
          p.shortSummary,
          p.sector,
          p.lga,
          p.location,
          p.administration,
          p.attribution.responsibleInstitution,
          p.narrative.projectDescription,
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(needle)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sort === "title_asc") return a.title.localeCompare(b.title);
      if (sort === "catalog_asc") return a.catalogId.localeCompare(b.catalogId);
      const yearA = parseInt(a.catalogId.split("-")[2] ?? "9999", 10) || 9999;
      const yearB = parseInt(b.catalogId.split("-")[2] ?? "9999", 10) || 9999;
      return sort === "chronological_desc" ? yearB - yearA : yearA - yearB;
    });
  }, [projects, query, eraId, sector, lga, lifecycleStage, status, financeFilter, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  const resetAll = () => {
    setQuery("");
    setEraId("ALL");
    setSector("ALL");
    setLga("ALL");
    setLifecycleStage("ALL");
    setStatus("ALL");
    setFinanceFilter("ALL");
    setSort("chronological_asc");
    setPage(1);
  };

  const updateFilter = (fn: () => void) => {
    fn();
    setPage(1);
  };

  return (
    <div className="space-y-8">
      {/* Filter & View Bar */}
      <section
        aria-label="Legacy database filters"
        className="glass-panel rounded-sm p-4 sm:p-5 space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-slate-archival">
            <Filter className="w-3.5 h-3.5 text-crimson-deep" aria-hidden="true" />
            <span>
              {filtered.length} matching of {projects.length} published project records
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={resetAll}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-crimson-deep hover:text-crimson-obsidian mr-2"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.common.clearFilters}</span>
            </button>

            <div
              className="relative inline-flex items-center glass-pill rounded-sm p-0.5"
              role="group"
              aria-label="Display layout"
            >
              {(
                [
                  { id: "cards", label: t.legacy.cardsView, Icon: LayoutGrid },
                  { id: "ledger", label: t.legacy.ledgerView, Icon: Table2 },
                ] as const
              ).map(({ id, label, Icon }) => {
                const active = viewMode === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setViewMode(id)}
                    aria-pressed={active}
                    className={`relative z-10 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-[2px] font-medium transition-colors ${
                      active
                        ? "text-gallery-white"
                        : "text-slate-archival hover:text-ink"
                    }`}
                  >
                    {active ? (
                      <motion.span
                        layoutId={prefersReduced ? undefined : "legacy-view-mode"}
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
          </div>
        </div>

        {/* Search + Sort Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-8">
            <label htmlFor="legacy-search" className="block text-[11px] font-mono uppercase text-slate-archival mb-1">
              Search Projects, Institutions, Locations, or Catalog IDs
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-slate-archival absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
              <input
                id="legacy-search"
                type="search"
                value={query}
                onChange={(e) => updateFilter(() => setQuery(e.target.value))}
                placeholder="e.g., Wudil, flyover, scholarship, Kiru, RMK-PRJ-2001-001…"
                className="w-full bg-ivory border border-hairline rounded-sm pl-9 pr-3 py-2 text-sm text-ink"
              />
            </div>
          </div>

          <div className="md:col-span-4">
            <label htmlFor="legacy-sort" className="block text-[11px] font-mono uppercase text-slate-archival mb-1">
              {t.legacy.sortLabel}
            </label>
            <select
              id="legacy-sort"
              value={sort}
              onChange={(e) => setSort(e.target.value as SortMode)}
              className="w-full bg-ivory border border-hairline rounded-sm px-3 py-2 text-sm text-ink"
            >
              <option value="chronological_asc">Chronological (Oldest First)</option>
              <option value="chronological_desc">Chronological (Newest First)</option>
              <option value="title_asc">Title (A–Z)</option>
              <option value="catalog_asc">Catalog ID</option>
            </select>
          </div>
        </div>

        {/* Five Filter Dimensions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <div>
            <label htmlFor="legacy-era" className="block text-[11px] font-mono uppercase text-slate-archival mb-1">
              {t.legacy.filterEra}
            </label>
            <select
              id="legacy-era"
              value={eraId}
              onChange={(e) => updateFilter(() => setEraId(e.target.value))}
              className="w-full bg-ivory border border-hairline rounded-sm px-2.5 py-2 text-xs sm:text-sm text-ink"
            >
              <option value="ALL">{t.common.all}</option>
              {eras.map((era) => (
                <option key={era.id} value={era.id}>
                  Era {era.eraNumber}: {era.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="legacy-sector" className="block text-[11px] font-mono uppercase text-slate-archival mb-1">
              {t.legacy.filterSector}
            </label>
            <select
              id="legacy-sector"
              value={sector}
              onChange={(e) => updateFilter(() => setSector(e.target.value))}
              className="w-full bg-ivory border border-hairline rounded-sm px-2.5 py-2 text-xs sm:text-sm text-ink"
            >
              <option value="ALL">{t.common.all}</option>
              {PROJECT_SECTORS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="legacy-lga" className="block text-[11px] font-mono uppercase text-slate-archival mb-1">
              {t.legacy.filterLga}
            </label>
            <select
              id="legacy-lga"
              value={lga}
              onChange={(e) => updateFilter(() => setLga(e.target.value))}
              className="w-full bg-ivory border border-hairline rounded-sm px-2.5 py-2 text-xs sm:text-sm text-ink"
            >
              <option value="ALL">{t.common.all} (44 LGAs + Scopes)</option>
              <optgroup label="Broader & Unestablished Scopes">
                {NON_LGA_LOCATION_SCOPES.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </optgroup>
              <optgroup label="Kano State 44 Local Government Areas">
                {KANO_44_LGAS.map((item) => (
                  <option key={item} value={item}>
                    {item} LGA
                  </option>
                ))}
              </optgroup>
            </select>
          </div>

          <div>
            <label htmlFor="legacy-lifecycle" className="block text-[11px] font-mono uppercase text-slate-archival mb-1">
              {t.legacy.filterLifecycle}
            </label>
            <select
              id="legacy-lifecycle"
              value={lifecycleStage}
              onChange={(e) =>
                updateFilter(() => setLifecycleStage(e.target.value))
              }
              className="w-full bg-ivory border border-hairline rounded-sm px-2.5 py-2 text-xs sm:text-sm text-ink"
            >
              <option value="ALL">{t.common.all}</option>
              {PROJECT_LIFECYCLE_STAGES.map(({ stage }) => (
                <option key={stage} value={stage}>
                  {stage}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="legacy-status" className="block text-[11px] font-mono uppercase text-slate-archival mb-1">
              {t.legacy.filterStatus}
            </label>
            <select
              id="legacy-status"
              value={status}
              onChange={(e) => updateFilter(() => setStatus(e.target.value))}
              className="w-full bg-ivory border border-hairline rounded-sm px-2.5 py-2 text-xs sm:text-sm text-ink"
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

          <div>
            <label htmlFor="legacy-finance" className="block text-[11px] font-mono uppercase text-slate-archival mb-1">
              Financial Record
            </label>
            <select
              id="legacy-finance"
              value={financeFilter}
              onChange={(e) => updateFilter(() => setFinanceFilter(e.target.value))}
              className="w-full bg-ivory border border-hairline rounded-sm px-2.5 py-2 text-xs sm:text-sm text-ink"
            >
              <option value="ALL">All Projects</option>
              <option value="documented">Financial Figure Documented</option>
              <option value="none">No Financial Line Yet</option>
            </select>
          </div>
        </div>
      </section>

      {/* Results Display */}
      {pageItems.length === 0 ? (
        <EmptyArchiveState
          action={
            <button
              type="button"
              onClick={resetAll}
              className="px-4 py-2 rounded-sm bg-burgundy text-ivory text-xs font-medium hover:bg-burgundy-hover"
            >
              {t.common.clearFilters}
            </button>
          }
        />
      ) : viewMode === "ledger" ? (
        /* Responsive Archival Ledger Table View */
        <div className="overflow-x-auto border border-hairline rounded-sm bg-[#FBF9F5]">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-parchment border-b border-hairline font-mono text-[11px] uppercase tracking-wider text-slate-archival">
                <th className="py-3 px-4">Catalog ID</th>
                <th className="py-3 px-4">Project / Programme</th>
                <th className="py-3 px-4">Administration</th>
                <th className="py-3 px-4">Sector</th>
                <th className="py-3 px-4">LGA / Scope</th>
                <th className="py-3 px-4">Documented Stages</th>
                <th className="py-3 px-4">Verification</th>
                <th className="py-3 px-4 text-right">Dossier</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              {pageItems.map((p) => (
                <tr key={p.id} className="hover:bg-parchment/40">
                  <td className="py-3.5 px-4 font-mono text-xs whitespace-nowrap">
                    {p.catalogId}
                  </td>
                  <td className="py-3.5 px-4 font-medium text-ink min-w-[220px]">
                    <Link
                      href={`/legacy/${p.id}`}
                      className="hover:text-burgundy underline-offset-2 hover:underline"
                    >
                      {locale === "ha" && p.titleHa ? p.titleHa : p.title}
                    </Link>
                  </td>
                  <td className="py-3.5 px-4 text-slate-archival whitespace-nowrap">
                    {p.administration}
                  </td>
                  <td className="py-3.5 px-4 text-slate-archival">{p.sector}</td>
                  <td className="py-3.5 px-4 text-slate-archival whitespace-nowrap">
                    {p.lga}
                  </td>
                  <td className="py-3.5 px-4 font-mono text-[11px] text-ink">
                    {p.lifecycleEvents.map((lc) => lc.stage).join(" → ")}
                  </td>
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <VerificationBadge status={p.verificationStatus} compact />
                  </td>
                  <td className="py-3.5 px-4 text-right whitespace-nowrap">
                    <Link
                      href={`/legacy/${p.id}`}
                      className="text-xs font-medium text-burgundy hover:underline"
                    >
                      Inspect →
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        /* Editorial Image-Led Project Cards View */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pageItems.map((p, idx) => (
            <FeaturedProjectCard
              key={p.id}
              project={p}
              photo={getCuratedPhotoForProject(p.id)}
              index={idx}
            />
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 ? (
        <nav
          aria-label="Legacy database pagination"
          className="pt-4 flex items-center justify-between border-t border-hairline text-xs font-mono"
        >
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="inline-flex items-center gap-1 px-3 py-2 rounded-sm border border-hairline bg-parchment text-ink disabled:opacity-40 hover:border-burgundy"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            <span>{t.common.previous}</span>
          </button>
          <span className="text-slate-archival">
            {t.common.page} {safePage} {t.common.of} {totalPages}
          </span>
          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="inline-flex items-center gap-1 px-3 py-2 rounded-sm border border-hairline bg-parchment text-ink disabled:opacity-40 hover:border-burgundy"
          >
            <span>{t.common.next}</span>
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </nav>
      ) : null}
    </div>
  );
}
