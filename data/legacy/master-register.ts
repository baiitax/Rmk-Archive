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
import { CANONICAL_REGISTER_CLASSIFICATIONS } from "./canonical-classifications";
import {
  CROSS_REFERENCE_TO_CANONICAL_ID,
  getCanonicalProjectIdForRegisterRow,
  REGISTER_TO_PRIMARY_DOSSIER_ID,
} from "./canonical-projects";

const RAW_MASTER_REGISTER_RECORDS: MasterRegisterRecord[] = [
  ...ADMIN_A_REGISTER_ROWS,
  ...ADMIN_B_REGISTER_ROWS,
];

function enrichRegisterRow(row: MasterRegisterRecord): MasterRegisterRecord {
  const canonicalProjectId = getCanonicalProjectIdForRegisterRow(row.catalogId);
  const cls = CANONICAL_REGISTER_CLASSIFICATIONS[row.catalogId];
  if (cls) {
    return {
      ...row,
      canonicalProjectId,
      primarySector: cls.primarySector,
      secondarySectors: cls.secondarySectors,
      recordType: cls.recordType,
      lifecycleStatus: cls.lifecycleStatus,
      verificationStatus: cls.verificationStatus,
      classificationReviewFlag: cls.reviewFlag,
      classificationReviewNote: cls.reviewNote,
    };
  }
  // For the 12 explicit cross-reference rows, look up target classification for navigation clarity
  const targetId = CROSS_REFERENCE_TO_CANONICAL_ID[row.catalogId];
  const targetCatalog = targetId
    ? Object.entries(REGISTER_TO_PRIMARY_DOSSIER_ID).find(
        ([, dossierId]) => dossierId === targetId
      )?.[0] ?? targetId.toUpperCase()
    : undefined;
  const targetCls = targetCatalog
    ? CANONICAL_REGISTER_CLASSIFICATIONS[targetCatalog]
    : undefined;

  return {
    ...row,
    canonicalProjectId,
    primarySector: targetCls?.primarySector,
    secondarySectors: targetCls?.secondarySectors,
    recordType: targetCls?.recordType,
    lifecycleStatus: targetCls?.lifecycleStatus,
    verificationStatus: targetCls?.verificationStatus,
  };
}

export const MASTER_REGISTER_RECORDS: MasterRegisterRecord[] =
  RAW_MASTER_REGISTER_RECORDS.map(enrichRegisterRow);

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
 * Every Master Register catalog ID (all 244 rows including the 12 cross-references)
 * now resolves directly to a dedicated canonical `/legacy/[id]` detail page.
 */
export const REGISTER_TO_DOSSIER_LINKS: Record<string, string> =
  Object.fromEntries(
    MASTER_REGISTER_RECORDS.map((row) => [
      row.catalogId,
      row.canonicalProjectId ?? getCanonicalProjectIdForRegisterRow(row.catalogId),
    ])
  );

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
  return MASTER_REGISTER_RECORDS.filter(
    (row) =>
      !row.isCrossReference &&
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
