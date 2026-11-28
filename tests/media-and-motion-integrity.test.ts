import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import {
  CURATED_ARCHIVE_PHOTOS,
  getCuratedPhotoForEra,
  getCuratedPhotoForProject,
} from "@/data/media";
import { ARCHIVE_ERAS } from "@/data/eras";
import { LEGACY_PROJECTS } from "@/data/legacy";
import { MEDIA_ASSETS_REGISTRY } from "@/data/backlog";
import { CATALOG_ID_REGEX } from "@/lib/archive/catalog";

describe("Curated Archival Media Provenance & File Integrity", () => {
  it("verifies every curated photo exists on disk with complete rights & attribution metadata", () => {
    const photos = Object.values(CURATED_ARCHIVE_PHOTOS);
    expect(photos.length).toBe(18);

    const registryByCatalogId = new Map(
      MEDIA_ASSETS_REGISTRY.map((m) => [m.catalogId, m])
    );

    for (const photo of photos) {
      expect(CATALOG_ID_REGEX.test(photo.catalogId)).toBe(true);
      expect(photo.catalogId.startsWith("RMK-MED-")).toBe(true);
      expect(photo.src.startsWith("/images/archive/")).toBe(true);

      const diskPath = path.join(process.cwd(), "public", photo.src);
      expect(fs.existsSync(diskPath)).toBe(true);
      const stat = fs.statSync(diskPath);
      expect(stat.size).toBeGreaterThan(10_000);

      expect(photo.credit.trim().length).toBeGreaterThan(5);
      expect(photo.license.trim().length).toBeGreaterThan(5);

      const isWikimedia = photo.sourceUrl.startsWith(
        "https://commons.wikimedia.org/"
      );
      const isContributorUnlinked = photo.sourceUrl === "";
      expect(isWikimedia || isContributorUnlinked).toBe(true);

      // Contributor-submitted photos without external Commons URLs must honestly
      // remain marked Pending Primary Source Verification (zero fabricated URLs)
      if (isContributorUnlinked) {
        expect(photo.verificationStatus).toBe(
          "Pending Primary Source Verification"
        );
        const reg = registryByCatalogId.get(photo.catalogId);
        expect(reg?.verificationStatus).toBe(
          "Pending Primary Source Verification"
        );
      }

      expect(photo.altEn.trim().length).toBeGreaterThan(10);
      expect(photo.altHa.trim().length).toBeGreaterThan(10);
      expect(photo.captionEn.trim().length).toBeGreaterThan(10);
      expect(photo.captionHa.trim().length).toBeGreaterThan(10);
    }
  });

  it("ensures all curated photos are cross-registered in MEDIA_ASSETS_REGISTRY", () => {
    const registryIds = new Set(MEDIA_ASSETS_REGISTRY.map((m) => m.catalogId));
    for (const photo of Object.values(CURATED_ARCHIVE_PHOTOS)) {
      expect(registryIds.has(photo.catalogId)).toBe(true);
    }
  });

  it("maps era & project photography strictly to documented records and returns null where authentic photos are absent", () => {
    // Verified curated mappings exist
    expect(getCuratedPhotoForEra("first-tenure-governor-of-kano-state")).not.toBeNull();
    expect(getCuratedPhotoForEra("second-tenure-governor-of-kano-state")).not.toBeNull();
    expect(getCuratedPhotoForEra("senator-kano-central-8th-assembly")).not.toBeNull();
    expect(getCuratedPhotoForEra("post-office-public-activities")).not.toBeNull();

    // Eras without rights-cleared photography return null (neutral archival plate)
    expect(getCuratedPhotoForEra("wreca-civil-service")).toBeNull();
    expect(getCuratedPhotoForEra("minister-of-defence")).toBeNull();

    // All mapped slugs correspond to real era records
    const validEraSlugs = new Set(ARCHIVE_ERAS.map((e) => e.slug));
    for (const slug of [
      "first-tenure-governor-of-kano-state",
      "second-tenure-governor-of-kano-state",
      "senator-kano-central-8th-assembly",
      "post-office-public-activities",
    ]) {
      expect(validEraSlugs.has(slug)).toBe(true);
    }

    // All mapped project IDs correspond to real legacy project records
    const validProjectIds = new Set(LEGACY_PROJECTS.map((p) => p.id));
    for (const pid of [
      "prj-northwest-university",
      "prj-silver-jubilee-flyover",
      "prj-metropolitan-flyovers",
    ]) {
      expect(validProjectIds.has(pid)).toBe(true);
      expect(getCuratedPhotoForProject(pid)).not.toBeNull();
    }

    // Projects without site photography resolve cleanly to null
    expect(getCuratedPhotoForProject("prj-kust-wudil")).toBeNull();
  });
});
