"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Filter, RotateCcw } from "lucide-react";
import type { LegacyProject } from "@/types/archive";
import type { CuratedArchivePhoto } from "@/data/media";
import { AnimatedSectionHeading } from "./AnimatedSectionHeading";
import { FeaturedProjectCard } from "./FeaturedProjectCard";

export interface ProjectMosaicEntry {
  project: LegacyProject;
  photo: CuratedArchivePhoto | null;
}

export function ProjectMosaic({ entries }: { entries: ProjectMosaicEntry[] }) {
  const [sector, setSector] = useState<string>("ALL");
  const [administration, setAdministration] = useState<string>("ALL");
  const [location, setLocation] = useState<string>("ALL");
  const [stage, setStage] = useState<string>("ALL");

  const sectors = useMemo(
    () => Array.from(new Set(entries.map((e) => e.project.sector))).sort(),
    [entries]
  );
  const administrations = useMemo(
    () => Array.from(new Set(entries.map((e) => e.project.administration))).sort(),
    [entries]
  );
  const locations = useMemo(
    () => Array.from(new Set(entries.map((e) => e.project.lga))).sort(),
    [entries]
  );
  const stages = useMemo(
    () =>
      Array.from(
        new Set(
          entries.map(
            (e) =>
              e.project.lifecycleEvents[e.project.lifecycleEvents.length - 1]
                ?.stage ?? "Announced"
          )
        )
      ),
    [entries]
  );

  const filtered = useMemo(() => {
    return entries.filter(({ project }) => {
      if (sector !== "ALL" && project.sector !== sector) return false;
      if (administration !== "ALL" && project.administration !== administration)
        return false;
      if (location !== "ALL" && project.lga !== location) return false;
      if (stage !== "ALL") {
        const latest =
          project.lifecycleEvents[project.lifecycleEvents.length - 1]?.stage ??
          "Announced";
        if (latest !== stage) return false;
      }
      return true;
    });
  }, [entries, sector, administration, location, stage]);

  const hasFilters =
    sector !== "ALL" ||
    administration !== "ALL" ||
    location !== "ALL" ||
    stage !== "ALL";

  const displayed = hasFilters ? filtered : filtered.slice(0, 5);

  return (
    <section
      aria-labelledby="featured-projects-mosaic-heading"
      className="py-16 sm:py-24 bg-parchment/45 border-b border-stone-warm/70"
    >
      <div className="max-w-archive mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <AnimatedSectionHeading
          id="featured-projects-mosaic-heading"
          eyebrow="Verified & Provisional Database Showcase"
          title="Featured Projects & Public Contributions"
          description="Filter real cataloged records directly from the archive repository by sector, administration, LGA, or lifecycle stage. Projects without cleared site photography use restrained sector plates rather than fabricated images."
          action={
            <Link
              href="/legacy"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-crimson-deep hover:bg-crimson text-ivory text-xs font-mono uppercase tracking-wider transition-colors"
            >
              <span>All {entries.length} Projects</span>
              <ArrowRight className="w-3.5 h-3.5 text-gold-light" aria-hidden="true" />
            </Link>
          }
        />

        {/* Interactive Filter Bar */}
        <div className="bg-gallery-white border border-stone-warm/80 rounded-sm p-4 shadow-museum-sm">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end">
            <div>
              <label
                htmlFor="mosaic-sector"
                className="block font-mono text-[10px] uppercase tracking-wider text-slate-archival mb-1"
              >
                Sector
              </label>
              <select
                id="mosaic-sector"
                value={sector}
                onChange={(e) => setSector(e.target.value)}
                className="w-full bg-ivory border border-stone-warm/80 rounded-sm px-2.5 py-2 text-xs text-ink"
              >
                <option value="ALL">All Sectors ({sectors.length})</option>
                {sectors.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="mosaic-admin"
                className="block font-mono text-[10px] uppercase tracking-wider text-slate-archival mb-1"
              >
                Administration
              </label>
              <select
                id="mosaic-admin"
                value={administration}
                onChange={(e) => setAdministration(e.target.value)}
                className="w-full bg-ivory border border-stone-warm/80 rounded-sm px-2.5 py-2 text-xs text-ink"
              >
                <option value="ALL">All Administrations</option>
                {administrations.map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="mosaic-lga"
                className="block font-mono text-[10px] uppercase tracking-wider text-slate-archival mb-1"
              >
                Location / LGA
              </label>
              <select
                id="mosaic-lga"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full bg-ivory border border-stone-warm/80 rounded-sm px-2.5 py-2 text-xs text-ink"
              >
                <option value="ALL">All Documented Locations</option>
                {locations.map((l) => (
                  <option key={l} value={l}>
                    {l}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="mosaic-stage"
                className="block font-mono text-[10px] uppercase tracking-wider text-slate-archival mb-1"
              >
                Lifecycle Status
              </label>
              <select
                id="mosaic-stage"
                value={stage}
                onChange={(e) => setStage(e.target.value)}
                className="w-full bg-ivory border border-stone-warm/80 rounded-sm px-2.5 py-2 text-xs text-ink"
              >
                <option value="ALL">All Lifecycle Stages</option>
                {stages.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center justify-between lg:justify-end gap-2">
              <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-archival">
                <Filter className="w-3.5 h-3.5 text-crimson-deep" aria-hidden="true" />
                <span>{filtered.length} matched</span>
              </span>
              {hasFilters ? (
                <button
                  type="button"
                  onClick={() => {
                    setSector("ALL");
                    setAdministration("ALL");
                    setLocation("ALL");
                    setStage("ALL");
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-sm bg-parchment text-xs font-mono text-crimson-deep hover:bg-crimson-deep hover:text-ivory transition-colors"
                >
                  <RotateCcw className="w-3 h-3" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              ) : null}
            </div>
          </div>
        </div>

        {/* Editorial Mosaic Grid */}
        {displayed.length === 0 ? (
          <div className="bg-gallery-white border border-stone-warm/80 rounded-sm p-10 text-center space-y-2">
            <p className="font-display text-2xl text-ink">
              No cataloged projects match that combination.
            </p>
            <p className="text-xs text-slate-archival">
              Try resetting one filter or open the full Legacy Database to
              inspect pending research gaps.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayed.map((entry, idx) => (
              <FeaturedProjectCard
                key={entry.project.id}
                project={entry.project}
                photo={entry.photo}
                featured={!hasFilters && idx === 0}
                index={idx}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
