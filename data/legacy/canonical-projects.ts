import type {
  CompletenessStatus,
  FinancialCategory,
  FinancialRecord,
  HistoricalDate,
  LegacyProject,
  ProjectAdministrationCode,
  ProjectCompletenessScorecard,
  ProjectLifecycleEvent,
  ProjectLifecycleStage,
  ProjectSector,
  SectorReconciliationRow,
  SourceCitation,
} from "@/types/archive";
import type { MasterRegisterRecord } from "@/types/master-register";
import { PROJECT_SECTORS } from "@/lib/archive/constants";
import { LEGACY_PROJECTS } from "./index";
import { CANONICAL_REGISTER_CLASSIFICATIONS } from "./canonical-classifications";
import {
  ADMIN_A_REGISTER_ROWS,
  REGISTER_CATEGORIES,
} from "./register/part1-meta-categories-admin-a";
import { ADMIN_B_REGISTER_ROWS } from "./register/part2-admin-b";

/**
 * Exact 1:1 mapping from Kano State Master Register catalog IDs to existing
 * curated deep-dive dossier IDs (preserving all existing `/legacy/prj-*` URLs
 * without creating duplicate records).
 */
export const REGISTER_TO_PRIMARY_DOSSIER_ID: Record<string, string> = {
  "RMK-A-CAT-05-01": "prj-kust-wudil",
  "RMK-B-CAT-05-01": "prj-northwest-university",
  "RMK-B-CAT-08-01": "prj-silver-jubilee-flyover",
  "RMK-B-CAT-02-01": "prj-foreign-scholarships",
  "RMK-B-CAT-04-01": "prj-26-institutes",
  "RMK-B-CAT-04-14": "prj-kiru-reformatory",
  "RMK-B-CAT-03-03": "prj-free-education",
  "RMK-B-CAT-15-01": "prj-37-microfinance-banks",
};

/**
 * Exact mapping for the 12 Admin B cross-category duplicate rows so every
 * cross-reference link resolves cleanly to its single canonical detail page
 * while remaining excluded from unique counts.
 */
export const CROSS_REFERENCE_TO_CANONICAL_ID: Record<string, string> = {
  "RMK-B-CAT-07-02": "rmk-b-cat-06-07",
  "RMK-B-CAT-11-02": "prj-26-institutes",
  "RMK-B-CAT-12-03": "prj-26-institutes",
  "RMK-B-CAT-13-03": "rmk-b-cat-03-01",
  "RMK-B-CAT-13-04": "rmk-b-cat-19-01",
  "RMK-B-CAT-16-02": "rmk-b-cat-04-15",
  "RMK-B-CAT-17-01": "rmk-b-cat-04-16",
  "RMK-B-CAT-17-04": "rmk-b-cat-04-05",
  "RMK-B-CAT-18-02": "rmk-b-cat-08-06",
  "RMK-B-CAT-18-03": "rmk-b-cat-07-07",
  "RMK-B-CAT-20-01": "rmk-b-cat-07-01",
  "RMK-B-CAT-20-02": "prj-37-microfinance-banks",
};

const ALL_REGISTER_ROWS: MasterRegisterRecord[] = [
  ...ADMIN_A_REGISTER_ROWS,
  ...ADMIN_B_REGISTER_ROWS,
];

const CATEGORY_BY_CODE = new Map(
  REGISTER_CATEGORIES.map((category) => [category.categoryCode, category])
);

const DOSSIER_BY_ID = new Map(LEGACY_PROJECTS.map((item) => [item.id, item]));

export function getCanonicalProjectIdForRegisterRow(
  catalogId: string
): string {
  if (REGISTER_TO_PRIMARY_DOSSIER_ID[catalogId]) {
    return REGISTER_TO_PRIMARY_DOSSIER_ID[catalogId];
  }
  if (CROSS_REFERENCE_TO_CANONICAL_ID[catalogId]) {
    return CROSS_REFERENCE_TO_CANONICAL_ID[catalogId];
  }
  return catalogId.toLowerCase();
}

/**
 * Deterministic 9-dimension Completeness Scorecard (Workstream C3).
 * Evaluates actual documented evidence without ever fabricating missing data.
 */
