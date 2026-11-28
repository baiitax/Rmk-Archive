"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowUpRight,
  BookOpen,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  ExternalLink,
  Filter,
  FolderTree,
  GitBranch,
  Info,
  LayoutGrid,
  MapPin,
  RotateCcw,
  Search,
  Table2,
  X,
} from "lucide-react";
import type {
  LgaRegisterEntry,
  MasterProjectRegisterDataset,
  MasterRegisterRecord,
  RegisterAdministrationCode,
  RegisterCategory,
} from "@/types/master-register";
import { KANO_44_LGAS } from "@/data/kano-lgas";
import {
  REGISTER_THEMATIC_CATEGORIES,
  getLinkedDossierId,
} from "@/data/legacy/master-register";

type ViewMode = "grouped" | "ledger" | "cards";
type AmountFilter = "ALL" | "CURRENCY" | "ESTABLISHED" | "NOT_ESTABLISHED";

interface RegisterMasterTabProps {
  dataset: MasterProjectRegisterDataset;
  initialLgaFilter?: string;
  initialAdminFilter?: "ALL" | RegisterAdministrationCode;
  initialQuery?: string;
  onSelectLgaInSpatialTab?: (lgaName: string) => void;
}

const LEDGER_PAGE_SIZE = 25;
const CARDS_PAGE_SIZE = 18;

