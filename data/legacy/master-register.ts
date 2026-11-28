import type {
  LgaRegisterEntry,
  MasterProjectRegisterDataset,
  MasterRegisterRecord,
  RegisterAdministrationCode,
  RegisterCategory,
} from "@/types/master-register";
import {
  ADMIN_A_REGISTER_ROWS,
  REGISTER_CATEGORIES,
  REGISTER_METADATA,
} from "./register/part1-meta-categories-admin-a";
import { ADMIN_B_REGISTER_ROWS } from "./register/part2-admin-b";
import {
  FINANCIAL_REGISTER,
  HISTORICAL_CAREER_REGISTER,
  LGA_REGISTER,
  PRESENT_DAY_VALUE_ASSESSMENT,
  PROGRAMMES_AND_BENEFICIARIES,
  PROVISIONAL_DISPUTED_RECORDS,
  QUALITY_CONTROL_AUDIT,
} from "./register/part3-lgas-programmes-finances";

export const MASTER_REGISTER_RECORDS: MasterRegisterRecord[] = [
  ...ADMIN_A_REGISTER_ROWS,
  ...ADMIN_B_REGISTER_ROWS,
];

export const MASTER_PROJECT_REGISTER: MasterProjectRegisterDataset = {
  metadata: REGISTER_METADATA,
  categories: REGISTER_CATEGORIES,
  masterRegister: MASTER_REGISTER_RECORDS,
  lgaRegister: LGA_REGISTER,
  programmesAndBeneficiaries: PROGRAMMES_AND_BENEFICIARIES,
  financialRegister: FINANCIAL_REGISTER,
  historicalCareerRegister: HISTORICAL_CAREER_REGISTER,
  presentDayDevelopmentValueAssessment: PRESENT_DAY_VALUE_ASSESSMENT,
  provisionalDisputedRecordsAndGaps: PROVISIONAL_DISPUTED_RECORDS,
  qualityControlAudit: QUALITY_CONTROL_AUDIT,
};

/**
 * Verified cross-links from Master Register catalog IDs to curated
 * deep-dive archival dossiers on `/legacy/[id]`.
 */
export const REGISTER_TO_DOSSIER_LINKS: Record<string, string> = {
  "RMK-A-CAT-05-01": "prj-kust-wudil",
  "RMK-A-CAT-05-02": "prj-kust-wudil",
  "RMK-B-CAT-05-04": "prj-kust-wudil",
  "RMK-B-CAT-05-01": "prj-northwest-university",
  "RMK-B-CAT-05-02": "prj-northwest-university",
  "RMK-B-CAT-05-03": "prj-northwest-university",
  "RMK-B-CAT-08-01": "prj-silver-jubilee-flyover",
  "RMK-B-CAT-08-02": "prj-metropolitan-flyovers",
  "RMK-B-CAT-08-03": "prj-metropolitan-flyovers",
  "RMK-B-CAT-08-04": "prj-metropolitan-flyovers",
  "RMK-B-CAT-08-05": "prj-metropolitan-flyovers",
  "RMK-B-CAT-14-01": "prj-satellite-cities",
  "RMK-B-CAT-14-02": "prj-satellite-cities",
  "RMK-B-CAT-14-03": "prj-satellite-cities",
  "RMK-B-CAT-14-04": "prj-satellite-cities",
  "RMK-B-CAT-02-01": "prj-foreign-scholarships",
  "RMK-B-CAT-02-02": "prj-foreign-scholarships",
  "RMK-B-CAT-02-03": "prj-foreign-scholarships",
  "RMK-B-CAT-02-04": "prj-foreign-scholarships",
  "RMK-B-CAT-02-05": "prj-foreign-scholarships",
  "RMK-B-CAT-04-01": "prj-26-institutes",
  "RMK-B-CAT-04-02": "prj-26-institutes",
  "RMK-B-CAT-04-03": "prj-26-institutes",
  "RMK-B-CAT-04-04": "prj-26-institutes",
  "RMK-B-CAT-04-05": "prj-26-institutes",
  "RMK-B-CAT-04-06": "prj-26-institutes",
  "RMK-B-CAT-04-07": "prj-26-institutes",
  "RMK-B-CAT-04-08": "prj-26-institutes",
  "RMK-B-CAT-04-09": "prj-26-institutes",
  "RMK-B-CAT-04-10": "prj-26-institutes",
  "RMK-B-CAT-04-11": "prj-26-institutes",
  "RMK-B-CAT-04-12": "prj-26-institutes",
  "RMK-B-CAT-04-13": "prj-26-institutes",
  "RMK-B-CAT-04-14": "prj-kiru-reformatory",
  "RMK-B-CAT-04-15": "prj-26-institutes",
  "RMK-B-CAT-04-16": "prj-26-institutes",
  "RMK-B-CAT-04-17": "prj-26-institutes",
  "RMK-B-CAT-03-01": "prj-free-education",
  "RMK-B-CAT-03-02": "prj-free-education",
  "RMK-B-CAT-03-03": "prj-free-education",
  "RMK-B-CAT-15-01": "prj-37-microfinance-banks",
  "RMK-B-CAT-20-02": "prj-37-microfinance-banks",
};

/** 23 standardized thematic category names (shared across Admin A and Admin B). */
export const REGISTER_THEMATIC_CATEGORIES: Array<{
  categoryNumber: number;
  categoryName: string;
}> = Array.from(
  new Map(
    REGISTER_CATEGORIES.map((cat) => [
      cat.categoryNumber,
      { categoryNumber: cat.categoryNumber, categoryName: cat.categoryName },
    ])
  ).values()
).sort((a, b) => a.categoryNumber - b.categoryNumber);

export function getRegisterCategoryByCode(
  categoryCode: string
): RegisterCategory | undefined {
  return REGISTER_CATEGORIES.find((cat) => cat.categoryCode === categoryCode);
}

export function getRegisterRowsByAdministration(
  adminCode: RegisterAdministrationCode
): MasterRegisterRecord[] {
  return MASTER_REGISTER_RECORDS.filter(
    (row) => row.administrationCode === adminCode
  );
}

export function getRegisterRowsByLgaName(
  lgaName: string
): MasterRegisterRecord[] {
  const normalized = lgaName.trim().toLowerCase();
  return MASTER_REGISTER_RECORDS.filter((row) =>
    row.lgas.some((l) => l.toLowerCase() === normalized)
  );
}

export function getLgaRegisterEntryByName(
  lgaName: string
): LgaRegisterEntry | undefined {
  const normalized = lgaName.trim().toLowerCase();
  return LGA_REGISTER.lgas.find(
    (entry) => entry.lgaName.toLowerCase() === normalized
  );
}

export function getLinkedDossierId(catalogId: string): string | undefined {
  return REGISTER_TO_DOSSIER_LINKS[catalogId];
}