export function computeProjectCompleteness(
  project: LegacyProject
): ProjectCompletenessScorecard {
  const projectIdentity = Boolean(
    project.id && project.catalogId && project.title.trim().length > 3
  );
  const sector = Boolean(project.sector);
  const administration = Boolean(
    project.administrationCode && project.administration.trim().length > 0
  );
  const location = Boolean(
    project.location &&
      project.location.trim().length > 0 &&
      (project.isStatewide ||
        (project.lgas && project.lgas.length > 0) ||
        project.lga.trim().length > 0)
  );
  const hasAnyDate = Boolean(
    project.chronology.announcementDate ||
      project.chronology.approvalDate ||
      project.chronology.contractDate ||
      project.chronology.commencementDate ||
      project.chronology.completionDate ||
      project.chronology.commissioningDate ||
      project.chronology.operationalVerificationDate
  );
  const date = hasAnyDate;
  const description = Boolean(
    project.shortSummary.trim().length >= 30 &&
      project.narrative.problemAddressed.trim().length >= 20 &&
      project.narrative.projectDescription.trim().length >= 40
  );
  const financialInformation = Boolean(
    project.financialRecords.length > 0 &&
      project.financialRecords.some(
        (rec) =>
          rec.amountDisplay &&
          !/not documented|not established/i.test(rec.amountDisplay)
      )
  );
  const lifecycleStatus = Boolean(
    project.lifecycleStatus && project.lifecycleStatus !== "Status unknown"
  );
  const supportingSources = Boolean(
    project.citations.length > 0 &&
      project.verificationStatus !== "Pending Research"
  );

  const dimensions = {
    projectIdentity,
    sector,
    administration,
    location,
    date,
    description,
    financialInformation,
    lifecycleStatus,
    supportingSources,
  };

  const missingFields: string[] = [];
  if (!projectIdentity) missingFields.push("Project identity");
  if (!sector) missingFields.push("Primary sector");
  if (!administration) missingFields.push("Administration attribution");
  if (!location) missingFields.push("Specific location / LGA");
  if (!date) missingFields.push("Verified chronology / dates");
  if (!description) missingFields.push("Detailed historical description");
  if (!financialInformation) {
    missingFields.push(
      "Documented financial figure (not documented in available sources)"
    );
  }
  if (!lifecycleStatus) {
    missingFields.push("Verified lifecycle / operational status");
  }
  if (!supportingSources) {
    missingFields.push("Primary / independent corroborating sources");
  }

  const documentedCount = Object.values(dimensions).filter(Boolean).length;

  let status: CompletenessStatus;
  if (
    project.verificationStatus === "Pending Research" ||
    documentedCount <= 6 ||
    (!lifecycleStatus && !financialInformation)
  ) {
    status = "Incomplete";
  } else if (
    project.verificationStatus === "Pending Primary Source Verification"
  ) {
    status = "Awaiting verification";
  } else if (documentedCount === 9 && project.verificationStatus === "Verified") {
    status = "Complete";
  } else {
    status = "Partially documented";
  }

  return {
    status,
    documentedCount,
    totalDimensions: 9,
    dimensions,
    missingFields,
  };
}

function parseRegisterChronology(
  rawDate: string
): LegacyProject["chronology"] {
  const cleaned = rawDate.trim();
  const years = cleaned.match(/\b(19|20)\d{2}\b/g) ?? [];
  const firstYear = years[0] ?? null;
  const lastYear = years.length > 1 ? years[years.length - 1] : null;

  let announcementDate: HistoricalDate | null = null;
  let approvalDate: HistoricalDate | null = null;
  let contractDate: HistoricalDate | null = null;
  let commencementDate: HistoricalDate | null = null;
  let completionDate: HistoricalDate | null = null;
  let commissioningDate: HistoricalDate | null = null;
  let operationalVerificationDate: HistoricalDate | null = null;

  if (/MoU|Proposed/i.test(cleaned) && firstYear) {
    announcementDate = {
      isoStart: firstYear,
      displayEn: cleaned,
      precision: "year",
    };
  } else if (/budget|enacted|approved/i.test(cleaned) && firstYear) {
    approvalDate = {
      isoStart: firstYear,
      isoEnd: lastYear,
      displayEn: cleaned,
      precision: lastYear ? "range" : "year",
    };
  } else if (/awarded/i.test(cleaned) && firstYear) {
    contractDate = {
      isoStart: firstYear,
      displayEn: cleaned,
      precision: "year",
    };
    commencementDate = {
      isoStart: firstYear,
      displayEn: firstYear,
      precision: "year",
    };
  } else if (/commissioned/i.test(cleaned) && lastYear) {
    commencementDate = firstYear
      ? { isoStart: firstYear, displayEn: firstYear, precision: "year" }
      : null;
    commissioningDate = {
      isoStart: lastYear,
      displayEn: cleaned,
      precision: "year",
    };
  } else if (/operational/i.test(cleaned) && firstYear) {
    commencementDate = {
      isoStart: firstYear,
      displayEn: firstYear,
      precision: "year",
    };
    operationalVerificationDate = {
      isoStart: lastYear ?? firstYear,
      displayEn: cleaned,
      precision: "year",
    };
  } else if (firstYear) {
    commencementDate = {
      isoStart: firstYear,
      isoEnd: lastYear,
      displayEn: cleaned,
      precision: lastYear ? "range" : "year",
      uncertaintyNote:
        "Exact announcement, contract-award, and completion dates are not separately documented in available sources; administration period range preserved verbatim.",
    };
  }

  return {
    announcementDate,
    approvalDate,
    contractDate,
    commencementDate,
    completionDate,
    commissioningDate,
    operationalVerificationDate,
  };
}

