"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  ArrowUpRight,
  Building2,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  Landmark,
  Layers,
  MapPin,
  Scale,
  XCircle,
} from "lucide-react";
import type {
  ArchiveDocument,
  ContestedRecord,
  EraChapter,
  LegacyProject,
  SourceRecord,
  TimelineEvent,
} from "@/types/archive";
import { getCuratedPhotoForProject } from "@/data/media";
import { toLocationSlug, toSectorSlug } from "@/lib/archive/slugs";
import { useLanguage } from "@/lib/i18n/context";
import {
  CatalogIdBadge,
  DatePrecisionTag,
  VerificationBadge,
} from "@/components/archive/ArchivalBadges";
import {
  ArchivalPlacard,
  CitationList,
} from "@/components/archive/ArchivalPlacard";
import { LifecycleTracker } from "@/components/archive/LifecycleTracker";
import { ParallaxImageFrame } from "@/components/motion/ParallaxImageFrame";
import { AmbientArchivalBackdrop } from "@/components/motion/AmbientArchivalBackdrop";
import { ScrollReveal } from "@/components/motion/ScrollReveal";

/**
 * Legacy Project Dossier — Split-Screen Editorial Presentation (Section 6.4)
 *
 * Desktop: Balanced 5/7 split with sticky historical image frame, project
 * identification placard, and 7-stage lifecycle status on the left, paired with
 * full editorial history, attribution, financial ledger, and bibliography on the right.
 * Mobile: Stacks vertically image-first with attenuated/disabled parallax.
 */
