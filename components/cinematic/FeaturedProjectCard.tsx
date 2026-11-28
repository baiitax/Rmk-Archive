"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  Building2,
  CloudRain,
  Coins,
  Droplets,
  Factory,
  GraduationCap,
  HandHeart,
  HeartPulse,
  Home,
  Landmark,
  MapPin,
  Route,
  Shield,
  Sprout,
  Store,
  TreePine,
  Trophy,
  Users,
  Zap,
} from "lucide-react";
import { motion } from "framer-motion";
import type { LegacyProject, ProjectSector } from "@/types/archive";
import type { CuratedArchivePhoto } from "@/data/media";
import { ARCHIVE_EASE, useAdaptiveMotion } from "@/components/motion/MotionProvider";
import { VerificationBadge } from "@/components/archive/ArchivalBadges";
import { PROJECT_LIFECYCLE_STAGES } from "@/lib/archive/constants";

/**
 * Sector-specific restrained editorial visual treatment when an authentic
 * site photograph has not yet been cleared (Section 6: Missing-Image Handling).
 * Never substitutes fabricated imagery or unrelated stock photographs.
 */
export function getSectorVisualMeta(sector: ProjectSector) {
  switch (sector) {
    case "Education":
      return {
        icon: GraduationCap,
        gradient: "from-[#2A0E16] via-[#4A131E] to-[#1A1315]",
        accent: "text-gold-light",
      };
    case "Healthcare and Public Health":
      return {
        icon: HeartPulse,
        gradient: "from-[#16231D] via-[#263C31] to-[#121614]",
        accent: "text-[#BFE3CB]",
      };
    case "Roads and Transportation":
      return {
        icon: Route,
        gradient: "from-[#1A1618] via-[#3A1419] to-[#131011]",
        accent: "text-gold-light",
      };
    case "Water Supply and Sanitation":
      return {
        icon: Droplets,
        gradient: "from-[#132030] via-[#203854] to-[#10151C]",
        accent: "text-[#BBD5F2]",
      };
    case "Drainage and Flood Control":
      return {
        icon: CloudRain,
        gradient: "from-[#14222D] via-[#213B4F] to-[#11161C]",
        accent: "text-[#BBD5F2]",
      };
    case "Agriculture and Rural Development":
      return {
        icon: Sprout,
        gradient: "from-[#1C2618] via-[#2D3E25] to-[#131711]",
        accent: "text-[#CFE3BC]",
      };
    case "Housing and Urban Development":
      return {
        icon: Home,
        gradient: "from-[#1E1718] via-[#3D1419] to-[#120F10]",
        accent: "text-gold-light",
      };
    case "Markets and Commerce":
      return {
        icon: Store,
        gradient: "from-[#291912] via-[#46291A] to-[#17110F]",
        accent: "text-[#F2CFA4]",
      };
    case "Youth Development and Empowerment":
    case "Women Development and Empowerment":
      return {
        icon: Users,
        gradient: "from-[#2D1A12] via-[#4C2A1A] to-[#181210]",
        accent: "text-[#F2CFA4]",
      };
    case "Sports and Recreation":
      return {
        icon: Trophy,
        gradient: "from-[#271C11] via-[#45311A] to-[#16120D]",
        accent: "text-gold-light",
      };
    case "Security and Public Safety":
      return {
        icon: Shield,
        gradient: "from-[#1C1420] via-[#3A1320] to-[#131015]",
        accent: "text-gold-light",
      };
    case "Public Administration and Government Institutions":
      return {
        icon: Landmark,
        gradient: "from-[#1C1420] via-[#3A1320] to-[#131015]",
        accent: "text-gold-light",
      };
    case "Community Development":
    case "Religious and Community Institutions":
      return {
        icon: Building2,
        gradient: "from-[#1E1718] via-[#3D1419] to-[#120F10]",
        accent: "text-gold-light",
      };
    case "Environment and Sanitation":
      return {
        icon: TreePine,
        gradient: "from-[#15241B] via-[#233D2D] to-[#101713]",
        accent: "text-[#BFE3CB]",
      };
    case "Energy and Electricity":
      return {
        icon: Zap,
        gradient: "from-[#261E10] via-[#443518] to-[#16130C]",
        accent: "text-gold-light",
      };
    case "Industrial and Economic Development":
      return {
        icon: Factory,
        gradient: "from-[#1B181C] via-[#342630] to-[#131014]",
        accent: "text-gold-light",
      };
    case "Social Welfare and Poverty Reduction":
      return {
        icon: HandHeart,
        gradient: "from-[#2D1A12] via-[#4C2A1A] to-[#181210]",
        accent: "text-[#F2CFA4]",
      };
    default:
      return {
        icon: Building2,
        gradient: "from-[#1E1718] via-[#3D1419] to-[#120F10]",
        accent: "text-gold-light",
      };
  }
}

