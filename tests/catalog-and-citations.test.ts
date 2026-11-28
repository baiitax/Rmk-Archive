import { describe, expect, it } from "vitest";
import {
  findDuplicateCatalogIds,
  generateCatalogId,
  isValidCatalogId,
} from "@/lib/archive/catalog";
import {
  formatDocumentCitation,
  formatSourceCitation,
} from "@/lib/citations/formatter";
import { ARCHIVE_DOCUMENTS } from "@/data/documents";
import { ARCHIVE_SOURCES } from "@/data/sources";

describe("Archival Catalog ID System", () => {
  it("validates official catalog identifier patterns", () => {
    expect(isValidCatalogId("RMK-ERA-001")).toBe(true);
    expect(isValidCatalogId("RMK-PRJ-2001-001")).toBe(true);
    expect(isValidCatalogId("RMK-TML-2011-001")).toBe(true);
    expect(isValidCatalogId("RMK-DOC-2023-001")).toBe(true);
    expect(isValidCatalogId("RMK-SRC-0024")).toBe(true);
    expect(isValidCatalogId("RMK-CNT-006")).toBe(true);
    expect(isValidCatalogId("RMK-BKL-007")).toBe(true);
    expect(isValidCatalogId("RMK-MED-0001")).toBe(true);
  });

  it("rejects malformed catalog identifiers", () => {
    expect(isValidCatalogId("ERA-001")).toBe(false);
    expect(isValidCatalogId("RMK-PRJ-01")).toBe(false);
    expect(isValidCatalogId("rmk-era-001")).toBe(false);
    expect(isValidCatalogId("")).toBe(false);
  });

  it("generates catalog IDs consistently", () => {
    expect(generateCatalogId({ prefix: "ERA", sequence: 1 })).toBe("RMK-ERA-001");
    expect(generateCatalogId({ prefix: "SRC", sequence: 24 })).toBe("RMK-SRC-0024");
    expect(
      generateCatalogId({ prefix: "PRJ", sequence: 2, year: 2012 })
    ).toBe("RMK-PRJ-2012-002");
  });

  it("detects duplicate catalog IDs", () => {
    expect(findDuplicateCatalogIds(["RMK-ERA-001", "RMK-ERA-002"])).toEqual([]);
    expect(
      findDuplicateCatalogIds(["RMK-ERA-001", "RMK-ERA-002", "RMK-ERA-001"])
    ).toEqual(["RMK-ERA-001"]);
  });
});

describe("Citation Formatter (APA / Chicago / MLA)", () => {
  const sampleDoc = ARCHIVE_DOCUMENTS.find((d) => d.id === "doc-kust-history")!;
  const sampleSrc = ARCHIVE_SOURCES.find((s) => s.id === "src-kust-official")!;

  it("formats APA, Chicago, and MLA document citations strictly from actual metadata", () => {
    const apa = formatDocumentCitation(sampleDoc, "APA");
    const chicago = formatDocumentCitation(sampleDoc, "Chicago");
    const mla = formatDocumentCitation(sampleDoc, "MLA");

    expect(apa).toContain(sampleDoc.catalogId);
    expect(apa).toContain(sampleDoc.title);
    expect(chicago).toContain(sampleDoc.catalogId);
    expect(mla).toContain(sampleDoc.catalogId);
  });

  it("formats master source citations without inventing missing authors", () => {
    const apa = formatSourceCitation(sampleSrc, "APA");
    expect(apa).toContain("Aliko Dangote University of Science and Technology");
    expect(apa).toContain("RMK-SRC-0001");
    expect(apa).not.toContain("undefined");
    expect(apa).not.toContain("null");
  });
});
