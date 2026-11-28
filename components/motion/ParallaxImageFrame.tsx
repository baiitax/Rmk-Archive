"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { ExternalLink, Landmark } from "lucide-react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import type { CuratedArchivePhoto } from "@/data/media";
import { useLanguage } from "@/lib/i18n/context";
import { ARCHIVE_SPRING, useAdaptiveMotion } from "./MotionProvider";

/**
 * Reusable Archival Parallax Image Frame (Section 6.2 & Section 8)
 *
 * - Fixed aspect-ratio container with strict overflow-hidden (zero CLS).
 * - Inner overscan scale (1.14) with bounded vertical parallax (-7% to +7%).
 * - Disables or attenuates parallax on touch/mobile & reduced-motion devices.
 * - Renders ONLY verified metadata (Year, Location, Description, Source Credit).
 * - Displays an institutional neutral archival plate when no cleared photo exists.
 */
export function ParallaxImageFrame({
  photo,
  aspectClass = "aspect-[16/10]",
  priority = false,
  sizes = "(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 600px",
  placeholderCatalogId,
  placeholderTitle,
  placeholderSubtitle,
  showCaption = true,
  className = "",
}: {
  photo: CuratedArchivePhoto | null;
  aspectClass?: string;
  priority?: boolean;
  sizes?: string;
  placeholderCatalogId?: string;
  placeholderTitle?: string;
  placeholderSubtitle?: string;
  showCaption?: boolean;
  className?: string;
}) {
  const { locale } = useLanguage();
  const frameRef = useRef<HTMLDivElement>(null);
  const [imgError, setImgError] = useState(false);
  const { prefersReduced, isTouchOrCompact } = useAdaptiveMotion();

  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, ARCHIVE_SPRING);
  const travel = prefersReduced ? 0 : isTouchOrCompact ? 0 : 7;
  const y = useTransform(smoothProgress, [0, 1], [`-${travel}%`, `${travel}%`]);

  const showPhoto = Boolean(photo && !imgError);

  return (
    <figure className={`glass-panel rounded-sm p-2.5 sm:p-3 ${className}`}>
      <div
        ref={frameRef}
        className={`relative w-full ${aspectClass} overflow-hidden rounded-[2px] bg-parchment border border-stone-warm/70`}
      >
        {showPhoto && photo ? (
          <motion.div
            style={
              prefersReduced || isTouchOrCompact
                ? undefined
                : { y, scale: 1.14 }
            }
            className="relative w-full h-full will-change-transform"
          >
            <Image
              src={photo.src}
              alt={locale === "ha" ? photo.altHa : photo.altEn}
              fill
              priority={priority}
              sizes={sizes}
              onError={() => setImgError(true)}
              className="object-cover transition-transform duration-500"
              style={{ objectPosition: photo.focalPoint ?? "50% 45%" }}
            />
            {/* Subtle warm museum vignette */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-crimson-obsidian/55 via-transparent to-crimson-obsidian/10"
            />
          </motion.div>
        ) : (
          /* Neutral Institutional Archival Plate (Never Fabricates Photography) */
          <div className="relative w-full h-full bg-gradient-to-br from-[#F4EFEA] via-[#EBE4E2] to-[#E2D9D7] flex flex-col items-center justify-center p-6 text-center">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-3 border border-crimson/20"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 border border-stone-warm/80"
            />
            <div className="w-12 h-12 rounded-sm bg-crimson-obsidian/90 text-gallery-white inline-flex items-center justify-center mb-3 border border-gold/50">
              <Landmark className="w-6 h-6" aria-hidden="true" />
            </div>
            {placeholderCatalogId ? (
              <span className="font-mono text-[10px] uppercase tracking-widest text-crimson-deep font-semibold">
                {placeholderCatalogId}
              </span>
            ) : null}
            <p className="font-serif text-base font-semibold text-ink mt-1 max-w-[28ch]">
              {placeholderTitle ??
                (locale === "ha"
                  ? "Hoton Tarihi Yana Jiran Tantancewa"
                  : "Archival Photograph Pending Rights Clearance")}
            </p>
            <p className="text-xs text-slate-archival mt-1.5 max-w-[34ch] leading-relaxed">
              {placeholderSubtitle ??
                (locale === "ha"
                  ? "Ba a amfani da hotunan kirkira a matsayin sahihin hoton tarihi."
                  : "No synthetic imagery is substituted for historical photography. Authenticated visual holdings will be published upon provenance clearance.")}
            </p>
          </div>
        )}

        {/* Top-left Catalog Plaque on Authenticated Photographs */}
        {showPhoto && photo ? (
          <div className="absolute top-2.5 left-2.5 glass-crimson px-2.5 py-1 rounded-[2px] flex items-center gap-2 text-[10px] font-mono tracking-wider">
            <span>{photo.catalogId}</span>
            <span className="opacity-50" aria-hidden="true">
              ·
            </span>
            <span>{photo.year}</span>
          </div>
        ) : null}
      </div>

      {/* Archival Metadata Caption (Displays ONLY verified metadata) */}
      {showCaption ? (
        <figcaption className="mt-3 pt-2.5 border-t border-stone-warm/60 space-y-1.5 text-xs">
          {showPhoto && photo ? (
            <>
              <p className="text-ink/90 leading-relaxed">
                {locale === "ha" ? photo.captionHa : photo.captionEn}
              </p>
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-[11px] font-mono text-slate-archival pt-0.5">
                <span>
                  {photo.year} · {photo.location}
                </span>
                <a
                  href={photo.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-crimson-deep hover:underline"
                >
                  <span>
                    {photo.credit} ({photo.license})
                  </span>
                  <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-archival">
              <span className="inline-flex items-center gap-1.5">
                <Landmark className="w-3.5 h-3.5 text-crimson-deep" aria-hidden="true" />
                <span>PROVENANCE PROTOCOL · NO FABRICATED IMAGERY</span>
              </span>
              <span>RIGHTS CLEARANCE PENDING</span>
            </div>
          )}
        </figcaption>
      ) : null}
    </figure>
  );
}
