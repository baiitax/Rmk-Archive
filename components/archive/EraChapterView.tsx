"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Calendar,
  FileText,
  FolderKanban,
  HelpCircle,
  Scale,
} from "lucide-react";
import type {
  ArchiveDocument,
  ContestedRecord,
  EraChapter,
  LegacyProject,
  ResearchBacklogItem,
  SourceRecord,
  TimelineEvent,
} from "@/types/archive";
import { useLanguage } from "@/lib/i18n/context";
import {
  CatalogIdBadge,
  DatePrecisionTag,
  SourceTierBadge,
  VerificationBadge,
} from "./ArchivalBadges";
import { ArchivalPlacard, CitationList } from "./ArchivalPlacard";
import { LifecycleTracker } from "./LifecycleTracker";
import { ParallaxEraBanner } from "@/components/motion/ParallaxEraBanner";
import { getCuratedPhotoForEra } from "@/data/media";

export function EraChapterView({
  era,
  events,
  projects,
  documents,
  contested,
  backlog,
  sources,
  prevEra,
  nextEra,
}: {
  era: EraChapter;
  events: TimelineEvent[];
  projects: LegacyProject[];
  documents: ArchiveDocument[];
  contested: ContestedRecord[];
  backlog: ResearchBacklogItem[];
  sources: SourceRecord[];
  prevEra: EraChapter | null;
  nextEra: EraChapter | null;
}) {
  const { locale } = useLanguage();
  const sourcesById = useMemo(
    () => new Map(sources.map((s) => [s.id, s])),
    [sources]
  );

  const primaryAndInstitutionalDocs = documents.filter(
    (d) => d.sourceTier <= 2 || d.sourceCategory === "Primary Sources"
  );
  const independentAndOtherDocs = documents.filter(
    (d) => !primaryAndInstitutionalDocs.includes(d)
  );
  const bannerPhoto = getCuratedPhotoForEra(era.slug);

  return (
    <div>
      {/* 1. Reusable Cinematic Data-Driven Era Chapter Banner (Section 6.3) */}
      <ParallaxEraBanner era={era} photo={bannerPhoto} />

      <div className="max-w-archive mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
        {/* 2–3. Date-Validation Assessment & Institutional Metadata Placard */}
        <section
          aria-label="Date validation and institutional record metadata"
          className="pb-8 border-b border-stone-warm/70 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          <div className="lg:col-span-7 space-y-4">
            <div className="glass-panel rounded-sm p-5 border-l-4 border-l-ochre text-xs sm:text-sm text-ink/90 leading-relaxed space-y-1.5">
              <strong className="font-mono uppercase tracking-wider text-ochre block text-[11px]">
                Date-Validation Assessment
              </strong>
              <p>{era.dateValidationNote}</p>
              {era.startDate.uncertaintyNote ? (
                <p className="text-xs text-slate-archival pt-1">
                  • Start Date Note: {era.startDate.uncertaintyNote}
                </p>
              ) : null}
              {era.endDate.uncertaintyNote ? (
                <p className="text-xs text-slate-archival">
                  • End Date Note: {era.endDate.uncertaintyNote}
                </p>
              ) : null}
            </div>
          </div>

          <div className="lg:col-span-5">
            <ArchivalPlacard
              title="Institutional Record Placard"
              items={[
                {
                  label: "Catalog ID",
                  value: <span className="font-mono">{era.catalogId}</span>,
                },
                {
                  label: "Official Position",
                  value:
                    locale === "ha"
                      ? era.officialPositionHa
                      : era.officialPosition,
                },
                { label: "Institution", value: era.institution },
                { label: "Geographic Scope", value: era.scope },
                {
                  label: "Commencement",
                  value: (
                    <span className="flex flex-wrap items-center gap-1.5">
                      <span>{era.startDate.displayEn}</span>
                      <DatePrecisionTag precision={era.startDate.precision} />
                    </span>
                  ),
                },
                {
                  label: "Conclusion",
                  value: (
                    <span className="flex flex-wrap items-center gap-1.5">
                      <span>{era.endDate.displayEn}</span>
                      <DatePrecisionTag precision={era.endDate.precision} />
                    </span>
                  ),
                },
                {
                  label: "Visual Provenance",
                  value: (
                    <span className="text-xs text-slate-archival">
                      {bannerPhoto
                        ? `${bannerPhoto.catalogId} · ${bannerPhoto.credit} (${bannerPhoto.year})`
                        : era.mediaPlaceholderCaption}
                    </span>
                  ),
                },
              ]}
            />
          </div>
        </section>

      {/* 4 & 5. Historical Background + Political & Institutional Context */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-6 space-y-3">
          <h2 className="font-serif text-2xl font-bold text-ink pb-2 border-b border-hairline">
            Historical Background
          </h2>
          <p className="text-sm sm:text-base text-ink/90 leading-relaxed">
            {era.historicalBackground}
          </p>
        </div>
        <div className="lg:col-span-6 space-y-3">
          <h2 className="font-serif text-2xl font-bold text-ink pb-2 border-b border-hairline">
            Political &amp; Institutional Context
          </h2>
          <p className="text-sm sm:text-base text-ink/90 leading-relaxed">
            {era.politicalAndInstitutionalContext}
          </p>
        </div>
      </section>

      {/* 8. Legislative & Policy Highlights */}
      <section className="archive-surface rounded-sm p-6 space-y-3">
        <h2 className="font-serif text-xl font-bold text-ink">
          Documented Legislative, Policy &amp; Institutional Records
        </h2>
        <ul className="space-y-2 text-sm text-ink/90 list-disc pl-5">
          {era.legislativeOrPolicyHighlights.map((item, idx) => (
            <li key={idx} className="leading-relaxed">
              {item}
            </li>
          ))}
        </ul>
      </section>

      {/* 6. Key Chronological Events */}
      <section aria-labelledby="era-events-heading" className="space-y-4">
        <div className="flex items-center justify-between gap-2 pb-2 border-b border-hairline">
          <h2
            id="era-events-heading"
            className="font-serif text-2xl font-bold text-ink flex items-center gap-2"
          >
            <Calendar className="w-5 h-5 text-burgundy" aria-hidden="true" />
            <span>Key Chronological Events ({events.length})</span>
          </h2>
          <Link
            href={`/timeline?era=${era.id}`}
            className="text-xs font-medium text-burgundy hover:underline"
          >
            Open in Timeline
          </Link>
        </div>

        {events.length === 0 ? (
          <p className="text-sm text-slate-archival italic">
            No separately cataloged timeline events published for this era yet.
          </p>
        ) : (
          <div className="space-y-3">
            {events.map((ev) => (
              <article
                key={ev.id}
                className="archive-card rounded-sm p-5 flex flex-col md:flex-row md:items-start justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-semibold text-burgundy">
                      {ev.eventDate.displayEn}
                    </span>
                    <CatalogIdBadge catalogId={ev.catalogId} />
                    <span className="font-mono text-[10px] uppercase px-1.5 py-0.5 rounded-sm bg-parchment border border-hairline text-slate-archival">
                      {ev.recordType}
                    </span>
                  </div>
                  <h3 className="font-serif text-lg font-bold text-ink">
                    <Link
                      href={`/timeline?event=${encodeURIComponent(ev.catalogId)}`}
                      className="hover:text-burgundy"
                    >
                      {ev.title}
                    </Link>
                  </h3>
                  <p className="text-sm text-slate-archival leading-relaxed">
                    {ev.description}
                  </p>
                </div>
                <div className="shrink-0 flex flex-col items-start md:items-end gap-2">
                  <VerificationBadge status={ev.verificationStatus} compact />
                  <Link
                    href={`/timeline?event=${encodeURIComponent(ev.catalogId)}`}
                    className="text-xs font-medium text-burgundy hover:underline"
                  >
                    Inspect Event Dossier →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* 7. Associated Projects & Programmes */}
      <section aria-labelledby="era-projects-heading" className="space-y-4">
        <div className="flex items-center justify-between gap-2 pb-2 border-b border-hairline">
          <h2
            id="era-projects-heading"
            className="font-serif text-2xl font-bold text-ink flex items-center gap-2"
          >
            <FolderKanban className="w-5 h-5 text-burgundy" aria-hidden="true" />
            <span>Associated Projects &amp; Programmes ({projects.length})</span>
          </h2>
          <Link
            href={`/legacy?era=${era.id}`}
            className="text-xs font-medium text-burgundy hover:underline"
          >
            Filter in Legacy Database
          </Link>
        </div>

        {projects.length === 0 ? (
          <p className="text-sm text-slate-archival archive-surface p-4 rounded-sm">
            No capital projects or institutional programmes are currently published
            for this era. Relevant leads (e.g., WRECA engineering works, legislative
            bills) remain tracked in Research Gaps below until primary official
            documentation is inspected.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {projects.map((prj) => (
              <article
                key={prj.id}
                className="archive-card rounded-sm p-5 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <CatalogIdBadge catalogId={prj.catalogId} />
                    <VerificationBadge status={prj.verificationStatus} compact />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-ink">
                    <Link
                      href={`/legacy/${prj.id}`}
                      className="hover:text-burgundy"
                    >
                      {prj.title}
                    </Link>
                  </h3>
                  <p className="font-mono text-xs text-slate-archival">
                    {prj.sector} · {prj.lga}
                  </p>
                  <p className="text-xs text-slate-archival leading-relaxed">
                    {prj.shortSummary}
                  </p>
                  <LifecycleTracker events={prj.lifecycleEvents} compact />
                </div>

                <div className="pt-3 border-t border-hairline flex justify-end">
                  <Link
                    href={`/legacy/${prj.id}`}
                    className="inline-flex items-center gap-1 text-xs font-medium text-burgundy hover:underline"
                  >
                    <span>Examine Full Project Record</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* 9 & 10. Primary Documents & Independent Reporting */}
      <section aria-labelledby="era-docs-heading" className="space-y-6">
        <h2
          id="era-docs-heading"
          className="font-serif text-2xl font-bold text-ink pb-2 border-b border-hairline flex items-center gap-2"
        >
          <FileText className="w-5 h-5 text-burgundy" aria-hidden="true" />
          <span>Primary Documents, Independent Reporting &amp; Sources</span>
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-3">
            <h3 className="font-serif text-lg font-semibold text-ink">
              Primary &amp; Institutional Documents ({primaryAndInstitutionalDocs.length})
            </h3>
            {primaryAndInstitutionalDocs.length === 0 ? (
              <p className="text-xs text-slate-archival archive-surface p-4 rounded-sm">
                Primary official gazettes or signed institutional records for this era
                have not yet been ingested; see Research Gaps below.
              </p>
            ) : (
              <div className="space-y-3">
                {primaryAndInstitutionalDocs.map((doc) => (
                  <Link
                    key={doc.id}
                    href={`/library/${doc.id}`}
                    className="block archive-card p-4 rounded-sm hover:border-burgundy"
                  >
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <CatalogIdBadge catalogId={doc.catalogId} />
                      <SourceTierBadge tier={doc.sourceTier} />
                    </div>
                    <p className="text-sm font-semibold text-ink">{doc.title}</p>
                    <p className="text-xs text-slate-archival mt-1">
                      {doc.issuingInstitution}
                    </p>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-3">
            <h3 className="font-serif text-lg font-semibold text-ink">
              Independent Reporting, Academic &amp; Oral History Dossiers (
              {independentAndOtherDocs.length})
            </h3>
            {independentAndOtherDocs.length === 0 ? (
              <p className="text-xs text-slate-archival archive-surface p-4 rounded-sm">
                No standalone independent reporting dossiers attached to this era yet.
              </p>
            ) : (
              <div className="space-y-3">
                {independentAndOtherDocs.map((doc) => (
                  <Link
                    key={doc.id}
                    href={`/library/${doc.id}`}
                    className="block archive-card p-4 rounded-sm hover:border-burgundy"
                  >
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <CatalogIdBadge catalogId={doc.catalogId} />
                      <SourceTierBadge tier={doc.sourceTier} />
                    </div>
                    <p className="text-sm font-semibold text-ink">{doc.title}</p>
                    <p className="text-xs text-slate-archival mt-1">
                      {doc.issuingInstitution} ·{" "}
                      {doc.publicationDate?.displayEn ?? "Undated"}
                    </p>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="space-y-3 pt-2">
          <h3 className="font-serif text-lg font-semibold text-ink">
            Era-Level Source Citations
          </h3>
          <CitationList citations={era.citations} sourcesById={sourcesById} />
        </div>
      </section>

      {/* 11. Historical Controversies & Competing Interpretations (Structured) */}
      <section id="contested" aria-labelledby="era-contested-heading" className="space-y-4">
        <div className="pb-2 border-b border-hairline">
          <h2
            id="era-contested-heading"
            className="font-serif text-2xl font-bold text-ink flex items-center gap-2"
          >
            <Scale className="w-5 h-5 text-burgundy" aria-hidden="true" />
            <span>
              Historical Controversies &amp; Competing Interpretations (
              {contested.length})
            </span>
          </h2>
          <p className="text-xs text-slate-archival mt-1">
                Structured archival comparison preserving official institutional records,
            independent evidence, and documented alternative accounts without
            partisan commentary.
          </p>
        </div>

        {contested.length === 0 ? (
          <p className="text-sm text-slate-archival archive-surface p-4 rounded-sm">
            No contested historical records are currently cataloged specifically
            within this era chapter. Researchers may submit documented disputes via
            the Methodology correction workflow.
          </p>
        ) : (
          <div className="space-y-5">
            {contested.map((item) => (
              <article
                key={item.id}
                className="archive-card rounded-sm p-5 sm:p-6 border-l-4 border-l-burgundy space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-hairline">
                  <div className="flex flex-wrap items-center gap-2">
                    <CatalogIdBadge catalogId={item.catalogId} />
                    <VerificationBadge status={item.archivalStatus} compact />
                  </div>
                  <span className="font-mono text-[11px] text-slate-archival">
                    Last Reviewed: {item.lastReviewedDate}
                  </span>
                </div>

                <div>
                  <h3 className="font-serif text-xl font-bold text-ink">
                    {item.title}
                  </h3>
                  <p className="text-xs text-burgundy font-medium mt-1">
                    Disputed Detail: {item.disputedDetail}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
                  <div className="archive-surface p-4 rounded-sm space-y-1">
                    <h4 className="font-mono uppercase tracking-wider text-slate-archival font-semibold">
                      Official &amp; Institutional Record
                    </h4>
                    <p className="text-ink/90">{item.officialRecord}</p>
                  </div>
                  <div className="archive-surface p-4 rounded-sm space-y-1">
                    <h4 className="font-mono uppercase tracking-wider text-navy font-semibold">
                      Independent Evidence
                    </h4>
                    <p className="text-ink/90">{item.independentEvidence}</p>
                  </div>
                  <div className="archive-surface p-4 rounded-sm space-y-1">
                    <h4 className="font-mono uppercase tracking-wider text-ochre font-semibold">
                      Criticism &amp; Alternative Accounts
                    </h4>
                    <p className="text-ink/90">{item.alternativeAccounts}</p>
                  </div>
                  <div className="bg-ivory border border-gold/60 p-4 rounded-sm space-y-1">
                    <h4 className="font-mono uppercase tracking-wider text-gold-accessible font-semibold">
                      Archival Assessment
                    </h4>
                    <p className="text-ink/90">{item.editorialAssessment}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* 12. Research Gaps & Pending Primary Acquisitions */}
      <section aria-labelledby="era-gaps-heading" className="space-y-4">
        <h2
          id="era-gaps-heading"
          className="font-serif text-2xl font-bold text-ink pb-2 border-b border-hairline flex items-center gap-2"
        >
          <HelpCircle className="w-5 h-5 text-ochre" aria-hidden="true" />
          <span>Research Gaps &amp; Primary Source Acquisition Needs</span>
        </h2>

        <div className="archive-surface rounded-sm p-5 sm:p-6 space-y-4">
          <ul className="space-y-2 text-sm text-ink/90">
            {era.researchGaps.map((gap, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <AlertTriangle
                  className="w-4 h-4 text-ochre shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{gap}</span>
              </li>
            ))}
          </ul>

          {backlog.length > 0 ? (
            <div className="pt-4 border-t border-hairline space-y-2">
              <p className="font-mono text-xs uppercase tracking-wider text-slate-archival">
                Logged Research Backlog Dossiers for this Era
              </p>
              {backlog.map((b) => (
                <div
                  key={b.id}
                  className="bg-ivory border border-hairline rounded-sm p-3.5 text-xs space-y-1"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <CatalogIdBadge catalogId={b.catalogId} />
                    <span className="font-mono text-burgundy font-semibold">
                      {b.priority} Priority
                    </span>
                  </div>
                  <p className="font-medium text-ink">{b.topic}</p>
                  <p className="text-slate-archival">{b.notes}</p>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </section>

      {/* Previous / Next Era Navigation */}
      <nav
        aria-label="Adjacent era chapters"
        className="pt-8 border-t border-hairline flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4"
      >
        {prevEra ? (
          <Link
            href={`/eras/${prevEra.slug}`}
            className="archive-card p-4 rounded-sm flex items-center gap-3 hover:border-burgundy"
          >
            <ArrowLeft className="w-4 h-4 text-burgundy shrink-0" aria-hidden="true" />
            <div>
              <p className="font-mono text-[10px] uppercase text-slate-archival">
                Previous Era ({prevEra.eraNumber})
              </p>
              <p className="font-serif text-sm font-bold text-ink">
                {prevEra.title}
              </p>
            </div>
          </Link>
        ) : (
          <div />
        )}
        {nextEra ? (
          <Link
            href={`/eras/${nextEra.slug}`}
            className="archive-card p-4 rounded-sm flex items-center justify-end gap-3 text-right hover:border-burgundy"
          >
            <div>
              <p className="font-mono text-[10px] uppercase text-slate-archival">
                Next Chapter ({nextEra.eraNumber})
              </p>
              <p className="font-serif text-sm font-bold text-ink">
                {nextEra.title}
              </p>
            </div>
            <ArrowRight className="w-4 h-4 text-burgundy shrink-0" aria-hidden="true" />
          </Link>
        ) : null}
      </nav>
      </div>
    </div>
  );
}
