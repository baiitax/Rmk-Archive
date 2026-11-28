import type {
  ProjectLifecycleStatus,
  ProjectRecordType,
  ProjectSector,
  VerificationStatus,
} from "./archive";

export type RegisterAdministrationCode = "ADMIN_A" | "ADMIN_B";

export interface RegisterAdministrationMeta {
  code: RegisterAdministrationCode;
  label: string;
  period: string;
  eraSlug: string;
  executiveLeadership: string;
  categoryCount: number;
  totalTableRows: number;
  crossReferenceRows: number;
  uniqueRecords: number;
}

export interface RegisterSummaryCounts {
  totalCategoryTables: number;
  totalMasterRegisterRows: number;
  crossCategoryReferenceRows: number;
  deduplicatedUniqueRecords: number;
  rowsWithCurrencyFigures: number;
  totalLgas: number;
  programmesAndBeneficiariesCount: number;
  financialRegisterItemsCount: number;
  historicalCareerRolesCount: number;
  developmentValueThemesCount: number;
  provisionalAndDisputedRecordsCount: number;
  qualityControlAuditMetricsCount: number;
}

export interface RegisterMetadata {
  title: string;
  subtitle: string;
  archiveSeries: string;
  researchSubject: string;
  jurisdiction: string;
  assessmentDate: string;
  sourceDocument: string;
  sourcePageCount: number;
  methodologicalAndAttributionStandard: string;
  administrations: RegisterAdministrationMeta[];
  summaryCounts: RegisterSummaryCounts;
}

export interface RegisterCategory {
  categoryCode: string;
  administrationCode: RegisterAdministrationCode;
  administrationLabel: string;
  eraSlug: string;
  categoryNumber: number;
  categoryName: string;
  period: string;
  pageStart: number;
  recordCount: number;
  crossReferenceCount: number;
  uniqueRecordCount: number;
  researchNote: string;
  archivalGaps: string;
}

export interface MasterRegisterRecord {
  catalogId: string;
  administrationCode: RegisterAdministrationCode;
  administrationLabel: string;
  eraSlug: string;
  categoryCode: string;
  categoryNumber: number;
  categoryName: string;
  projectName: string;
  location: string;
  lgas: string[];
  isStatewide: boolean;
  date: string;
  amountIfAvailable: string;
  hasEstablishedAmount: boolean;
  hasCurrencyFigure: boolean;
  isCrossReference: boolean;
  crossReferenceCategory: string | null;
  sourcePage: number;
  /** Enriched Workstream B/C canonical sector, record type, and route slug */
  primarySector?: ProjectSector;
  secondarySectors?: ProjectSector[];
  recordType?: ProjectRecordType;
  lifecycleStatus?: ProjectLifecycleStatus;
  verificationStatus?: VerificationStatus;
  classificationReviewFlag?: boolean;
  classificationReviewNote?: string;
  canonicalProjectId?: string;
}

export interface LgaRegisterEntry {
  lgaNumber: number;
  lgaCode: string;
  lgaName: string;
  senatorialZone: string;
  spatialTier: string;
  adminAInterventions: string;
  adminBInterventionsAndStatus: string;
  sourcePage: number;
}

export interface LgaRegisterSection {
  introNote: string;
  spatialDistributionSynthesis: string;
  lgas: LgaRegisterEntry[];
}

export interface ProgrammeBeneficiaryItem {
  id: string;
  programmeName: string;
  administrationCode: RegisterAdministrationCode;
  adminAndDatesRaw: string;
  dates: string;
  verifiedOutputsAndBeneficiaries: string;
  verificationStatus: string;
  sourcePage: number;
}

export interface FinancialRegisterItem {
  id: string;
  projectOrFiscalItem: string;
  administrationAndFY: string;
  reportedAmount: string;
  figureType: string;
  verificationStatus: string;
  sourcePage: number;
}

export interface FinancialRegisterSection {
  accountingSafeguard: string;
  items: FinancialRegisterItem[];
}

export interface HistoricalCareerRole {
  order: number;
  id: string;
  officeOrPublicRole: string;
  exactDates: string;
  jurisdiction: string;
  keyResponsibilitiesAndDocumentaryRecord: string;
  sourcePage: number;
}

export interface DevelopmentValueTheme {
  theme: string;
  assessment: string;
}

export interface PresentDayDevelopmentValueAssessment {
  assessmentDate: string;
  themes: DevelopmentValueTheme[];
}

export interface ProvisionalDisputedRecord {
  id: string;
  disputedOrUncertainItem: string;
  natureOfConflictOrUncertainty: string;
  requiredVerification: string;
  sourcePage: number;
}

export interface ProvisionalDisputedRecordsSection {
  records: ProvisionalDisputedRecord[];
  priorityUnavailableArchives: string[];
}

export interface QualityControlAuditMetric {
  datasetMetric: string;
  totalTableRowsAPlusB: string;
  deduplicatedUniqueTotal: string;
  auditReconciliationNotes: string;
  sourcePage: number;
}

export interface QualityControlAuditSection {
  summary: string;
  metrics: QualityControlAuditMetric[];
}

export interface MasterProjectRegisterDataset {
  metadata: RegisterMetadata;
  categories: RegisterCategory[];
  masterRegister: MasterRegisterRecord[];
  lgaRegister: LgaRegisterSection;
  programmesAndBeneficiaries: ProgrammeBeneficiaryItem[];
  financialRegister: FinancialRegisterSection;
  historicalCareerRegister: HistoricalCareerRole[];
  presentDayDevelopmentValueAssessment: PresentDayDevelopmentValueAssessment;
  provisionalDisputedRecordsAndGaps: ProvisionalDisputedRecordsSection;
  qualityControlAudit: QualityControlAuditSection;
}
