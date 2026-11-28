import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BookOpen, ExternalLink, Languages, Mic } from "lucide-react";
import { EditorialPageShell } from "@/components/templates/EditorialPageShell";
import { archiveRepository } from "@/lib/database/repository";
import {
  CatalogIdBadge,
  SourceTierBadge,
  VerificationBadge,
} from "@/components/archive/ArchivalBadges";
import { CitationList } from "@/components/archive/ArchivalPlacard";
import { TRANSLATION_STATUS_LABELS } from "@/lib/archive/constants";
import { formatDocumentCitation } from "@/lib/citations/formatter";

export const dynamicParams = false;

export function generateStaticParams() {
  return archiveRepository.getSpeeches().map((s) => ({ id: s.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const speech = archiveRepository.getSpeechById(id);
  if (!speech) return { title: "Speech Record Not Found" };
  return {
    title: `${speech.title} (${speech.catalogId})`,
    description: speech.description.slice(0, 160),
  };
}

export default async function SpeechDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const speech = archiveRepository.getSpeechById(id);
  if (!speech) notFound();

  const sources = archiveRepository.getSourcesByIds(
    speech.citations.map((c) => c.sourceId)
  );
  const relatedEvents = speech.relatedEventIds
    .map((eid) => archiveRepository.getTimelineEventById(eid))
    .filter((e): e is NonNullable<typeof e> => Boolean(e));
  const relatedEras = speech.relatedEraIds
    .map((eid) => archiveRepository.getEraById(eid))
    .filter((e): e is NonNullable<typeof e> => Boolean(e));

  const apaCitation = formatDocumentCitation(speech, "APA");

  return (
    <EditorialPageShell
      eyebrow={`Speech & Statement Record · ${speech.documentType}`}
      title={speech.title}
      subtitle={speech.titleHa ? `Hausa: ${speech.titleHa}` : undefined}
      breadcrumbs={[
        { label: "Document Library", href: "/library" },
        { label: "Speeches & Statements", href: "/speeches" },
        { label: speech.catalogId },
      ]}
      headerActions={
        <div className="flex flex-wrap items-center gap-2">
          <CatalogIdBadge catalogId={speech.catalogId} />
          <SourceTierBadge tier={speech.sourceTier} />
          <VerificationBadge status={speech.verificationStatus} compact />
        </div>
      }
    >
      {/* Structured Speech Metadata */}
      <section className="glass-panel rounded-sm p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 text-sm">
        <div>
          <p className="font-mono text-[11px] uppercase text-slate-archival">
            Speaker Attribution
          </p>
          <p className="font-semibold text-ink mt-1">
            {speech.author ?? "Senator Rabiu Musa Kwankwaso (Attributed Remarks)"}
          </p>
        </div>
        <div>
          <p className="font-mono text-[11px] uppercase text-slate-archival">
            Venue / Host Institution
          </p>
          <p className="font-semibold text-ink mt-1">
            {speech.issuingInstitution}
          </p>
        </div>
        <div>
          <p className="font-mono text-[11px] uppercase text-slate-archival">
            Date Recorded / Published
          </p>
          <p className="font-semibold text-ink mt-1">
            {speech.eventDate?.displayEn ?? speech.publicationDate?.displayEn ?? "Not Established"}
          </p>
        </div>
        <div>
          <p className="font-mono text-[11px] uppercase text-slate-archival">
            Original Language &amp; Translation
          </p>
          <p className="font-semibold text-ink mt-1">{speech.originalLanguage}</p>
          <p className="font-mono text-[11px] text-slate-archival">
            HA: {TRANSLATION_STATUS_LABELS[speech.transcriptHaStatus].en}
          </p>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-6">
          {/* Transcript / Archival Abstract */}
          <section className="archive-card rounded-sm p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-stone-warm/60">
              <h2 className="font-serif text-xl font-bold text-ink flex items-center gap-2">
                <Mic className="w-4 h-4 text-crimson-deep" aria-hidden="true" />
                <span>Archival Transcript &amp; Documentary Summary</span>
              </h2>
              <Link
                href={`/library/${speech.id}/read`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-crimson-deep text-gallery-white text-xs font-medium hover:bg-crimson-obsidian"
              >
                <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Open Full Bilingual Reader</span>
              </Link>
            </div>
            <div className="whitespace-pre-line text-sm text-ink/90 leading-relaxed max-w-reading">
              {speech.transcriptEn}
            </div>
            {speech.transcriptHa ? (
              <div className="pt-4 border-t border-stone-warm/60 space-y-2">
                <p className="font-mono text-[11px] uppercase text-crimson-deep flex items-center gap-1.5 font-semibold">
                  <Languages className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>
                    Hausa Summary ({TRANSLATION_STATUS_LABELS[speech.transcriptHaStatus].ha})
                  </span>
                </p>
                <div className="whitespace-pre-line text-sm text-slate-archival leading-relaxed max-w-reading">
                  {speech.transcriptHa}
                </div>
              </div>
            ) : null}
          </section>

          {/* Citations */}
          <section className="archive-card rounded-sm p-6 space-y-4">
            <h2 className="font-serif text-xl font-bold text-ink">
              Source Citations ({sources.length})
            </h2>
            <CitationList citations={speech.citations} sources={sources} />
          </section>
        </div>

        <aside className="lg:col-span-4 space-y-5">
          <section className="glass-panel rounded-sm p-5 space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-wider text-crimson-deep font-semibold">
              Audio / Video &amp; External Reference
            </h2>
            <p className="text-xs text-slate-archival leading-relaxed">
              {speech.copyrightNotice}
            </p>
            {speech.originalUrl ? (
              <a
                href={speech.originalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-sm bg-crimson-deep text-gallery-white text-xs font-medium hover:bg-crimson-obsidian"
              >
                <span>Open Original Broadcast / Event Source</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            ) : null}
          </section>

          <section className="archive-surface rounded-sm p-5 space-y-2">
            <h2 className="font-mono text-xs uppercase tracking-wider text-ink font-semibold">
              Recommended Citation (APA)
            </h2>
            <p className="font-mono text-xs text-slate-archival leading-relaxed break-words bg-gallery-white p-3 rounded-sm border border-stone-warm/60">
              {apaCitation}
            </p>
          </section>

          {relatedEras.length > 0 || relatedEvents.length > 0 ? (
            <section className="glass-panel rounded-sm p-5 space-y-3">
              <h2 className="font-mono text-xs uppercase tracking-wider text-crimson-deep font-semibold">
                Connected Archive Records
              </h2>
              <ul className="space-y-2 text-xs">
                {relatedEras.map((e) => (
                  <li key={e.id}>
                    <Link
                      href={`/eras/${e.slug}`}
                      className="text-ink hover:text-crimson-deep hover:underline inline-flex items-center gap-1"
                    >
                      <span>Era {e.eraNumber}: {e.title}</span>
                      <ArrowRight className="w-3 h-3" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
                {relatedEvents.map((ev) => (
                  <li key={ev.id}>
                    <Link
                      href={`/timeline/${ev.id}`}
                      className="text-ink hover:text-crimson-deep hover:underline inline-flex items-center gap-1"
                    >
                      <span>Event: {ev.title}</span>
                      <ArrowRight className="w-3 h-3" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </aside>
      </div>
    </EditorialPageShell>
  );
}
