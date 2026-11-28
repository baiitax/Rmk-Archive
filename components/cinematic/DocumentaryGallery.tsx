"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Expand, MapPin } from "lucide-react";
import { motion } from "framer-motion";
import type { MediaGalleryCategory } from "@/data/media";
import { ARCHIVE_EASE, useAdaptiveMotion } from "@/components/motion/MotionProvider";
import { AnimatedSectionHeading } from "./AnimatedSectionHeading";
import { ImageLightbox, type LightboxGalleryItem } from "./ImageLightbox";

const GALLERY_FILTERS: { id: "all" | MediaGalleryCategory; label: string }[] = [
  { id: "all", label: "All Holdings" },
  { id: "portraits", label: "Official & Formal Portraits" },
  { id: "infrastructure", label: "Infrastructure & Landmarks" },
  { id: "engagement", label: "Public Engagement" },
  { id: "speeches", label: "Speeches & Broadcasts" },
];

export function DocumentaryGallery({
  items,
  maxPreview,
  showHeading = true,
}: {
  items: LightboxGalleryItem[];
  maxPreview?: number;
  showHeading?: boolean;
}) {
  const [category, setCategory] = useState<"all" | MediaGalleryCategory>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const { shouldReduceMotion } = useAdaptiveMotion();

  const filtered = useMemo(() => {
    const list =
      category === "all"
        ? items
        : items.filter((i) => i.photo.category === category);
    return maxPreview ? list.slice(0, maxPreview) : list;
  }, [items, category, maxPreview]);

  return (
    <section
      aria-labelledby="documentary-gallery-heading"
      className="py-16 sm:py-24 surface-cinema border-b border-gold/20"
    >
      <div className="max-w-archive mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {showHeading ? (
          <AnimatedSectionHeading
            id="documentary-gallery-heading"
            theme="dark"
            eyebrow="Curated Photography & Visual Evidence"
            title="Historical Photography & Documentary Archive"
            description="Browse authentic public-service photographs, landmarks, civic engagements, and televised interviews. Select any frame for full-screen inspection with keyboard navigation, source credit, and provenance metadata."
            action={
              maxPreview ? (
                <Link
                  href="/visual-archive"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-ivory/10 hover:bg-crimson-deep text-ivory text-xs font-mono uppercase tracking-wider border border-gold/35 transition-colors"
                >
                  <span>Full Visual Archive ({items.length})</span>
                  <ArrowRight className="w-3.5 h-3.5 text-gold-light" aria-hidden="true" />
                </Link>
              ) : undefined
            }
          />
        ) : null}

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter visual archive by category"
          className="flex flex-wrap items-center gap-2"
        >
          {GALLERY_FILTERS.map((f) => {
            const active = category === f.id;
            const count =
              f.id === "all"
                ? items.length
                : items.filter((i) => i.photo.category === f.id).length;
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(f.id)}
                className={`px-3.5 py-2 rounded-sm font-mono text-[11px] uppercase tracking-wider border transition-colors ${
                  active
                    ? "bg-crimson-deep text-ivory border-gold/55 font-semibold"
                    : "bg-ivory/5 text-ivory/75 border-ivory/15 hover:border-gold/40 hover:text-ivory"
                }`}
              >
                {f.label} ({count})
              </button>
            );
          })}
        </div>

        {/* Asymmetric Editorial Masonry Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4">
          {filtered.map((item, idx) => {
            const isLandscape = item.photo.width > item.photo.height;
            const spanClass =
              idx === 0
                ? "lg:col-span-6 aspect-[16/10]"
                : idx === 1 || idx === 2
                ? "lg:col-span-3 aspect-[4/5]"
                : isLandscape
                ? "lg:col-span-6 aspect-[16/10]"
                : "lg:col-span-4 aspect-[4/5]";

            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.45,
                  delay: Math.min(idx * 0.04, 0.24),
                  ease: ARCHIVE_EASE,
                }}
                className={`group relative overflow-hidden rounded-sm border border-gold/25 hover:border-gold/70 bg-charcoal-deep text-left focus-visible:ring-2 focus-visible:ring-gold ${spanClass}`}
              >
                <Image
                  src={item.photo.src}
                  alt={item.photo.altEn}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 45vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  style={{
                    objectPosition: item.photo.focalPoint ?? "50% 35%",
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-deep/92 via-charcoal-deep/25 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />

                <div className="absolute top-3 right-3 p-2 rounded-sm bg-charcoal-deep/75 border border-gold/35 text-gold-light opacity-85 group-hover:opacity-100 group-hover:bg-crimson-deep transition-all">
                  <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                </div>

                <div className="absolute inset-x-0 bottom-0 p-4 space-y-1">
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider text-gold-light">
                    <span>{item.photo.catalogId}</span>
                    <span className="truncate">{item.photo.year}</span>
                  </div>
                  <p className="text-xs sm:text-sm font-medium text-ivory leading-snug line-clamp-2">
                    {item.photo.captionEn}
                  </p>
                  <p className="font-mono text-[10px] text-ivory/65 inline-flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-gold" aria-hidden="true" />
                    <span className="truncate">{item.photo.location}</span>
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      <ImageLightbox
        items={filtered}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(next) => setLightboxIndex(next)}
      />
    </section>
  );
}