export function ProjectDetailView({
  project,
  era,
  constituentProjects = [],
  relatedProjects = [],
  relatedEvents,
  relatedDocuments,
  relatedContested,
  sources,
}: {
  project: LegacyProject;
  era: EraChapter | null;
  constituentProjects?: LegacyProject[];
  relatedProjects?: LegacyProject[];
  relatedEvents: TimelineEvent[];
  relatedDocuments: ArchiveDocument[];
  relatedContested: ContestedRecord[];
  sources: SourceRecord[];
}) {
  const { locale, t } = useLanguage();
  const sourcesById = useMemo(
    () => new Map(sources.map((s) => [s.id, s])),
    [sources]
  );
  const projectPhoto = getCuratedPhotoForProject(project.id);
  const completeness = project.completeness;
  const completenessBadgeTone =
    completeness?.status === "Complete"
      ? "bg-emerald-950/70 text-emerald-200 border-emerald-500/40"
      : completeness?.status === "Partially documented"
        ? "bg-amber-950/60 text-amber-200 border-amber-400/40"
        : completeness?.status === "Awaiting verification"
          ? "bg-sky-950/60 text-sky-200 border-sky-400/40"
          : "bg-rose-950/60 text-rose-200 border-rose-400/40";

  const chronologyRows = [
    { label: "Announcement Date", value: project.chronology.announcementDate },
    { label: "Approval Date", value: project.chronology.approvalDate },
    { label: "Contract Award Date", value: project.chronology.contractDate },
    { label: "Commencement Date", value: project.chronology.commencementDate },
    { label: "Completion Date", value: project.chronology.completionDate },
    { label: "Commissioning Date", value: project.chronology.commissioningDate },
    {
      label: "Operational Verification Date",
      value: project.chronology.operationalVerificationDate,
    },
  ];

  return (
    <div className="relative overflow-x-clip bg-ivory">
      {/* Cinema-Editorial Project Dossier Masthead Band */}
      <section className="surface-cinema border-b border-gold/25">
        <div className="max-w-archive mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-4">
          <nav
            aria-label="Breadcrumb"
            className="text-xs font-mono text-ivory/65"
          >
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-gold-light">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/legacy" className="hover:text-gold-light">
                  Legacy Database
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-gold-light font-semibold">{project.catalogId}</li>
            </ol>
          </nav>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href={`/sectors/${toSectorSlug(project.sector)}`}
              className="font-mono text-[10px] uppercase tracking-[0.2em] px-2.5 py-1 rounded-[2px] bg-gold/20 text-gold-light border border-gold/40 font-semibold hover:bg-gold/30 transition-colors"
            >
              {project.sector}
            </Link>
            <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-[2px] bg-ivory/12 text-ivory border border-ivory/25 font-semibold">
              {project.recordType}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-[2px] bg-ivory/10 text-ivory/90 border border-ivory/20">
              {project.administration}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-[2px] bg-crimson-deep/80 text-ivory border border-gold/30">
              Status: {project.lifecycleStatus}
            </span>
            <VerificationBadge status={project.verificationStatus} compact />
            {completeness ? (
              <span
                className={`font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-[2px] border font-semibold ${completenessBadgeTone}`}
              >
                {completeness.status} ({completeness.documentedCount}/9)
              </span>
            ) : null}
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-semibold text-ivory leading-[1.08] max-w-4xl">
            {locale === "ha" && project.titleHa ? project.titleHa : project.title}
          </h1>

          <p className="font-mono text-xs text-ivory/75 flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="inline-flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-gold-light" aria-hidden="true" />
              {project.lga} — {project.location}
            </span>
            <span>·</span>
            <span>{project.attribution.responsibleInstitution}</span>
          </p>
        </div>
      </section>

      {/* Subtle ambient depth behind upper exhibition */}
      <div className="relative">
        <AmbientArchivalBackdrop variant="gallery" />

        <div className="relative z-10 max-w-archive mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-10">
          {/* Split-Screen Exhibition Grid (Image-First on Mobile, Sticky Visual Left on Desktop) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* LEFT VISUAL COLUMN — Sticky on Desktop (Bounded Height, Non-Trapping) */}
            <aside
              aria-label="Project visual exhibit and identification"
              className="lg:col-span-5 lg:sticky lg:top-24 space-y-5"
            >
              <ParallaxImageFrame
                photo={projectPhoto}
                aspectClass="aspect-[16/10]"
                priority
                sizes="(max-width: 1024px) 100vw, 480px"
                placeholderCatalogId={project.catalogId}
                placeholderTitle={
                  locale === "ha" && project.titleHa
                    ? project.titleHa
                    : project.title
                }
                placeholderSubtitle="Authenticated historical site photography is pending rights clearance; all written records below remain source-cited."
              />

              <ArchivalPlacard
                title="Project Identification & Classification"
                items={[
                  {
                    label: "Canonical ID",
                    value: (
                      <span className="font-mono">
                        {project.catalogId}
                        {project.registerCatalogId &&
                        project.registerCatalogId !== project.catalogId
                          ? ` (${project.registerCatalogId})`
                          : ""}
                      </span>
                    ),
                  },
                  {
                    label: "Record Type",
                    value: (
                      <span className="font-semibold text-ink">
                        {project.recordType}
                        {project.isThematicDossierOverview
                          ? " (Thematic Overview — Excluded from Unique Count)"
                          : ""}
                      </span>
                    ),
                  },
                  {
                    label: "Lifecycle Status",
                    value: (
                      <span className="font-mono text-xs font-semibold text-crimson-deep">
                        {project.lifecycleStatus}
                      </span>
                    ),
                  },
                  {
                    label: "Verification",
                    value: (
                      <VerificationBadge
                        status={project.verificationStatus}
                        compact
                      />
                    ),
                  },
                  {
                    label: "Administration",
                    value: era ? (
                      <Link
                        href={`/eras/${era.slug}`}
                        className="text-crimson-deep underline underline-offset-2 font-medium"
                      >
                        {project.administration}
                      </Link>
                    ) : (
                      project.administration
                    ),
                  },
                  {
                    label: "Primary Sector",
                    value: (
                      <Link
                        href={`/sectors/${toSectorSlug(project.sector)}`}
                        className="text-crimson-deep underline underline-offset-2 font-medium"
                      >
                        {project.sector}
                      </Link>
                    ),
                  },
                  ...(project.secondarySectors &&
                  project.secondarySectors.length > 0
                    ? [
                        {
                          label: "Secondary Sectors",
                          value: (
                            <span className="flex flex-wrap gap-1.5">
                              {project.secondarySectors.map((sec) => (
                                <Link
                                  key={sec}
                                  href={`/sectors/${toSectorSlug(sec)}`}
                                  className="text-[11px] underline underline-offset-2 text-slate-archival hover:text-crimson-deep"
                                >
                                  {sec}
                                </Link>
                              ))}
                              <span className="block w-full text-[10px] text-slate-archival italic">
                                Cross-sector association only (not double-counted)
                              </span>
                            </span>
                          ),
                        },
                      ]
                    : []),
                  {
                    label: "State & LGA(s)",
                    value: (
                      <span className="space-y-1 block">
                        <span className="block">{project.state}</span>
                        {project.lgas && project.lgas.length > 0 ? (
                          <span className="flex flex-wrap gap-1">
                            {project.lgas.map((lgaName) => (
                              <Link
                                key={lgaName}
                                href={`/locations/${toLocationSlug(lgaName)}`}
                                className="inline-block font-mono text-[10px] px-1.5 py-0.5 rounded-[2px] bg-parchment border border-stone-warm text-crimson-deep hover:bg-brand-light"
                              >
                                {lgaName}
                              </Link>
                            ))}
                          </span>
                        ) : (
                          <span className="text-xs text-slate-archival">
                            {project.isStatewide
                              ? "Statewide (All 44 Kano LGAs)"
                              : project.lga}
                          </span>
                        )}
                      </span>
                    ),
                  },
                  { label: "Location", value: project.location },
                  {
                    label: "Coordinates",
                    value: (
                      <span className="text-xs text-slate-archival italic">
                        {project.coordinatesDisplay ??
                          "Not documented in available sources"}
                      </span>
                    ),
                  },
                ]}
              />

              {/* Workstream C3: 9-Dimension Record Completeness Scorecard */}
              {completeness ? (
                <div className="glass-panel rounded-sm p-4 space-y-3 border-l-4 border-l-crimson-deep">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-crimson-deep font-semibold inline-flex items-center gap-1.5">
                      <ClipboardCheck className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Record Completeness Scorecard</span>
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-ink">
                      {completeness.documentedCount}/{completeness.totalDimensions}
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-ink">
                    Status:{" "}
                    <span className="text-crimson-deep">
                      {completeness.status}
                    </span>
                  </p>
                  <ul className="grid grid-cols-1 gap-1 text-[11px]">
                    {(
                      [
                        ["projectIdentity", "Project Identity"],
                        ["sector", "Primary Sector"],
                        ["administration", "Administration Attribution"],
                        ["location", "Location / LGA"],
                        ["date", "Documented Chronology"],
                        ["description", "Neutral Factual Description"],
                        ["financialInformation", "Documented Financial Figure"],
                        ["lifecycleStatus", "Documented Lifecycle Status"],
                        ["supportingSources", "Supporting Source Citations"],
                      ] as const
                    ).map(([key, label]) => {
                      const ok = completeness.dimensions[key];
                      return (
                        <li
                          key={key}
                          className="flex items-center justify-between gap-2 py-0.5 border-b border-stone-warm/40 last:border-0"
                        >
                          <span className={ok ? "text-ink" : "text-slate-archival"}>
                            {label}
                          </span>
                          {ok ? (
                            <CheckCircle2
                              className="w-3.5 h-3.5 text-emerald-700 shrink-0"
                              aria-label="Documented"
                            />
                          ) : (
                            <XCircle
                              className="w-3.5 h-3.5 text-amber-700 shrink-0"
                              aria-label="Not documented in available sources"
                            />
                          )}
                        </li>
                      );
                    })}
                  </ul>
                  {completeness.missingFields.length > 0 ? (
                    <p className="text-[11px] text-slate-archival bg-ivory border border-stone-warm/60 p-2.5 rounded-sm leading-relaxed">
                      <strong className="text-ink">Open archival gaps:</strong>{" "}
                      {completeness.missingFields.join("; ")}.
                    </p>
                  ) : null}
                </div>
              ) : null}

              {/* Compact Lifecycle Snapshot in Visual Column */}
              <div className="glass-panel rounded-sm p-4 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-crimson-deep font-semibold">
                    7-Stage Lifecycle Snapshot
                  </span>
                  <span className="font-mono text-[10px] text-slate-archival">
                    {project.lifecycleEvents.length} Logged Milestones
                  </span>
                </div>
                <LifecycleTracker events={project.lifecycleEvents} compact />
              </div>
            </aside>

            {/* RIGHT EDITORIAL COLUMN — Full Archival Documentation */}
            <div className="lg:col-span-7 space-y-10">
              {/* 1. Editorial Title & Present-Day Condition Banner */}
              <header className="space-y-4 pb-6 border-b border-stone-warm/70">
                <div className="flex flex-wrap items-center gap-2">
                  <CatalogIdBadge catalogId={project.catalogId} />
                  <VerificationBadge status={project.verificationStatus} />
                  <span className="glass-pill font-mono text-[11px] uppercase px-2.5 py-0.5 rounded-sm">
                    {project.sector}
                  </span>
                </div>

                <h1 className="font-serif text-3xl sm:text-4xl font-bold text-ink leading-tight">
                  {locale === "ha" && project.titleHa
                    ? project.titleHa
                    : project.title}
                </h1>

                <p className="font-mono text-xs text-slate-archival inline-flex items-center gap-1.5">
                  <MapPin
                    className="w-3.5 h-3.5 text-crimson-deep"
                    aria-hidden="true"
                  />
                  <span>
                    {project.location} · {project.lga} ({project.scope})
                  </span>
                </p>

                <p className="text-base text-slate-archival leading-relaxed">
                  {locale === "ha" && project.shortSummaryHa
                    ? project.shortSummaryHa
                    : project.shortSummary}
                </p>

                {/* Alternative / Historical Names & Classification Rationale */}
                {(project.alternativeNames && project.alternativeNames.length > 0) ||
                project.classificationRationale ? (
                  <div className="bg-gallery-white/80 border border-stone-warm/70 rounded-sm p-4 text-xs space-y-2">
                    {project.alternativeNames &&
                    project.alternativeNames.length > 0 ? (
                      <p className="text-ink/90">
                        <strong className="font-mono uppercase tracking-wider text-slate-archival mr-1.5">
                          Historical / Alternative Names:
                        </strong>
                        {project.alternativeNames.join(" · ")}
                      </p>
                    ) : null}
                    {project.classificationRationale ? (
                      <p className="text-ink/90">
                        <strong className="font-mono uppercase tracking-wider text-slate-archival mr-1.5">
                          Sector Classification Rationale:
                        </strong>
                        {project.classificationRationale}
                      </p>
                    ) : null}
                  </div>
                ) : null}

                {/* Thematic Multi-Project Overview Disclosure (Prevents Double-Counting) */}
                {project.isThematicDossierOverview ? (
                  <div className="bg-amber-50 border border-amber-300/80 border-l-4 border-l-amber-700 rounded-sm p-4 text-xs text-ink space-y-2">
                    <p className="font-mono uppercase tracking-wider font-semibold text-amber-900 flex items-center gap-1.5">
                      <Layers className="w-4 h-4" aria-hidden="true" />
                      <span>
                        Thematic Multi-Project Overview Dossier (Excluded from Unique Counts)
                      </span>
                    </p>
                    <p className="leading-relaxed">
                      This editorial synthesis examines multiple separately
                      cataloged projects together. To prevent double-counting,
                      this overview is excluded from unique archive totals while
                      each individual project below is counted once under its
                      primary sector.
                    </p>
                    {constituentProjects.length > 0 ? (
                      <div className="pt-1 flex flex-wrap gap-2">
                        {constituentProjects.map((cp) => (
                          <Link
                            key={cp.id}
                            href={`/legacy/${cp.id}`}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-sm bg-white border border-amber-300 text-crimson-deep font-medium hover:bg-brand-light transition-colors"
                          >
                            <span className="font-mono text-[10px]">
                              {cp.catalogId}
                            </span>
                            <span>{cp.title}</span>
                            <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                          </Link>
                        ))}
                      </div>
                    ) : null}
                  </div>
                ) : null}

                {/* Editorial Review Flag Disclosure (Workstreams A3 / B2 / D2) */}
                {project.classificationReviewFlag &&
                project.classificationReviewNote ? (
                  <div className="bg-brand-light border border-brand-primary/30 border-l-4 border-l-brand-primary rounded-sm p-4 text-xs text-brand-deep space-y-1">
                    <p className="font-mono uppercase tracking-wider font-semibold flex items-center gap-1.5">
                      <AlertCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Editorial Review Flag</span>
                    </p>
                    <p className="leading-relaxed">
                      {project.classificationReviewNote}
                    </p>
                  </div>
                ) : null}

                {/* Present-Day Condition Banner — Explicitly Separated from Historical Lifecycle */}
                <div className="glass-panel rounded-sm p-4 border-l-4 border-l-navy space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-mono text-[11px] uppercase tracking-wider font-semibold text-navy">
                      {t.legacy.presentStatusBanner}
                    </p>
                    <VerificationBadge
                      status={project.narrative.presentDayStatusVerification}
                      compact
                    />
                  </div>
                  <p className="text-sm text-ink leading-relaxed">
                    {project.narrative.presentDayStatus}
                  </p>
                </div>
              </header>

              {/* 2. Administrative & Institutional Attribution (Section 2.3) */}
              <ScrollReveal>
                <section
                  aria-labelledby="attribution-heading"
                  className="space-y-4"
                >
                  <h2
                    id="attribution-heading"
                    className="font-serif text-2xl font-bold text-ink pb-2 border-b border-stone-warm/70 flex items-center gap-2"
                  >
                    <Building2
                      className="w-5 h-5 text-crimson-deep"
                      aria-hidden="true"
                    />
                    <span>{t.legacy.attributionHeading}</span>
                  </h2>

                  <div className="glass-panel rounded-sm p-5 space-y-4">
                    <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-sm">
                      <div className="bg-gallery-white/75 border border-stone-warm/60 p-3.5 rounded-sm">
                        <dt className="font-mono text-[10px] uppercase tracking-wider text-slate-archival">
                          Sponsoring Government
                        </dt>
                        <dd className="text-ink font-medium mt-1">
                          {project.attribution.sponsoringGovernment}
                        </dd>
                      </div>
                      <div className="bg-gallery-white/75 border border-stone-warm/60 p-3.5 rounded-sm">
                        <dt className="font-mono text-[10px] uppercase tracking-wider text-slate-archival">
                          Responsible Institution
                        </dt>
                        <dd className="text-ink font-medium mt-1">
                          {project.attribution.responsibleInstitution}
                        </dd>
                      </div>
                      <div className="bg-gallery-white/75 border border-stone-warm/60 p-3.5 rounded-sm">
                        <dt className="font-mono text-[10px] uppercase tracking-wider text-slate-archival">
                          Implementing Agency
                        </dt>
                        <dd className="text-ink font-medium mt-1">
                          {project.attribution.implementingAgency}
                        </dd>
                      </div>
                      <div className="bg-gallery-white/75 border border-stone-warm/60 p-3.5 rounded-sm">
                        <dt className="font-mono text-[10px] uppercase tracking-wider text-slate-archival">
                          Funding Source
                        </dt>
                        <dd className="text-ink mt-1">
                          {project.attribution.fundingSource}
                        </dd>
                      </div>
                      <div className="bg-gallery-white/75 border border-stone-warm/60 p-3.5 rounded-sm">
                        <dt className="font-mono text-[10px] uppercase tracking-wider text-slate-archival">
                          Project Owner
                        </dt>
                        <dd className="text-ink mt-1">
                          {project.attribution.projectOwner}
                        </dd>
                      </div>
                      <div className="bg-gallery-white/75 border border-stone-warm/60 p-3.5 rounded-sm">
                        <dt className="font-mono text-[10px] uppercase tracking-wider text-slate-archival">
                          Contractor
                        </dt>
                        <dd className="text-slate-archival italic mt-1">
                          {project.attribution.contractor ??
                            "Not yet established from primary contract records"}
                        </dd>
                      </div>
                    </dl>

                    <div className="bg-ivory/90 border border-stone-warm/70 rounded-sm p-4 text-sm">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-crimson-deep font-semibold mb-1">
                        Officeholder Relationship to Decision / Programme
                      </p>
                      <p className="text-ink/90 leading-relaxed">
                        {project.attribution.officeholderRelationship}
                      </p>
                      {project.attribution.attributionUncertaintyNote ? (
                        <p className="mt-2.5 text-xs text-brand-deep bg-brand-light border border-brand-primary/25 p-3 rounded-sm flex items-start gap-2">
                          <AlertCircle
                            className="w-4 h-4 shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>
                            {project.attribution.attributionUncertaintyNote}
                          </span>
                        </p>
                      ) : null}
                    </div>
                  </div>
                </section>
              </ScrollReveal>

              {/* 3. Chronology & Full Seven-Stage Lifecycle Tracker */}
              <ScrollReveal>
                <section
                  aria-labelledby="lifecycle-heading"
                  className="space-y-5"
                >
                  <h2
                    id="lifecycle-heading"
                    className="font-serif text-2xl font-bold text-ink pb-2 border-b border-stone-warm/70 flex items-center gap-2"
                  >
                    <Calendar
                      className="w-5 h-5 text-crimson-deep"
                      aria-hidden="true"
                    />
                    <span>{t.legacy.lifecycleHeading}</span>
                  </h2>

                  <LifecycleTracker events={project.lifecycleEvents} />

                  <div className="glass-panel rounded-sm p-5">
                    <h3 className="font-serif text-base font-bold text-ink mb-3">
                      Milestone Dates Ledger (Unavailable Dates Retained as
                      Unestablished)
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      {chronologyRows.map((row) => (
                        <div
                          key={row.label}
                          className="bg-gallery-white/80 border border-stone-warm/65 rounded-sm p-3 space-y-1"
                        >
                          <p className="font-mono text-[10px] uppercase tracking-wider text-slate-archival">
                            {row.label}
                          </p>
                          {row.value ? (
                            <>
                              <p className="font-medium text-ink">
                                {row.value.displayEn}
                              </p>
                              <DatePrecisionTag precision={row.value.precision} />
                            </>
                          ) : (
                            <p className="text-slate-archival italic">
                              Not documented in available sources
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </section>
              </ScrollReveal>

              {/* 4. Financial Information (Strictly Categorized) */}
              <ScrollReveal>
                <section
                  aria-labelledby="financial-heading"
                  className="space-y-4"
                >
                  <h2
                    id="financial-heading"
                    className="font-serif text-2xl font-bold text-ink pb-2 border-b border-stone-warm/70 flex items-center gap-2"
                  >
                    <Landmark
                      className="w-5 h-5 text-crimson-deep"
                      aria-hidden="true"
                    />
                    <span>{t.legacy.financialHeading}</span>
                  </h2>

                  <p className="text-xs text-slate-archival">
                    Financial Integrity Standard (Sec. 8.4): Original announced
                    amounts, approved budgets, contract awards, actual
                    disbursements, and claimed liabilities are recorded
                    separately with source attribution and are never merged into
                    one figure.
                  </p>

                  {project.financialRecords.length === 0 ? (
                    <div className="glass-panel rounded-sm p-5 text-sm text-slate-archival space-y-1.5">
                      <p className="font-semibold text-ink">
                        Not documented in available sources
                      </p>
                      <p>{t.legacy.financialEmptyNote}</p>
                    </div>
                  ) : (
                    <div className="overflow-x-auto glass-panel rounded-sm">
                      <table className="w-full text-left border-collapse text-xs sm:text-sm">
                        <thead>
                          <tr className="bg-parchment/70 border-b border-stone-warm/70 font-mono text-[11px] uppercase tracking-wider text-slate-archival">
                            <th className="py-3 px-4">Category</th>
                            <th className="py-3 px-4">Reported Figure</th>
                            <th className="py-3 px-4">Value Type</th>
                            <th className="py-3 px-4">Year</th>
                            <th className="py-3 px-4">Source</th>
                            <th className="py-3 px-4">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-stone-warm/60">
                          {project.financialRecords.map((fin) => {
                            const src = sourcesById.get(fin.sourceId);
                            return (
                              <tr key={fin.id}>
                                <td className="py-3.5 px-4 font-semibold text-ink">
                                  {fin.category}
                                </td>
                                <td className="py-3.5 px-4 font-mono text-ink">
                                  <div>{fin.amountDisplay}</div>
                                  <p className="font-sans text-[11px] text-slate-archival mt-1 max-w-sm">
                                    {fin.notes}
                                  </p>
                                </td>
                                <td className="py-3.5 px-4 text-slate-archival">
                                  {fin.valueType}
                                </td>
                                <td className="py-3.5 px-4 font-mono text-slate-archival whitespace-nowrap">
                                  {fin.financialYear ?? "Unspecified"}
                                </td>
                                <td className="py-3.5 px-4 text-xs">
                                  {src ? (
                                    <span className="font-mono text-crimson-deep">
                                      {src.catalogId} ({src.institution})
                                    </span>
                                  ) : (
                                    fin.sourceId
                                  )}
                                </td>
                                <td className="py-3.5 px-4 whitespace-nowrap">
                                  <VerificationBadge
                                    status={fin.verificationStatus}
                                    compact
                                  />
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  )}
                </section>
              </ScrollReveal>

              {/* 5. Structured Historical Narrative */}
              <ScrollReveal>
                <section
                  aria-labelledby="narrative-heading"
                  className="space-y-4"
                >
                  <h2
                    id="narrative-heading"
                    className="font-serif text-2xl font-bold text-ink pb-2 border-b border-stone-warm/70"
                  >
                    {t.legacy.narrativeHeading}
                  </h2>

                  <div className="grid grid-cols-1 gap-4">
                    {[
                      {
                        label: "Problem Addressed",
                        body: project.narrative.problemAddressed,
                      },
                      {
                        label: "Policy Objective",
                        body: project.narrative.policyObjective,
                      },
                      {
                        label: "Project Description",
                        body: project.narrative.projectDescription,
                      },
                      {
                        label: "Implementation History",
                        body: project.narrative.implementationHistory,
                      },
                      {
                        label: "Documented Outcomes",
                        body: project.narrative.documentedOutcomes,
                      },
                      {
                        label: "Known Limitations",
                        body: project.narrative.knownLimitations,
                      },
                      {
                        label: "Post-Administration Continuity",
                        body: project.narrative.postAdministrationContinuity,
                      },
                      {
                        label: "Present-Day Status (Separately Assessed)",
                        body: project.narrative.presentDayStatus,
                      },
                    ].map((sec) => (
                      <div
                        key={sec.label}
                        className="glass-panel rounded-sm p-5 space-y-1.5"
                      >
                        <h3 className="font-mono text-xs uppercase tracking-wider text-crimson-deep font-semibold">
                          {sec.label}
                        </h3>
                        <p className="text-sm text-ink/90 leading-relaxed max-w-reading">
                          {sec.body}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              </ScrollReveal>

              {/* Linked Contested Records */}
              {relatedContested.length > 0 ? (
                <ScrollReveal>
                  <section className="space-y-4">
                    <h2 className="font-serif text-2xl font-bold text-ink pb-2 border-b border-stone-warm/70 flex items-center gap-2">
                      <Scale
                        className="w-5 h-5 text-crimson-deep"
                        aria-hidden="true"
                      />
                      <span>Associated Contested Historical Records</span>
                    </h2>
                    {relatedContested.map((cnt) => (
                      <article
                        key={cnt.id}
                        className="glass-panel rounded-sm p-5 border-l-4 border-l-crimson space-y-3"
                      >
                        <div className="flex flex-wrap items-center gap-2">
                          <CatalogIdBadge catalogId={cnt.catalogId} />
                          <VerificationBadge
                            status={cnt.archivalStatus}
                            compact
                          />
                        </div>
                        <h3 className="font-serif text-lg font-bold text-ink">
                          {cnt.title}
                        </h3>
                        <p className="text-sm text-slate-archival leading-relaxed">
                          {cnt.eventSummary}
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                          <div className="bg-gallery-white/80 border border-stone-warm/60 p-3 rounded-sm">
                            <strong className="font-mono uppercase text-navy block mb-1">
                              Independent Evidence
                            </strong>
                            <p>{cnt.independentEvidence}</p>
                          </div>
                          <div className="bg-gallery-white/80 border border-stone-warm/60 p-3 rounded-sm">
                            <strong className="font-mono uppercase text-ochre block mb-1">
                              Competing / Alternative Accounts
                            </strong>
                            <p>{cnt.alternativeAccounts}</p>
                          </div>
                        </div>
                        <p className="text-xs text-ink bg-ivory border border-gold/50 p-3 rounded-sm">
                          <strong>Editorial Assessment:</strong>{" "}
                          {cnt.editorialAssessment}
                        </p>
                      </article>
                    ))}
                  </section>
                </ScrollReveal>
              ) : null}

              {/* 6. Evidence, Documents, Events & Bibliography */}
              <ScrollReveal>
                <section
                  aria-labelledby="evidence-heading"
                  className="space-y-6"
                >
                  <h2
                    id="evidence-heading"
                    className="font-serif text-2xl font-bold text-ink pb-2 border-b border-stone-warm/70 flex items-center gap-2"
                  >
                    <FileText
                      className="w-5 h-5 text-crimson-deep"
                      aria-hidden="true"
                    />
                    <span>{t.legacy.evidenceHeading}</span>
                  </h2>

                  {relatedDocuments.length > 0 || relatedEvents.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {relatedDocuments.length > 0 ? (
                        <div className="space-y-2.5">
                          <h3 className="font-serif text-base font-bold text-ink">
                            Linked Archival Documents
                          </h3>
                          {relatedDocuments.map((doc) => (
                            <Link
                              key={doc.id}
                              href={`/library/${doc.id}`}
                              className="block glass-panel glass-panel--interactive p-4 rounded-sm"
                            >
                              <span className="font-mono text-[11px] text-slate-archival">
                                {doc.catalogId} · {doc.documentType}
                              </span>
                              <p className="text-sm font-medium text-crimson-deep mt-0.5">
                                {doc.title}
                              </p>
                            </Link>
                          ))}
                        </div>
                      ) : null}

                      {relatedEvents.length > 0 ? (
                        <div className="space-y-2.5">
                          <h3 className="font-serif text-base font-bold text-ink">
                            Linked Timeline Milestones
                          </h3>
                          {relatedEvents.map((ev) => (
                            <Link
                              key={ev.id}
                              href={`/timeline?event=${encodeURIComponent(ev.catalogId)}`}
                              className="block glass-panel glass-panel--interactive p-4 rounded-sm"
                            >
                              <span className="font-mono text-[11px] text-slate-archival">
                                {ev.catalogId} · {ev.eventDate.displayEn}
                              </span>
                              <p className="text-sm font-medium text-crimson-deep mt-0.5">
                                {ev.title}
                              </p>
                            </Link>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  ) : null}

                  {project.researchNotes.length > 0 ? (
                    <div className="glass-panel rounded-sm p-5 space-y-2">
                      <h3 className="font-mono text-xs uppercase tracking-wider text-ochre font-semibold">
                        Archival Research Notes &amp; Pending Primary
                        Verifications
                      </h3>
                      <ul className="list-disc pl-5 text-sm text-ink/90 space-y-1">
                        {project.researchNotes.map((note, idx) => (
                          <li key={idx}>{note}</li>
                        ))}
                      </ul>
                    </div>
                  ) : null}

                  {project.narrative.historicalSignificance ? (
                    <div className="glass-panel rounded-sm p-5 border-l-4 border-l-gold space-y-1.5">
                      <h3 className="font-mono text-xs uppercase tracking-wider text-crimson-deep font-semibold">
                        Historical Significance &amp; Institutional Context
                      </h3>
                      <p className="text-sm text-ink/90 leading-relaxed">
                        {project.narrative.historicalSignificance}
                      </p>
                    </div>
                  ) : null}

                  {relatedProjects.length > 0 ? (
                    <div className="space-y-3">
                      <h3 className="font-serif text-lg font-bold text-ink">
                        Related Archive Records &amp; Same-Sector Projects
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {relatedProjects.map((rp) => (
                          <Link
                            key={rp.id}
                            href={`/legacy/${rp.id}`}
                            className="block glass-panel glass-panel--interactive p-4 rounded-sm space-y-1"
                          >
                            <div className="flex items-center justify-between gap-2 font-mono text-[10px] text-slate-archival">
                              <span>{rp.catalogId}</span>
                              <span>{rp.recordType}</span>
                            </div>
                            <p className="text-sm font-semibold text-crimson-deep leading-snug">
                              {rp.title}
                            </p>
                            <p className="text-[11px] text-slate-archival">
                              {rp.sector} · {rp.administration}
                            </p>
                          </Link>
                        ))}
                      </div>
                    </div>
                  ) : null}

                  <div className="space-y-3">
                    <h3 className="font-serif text-lg font-bold text-ink">
                      Source Bibliography &amp; Citations
                    </h3>
                    <CitationList
                      citations={project.citations}
                      sourcesById={sourcesById}
                    />
                  </div>
                </section>
              </ScrollReveal>

              <div className="pt-6 border-t border-stone-warm/70">
                <Link
                  href="/legacy"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-crimson-deep hover:underline"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Return to Legacy &amp; Impact Database</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
