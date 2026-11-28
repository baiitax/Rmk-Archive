"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Landmark,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import type { EraChapter } from "@/types/archive";
import type { CuratedArchivePhoto } from "@/data/media";
import { ARCHIVE_EASE, useAdaptiveMotion } from "@/components/motion/MotionProvider";
import { VerificationBadge } from "@/components/archive/ArchivalBadges";
import { AnimatedSectionHeading } from "./AnimatedSectionHeading";

export interface TimelineEraStageItem {
  era: EraChapter;
  photo: CuratedArchivePhoto | null;
  recordCount: number;
  sourceCount: number;
}

export function InteractiveTimeline({
  items,
  compact = false,
}: {
  items: TimelineEraStageItem[];
  compact?: boolean;
}) {
  const [activeIndex, setActiveIndex] = useState(3); // Default to First Governorship (1999–2003) or safe clamp
  const safeIndex = Math.min(Math.max(activeIndex, 0), Math.max(0, items.length - 1));
  const current = items[safeIndex];
  const { shouldReduceMotion } = useAdaptiveMotion();

  if (!current) return null;

  const progressPct =
    items.length > 1 ? (safeIndex / (items.length - 1)) * 100 : 100;

  return (
    <section
      aria-labelledby="journey-timeline-heading"
      className={`${
        compact ? "py-10" : "py-16 sm:py-24"
      } bg-ivory border-b border-stone-warm/70`}
    >
      <div className="max-w-archive mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <AnimatedSectionHeading
          id="journey-timeline-heading"
          eyebrow="Chronological Journey · 1975 – Present"
          title="The Journey Through Time"
          description="Navigate documented periods across civil engineering, legislative chambers, state governorship, federal cabinet service, and post-office public activity — preserving historical gaps transparently."
          action={
            <Link
              href="/timeline"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-charcoal text-ivory hover:bg-crimson-deep text-xs font-mono uppercase tracking-wider transition-colors"
            >
              <span>Full Event Timeline</span>
              <ArrowRight className="w-3.5 h-3.5 text-gold-light" aria-hidden="true" />
            </Link>
          }
        />

        {/* Horizontal Interactive Timeline Scrubber */}
        <div className="space-y-4">
          <div className="relative overflow-x-auto hide-scrollbar pb-2">
            {/* Animated progress rail */}
            <div
              aria-hidden="true"
              className="hidden md:block absolute top-5 left-0 right-0 h-[2px] bg-stone-warm/80"
            >
              <motion.div
                className="h-full bg-gradient-to-r from-crimson-deep via-crimson to-gold"
                initial={false}
                animate={{ width: `${progressPct}%` }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.45,
                  ease: ARCHIVE_EASE,
                }}
              />
            </div>

            <div
              role="tablist"
              aria-label="Historical career periods"
              className="flex md:grid md:grid-cols-9 gap-2.5 min-w-max md:min-w-0"
            >
              {items.map((entry, idx) => {
                const isActive = idx === safeIndex;
                return (
                  <button
                    key={entry.era.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveIndex(idx)}
                    className={`group relative flex flex-col items-start md:items-center text-left md:text-center px-3 py-2.5 md:pt-8 md:pb-2 rounded-sm transition-all min-w-[140px] md:min-w-0 ${
                      isActive
                        ? "bg-charcoal text-ivory md:bg-transparent md:text-ink"
                        : "bg-parchment/70 md:bg-transparent text-slate-archival hover:text-ink"
                    }`}
                  >
                    {/* Node dot on desktop rail */}
                    <span
                      aria-hidden="true"
                      className={`hidden md:flex items-center justify-center absolute top-2.5 left-1/2 -translate-x-1/2 w-5 h-5 rounded-full border-2 transition-all ${
                        isActive
                          ? "bg-crimson-deep border-gold scale-110 shadow-museum-sm"
                          : "bg-ivory border-stone-warm group-hover:border-crimson"
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          isActive ? "bg-gold-light" : "bg-stone-warm"
                        }`}
                      />
                    </span>

                    <span
                      className={`font-mono text-[10px] font-semibold tracking-wider ${
                        isActive
                          ? "text-gold-light md:text-crimson-deep"
                          : "text-slate-archival"
                      }`}
                    >
                      {entry.era.startDate.displayEn}
                    </span>
                    <span
                      className={`text-[11px] font-semibold leading-tight mt-0.5 line-clamp-2 ${
                        isActive
                          ? "text-ivory md:text-ink"
                          : "text-slate-archival group-hover:text-ink"
                      }`}
                    >
                      {entry.era.officialPosition.split(",")[0]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Chapter Cinematic Stage */}
          <div className="relative rounded-sm overflow-hidden surface-cinema border border-gold/25 shadow-museum-lg">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.era.id}
                initial={shouldReduceMotion ? false : { opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: -18 }}
                transition={{ duration: 0.35, ease: ARCHIVE_EASE }}
                className="grid grid-cols-1 lg:grid-cols-12"
              >
                {/* Left Visual Frame */}
                <div className="lg:col-span-5 relative min-h-[260px] sm:min-h-[340px] bg-charcoal-deep overflow-hidden">
                  {current.photo ? (
                    <>
                      <Image
                        src={current.photo.src}
                        alt={current.photo.altEn}
                        fill
                        sizes="(max-width: 1024px) 100vw, 45vw"
                        className="object-cover"
                        style={{
                          objectPosition: current.photo.focalPoint ?? "50% 40%",
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-charcoal-deep/90 via-charcoal-deep/20 to-transparent" />
                      <div className="absolute bottom-3 left-3 right-3 text-[11px] font-mono text-ivory/85 flex items-center justify-between gap-2 bg-charcoal-deep/75 backdrop-blur-md px-3 py-1.5 rounded-sm border border-gold/25">
                        <span className="truncate">{current.photo.location}</span>
                        <span className="text-gold-light shrink-0">
                          {current.photo.year}
                        </span>
                      </div>
                    </>
                  ) : (
                    <div className="absolute inset-0 surface-burgundy-cinema flex flex-col items-center justify-center p-8 text-center">
                      <div className="w-16 h-16 rounded-full border border-gold/35 bg-charcoal/40 flex items-center justify-center mb-4">
                        <Landmark
                          className="w-7 h-7 text-gold-light"
                          aria-hidden="true"
                        />
                      </div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold-light">
                        Era {current.era.eraNumber} · {current.era.catalogId}
                      </p>
                      <p className="font-display text-2xl text-ivory mt-2">
                        {current.era.startDate.displayEn} –{" "}
                        {current.era.endDate.displayEn}
                      </p>
                      <p className="text-xs text-ivory/65 max-w-xs mt-2 leading-relaxed">
                        Contemporaneous period photograph pending primary archival
                        clearance. No modern photograph is substituted for this
                        historical era.
                      </p>
                    </div>
                  )}
                </div>

                {/* Right Editorial Content */}
                <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[11px] uppercase tracking-widest px-2.5 py-0.5 rounded-[2px] bg-gold/18 text-gold-light border border-gold/35 font-semibold">
                        Era {current.era.eraNumber} ·{" "}
                        {current.era.startDate.displayEn} –{" "}
                        {current.era.endDate.displayEn}
                      </span>
                      <span
                        className={`font-mono text-[10px] uppercase px-2 py-0.5 rounded-[2px] border ${
                          current.era.isFormalPublicOffice
                            ? "bg-ivory/10 text-ivory/90 border-ivory/25"
                            : "bg-ochre/25 text-[#F5D2A8] border-ochre/45"
                        }`}
                      >
                        {current.era.isFormalPublicOffice
                          ? "Formal Public Office"
                          : "Post-Office Public Activity (Non-Office)"}
                      </span>
                      <VerificationBadge
                        status={current.era.verificationStatus}
                        compact
                      />
                    </div>

                    <div>
                      <h3 className="font-display text-2xl sm:text-4xl font-semibold text-ivory leading-tight">
                        {current.era.title}
                      </h3>
                      <p className="text-xs sm:text-sm font-mono text-gold-light/90 mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1">
                        <span>{current.era.institution}</span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3 h-3" aria-hidden="true" />
                          {current.era.scope}
                        </span>
                      </p>
                    </div>

                    <p className="text-sm sm:text-base text-ivory/82 leading-relaxed">
                      {current.era.shortDescription}
                    </p>

                    {current.era.legislativeOrPolicyHighlights.length > 0 ? (
                      <ul className="space-y-1.5 pt-2 border-t border-ivory/12">
                        {current.era.legislativeOrPolicyHighlights
                          .slice(0, 2)
                          .map((hl) => (
                            <li
                              key={hl}
                              className="text-xs text-ivory/75 flex items-start gap-2"
                            >
                              <ShieldCheck
                                className="w-3.5 h-3.5 text-gold shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                              <span>{hl}</span>
                            </li>
                          ))}
                      </ul>
                    ) : null}
                  </div>

                  {/* Stage Footer Controls */}
                  <div className="pt-4 border-t border-ivory/12 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setActiveIndex((i) => Math.max(0, i - 1))
                        }
                        disabled={safeIndex === 0}
                        aria-label="Previous historical period"
                        className="p-2 rounded-sm bg-ivory/10 hover:bg-ivory/20 disabled:opacity-35 text-ivory border border-ivory/15 transition-colors"
                      >
                        <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveIndex((i) =>
                            Math.min(items.length - 1, i + 1)
                          )
                        }
                        disabled={safeIndex === items.length - 1}
                        aria-label="Next historical period"
                        className="p-2 rounded-sm bg-ivory/10 hover:bg-ivory/20 disabled:opacity-35 text-ivory border border-ivory/15 transition-colors"
                      >
                        <ChevronRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                      <span className="font-mono text-xs text-ivory/65 ml-1">
                        {safeIndex + 1} / {items.length} · {current.recordCount}{" "}
                        records · {current.sourceCount} sources
                      </span>
                    </div>

                    <Link
                      href={
                        current.era.isFormalPublicOffice
                          ? `/eras/${current.era.slug}`
                          : "/eras/post-office"
                      }
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-crimson-deep hover:bg-crimson text-ivory text-xs font-semibold uppercase tracking-wider border border-gold/40 transition-colors"
                    >
                      <span>Open Chapter Dossier</span>
                      <ArrowRight className="w-3.5 h-3.5 text-gold-light" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