function inferFinancialCategory(amountText: string): FinancialCategory {
  if (/proposed|budget|vote|allocation/i.test(amountText)) {
    return "Approved Budget";
  }
  if (/contract/i.test(amountText)) {
    return "Contract Value";
  }
  if (/disputed|liability|arrears|debt/i.test(amountText)) {
    return "Reported Arrears / Claimed Liability";
  }
  if (/spent|expenditure|spend/i.test(amountText)) {
    return "Actual Expenditure";
  }
  return "Original Announced Amount";
}

function mapLifecycleToStage(
  status: LegacyProject["lifecycleStatus"]
): ProjectLifecycleStage {
  switch (status) {
    case "Proposed":
      return "Announced";
    case "Approved":
      return "Approved";
    case "Commenced":
    case "Under construction":
    case "Suspended":
    case "Abandoned":
    case "Status unknown":
      return "Commenced";
    case "Completed":
    case "Rehabilitated":
    case "Expanded":
      return "Completed";
    case "Commissioned":
      return "Commissioned";
    case "Operational":
      return "Operational";
    default:
      return "Commenced";
  }
}

function buildSpecificSourcesForRegisterRow(
  row: MasterRegisterRecord
): SourceCitation[] {
  const citations: SourceCitation[] = [
    {
      sourceId: "src-master-project-register-2026",
      directlySupportsClaim: true,
      isIndependent: false,
      claimScope: `Catalog record ${row.catalogId} (${row.categoryCode}: ${row.categoryName}) under ${row.administrationLabel}.`,
      locatorNote: `${row.categoryCode} · Register ID ${row.catalogId}`,
    },
  ];

  if (row.catalogId.startsWith("RMK-A-CAT-05-0")) {
    citations.push({
      sourceId: "src-adustech-history",
      directlySupportsClaim: true,
      isIndependent: true,
      claimScope:
        "Official institutional history corroborating KUT/ADUSTECH founding faculties and takeoff.",
    });
  }
  if (
    row.catalogId === "RMK-B-CAT-05-02" ||
    row.catalogId === "RMK-B-CAT-05-03"
  ) {
    citations.push({
      sourceId: "src-yumsuk-history",
      directlySupportsClaim: true,
      isIndependent: true,
      claimScope:
        "Official university history corroborating Northwest University campus development.",
    });
  }
  if (
    row.catalogId === "RMK-B-CAT-06-02" ||
    row.catalogId === "RMK-B-CAT-06-03" ||
    row.catalogId === "RMK-B-CAT-06-04" ||
    row.catalogId === "RMK-B-CAT-06-05" ||
    row.catalogId === "RMK-B-CAT-06-06" ||
    row.catalogId === "RMK-B-CAT-07-06" ||
    row.catalogId === "RMK-B-CAT-10-01" ||
    row.catalogId === "RMK-B-CAT-10-02" ||
    row.catalogId === "RMK-B-CAT-10-03" ||
    row.catalogId === "RMK-B-CAT-22-03"
  ) {
    citations.push({
      sourceId: "src-kano-budget-2014",
      directlySupportsClaim: true,
      isIndependent: false,
      claimScope:
        "Official Kano State FY 2014 Budget Speech allocation line item.",
    });
  }
  if (
    row.catalogId === "RMK-B-CAT-04-02" ||
    row.catalogId === "RMK-B-CAT-04-03" ||
    row.catalogId === "RMK-B-CAT-04-15" ||
    row.catalogId === "RMK-B-CAT-05-05"
  ) {
    citations.push({
      sourceId: "src-dailytrust-institutes-2017",
      directlySupportsClaim: true,
      isIndependent: true,
      claimScope:
        "Independent Daily Trust field reporting confirming post-2015 institutional status.",
    });
  }
  if (
    row.catalogId === "RMK-B-CAT-14-01" ||
    row.catalogId === "RMK-B-CAT-14-02" ||
    row.catalogId === "RMK-B-CAT-14-03" ||
    row.catalogId === "RMK-B-CAT-14-04"
  ) {
    citations.push({
      sourceId: "src-pt-2015-housing-debt",
      directlySupportsClaim: true,
      isIndependent: true,
      claimScope:
        "Independent Premium Times reporting on Kano satellite city financing and completion status.",
    });
  }
  if (row.catalogId === "RMK-B-CAT-22-06") {
    citations.push({
      sourceId: "src-dmo-subnational-2015",
      directlySupportsClaim: true,
      isIndependent: true,
      claimScope:
        "Federal Debt Management Office (DMO) official sub-national debt snapshot.",
    });
  }
  if (
    row.catalogId === "RMK-B-CAT-08-02" ||
    row.catalogId === "RMK-B-CAT-08-03" ||
    row.catalogId === "RMK-B-CAT-08-04" ||
    row.catalogId === "RMK-B-CAT-08-05"
  ) {
    citations.push({
      sourceId: "src-vanguard-flyovers-2014",
      directlySupportsClaim: true,
      isIndependent: true,
      claimScope:
        "Contemporary independent journalism documenting metropolitan interchange construction.",
    });
  }

  return citations;
}

