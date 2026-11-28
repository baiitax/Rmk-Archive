"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Camera, ExternalLink, RotateCcw, Search } from "lucide-react";
import type { MediaAsset, VerificationStatus } from "@/types/archive";
import type { CuratedArchivePhoto } from "@/data/media";
import {
  CatalogIdBadge,
  VerificationBadge,
} from "@/components/archive/ArchivalBadges";
import { EmptyArchiveState } from "@/components/archive/ArchivalPlacard";

export interface EnrichedMediaItem {
  asset: MediaAsset;
  photo: CuratedArchivePhoto | null;
}

export function VisualArchiveClient({ items }: { items: EnrichedMediaItem[] }) {
  const [query, setQuery] = useState("");
  const [yearFilter, setYearFilter] = useState("ALL");
  const [statusFilter, setStatusFilter] = useState<VerificationStatus | "ALL">("ALL");

  const years = useMemo(() => {
    const ys = items
      .map((i) => i.asset.captureDate?.isoStart?.slice(0, 4))
      .filter((y): y is string => Boolean(y));
    return Array.from(new Set(ys)).sort();
  }, [items]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter(({ asset, photo }) => {
      if (
        yearFilter !== "ALL" &&
        !asset.captureDate?.isoStart?.startsWith(yearFilter)
      ) {
        return false;
      }
      if (statusFilter !== "ALL" && asset.verificationStatus !== statusFilter) {
        return false;
      }
      if (q) {
        const hay = [
          asset.title,
          asset.catalogId,
          asset.location,
          asset.creatorOrSource,
          asset.usagePermission,
          photo?.captionEn ?? "",
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [items, query, yearFilter, statusFilter]);

  return (
    <div className="space-y-6">
      <section
        aria-label="Visual archive filters"
        className="glass-panel rounded-sm p-4 sm:p-5 space-y-4"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-6">
            <label htmlFor="media-search" className="block font-mono text-[11px] uppercase text-slate-archival mb-1">
              Search Authenticated Photographs
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-slate-archival absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
              <input
                id="media-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Kofar Nasarawa, YUMSUK, National Assembly, VOA, RMK-MED-0001…"
                className="w-full bg-gallery-white border border-stone-warm/80 rounded-sm pl-9 pr-3 py-2 text-sm text-ink"
              />
            </div>
          </div>

          <div className="md:col-span-3">
            <label htmlFor="media-year" className="block font-mono text-[11px] uppercase text-slate-archival mb-1">
              Capture Year
            </label>
            <select
              id="media-year"
              value={yearFilter}
              onChange={(e) => setYearFilter(e.target.value)}
              className="w-full bg-gallery-white border border-stone-warm/80 rounded-sm px-3 py-2 text-sm text-ink"
            >
              <option value="ALL">All Years</option>
              {years.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3">
            <label htmlFor="media-status" className="block font-mono text-[11px] uppercase text-slate-archival mb-1">
              Verification Status
            </label>
            <select
              id="media-status"
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value as VerificationStatus | "ALL")
              }
              className="w-full bg-gallery-white border border-stone-warm/80 rounded-sm px-3 py-2 text-sm text-ink"
            >
              <option value="ALL">All Statuses</option>
              <option value="Verified">Verified</option>
              <option value="Partially Verified">Partially Verified</option>
              <option value="Pending Primary Source Verification">
                Pending Primary Source Verification
              </option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-stone-warm/60 text-xs font-mono text-slate-archival">
          <span>
            Showing <strong className="text-ink">{filtered.length}</strong> of{" "}
            {items.length} rights-cleared archival media assets · Zero synthetic
            historical photos
          </span>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setYearFilter("ALL");
              setStatusFilter("ALL");
            }}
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(({ asset, photo }) => (
            <article
              key={asset.id}
              className="glass-panel glass-panel--interactive rounded-sm overflow-hidden flex flex-col justify-between"
            >
              <div>
                <Link
                  href={`/visual-archive/${asset.id}`}
                  className="block relative aspect-[16/10] bg-parchment overflow-hidden border-b border-stone-warm/60"
                >
                  {photo ? (
                    <Image
                      src={photo.src}
                      alt={photo.altEn}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover"
                      style={{ objectPosition: photo.focalPoint ?? "50% 45%" }}
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center text-slate-archival">
                      <Camera className="w-7 h-7 mb-2 text-crimson-deep" aria-hidden="true" />
                      <span className="font-mono text-xs">{asset.catalogId}</span>
                      <span className="text-[11px] mt-1">Media Clearance Pending</span>
                    </div>
                  )}
                </Link>

                <div className="p-5 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <CatalogIdBadge catalogId={asset.catalogId} />
                    <VerificationBadge status={asset.verificationStatus} compact />
                  </div>
                  <h2 className="font-serif text-lg font-bold text-ink leading-snug">
                    <Link
                      href={`/visual-archive/${asset.id}`}
                      className="hover:text-crimson-deep"
                    >
                      {asset.title}
                    </Link>
                  </h2>
                  <p className="font-mono text-[11px] text-slate-archival">
                    {asset.captureDate?.displayEn ?? "Date Pending"} · {asset.location}
                  </p>
                  <p className="text-xs text-slate-archival leading-relaxed line-clamp-2">
                    {asset.usagePermission}
                  </p>
                </div>
              </div>

              <div className="px-5 py-3.5 border-t border-stone-warm/60 flex items-center justify-between gap-2 text-xs">
                <Link
                  href={`/visual-archive/${asset.id}`}
                  className="inline-flex items-center gap-1 font-medium text-crimson-deep hover:underline"
                >
                  <span>Inspect Provenance</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
                {asset.sourceUrl ? (
                  <a
                    href={asset.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-archival hover:text-ink"
                  >
                    <span>Source</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
