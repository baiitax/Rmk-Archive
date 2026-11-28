"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink, Landmark, ShieldAlert } from "lucide-react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import type { EraChapter } from "@/types/archive";
import type { CuratedArchivePhoto } from "@/data/media";
import { useLanguage } from "@/lib/i18n/context";
import {
  CatalogIdBadge,
  DatePrecisionTag,
  VerificationBadge,
} from "@/components/archive/ArchivalBadges";
import { ARCHIVE_EASE, ARCHIVE_SPRING, useAdaptiveMotion } from "./MotionProvider";

/**
 * Reusable Data-Driven Cinematic Era Chapter Banner (Section 6.3)
 *
 * Serves all 8 formal eras plus the post-2019 non-office section from a single
 * data-driven component. Renders authenticated photography where cleared (with
 * 0.4x scroll parallax and restrained 1.1 → 1.0 settle), or a dignified Obsidian
 * Crimson archival exhibition plate where photography is pending rights clearance.
 */
export function ParallaxEraBanner({
  era,
  photo,
}: {
  era: EraChapter;
  photo: CuratedArchivePhoto | null;
}) {
  const { locale } = useLanguage();
  const bannerRef = useRef<HTMLElement>(null);
  const [imgError, setImgError] = useState(false);
  const { prefersReduced, isTouchOrCompact } = useAdaptiveMotion();

  const { scrollYProgress } = useScroll({
    target: bannerRef,
    offset: ["start start", "end start"],
  });

  const smooth = useSpring(scrollYProgress, ARCHIVE_SPRING);
  const enableParallax = !prefersReduced && !isTouchOrCompact;
  const bgY = useTransform(
    smooth,
    [0, 1],
    enableParallax ? ["0%", "22%"] : ["0%", "0%"]
  );

  const hasPhoto = Boolean(photo && !imgError);

  return (
    <section
      ref={bannerRef}
      aria-labelledby="era-banner-heading"
      className="relative overflow-hidden bg-crimson-obsidian text-gallery-white border-b border-stone-warm/60 min-h-[24rem] lg:min-h-[54vh] flex flex-col justify-between"
    >
      {/* Background Photographic / Architectural Exhibition Layer */}
      <motion.div
        aria-hidden="true"
        style={{ y: bgY }}
        initial={prefersReduced ? false : { scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.9, ease: ARCHIVE_EASE }}
        className="pointer-events-none absolute inset-0 -top-10 -bottom-10 z-0 will-change-transform"
      >
        {hasPhoto && photo ? (
          <Image
            src={photo.src}
            alt=""
            fill
            priority
            sizes="100vw"
            onError={() => setImgError(true)}
            className="object-cover opacity-55 saturate-[0.75]"
            style={{ objectPosition: photo.focalPoint ?? "50% 45%" }}
          />
        ) : (
          /* Subtle geometric architectural engraving pattern for eras without cleared photos */
          <div
            className="w-full h-full opacity-35"
            style={{
              backgroundImage:
                "radial-gradient(circle at 20% 25%, rgba(185, 28, 28, 0.45) 0%, transparent 55%), radial-gradient(circle at 80% 70%, rgba(166, 131, 75, 0.22) 0%, transparent 50%), linear-gradient(135deg, #4A080B 0%, #2A0507 100%)",
            }}
          />
        )}

        {/* Deep Crimson-to-Obsidian Bottom Editorial Gradient for WCAG AA+ Contrast */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(74, 8, 11, 0.62) 0%, rgba(74, 8, 11, 0.50) 38%, rgba(42, 5, 7, 0.92) 100%)",
          }}
        />
      </motion.div>

      {/* Top Breadcrumb Bar */}
      <div className="relative z-10 max-w-archive w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <nav
          aria-label="Breadcrumb"
          className="text-xs font-mono text-gallery-white/80"
        >
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="hover:text-gallery-white underline-offset-4 hover:underline">
                Archive
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/eras" className="hover:text-gallery-white underline-offset-4 hover:underline">
                Eras
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-gallery-white font-semibold">{era.catalogId}</li>
          </ol>
        </nav>
      </div>

      {/* Bottom Frosted Crimson Chapter Plaque */}
      <div className="relative z-10 max-w-archive w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-8 glass-crimson rounded-sm p-5 sm:p-7 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-gallery-white bg-crimson/90 px-2.5 py-0.5 rounded-[2px]">
                {era.isFormalPublicOffice
                  ? `ERA ${era.eraNumber} · FORMAL PUBLIC SERVICE`
                  : "POST-OFFICE PUBLIC ACTIVITIES · NON-OFFICE"}
              </span>
              <span className="font-mono text-xs px-2 py-0.5 rounded-[2px] bg-gallery-white/15 border border-gallery-white/25 text-gallery-white">
                {era.startDate.displayEn} — {era.endDate.displayEn}
              </span>
              <CatalogIdBadge catalogId={era.catalogId} />
            </div>

            <h1
              id="era-banner-heading"
              className="font-serif text-2xl sm:text-4xl lg:text-[2.6rem] font-bold text-gallery-white leading-[1.15]"
            >
              {locale === "ha" ? era.titleHa : era.title}
            </h1>

            <p className="text-sm sm:text-base text-gallery-white/90 leading-relaxed max-w-2xl">
              {locale === "ha" ? era.shortDescriptionHa : era.shortDescription}
            </p>

            <div className="pt-2 border-t border-gallery-white/20 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-mono text-gallery-white/90">
              <span>
                <strong className="text-gallery-white/70">Office:</strong>{" "}
                {locale === "ha" ? era.officialPositionHa : era.officialPosition}
              </span>
              <span>
                <strong className="text-gallery-white/70">Institution:</strong>{" "}
                {era.institution}
              </span>
              <span>
                <strong className="text-gallery-white/70">Scope:</strong>{" "}
                {era.scope}
              </span>
            </div>

            {!era.isFormalPublicOffice ? (
              <div className="bg-gallery-white/10 border border-gallery-white/25 rounded-sm p-3 text-xs text-gallery-white/95 flex items-start gap-2">
                <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <p>
                  <strong>Institutional Boundary Notice:</strong> Documents
                  post-office political and civic activities since June 2019;
                  distinct from constitutional or appointed public office.
                </p>
              </div>
            ) : null}
          </div>

          {/* Right Archival Status & Photo Provenance Card */}
          <div className="lg:col-span-4 glass-crimson rounded-sm p-4 sm:p-5 space-y-3 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-gallery-white/20">
              <span className="font-mono text-[10px] uppercase tracking-widest text-gallery-white/80">
                Verification &amp; Precision
              </span>
              <VerificationBadge status={era.verificationStatus} compact />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <DatePrecisionTag precision={era.startDate.precision} />
              <span className="font-mono text-[11px] text-gallery-white/85">
                Start / End Verified Separately
              </span>
            </div>

            <div className="pt-2 border-t border-gallery-white/20 space-y-1 text-[11px] text-gallery-white/90">
              {hasPhoto && photo ? (
                <>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-gallery-white/70">
                    Banner Photograph · {photo.catalogId} ({photo.year})
                  </p>
                  <p className="leading-relaxed">
                    {locale === "ha" ? photo.captionHa : photo.captionEn}
                  </p>
                  <a
                    href={photo.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-[10px] text-gallery-white underline underline-offset-2 pt-0.5"
                  >
                    <span>
                      {photo.credit} · {photo.license}
                    </span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                </>
              ) : (
                <div className="flex items-start gap-2">
                  <Landmark className="w-4 h-4 shrink-0 mt-0.5 text-gallery-white/80" aria-hidden="true" />
                  <p className="leading-relaxed text-gallery-white/85">
                    <strong>Archival Visual Note:</strong> Neutral exhibition
                    backdrop displayed. Period photography for this era awaits
                    primary source and copyright clearance.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