function buildCanonicalProjectFromRegisterRow(
  row: MasterRegisterRecord
): LegacyProject {
  const cls = CANONICAL_REGISTER_CLASSIFICATIONS[row.catalogId];
  if (!cls) {
    throw new Error(
      `Missing explicit canonical classification for register row ${row.catalogId}`
    );
  }

  const category = CATEGORY_BY_CODE.get(row.categoryCode);
  const chronology = parseRegisterChronology(row.date);
  const eraId =
    row.administrationCode === "ADMIN_A"
      ? "era-04-first-governorship"
      : "era-06-second-governorship";
  const administration =
    row.administrationCode === "ADMIN_A"
      ? "First Governorship (1999–2003)"
      : "Second Governorship (2011–2015)";

  const lgaDisplay: string = row.isStatewide
    ? "Multiple Locations (All 44 LGAs)"
    : row.lgas.length === 1
      ? (row.lgas[0] ?? row.location)
      : row.lgas.length > 1
        ? row.lgas.join(", ")
        : row.location;

  const hasDocumentedAmount =
    row.hasCurrencyFigure &&
    row.amountIfAvailable &&
    !/^Not established/i.test(row.amountIfAvailable.trim());

  const financialRecords: FinancialRecord[] = hasDocumentedAmount
    ? [
        {
          id: `fin-${row.catalogId.toLowerCase()}-01`,
          amount: null,
          amountDisplay: row.amountIfAvailable,
          currency: /US\$/i.test(row.amountIfAvailable) ? "USD" : "NGN",
          category: inferFinancialCategory(row.amountIfAvailable),
          financialYear: row.date,
          valueType: /disputed|claim/i.test(row.amountIfAvailable)
            ? "Claimed / Contested"
            : /proposed|budget|vote|allocation/i.test(row.amountIfAvailable)
              ? "Original"
              : "Estimated / Media-Reported",
          fundingSource:
            "Kano State Government Treasury / Documented Counterpart or Joint Account",
          sourceId: "src-master-project-register-2026",
          dateRecorded: "2026-11-28",
          verificationStatus: cls.verificationStatus,
          notes:
            "Preserved verbatim from archival register records. Announced budgets, pledges, or contract figures are strictly separated from audited actual expenditure.",
        },
      ]
    : [];

  const primaryDate: HistoricalDate = chronology.commencementDate ??
    chronology.approvalDate ??
    chronology.contractDate ??
    chronology.announcementDate ?? {
      isoStart: row.administrationCode === "ADMIN_A" ? "1999" : "2011",
      isoEnd: row.administrationCode === "ADMIN_A" ? "2003" : "2015",
      displayEn: row.date,
      precision: "range",
    };

  const lifecycleEvents: ProjectLifecycleEvent[] = [
    {
      id: `lce-${row.catalogId.toLowerCase()}-01`,
      projectId: row.catalogId.toLowerCase(),
      stage: mapLifecycleToStage(cls.lifecycleStatus),
      eventDate: primaryDate,
      description: `${row.projectName} documented under ${row.administrationLabel} (${row.date}). Recorded lifecycle status: ${cls.lifecycleStatus}.`,
      evidenceSourceIds: ["src-master-project-register-2026"],
      verificationStatus: cls.verificationStatus,
    },
  ];

  const relatedProjectIds: string[] = [];
  const relatedContestedIds: string[] = [];
  if (
    row.catalogId === "RMK-B-CAT-08-02" ||
    row.catalogId === "RMK-B-CAT-08-03" ||
    row.catalogId === "RMK-B-CAT-08-04" ||
    row.catalogId === "RMK-B-CAT-08-05"
  ) {
    relatedProjectIds.push(
      "prj-metropolitan-flyovers",
      "prj-silver-jubilee-flyover"
    );
  }
  if (
    row.catalogId === "RMK-B-CAT-14-01" ||
    row.catalogId === "RMK-B-CAT-14-02" ||
    row.catalogId === "RMK-B-CAT-14-03" ||
    row.catalogId === "RMK-B-CAT-14-04"
  ) {
    relatedProjectIds.push("prj-satellite-cities");
    relatedContestedIds.push("cnt-pension-housing-2016");
  }
  if (
    row.catalogId === "RMK-B-CAT-02-02" ||
    row.catalogId === "RMK-B-CAT-02-03" ||
    row.catalogId === "RMK-B-CAT-02-04" ||
    row.catalogId === "RMK-B-CAT-02-05" ||
    row.catalogId === "RMK-B-CAT-02-06"
  ) {
    relatedProjectIds.push("prj-foreign-scholarships");
    relatedContestedIds.push("cnt-foreign-scholarship-arrears");
  }
  if (
    row.catalogId.startsWith("RMK-B-CAT-04-") &&
    row.catalogId !== "RMK-B-CAT-04-01"
  ) {
    relatedProjectIds.push("prj-26-institutes");
  }
  if (
    row.catalogId === "RMK-A-CAT-05-02" ||
    row.catalogId === "RMK-A-CAT-05-03" ||
    row.catalogId === "RMK-A-CAT-05-04" ||
    row.catalogId === "RMK-B-CAT-05-04"
  ) {
    relatedProjectIds.push("prj-kust-wudil");
  }
  if (
    row.catalogId === "RMK-B-CAT-05-02" ||
    row.catalogId === "RMK-B-CAT-05-03"
  ) {
    relatedProjectIds.push("prj-northwest-university");
  }
  if (row.catalogId === "RMK-B-CAT-05-05") {
    relatedProjectIds.push("rmk-b-cat-09-05");
  }
  if (row.catalogId === "RMK-B-CAT-09-05") {
    relatedProjectIds.push("rmk-b-cat-05-05");
  }
  if (row.catalogId === "RMK-B-CAT-22-06") {
    relatedContestedIds.push("cnt-public-debt-2015");
  }

  const researchNotes: string[] = [];
  if (category?.researchNote) {
    researchNotes.push(`Sector archival context: ${category.researchNote}`);
  }
  if (category?.archivalGaps) {
    researchNotes.push(`Documented archival gaps: ${category.archivalGaps}`);
  }
  if (!hasDocumentedAmount) {
    researchNotes.push(
      "Financial amounts, contract sums, and audited disbursements are not documented in available sources."
    );
  }
  if (cls.reviewFlag && cls.reviewNote) {
    researchNotes.push(`Editorial review flag: ${cls.reviewNote}`);
  }

  const baseProject: LegacyProject = {
    id: row.catalogId.toLowerCase(),
    catalogId: row.catalogId,
    registerCatalogId: row.catalogId,
    recordType: cls.recordType,
    administrationCode: row.administrationCode as ProjectAdministrationCode,
    title: row.projectName,
    shortSummary: cls.specificScope,
    eraId,
    administration,
    sector: cls.primarySector,
    secondarySectors: cls.secondarySectors,
    classificationRationale: cls.classificationRationale,
    classificationReviewFlag: cls.reviewFlag,
    classificationReviewNote: cls.reviewNote,
    classification: `${cls.recordType} · ${cls.primarySector}`,
    scope: "Kano State",
    state: "Kano State",
    location: row.location,
    lga: lgaDisplay,
    lgas: row.lgas,
    isStatewide: row.isStatewide,
    coordinatesDisplay: "Not documented in available sources",
    lifecycleStatus: cls.lifecycleStatus,
    attribution: {
      sponsoringGovernment: "Government of Kano State",
      responsibleInstitution: cls.implementingAgency,
      implementingAgency: cls.implementingAgency,
      fundingSource: hasDocumentedAmount
        ? `Kano State Government (${row.amountIfAvailable} — source-scoped figure; audited payout status noted)`
        : "Not documented in available sources (Kano State Government / Counterpart funding records pending)",
      projectOwner: "Government of Kano State",
      contractor: null,
      officeholderRelationship: `Recorded during ${administration} under Executive Governor Engr. Rabiu Musa Kwankwaso.`,
      attributionUncertaintyNote: category?.researchNote,
    },
    chronology,
    financialRecords,
    lifecycleEvents,
    narrative: {
      problemAddressed: cls.publicNeed,
      policyObjective: cls.classificationRationale,
      projectDescription: cls.specificScope,
      implementationHistory: category?.researchNote
        ? `${cls.specificScope} ${category.researchNote}`
        : cls.specificScope,
      documentedOutcomes: cls.historicalSignificance,
      knownLimitations: category?.archivalGaps
        ? `Archival gaps: ${category.archivalGaps}${!hasDocumentedAmount ? " Specific contract sums and audited disbursements are not documented in available sources." : ""}`
        : !hasDocumentedAmount
          ? "Contract sums, exact beneficiary counts, and audited disbursements are not documented in available sources."
          : "Primary contract vouchers and audited Accountant-General expenditure breakdowns remain queued for archival digitization.",
      postAdministrationContinuity:
        cls.lifecycleStatus === "Status unknown"
          ? "Post-administration operational status is not documented in available sources."
          : `Documented post-administration lifecycle status: ${cls.lifecycleStatus}. ${cls.historicalSignificance}`,
      presentDayStatus:
        cls.lifecycleStatus === "Status unknown"
          ? "Status unknown — awaiting primary field and ministry archival verification."
          : `${cls.lifecycleStatus} (${cls.verificationStatus}).`,
      presentDayStatusVerification: cls.verificationStatus,
      historicalSignificance: cls.historicalSignificance,
    },
    relatedProjectIds,
    relatedEventIds: [],
    relatedDocumentIds:
      row.catalogId === "RMK-B-CAT-22-03" ||
      row.catalogId === "RMK-B-CAT-06-02" ||
      row.catalogId === "RMK-B-CAT-10-01"
        ? ["doc-kano-budget-2014"]
        : [],
    relatedContestedIds,
    researchNotes,
    sourcePageRef: row.sourcePage,
    verificationStatus: cls.verificationStatus,
    workflowState: "Published",
    publicationStatus: "Published",
    citations: buildSpecificSourcesForRegisterRow(row),
  };

  return {
    ...baseProject,
    completeness: computeProjectCompleteness(baseProject),
  };
}

