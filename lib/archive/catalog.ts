import type { CatalogEntityPrefix } from "@/types/archive";

/**
 * Stable Archival Catalog Identification System (Section 9)
 *
 * Supported patterns:
 * - RMK-ERA-001
 * - RMK-TML-1992-001
 * - RMK-PRJ-1999-001
 * - RMK-A-CAT-01-01 / RMK-B-CAT-23-04 (Master Project Register canonical IDs)
 * - RMK-DOC-2015-001
 * - RMK-SRC-0001
 * - RMK-CNT-002
 * - RMK-MED-0001
 * - RMK-BKL-001
 *
 * When a historical date is unestablished, use "UNDATED" rather than fabricating a year.
 */

export const CATALOG_ID_REGEX =
  /^RMK-(?:(?:ERA|TML|PRJ|DOC|SRC|CNT|MED|BKL)-(?:(?:\d{4}|UNDATED)-)?\d{3,4}|[AB]-CAT-\d{2}-\d{2})$/;

export function isValidCatalogId(catalogId: string): boolean {
  return CATALOG_ID_REGEX.test(catalogId);
}

export function generateCatalogId(params: {
  prefix: CatalogEntityPrefix;
  sequence: number;
  year?: number | "UNDATED" | null;
}): string {
  const { prefix, sequence, year } = params;
  if (!Number.isInteger(sequence) || sequence < 1) {
    throw new Error(`Invalid catalog sequence number: ${sequence}`);
  }

  const padLength = prefix === "SRC" || prefix === "MED" ? 4 : 3;
  const padded = String(sequence).padStart(padLength, "0");

  if (prefix === "TML" || prefix === "PRJ" || prefix === "DOC") {
    const yearSegment =
      year === undefined || year === null ? "UNDATED" : String(year);
    const candidate = `RMK-${prefix}-${yearSegment}-${padded}`;
    if (!isValidCatalogId(candidate)) {
      throw new Error(`Generated invalid catalog ID: ${candidate}`);
    }
    return candidate;
  }

  const candidate = `RMK-${prefix}-${padded}`;
  if (!isValidCatalogId(candidate)) {
    throw new Error(`Generated invalid catalog ID: ${candidate}`);
  }
  return candidate;
}

export function findDuplicateCatalogIds(catalogIds: string[]): string[] {
  const seen = new Set<string>();
  const duplicates = new Set<string>();
  for (const id of catalogIds) {
    if (seen.has(id)) {
      duplicates.add(id);
    }
    seen.add(id);
  }
  return Array.from(duplicates);
}
