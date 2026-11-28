import { describe, expect, it } from "vitest";
import { archiveRepository } from "@/lib/database/repository";
import { searchArchive, SEARCH_SUGGESTIONS } from "@/lib/search/engine";
import {
  ALL_PROJECT_DETAIL_RECORDS,
  CANONICAL_PROJECTS,
  THEMATIC_DOSSIER_OVERVIEWS,
  getCanonicalArchiveBreakdown,
  getSectorReconciliationMatrix,
} from "@/data/legacy/canonical-projects";
import {
  MASTER_PROJECT_REGISTER,
  MASTER_REGISTER_RECORDS,
} from "@/data/legacy/master-register";
import { ARCHIVE_ERAS } from "@/data/eras";
import { TIMELINE_EVENTS } from "@/data/timeline";
import { ARCHIVE_DOCUMENTS } from "@/data/documents";
import { ARCHIVE_SOURCES } from "@/data/sources";
import { CONTESTED_RECORDS } from "@/data/contested";
import { RESEARCH_BACKLOG } from "@/data/backlog";
import { ARCHIVE_CORRECTIONS } from "@/data/corrections";
import {
  PROJECT_SECTORS,
  TIMELINE_RECORD_TYPES,
} from "@/lib/archive/constants";
import { SECTOR_TAXONOMY } from "@/lib/archive/slugs";

describe("Master Prompt 06 — Workstream H1: Canonical Project Data & Reconciliation Integrity", () => {
  it("reconciles exact canonical counts with zero unclassified records, zero empty sectors, and zero double-counting", () => {
    const breakdown = getCanonicalArchiveBreakdown();
    const matrix = getSectorReconciliationMatrix();

    expect(breakdown.totalUniqueCanonicalRecords).toBe(234);
    expect(breakdown.totalRoutableDetailPages).toBe(236);
    expect(breakdown.thematicOverviewCount).toBe(2);
    expect(breakdown.unclassifiedCount).toBe(0);
    expect(breakdown.sectorCount).toBe(19);
    expect(PROJECT_SECTORS).toHaveLength(19);
    expect(SECTOR_TAXONOMY).toHaveLength(19);

    // Zero empty sectors
    expect(matrix.every((row) => row.totalUnique > 0)).toBe(true);

    // Exact mathematical reconciliation across sectors, administrations, and record types
    const sumTotal = matrix.reduce((s, r) => s + r.totalUnique, 0);
    const sumFirst = matrix.reduce((s, r) => s + r.firstAdminCount, 0);
    const sumSecond = matrix.reduce((s, r) => s + r.secondAdminCount, 0);
    const sumFed = matrix.reduce((s, r) => s + r.federalCount, 0);
    const sumInd = matrix.reduce((s, r) => s + r.individualProjects, 0);
    const sumPrg = matrix.reduce((s, r) => s + r.programmes, 0);
    const sumPol = matrix.reduce((s, r) => s + r.policyActivities, 0);

    expect(sumTotal).toBe(234);
    expect(sumFirst).toBe(105);
    expect(sumSecond).toBe(128);
    expect(sumFed).toBe(1);
    expect(sumFirst + sumSecond + sumFed).toBe(234);
    expect(sumInd + sumPrg + sumPol).toBe(234);

    // Completeness scorecard sum equals exact canonical total
    const comp = breakdown.byCompleteness;
    expect(
      comp.complete +
        comp.partiallyDocumented +
        comp.awaitingVerification +
        comp.incomplete
    ).toBe(234);
  });

  it("gives every canonical record a unique ID, unique catalogId, valid primary sector, and dedicated detail lookup", () => {
    const ids = new Set(ALL_PROJECT_DETAIL_RECORDS.map((p) => p.id));
    const catalogIds = new Set(
      ALL_PROJECT_DETAIL_RECORDS.map((p) => p.catalogId)
    );
    expect(ids.size).toBe(ALL_PROJECT_DETAIL_RECORDS.length);
    expect(catalogIds.size).toBe(ALL_PROJECT_DETAIL_RECORDS.length);

    const validSectors = new Set<string>(PROJECT_SECTORS);
    for (const prj of CANONICAL_PROJECTS) {
      expect(validSectors.has(prj.sector)).toBe(true);
      expect(prj.isThematicDossierOverview).not.toBe(true);
      expect(prj.completeness).toBeDefined();
      expect(prj.completeness?.totalDimensions).toBe(9);
      expect(archiveRepository.getProjectById(prj.id)?.id).toBe(prj.id);
      expect(archiveRepository.getProjectById(prj.catalogId)?.id).toBe(prj.id);
    }

    // Thematic overviews are routable but strictly excluded from archiveRepository.getProjects()
    expect(THEMATIC_DOSSIER_OVERVIEWS).toHaveLength(2);
    const publishedIds = new Set(
      archiveRepository.getProjects().map((p) => p.id)
    );
    for (const overview of THEMATIC_DOSSIER_OVERVIEWS) {
      expect(publishedIds.has(overview.id)).toBe(false);
      expect(archiveRepository.getProjectById(overview.id)?.id).toBe(
        overview.id
      );
      expect((overview.constituentProjectIds ?? []).length).toBeGreaterThanOrEqual(4);
    }
  });

  it("verifies all 5 false 'Tofa' LGA bugs are fixed, RMK-A-CAT-09-05 carries all 11 explicit LGAs, and all 244 eraSlugs are valid", () => {
    const validEraSlugs = new Set(ARCHIVE_ERAS.map((e) => e.slug));
    for (const row of MASTER_REGISTER_RECORDS) {
      expect(validEraSlugs.has(row.eraSlug)).toBe(true);
    }

    const fixedTofaIds = [
      "RMK-A-CAT-01-05",
      "RMK-A-CAT-06-03",
      "RMK-A-CAT-15-02",
      "RMK-B-CAT-04-17",
      "RMK-B-CAT-06-01",
    ];
    for (const cid of fixedTofaIds) {
      const row = MASTER_REGISTER_RECORDS.find((r) => r.catalogId === cid);
      expect(row).toBeDefined();
      expect(row?.lgas).toContain("Dawakin Tofa");
      expect(row?.lgas).not.toContain("Tofa");
    }

    const hospRow = MASTER_REGISTER_RECORDS.find(
      (r) => r.catalogId === "RMK-A-CAT-09-05"
    );
    expect(hospRow?.lgas).toHaveLength(11);
    expect(hospRow?.lgas).toContain("Wudil");
    expect(hospRow?.lgas).toContain("Sumaila");
  });
});