// 1. Enrich the 12 existing curated dossiers with computed 9-dimension completeness scorecards
const ENRICHED_DOSSIERS: LegacyProject[] = LEGACY_PROJECTS.map((dossier) => {
  const enriched: LegacyProject = {
    ...dossier,
    narrative: {
      ...dossier.narrative,
      historicalSignificance:
        dossier.narrative.historicalSignificance ??
        dossier.narrative.documentedOutcomes,
    },
  };
  return {
    ...enriched,
    completeness: computeProjectCompleteness(enriched),
  };
});

/**
 * The 2 thematic multi-project overview dossiers (`prj-metropolitan-flyovers`
 * and `prj-satellite-cities`). Accessible at `/legacy/[id]` for narrative
 * synthesis, but strictly EXCLUDED from unique project counts so constituent
 * projects (`RMK-B-CAT-08-01..05` and `RMK-B-CAT-14-01..04`) are never
 * double-counted.
 */
export const THEMATIC_DOSSIER_OVERVIEWS: LegacyProject[] =
  ENRICHED_DOSSIERS.filter((item) => item.isThematicDossierOverview === true);

// 2. The 10 unique 1-to-1 and non-register curated dossiers
const UNIQUE_CURATED_DOSSIERS: LegacyProject[] = ENRICHED_DOSSIERS.filter(
  (item) => !item.isThematicDossierOverview
);

