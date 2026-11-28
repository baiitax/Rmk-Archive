import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Building2,
  Calendar,
  FileText,
  FolderKanban,
  Globe,
  MapPin,
  Scale,
} from "lucide-react";
import { archiveRepository } from "@/lib/database/repository";
import { EditorialPageShell } from "@/components/templates/EditorialPageShell";
import {
  CatalogIdBadge,
  DatePrecisionTag,
  VerificationBadge,
} from "@/components/archive/ArchivalBadges";
import { CitationList } from "@/components/archive/ArchivalPlacard";
import { toLocationSlug } from "@/lib/archive/slugs";

export const dynamicParams = false;

export function generateStaticParams() {
  return archiveRepository.getTimelineEvents().map((ev) => ({
    id: ev.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const event = archiveRepository.getTimelineEventById(id);
  if (!event) return { title: "Timeline Event Not Found" };

  return {
    title: `${event.title} (${event.catalogId})`,
    description: event.description.slice(0, 160),
  };
}

export default async function TimelineEventDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const event = archiveRepository.getTimelineEventById(id);
  if (!event || event.workflowState !== "Published") {
    notFound();
  }

  const era = archiveRepository.getEraById(event.eraId);
  const relatedProjects = event.relatedProjectIds
    .map((pid) => archiveRepository.getProjectById(pid))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
  const relatedDocs = event.relatedDocumentIds
    .map((did) => archiveRepository.getDocumentById(did))
    .filter((d): d is NonNullable<typeof d> => Boolean(d));
  const relatedContested = event.relatedContestedIds
    .map((cid) => archiveRepository.getContestedById(cid))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));
  const sources = archiveRepository.getSourcesByIds(
    event.citations.map((c) => c.sourceId)
  );
  const { previous, next } = archiveRepository.getAdjacentTimelineEvents(
    event.id
  );

  return (
    <EditorialPageShell
      eyebrow={`Timeline Event Record · ${event.recordType} · ${event.scope}`}
      title={event.title}
      subtitle={event.titleHa ? `Hausa Title: ${event.titleHa}` : undefined}
      breadcrumbs={[
        { label: "Historical Timeline", href: "/timeline" },
        { label: event.catalogId },
      ]}
      headerActions={
        <div className="flex flex-wrap items-center gap-2">
          <CatalogIdBadge catalogId={event.catalogId} />
          <VerificationBadge status={event.verificationStatus} compact />
        </div>
      }
    >
      {/* Structured Metadata Strip */}
      <section className="glass-panel rounded-sm p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="space-y-1">
          <p className="font-mono text-[11px] uppercase tracking-wider text-slate-archival flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-crimson-deep" aria-hidden="true" />
            <span>Date &amp; Precision</span>
          </p>
          <p className="text-sm font-semibold text-ink">
            {event.eventDate.displayEn}
          </p>
          <div className="pt-0.5">
            <DatePrecisionTag precision={event.eventDate.precision} />
          </div>
        </div>

        <div className="space-y-1">
          <p className="font-mono text-[11px] uppercase tracking-wider text-slate-archival flex items-center gap-1.5">
            <Building2 className="w-3.5 h-3.5 text-crimson-deep" aria-hidden="true" />
            <span>Relevant Institution</span>
          </p>
          <p className="text-sm font-semibold text-ink">
            {event.institutionalContext}
          </p>
        </div>

        <div className="space-y-1">
          <p className="font-mono text-[11px] uppercase tracking-wider text-slate-archival flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-crimson-deep" aria-hidden="true" />
            <span>Geographic Scope &amp; Location</span>
          </p>
          <p className="text-sm font-semibold text-ink">{event.location}</p>
          <Link
            href={`/locations/${toLocationSlug(
              event.scope === "Kano State" ? "Kano State" : event.scope
            )}`}
            className="font-mono text-[11px] text-crimson-deep hover:underline inline-flex items-center gap-1"
          >
            <Globe className="w-3 h-3" aria-hidden="true" />
            <span>{event.scope}</span>
          </Link>
        </div>

        <div className="space-y-1">
          <p className="font-mono text-[11px] uppercase tracking-wider text-slate-archival">
            Historical Era Association
          </p>
          {era ? (
            <Link
              href={`/eras/${era.slug}`}
              className="text-sm font-semibold text-crimson-deep hover:underline block"
            >
              Era {era.eraNumber}: {era.title}
            </Link>
          ) : (
            <p className="text-sm text-slate-archival">Unassigned</p>
          )}
        </div>
      </section>

      {/* Date Uncertainty / Research Note */}
      {event.eventDate.uncertaintyNote ? (
        <aside className="bg-brand-light/70 border border-brand-primary/20 rounded-sm p-4 flex items-start gap-3 text-sm text-ink">
          <AlertCircle className="w-4 h-4 text-ochre shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-0.5">
            <p className="font-mono text-[11px] uppercase tracking-wider text-ochre font-semibold">
              Date-Precision &amp; Research Note
            </p>
            <p className="text-xs sm:text-sm leading-relaxed">
              {event.eventDate.uncertaintyNote}
            </p>
          </div>
        </aside>
      ) : null}

      {/* Main Historical Description + Bilingual Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-6">
          <section className="archive-card rounded-sm p-6 space-y-4">
            <h2 className="font-serif text-xl font-bold text-ink">
              Historical Description
            </h2>
            <p className="text-sm sm:text-base text-ink/90 leading-relaxed max-w-reading">
              {event.description}
            </p>
            {event.descriptionHa ? (
              <div className="pt-4 border-t border-stone-warm/60 space-y-1.5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-archival">
                  Hausa Editorial Summary
                </p>
                <p className="text-sm text-slate-archival leading-relaxed max-w-reading">
                  {event.descriptionHa}
                </p>
              </div>
            ) : null}
          </section>

          {/* Source Citations */}
          <section className="archive-card rounded-sm p-6 space-y-4">
            <h2 className="font-serif text-xl font-bold text-ink">
              Source Citations &amp; Provenance ({sources.length})
            </h2>
            <CitationList citations={event.citations} sources={sources} />
          </section>
        </div>

        {/* Cross-Linked Records Sidebar */}
        <aside className="lg:col-span-4 space-y-5">
          {relatedProjects.length > 0 ? (
            <section className="glass-panel rounded-sm p-5 space-y-3">
              <h2 className="font-mono text-xs uppercase tracking-wider text-crimson-deep font-semibold flex items-center gap-1.5">
                <FolderKanban className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Related Legacy Projects ({relatedProjects.length})</span>
              </h2>
              <ul className="space-y-2.5">
                {relatedProjects.map((prj) => (
                  <li key={prj.id} className="pb-2.5 border-b border-stone-warm/50 last:border-0 last:pb-0">
                    <Link
                      href={`/legacy/${prj.id}`}
                      className="text-sm font-medium text-ink hover:text-crimson-deep hover:underline block"
                    >
                      {prj.title}
                    </Link>
                    <p className="font-mono text-[11px] text-slate-archival mt-0.5">
                      {prj.catalogId} · {prj.sector}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {relatedDocs.length > 0 ? (
            <section className="glass-panel rounded-sm p-5 space-y-3">
              <h2 className="font-mono text-xs uppercase tracking-wider text-crimson-deep font-semibold flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Related Documents ({relatedDocs.length})</span>
              </h2>
              <ul className="space-y-2.5">
                {relatedDocs.map((doc) => (
                  <li key={doc.id} className="pb-2.5 border-b border-stone-warm/50 last:border-0 last:pb-0">
                    <Link
                      href={`/library/${doc.id}`}
                      className="text-sm font-medium text-ink hover:text-crimson-deep hover:underline block"
                    >
                      {doc.title}
                    </Link>
                    <p className="font-mono text-[11px] text-slate-archival mt-0.5">
                      {doc.catalogId} · Tier {doc.sourceTier}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {relatedContested.length > 0 ? (
            <section className="glass-panel rounded-sm p-5 space-y-3">
              <h2 className="font-mono text-xs uppercase tracking-wider text-crimson-deep font-semibold flex items-center gap-1.5">
                <Scale className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Related Contested Issues ({relatedContested.length})</span>
              </h2>
              <ul className="space-y-2.5">
                {relatedContested.map((cnt) => (
                  <li key={cnt.id} className="text-xs text-slate-archival space-y-1">
                    <p className="font-semibold text-ink">{cnt.title}</p>
                    <p className="line-clamp-3">{cnt.eventSummary}</p>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          <section className="archive-surface rounded-sm p-4 space-y-2 text-xs text-slate-archival">
            <p className="font-mono uppercase text-[11px] text-ink font-semibold">
              Have Primary Documentation?
            </p>
            <p>
              Researchers holding an official gazette, Hansard volume, or
              verified correction for <code className="font-mono">{event.catalogId}</code>{" "}
              may submit structured provenance for editorial review.
            </p>
            <Link
              href={`/contribute?catalogId=${encodeURIComponent(event.catalogId)}`}
              className="inline-flex items-center gap-1 text-crimson-deep font-medium hover:underline"
            >
              <span>Submit Evidence or Correction</span>
              <ArrowRight className="w-3 h-3" aria-hidden="true" />
            </Link>
          </section>
        </aside>
      </div>

      {/* Previous & Next Chronological Navigation */}
      <nav
        aria-label="Chronological event navigation"
        className="pt-6 border-t border-stone-warm/70 grid grid-cols-1 sm:grid-cols-2 gap-4"
      >
        <div>
          {previous ? (
            <Link
              href={`/timeline/${previous.id}`}
              className="glass-panel glass-panel--interactive rounded-sm p-4 block space-y-1"
            >
              <p className="font-mono text-[11px] uppercase text-slate-archival flex items-center gap-1">
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Previous Event · {previous.sortYear}</span>
              </p>
              <p className="font-serif text-base font-bold text-ink line-clamp-1">
                {previous.title}
              </p>
            </Link>
          ) : null}
        </div>
        <div>
          {next ? (
            <Link
              href={`/timeline/${next.id}`}
              className="glass-panel glass-panel--interactive rounded-sm p-4 block text-left sm:text-right space-y-1"
            >
              <p className="font-mono text-[11px] uppercase text-slate-archival inline-flex items-center gap-1">
                <span>Next Event · {next.sortYear}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </p>
              <p className="font-serif text-base font-bold text-ink line-clamp-1">
                {next.title}
              </p>
            </Link>
          ) : null}
        </div>
      </nav>
    </EditorialPageShell>
  );
}
