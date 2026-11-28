"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Landmark } from "lucide-react";
import { motion } from "framer-motion";
import type { EraChapter } from "@/types/archive";
import type { CuratedArchivePhoto } from "@/data/media";
import { ARCHIVE_EASE, useAdaptiveMotion } from "@/components/motion/MotionProvider";
import { VerificationBadge } from "@/components/archive/ArchivalBadges";

export function HistoricalChapterCard({
  era,
  photo,
  recordCount,
  sourceCount,
  variant = "standard",
  index = 0,
}: {
  era: EraChapter;
  photo: CuratedArchivePhoto | null;
  recordCount: number;
  sourceCount: number;
  variant?: "hero-wide" | "tall" | "standard";
  index?: number;
}) {
  const { shouldReduceMotion } = useAdaptiveMotion();
  const href = era.isFormalPublicOffice ? `/eras/${era.slug}` : "/eras/post-office";

  const heightClass =
    variant === "hero-wide"
      ? "min-h-[340px] sm:min-h-[410px] lg:col-span-7"
      : variant === "tall"
      ? "min-h-[340px] sm:min-h-[410px] lg:col-span-5"
      : "min-h-[290px] sm:min-h-[320px] lg:col-span-4";

  return (
    <motion.article
      initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.5,
        delay: Math.min(index * 0.06, 0.3),
        ease: ARCHIVE_EASE,
      }}
      className={`group relative overflow-hidden rounded-sm border border-gold/25 bg-charcoal-deep shadow-museum-md hover:border-gold/65 transition-all ${heightClass}`}
    >
      {/* Background Photo or Architectural Crimson Canvas */}
      {photo ? (
        <Image
          src={photo.src}
          alt={photo.altEn}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 opacity-75 group-hover:opacity-85"
          style={{ objectPosition: photo.focalPoint ?? "50% 40%" }}
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 surface-burgundy-cinema opacity-95"
        >
          <div className="absolute right-6 top-6 opacity-15">
            <Landmark className="w-24 h-24 text-gold-light" />
          </div>
        </div>
      )}

      {/* Deep Cinematic Gradient Scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#0b0809]/96 via-[#160a0d]/72 to-[#0b0809]/25 group-hover:via-[#1d090e]/65 transition-colors"
      />

      {/* Clickable Full-Card Editorial Overlay */}
      <Link
        href={href}
        className="relative z-10 h-full p-6 sm:p-7 flex flex-col justify-between gap-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] px-2.5 py-1 rounded-[2px] bg-charcoal/80 border border-gold/40 text-gold-light backdrop-blur-sm font-semibold">
            Era {era.eraNumber} · {era.startDate.displayEn} –{" "}
            {era.endDate.displayEn}
          </span>
          <VerificationBadge status={era.verificationStatus} compact />
        </div>

        <div className="space-y-3">
          {!era.isFormalPublicOffice ? (
            <p className="font-mono text-[10px] uppercase tracking-widest text-[#F5D2A8]">
              Post-Office Public Activity · Separately Documented
            </p>
          ) : (
            <p className="font-mono text-[10px] uppercase tracking-widest text-gold-light/90">
              {era.institution}
            </p>
          )}
          <h3 className="font-display text-2xl sm:text-3xl font-semibold text-ivory leading-tight group-hover:text-gold-light transition-colors">
            {era.title}
          </h3>
          <p className="text-xs sm:text-sm text-ivory/78 leading-relaxed line-clamp-3 max-w-xl">
            {era.shortDescription}
          </p>

          <div className="pt-3 border-t border-ivory/15 flex items-center justify-between gap-3">
            <span className="font-mono text-[11px] text-ivory/65">
              {recordCount} records · {sourceCount} sources
            </span>
            <span className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-gold-light group-hover:translate-x-0.5 transition-transform">
              <span>Explore Chapter</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
