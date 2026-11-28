"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, BookOpen, Compass } from "lucide-react";
import type { ArchiveDocument, EraChapter, LegacyProject } from "@/types/archive";
import type { CuratedArchivePhoto } from "@/data/media";
import { CinematicHero } from "@/components/cinematic/CinematicHero";
import { LegacyStats, type StatMetricItem } from "@/components/cinematic/LegacyStats";
import { InteractiveTimeline } from "@/components/cinematic/InteractiveTimeline";
import { HistoricalChapterCard } from "@/components/cinematic/HistoricalChapterCard";
import { AnimatedSectionHeading } from "@/components/cinematic/AnimatedSectionHeading";
import { ProjectMosaic } from "@/components/cinematic/ProjectMosaic";
import {
  SectorExplorer,
  type SectorExplorerItem,
} from "@/components/cinematic/SectorExplorer";
import {
  InteractiveLGAMap,
  type LgaExplorerEntry,
} from "@/components/cinematic/InteractiveLGAMap";
import { DocumentaryGallery } from "@/components/cinematic/DocumentaryGallery";
import type { LightboxGalleryItem } from "@/components/cinematic/ImageLightbox";
import { DocumentPreviewCard } from "@/components/cinematic/DocumentPreviewCard";
import { SourceEvidencePanel } from "@/components/cinematic/SourceEvidencePanel";

interface HomeEraCard {
  era: EraChapter;
  photo: CuratedArchivePhoto | null;
  recordCount: number;
  sourceCount: number;
}

interface HomeProjectEntry {
  project: LegacyProject;
  photo: CuratedArchivePhoto | null;
}

interface ArchiveMetricsSummary {
  catalogedRecordsTotal: number;
  verifiedCount: number;
  partiallyVerifiedCount: number;
  contestedCount: number;
  pendingPrimaryCount: number;
  sourceRecordsCount: number;
  publishedProjectsCount: number;
  individualProjectsCount: number;
  programmesCount: number;
  policyActivitiesCount: number;
  firstAdminCount: number;
  secondAdminCount: number;
  federalCount: number;
  timelineEventsCount: number;
  documentsCount: number;
  erasCount: number;
  mediaCount: number;
}