export function FeaturedProjectCard({
  project,
  photo,
  featured = false,
  index = 0,
}: {
  project: LegacyProject;
  photo: CuratedArchivePhoto | null;
  featured?: boolean;
  index?: number;
}) {
  const { shouldReduceMotion } = useAdaptiveMotion();
  const sectorMeta = getSectorVisualMeta(project.sector);
  const SectorIcon = sectorMeta.icon;
  const documentedFinance = project.financialRecords[0];
  const latestStage =
    project.lifecycleEvents[project.lifecycleEvents.length - 1]?.stage ??
    "Announced";
  const stageIndex = Math.max(
    1,
    PROJECT_LIFECYCLE_STAGES.find((s) => s.stage === latestStage)?.order ?? 1
  );

  return (
    <motion.article
      layout
      initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.44,
        delay: Math.min(index * 0.05, 0.25),
        ease: ARCHIVE_EASE,
      }}
      className={`group flex flex-col bg-gallery-white rounded-sm overflow-hidden border border-stone-warm/80 hover:border-crimson/55 shadow-museum-sm hover:shadow-museum-md transition-all hover:-translate-y-1 ${
        featured ? "lg:col-span-2" : ""
      }`}
    >
      {/* Top Visual Media Header (Photo OR Restrained Sector Visual Plate) */}
      <Link
        href={`/legacy/${project.id}`}
        className={`relative block overflow-hidden ${
          featured ? "aspect-[16/9]" : "aspect-[16/10]"
        } bg-charcoal`}
      >
        {photo ? (
          <>
            <Image
              src={photo.src}
              alt={photo.altEn}
              fill
              sizes={featured ? "(max-width: 1024px) 100vw, 66vw" : "(max-width: 768px) 100vw, 33vw"}
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              style={{ objectPosition: photo.focalPoint ?? "50% 45%" }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal-deep/85 via-charcoal-deep/20 to-transparent" />
          </>
        ) : (
          <div
            className={`absolute inset-0 bg-gradient-to-br ${sectorMeta.gradient} p-6 flex flex-col justify-between`}
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ivory/65">
                {project.catalogId}
              </span>
              <span className="font-mono text-[10px] px-2 py-0.5 rounded-[2px] bg-ivory/10 text-ivory/80 border border-ivory/15">
                Site Photo Pending
              </span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-sm bg-ivory/10 border border-gold/30 flex items-center justify-center shrink-0">
                <SectorIcon
                  className={`w-6 h-6 ${sectorMeta.accent}`}
                  aria-hidden="true"
                />
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-gold-light">
                  {project.sector}
                </p>
                <p className="text-xs text-ivory/75">{project.administration}</p>
              </div>
            </div>
          </div>
        )}

        {/* Top-Left Category Badge */}
        <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5">
          <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-[2px] bg-charcoal-deep/85 text-gold-light border border-gold/35 backdrop-blur-sm">
            {project.sector}
          </span>
        </div>

        {/* Bottom Overlay Metadata */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 text-[11px] font-mono text-ivory/90">
          <span className="inline-flex items-center gap-1 bg-charcoal-deep/75 backdrop-blur-sm px-2 py-0.5 rounded-[2px]">
            <MapPin className="w-3 h-3 text-gold-light" aria-hidden="true" />
            <span className="truncate max-w-[200px]">{project.lga}</span>
          </span>
          <span className="bg-charcoal-deep/75 backdrop-blur-sm px-2 py-0.5 rounded-[2px] text-gold-light">
            {project.administration}
          </span>
        </div>
      </Link>

      {/* Body Content */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[11px] text-crimson-deep font-semibold">
              {project.catalogId}
            </span>
            <VerificationBadge status={project.verificationStatus} compact />
          </div>

          <h3 className="font-display text-xl sm:text-2xl font-semibold text-ink leading-snug group-hover:text-crimson-deep transition-colors">
            <Link href={`/legacy/${project.id}`}>{project.title}</Link>
          </h3>

          <p className="text-xs sm:text-sm text-slate-archival leading-relaxed line-clamp-3">
            {project.shortSummary}
          </p>
        </div>

        <div className="space-y-3 pt-3 border-t border-stone-warm/60">
          {/* Documented Financial Note (if present — never invented) */}
          {documentedFinance ? (
            <div className="flex items-center gap-2 text-[11px] bg-parchment/60 border border-stone-warm/60 rounded-sm px-2.5 py-1.5 text-ink">
              <Coins className="w-3.5 h-3.5 text-gold-accessible shrink-0" aria-hidden="true" />
              <span className="font-mono truncate">
                {documentedFinance.category}:{" "}
                <strong>{documentedFinance.amountDisplay}</strong>
              </span>
            </div>
          ) : null}

          {/* 7-Stage Lifecycle Visual Progress Strip */}
          <div className="space-y-1">
            <div className="flex items-center justify-between text-[10px] font-mono">
              <span className="text-slate-archival uppercase">
                Lifecycle: <strong className="text-ink">{latestStage}</strong>
              </span>
              <span className="text-slate-archival">
                Stage {stageIndex}/7
              </span>
            </div>
            <div className="grid grid-cols-7 gap-1" aria-hidden="true">
              {PROJECT_LIFECYCLE_STAGES.map((st) => (
                <span
                  key={st.stage}
                  className={`h-1.5 rounded-full ${
                    st.order <= stageIndex
                      ? "bg-crimson-deep"
                      : "bg-stone-warm/60"
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between pt-1">
            <span className="font-mono text-[11px] text-slate-archival">
              {project.citations.length} source citations
            </span>
            <Link
              href={`/legacy/${project.id}`}
              className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider font-semibold text-crimson-deep hover:text-crimson-obsidian"
            >
              <span>View Project Dossier</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