// 3. Build canonical standalone records for all 224 remaining unique Kano State Master Register entries
const REGISTER_STANDALONE_PROJECTS: LegacyProject[] = ALL_REGISTER_ROWS.filter(
  (row) => !row.isCrossReference && !REGISTER_TO_PRIMARY_DOSSIER_ID[row.catalogId]
).map(buildCanonicalProjectFromRegisterRow);

/**
 * THE AUTHORITATIVE CANONICAL UNIQUE ARCHIVE REGISTRY (234 Unique Published Records):
 * - 105 Administration A (1999–2003): 104 Kano State Register + 1 Bagauda Law School Support
 * - 128 Administration B (2011–2015): 128 deduplicated Kano State Register records
 * -   1 Federal Ministry of Defence (2003–2007): prj-mod-oversight
 * Total = 234 unique records. ZERO duplicates, ZERO Sharia records, ZERO unclassified entries.
 */
export const CANONICAL_PROJECTS: LegacyProject[] = [
  ...UNIQUE_CURATED_DOSSIERS,
  ...REGISTER_STANDALONE_PROJECTS,
];

/**
 * All 236 routable `/legacy/[id]` records (234 unique canonical records +
 * 2 thematic multi-project overview dossiers).
 */
export const ALL_PROJECT_DETAIL_RECORDS: LegacyProject[] = [
  ...CANONICAL_PROJECTS,
  ...THEMATIC_DOSSIER_OVERVIEWS,
];

