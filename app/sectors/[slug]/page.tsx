import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Calendar, FileText, FolderKanban, MapPin } from "lucide-react";
import { EditorialPageShell } from "@/components/templates/EditorialPageShell";
import { archiveRepository } from "@/lib/database/repository";
import { SECTOR_TAXONOMY, toLocationSlug } from "@/lib/archive/slugs";
import {
  CatalogIdBadge,
  VerificationBadge,
} from "@/components/archive/ArchivalBadges";

export const dynamicParams = false;

export function generateStaticParams() {
  return SECTOR_TAXONOMY.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const detail = archiveRepository.getSectorDetail(slug);
  if (!detail) return { title: "Sector Not Found" };
  return {
    title: `${detail.meta.name} — Archive Sector`,
    description: detail.meta.description,
  };
}

export default async function SectorDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const detail = archiveRepository.getSectorDetail(slug);
  if (!detail) notFound();

  const {
    meta,
    projects,
    secondaryProjects,
    events,
    documents,
    locations,
    eras,
    verificationCounts,
    breakdown,
  } = detail;

  return (
    <EditorialPageShell
      eyebrow="Sector Dossier · Controlled Archival Classification"
      title={meta.name}
      subtitle={meta.description}
      breadcrumbs={[
        { label: "Legacy Database", href: "/legacy" },
        { label: "Sector Directory", href: "/sectors" },
        { label: meta.name },
      ]}
      headerActions={
        <Link
          href={`/legacy?sector=${encodeURIComponent(meta.name)}`}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-crimson-deep text-gallery-white text-xs font-medium hover:bg-crimson-obsidian"
        >
          <span>Filter in Legacy Database</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
      }
    >
      {/* Summary Strip */}
      <section className="grid grid-cols-2 sm:grid-cols-5 gap-4">
        {[
          { label: "Primary Unique Records", value: projects.length },
          { label: "First Admin (1999–2003)", value: breakdown.firstAdminCount },
          { label: "Second Admin (2011–2015)", value: breakdown.secondAdminCount },
          { label: "Secondary Associations", value: secondaryProjects.length },
          { label: "Represented Locations", value: locations.length },
        ].map((stat) => (
          <div key={stat.label} className="glass-panel rounded-sm p-4">
            <p className="font-serif text-2xl sm:text-3xl font-bold text-crimson-deep">
              {stat.value}
            </p>
            <p className="font-mono text-[11px] uppercase text-slate-archival mt-0.5">
              {stat.label}
            </p>
          </div>
        ))}
      </section>

      {/* Verification & Geographic Breakdown */}
      {projects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <section className="archive-surface rounded-sm p-5 space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-wider text-crimson-deep font-semibold">
              Verification Breakdown
            </h2>
            <div className="flex flex-wrap gap-2">
              {Object.entries(verificationCounts).map(([status, count]) => (
                <span
                  key={status}
                  className="font-mono text-xs px-2.5 py-1 rounded-sm bg-gallery-white border border-stone-warm/70 text-ink"
                >
                  {status}: <strong>{count}</strong>
                </span>
              ))}
            </div>
          </section>

          <section className="archive-surface rounded-sm p-5 space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-wider text-crimson-deep font-semibold flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Geographic Distribution</span>
            </h2>
            <div className="flex flex-wrap gap-2">
              {locations.map((loc) => (
                <Link
                  key={loc}
                  href={`/locations/${toLocationSlug(loc)}`}
                  className="font-mono text-xs px-2.5 py-1 rounded-sm bg-gallery-white border border-stone-warm/70 text-ink hover:border-crimson hover:text-crimson-deep"
                >
                  {loc}
                </Link>
              ))}
            </div>
          </section>
        </div>
      ) : null}

      {/* Sector Projects */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-serif text-2xl font-bold text-ink flex items-center gap-2">
            <FolderKanban className="w-5 h-5 text-crimson-deep" aria-hidden="true" />
            <span>Primary Sector Records ({projects.length})</span>
          </h2>
          <p className="font-mono text-xs text-slate-archival">
            {breakdown.individualProjectsCount} projects ·{" "}
            {breakdown.programmesCount} programmes ·{" "}
            {breakdown.policyActivitiesCount} policy &amp; institutional
          </p>
        </div>

        {projects.length === 0 ? (
          <div className="glass-panel rounded-sm p-6 space-y-3">
            <p className="text-sm text-ink font-medium">
              No published projects are currently cataloged under {meta.name}.
            </p>
            <p className="text-xs sm:text-sm text-slate-archival leading-relaxed max-w-2xl">
              Absence of records here reflects current archival documentation
              progress rather than absence of historical activity. Researchers
              with official gazettes, ministry reports, or independent field
              documentation in this sector may submit evidence for verification.
            </p>
            <Link
              href="/contribute"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-crimson-deep hover:underline"
            >
              <span>Submit Primary Evidence for {meta.name}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {projects.map((prj) => (
              <article
                key={prj.id}
                className="glass-panel glass-panel--interactive rounded-sm p-5 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <CatalogIdBadge catalogId={prj.catalogId} />
                      <span className="font-mono text-[10px] px-2 py-0.5 rounded-[2px] bg-parchment border border-stone-warm text-ink">
                        {prj.recordType}
                      </span>
                      <span className="font-mono text-[10px] px-2 py-0.5 rounded-[2px] bg-brand-light border border-brand-primary/25 text-brand-deep">
                        {prj.lifecycleStatus}
                      </span>
                    </div>
                    <VerificationBadge status={prj.verificationStatus} compact />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-ink">
                    <Link
                      href={`/legacy/${prj.id}`}
                      className="hover:text-crimson-deep"
                    >
                      {prj.title}
                    </Link>
                  </h3>
                  <p className="font-mono text-xs text-slate-archival">
                    {prj.administration} · {prj.lga}
                  </p>
                  <p className="text-sm text-slate-archival leading-relaxed">
                    {prj.shortSummary}
                  </p>
                </div>
                <div className="pt-3 border-t border-stone-warm/60 flex items-center justify-between gap-2">
                  <Link
                    href={`/legacy/${prj.id}`}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-crimson-deep hover:underline"
                  >
                    <span>Open Project Detail</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                  {prj.completeness ? (
                    <span className="font-mono text-[10px] text-slate-archival">
                      {prj.completeness.status} ({prj.completeness.documentedCount}/9)
                    </span>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Secondary Sector Associations — Explicitly Excluded from Primary Count */}
      {secondaryProjects.length > 0 ? (
        <section className="space-y-4 pt-4 border-t border-stone-warm/70">
          <div className="space-y-1">
            <h2 className="font-serif text-xl font-bold text-ink">
              Secondary Sector Associations ({secondaryProjects.length})
            </h2>
            <p className="text-xs text-slate-archival">
              These records are primarily classified under another sector and
              are shown here strictly for cross-disciplinary reference — they
              are not double-counted in the {projects.length} primary records
              above.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {secondaryProjects.map((prj) => (
              <Link
                key={prj.id}
                href={`/legacy/${prj.id}`}
                className="archive-surface rounded-sm p-4 hover:border-crimson-deep transition-colors space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2 font-mono text-[10px] text-slate-archival">
                  <span>{prj.catalogId}</span>
                  <span>Primary: {prj.sector}</span>
                </div>
                <p className="text-sm font-semibold text-crimson-deep leading-snug">
                  {prj.title}
                </p>
                <p className="text-[11px] text-slate-archival">
                  {prj.administration} · {prj.lga}
                </p>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      {/* Related Timeline Events, Documents & Eras */}
      {(events.length > 0 || documents.length > 0 || eras.length > 0) ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-2">
          {events.length > 0 ? (
            <section className="archive-card rounded-sm p-5 space-y-3">
              <h2 className="font-serif text-lg font-bold text-ink flex items-center gap-2">
                <Calendar className="w-4 h-4 text-crimson-deep" aria-hidden="true" />
                <span>Related Chronological Events ({events.length})</span>
              </h2>
              <ul className="space-y-2.5">
                {events.map((ev) => (
                  <li key={ev.id} className="text-sm">
                    <Link
                      href={`/timeline/${ev.id}`}
                      className="font-medium text-ink hover:text-crimson-deep hover:underline"
                    >
                      {ev.sortYear} — {ev.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {documents.length > 0 ? (
            <section className="archive-card rounded-sm p-5 space-y-3">
              <h2 className="font-serif text-lg font-bold text-ink flex items-center gap-2">
                <FileText className="w-4 h-4 text-crimson-deep" aria-hidden="true" />
                <span>Related Library Documents ({documents.length})</span>
              </h2>
              <ul className="space-y-2.5">
                {documents.map((doc) => (
                  <li key={doc.id} className="text-sm">
                    <Link
                      href={`/library/${doc.id}`}
                      className="font-medium text-ink hover:text-crimson-deep hover:underline"
                    >
                      {doc.title}
                    </Link>
                    <span className="block font-mono text-[11px] text-slate-archival">
                      {doc.catalogId} · Tier {doc.sourceTier}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>
      ) : null}
    </EditorialPageShell>
  );
}
