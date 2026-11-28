import { describe, expect, it } from "vitest";
import { ALL_PROJECT_LOCATIONS, KANO_44_LGAS } from "@/data/kano-lgas";
import { ARCHIVE_ERAS } from "@/data/eras";
import { TIMELINE_EVENTS } from "@/data/timeline";
import { LEGACY_PROJECTS } from "@/data/legacy";
import { ARCHIVE_DOCUMENTS } from "@/data/documents";
import { ARCHIVE_SOURCES } from "@/data/sources";
import { CONTESTED_RECORDS } from "@/data/contested";
import { MEDIA_ASSETS_REGISTRY, RESEARCH_BACKLOG } from "@/data/backlog";
import { findDuplicateCatalogIds, isValidCatalogId } from "@/lib/archive/catalog";
import { archiveRepository } from "@/lib/database/repository";

describe("Historical Coverage & Taxonomy Integrity", () => {
  it("contains exactly all 44 unique official Kano State LGAs", () => {
    expect(KANO_44_LGAS).toHaveLength(44);
    expect(new Set(KANO_44_LGAS).size).toBe(44);
    expect(KANO_44_LGAS).toContain("Madobi");
    expect(KANO_44_LGAS).toContain("Wudil");
    expect(KANO_44_LGAS).toContain("Kano Municipal");
  });

  it("separates 8 formal public-office eras from the 2019-Present post-office section", () => {
    const formalEras = ARCHIVE_ERAS.filter((e) => e.isFormalPublicOffice);
    const postOffice = ARCHIVE_ERAS.filter((e) => !e.isFormalPublicOffice);

    expect(formalEras).toHaveLength(8);
    expect(postOffice).toHaveLength(1);
    expect(postOffice[0]?.slug).toBe("post-office-public-activities");
  });

  it("enforces globally unique, valid catalog IDs across all archive collections", () => {
    const allCatalogIds = [
      ...ARCHIVE_ERAS.map((x) => x.catalogId),
      ...TIMELINE_EVENTS.map((x) => x.catalogId),
      ...LEGACY_PROJECTS.map((x) => x.catalogId),
      ...ARCHIVE_DOCUMENTS.map((x) => x.catalogId),
      ...ARCHIVE_SOURCES.map((x) => x.catalogId),
      ...CONTESTED_RECORDS.map((x) => x.catalogId),
      ...RESEARCH_BACKLOG.map((x) => x.catalogId),
      ...MEDIA_ASSETS_REGISTRY.map((x) => x.catalogId),
    ];

    expect(findDuplicateCatalogIds(allCatalogIds)).toEqual([]);
    for (const id of allCatalogIds) {
      expect(isValidCatalogId(id)).toBe(true);
    }
  });
});

describe("Evidentiary Integrity & Cross-Referential Links", () => {
  const sourceIds = new Set(ARCHIVE_SOURCES.map((s) => s.id));
  const eraIds = new Set(ARCHIVE_ERAS.map((e) => e.id));
  const validLocations = new Set<string>(ALL_PROJECT_LOCATIONS);

  it("ensures every citation across eras, timeline, projects, financials, documents, and contested records maps to a real SourceRecord", () => {
    for (const era of ARCHIVE_ERAS) {
      for (const c of era.citations) {
        expect(sourceIds.has(c.sourceId)).toBe(true);
      }
    }

    for (const ev of TIMELINE_EVENTS) {
      expect(eraIds.has(ev.eraId)).toBe(true);
      for (const c of ev.citations) {
        expect(sourceIds.has(c.sourceId)).toBe(true);
      }
    }

    for (const prj of LEGACY_PROJECTS) {
      expect(eraIds.has(prj.eraId)).toBe(true);
      expect(validLocations.has(prj.lga)).toBe(true);
      for (const c of prj.citations) {
        expect(sourceIds.has(c.sourceId)).toBe(true);
      }
      for (const fin of prj.financialRecords) {
        expect(sourceIds.has(fin.sourceId)).toBe(true);
      }
      for (const le of prj.lifecycleEvents) {
        for (const sid of le.evidenceSourceIds) {
          expect(sourceIds.has(sid)).toBe(true);
        }
      }
    }

    for (const doc of ARCHIVE_DOCUMENTS) {
      for (const c of doc.citations) {
        expect(sourceIds.has(c.sourceId)).toBe(true);
      }
    }

    for (const cnt of CONTESTED_RECORDS) {
      for (const eid of cnt.eraIds) {
        expect(eraIds.has(eid)).toBe(true);
      }
      for (const c of cnt.citations) {
        expect(sourceIds.has(c.sourceId)).toBe(true);
      }
    }
  });

  it("prohibits any Verified record from existing without citations", () => {
    const verifyCitations = (
      records: Array<{ verificationStatus: string; citations: unknown[] }>
    ) => {
      for (const r of records) {
        if (r.verificationStatus === "Verified") {
          expect(r.citations.length).toBeGreaterThan(0);
        }
      }
    };

    verifyCitations(ARCHIVE_ERAS);
    verifyCitations(TIMELINE_EVENTS);
    verifyCitations(LEGACY_PROJECTS);
    verifyCitations(ARCHIVE_DOCUMENTS);
  });

  it("preserves translation honesty for untranslated documents", () => {
    for (const doc of ARCHIVE_DOCUMENTS) {
      if (!doc.transcriptHa) {
        expect(doc.transcriptHaStatus).toBe("translation_pending");
      }
    }
  });

  it("computes live archive metrics strictly from actual repository records", () => {
    const metrics = archiveRepository.getArchiveMetrics();
    expect(metrics.formalOfficesErasCount).toBe(8);
    expect(metrics.publishedErasCount).toBe(ARCHIVE_ERAS.length);
    expect(metrics.timelineEventsCount).toBe(TIMELINE_EVENTS.length);
    expect(metrics.publishedProjectsCount).toBe(LEGACY_PROJECTS.length);
    expect(metrics.documentsCount).toBe(ARCHIVE_DOCUMENTS.length);
    expect(metrics.sourceRecordsCount).toBe(ARCHIVE_SOURCES.length);
    expect(metrics.contestedRecordsCount).toBe(CONTESTED_RECORDS.length);
    expect(metrics.backlogItemsCount).toBe(RESEARCH_BACKLOG.length);
  });
});