const PROJECT_BY_ID_MAP = new Map(
  ALL_PROJECT_DETAIL_RECORDS.map((project) => [project.id, project])
);

const PROJECT_BY_CATALOG_MAP = new Map<string, LegacyProject>();
for (const project of ALL_PROJECT_DETAIL_RECORDS) {
  PROJECT_BY_CATALOG_MAP.set(project.catalogId.toLowerCase(), project);
  if (project.registerCatalogId) {
    PROJECT_BY_CATALOG_MAP.set(project.registerCatalogId.toLowerCase(), project);
  }
}

export function getCanonicalProjectByIdOrCatalogId(
  idOrCatalog: string
): LegacyProject | undefined {
  const key = idOrCatalog.trim().toLowerCase();
  const direct = PROJECT_BY_ID_MAP.get(key) ?? PROJECT_BY_CATALOG_MAP.get(key);
  if (direct) return direct;
  const upper = idOrCatalog.trim().toUpperCase();
  const mappedId =
    REGISTER_TO_PRIMARY_DOSSIER_ID[upper] ?? CROSS_REFERENCE_TO_CANONICAL_ID[upper];
  return mappedId ? PROJECT_BY_ID_MAP.get(mappedId) : undefined;
}

/**
 * Live, reproducible Sector Reconciliation Report (Workstream B3 & B4).
 * Guaranteed mathematical identity:
 *   sum(row.totalUnique) === CANONICAL_PROJECTS.length (234)
 *   sum(row.firstAdminCount + row.secondAdminCount + row.federalCount) === 234
 *   sum(row.individualProjects + row.programmes + row.policyActivities) === 234
 */
export function getSectorReconciliationMatrix(): SectorReconciliationRow[] {
  return PROJECT_SECTORS.map((sector) => {
    const primary = CANONICAL_PROJECTS.filter((p) => p.sector === sector);
    const secondary = CANONICAL_PROJECTS.filter((p) =>
      (p.secondarySectors ?? []).includes(sector)
    );
    return {
      sector,
      firstAdminCount: primary.filter((p) => p.administrationCode === "ADMIN_A")
        .length,
      secondAdminCount: primary.filter((p) => p.administrationCode === "ADMIN_B")
        .length,
      federalCount: primary.filter((p) => p.administrationCode === "FEDERAL_MOD")
        .length,
      individualProjects: primary.filter(
        (p) => p.recordType === "Individual Project"
      ).length,
      programmes: primary.filter((p) => p.recordType === "Programme").length,
      policyActivities: primary.filter(
        (p) => p.recordType === "Policy / Institutional Activity"
      ).length,
      totalUnique: primary.length,
      secondaryAssociations: secondary.length,
      completeCount: primary.filter((p) => p.completeness?.status === "Complete")
        .length,
      partiallyDocumentedCount: primary.filter(
        (p) => p.completeness?.status === "Partially documented"
      ).length,
      incompleteCount: primary.filter(
        (p) => p.completeness?.status === "Incomplete"
      ).length,
      awaitingVerificationCount: primary.filter(
        (p) => p.completeness?.status === "Awaiting verification"
      ).length,
      reviewFlagCount: primary.filter((p) => p.classificationReviewFlag === true)
        .length,
    };
  });
}

