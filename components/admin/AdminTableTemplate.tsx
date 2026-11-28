"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { CheckSquare, Plus, Search, Square } from "lucide-react";

export interface AdminTableRow {
  id: string;
  catalogId: string;
  title: string;
  subtitle?: string;
  status: string;
  meta: string;
  actions: Array<{ label: string; href: string; primary?: boolean }>;
}

function getStatusPillClasses(status: string): string {
  const s = status.toLowerCase();
  if (s.includes("verified") || s.includes("published") || s.includes("cleared")) {
    return "bg-emerald-50 text-emerald-900 border-emerald-200";
  }
  if (s.includes("contested") || s.includes("rejected")) {
    return "bg-red-50 text-red-900 border-red-200";
  }
  if (s.includes("pending") || s.includes("draft") || s.includes("review")) {
    return "bg-amber-50 text-amber-900 border-amber-200";
  }
  return "bg-parchment text-ink border-stone-warm/70";
}

/**
 * Modern Editorial CMS Data Table Template
 *
 * Includes search, status filtering, batch row selection with editorial queue
 * staging preview, semantic status pills, and responsive mobile cards.
 */
export function AdminTableTemplate({
  eyebrow,
  title,
  description,
  createHref,
  createLabel,
  rows,
  statusOptions,
}: {
  eyebrow: string;
  title: string;
  description: string;
  createHref?: string;
  createLabel?: string;
  rows: AdminTableRow[];
  statusOptions?: string[];
}) {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [batchMessage, setBatchMessage] = useState<string | null>(null);

  const derivedStatuses = useMemo(() => {
    if (statusOptions) return statusOptions;
    return Array.from(new Set(rows.map((r) => r.status))).sort();
  }, [rows, statusOptions]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter((r) => {
      if (statusFilter !== "ALL" && r.status !== statusFilter) return false;
      if (q) {
        const hay = `${r.catalogId} ${r.title} ${r.subtitle ?? ""} ${r.meta} ${r.status}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [rows, query, statusFilter]);

  const allFilteredSelected =
    filtered.length > 0 && filtered.every((r) => selectedIds.includes(r.id));

  const toggleAll = () => {
    if (allFilteredSelected) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filtered.map((r) => r.id));
    }
    setBatchMessage(null);
  };

  const toggleOne = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
    setBatchMessage(null);
  };

  return (
    <div className="space-y-6">
      <header className="pb-5 border-b border-stone-warm/70 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-burgundy font-semibold">
            {eyebrow}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-ink">
            {title}
          </h1>
          <p className="text-xs sm:text-sm text-slate-archival max-w-2xl">
            {description}
          </p>
        </div>
        {createHref && createLabel ? (
          <Link
            href={createHref}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-sm bg-burgundy text-ivory text-xs font-medium hover:bg-burgundy-hover transition-colors shrink-0"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>{createLabel}</span>
          </Link>
        ) : null}
      </header>

      {/* Search & Filter Controls */}
      <section className="bg-gallery-white border border-stone-warm/80 rounded-sm p-4 flex flex-col sm:flex-row gap-3 shadow-sm">
        <div className="flex-1 relative">
          <Search
            className="w-4 h-4 text-slate-archival absolute left-3 top-1/2 -translate-y-1/2"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by title, catalog ID, or metadata…"
            aria-label={`Filter ${title}`}
            className="w-full bg-ivory border border-stone-warm/80 rounded-sm pl-9 pr-3 py-2 text-sm text-ink focus:border-burgundy focus:outline-none"
          />
        </div>
        {derivedStatuses.length > 1 ? (
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter by status"
            className="sm:w-64 bg-ivory border border-stone-warm/80 rounded-sm px-3 py-2 text-sm text-ink focus:border-burgundy focus:outline-none"
          >
            <option value="ALL">All Statuses ({rows.length})</option>
            {derivedStatuses.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        ) : null}
      </section>

      {/* Batch Selection Toolbar */}
      {selectedIds.length > 0 ? (
        <div
          role="region"
          aria-label="Bulk selection actions"
          className="surface-burgundy-cinema text-white border border-brand-primary/40 rounded-sm px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs"
        >
          <span className="font-mono text-gold-light">
            {selectedIds.length} record{selectedIds.length === 1 ? "" : "s"} selected
          </span>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() =>
                setBatchMessage(
                  `Staged ${selectedIds.length} selected record(s) for editorial citation review in Local Prototype Mode.`
                )
              }
              className="px-3 py-1.5 rounded-sm bg-gold text-cinema-obsidian font-semibold hover:bg-gold-light transition-colors"
            >
              Stage for Citation Review
            </button>
            <button
              type="button"
              onClick={() => {
                setSelectedIds([]);
                setBatchMessage(null);
              }}
              className="px-3 py-1.5 rounded-sm border border-ivory/25 text-ivory/80 hover:text-ivory"
            >
              Clear Selection
            </button>
          </div>
        </div>
      ) : null}

      {batchMessage ? (
        <p className="bg-emerald-50 border border-emerald-200 rounded-sm px-4 py-2.5 text-xs text-emerald-950 font-mono">
          {batchMessage}
        </p>
      ) : null}

      <p className="font-mono text-xs text-slate-archival">
        Showing <strong className="text-ink">{filtered.length}</strong> of{" "}
        {rows.length} records
      </p>

      {/* Desktop Data Table */}
      <div className="hidden md:block bg-gallery-white border border-stone-warm/80 rounded-sm overflow-x-auto shadow-sm">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="bg-parchment/80 border-b border-stone-warm/80 font-mono uppercase text-[10px] tracking-wider text-slate-archival">
              <th className="py-3 px-3 w-10">
                <button
                  type="button"
                  onClick={toggleAll}
                  aria-label={allFilteredSelected ? "Deselect all rows" : "Select all rows"}
                  className="text-slate-archival hover:text-burgundy"
                >
                  {allFilteredSelected ? (
                    <CheckSquare className="w-4 h-4 text-burgundy" aria-hidden="true" />
                  ) : (
                    <Square className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>
              </th>
              <th className="py-3 px-4">Catalog ID</th>
              <th className="py-3 px-4">Record</th>
              <th className="py-3 px-4">Metadata</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-warm/50">
            {filtered.map((row) => {
              const isSelected = selectedIds.includes(row.id);
              return (
                <tr
                  key={row.id}
                  className={`transition-colors ${
                    isSelected ? "bg-burgundy/5" : "hover:bg-ivory/75"
                  }`}
                >
                  <td className="py-3 px-3">
                    <button
                      type="button"
                      onClick={() => toggleOne(row.id)}
                      aria-label={`Select ${row.title}`}
                      className="text-slate-archival hover:text-burgundy"
                    >
                      {isSelected ? (
                        <CheckSquare className="w-4 h-4 text-burgundy" aria-hidden="true" />
                      ) : (
                        <Square className="w-4 h-4" aria-hidden="true" />
                      )}
                    </button>
                  </td>
                  <td className="py-3 px-4 font-mono text-[11px] text-burgundy font-medium whitespace-nowrap">
                    {row.catalogId}
                  </td>
                  <td className="py-3 px-4">
                    <p className="font-semibold text-ink text-sm">{row.title}</p>
                    {row.subtitle ? (
                      <p className="text-[11px] text-slate-archival mt-0.5 line-clamp-1">
                        {row.subtitle}
                      </p>
                    ) : null}
                  </td>
                  <td className="py-3 px-4 text-slate-archival">{row.meta}</td>
                  <td className="py-3 px-4">
                    <span
                      className={`inline-block font-mono text-[10px] uppercase px-2 py-0.5 rounded-sm border whitespace-nowrap ${getStatusPillClasses(
                        row.status
                      )}`}
                    >
                      {row.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-2">
                      {row.actions.map((act) => (
                        <Link
                          key={act.href + act.label}
                          href={act.href}
                          className={`px-2.5 py-1 rounded-sm font-mono text-[11px] transition-colors ${
                            act.primary
                              ? "bg-burgundy text-ivory hover:bg-burgundy-hover"
                              : "bg-parchment text-ink border border-stone-warm/70 hover:border-burgundy"
                          }`}
                        >
                          {act.label}
                        </Link>
                      ))}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile Card List (Zero Horizontal Table Squish) */}
      <div className="md:hidden space-y-3">
        {filtered.map((row) => (
          <article
            key={row.id}
            className="bg-gallery-white border border-stone-warm/80 rounded-sm p-4 space-y-2.5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] text-burgundy font-semibold">
                {row.catalogId}
              </span>
              <span
                className={`font-mono text-[10px] uppercase px-2 py-0.5 rounded-sm border ${getStatusPillClasses(
                  row.status
                )}`}
              >
                {row.status}
              </span>
            </div>
            <h2 className="font-display text-lg font-semibold text-ink">
              {row.title}
            </h2>
            {row.subtitle ? (
              <p className="text-xs text-slate-archival">{row.subtitle}</p>
            ) : null}
            <p className="font-mono text-[11px] text-slate-archival">{row.meta}</p>
            <div className="flex flex-wrap gap-2 pt-2 border-t border-stone-warm/50">
              {row.actions.map((act) => (
                <Link
                  key={act.href + act.label}
                  href={act.href}
                  className={`px-3 py-1.5 rounded-sm font-mono text-[11px] ${
                    act.primary
                      ? "bg-burgundy text-ivory"
                      : "bg-parchment text-ink border border-stone-warm/70"
                  }`}
                >
                  {act.label}
                </Link>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