function escapeCsvCell(value: string): string {
  const s = value.replace(/"/g, '""');
  return /[",\n\r]/.test(s) ? `"${s}"` : s;
}

export function RegisterMasterTab({
  dataset,
  initialLgaFilter = "ALL",
  initialAdminFilter = "ALL",
  initialQuery = "",
  onSelectLgaInSpatialTab,
}: RegisterMasterTabProps) {
  const [query, setQuery] = useState(initialQuery);
  const [adminFilter, setAdminFilter] = useState<
    "ALL" | RegisterAdministrationCode
  >(initialAdminFilter);
  const [categoryNumber, setCategoryNumber] = useState<string>("ALL");
  const [lgaFilter, setLgaFilter] = useState<string>(initialLgaFilter);
  const [amountFilter, setAmountFilter] = useState<AmountFilter>("ALL");
  const [deduplicate, setDeduplicate] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<ViewMode>("grouped");
  const [page, setPage] = useState<number>(1);
  const [expandedNotes, setExpandedNotes] = useState<Record<string, boolean>>(
    {}
  );
  const [inspectedRecord, setInspectedRecord] =
    useState<MasterRegisterRecord | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    setLgaFilter(initialLgaFilter);
    setPage(1);
  }, [initialLgaFilter]);

  useEffect(() => {
    if (!inspectedRecord) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setInspectedRecord(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [inspectedRecord]);

  const categoryByCode = useMemo(() => {
    const map = new Map<string, RegisterCategory>();
    for (const cat of dataset.categories) {
      map.set(cat.categoryCode, cat);
    }
    return map;
  }, [dataset.categories]);

  const lgaByName = useMemo(() => {
    const map = new Map<string, LgaRegisterEntry>();
    for (const entry of dataset.lgaRegister.lgas) {
      map.set(entry.lgaName.toLowerCase(), entry);
    }
    return map;
  }, [dataset.lgaRegister.lgas]);

  const filteredRecords = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return dataset.masterRegister.filter((row) => {
      if (adminFilter !== "ALL" && row.administrationCode !== adminFilter) {
        return false;
      }
      if (
        categoryNumber !== "ALL" &&
        row.categoryNumber !== Number(categoryNumber)
      ) {
        return false;
      }
      if (lgaFilter === "STATEWIDE") {
        if (!row.isStatewide) return false;
      } else if (lgaFilter !== "ALL") {
        const matchDirect = row.lgas.some(
          (l) => l.toLowerCase() === lgaFilter.toLowerCase()
        );
        if (!matchDirect) return false;
      }
      if (amountFilter === "CURRENCY" && !row.hasCurrencyFigure) return false;
      if (amountFilter === "ESTABLISHED" && !row.hasEstablishedAmount) {
        return false;
      }
      if (amountFilter === "NOT_ESTABLISHED" && row.hasEstablishedAmount) {
        return false;
      }
      if (deduplicate && row.isCrossReference) return false;

      if (needle) {
        const parentCat = categoryByCode.get(row.categoryCode);
        const hay = [
          row.catalogId,
          row.projectName,
          row.categoryCode,
          row.categoryName,
          row.administrationLabel,
          row.location,
          row.lgas.join(" "),
          row.date,
          row.amountIfAvailable,
          parentCat?.researchNote ?? "",
          parentCat?.archivalGaps ?? "",
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(needle)) return false;
      }
      return true;
    });
  }, [
    dataset.masterRegister,
    adminFilter,
    categoryNumber,
    lgaFilter,
    amountFilter,
    deduplicate,
    query,
    categoryByCode,
  ]);

  const groupedByCategory = useMemo(() => {
    const groups: Array<{
      category: RegisterCategory;
      rows: MasterRegisterRecord[];
    }> = [];
    const byCode = new Map<string, MasterRegisterRecord[]>();
    for (const row of filteredRecords) {
      const list = byCode.get(row.categoryCode);
      if (list) list.push(row);
      else byCode.set(row.categoryCode, [row]);
    }
    for (const cat of dataset.categories) {
      const rows = byCode.get(cat.categoryCode);
      if (rows && rows.length > 0) {
        groups.push({ category: cat, rows });
      }
    }
    return groups;
  }, [filteredRecords, dataset.categories]);

  const activeCategoryBriefs = useMemo(() => {
    if (categoryNumber === "ALL") return [];
    return dataset.categories.filter(
      (cat) =>
        cat.categoryNumber === Number(categoryNumber) &&
        (adminFilter === "ALL" || cat.administrationCode === adminFilter)
    );
  }, [dataset.categories, categoryNumber, adminFilter]);

  const pageSize = viewMode === "ledger" ? LEDGER_PAGE_SIZE : CARDS_PAGE_SIZE;
  const totalPages = Math.max(1, Math.ceil(filteredRecords.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const paginatedRows = filteredRecords.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize
  );

  const uniqueInView = useMemo(
    () => filteredRecords.filter((r) => !r.isCrossReference).length,
    [filteredRecords]
  );
  const currencyInView = useMemo(
    () => filteredRecords.filter((r) => r.hasCurrencyFigure).length,
    [filteredRecords]
  );

  const resetFilters = () => {
    setQuery("");
    setAdminFilter("ALL");
    setCategoryNumber("ALL");
    setLgaFilter("ALL");
    setAmountFilter("ALL");
    setDeduplicate(false);
    setPage(1);
  };

  const toggleNote = (code: string) => {
    setExpandedNotes((prev) => ({ ...prev, [code]: !prev[code] }));
  };

  const handleExportCsv = () => {
    const headers = [
      "Catalog ID",
      "Administration",
      "Category Code",
      "Category Name",
      "Project / Programme / Activity",
      "Location",
      "Tagged LGAs",
      "Statewide",
      "Date",
      "Amount / Financial Record",
      "Has Currency Figure",
      "Cross-Reference",
      "Source Page",
    ];
    const lines = [headers.map(escapeCsvCell).join(",")];
    for (const row of filteredRecords) {
      lines.push(
        [
          row.catalogId,
          row.administrationLabel,
          row.categoryCode,
          row.categoryName,
          row.projectName,
          row.location,
          row.lgas.join("; "),
          row.isStatewide ? "Yes" : "No",
          row.date,
          row.amountIfAvailable,
          row.hasCurrencyFigure ? "Yes" : "No",
          row.isCrossReference
            ? `Yes (${row.crossReferenceCategory ?? ""})`
            : "No",
          String(row.sourcePage),
        ]
          .map(escapeCsvCell)
          .join(",")
      );
    }
    const blob = new Blob([lines.join("\n")], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `kwankwaso-master-project-register-${filteredRecords.length}-rows.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const copyCitation = async (row: MasterRegisterRecord) => {
    const citation = `${row.catalogId} — ${row.projectName} (${row.administrationLabel}; ${row.categoryCode}: ${row.categoryName}; Location: ${row.location}; Date: ${row.date}; Financial Record: ${row.amountIfAvailable}). Source: ${dataset.metadata.title}, p. ${row.sourcePage} (Assessment date: ${dataset.metadata.assessmentDate}).`;
    try {
      await navigator.clipboard.writeText(citation);
      setCopiedId(row.catalogId);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Clipboard unavailable in restricted context
    }
  };

  return (
    <div className="space-y-6">
      {/* Control Panel */}
      <section
        aria-label="Master Project Register Filters"
        className="glass-panel rounded-sm p-4 sm:p-6 space-y-5 border border-ink/10"
      >
        {/* Top bar: Administration switch + Export + View Mode */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            className="inline-flex flex-wrap items-center gap-1.5"
            role="group"
            aria-label="Filter by Administration"
          >
            {(
              [
                {
                  id: "ALL",
                  label: "All Administrations",
                  count: dataset.metadata.summaryCounts.totalMasterRegisterRows,
                },
                {
                  id: "ADMIN_A",
                  label: "Admin A (1999–2003)",
                  count: dataset.masterRegister.filter(
                    (r) => r.administrationCode === "ADMIN_A"
                  ).length,
                },
                {
                  id: "ADMIN_B",
                  label: "Admin B (2011–2015)",
                  count: 140,
                },
              ] as const
            ).map((opt) => {
              const active = adminFilter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setAdminFilter(opt.id);
                    setPage(1);
                  }}
                  className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-sm text-xs font-medium transition-colors border ${
                    active
                      ? "bg-crimson-deep text-gallery-white border-crimson-deep"
                      : "bg-gallery-white/70 text-ink border-ink/15 hover:border-crimson-deep/40"
                  }`}
                >
                  <span>{opt.label}</span>
                  <span
                    className={`font-mono text-[10px] px-1.5 py-0.5 rounded-[2px] ${
                      active
                        ? "bg-gallery-white/15 text-gallery-white"
                        : "bg-ink/5 text-slate-archival"
                    }`}
                  >
                    {opt.count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-xs font-medium border border-ink/15 bg-gallery-white/80 text-ink hover:border-crimson-deep/50 hover:text-crimson-deep transition-colors"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Export CSV ({filteredRecords.length})</span>
            </button>

            <div
              className="inline-flex items-center glass-pill rounded-sm p-0.5"
              role="group"
              aria-label="Register view layout"
            >
              {(
                [
                  { id: "grouped", label: "By Category", Icon: FolderTree },
                  { id: "ledger", label: "Ledger", Icon: Table2 },
                  { id: "cards", label: "Cards", Icon: LayoutGrid },
                ] as const
              ).map(({ id, label, Icon }) => {
                const active = viewMode === id;
                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setViewMode(id);
                      setPage(1);
                    }}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs rounded-[2px] font-medium transition-colors ${
                      active
                        ? "bg-crimson-deep text-gallery-white"
                        : "text-slate-archival hover:text-ink"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Search + Dropdown Filters */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-5">
            <label
              htmlFor="register-search"
              className="block text-[11px] font-mono uppercase tracking-wider text-slate-archival mb-1"
            >
              Search {dataset.masterRegister.length} Register Rows, Catalog IDs, Sectors, LGAs &amp; Notes
            </label>
            <div className="relative">
              <Search
                className="w-4 h-4 text-slate-archival absolute left-3 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                id="register-search"
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setPage(1);
                }}
                placeholder="e.g. Wudil, Flyover, Kwankwasiyya, Tiga, ₦12bn, RMK-B-CAT-08..."
                className="w-full pl-9 pr-3 py-2 text-sm rounded-sm border border-ink/15 bg-gallery-white text-ink placeholder:text-slate-archival/70 focus:outline-none focus:border-crimson-deep"
              />
            </div>
          </div>

          <div className="md:col-span-3">
            <label
              htmlFor="register-category"
              className="block text-[11px] font-mono uppercase tracking-wider text-slate-archival mb-1"
            >
              Thematic Category (23)
            </label>
            <select
              id="register-category"
              value={categoryNumber}
              onChange={(e) => {
                setCategoryNumber(e.target.value);
                setPage(1);
              }}
              className="w-full px-3 py-2 text-sm rounded-sm border border-ink/15 bg-gallery-white text-ink focus:outline-none focus:border-crimson-deep"
            >
              <option value="ALL">All 23 Categories (46 Tables)</option>
              {REGISTER_THEMATIC_CATEGORIES.map((c) => (
                <option key={c.categoryNumber} value={String(c.categoryNumber)}>
                  {String(c.categoryNumber).padStart(2, "0")}. {c.categoryName}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <label
              htmlFor="register-lga"
              className="block text-[11px] font-mono uppercase tracking-wider text-slate-archival mb-1"
            >
              Kano LGA / Scope
            </label>
            <select
              id="register-lga"
              value={lgaFilter}
              onChange={(e) => {
                setLgaFilter(e.target.value);
                setPage(1);
              }}
              className="w-full px-3 py-2 text-sm rounded-sm border border-ink/15 bg-gallery-white text-ink focus:outline-none focus:border-crimson-deep"
            >
              <option value="ALL">All Locations</option>
              <option value="STATEWIDE">Statewide (All 44 LGAs)</option>
              {KANO_44_LGAS.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <label
              htmlFor="register-amount"
              className="block text-[11px] font-mono uppercase tracking-wider text-slate-archival mb-1"
            >
              Financial Record
            </label>
            <select
              id="register-amount"
              value={amountFilter}
              onChange={(e) => {
                setAmountFilter(e.target.value as AmountFilter);
                setPage(1);
              }}
              className="w-full px-3 py-2 text-sm rounded-sm border border-ink/15 bg-gallery-white text-ink focus:outline-none focus:border-crimson-deep"
            >
              <option value="ALL">All Financial States</option>
              <option value="CURRENCY">With Currency Figures (43)</option>
              <option value="ESTABLISHED">Established / Contextual</option>
              <option value="NOT_ESTABLISHED">Not Established</option>
            </select>
          </div>
        </div>

        {/* Status & Deduplication Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-ink/10">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-mono text-slate-archival">
            <span className="inline-flex items-center gap-1.5 text-ink font-medium">
              <Filter className="w-3.5 h-3.5 text-crimson-deep" aria-hidden="true" />
              Showing {filteredRecords.length} of{" "}
              {dataset.metadata.summaryCounts.totalMasterRegisterRows} rows
            </span>
            <span>· {uniqueInView} unique records</span>
            <span>· {currencyInView} with currency figures</span>
            <span>· {groupedByCategory.length} category tables</span>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <label className="inline-flex items-center gap-2 text-xs text-ink cursor-pointer select-none">
              <input
                type="checkbox"
                checked={deduplicate}
                onChange={(e) => {
                  setDeduplicate(e.target.checked);
                  setPage(1);
                }}
                className="rounded-sm border-ink/30 text-crimson-deep focus:ring-crimson-deep"
              />
              <span>
                Deduplicate (exclude 12 Admin B cross-category references →{" "}
                {dataset.masterRegister.filter((r) => !r.isCrossReference).length}
                unique)
              </span>
            </label>

            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-crimson-deep hover:text-crimson-obsidian"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>
        </div>
      </section>

      {/* Selected Category Research Briefs */}
      {activeCategoryBriefs.length > 0 && (
        <section
          aria-label="Category Research Notes and Archival Gaps"
          className="grid grid-cols-1 lg:grid-cols-2 gap-4"
        >
          {activeCategoryBriefs.map((cat) => (
            <div
              key={cat.categoryCode}
              className="rounded-sm border border-brand-primary/35 surface-cinema text-white p-5 space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] uppercase tracking-wider text-brand-light">
                  {cat.categoryCode} · {cat.administrationLabel}
                </span>
                <span className="font-mono text-[11px] text-white/70">
                  {cat.recordCount} rows · p. {cat.pageStart}
                </span>
              </div>
              <h3 className="font-display text-lg font-semibold text-gallery-white">
                {cat.categoryName}
              </h3>
              <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
                <strong className="text-brand-light font-medium">
                  Research Note:{" "}
                </strong>
                {cat.researchNote}
              </p>
              <p className="text-xs text-white/75 leading-relaxed border-t border-white/12 pt-2.5">
                <strong className="text-amber-300 font-medium">
                  Archival Gaps:{" "}
                </strong>
                {cat.archivalGaps}
              </p>
            </div>
          ))}
        </section>
      )}

      {/* Empty State */}
      {filteredRecords.length === 0 ? (
        <div className="glass-panel rounded-sm p-10 text-center space-y-3">
          <p className="font-display text-xl font-semibold text-ink">
            No register entries match the current filter combination
          </p>
          <p className="text-sm text-slate-archival max-w-xl mx-auto">
            Note that statewide 44-LGA programmes (such as the 5-km dualised
            township roads, school feeding, and CRC works) are indexed under{" "}
            <strong>Statewide (All 44 LGAs)</strong> and also documented
            individually per LGA in the <strong>44-LGA Spatial Register</strong>{" "}
            tab.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={resetFilters}
              className="px-4 py-2 rounded-sm bg-crimson-deep text-gallery-white text-xs font-medium hover:bg-crimson-obsidian"
            >
              Reset All Register Filters
            </button>
            {lgaFilter !== "ALL" &&
              lgaFilter !== "STATEWIDE" &&
              onSelectLgaInSpatialTab && (
                <button
                  type="button"
                  onClick={() => onSelectLgaInSpatialTab(lgaFilter)}
                  className="px-4 py-2 rounded-sm border border-crimson-deep text-crimson-deep text-xs font-medium hover:bg-crimson-deep/5"
                >
                  View {lgaFilter} in 44-LGA Spatial Register
                </button>
              )}
          </div>
        </div>
      ) : null}

      {/* VIEW 1: GROUPED BY CATEGORY */}
      {filteredRecords.length > 0 && viewMode === "grouped" && (
        <div className="space-y-6">
          {groupedByCategory.map(({ category, rows }) => {
            const isAdminA = category.administrationCode === "ADMIN_A";
            const noteOpen = Boolean(expandedNotes[category.categoryCode]);
            return (
              <section
                key={category.categoryCode}
                aria-labelledby={`cat-heading-${category.categoryCode}`}
                className="rounded-sm border border-ink/12 bg-gallery-white/85 overflow-hidden shadow-sm"
              >
                {/* Category Header */}
                <div
                  className={`px-4 sm:px-5 py-4 border-b border-ink/10 ${
                    isAdminA
                      ? "bg-[#241317] text-white"
                      : "surface-burgundy-cinema text-white"
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`font-mono text-[11px] font-semibold px-2 py-0.5 rounded-[2px] ${
                            isAdminA
                              ? "bg-brand-primary/85 text-white border border-white/20"
                              : "bg-crimson-deep/80 text-gallery-white border border-white/20"
                          }`}
                        >
                          {category.categoryCode}
                        </span>
                        <span className="font-mono text-[11px] uppercase tracking-wider text-white/75">
                          {category.administrationLabel}
                        </span>
                        <span className="font-mono text-[11px] text-white/55">
                          · p. {category.pageStart}
                        </span>
                      </div>
                      <h3
                        id={`cat-heading-${category.categoryCode}`}
                        className="font-display text-lg sm:text-xl font-semibold text-gallery-white"
                      >
                        {String(category.categoryNumber).padStart(2, "0")}.{" "}
                        {category.categoryName}
                      </h3>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs px-2.5 py-1 rounded-sm bg-white/10 text-gallery-white">
                        {rows.length}
                        {rows.length !== category.recordCount
                          ? ` / ${category.recordCount}`
                          : ""}{" "}
                        {rows.length === 1 ? "entry" : "entries"}
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleNote(category.categoryCode)}
                        aria-expanded={noteOpen}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm text-xs font-medium bg-white/10 hover:bg-white/20 text-brand-light transition-colors"
                      >
                        <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Research Note &amp; Gaps</span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform ${
                            noteOpen ? "rotate-180" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>

                  {noteOpen && (
                    <div className="mt-3 pt-3 border-t border-white/15 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
                      <div className="space-y-1">
                        <p className="font-mono uppercase tracking-wider text-[10px] text-brand-light">
                          Archival Research Note
                        </p>
                        <p className="text-white/90">
                          {category.researchNote}
                        </p>
                      </div>
                      <div className="space-y-1">
                        <p className="font-mono uppercase tracking-wider text-[10px] text-amber-300">
                          Documented Archival Gaps
                        </p>
                        <p className="text-white/80">
                          {category.archivalGaps}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Category Table */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="border-b border-ink/10 bg-parchment/60 text-[11px] font-mono uppercase tracking-wider text-slate-archival">
                        <th className="py-2.5 px-4 w-40">Catalog ID</th>
                        <th className="py-2.5 px-4">
                          Project / Programme / Public Activity
                        </th>
                        <th className="py-2.5 px-4 w-56">Location &amp; LGAs</th>
                        <th className="py-2.5 px-4 w-36">Date</th>
                        <th className="py-2.5 px-4 w-64">
                          Amount / Financial Record
                        </th>
                        <th className="py-2.5 px-4 w-28 text-right">Inspect</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-ink/8">
                      {rows.map((row) => {
                        const linkedDossier = getLinkedDossierId(row.catalogId);
                        return (
                          <tr
                            key={row.catalogId}
                            className="hover:bg-parchment/45 transition-colors align-top"
                          >
                            <td className="py-3 px-4 font-mono text-xs whitespace-nowrap">
                              <div className="flex flex-col gap-1">
                                <span className="font-semibold text-crimson-deep">
                                  {row.catalogId}
                                </span>
                                <span className="text-[10px] text-slate-archival">
                                  p. {row.sourcePage}
                                </span>
                                {row.isCrossReference && (
                                  <span className="inline-flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded-[2px] bg-amber-100 text-amber-900 border border-amber-300/70 w-fit">
                                    <GitBranch
                                      className="w-2.5 h-2.5"
                                      aria-hidden="true"
                                    />
                                    X-Ref {row.crossReferenceCategory}
                                  </span>
                                )}
                              </div>
                            </td>
                            <td className="py-3 px-4">
                              <p className="font-medium text-ink leading-snug">
                                {row.projectName}
                              </p>
                              {linkedDossier && (
                                <Link
                                  href={`/legacy/${linkedDossier}`}
                                  className="inline-flex items-center gap-1 mt-1.5 text-[11px] font-mono text-crimson-deep hover:underline"
                                >
                                  <span>Open Curated Deep-Dive Dossier</span>
                                  <ArrowUpRight
                                    className="w-3 h-3"
                                    aria-hidden="true"
                                  />
                                </Link>
                              )}
                            </td>
                            <td className="py-3 px-4 text-xs text-slate-archival leading-relaxed">
                              <p className="text-ink/90">{row.location}</p>
                              <div className="flex flex-wrap gap-1 mt-1.5">
                                {row.isStatewide && (
                                  <span className="font-mono text-[10px] px-1.5 py-0.5 rounded-[2px] bg-ink/8 text-ink">
                                    Statewide · 44 LGAs
                                  </span>
                                )}
                                {row.lgas.map((lgaName) => (
                                  <button
                                    key={lgaName}
                                    type="button"
                                    onClick={() => {
                                      setLgaFilter(lgaName);
                                      setPage(1);
                                    }}
                                    className="font-mono text-[10px] px-1.5 py-0.5 rounded-[2px] bg-crimson-deep/8 text-crimson-deep hover:bg-crimson-deep hover:text-gallery-white transition-colors"
                                  >
                                    {lgaName}
                                  </button>
                                ))}
                              </div>
                            </td>
                            <td className="py-3 px-4 font-mono text-xs text-ink/90">
                              {row.date}
                            </td>
                            <td className="py-3 px-4 text-xs leading-relaxed">
                              <span
                                className={
                                  row.hasCurrencyFigure
                                    ? "font-semibold text-crimson-obsidian bg-brand-light px-1.5 py-0.5 rounded-[2px] inline-block"
                                    : row.hasEstablishedAmount
                                    ? "text-ink/85"
                                    : "text-slate-archival italic"
                                }
                              >
                                {row.amountIfAvailable}
                              </span>
                            </td>
                            <td className="py-3 px-4 text-right whitespace-nowrap">
                              <button
                                type="button"
                                onClick={() => setInspectedRecord(row)}
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-sm border border-ink/15 text-xs font-medium text-ink hover:border-crimson-deep hover:text-crimson-deep transition-colors"
                              >
                                <Info className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Details</span>
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </section>
            );
          })}
        </div>
      )}

      {/* VIEW 2: FLAT PAGINATED LEDGER */}
      {filteredRecords.length > 0 && viewMode === "ledger" && (
        <div className="space-y-4">
          <div className="rounded-sm border border-ink/12 bg-gallery-white overflow-x-auto shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-charcoal text-white text-[11px] font-mono uppercase tracking-wider">
                  <th className="py-3 px-4">Catalog ID</th>
                  <th className="py-3 px-4">Admin &amp; Category</th>
                  <th className="py-3 px-4">Project / Programme</th>
                  <th className="py-3 px-4">Location</th>
                  <th className="py-3 px-4">Date</th>
                  <th className="py-3 px-4">Amount / Financial Record</th>
                  <th className="py-3 px-4 text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/10">
                {paginatedRows.map((row) => {
                  const linkedDossier = getLinkedDossierId(row.catalogId);
                  return (
                    <tr
                      key={row.catalogId}
                      className="hover:bg-parchment/50 transition-colors align-top"
                    >
                      <td className="py-3 px-4 font-mono text-xs whitespace-nowrap">
                        <span className="font-semibold text-crimson-deep block">
                          {row.catalogId}
                        </span>
                        <span className="text-[10px] text-slate-archival">
                          p. {row.sourcePage}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-xs">
                        <span
                          className={`inline-block font-mono text-[10px] px-1.5 py-0.5 rounded-[2px] mb-1 ${
                            row.administrationCode === "ADMIN_A"
                              ? "bg-amber-900/15 text-amber-950"
                              : "bg-crimson-deep/12 text-crimson-deep"
                          }`}
                        >
                          {row.administrationCode === "ADMIN_A"
                            ? "Admin A (1999–2003)"
                            : "Admin B (2011–2015)"}
                        </span>
                        <p className="text-slate-archival leading-snug">
                          {row.categoryCode}: {row.categoryName}
                        </p>
                      </td>
                      <td className="py-3 px-4">
                        <p className="font-medium text-ink leading-snug">
                          {row.projectName}
                        </p>
                        <div className="flex flex-wrap items-center gap-2 mt-1">
                          {row.isCrossReference && (
                            <span className="font-mono text-[10px] px-1.5 py-0.5 rounded-[2px] bg-amber-100 text-amber-900">
                              Cross-Ref → {row.crossReferenceCategory}
                            </span>
                          )}
                          {linkedDossier && (
                            <Link
                              href={`/legacy/${linkedDossier}`}
                              className="inline-flex items-center gap-1 text-[11px] font-mono text-crimson-deep hover:underline"
                            >
                              <span>Full Dossier</span>
                              <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                            </Link>
                          )}
                        </div>
                      </td>
                      <td className="py-3 px-4 text-xs text-ink/85">
                        {row.location}
                      </td>
                      <td className="py-3 px-4 font-mono text-xs text-ink/90 whitespace-nowrap">
                        {row.date}
                      </td>
                      <td className="py-3 px-4 text-xs">
                        <span
                          className={
                            row.hasCurrencyFigure
                              ? "font-semibold text-crimson-obsidian bg-brand-light px-1.5 py-0.5 rounded-[2px] inline-block"
                              : row.hasEstablishedAmount
                              ? "text-ink/85"
                              : "text-slate-archival italic"
                          }
                        >
                          {row.amountIfAvailable}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => setInspectedRecord(row)}
                          className="px-2.5 py-1 rounded-sm border border-ink/15 text-xs font-medium text-ink hover:border-crimson-deep hover:text-crimson-deep"
                        >
                          Inspect
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <PaginationBar
            safePage={safePage}
            totalPages={totalPages}
            totalItems={filteredRecords.length}
            pageSize={pageSize}
            onPageChange={setPage}
          />
        </div>
      )}

      {/* VIEW 3: EDITORIAL CARDS */}
      {filteredRecords.length > 0 && viewMode === "cards" && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {paginatedRows.map((row) => {
              const linkedDossier = getLinkedDossierId(row.catalogId);
              const isAdminA = row.administrationCode === "ADMIN_A";
              return (
                <article
                  key={row.catalogId}
                  className="glass-panel rounded-sm p-5 flex flex-col justify-between gap-4 border border-ink/12 hover:border-crimson-deep/40 transition-colors"
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-crimson-deep">
                        {row.catalogId}
                      </span>
                      <span
                        className={`font-mono text-[10px] px-2 py-0.5 rounded-[2px] ${
                          isAdminA
                            ? "bg-amber-900/15 text-amber-950"
                            : "bg-crimson-deep/12 text-crimson-deep"
                        }`}
                      >
                        {isAdminA ? "1999–2003" : "2011–2015"}
                      </span>
                    </div>

                    <p className="font-mono text-[11px] uppercase tracking-wider text-slate-archival">
                      {row.categoryCode} · {row.categoryName}
                    </p>

                    <h3 className="font-display text-base font-semibold text-ink leading-snug">
                      {row.projectName}
                    </h3>

                    <div className="space-y-1.5 text-xs text-slate-archival">
                      <p className="flex items-start gap-1.5">
                        <MapPin
                          className="w-3.5 h-3.5 text-crimson-deep shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{row.location}</span>
                      </p>
                      <p className="font-mono text-[11px] text-ink/80">
                        Date: {row.date} · Source p. {row.sourcePage}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-ink/8">
                      <p className="font-mono text-[10px] uppercase text-slate-archival mb-0.5">
                        Financial Record
                      </p>
                      <p
                        className={`text-xs leading-snug ${
                          row.hasCurrencyFigure
                            ? "font-semibold text-crimson-obsidian"
                            : row.hasEstablishedAmount
                            ? "text-ink/85"
                            : "text-slate-archival italic"
                        }`}
                      >
                        {row.amountIfAvailable}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-ink/8">
                    <button
                      type="button"
                      onClick={() => setInspectedRecord(row)}
                      className="text-xs font-medium text-crimson-deep hover:underline"
                    >
                      Inspect Archival Record →
                    </button>
                    {linkedDossier && (
                      <Link
                        href={`/legacy/${linkedDossier}`}
                        className="inline-flex items-center gap-1 text-[11px] font-mono px-2 py-1 rounded-[2px] bg-crimson-deep text-gallery-white hover:bg-crimson-obsidian"
                      >
                        <span>Dossier</span>
                        <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          <PaginationBar
            safePage={safePage}
            totalPages={totalPages}
            totalItems={filteredRecords.length}
            pageSize={pageSize}
            onPageChange={setPage}
          />
        </div>
      )}

      {/* Record Citation & Context Inspector Modal */}
      {inspectedRecord && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="inspector-modal-title"
          onClick={() => setInspectedRecord(null)}
        >
          <div
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-sm surface-cinema text-white border border-brand-primary/45 shadow-2xl p-6 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/15 pb-4">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-semibold px-2 py-0.5 rounded-[2px] bg-crimson-deep text-gallery-white">
                    {inspectedRecord.catalogId}
                  </span>
                  <span className="font-mono text-xs text-brand-light">
                    {inspectedRecord.administrationLabel}
                  </span>
                  <span className="font-mono text-xs text-white/60">
                    · Register p. {inspectedRecord.sourcePage}
                  </span>
                </div>
                <h3
                  id="inspector-modal-title"
                  className="font-display text-xl sm:text-2xl font-semibold text-gallery-white leading-snug"
                >
                  {inspectedRecord.projectName}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setInspectedRecord(null)}
                aria-label="Close record details"
                className="p-1.5 rounded-sm text-white/70 hover:text-gallery-white hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div className="bg-white/8 rounded-sm p-3.5">
                <dt className="font-mono text-[10px] uppercase tracking-wider text-brand-light">
                  Category
                </dt>
                <dd className="mt-1 text-gallery-white">
                  {inspectedRecord.categoryCode} — {inspectedRecord.categoryName}
                </dd>
              </div>
              <div className="bg-white/8 rounded-sm p-3.5">
                <dt className="font-mono text-[10px] uppercase tracking-wider text-brand-light">
                  Documented Date / Window
                </dt>
                <dd className="mt-1 font-mono text-gallery-white">
                  {inspectedRecord.date}
                </dd>
              </div>
              <div className="bg-white/8 rounded-sm p-3.5">
                <dt className="font-mono text-[10px] uppercase tracking-wider text-brand-light">
                  Location &amp; Geographic Scope
                </dt>
                <dd className="mt-1 text-gallery-white">
                  {inspectedRecord.location}
                  {inspectedRecord.isStatewide && (
                    <span className="block font-mono text-[11px] text-brand-light mt-1">
                      Statewide 44-LGA Scope
                    </span>
                  )}
                </dd>
              </div>
              <div className="bg-white/8 rounded-sm p-3.5">
                <dt className="font-mono text-[10px] uppercase tracking-wider text-brand-light">
                  Financial / Attribution Record
                </dt>
                <dd className="mt-1 text-gallery-white">
                  {inspectedRecord.amountIfAvailable}
                </dd>
              </div>
            </dl>

            {inspectedRecord.isCrossReference && (
              <div className="rounded-sm bg-amber-500/15 border border-amber-400/35 p-3.5 text-xs text-amber-200 flex items-start gap-2.5">
                <AlertTriangle
                  className="w-4 h-4 shrink-0 mt-0.5 text-amber-300"
                  aria-hidden="true"
                />
                <p>
                  <strong>Cross-Category Reference Safeguard:</strong> This row
                  cross-references{" "}
                  <span className="font-mono">
                    {inspectedRecord.crossReferenceCategory}
                  </span>{" "}
                  and is excluded from the deduplicated Kano register count so
                  projects and budgets are never double-counted.
                </p>
              </div>
            )}

            {/* Category Research Note & Archival Gaps */}
            {(() => {
              const cat = categoryByCode.get(inspectedRecord.categoryCode);
              if (!cat) return null;
              return (
                <div className="rounded-sm border border-white/15 bg-white/8 p-4 space-y-2.5 text-xs leading-relaxed">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-brand-light">
                    Category Research Context ({cat.categoryCode})
                  </p>
                  <p className="text-white/90">{cat.researchNote}</p>
                  <p className="text-amber-200/90 border-t border-white/12 pt-2">
                    <strong>Archival Gaps:</strong> {cat.archivalGaps}
                  </p>
                </div>
              );
            })()}

            {/* Linked LGA profiles */}
            {inspectedRecord.lgas.length > 0 && (
              <div className="space-y-2">
                <p className="font-mono text-[10px] uppercase tracking-wider text-brand-light">
                  Tagged Kano LGA Profiles
                </p>
                <div className="space-y-2">
                  {inspectedRecord.lgas.map((name) => {
                    const entry = lgaByName.get(name.toLowerCase());
                    if (!entry) return null;
                    return (
                      <div
                        key={name}
                        className="rounded-sm bg-white/8 border border-white/12 p-3 text-xs space-y-1"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-semibold text-gallery-white">
                            {entry.lgaCode} · {entry.lgaName} (
                            {entry.senatorialZone})
                          </span>
                          <span className="font-mono text-[10px] text-brand-light">
                            {entry.spatialTier}
                          </span>
                        </div>
                        <p className="text-white/75">
                          <strong className="text-white/90">
                            Admin B:
                          </strong>{" "}
                          {entry.adminBInterventionsAndStatus}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/15">
              <button
                type="button"
                onClick={() => copyCitation(inspectedRecord)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-sm border border-white/30 text-brand-light text-xs font-medium hover:bg-brand-accent/10"
              >
                {copiedId === inspectedRecord.catalogId ? (
                  <>
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Archival Citation Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy Citation</span>
                  </>
                )}
              </button>

              <div className="flex flex-wrap items-center gap-2">
                <Link
                  href={`/eras/${inspectedRecord.eraSlug}`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-sm border border-white/20 text-xs text-gallery-white hover:bg-white/10"
                >
                  <span>Era Chapter</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
                {getLinkedDossierId(inspectedRecord.catalogId) && (
                  <Link
                    href={`/legacy/${getLinkedDossierId(
                      inspectedRecord.catalogId
                    )}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-crimson-deep text-gallery-white text-xs font-medium hover:bg-crimson-obsidian"
                  >
                    <span>Open Full Project Dossier</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function PaginationBar({
  safePage,
  totalPages,
  totalItems,
  pageSize,
  onPageChange,
}: {
  safePage: number;
  totalPages: number;
  totalItems: number;
  pageSize: number;
  onPageChange: (next: number) => void;
}) {
  const start = (safePage - 1) * pageSize + 1;
  const end = Math.min(safePage * pageSize, totalItems);
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 glass-panel rounded-sm px-4 py-3 text-xs font-mono text-slate-archival">
      <span>
        Showing {start}–{end} of {totalItems} entries · Page {safePage} of{" "}
        {totalPages}
      </span>
      <div className="flex items-center gap-2">
        <button
          type="button"
          disabled={safePage <= 1}
          onClick={() => onPageChange(safePage - 1)}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-sm border border-ink/15 text-ink disabled:opacity-40 hover:border-crimson-deep"
        >
          <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Previous</span>
        </button>
        <button
          type="button"
          disabled={safePage >= totalPages}
          onClick={() => onPageChange(safePage + 1)}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-sm border border-ink/15 text-ink disabled:opacity-40 hover:border-crimson-deep"
        >
          <span>Next</span>
          <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
