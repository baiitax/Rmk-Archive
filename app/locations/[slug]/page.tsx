import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Building2,
  Calendar,
  Camera,
  ClipboardList,
  FolderKanban,
  HelpCircle,
} from "lucide-react";
import { EditorialPageShell } from "@/components/templates/EditorialPageShell";
import { archiveRepository } from "@/lib/database/repository";
import { LOCATION_TAXONOMY } from "@/lib/archive/slugs";
import {
  getLgaRegisterEntryByName,
  getLinkedDossierId,
  getRegisterRowsByLgaName,
} from "@/data/legacy/master-register";
import {
  CatalogIdBadge,
  VerificationBadge,
} from "@/components/archive/ArchivalBadges";
import { ParallaxImageFrame } from "@/components/motion/ParallaxImageFrame";

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCATION_TAXONOMY.map((loc) => ({ slug: loc.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const detail = archiveRepository.getLocationDetail(slug);
  if (!detail) return { title: "Location Not Found" };
  return {
    title: `${detail.meta.name} — Geographic Archive`,
    description: detail.meta.description,
  };
}

export default async function LocationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const detail = archiveRepository.getLocationDetail(slug);
  if (!detail) notFound();

  const {
    meta,
    projects,
    statewideProjects,
    events,
    media,
    institutions,
    sources,
    backlog,
  } = detail;
  const lgaRegisterEntry = getLgaRegisterEntryByName(meta.name);
  const registerRows = getRegisterRowsByLgaName(meta.name);

  return (
    <EditorialPageShell
      eyebrow={`${meta.category} · ${meta.parentJurisdiction}`}
      title={meta.name}
      subtitle={meta.description}
      breadcrumbs={[
        { label: "Legacy Database", href: "/legacy" },
        { label: "Geographic Directory", href: "/locations" },
        { label: meta.name },
      ]}
      headerActions={
        <Link
          href={`/legacy?lga=${encodeURIComponent(meta.name)}`}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-crimson-deep text-gallery-white text-xs font-medium hover:bg-crimson-obsidian"
        >
          <span>Filter Projects in Ledger</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
      }
    >
      {/* Telemetry */}
      <section className="grid grid-cols-2 sm:grid-cols-5 gap-4">
        {[
          {
            label: "LGA-Specific Records",
            value: projects.length,
          },
          {
            label: "Statewide Programmes",
            value: statewideProjects.length,
          },
          { label: "Timeline Events", value: events.length },
          { label: "Archival Photographs", value: media.length },
          { label: "Linked Sources", value: sources.length },
        ].map((s) => (
          <div key={s.label} className="glass-panel rounded-sm p-4">
            <p className="font-serif text-2xl sm:text-3xl font-bold text-crimson-deep">
              {s.value}
            </p>
            <p className="font-mono text-[11px] uppercase text-slate-archival mt-0.5">
              {s.label}
            </p>
          </div>
        ))}
      </section>

      {/* Authoritative 44-LGA Master Register Entry */}
      {lgaRegisterEntry ? (
        <section className="rounded-sm surface-cinema text-white border border-brand-primary/40 p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs uppercase tracking-wider text-brand-light">
              {lgaRegisterEntry.lgaCode} · {lgaRegisterEntry.senatorialZone} ·{" "}
              {lgaRegisterEntry.spatialTier}
            </span>
            <span className="font-mono text-[11px] text-white/65">
              Master Project Register · p. {lgaRegisterEntry.sourcePage}
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="rounded-sm bg-white/8 border border-white/12 p-4 space-y-1.5">
              <p className="font-mono text-[10px] uppercase tracking-wider text-brand-light">
                Administration A (1999–2003) Interventions
              </p>
              <p className="text-white/90 leading-relaxed">
                {lgaRegisterEntry.adminAInterventions}
              </p>
            </div>
            <div className="rounded-sm bg-crimson-deep/20 border border-crimson-deep/40 p-4 space-y-1.5">
              <p className="font-mono text-[10px] uppercase tracking-wider text-brand-light">
                Administration B (2011–2015) Interventions &amp; Status
              </p>
              <p className="text-white/90 leading-relaxed">
                {lgaRegisterEntry.adminBInterventionsAndStatus}
              </p>
            </div>
          </div>
        </section>
      ) : null}

      {/* Master Register Rows Tagged to this LGA */}
      {registerRows.length > 0 ? (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-serif text-2xl font-bold text-ink flex items-center gap-2">
              <ClipboardList
                className="w-5 h-5 text-crimson-deep"
                aria-hidden="true"
              />
              <span>
                Master Project Register Entries ({registerRows.length})
              </span>
            </h2>
            <Link
              href={`/legacy?tab=register&lga=${encodeURIComponent(meta.name)}`}
              className="inline-flex items-center gap-1 text-xs font-mono text-crimson-deep hover:underline"
            >
              <span>Explore in Master Register</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
          <div className="rounded-sm border border-ink/12 bg-gallery-white overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-parchment/70 border-b border-ink/10 font-mono text-[11px] uppercase text-slate-archival">
                  <th className="py-2.5 px-4">Catalog ID</th>
                  <th className="py-2.5 px-4">Admin &amp; Category</th>
                  <th className="py-2.5 px-4">Project / Activity</th>
                  <th className="py-2.5 px-4">Date</th>
                  <th className="py-2.5 px-4">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/10">
                {registerRows.map((row) => {
                  const dossierId = getLinkedDossierId(row.catalogId);
                  return (
                    <tr key={row.catalogId} className="align-top">
                      <td className="py-3 px-4 font-mono text-xs font-semibold text-crimson-deep whitespace-nowrap">
                        {row.catalogId}
                      </td>
                      <td className="py-3 px-4 text-xs text-slate-archival">
                        <span className="font-mono text-ink block">
                          {row.administrationLabel}
                        </span>
                        {row.categoryCode}: {row.categoryName}
                      </td>
                      <td className="py-3 px-4">
                        <p className="font-medium text-ink">{row.projectName}</p>
                        {dossierId ? (
                          <Link
                            href={`/legacy/${dossierId}`}
                            className="inline-flex items-center gap-1 mt-1 text-[11px] font-mono text-crimson-deep hover:underline"
                          >
                            <span>Open Full Dossier</span>
                            <ArrowRight className="w-3 h-3" aria-hidden="true" />
                          </Link>
                        ) : null}
                      </td>
                      <td className="py-3 px-4 font-mono text-xs text-ink/90 whitespace-nowrap">
                        {row.date}
                      </td>
                      <td className="py-3 px-4 text-xs text-ink/85">
                        {row.amountIfAvailable}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      ) : null}

      {/* Associated Projects */}
      <section className="space-y-4">
        <h2 className="font-serif text-2xl font-bold text-ink flex items-center gap-2">
          <FolderKanban className="w-5 h-5 text-crimson-deep" aria-hidden="true" />
          <span>Associated Projects ({projects.length})</span>
        </h2>

        {projects.length === 0 ? (
          <div className="glass-panel rounded-sm p-6 space-y-2.5">
            <p className="text-sm font-medium text-ink">
              No individual projects are explicitly cataloged for {meta.name} yet.
            </p>
            <p className="text-xs sm:text-sm text-slate-archival leading-relaxed max-w-2xl">
              Statewide multi-LGA programmes may also have operated in this area;
              view{" "}
              <Link
                href="/locations/multiple-locations-kano-state"
                className="text-crimson-deep underline"
              >
                Multiple Locations (Kano State)
              </Link>{" "}
              or submit verifiable primary documentation for {meta.name}.
            </p>
            <Link
              href={`/contribute?location=${encodeURIComponent(meta.name)}`}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-crimson-deep hover:underline"
            >
              <span>Submit Verified Evidence for {meta.name}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {projects.map((prj) => (
              <article
                key={prj.id}
                className="glass-panel glass-panel--interactive rounded-sm p-5 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <CatalogIdBadge catalogId={prj.catalogId} />
                  <VerificationBadge status={prj.verificationStatus} compact />
                </div>
                <h3 className="font-serif text-xl font-bold text-ink">
                  <Link href={`/legacy/${prj.id}`} className="hover:text-crimson-deep">
                    {prj.title}
                  </Link>
                </h3>
                <p className="font-mono text-xs text-slate-archival">
                  {prj.sector} · {prj.location}
                </p>
                <p className="text-sm text-slate-archival leading-relaxed">
                  {prj.shortSummary}
                </p>
                <Link
                  href={`/legacy/${prj.id}`}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-crimson-deep hover:underline"
                >
                  <span>Open Full Project Dossier</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Related Events & Institutions */}
      {(events.length > 0 || institutions.length > 0) ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {events.length > 0 ? (
            <section className="archive-card rounded-sm p-5 space-y-3">
              <h2 className="font-serif text-lg font-bold text-ink flex items-center gap-2">
                <Calendar className="w-4 h-4 text-crimson-deep" aria-hidden="true" />
                <span>Related Historical Events ({events.length})</span>
              </h2>
              <ul className="space-y-2.5">
                {events.map((ev) => (
                  <li key={ev.id} className="text-sm pb-2 border-b border-stone-warm/50 last:border-0 last:pb-0">
                    <Link
                      href={`/timeline/${ev.id}`}
                      className="font-medium text-ink hover:text-crimson-deep hover:underline"
                    >
                      {ev.eventDate.displayEn} — {ev.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {institutions.length > 0 ? (
            <section className="archive-card rounded-sm p-5 space-y-3">
              <h2 className="font-serif text-lg font-bold text-ink flex items-center gap-2">
                <Building2 className="w-4 h-4 text-crimson-deep" aria-hidden="true" />
                <span>Documented Institutions ({institutions.length})</span>
              </h2>
              <ul className="space-y-1.5 text-sm text-slate-archival list-disc pl-5">
                {institutions.map((inst) => (
                  <li key={inst}>{inst}</li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>
      ) : null}

      {/* Available Archival Photography */}
      {media.length > 0 ? (
        <section className="space-y-4">
          <h2 className="font-serif text-2xl font-bold text-ink flex items-center gap-2">
            <Camera className="w-5 h-5 text-crimson-deep" aria-hidden="true" />
            <span>Authenticated Archival Photography ({media.length})</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {media.map(({ asset, photo }) => (
              <div key={asset.id} className="space-y-2">
                <ParallaxImageFrame
                  photo={photo}
                  placeholderCatalogId={asset.catalogId}
                  aspectClass="aspect-[16/10]"
                />
                <Link
                  href={`/visual-archive/${asset.id}`}
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-crimson-deep hover:underline"
                >
                  <span>Inspect Media Provenance Record ({asset.catalogId})</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {/* Research Gaps */}
      {backlog.length > 0 ? (
        <section className="archive-surface rounded-sm p-5 space-y-3">
          <h2 className="font-serif text-lg font-bold text-ink flex items-center gap-2">
            <HelpCircle className="w-4 h-4 text-crimson-deep" aria-hidden="true" />
            <span>Relevant Research Gaps ({backlog.length})</span>
          </h2>
          <ul className="space-y-2 text-xs sm:text-sm text-slate-archival">
            {backlog.map((item) => (
              <li key={item.id}>
                <strong className="font-mono text-ink">{item.catalogId}:</strong>{" "}
                {item.topic}
              </li>
            ))}
          </ul>
          <Link
            href="/research-gaps"
            className="inline-flex items-center gap-1 text-xs font-medium text-crimson-deep hover:underline"
          >
            <span>View Full Public Research Gaps Registry</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </section>
      ) : null}
    </EditorialPageShell>
  );
}
