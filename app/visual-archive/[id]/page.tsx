import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ExternalLink, ShieldCheck } from "lucide-react";
import { EditorialPageShell } from "@/components/templates/EditorialPageShell";
import { archiveRepository } from "@/lib/database/repository";
import { ParallaxImageFrame } from "@/components/motion/ParallaxImageFrame";
import {
  CatalogIdBadge,
  VerificationBadge,
} from "@/components/archive/ArchivalBadges";
import { ArchivalPlacard } from "@/components/archive/ArchivalPlacard";

export const dynamicParams = false;

export function generateStaticParams() {
  return archiveRepository.getMediaRegistry().map((m) => ({ id: m.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const item = archiveRepository.getMediaById(id);
  if (!item) return { title: "Media Asset Not Found" };
  return {
    title: `${item.asset.title} (${item.asset.catalogId})`,
    description: `Archival media provenance record for ${item.asset.title}.`,
  };
}

export default async function VisualArchiveDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const found = archiveRepository.getMediaById(id);
  if (!found) notFound();

  const { asset, photo } = found;

  // Resolve connected archive records by catalogId
  const allEras = archiveRepository.getEras();
  const allProjects = archiveRepository.getProjects();
  const relatedLinks: Array<{ label: string; href: string; catalogId: string }> = [];

  for (const cid of asset.relatedCatalogIds) {
    const era = allEras.find((e) => e.catalogId === cid);
    if (era) {
      relatedLinks.push({
        label: `Era ${era.eraNumber}: ${era.title}`,
        href: `/eras/${era.slug}`,
        catalogId: era.catalogId,
      });
      continue;
    }
    const prj = allProjects.find((p) => p.catalogId === cid);
    if (prj) {
      relatedLinks.push({
        label: `Project: ${prj.title}`,
        href: `/legacy/${prj.id}`,
        catalogId: prj.catalogId,
      });
    }
  }

  return (
    <EditorialPageShell
      eyebrow={`Visual Archive Provenance Record · ${asset.mediaType}`}
      title={asset.title}
      breadcrumbs={[
        { label: "Document Library", href: "/library" },
        { label: "Visual Archive", href: "/visual-archive" },
        { label: asset.catalogId },
      ]}
      headerActions={
        <div className="flex flex-wrap items-center gap-2">
          <CatalogIdBadge catalogId={asset.catalogId} />
          <VerificationBadge status={asset.verificationStatus} compact />
        </div>
      }
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-4">
          <ParallaxImageFrame
            photo={photo}
            placeholderCatalogId={asset.catalogId}
            aspectClass="aspect-[4/3]"
            priority
          />
          {photo ? (
            <div className="glass-panel rounded-sm p-5 space-y-2 text-sm">
              <p className="font-mono text-[11px] uppercase tracking-wider text-crimson-deep font-semibold">
                Curated Bilingual Archival Caption
              </p>
              <p className="text-ink leading-relaxed">{photo.captionEn}</p>
              <p className="text-xs text-slate-archival leading-relaxed pt-2 border-t border-stone-warm/60">
                <strong>Hausa:</strong> {photo.captionHa}
              </p>
            </div>
          ) : null}
        </div>

        <div className="lg:col-span-5 space-y-5">
          <ArchivalPlacard
            title="Media Provenance & Rights Metadata"
            items={[
              { label: "Media Catalog ID", value: asset.catalogId },
              {
                label: "Capture Date",
                value: asset.captureDate?.displayEn ?? "Not Established",
              },
              { label: "Location", value: asset.location },
              { label: "Creator / Source", value: asset.creatorOrSource },
              { label: "Copyright Holder", value: asset.copyrightOwner },
              { label: "License / Usage", value: asset.usagePermission },
              { label: "Attribution Rule", value: asset.attributionRequirement },
            ]}
          />

          <section className="glass-panel rounded-sm p-5 space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-wider text-crimson-deep font-semibold flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>Original Source Verification</span>
            </h2>
            {asset.sourceUrl ? (
              <a
                href={asset.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-sm bg-crimson-deep text-gallery-white text-xs font-medium hover:bg-crimson-obsidian"
              >
                <span>Verify Original File &amp; License on Source Portal</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            ) : null}
          </section>

          {relatedLinks.length > 0 ? (
            <section className="archive-card rounded-sm p-5 space-y-3">
              <h2 className="font-mono text-xs uppercase tracking-wider text-crimson-deep font-semibold">
                Related Historical Records ({relatedLinks.length})
              </h2>
              <ul className="space-y-2 text-xs">
                {relatedLinks.map((rl) => (
                  <li key={rl.catalogId}>
                    <Link
                      href={rl.href}
                      className="text-ink hover:text-crimson-deep hover:underline inline-flex items-center gap-1.5 font-medium"
                    >
                      <span className="font-mono text-slate-archival">
                        {rl.catalogId}
                      </span>
                      <span>{rl.label}</span>
                      <ArrowRight className="w-3 h-3 shrink-0" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>
      </div>
    </EditorialPageShell>
  );
}
