import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, BookOpen, Compass, Landmark, Scale, ShieldCheck } from "lucide-react";
import { archiveRepository } from "@/lib/database/repository";
import {
  CURATED_ARCHIVE_PHOTOS,
  getAllCuratedPhotos,
  getCuratedPhotoForEra,
} from "@/data/media";
import { EditorialPageShell } from "@/components/templates/EditorialPageShell";
import { InteractiveTimeline } from "@/components/cinematic/InteractiveTimeline";

export const metadata: Metadata = {
  title: "About the Legacy Record & Historical Journey",
  description:
    "Editorial mission, public-service chronology, institutional independence, and archival standards behind The Kwankwaso Legacy Digital Archive.",
};

export default function AboutPage() {
  const metrics = archiveRepository.getArchiveMetrics();
  const eras = archiveRepository.getEras();
  const photos = getAllCuratedPhotos();

  const timelineItems = eras.map((era) => ({
    era,
    photo: getCuratedPhotoForEra(era.slug),
    recordCount: archiveRepository.getEraRecordCount(era.id),
    sourceCount: archiveRepository.getEraSourceCount(era.id),
  }));

  const portrait = CURATED_ARCHIVE_PHOTOS.flagPortrait02;
  const courtesyPhoto = CURATED_ARCHIVE_PHOTOS.sultanSokotoVisit;

  return (
    <EditorialPageShell
      eyebrow="About the Platform · Editorial Biography & Charter"
      title="The Kwankwaso Legacy — A Digital Record of Public Service"
      subtitle="An evidence-based digital public-history institution documenting the civil engineering, parliamentary, gubernatorial, ministerial, senatorial, and post-office record of Senator Rabiu Musa Kwankwaso in Kano State and Nigeria."
      breadcrumbs={[{ label: "About" }]}
      heroImageSrc={CURATED_ARCHIVE_PHOTOS.crowdAddressWide.src}
      heroImagePosition="50% 42%"
    >
      {/* Editorial Magazine Lead: Portrait + Mission */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-5">
          <figure className="relative aspect-[4/5] rounded-sm overflow-hidden border border-stone-warm shadow-museum-md bg-charcoal">
            <Image
              src={portrait.src}
              alt={portrait.altEn}
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
              style={{ objectPosition: portrait.focalPoint ?? "50% 35%" }}
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal-deep/95 via-charcoal-deep/70 to-transparent p-4 pt-12 text-xs text-ivory/85">
              <span className="block font-mono text-[10px] uppercase tracking-wider text-gold-light">
                {portrait.catalogId} · {portrait.year}
              </span>
              {portrait.captionEn}
            </figcaption>
          </figure>
        </div>

        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-crimson-deep font-semibold">
              Public History Mandate
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink leading-tight">
              Preserving Public Records Without Campaign Spin
            </h2>
            <p className="text-base text-slate-archival leading-relaxed">
              This digital platform bridges the gap between modern documentary
              storytelling and rigorous historical archiving. Rather than acting
              as a partisan campaign site or a promotional biography, it
              organizes verifiable records across{" "}
              <strong>{metrics.publishedErasCount} historical periods</strong>,{" "}
              <strong>{metrics.publishedProjectsCount} documented projects</strong>,{" "}
              <strong>{metrics.documentsCount} archival documents</strong>,{" "}
              <strong>{photos.length} photographic holdings</strong>, and{" "}
              <strong>{metrics.sourceRecordsCount} master source citations</strong>.
            </p>
            <p className="text-base text-slate-archival leading-relaxed">
              Every record preserves its exact constitutional mandate,
              separating the 1999–2003 and 2011–2015 Kano State governorships
              from federal cabinet, legislative, and post-2019 non-office public
              activities. Where primary gazettes or commissioning audits are
              still missing, the archive states so openly.
            </p>
          </div>

          {/* 3 Institutional Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            {[
              {
                icon: ShieldCheck,
                title: "Source-First Verification",
                body: "Six-tier source classification distinguishes official gazettes from secondary media reports.",
              },
              {
                icon: Scale,
                title: "Neutral Contested Dossiers",
                body: "Disputed white papers, budgets, and policy controversies preserve competing accounts side by side.",
              },
              {
                icon: Landmark,
                title: "7-Stage Lifecycle Honesty",
                body: "Announced proposals are never equated with contracted, completed, or operational public assets.",
              },
            ].map(({ icon: Icon, title, body }) => (
              <div
                key={title}
                className="bg-gallery-white border border-stone-warm/80 rounded-sm p-4 shadow-museum-sm space-y-2"
              >
                <Icon className="w-4 h-4 text-crimson-deep" aria-hidden="true" />
                <h3 className="font-display text-lg font-semibold text-ink">
                  {title}
                </h3>
                <p className="text-xs text-slate-archival leading-relaxed">
                  {body}
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href="/methodology"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-crimson-deep hover:bg-crimson text-ivory text-xs font-mono uppercase tracking-wider transition-colors"
            >
              <span>Inspect Editorial Charter</span>
              <ArrowRight className="w-3.5 h-3.5 text-gold-light" aria-hidden="true" />
            </Link>
            <Link
              href="/statistics"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-gallery-white border border-stone-warm hover:border-crimson text-ink text-xs font-mono uppercase tracking-wider transition-colors"
            >
              <span>Archive Statistics</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Embedded Interactive Career Timeline */}
      <div className="-mx-4 sm:-mx-6 lg:-mx-8">
        <InteractiveTimeline items={timelineItems} compact />
      </div>

      {/* National Engagement & Documentary Feature Spread */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-gallery-white border border-stone-warm/80 rounded-sm p-6 sm:p-8 shadow-museum-sm">
        <div className="lg:col-span-6 relative aspect-[16/10] rounded-sm overflow-hidden border border-stone-warm">
          <Image
            src={courtesyPhoto.src}
            alt={courtesyPhoto.altEn}
            fill
            sizes="(max-width: 1024px) 100vw, 48vw"
            className="object-cover"
            style={{ objectPosition: courtesyPhoto.focalPoint ?? "50% 34%" }}
          />
        </div>
        <div className="lg:col-span-6 space-y-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-crimson-deep font-semibold">
            National Scope &amp; Continuous Research
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink">
            Explore Linked Collections &amp; Contribute Evidence
          </h2>
          <p className="text-sm text-slate-archival leading-relaxed">
            Researchers, historians, journalists, and citizens can inspect our
            open research backlog, track published corrections, explore projects
            by Kano LGA, or submit primary documents for editorial review.
          </p>
          <div className="flex flex-wrap gap-2.5 pt-1">
            <Link
              href="/legacy"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-charcoal text-ivory hover:bg-crimson-deep text-xs font-mono uppercase tracking-wider transition-colors"
            >
              <Compass className="w-3.5 h-3.5 text-gold-light" aria-hidden="true" />
              <span>Legacy Database</span>
            </Link>
            <Link
              href="/library"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-ivory border border-stone-warm hover:border-crimson text-ink text-xs font-mono uppercase tracking-wider transition-colors"
            >
              <BookOpen className="w-3.5 h-3.5 text-crimson-deep" aria-hidden="true" />
              <span>Reading Room</span>
            </Link>
            <Link
              href="/contribute"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-ivory border border-stone-warm hover:border-crimson text-ink text-xs font-mono uppercase tracking-wider transition-colors"
            >
              <span>Submit Primary Evidence</span>
            </Link>
          </div>
        </div>
      </section>
    </EditorialPageShell>
  );
}
