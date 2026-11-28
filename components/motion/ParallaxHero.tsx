"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Command,
  Database,
  ExternalLink,
  History,
  Landmark,
} from "lucide-react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import type { ArchiveMetrics } from "@/types/archive";
import { CURATED_ARCHIVE_PHOTOS } from "@/data/media";
import { useLanguage } from "@/lib/i18n/context";
import { GlobalSearchBar } from "@/components/archive/GlobalSearchBar";
import { AmbientArchivalBackdrop } from "./AmbientArchivalBackdrop";
import { ARCHIVE_SPRING, useAdaptiveMotion } from "./MotionProvider";

/**
 * Three-Layer Architectural Museum Glass Parallax Hero (Section 6.1)
 *
 * Layer 1 — Desaturated Kano Kofar Nasarawa backdrop with ivory-to-crimson editorial veil.
 * Layer 2 — Authenticated VOA archival portrait (RMK-MED-0001) with subtle counter-drift,
 *           frosted museum bezel, and .glass-crimson verified provenance plaque.
 * Layer 3 — Editorial title, institutional mission, search bar, and primary navigation actions.
 */
export function ParallaxHero({
  metrics,
  onOpenCommandSearch,
}: {
  metrics: ArchiveMetrics;
  onOpenCommandSearch?: () => void;
}) {
  const { locale, t } = useLanguage();
  const heroRef = useRef<HTMLElement>(null);
  const [portraitFailed, setPortraitFailed] = useState(false);
  const { prefersReduced, isTouchOrCompact } = useAdaptiveMotion();

  const backdropPhoto = CURATED_ARCHIVE_PHOTOS.kofarNasarawa2016;
  const portraitPhoto = CURATED_ARCHIVE_PHOTOS.portraitVoa2022;

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const smooth = useSpring(scrollYProgress, ARCHIVE_SPRING);

  // Bounded scroll transforms disabled on reduced-motion & attenuated on mobile
  const active = !prefersReduced && !isTouchOrCompact;
  const bgY = useTransform(smooth, [0, 1], active ? ["0%", "14%"] : ["0%", "0%"]);
  const portraitY = useTransform(smooth, [0, 1], active ? ["0%", "-6%"] : ["0%", "0%"]);
  const contentY = useTransform(smooth, [0, 1], active ? ["0%", "6%"] : ["0%", "0%"]);
  const contentOpacity = useTransform(smooth, [0, 0.85], active ? [1, 0.84] : [1, 1]);

  return (
    <section
      ref={heroRef}
      aria-labelledby="archive-hero-heading"
      className="relative overflow-hidden border-b border-stone-warm/80 bg-ivory"
    >
      {/* Ambient Archival Light System behind glass */}
      <AmbientArchivalBackdrop variant="hero" />

      {/* Layer 1: Historical Architectural Backdrop (Subtle Desaturation + Ivory-to-Crimson Veil) */}
      <motion.div
        aria-hidden="true"
        style={{ y: bgY }}
        className="pointer-events-none absolute inset-0 -top-8 -bottom-8 z-0 will-change-transform"
      >
        <Image
          src={backdropPhoto.src}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-[0.14] saturate-[0.35] scale-105"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(125deg, rgba(250, 248, 247, 0.94) 0%, rgba(250, 248, 247, 0.82) 52%, rgba(139, 17, 22, 0.14) 100%)",
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-ivory to-transparent" />
      </motion.div>

      {/* Main Grid: Layer 3 (Foreground Editorial) + Layer 2 (Archival Portrait) */}
      <div className="relative z-10 max-w-archive mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Layer 3: Editorial Foreground */}
          <motion.div
            style={{ y: contentY, opacity: contentOpacity }}
            className="lg:col-span-7 xl:col-span-8 space-y-6"
          >
            <div className="inline-flex flex-wrap items-center gap-2 glass-pill px-3 py-1 rounded-sm">
              <span
                className="w-1.5 h-1.5 rounded-full bg-crimson"
                aria-hidden="true"
              />
              <span className="font-mono text-[11px] uppercase tracking-widest text-crimson-deep font-semibold">
                {t.home.eyebrow}
              </span>
            </div>

            <div className="space-y-3">
              <h1
                id="archive-hero-heading"
                className="font-serif text-3xl sm:text-4xl lg:text-[3.25rem] font-bold text-ink leading-[1.09] tracking-tight"
              >
                {t.siteTitle}
              </h1>
              <p className="font-serif text-lg sm:text-xl text-crimson-deep font-medium leading-snug max-w-2xl">
                {t.siteSubtitle}
              </p>
            </div>

            <p className="text-base text-slate-archival max-w-2xl leading-relaxed">
              {t.home.heroIntro}
            </p>

            {/* Frosted Archive Search Bar + Command Palette Shortcut */}
            <div className="glass-panel rounded-sm p-3 sm:p-4 max-w-2xl space-y-2.5">
              <GlobalSearchBar />
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-archival">
                <span>
                  {metrics.catalogedRecordsTotal} cataloged records ·{" "}
                  {metrics.sourceRecordsCount} traceable sources ({metrics.earliestYear}–Present)
                </span>
                {onOpenCommandSearch ? (
                  <button
                    type="button"
                    onClick={onOpenCommandSearch}
                    className="hidden sm:inline-flex items-center gap-1 text-crimson-deep hover:underline"
                  >
                    <Command className="w-3 h-3" aria-hidden="true" />
                    <span>Quick Search (⌘K / Ctrl+K)</span>
                  </button>
                ) : null}
              </div>
            </div>

            {/* Primary Archival Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/timeline"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-crimson-deep text-gallery-white text-sm font-medium hover:bg-crimson-obsidian transition-colors shadow-museum-sm"
              >
                <History className="w-4 h-4" aria-hidden="true" />
                <span>{t.home.exploreTimeline}</span>
              </Link>
              <Link
                href="/legacy"
                className="glass-pill inline-flex items-center gap-2 px-5 py-2.5 rounded-sm text-sm font-medium"
              >
                <Database className="w-4 h-4 text-crimson-deep" aria-hidden="true" />
                <span>{t.home.browseLegacy}</span>
              </Link>
              <Link
                href="/methodology"
                className="inline-flex items-center gap-1.5 px-3 py-2.5 text-sm font-medium text-crimson-deep hover:text-crimson-obsidian underline underline-offset-4"
              >
                <span>{t.home.readMethodology}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>

          {/* Layer 2: Framed Authenticated Archival Portrait (Counter-Drift) */}
          <motion.div
            style={{ y: portraitY }}
            className="lg:col-span-5 xl:col-span-4 max-w-sm lg:max-w-none mx-auto w-full will-change-transform"
          >
            <figure className="glass-panel rounded-sm p-3 sm:p-3.5 shadow-museum-lg">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2px] bg-crimson-obsidian border border-stone-warm/60">
                {!portraitFailed ? (
                  <Image
                    src={portraitPhoto.src}
                    alt={locale === "ha" ? portraitPhoto.altHa : portraitPhoto.altEn}
                    fill
                    priority
                    sizes="(max-width: 768px) 92vw, 380px"
                    onError={() => setPortraitFailed(true)}
                    className="object-cover"
                    style={{ objectPosition: portraitPhoto.focalPoint ?? "50% 22%" }}
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-gallery-white">
                    <Landmark className="w-10 h-10 mb-3 opacity-80" aria-hidden="true" />
                    <p className="font-mono text-xs">{portraitPhoto.catalogId}</p>
                  </div>
                )}

                {/* Subtle archival framing rule */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-2.5 border border-gallery-white/25"
                />

                {/* Bottom Frosted Crimson Archival Plaque (Data-Driven Metadata Only) */}
                <div className="absolute inset-x-2.5 bottom-2.5 glass-crimson rounded-[2px] p-3 space-y-1">
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-widest text-gallery-white/85">
                    <span>{portraitPhoto.catalogId}</span>
                    <span>{metrics.earliestYear}–PRESENT</span>
                  </div>
                  <p className="font-serif text-sm font-semibold text-gallery-white leading-snug">
                    Sen. Rabiu Musa Kwankwaso
                  </p>
                  <p className="text-[11px] text-gallery-white/90 leading-snug">
                    {metrics.formalOfficesErasCount} Formal Public-Service Eras
                    Cataloged · Voice of America ({portraitPhoto.year})
                  </p>
                </div>
              </div>

              {/* Transparent Source Attribution Line */}
              <figcaption className="mt-2.5 pt-2 border-t border-stone-warm/60 flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono text-slate-archival">
                <span>{portraitPhoto.license}</span>
                <a
                  href={portraitPhoto.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-crimson-deep hover:underline"
                >
                  <span>Source Credit</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </figcaption>
            </figure>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