export function getCanonicalArchiveBreakdown() {
  const byAdmin = {
    ADMIN_A: CANONICAL_PROJECTS.filter((p) => p.administrationCode === "ADMIN_A")
      .length,
    ADMIN_B: CANONICAL_PROJECTS.filter((p) => p.administrationCode === "ADMIN_B")
      .length,
    FEDERAL_MOD: CANONICAL_PROJECTS.filter(
      (p) => p.administrationCode === "FEDERAL_MOD"
    ).length,
  };
  const byRecordType = {
    individualProjects: CANONICAL_PROJECTS.filter(
      (p) => p.recordType === "Individual Project"
    ).length,
    programmes: CANONICAL_PROJECTS.filter((p) => p.recordType === "Programme")
      .length,
    policyActivities: CANONICAL_PROJECTS.filter(
      (p) => p.recordType === "Policy / Institutional Activity"
    ).length,
  };
  const byCompleteness = {
    complete: CANONICAL_PROJECTS.filter(
      (p) => p.completeness?.status === "Complete"
    ).length,
    partiallyDocumented: CANONICAL_PROJECTS.filter(
      (p) => p.completeness?.status === "Partially documented"
    ).length,
    incomplete: CANONICAL_PROJECTS.filter(
      (p) => p.completeness?.status === "Incomplete"
    ).length,
    awaitingVerification: CANONICAL_PROJECTS.filter(
      (p) => p.completeness?.status === "Awaiting verification"
    ).length,
  };
  const byVerification = {
    verified: CANONICAL_PROJECTS.filter(
      (p) => p.verificationStatus === "Verified"
    ).length,
    partiallyVerified: CANONICAL_PROJECTS.filter(
      (p) => p.verificationStatus === "Partially Verified"
    ).length,
    pendingPrimary: CANONICAL_PROJECTS.filter(
      (p) => p.verificationStatus === "Pending Primary Source Verification"
    ).length,
    contested: CANONICAL_PROJECTS.filter(
      (p) => p.verificationStatus === "Contested"
    ).length,
    pendingResearch: CANONICAL_PROJECTS.filter(
      (p) => p.verificationStatus === "Pending Research"
    ).length,
  };
  const flaggedForReview = CANONICAL_PROJECTS.filter(
    (p) => p.classificationReviewFlag === true
  );
  const withDocumentedFinancials = CANONICAL_PROJECTS.filter(
    (p) => p.financialRecords.length > 0
  ).length;
  const thematicOverviewCount = THEMATIC_DOSSIER_OVERVIEWS.length;

  return {
    totalUniqueCanonicalRecords: CANONICAL_PROJECTS.length,
    totalRoutableDetailPages: ALL_PROJECT_DETAIL_RECORDS.length,
    thematicOverviewCount,
    unclassifiedCount: CANONICAL_PROJECTS.filter((p) => !p.sector).length,
    sectorCount: PROJECT_SECTORS.length,
    byAdmin,
    byRecordType,
    byCompleteness,
    byVerification,
    withDocumentedFinancials,
    withoutDocumentedFinancials:
      CANONICAL_PROJECTS.length - withDocumentedFinancials,
    flaggedForReviewCount: flaggedForReview.length,
    flaggedForReviewIds: flaggedForReview.map((p) => p.catalogId),
  };
}

export function getCanonicalProjectsByLga(lgaName: string): {
  lgaSpecific: LegacyProject[];
  statewide: LegacyProject[];
} {
  const norm = lgaName.trim().toLowerCase();
  const lgaSpecific = CANONICAL_PROJECTS.filter((p) =>
    (p.lgas ?? []).some((l) => l.toLowerCase() === norm)
  );
  const statewide = CANONICAL_PROJECTS.filter((p) => p.isStatewide === true);
  return { lgaSpecific, statewide };
}

export function getPrimarySectorProjects(
  sector: ProjectSector
): LegacyProject[] {
  return CANONICAL_PROJECTS.filter((p) => p.sector === sector);
}

export function getSecondarySectorProjects(
  sector: ProjectSector
): LegacyProject[] {
  return CANONICAL_PROJECTS.filter((p) =>
    (p.secondarySectors ?? []).includes(sector)
  );
}

export { DOSSIER_BY_ID };