describe("Master Prompt 06 — Workstream H2: Sharia & Legal-Record Content Cleanup Verification", () => {
  it("contains zero in-scope Sharia or Hisbah references across all public datasets and search suggestions", () => {
    const publicDatasets = [
      ARCHIVE_ERAS,
      TIMELINE_EVENTS,
      ARCHIVE_DOCUMENTS,
      ARCHIVE_SOURCES,
      CONTESTED_RECORDS,
      RESEARCH_BACKLOG,
      ARCHIVE_CORRECTIONS,
      CANONICAL_PROJECTS,
      THEMATIC_DOSSIER_OVERVIEWS,
      MASTER_PROJECT_REGISTER,
      SEARCH_SUGGESTIONS,
    ];
    // Strip only the Hausa judicial honorific "Mai Shari'a" (= Hon. Justice) before checking
    const serialized = JSON.stringify(publicDatasets).replace(/Mai Shari['’]a/g, "");
    expect(serialized).not.toMatch(/\bsharia\b/i);
    expect(serialized).not.toMatch(/\bhisbah\b/i);
    expect(serialized).not.toMatch(/shari['’]?a/i);

    // Search engine returns zero matches for removed Sharia/Hisbah queries
    expect(searchArchive({ q: "sharia" }).total).toBe(0);
    expect(searchArchive({ q: "hisbah" }).total).toBe(0);

    // Unrelated non-Sharia public-service & community institutions remain preserved
    expect(archiveRepository.getProjectById("RMK-A-CAT-21-01")).toBeDefined();
    expect(archiveRepository.getProjectById("RMK-A-CAT-21-03")).toBeDefined();
    expect(archiveRepository.getProjectById("RMK-B-CAT-19-01")).toBeDefined();
    expect(archiveRepository.getProjectById("RMK-B-CAT-19-03")).toBeDefined();
    expect(archiveRepository.getProjectById("RMK-A-CAT-05-07")).toBeDefined();
    expect(archiveRepository.getProjectById("RMK-B-CAT-01-05")).toBeDefined();
  });

  it("removes all legal-record tags, sectors, document types, timeline types, and field labels from public taxonomy", () => {
    expect(PROJECT_SECTORS as readonly string[]).not.toContain(
      "Legislation and Governance"
    );
    expect(TIMELINE_RECORD_TYPES as readonly string[]).not.toContain(
      "Legislation"
    );

    for (const cnt of CONTESTED_RECORDS) {
      expect(cnt.officialRecord.length).toBeGreaterThan(20);
      expect("officialOrLegalRecord" in cnt).toBe(false);
    }

    for (const ev of TIMELINE_EVENTS) {
      expect((ev.recordType as string) === "Legislation").toBe(false);
    }
    for (const doc of ARCHIVE_DOCUMENTS) {
      expect((doc.documentType as string) === "Court / legal record").toBe(
        false
      );
      expect((doc.documentType as string) === "Legislative bill / law").toBe(
        false
      );
    }
  });
});

describe("Master Prompt 06 — Workstream H3 & H4: Production Readiness, Search & Route Integrity", () => {
  it("indexes all 234 canonical projects cleanly in unified search and verifies live metrics match", () => {
    const metrics = archiveRepository.getArchiveMetrics();
    expect(metrics.publishedProjectsCount).toBe(234);
    expect(metrics.activeSectorsCount).toBe(19);

    const watari = searchArchive({ q: "Watari" });
    expect(watari.total).toBeGreaterThanOrEqual(2);
    expect(watari.items.some((i) => i.href === "/legacy/rmk-b-cat-06-01")).toBe(
      true
    );

    const karota = searchArchive({ q: "KAROTA" });
    expect(karota.items.some((i) => i.href === "/legacy/rmk-b-cat-08-06")).toBe(
      true
    );

    // Every public correction record link resolves to an existing record
    for (const cor of ARCHIVE_CORRECTIONS) {
      if (cor.relatedRecordHref.startsWith("/legacy/")) {
        const id = cor.relatedRecordHref.replace("/legacy/", "");
        expect(archiveRepository.getProjectById(id)).toBeDefined();
      } else if (cor.relatedRecordHref.startsWith("/eras/")) {
        const slug = cor.relatedRecordHref.replace("/eras/", "");
        expect(archiveRepository.getEraBySlug(slug)).toBeDefined();
      }
    }
  });
});
