import React from "react";
import { archiveRepository } from "@/lib/database/repository";
import {
  CURATED_ARCHIVE_PHOTOS,
  getCuratedPhotoForEra,
  getCuratedPhotoForProject,
} from "@/data/media";
import { HomeExperience } from "@/components/archive/HomeExperience";
import type { LightboxGalleryItem } from "@/components/cinematic/ImageLightbox";
import type { LgaExplorerEntry } from "@/components/cinematic/InteractiveLGAMap";

export default function HomePage() {
  const eras = archiveRepository.getEras();
  const featuredDossiers = archiveRepository.getFeaturedDossiers();
  const documents = archiveRepository.getDocuments();
  const metrics = archiveRepository.getArchiveMetrics();
  const sectorStats = archiveRepository
    .getAllSectorSummaries()
    .map((s) => ({
      slug: s.meta.slug,
      name: s.meta.name,
      description: s.meta.description,
      projectCount: s.recordCount,
      secondaryCount: s.secondaryCount,
      verifiedCount: s.projects.filter(
        (p) => p.verificationStatus === "Verified"
      ).length,
    }));
  const locationStats = archiveRepository.getAllLocationSummaries();
  const enrichedMedia = archiveRepository.getEnrichedMedia();
  const backlog = archiveRepository.getResearchBacklog();
  const corrections = archiveRepository.getCorrections();

  const eraCards = eras.map((era) => ({
    era,
    photo: getCuratedPhotoForEra(era.slug),
    recordCount: archiveRepository.getEraRecordCount(era.id),
    sourceCount: archiveRepository.getEraSourceCount(era.id),
  }));

  const projectEntries = featuredDossiers.map((project) => ({
    project,
    photo: getCuratedPhotoForProject(project.id),
  }));

  const locationEntries: LgaExplorerEntry[] = locationStats.map((loc) => {
    const detail = archiveRepository.getLocationDetail(loc.meta.slug);
    const locProjects = detail?.projects ?? [];
    const uniqueSectors = Array.from(
      new Set(locProjects.map((p) => p.sector))
    ).sort();
    return {
      slug: loc.meta.slug,
      name: loc.meta.name,
      category: loc.meta.category,
      parentJurisdiction: loc.meta.parentJurisdiction,
      projectCount: loc.projectCount,
      eventCount: loc.eventCount,
      sectors: uniqueSectors,
      projects: locProjects.map((p) => ({
        id: p.id,
        catalogId: p.catalogId,
        title: p.title,
        sector: p.sector,
        administration: p.administration,
      })),
    };
  });

  const galleryItems: LightboxGalleryItem[] = enrichedMedia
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

  const featuredDocuments = documents.slice(0, 6);
  const extendedStats = archiveRepository.getExtendedStatistics();
  const metricsSummary = {
    ...metrics,
    partiallyVerifiedCount:
      extendedStats.byVerificationStatus["Partially Verified"] ?? 0,
    contestedCount: extendedStats.byVerificationStatus.Contested ?? 0,
    erasCount: metrics.publishedErasCount,
    mediaCount: galleryItems.length,
  };

  return (
    <HomeExperience
      heroBackdrop={CURATED_ARCHIVE_PHOTOS.crowdAddressWide}
      heroPortrait={CURATED_ARCHIVE_PHOTOS.flagPortrait01}
      closingBackdrop={CURATED_ARCHIVE_PHOTOS.crowdHorizonWide}
      metrics={metricsSummary}
      eraCards={eraCards}
      projectEntries={projectEntries}
      sectorItems={sectorStats}
      locationEntries={locationEntries}
      galleryItems={galleryItems}
      featuredDocuments={featuredDocuments}
      backlogCount={backlog.length}
      correctionsCount={corrections.length}
    />
  );
}
