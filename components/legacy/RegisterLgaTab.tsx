"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, MapPin, Search } from "lucide-react";
import type { MasterProjectRegisterDataset } from "@/types/master-register";
import { LOCATION_TAXONOMY } from "@/lib/archive/slugs";

interface RegisterLgaTabProps {
  dataset: MasterProjectRegisterDataset;
  initialSearch?: string;
  onJumpToRegisterLga?: (lgaName: string) => void;
}

const TIER_FILTERS = [
  { id: "ALL", label: "All 44 LGAs" },
  { id: "Tier 1", label: "Tier 1 · Metro (8)" },
  { id: "Tier 2", label: "Tier 2 · Institutional/Corridor (21)" },
  { id: "Tier 3", label: "Tier 3 · Rural Priority (15)" },
] as const;

const ZONE_FILTERS = [
  "ALL",
  "Kano Central",
  "Kano North",
  "Kano South",
] as const;

export function RegisterLgaTab({
  dataset,
  initialSearch = "",
  onJumpToRegisterLga,
}: RegisterLgaTabProps) {
  const [query, setQuery] = useState(initialSearch);
  const [tierFilter, setTierFilter] = useState<string>("ALL");
  const [zoneFilter, setZoneFilter] = useState<string>("ALL");

  const slugByName = useMemo(() => {
    const map = new Map<string, string>();
    for (const loc of LOCATION_TAXONOMY) {
      map.set(loc.name.toLowerCase(), loc.slug);
    }
    return map;
  }, []);

  const rowCountByLga = useMemo(() => {
    const counts = new Map<string, number>();
    for (const row of dataset.masterRegister) {
      for (const lga of row.lgas) {
        const key = lga.toLowerCase();
        counts.set(key, (counts.get(key) ?? 0) + 1);
      }
    }
    return counts;
  }, [dataset.masterRegister]);

  const filteredLgas = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return dataset.lgaRegister.lgas.filter((entry) => {
      if (tierFilter !== "ALL" && !entry.spatialTier.startsWith(tierFilter)) {
        return false;
      }
      if (
        zoneFilter !== "ALL" &&
        !entry.senatorialZone.toLowerCase().startsWith(zoneFilter.toLowerCase())
      ) {
        return false;
      }
      if (needle) {
        const hay = [
          entry.lgaCode,
          entry.lgaName,
          entry.senatorialZone,
          entry.spatialTier,
          entry.adminAInterventions,
          entry.adminBInterventionsAndStatus,
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(needle)) return false;
      }
      return true;
    });
  }, [dataset.lgaRegister.lgas, tierFilter, zoneFilter, query]);

  return (
    <div className="space-y-6">
      {/* Intro & Spatial Synthesis */}
      <section className="rounded-sm surface-cinema text-white border border-brand-primary/40 p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[11px] uppercase tracking-wider text-brand-light">
            Part III · Complete 44-LGA Spatial Distribution Matrix (KN-LGA-01 –
            KN-LGA-44)
          </span>
          <span className="font-mono text-xs text-white/70">
            8 Metro · 21 Institutional/Corridor · 15 Rural Priority
          </span>
        </div>

        <p className="text-sm text-white/90 leading-relaxed">
          {dataset.lgaRegister.introNote}
        </p>

        <div className="rounded-sm bg-white/8 border border-white/12 p-4 space-y-1.5">
          <p className="font-mono text-[10px] uppercase tracking-wider text-brand-light">
            Spatial Distribution Synthesis
          </p>
          <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
            {dataset.lgaRegister.spatialDistributionSynthesis}
          </p>
        </div>

        {/* Visual 3-Tier Bar */}
        <div className="space-y-1.5 pt-1">
          <div className="flex h-2.5 w-full overflow-hidden rounded-sm bg-white/10">
            <div
              className="bg-crimson-deep"
              style={{ width: `${(8 / 44) * 100}%` }}
              title="Tier 1: 8 Metropolitan LGAs"
            />
            <div
              className="bg-brand-accent"
              style={{ width: `${(21 / 44) * 100}%` }}
              title="Tier 2: 21 Non-Metro Institutional/Corridor LGAs"
            />
            <div
              className="bg-slate-400/70"
              style={{ width: `${(15 / 44) * 100}%` }}
              title="Tier 3: 15 Rural Statewide-Coverage Priority LGAs"
            />
          </div>
          <div className="flex flex-wrap items-center gap-4 text-[11px] font-mono text-white/75">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-[1px] bg-crimson-deep inline-block" />
              Tier 1 Metro (8 / 18.2%)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-[1px] bg-brand-accent inline-block" />
              Tier 2 Corridor/Institutional (21 / 47.7%)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-[1px] bg-slate-400/70 inline-block" />
              Tier 3 Rural Priority (15 / 34.1%)
            </span>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="glass-panel rounded-sm p-4 sm:p-5 space-y-4 border border-ink/10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-5">
            <label
              htmlFor="lga-register-search"
              className="block text-[11px] font-mono uppercase tracking-wider text-slate-archival mb-1"
            >
              Search LGA Name, Code, or Documented Interventions
            </label>
            <div className="relative">
              <Search
                className="w-4 h-4 text-slate-archival absolute left-3 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                id="lga-register-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="e.g. Wudil, Bebeji, Madobi, Tiga, hospital, institute..."
                className="w-full pl-9 pr-3 py-2 text-sm rounded-sm border border-ink/15 bg-gallery-white text-ink placeholder:text-slate-archival/70 focus:outline-none focus:border-crimson-deep"
              />
            </div>
          </div>

          <div className="md:col-span-4">
            <span className="block text-[11px] font-mono uppercase tracking-wider text-slate-archival mb-1">
              Spatial Tier
            </span>
            <div className="flex flex-wrap gap-1.5">
              {TIER_FILTERS.map((t) => {
                const active = tierFilter === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setTierFilter(t.id)}
                    className={`px-2.5 py-1.5 rounded-sm text-xs font-medium border transition-colors ${
                      active
                        ? "bg-crimson-deep text-gallery-white border-crimson-deep"
                        : "bg-gallery-white text-ink border-ink/15 hover:border-crimson-deep/40"
                    }`}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="md:col-span-3">
            <label
              htmlFor="lga-zone-filter"
              className="block text-[11px] font-mono uppercase tracking-wider text-slate-archival mb-1"
            >
              Senatorial Zone
            </label>
            <select
              id="lga-zone-filter"
              value={zoneFilter}
              onChange={(e) => setZoneFilter(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-sm border border-ink/15 bg-gallery-white text-ink focus:outline-none focus:border-crimson-deep"
            >
              {ZONE_FILTERS.map((z) => (
                <option key={z} value={z}>
                  {z === "ALL" ? "All Senatorial Zones" : z}
                </option>
              ))}
            </select>
          </div>
        </div>

        <p className="font-mono text-xs text-slate-archival">
          Displaying {filteredLgas.length} of 44 Kano State Local Government
          Areas
        </p>
      </section>

      {/* 44-LGA Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filteredLgas.map((entry) => {
          const directCount =
            rowCountByLga.get(entry.lgaName.toLowerCase()) ?? 0;
          const locSlug = slugByName.get(entry.lgaName.toLowerCase());
          const tierColor = entry.spatialTier.startsWith("Tier 1")
            ? "bg-crimson-deep text-gallery-white"
            : entry.spatialTier.startsWith("Tier 2")
            ? "bg-brand-light text-brand-primary border border-brand-primary/30"
            : "bg-ink/8 text-slate-archival";

          return (
            <article
              key={entry.lgaCode}
              className="glass-panel rounded-sm p-5 border border-ink/12 space-y-3.5"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-semibold text-crimson-deep">
                      {entry.lgaCode}
                    </span>
                    <span className="font-mono text-[11px] text-slate-archival">
                      · {entry.senatorialZone} · p. {entry.sourcePage}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-ink flex items-center gap-1.5">
                    <MapPin
                      className="w-4 h-4 text-crimson-deep shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      {String(entry.lgaNumber).padStart(2, "0")}.{" "}
                      {entry.lgaName}
                    </span>
                  </h3>
                </div>
                <span
                  className={`font-mono text-[10px] px-2 py-1 rounded-[2px] ${tierColor}`}
                >
                  {entry.spatialTier}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs leading-relaxed">
                <div className="rounded-sm bg-parchment/70 border border-ink/10 p-3 space-y-1">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-amber-900 font-semibold">
                    Administration A (1999–2003)
                  </p>
                  <p className="text-ink/90">{entry.adminAInterventions}</p>
                </div>
                <div className="rounded-sm bg-crimson-deep/[0.04] border border-crimson-deep/15 p-3 space-y-1">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-crimson-deep font-semibold">
                    Administration B (2011–2015) &amp; Status
                  </p>
                  <p className="text-ink/90">
                    {entry.adminBInterventionsAndStatus}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-ink/10 text-xs">
                {directCount > 0 && onJumpToRegisterLga ? (
                  <button
                    type="button"
                    onClick={() => onJumpToRegisterLga(entry.lgaName)}
                    className="font-mono text-crimson-deep hover:underline"
                  >
                    Filter {directCount} directly tagged register{" "}
                    {directCount === 1 ? "row" : "rows"} →
                  </button>
                ) : (
                  <span className="font-mono text-[11px] text-slate-archival">
                    Covered via statewide 44-LGA register programmes
                  </span>
                )}

                {locSlug && (
                  <Link
                    href={`/locations/${locSlug}`}
                    className="inline-flex items-center gap-1 font-medium text-ink hover:text-crimson-deep"
                  >
                    <span>LGA Profile</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
