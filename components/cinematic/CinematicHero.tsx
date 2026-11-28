"use client";

import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronDown, Clock, ShieldCheck } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import type { CuratedArchivePhoto } from "@/data/media";
import {
  ARCHIVE_EASE,
  useAdaptiveMotion,
} from "@/components/motion/MotionProvider";

export interface HeroMilestonePreview {
  year: string;
  label: string;
  href: string;
}

export function CinematicHero({
  backdropPhoto,
  portraitPhoto,
  milestones,
  verifiedRecordsCount,
  totalRecordsCount,
}: {
  backdropPhoto: CuratedArchivePhoto;
  portraitPhoto: CuratedArchivePhoto;
  milestones: HeroMilestonePreview[];
  verifiedRecordsCount: number;
  totalRecordsCount: number;
}) {
  const heroRef = useRef<HTMLElement>(null);
  const { shouldReduceMotion, allowParallax } = useAdaptiveMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const portraitY = useTransform(scrollYProgress, [0, 1], ["0%", "7%"]);

  return (
    <section
      ref={heroRef}
      aria-label="The Kwankwaso Legacy — Cinematic Introduction"
      className="relative min-h-[92vh] flex flex-col justify-between overflow-hidden surface-cinema border-b-2 border-brand-primary"
    >
      {/* Atmospheric Documentary Backdrop */}
      <motion.div
        style={allowParallax ? { y: bgY } : undefined}
        className="absolute inset-0 pointer-events-none select-none"
        aria-hidden="true"
      >
        <Image
          src={backdropPhoto.src}
          alt=""
          fill
          priority
          sizes="100vw"
          className={`object-cover opacity-30 ${
            shouldReduceMotion ? "" : "hero-slow-zoom"
          }`}
          style={{ objectPosition: backdropPhoto.focalPoint ?? "50% 42%" }}
        />
        {/* Deep Kwankwasiyya Burgundy-Charcoal Scrim */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#170509]/96 via-[#4b0917]/84 to-[#16080b]/76" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#160609] via-transparent to-[#160609]/70" />
      </motion.div>

      {/* Main Hero Composition (with generous top offset for fixed transparent navbar) */}
      <div className="relative z-10 max-w-archive mx-auto w-full px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 lg:pt-32 pb-12 flex-1 flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center w-full">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: ARCHIVE_EASE }}
              className="inline-flex flex-wrap items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-md"
            >
              <span
                className="w-2 h-2 rounded-full bg-brand-primary"
                aria-hidden="true"
              />
              <span className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-white">
                The Kwankwaso Legacy · Digital Historical Archive
              </span>
            </motion.div>

            <motion.h1
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.58, delay: 0.08, ease: ARCHIVE_EASE }}
              className="font-display text-hero-fluid font-bold text-white leading-[1.03] tracking-tight"
            >
              A Journey of Public Service.{" "}
              <span className="block italic font-semibold text-brand-light mt-1">
                A Legacy Documented.
              </span>
            </motion.h1>

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.16, ease: ARCHIVE_EASE }}
              className="text-base sm:text-lg text-white/85 max-w-2xl leading-relaxed"
            >
              Documenting the journey, 234 canonical projects and programmes, public
              programmes, legislative service, and primary historical evidence
              spanning decades of public service in Kano State and Nigeria.
            </motion.p>

            {/* Primary Kwankwasiyya Red & Secondary White CTAs */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.24, ease: ARCHIVE_EASE }}
              className="flex flex-wrap items-center gap-3.5 pt-2"
            >
              <Link
                href="/legacy"
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-sm bg-brand-primary hover:bg-brand-deep text-white text-sm font-semibold shadow-brand-md transition-all"
              >
                <span>Explore the Legacy</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/timeline"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-sm bg-white/12 hover:bg-white/20 text-white text-sm font-semibold border border-white/25 backdrop-blur-md transition-all"
              >
                <Clock className="w-4 h-4 text-brand-light" aria-hidden="true" />
                <span>Discover the Timeline</span>
              </Link>
            </motion.div>

            {/* Credibility Micro-Bar */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.52, delay: 0.32, ease: ARCHIVE_EASE }}
              className="pt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-white/75 border-t border-white/15"
            >
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck
                  className="w-4 h-4 text-brand-accent"
                  aria-hidden="true"
                />
                <span>
                  {verifiedRecordsCount} Verified · {totalRecordsCount}{" "}
                  Cataloged Archive Records
                </span>
              </span>
              <span>Non-Partisan Public History</span>
              <span>EN / Hausa Interface</span>
            </motion.div>
          </div>

          {/* Right Layered Editorial Portrait Composition */}
          <motion.div
            style={allowParallax ? { y: portraitY } : undefined}
            initial={
              shouldReduceMotion ? false : { opacity: 0, scale: 0.97, y: 18 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.68, delay: 0.14, ease: ARCHIVE_EASE }}
            className="lg:col-span-5 relative"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -top-3 -right-3 w-24 h-24 border-t-2 border-r-2 border-brand-primary pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -bottom-3 -left-3 w-24 h-24 border-b-2 border-l-2 border-brand-primary pointer-events-none"
              />

              <figure className="relative aspect-[4/5] w-full overflow-hidden rounded-sm border border-white/20 shadow-museum-lg bg-charcoal-deep">
                <Image
                  src={portraitPhoto.src}
                  alt={portraitPhoto.altEn}
                  fill
                  priority
                  sizes="(max-width: 1024px) 92vw, 460px"
                  className="object-cover"
                  style={{
                    objectPosition: portraitPhoto.focalPoint ?? "50% 30%",
                  }}
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#140609]/95 via-[#140609]/70 to-transparent p-4 sm:p-5 pt-16">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono uppercase tracking-wider text-brand-light">
                    <span>{portraitPhoto.catalogId}</span>
                    <span>{portraitPhoto.year}</span>
                  </div>
                  <figcaption className="text-xs text-white/90 mt-1 leading-snug">
                    Senator Rabiu Musa Kwankwaso beside the Flag of the Federal
                    Republic of Nigeria.{" "}
                    <span className="text-white/65">
                      {portraitPhoto.credit}.
                    </span>
                  </figcaption>
                </div>
              </figure>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Timeline Period Strip + Scroll Cue */}
      <div className="relative z-10 border-t border-white/12 bg-black/35 backdrop-blur-md">
        <div className="max-w-archive mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 overflow-x-auto hide-scrollbar py-0.5">
            <span className="font-sans text-xs font-semibold uppercase tracking-wider text-brand-light shrink-0">
              Key Periods:
            </span>
            {milestones.map((m) => (
              <Link
                key={m.href}
                href={m.href}
                className="group shrink-0 inline-flex items-center gap-2 px-3 py-1.5 rounded-sm bg-white/8 hover:bg-brand-primary border border-white/15 hover:border-brand-primary transition-colors text-xs"
              >
                <span className="font-mono text-[11px] font-semibold text-brand-light group-hover:text-white">
                  {m.year}
                </span>
                <span className="text-white/90 group-hover:text-white font-medium">
                  {m.label}
                </span>
              </Link>
            ))}
          </div>

          <a
            href="#legacy-at-a-glance"
            className="hidden md:inline-flex items-center gap-1.5 font-sans text-xs font-semibold text-white/75 hover:text-white shrink-0 transition-colors"
          >
            <span>Scroll to Explore</span>
            <ChevronDown
              className="w-4 h-4 text-brand-accent"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
