import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { archiveRepository } from "@/lib/database/repository";
import { CURATED_ARCHIVE_PHOTOS, getCuratedPhotoForEra } from "@/data/media";
import { EditorialPageShell } from "@/components/templates/EditorialPageShell";
import { HistoricalChapterCard } from "@/components/cinematic/HistoricalChapterCard";

export const metadata: Metadata = {
  title: "Historical Eras & Administrations",
  description:
    "Explore all eight formal public-service tenures from 1975 to 2019 plus the separately documented post-office public record (2019–Present).",
};

export default function ErasDirectoryPage() {
  const eras = archiveRepository.getEras();
  const formal = eras.filter((e) => e.isFormalPublicOffice);
  const postOffice = eras.find((e) => !e.isFormalPublicOffice);

  return (
    <EditorialPageShell
      eyebrow="Chronological Chapters · 1975 – Present"
      title="Historical Eras & Public Administrations"
      subtitle="Every office and tenure is archived in its own distinct historical chapter. The 1999–2003 and 2011–2015 Kano State governorships are strictly separated, as is post-2019 non-office public activity."
      breadcrumbs={[{ label: "Historical Eras" }]}
      heroImageSrc={CURATED_ARCHIVE_PHOTOS.nationalAssembly2018.src}
      heroImagePosition="50% 42%"
    >
      {/* 8 Formal Public-Service Eras (Asymmetric Cinema Bento) */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-crimson-deep font-semibold">
              Formal Constitutional &amp; Civil Service Roles
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink mt-1">
              Eight Documented Tenures (1975–2019)
            </h2>
          </div>
          <Link
            href="/timeline"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-crimson-deep hover:underline"
          >
            <span>Explore Master Timeline</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {formal.map((era, idx) => (
            <HistoricalChapterCard
              key={era.id}
              era={era}
              photo={getCuratedPhotoForEra(era.slug)}
              recordCount={archiveRepository.getEraRecordCount(era.id)}
              sourceCount={archiveRepository.getEraSourceCount(era.id)}
              variant={
                idx === 3 || idx === 6
                  ? "hero-wide"
                  : idx === 4 || idx === 7
                  ? "tall"
                  : "standard"
              }
              index={idx}
            />
          ))}
        </div>
      </section>

      {/* Separately Framed Post-Office Public Activities Section */}
      {postOffice ? (
        <section className="space-y-4 pt-6 border-t border-stone-warm/70">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ochre font-semibold">
              Distinct Classification · Non-Office Public Activity
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink mt-1">
              Post-Office Public Activities (2019–Present)
            </h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <HistoricalChapterCard
              era={postOffice}
              photo={getCuratedPhotoForEra(postOffice.slug)}
              recordCount={archiveRepository.getEraRecordCount(postOffice.id)}
              sourceCount={archiveRepository.getEraSourceCount(postOffice.id)}
              variant="hero-wide"
            />
          </div>
        </section>
      ) : null}
    </EditorialPageShell>
  );
}
