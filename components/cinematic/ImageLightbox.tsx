"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  MapPin,
  Shield,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import type { CuratedArchivePhoto } from "@/data/media";
import { ARCHIVE_EASE, useAdaptiveMotion } from "@/components/motion/MotionProvider";
import { VerificationBadge } from "@/components/archive/ArchivalBadges";

export interface LightboxGalleryItem {
  id: string;
  photo: CuratedArchivePhoto;
  relatedHref?: string;
  relatedLabel?: string;
}

export function ImageLightbox({
  items,
  activeIndex,
  onClose,
  onNavigate,
}: {
  items: LightboxGalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}) {
  const { shouldReduceMotion } = useAdaptiveMotion();
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const current = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight")
        onNavigate((activeIndex + 1) % items.length);
      if (e.key === "ArrowLeft")
        onNavigate((activeIndex - 1 + items.length) % items.length);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, activeIndex, items.length, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {isOpen && current && activeIndex !== null ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Archival photograph viewer: ${current.photo.catalogId}`}
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: ARCHIVE_EASE }}
          className="fixed inset-0 z-50 bg-charcoal-deep/95 backdrop-blur-xl flex flex-col"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between px-4 sm:px-8 py-4 border-b border-ivory/12 text-ivory">
            <div className="flex items-center gap-3 font-mono text-xs">
              <span className="text-gold-light font-semibold">
                {current.photo.catalogId}
              </span>
              <span className="text-ivory/50">
                {activeIndex + 1} / {items.length}
              </span>
              <span className="hidden sm:inline">
                <VerificationBadge
                  status={current.photo.verificationStatus}
                  compact
                />
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close photograph viewer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-ivory/10 hover:bg-crimson-deep text-ivory text-xs font-mono transition-colors"
            >
              <span>Close</span>
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* Center Image Stage + Metadata Sidebar */}
          <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 overflow-y-auto lg:overflow-hidden">
            {/* Image Viewport */}
            <div className="lg:col-span-8 relative flex items-center justify-center p-4 sm:p-8 min-h-[340px] bg-black/40">
              <button
                type="button"
                onClick={() =>
                  onNavigate((activeIndex - 1 + items.length) % items.length)
                }
                aria-label="Previous photograph"
                className="absolute left-3 sm:left-5 z-10 p-2.5 rounded-full bg-charcoal/85 hover:bg-crimson-deep text-ivory border border-gold/35 transition-colors"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>

              <div className="relative w-full h-[55vh] lg:h-[75vh] max-w-4xl">
                <Image
                  src={current.photo.src}
                  alt={current.photo.altEn}
                  fill
                  sizes="(max-width: 1024px) 95vw, 66vw"
                  className="object-contain"
                />
              </div>

              <button
                type="button"
                onClick={() => onNavigate((activeIndex + 1) % items.length)}
                aria-label="Next photograph"
                className="absolute right-3 sm:right-5 z-10 p-2.5 rounded-full bg-charcoal/85 hover:bg-crimson-deep text-ivory border border-gold/35 transition-colors"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Metadata Drawer */}
            <aside className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-ivory/12 bg-charcoal p-6 sm:p-8 flex flex-col justify-between gap-6 overflow-y-auto text-ivory">
              <div className="space-y-5">
                <div className="space-y-2">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-gold-light">
                    Archival Photographic Record
                  </p>
                  <p className="font-display text-2xl font-semibold text-ivory leading-snug">
                    {current.photo.captionEn}
                  </p>
                  <p className="text-xs text-ivory/65 leading-relaxed">
                    <strong>Hausa:</strong> {current.photo.captionHa}
                  </p>
                </div>

                <dl className="space-y-3 pt-4 border-t border-ivory/12 text-xs">
                  <div className="flex items-start gap-2.5">
                    <Calendar
                      className="w-4 h-4 text-gold-light shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-mono text-[10px] uppercase text-ivory/50">
                        Capture Date
                      </dt>
                      <dd className="text-ivory/90 mt-0.5">{current.photo.year}</dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <MapPin
                      className="w-4 h-4 text-gold-light shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-mono text-[10px] uppercase text-ivory/50">
                        Location
                      </dt>
                      <dd className="text-ivory/90 mt-0.5">
                        {current.photo.location}
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Shield
                      className="w-4 h-4 text-gold-light shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-mono text-[10px] uppercase text-ivory/50">
                        Source &amp; Usage License
                      </dt>
                      <dd className="text-ivory/90 mt-0.5">
                        {current.photo.credit}
                      </dd>
                      <dd className="text-ivory/60 text-[11px] mt-0.5">
                        {current.photo.license}
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>

              <div className="pt-4 border-t border-ivory/12 flex flex-col gap-2.5">
                <Link
                  href={`/visual-archive/${current.id}`}
                  onClick={onClose}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-sm bg-crimson-deep hover:bg-crimson text-ivory text-xs font-mono uppercase tracking-wider border border-gold/35 transition-colors"
                >
                  <span>Full Media Provenance Record</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-gold-light" aria-hidden="true" />
                </Link>
                {current.relatedHref ? (
                  <Link
                    href={current.relatedHref}
                    onClick={onClose}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-sm bg-ivory/10 hover:bg-ivory/18 text-ivory text-xs font-mono transition-colors"
                  >
                    <span>{current.relatedLabel ?? "Open Related Chapter"}</span>
                  </Link>
                ) : null}
                {current.photo.sourceUrl ? (
                  <a
                    href={current.photo.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 text-[11px] font-mono text-gold-light hover:underline pt-1"
                  >
                    <span>Inspect External Source Repository</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </aside>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
