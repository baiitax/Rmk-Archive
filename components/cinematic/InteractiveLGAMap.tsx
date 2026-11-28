"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  MapPin,
  Search,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { ARCHIVE_EASE, useAdaptiveMotion } from "@/components/motion/MotionProvider";
import { AnimatedSectionHeading } from "./AnimatedSectionHeading";

export interface LgaExplorerEntry {
  slug: string;
  name: string;
  category: string;
  parentJurisdiction: string;
  projectCount: number;
  eventCount: number;
  sectors: string[];
  projects: {
    id: string;
    catalogId: string;
    title: string;
    sector: string;
    administration: string;
  }[];
}

type LgaFilterTab = "documented" | "all-44" | "scopes";

export function InteractiveLGAMap({
  locations,
  compact = false,
}: {
  locations: LgaExplorerEntry[];
  compact?: boolean;
}) {
  const { shouldReduceMotion } = useAdaptiveMotion();
  const [tab, setTab] = useState<LgaFilterTab>("all-44");
  const [search, setSearch] = useState("");

  // Default to Kano Municipal or first documented Kano LGA
  const initialSlug = useMemo(() => {
    const kanoMun = locations.find((l) => l.slug === "kano-municipal");
    if (kanoMun) return kanoMun.slug;
    const firstDoc = locations.find((l) => l.projectCount > 0);
    return firstDoc?.slug ?? locations[0]?.slug ?? "";
  }, [locations]);

  const [selectedSlug, setSelectedSlug] = useState<string>(initialSlug);

  const lga44 = useMemo(
    () => locations.filter((l) => l.category === "Kano State LGA"),
    [locations]
  );
  const nonLgaScopes = useMemo(
    () => locations.filter((l) => l.category !== "Kano State LGA"),
    [locations]
  );

  const visibleList = useMemo(() => {
    const pool =
      tab === "all-44"
        ? lga44
        : tab === "documented"
        ? locations.filter((l) => l.projectCount > 0 || l.eventCount > 0)
        : nonLgaScopes;
    const q = search.trim().toLowerCase();
    if (!q) return pool;
    return pool.filter((l) => l.name.toLowerCase().includes(q));
  }, [tab, lga44, locations, nonLgaScopes, search]);

  const active =
    locations.find((l) => l.slug === selectedSlug) ?? visibleList[0] ?? locations[0];

  const documentedLgaCount = lga44.filter(
    (l) => l.projectCount > 0 || l.eventCount > 0
  ).length;

  if (!active) return null;

  return (
    <section
      aria-labelledby="kano-geography-heading"
      className={`${
        compact ? "py-10" : "py-16 sm:py-24"
      } bg-ivory border-b border-stone-warm/70`}
    >
      <div className="max-w-archive mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <AnimatedSectionHeading
          id="kano-geography-heading"
          eyebrow="Geographic Attribution · 44 Official Kano LGAs"
          title="Explore Kano Geographically"
          description="Select any of Kano State's 44 official Local Government Areas or federal/statewide jurisdictions to inspect documented projects and sector coverage. Locations without verified records are transparently marked rather than inferred."
          action={
            <Link
              href="/locations"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-charcoal text-ivory hover:bg-crimson-deep text-xs font-mono uppercase tracking-wider transition-colors"
            >
              <span>Full Geographic Directory</span>
              <ArrowRight className="w-3.5 h-3.5 text-gold-light" aria-hidden="true" />
            </Link>
          }
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Interactive 44-LGA Matrix Interface */}
          <div className="lg:col-span-7 bg-gallery-white border border-stone-warm/80 rounded-sm p-5 sm:p-6 shadow-museum-sm space-y-5">
            {/* Controls Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-stone-warm/60">
              <div className="flex flex-wrap items-center gap-1.5">
                {[
                  { id: "all-44" as const, label: `All 44 Kano LGAs (${lga44.length})` },
                  {
                    id: "documented" as const,
                    label: `Documented (${locations.filter((l) => l.projectCount > 0 || l.eventCount > 0).length})`,
                  },
                  { id: "scopes" as const, label: `Statewide & Federal (${nonLgaScopes.length})` },
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTab(t.id)}
                    className={`px-3 py-1.5 rounded-sm font-mono text-[11px] border transition-colors ${
                      tab === t.id
                        ? "bg-crimson-deep text-ivory border-crimson-deep font-semibold"
                        : "bg-ivory text-slate-archival border-stone-warm/80 hover:border-crimson hover:text-ink"
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              <div className="relative sm:w-52">
                <Search
                  className="w-3.5 h-3.5 text-slate-archival absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Find LGA…"
                  aria-label="Filter Kano Local Government Areas"
                  className="w-full pl-8 pr-3 py-1.5 rounded-sm bg-ivory border border-stone-warm/80 text-xs text-ink placeholder:text-slate-archival/70"
                />
              </div>
            </div>

            {/* Interactive Tile Grid (Zero Inaccurate Polygon Geometry) */}
            <div
              role="listbox"
              aria-label="Kano State Local Government Areas"
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 max-h-[420px] overflow-y-auto pr-1"
            >
              {visibleList.map((loc) => {
                const isSelected = loc.slug === active.slug;
                const hasData = loc.projectCount > 0 || loc.eventCount > 0;
                return (
                  <button
                    key={loc.slug}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => setSelectedSlug(loc.slug)}
                    className={`group text-left px-3 py-2.5 rounded-sm border transition-all flex flex-col justify-between gap-1 ${
                      isSelected
                        ? "bg-charcoal text-ivory border-gold shadow-museum-sm"
                        : hasData
                        ? "bg-parchment/75 text-ink border-crimson/35 hover:border-crimson hover:bg-crimson-deep/5"
                        : "bg-ivory text-slate-archival border-stone-warm/65 hover:border-stone-warm hover:text-ink"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span
                        className={`text-xs font-semibold truncate ${
                          isSelected ? "text-ivory" : "text-ink"
                        }`}
                      >
                        {loc.name}
                      </span>
                      <span
                        className={`w-2 h-2 rounded-full shrink-0 ${
                          isSelected
                            ? "bg-gold-light"
                            : hasData
                            ? "bg-crimson-deep"
                            : "bg-stone-warm"
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                    <span
                      className={`font-mono text-[10px] ${
                        isSelected
                          ? "text-gold-light"
                          : hasData
                          ? "text-crimson-deep font-semibold"
                          : "text-slate-archival/75"
                      }`}
                    >
                      {loc.projectCount > 0
                        ? `${loc.projectCount} ${loc.projectCount === 1 ? "project" : "projects"}`
                        : loc.eventCount > 0
                        ? `${loc.eventCount} events`
                        : "0 cataloged"}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Map Legend & Coverage Bar */}
            <div className="pt-3 border-t border-stone-warm/60 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-archival">
              <div className="flex items-center gap-4">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-crimson-deep" />
                  <span>Documented Records</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-stone-warm" />
                  <span>Research Open (0 Cataloged)</span>
                </span>
              </div>
              <span>
                {documentedLgaCount} of 44 LGAs currently populated
              </span>
            </div>
          </div>

          {/* Right Live LGA Spotlight Panel */}
          <aside className="lg:col-span-5 rounded-sm surface-cinema border border-gold/30 p-6 sm:p-7 shadow-museum-lg">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.slug}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: ARCHIVE_EASE }}
                className="space-y-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-gold-light flex items-center gap-1.5">
                      <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{active.parentJurisdiction}</span>
                    </p>
                    <h3 className="font-display text-3xl sm:text-4xl font-semibold text-ivory mt-1">
                      {active.name}
                    </h3>
                  </div>
                  <span className="font-mono text-[10px] uppercase px-2.5 py-1 rounded-[2px] bg-ivory/10 border border-ivory/20 text-ivory/85">
                    {active.category}
                  </span>
                </div>

                {/* Live Counts */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="glass-cinema rounded-sm p-3.5">
                    <p className="font-display text-3xl font-semibold text-gold-light">
                      {active.projectCount}
                    </p>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-ivory/70">
                      Documented Projects
                    </p>
                  </div>
                  <div className="glass-cinema rounded-sm p-3.5">
                    <p className="font-display text-3xl font-semibold text-ivory">
                      {active.sectors.length}
                    </p>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-ivory/70">
                      Sectors Represented
                    </p>
                  </div>
                </div>

                {/* Sectors Pills */}
                {active.sectors.length > 0 ? (
                  <div className="space-y-2">
                    <p className="font-mono text-[10px] uppercase tracking-widest text-ivory/60">
                      Documented Sectors
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {active.sectors.map((sec) => (
                        <span
                          key={sec}
                          className="font-mono text-[10px] px-2.5 py-1 rounded-[2px] bg-crimson-deep/60 border border-gold/30 text-ivory"
                        >
                          {sec}
                        </span>
                      ))}
                    </div>
                  </div>
                ) : null}

                {/* Project List OR Honest Empty State */}
                <div className="space-y-2.5 pt-3 border-t border-ivory/12">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-gold-light">
                    Cataloged Records in {active.name}
                  </p>
                  {active.projects.length > 0 ? (
                    <ul className="space-y-2">
                      {active.projects.slice(0, 4).map((prj) => (
                        <li key={prj.id}>
                          <Link
                            href={`/legacy/${prj.id}`}
                            className="group block rounded-sm bg-ivory/5 hover:bg-ivory/12 border border-ivory/12 hover:border-gold/45 p-3 transition-colors"
                          >
                            <div className="flex items-center justify-between gap-2 text-[10px] font-mono text-gold-light">
                              <span>{prj.catalogId}</span>
                              <span>{prj.administration}</span>
                            </div>
                            <p className="text-xs sm:text-sm font-medium text-ivory group-hover:text-gold-light mt-0.5 line-clamp-1">
                              {prj.title}
                            </p>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="rounded-sm bg-ivory/5 border border-ivory/12 p-4 text-xs text-ivory/75 space-y-2">
                      <p className="flex items-start gap-2">
                        <MapPin
                          className="w-4 h-4 text-gold shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>
                          No site-specific project record is currently attributed
                          solely to <strong>{active.name}</strong> in this
                          archive. Multi-LGA or statewide initiatives are
                          documented under{" "}
                          <em>Multiple Locations (Kano State)</em> until exact
                          site records are verified.
                        </span>
                      </p>
                    </div>
                  )}
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                  <Link
                    href={`/locations/${active.slug}`}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-sm bg-crimson-deep hover:bg-crimson text-ivory text-xs font-mono uppercase tracking-wider border border-gold/40 transition-colors"
                  >
                    <span>Open {active.name} Archive Page</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-gold-light" aria-hidden="true" />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </aside>
        </div>
      </div>
    </section>
  );
}
