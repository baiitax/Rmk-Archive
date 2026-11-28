import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { archiveRepository } from "@/lib/database/repository";
import { CURATED_ARCHIVE_PHOTOS } from "@/data/media";
import { EditorialPageShell } from "@/components/templates/EditorialPageShell";
import { DocumentaryGallery } from "@/components/cinematic/DocumentaryGallery";
import type { LightboxGalleryItem } from "@/components/cinematic/ImageLightbox";

export const metadata: Metadata = {
  title: "Visual & Documentary Photography Archive",
  description:
    "Full-screen interactive gallery of authentic public-service photographs, landmarks, speeches, and civic engagements with source provenance and licensing metadata.",
};

export default function VisualArchivePage() {
  const enriched = archiveRepository.getEnrichedMedia();

  const galleryItems: LightboxGalleryItem[] = enriched
    .filter((m) => m.photo !== null)
    .map((m) => ({
      id: m.asset.id,
      photo: m.photo!,
      relatedHref: m.asset.relatedCatalogIds.includes("RMK-ERA-007")
        ? "/eras/second-tenure-governor-of-kano-state"
        : m.asset.relatedCatalogIds.includes("RMK-ERA-008")
        ? "/eras/senator-kano-central-8th-assembly"
        : m.asset.relatedCatalogIds.includes("RMK-ERA-004")
        ? "/eras/first-tenure-governor-of-kano-state"
        : "/eras/post-office",
      relatedLabel: "Open Linked Historical Chapter",
    }));

  const verifiedCount = enriched.filter(
    (m) => m.asset.verificationStatus === "Verified"
  ).length;

  return (
    <EditorialPageShell
      eyebrow="Visual & Documentary Archive · Page 30"
      title="Historical Photography & Media Gallery"
      subtitle="Every photograph is preserved with honest provenance metadata, bilingual captions, and explicit copyright status. Select any photograph to launch the keyboard-navigable full-screen lightbox."
      breadcrumbs={[
        { label: "Digital Library", href: "/library" },
        { label: "Visual Archive" },
      ]}
      heroImageSrc={CURATED_ARCHIVE_PHOTOS.kofarNasarawa2016.src}
      heroImagePosition="50% 44%"
      metaSlot={
        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
          <span className="px-2.5 py-1 rounded-[2px] bg-gold/20 text-gold-light border border-gold/35">
            {galleryItems.length} Authentic Photographs
          </span>
          <span className="px-2.5 py-1 rounded-[2px] bg-olive/30 text-[#C6E8D1] border border-olive/50">
            {verifiedCount} Wikimedia PD/CC Verified
          </span>
          <span className="px-2.5 py-1 rounded-[2px] bg-ivory/10 text-ivory/80 border border-ivory/20">
            Zero AI-Generated Historical Photos
          </span>
        </div>
      }
    >
      {/* Full Interactive Lightbox Gallery */}
      <div className="-mx-4 sm:-mx-6 lg:-mx-8">
        <DocumentaryGallery items={galleryItems} showHeading={false} />
      </div>

      {/* Provenance & Licensing Note */}
      <section className="bg-gallery-white border border-stone-warm/80 rounded-sm p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-museum-sm">
        <div className="space-y-1 max-w-3xl">
          <p className="font-mono text-[11px] uppercase tracking-wider text-crimson-deep font-semibold flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4" aria-hidden="true" />
            <span>Photographic Provenance &amp; Licensing Integrity</span>
          </p>
          <p className="text-xs sm:text-sm text-slate-archival leading-relaxed">
            Photographs <strong>RMK-MED-0001</strong> through{" "}
            <strong>RMK-MED-0006</strong> carry verified Wikimedia Commons Public
            Domain or Creative Commons licenses. Contributor-provided photographs{" "}
            <strong>RMK-MED-0007</strong> through <strong>RMK-MED-0018</strong>{" "}
            are transparently marked <em>Pending Primary Source Verification</em>{" "}
            until capture date and photographer attribution are independently
            verified.
          </p>
        </div>
        <Link
          href="/copyright"
          className="shrink-0 inline-flex items-center px-4 py-2 rounded-sm bg-charcoal text-ivory hover:bg-crimson-deep text-xs font-mono uppercase tracking-wider transition-colors"
        >
          Copyright Policy
        </Link>
      </section>
    </EditorialPageShell>
  );
}
