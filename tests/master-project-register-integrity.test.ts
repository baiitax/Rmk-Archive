import { describe, expect, it } from "vitest";
import { ALL_PROJECT_DETAIL_RECORDS } from "@/data/legacy/canonical-projects";
import { KANO_44_LGAS } from "@/data/kano-lgas";
import {
  MASTER_PROJECT_REGISTER,
  MASTER_REGISTER_RECORDS,
  REGISTER_TO_DOSSIER_LINKS,
} from "@/data/legacy/master-register";

describe("Master Project Register Dataset Integrity", () => {
  it("reconciles exact top-level summary counts against metadata", () => {
    const { metadata } = MASTER_PROJECT_REGISTER;
    const sc = metadata.summaryCounts;

    expect(MASTER_PROJECT_REGISTER.categories).toHaveLength(
      sc.totalCategoryTables
    );
    expect(MASTER_PROJECT_REGISTER.masterRegister).toHaveLength(
      sc.totalMasterRegisterRows
    );

    const adminARows = MASTER_REGISTER_RECORDS.filter(
      (r) => r.administrationCode === "ADMIN_A"
    );
    const adminBRows = MASTER_REGISTER_RECORDS.filter(
      (r) => r.administrationCode === "ADMIN_B"
    );
    expect(adminARows).toHaveLength(104);
    expect(adminBRows).toHaveLength(140);

    const crossRefs = MASTER_REGISTER_RECORDS.filter((r) => r.isCrossReference);
    expect(crossRefs).toHaveLength(sc.crossCategoryReferenceRows);
    expect(MASTER_REGISTER_RECORDS.length - crossRefs.length).toBe(
      sc.deduplicatedUniqueRecords
    );

    const currencyRows = MASTER_REGISTER_RECORDS.filter(
      (r) => r.hasCurrencyFigure
    );
    expect(currencyRows).toHaveLength(sc.rowsWithCurrencyFigures);

    expect(MASTER_PROJECT_REGISTER.lgaRegister.lgas).toHaveLength(sc.totalLgas);
    expect(MASTER_PROJECT_REGISTER.programmesAndBeneficiaries).toHaveLength(
      sc.programmesAndBeneficiariesCount
    );
    expect(MASTER_PROJECT_REGISTER.financialRegister.items).toHaveLength(
      sc.financialRegisterItemsCount
    );
    expect(MASTER_PROJECT_REGISTER.historicalCareerRegister).toHaveLength(
      sc.historicalCareerRolesCount
    );
    expect(
      MASTER_PROJECT_REGISTER.presentDayDevelopmentValueAssessment.themes
    ).toHaveLength(sc.developmentValueThemesCount);
    expect(
      MASTER_PROJECT_REGISTER.provisionalDisputedRecordsAndGaps.records
    ).toHaveLength(sc.provisionalAndDisputedRecordsCount);
    expect(
      MASTER_PROJECT_REGISTER.provisionalDisputedRecordsAndGaps
        .priorityUnavailableArchives
    ).toHaveLength(5);
    expect(MASTER_PROJECT_REGISTER.qualityControlAudit.metrics).toHaveLength(
      sc.qualityControlAuditMetricsCount
    );
  });

  it("ensures every category recordCount matches its actual masterRegister rows and catalogIds are unique", () => {
    const ids = MASTER_REGISTER_RECORDS.map((r) => r.catalogId);
    expect(new Set(ids).size).toBe(ids.length);

    for (const cat of MASTER_PROJECT_REGISTER.categories) {
      const catRows = MASTER_REGISTER_RECORDS.filter(
        (r) => r.categoryCode === cat.categoryCode
      );
      expect(catRows.length).toBe(cat.recordCount);
    }
  });

  it("covers all 44 Kano LGAs uniquely with sequential numbering 1..44", () => {
    const lgas = MASTER_PROJECT_REGISTER.lgaRegister.lgas;
    expect(lgas).toHaveLength(44);
    lgas.forEach((entry, idx) => {
      expect(entry.lgaNumber).toBe(idx + 1);
      expect(entry.lgaCode).toBe(
        `KN-LGA-${String(idx + 1).padStart(2, "0")}`
      );
    });

    const canonicalNames = new Set(KANO_44_LGAS.map((l) => l.toLowerCase()));
    for (const entry of lgas) {
      expect(canonicalNames.has(entry.lgaName.toLowerCase())).toBe(true);
    }
  });

  it("contains zero raw HTML or markdown escape artifacts in string payloads", () => {
    const serialized = JSON.stringify(MASTER_PROJECT_REGISTER);
    expect(serialized).not.toContain("&amp;");
    expect(serialized).not.toContain("&gt;");
    expect(serialized).not.toContain("&lt;");
    expect(serialized).not.toContain("http://M.Sc");
  });

  it("links every single Master Register row to a valid routable canonical /legacy/[id] detail page", () => {
    const validDetailIds = new Set(ALL_PROJECT_DETAIL_RECORDS.map((p) => p.id));
    const validCatalogIds = new Set(
      MASTER_REGISTER_RECORDS.map((r) => r.catalogId)
    );

    expect(Object.keys(REGISTER_TO_DOSSIER_LINKS)).toHaveLength(
      MASTER_REGISTER_RECORDS.length
    );

    for (const [catalogId, detailId] of Object.entries(
      REGISTER_TO_DOSSIER_LINKS
    )) {
      expect(validCatalogIds.has(catalogId)).toBe(true);
      expect(validDetailIds.has(detailId)).toBe(true);
    }
  });
});