export function HomeExperience({
  heroBackdrop,
  heroPortrait,
  closingBackdrop,
  metrics,
  eraCards,
  projectEntries,
  sectorItems,
  locationEntries,
  galleryItems,
  featuredDocuments,
  backlogCount,
  correctionsCount,
}: {
  heroBackdrop: CuratedArchivePhoto;
  heroPortrait: CuratedArchivePhoto;
  closingBackdrop: CuratedArchivePhoto;
  metrics: ArchiveMetricsSummary;
  eraCards: HomeEraCard[];
  projectEntries: HomeProjectEntry[];
  sectorItems: SectorExplorerItem[];
  locationEntries: LgaExplorerEntry[];
  galleryItems: LightboxGalleryItem[];
  featuredDocuments: ArchiveDocument[];
  backlogCount: number;
  correctionsCount: number;
}) {
  const formalEras = eraCards.filter((e) => e.era.isFormalPublicOffice);
  const postOfficeEra = eraCards.find((e) => !e.era.isFormalPublicOffice);

  // Featured asymmetric chapter selection (highlights key state & federal tenures)
  const featuredChapterSlugs = [
    "second-tenure-governor-of-kano-state",
    "first-tenure-governor-of-kano-state",
    "senator-kano-central-8th-assembly",
    "minister-of-defence",
    "deputy-speaker-house-of-representatives",
  ];
  const featuredChapters = featuredChapterSlugs
    .map((slug) => formalEras.find((e) => e.era.slug === slug))
    .filter((x): x is HomeEraCard => Boolean(x));

  const heroMilestones = [
    { year: "1975", label: "WRECA Engineer", href: "/eras/wreca-civil-service" },
    { year: "1992", label: "Deputy Speaker", href: "/eras/deputy-speaker-house-of-representatives" },
    { year: "1999", label: "Governor (1st Term)", href: "/eras/first-tenure-governor-of-kano-state" },
    { year: "2003", label: "Minister of Defence", href: "/eras/minister-of-defence" },
    { year: "2011", label: "Governor (2nd Term)", href: "/eras/second-tenure-governor-of-kano-state" },
    { year: "2015", label: "Senator, Kano Central", href: "/eras/senator-kano-central-8th-assembly" },
    { year: "2019+", label: "Post-Office Record", href: "/eras/post-office" },
  ];

  const statItems: StatMetricItem[] = [
    {
      label: "Public-Service Eras",
      value: metrics.erasCount,
      sublabel: "8 formal offices + post-office",
      qualification: "Verified",
      href: "/eras",
    },
    {
      label: "Canonical Public Records",
      value: metrics.publishedProjectsCount,
      sublabel: `${metrics.individualProjectsCount} projects · ${metrics.programmesCount} programmes · ${metrics.policyActivitiesCount} policy`,
      qualification: "Documented Catalog",
      href: "/legacy",
    },
    {
      label: "Controlled Sectors",
      value: sectorItems.length,
      sublabel: "Standardized policy domains",
      qualification: "Controlled Taxonomy",
      href: "/sectors",
    },
    {
      label: "Kano State LGAs",
      value: 44,
      sublabel: "+ federal & statewide scopes",
      qualification: "Controlled Taxonomy",
      href: "/locations",
    },
    {
      label: "Archived Documents",
      value: metrics.documentsCount,
      sublabel: "Speeches, reports & decrees",
      qualification: "Documented Catalog",
      href: "/library",
    },
    {
      label: "Master Sources",
      value: metrics.sourceRecordsCount,
      sublabel: "Six-tier evidentiary index",
      qualification: "Verified",
      href: "/library?tab=sources",
    },
  ];

  return (
    <div className="bg-ivory text-ink">
      {/* SECTION 1 — CINEMATIC HERO */}
      <CinematicHero
        backdropPhoto={heroBackdrop}
        portraitPhoto={heroPortrait}
        milestones={heroMilestones}
        verifiedRecordsCount={metrics.verifiedCount}
        totalRecordsCount={metrics.catalogedRecordsTotal}
      />

      {/* SECTION 2 — LEGACY AT A GLANCE (ANIMATED COUNTERS) */}
      <LegacyStats
        metrics={statItems}
        verifiedCount={metrics.verifiedCount}
        pendingCount={
          metrics.partiallyVerifiedCount +
          metrics.pendingPrimaryCount +
          metrics.contestedCount
        }
      />

      {/* SECTION 3 — THE JOURNEY THROUGH TIME (INTERACTIVE TIMELINE) */}
      <InteractiveTimeline items={eraCards} />

      {/* SECTION 4 — FEATURED HISTORICAL CHAPTERS (ASYMMETRIC EDITORIAL BENTO) */}
      <section
        aria-labelledby="featured-chapters-heading"
        className="py-16 sm:py-24 bg-ivory border-b border-stone-warm/70"
      >
        <div className="max-w-archive mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <AnimatedSectionHeading
            id="featured-chapters-heading"
            eyebrow="Eight Formal Tenures · Distinct Contexts"
            title="Featured Historical Chapters"
            description="Every period of public service — from 1999–2003 and 2011–2015 Kano governorships to federal defence and senatorial service — is preserved in its own documentary chapter without conflating separate mandates."
            action={
              <Link
                href="/eras"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-charcoal text-ivory hover:bg-crimson-deep text-xs font-mono uppercase tracking-wider transition-colors"
              >
                <span>All 9 Historical Eras</span>
                <ArrowRight className="w-3.5 h-3.5 text-gold-light" aria-hidden="true" />
              </Link>
            }
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {featuredChapters.map((entry, idx) => (
              <HistoricalChapterCard
                key={entry.era.id}
                era={entry.era}
                photo={entry.photo}
                recordCount={entry.recordCount}
                sourceCount={entry.sourceCount}
                variant={
                  idx === 0 ? "hero-wide" : idx === 1 ? "tall" : "standard"
                }
                index={idx}
              />
            ))}
          </div>

          {/* Separately Framed Post-Office Public Activities Banner (2019–Present) */}
          {postOfficeEra ? (
            <div className="rounded-sm overflow-hidden surface-burgundy-cinema border border-gold/30 shadow-museum-md grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-5 relative min-h-[220px]">
                {postOfficeEra.photo ? (
                  <Image
                    src={postOfficeEra.photo.src}
                    alt={postOfficeEra.photo.altEn}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover opacity-85"
                    style={{
                      objectPosition: postOfficeEra.photo.focalPoint ?? "50% 42%",
                    }}
                  />
                ) : null}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#2d070c]/90 hidden lg:block" />
              </div>
              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-4">
                <div className="space-y-2.5">
                  <span className="inline-block font-mono text-[10px] uppercase tracking-[0.2em] px-2.5 py-1 rounded-[2px] bg-gold/20 text-gold-light border border-gold/40 font-semibold">
                    Separately Documented · Non-Office Public Record (2019–Present)
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-ivory">
                    {postOfficeEra.era.title}
                  </h3>
                  <p className="text-sm text-ivory/80 leading-relaxed">
                    {postOfficeEra.era.shortDescription}
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-ivory/12">
                  <span className="font-mono text-xs text-ivory/65">
                    {postOfficeEra.recordCount} documented records ·{" "}
                    {postOfficeEra.sourceCount} verified sources
                  </span>
                  <Link
                    href="/eras/post-office"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-ivory text-charcoal hover:bg-gold-light text-xs font-mono font-semibold uppercase tracking-wider transition-colors"
                  >
                    <span>Examine Post-2019 Record</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </section>

      {/* SECTION 5 — FEATURED PROJECTS & PUBLIC CONTRIBUTIONS (INTERACTIVE MOSAIC) */}
      <ProjectMosaic entries={projectEntries} />

      {/* SECTION 6 — EXPLORE BY SECTOR (ANIMATED VISUAL EXPLORER) */}
      <SectorExplorer sectors={sectorItems} />

      {/* SECTION 7 — EXPLORE KANO GEOGRAPHICALLY (44 LGAs INTERACTIVE INTERFACE) */}
      <InteractiveLGAMap locations={locationEntries} />

      {/* SECTION 8 — HISTORICAL PHOTOGRAPHY & DOCUMENTARY ARCHIVE (LIGHTBOX GALLERY) */}
      <DocumentaryGallery items={galleryItems} maxPreview={9} />

      {/* SECTION 9 — DOCUMENTS & HISTORICAL PUBLICATIONS (READING ROOM PREVIEWS) */}
      <section
        aria-labelledby="documents-publications-heading"
        className="py-16 sm:py-24 bg-parchment/45 border-b border-stone-warm/70"
      >
        <div className="max-w-archive mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <AnimatedSectionHeading
            id="documents-publications-heading"
            eyebrow="Primary Reading Room & Source Library"
            title="Documents & Historical Publications"
            description="Inspect official reports, speeches, policy dialogues, and bibliographic primary references complete with copyright clearance notices and English/Hausa provenance."
            action={
              <div className="flex flex-wrap items-center gap-2.5">
                <Link
                  href="/library"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-crimson-deep hover:bg-crimson text-ivory text-xs font-mono uppercase tracking-wider transition-colors"
                >
                  <BookOpen className="w-3.5 h-3.5 text-gold-light" aria-hidden="true" />
                  <span>Full Digital Library</span>
                </Link>
                <Link
                  href="/speeches"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-gallery-white border border-stone-warm hover:border-crimson text-ink text-xs font-mono uppercase tracking-wider transition-colors"
                >
                  <span>Speeches</span>
                </Link>
              </div>
            }
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredDocuments.map((doc) => (
              <DocumentPreviewCard key={doc.id} doc={doc} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10 — RESEARCH TRANSPARENCY & 7-STAGE LIFECYCLE */}
      <SourceEvidencePanel
        sourceCount={metrics.sourceRecordsCount}
        backlogCount={backlogCount}
        correctionsCount={correctionsCount}
      />

      {/* SECTION 11 — FINAL EXPLORATION CTA (CINEMATIC PHOTOGRAPHIC CLOSER) */}
      <section
        aria-labelledby="final-cta-heading"
        className="relative py-24 sm:py-32 overflow-hidden surface-cinema"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none select-none"
        >
          <Image
            src={closingBackdrop.src}
            alt=""
            fill
            sizes="100vw"
            className="object-cover opacity-28"
            style={{ objectPosition: closingBackdrop.focalPoint ?? "50% 48%" }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal-deep via-[#26070d]/80 to-charcoal-deep/90" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-gold-light font-semibold">
            Open Public History · Continuously Verified
          </p>
          <h2
            id="final-cta-heading"
            className="font-display text-4xl sm:text-6xl font-semibold text-ivory leading-[1.06]"
          >
            The Record Continues.{" "}
            <span className="block italic text-gold-light font-medium mt-1">
              Explore the History.
            </span>
          </h2>
          <p className="text-sm sm:text-base text-ivory/78 max-w-2xl mx-auto leading-relaxed">
            Inspect every documented project across Kano&apos;s 44 LGAs, examine
            primary reports and public addresses, or submit verifiable
            documentary evidence for editorial review.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-3">
            <Link
              href="/legacy"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-sm bg-crimson-deep hover:bg-crimson text-ivory text-xs sm:text-sm font-mono font-semibold uppercase tracking-wider border border-gold/45 shadow-cinema-glow transition-all"
            >
              <Compass className="w-4 h-4 text-gold-light" aria-hidden="true" />
              <span>Explore All Projects</span>
            </Link>
            <Link
              href="/library"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-sm bg-ivory/10 hover:bg-ivory/18 text-ivory text-xs sm:text-sm font-mono font-semibold uppercase tracking-wider border border-ivory/25 backdrop-blur-md transition-all"
            >
              <BookOpen className="w-4 h-4 text-gold-light" aria-hidden="true" />
              <span>Browse Historical Documents</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
