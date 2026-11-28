/**
 * Domain Type System for The Rabiu Musa Kwankwaso Digital Archive
 *
 * Enforces strict separation between historical fact, official claims,
 * independent reporting, project lifecycle stages, financial categories,
 * date precision, controlled sector classification, and editorial verification.
 */

export type ArchiveLocale = "en" | "ha";

export type VerificationStatus =
  | "Pending Research"
  | "Pending Primary Source Verification"
  | "Under Review"
  | "Partially Verified"
  | "Verified"
  | "Contested"
  | "Rejected"
  | "Archived / Superseded";

export type EditorialWorkflowState =
  | "Draft"
  | "Research Review"
  | "Citation Review"
  | "Editorial Approval"
  | "Published"
  | "Revision Requested"
  | "Rejected"
  | "Superseded"
  | "Archived";

export type ContentPublicationStatus =
  | "Draft"
  | "Under research"
  | "Awaiting review"
  | "Approved for publication"
  | "Published"
  | "Archived"
  | "Excluded from public archive";

export type SourceTier = 1 | 2 | 3 | 4 | 5 | 6;

export type SourceCategory =
  | "Primary Sources"
  | "Institutional Sources"
  | "Independent Reporting"
  | "Academic Sources"
  | "Oral History"
  | "Visual Archives"
  | "Secondary and Contextual Materials";

export type DatePrecision =
  | "exact"
  | "month_year"
  | "year"
  | "approximate"
  | "range"
  | "unknown";

export interface HistoricalDate {
  /** ISO-8601 date or partial date string (YYYY, YYYY-MM, or YYYY-MM-DD); null if unknown */
  isoStart: string | null;
  /** Optional end ISO string for ranges */
  isoEnd?: string | null;
  /** Human-readable date string preserving precision without inventing day/month */
  displayEn: string;
  /** Optional Hausa date display */
  displayHa?: string;
  precision: DatePrecision;
  /** Explicit documentation of uncertainty or source disagreement on dates */
  uncertaintyNote?: string;
}

export type GeographicScope =
  | "Kano State"
  | "Federal / National"
  | "International";

export type TimelineRecordType =
  | "Appointment"
  | "Election"
  | "Policy"
  | "Project"
  | "Speech"
  | "Official document"
  | "Historical context";

/**
 * Controlled, non-duplicative, non-empty primary sector taxonomy
 * grounded strictly in verified historical archive records.
 */
export type ProjectSector =
  | "Education"
  | "Healthcare and Public Health"
  | "Roads and Transportation"
  | "Water Supply and Sanitation"
  | "Drainage and Flood Control"
  | "Agriculture and Rural Development"
  | "Housing and Urban Development"
  | "Markets and Commerce"
  | "Youth Development and Empowerment"
  | "Women Development and Empowerment"
  | "Sports and Recreation"
  | "Security and Public Safety"
  | "Public Administration and Government Institutions"
  | "Community Development"
  | "Environment and Sanitation"
  | "Energy and Electricity"
  | "Industrial and Economic Development"
  | "Social Welfare and Poverty Reduction"
  | "Religious and Community Institutions";

export type ProjectRecordType =
  | "Individual Project"
  | "Programme"
  | "Policy / Institutional Activity";

export type ProjectAdministrationCode =
  | "ADMIN_A"
  | "ADMIN_B"
  | "FEDERAL_MOD";

export type ProjectLifecycleStage =
  | "Announced"
  | "Approved"
  | "Commenced"
  | "Completed"
  | "Commissioned"
  | "Operational"
  | "Independently Evaluated";

export type ProjectLifecycleStatus =
  | "Proposed"
  | "Announced"
  | "Approved"
  | "Contracted"
  | "Commenced"
  | "Under construction"
  | "Completed"
  | "Commissioned"
  | "Operational"
  | "Rehabilitated"
  | "Expanded"
  | "Suspended"
  | "Abandoned"
  | "Status unknown";

export type CompletenessStatus =
  | "Complete"
  | "Partially documented"
  | "Incomplete"
  | "Awaiting verification";

export interface ProjectCompletenessScorecard {
  status: CompletenessStatus;
  documentedCount: number;
  totalDimensions: 9;
  dimensions: {
    projectIdentity: boolean;
    sector: boolean;
    administration: boolean;
    location: boolean;
    date: boolean;
    description: boolean;
    financialInformation: boolean;
    lifecycleStatus: boolean;
    supportingSources: boolean;
  };
  missingFields: string[];
}

export type FinancialCategory =
  | "Original Announced Amount"
  | "Approved Budget"
  | "Contract Value"
  | "Revised Contract Value"
  | "Disbursement"
  | "Actual Expenditure"
  | "Reported Arrears / Claimed Liability";

export type DocumentType =
  | "Government publication"
  | "Official speech"
  | "Hansard record"
  | "Official report"
  | "Budget document"
  | "Policy document"
  | "Interview"
  | "Newspaper / broadcast reference"
  | "Academic research"
  | "Fact-check dossier"
  | "Photograph"
  | "Video reference"
  | "Historical correspondence";

export type TranslationStatus =
  | "original"
  | "official_translation"
  | "editorial_translation"
  | "community_translation"
  | "translation_pending";

export type CopyrightStatus =
  | "Public Domain"
  | "Official Government Record (Public Interest Reference)"
  | "Copyrighted — Bibliographic Reference & Lawful Link Only"
  | "Open Institutional / Academic Access"
  | "Rights Clearance Pending";

export type ArchiveRole = "Researcher" | "Editor" | "Chief Archivist";

export type CatalogEntityPrefix =
  | "ERA"
  | "TML"
  | "PRJ"
  | "DOC"
  | "SRC"
  | "CNT"
  | "MED"
  | "BKL";

/**
 * Controlled source record following the 6-tier classification framework.
 */
export interface SourceRecord {
  id: string;
  catalogId: string;
  title: string;
  author: string | null;
  institution: string;
  sourceCategory: SourceCategory;
  sourceTier: SourceTier;
  publicationDate: HistoricalDate | null;
  documentDate: HistoricalDate | null;
  originalUrl: string | null;
  repositoryLocation: string | null;
  documentReference: string | null;
  pageOrSectionRef: string | null;
  language: "English" | "Hausa" | "English / Hausa";
  copyrightStatus: CopyrightStatus;
  dateAccessed: string | null;
  fileAttachmentRef: string | null;
  verificationNotes: string;
  independenceNote: string;
  isCompleteCitation: boolean;
}

/**
 * Explicit evidentiary link connecting a record or claim to a SourceRecord.
 */
export interface SourceCitation {
  sourceId: string;
  directlySupportsClaim: boolean;
  isIndependent: boolean;
  repeatsPrimaryStatement?: boolean;
  contradictsOtherSource?: boolean;
  claimScope: string;
  locatorNote?: string;
}

/**
 * Structured historical controversy / competing-accounts record.
 */
export interface ContestedRecord {
  id: string;
  catalogId: string;
  title: string;
  titleHa?: string;
  eraIds: string[];
  relatedProjectIds: string[];
  relatedEventIds: string[];
  disputedDetail: string;
  eventSummary: string;
  eventSummaryHa?: string;
  officialRecord: string;
  independentEvidence: string;
  alternativeAccounts: string;
  editorialAssessment: string;
  archivalStatus: VerificationStatus;
  workflowState: EditorialWorkflowState;
  lastReviewedDate: string;
  citations: SourceCitation[];
}

export interface EraChapter {
  id: string;
  slug: string;
  catalogId: string;
  eraNumber: string;
  title: string;
  titleHa: string;
  /** Distinguishes formal public offices from post-office public activities */
  isFormalPublicOffice: boolean;
  startDate: HistoricalDate;
  endDate: HistoricalDate;
  dateValidationNote: string;
  officialPosition: string;
  officialPositionHa: string;
  institution: string;
  scope: GeographicScope;
  shortDescription: string;
  shortDescriptionHa: string;
  historicalBackground: string;
  politicalAndInstitutionalContext: string;
  legislativeOrPolicyHighlights: string[];
  researchGaps: string[];
  verificationStatus: VerificationStatus;
  workflowState: EditorialWorkflowState;
  mediaPlaceholderCaption: string;
  citations: SourceCitation[];
}

export interface TimelineEvent {
  id: string;
  catalogId: string;
  title: string;
  titleHa?: string;
  eventDate: HistoricalDate;
  /** Numeric sort year derived strictly from isoStart for chronological ordering */
  sortYear: number;
  sortOrder: number;
  description: string;
  descriptionHa?: string;
  institutionalContext: string;
  eraId: string;
  scope: GeographicScope;
  recordType: TimelineRecordType;
  location: string;
  relatedProjectIds: string[];
  relatedDocumentIds: string[];
  relatedContestedIds: string[];
  verificationStatus: VerificationStatus;
  workflowState: EditorialWorkflowState;
  citations: SourceCitation[];
}

export interface ProjectLifecycleEvent {
  id: string;
  projectId: string;
  stage: ProjectLifecycleStage;
  eventDate: HistoricalDate;
  description: string;
  evidenceSourceIds: string[];
  verificationStatus: VerificationStatus;
}

export interface FinancialRecord {
  id: string;
  amount: number | null;
  amountDisplay: string;
  currency: "NGN" | "USD" | "GBP" | "EUR" | "Unspecified";
  category: FinancialCategory;
  financialYear: string | null;
  valueType: "Original" | "Revised" | "Claimed / Contested" | "Estimated / Media-Reported";
  fundingSource: string;
  sourceId: string;
  dateRecorded: string;
  verificationStatus: VerificationStatus;
  notes: string;
}

export interface LegacyProject {
  id: string;
  catalogId: string;
  /** Optional cross-link to the source Master Register catalog ID when this dossier represents a canonical register entry */
  registerCatalogId?: string | null;
  /** Historical or alternative project names documented in sources */
  alternativeNames?: string[];
  /** Distinguishes individual physical projects from programmes and policy/institutional activities */
  recordType: ProjectRecordType;
  /** Marks thematic multi-project overview dossiers excluded from unique counts to prevent double-counting */
  isThematicDossierOverview?: boolean;
  /** Constituent individual canonical project IDs when isThematicDossierOverview is true */
  constituentProjectIds?: string[];
  title: string;
  titleHa?: string;
  shortSummary: string;
  shortSummaryHa?: string;
  eraId: string;
  administrationCode: ProjectAdministrationCode;
  administration: string;
  /** Single primary sector (unique project count basis) */
  sector: ProjectSector;
  /** Optional secondary sector associations (never inflate overall counts) */
  secondarySectors?: ProjectSector[];
  /** Explicit documented rationale explaining primary sector assignment */
  classificationRationale?: string;
  /** Flags records with mixed scope or duplicate-overlap notes awaiting manual review */
  classificationReviewFlag?: boolean;
  classificationReviewNote?: string;
  classification: string;
  scope: GeographicScope;
  state: string;
  location: string;
  lga: string;
  /** Explicit normalized Kano LGA list for multi-LGA or single-LGA attribution */
  lgas?: string[];
  isStatewide?: boolean;
  coordinatesDisplay?: string;
  /** Documented lifecycle status from the controlled 14-status vocabulary */
  lifecycleStatus: ProjectLifecycleStatus;
  /** Explicit attribution separation */
  attribution: {
    sponsoringGovernment: string;
    responsibleInstitution: string;
    implementingAgency: string;
    fundingSource: string;
    projectOwner: string;
    contractor: string | null;
    officeholderRelationship: string;
    attributionUncertaintyNote?: string;
  };
  /** Structured chronology preserving null/unknown dates */
  chronology: {
    announcementDate: HistoricalDate | null;
    approvalDate: HistoricalDate | null;
    contractDate: HistoricalDate | null;
    commencementDate: HistoricalDate | null;
    completionDate: HistoricalDate | null;
    commissioningDate: HistoricalDate | null;
    operationalVerificationDate: HistoricalDate | null;
  };
  financialRecords: FinancialRecord[];
  lifecycleEvents: ProjectLifecycleEvent[];
  /** Historical narrative kept clearly distinct from present-day status */
  narrative: {
    problemAddressed: string;
    policyObjective: string;
    projectDescription: string;
    implementationHistory: string;
    documentedOutcomes: string;
    knownLimitations: string;
    postAdministrationContinuity: string;
    presentDayStatus: string;
    presentDayStatusVerification: VerificationStatus;
    historicalSignificance?: string;
  };
  relatedProjectIds?: string[];
  relatedEventIds: string[];
  relatedDocumentIds: string[];
  relatedContestedIds: string[];
  researchNotes: string[];
  sourcePageRef?: number | null;
  verificationStatus: VerificationStatus;
  workflowState: EditorialWorkflowState;
  publicationStatus?: ContentPublicationStatus;
  completeness?: ProjectCompletenessScorecard;
  citations: SourceCitation[];
}

export interface ArchiveDocument {
  id: string;
  catalogId: string;
  title: string;
  titleHa?: string;
  author: string | null;
  issuingInstitution: string;
  documentType: DocumentType;
  sourceCategory: SourceCategory;
  sourceTier: SourceTier;
  publicationDate: HistoricalDate | null;
  eventDate: HistoricalDate | null;
  language: "English" | "Hausa" | "English / Hausa";
  originalLanguage: "English" | "Hausa";
  description: string;
  descriptionHa?: string;
  /** Brief lawful archival excerpt or bibliographic abstract; never full copyrighted reprints */
  transcriptEn: string;
  transcriptEnStatus: TranslationStatus;
  transcriptHa: string | null;
  transcriptHaStatus: TranslationStatus;
  copyrightStatus: CopyrightStatus;
  copyrightNotice: string;
  canDownload: boolean;
  fileType: string | null;
  fileSize: string | null;
  storageReference: string | null;
  originalUrl: string | null;
  relatedEraIds: string[];
  relatedEventIds: string[];
  relatedProjectIds: string[];
  verificationStatus: VerificationStatus;
  workflowState: EditorialWorkflowState;
  citations: SourceCitation[];
}

export interface ResearchNote {
  id: string;
  recordCatalogId: string;
  authorName: string;
  authorRole: ArchiveRole;
  createdAt: string;
  note: string;
  isInternalOnly: boolean;
}

export interface ResearchBacklogItem {
  id: string;
  catalogId: string;
  topic: string;
  eraId: string | null;
  priority: "High" | "Medium" | "Standard";
  neededPrimarySources: string[];
  currentStatus: VerificationStatus;
  notes: string;
}

export interface EditorialReview {
  id: string;
  recordCatalogId: string;
  recordTitle: string;
  recordType: "Era" | "Timeline Event" | "Legacy Project" | "Document" | "Contested Record";
  workflowState: EditorialWorkflowState;
  verificationStatus: VerificationStatus;
  submittedBy: string;
  assignedReviewer: string;
  citationCount: number;
  hasPrimarySource: boolean;
  lastUpdated: string;
  reviewNote: string;
}

export interface ArchiveUser {
  id: string;
  name: string;
  role: ArchiveRole;
  institutionAffiliation: string;
  permissions: string[];
}

export interface AuditLog {
  id: string;
  timestamp: string;
  actorName: string;
  actorRole: ArchiveRole;
  action: string;
  recordCatalogId: string;
  previousState: string;
  nextState: string;
  rationale: string;
}

export interface MediaAsset {
  id: string;
  catalogId: string;
  title: string;
  mediaType: "Photograph" | "Scanned Document" | "PDF" | "Audio Interview" | "Video Reference";
  creatorOrSource: string;
  captureDate: HistoricalDate | null;
  location: string | null;
  copyrightOwner: string;
  usagePermission: string;
  attributionRequirement: string;
  sourceUrl: string | null;
  r2ObjectKey: string | null;
  verificationStatus: VerificationStatus;
  relatedCatalogIds: string[];
}

export interface SectorReconciliationRow {
  sector: ProjectSector;
  firstAdminCount: number;
  secondAdminCount: number;
  federalCount: number;
  individualProjects: number;
  programmes: number;
  policyActivities: number;
  totalUnique: number;
  secondaryAssociations: number;
  completeCount: number;
  partiallyDocumentedCount: number;
  incompleteCount: number;
  awaitingVerificationCount: number;
  reviewFlagCount: number;
}

export interface ArchiveMetrics {
  publishedErasCount: number;
  formalOfficesErasCount: number;
  catalogedRecordsTotal: number;
  timelineEventsCount: number;
  publishedProjectsCount: number;
  individualProjectsCount: number;
  programmesCount: number;
  policyActivitiesCount: number;
  firstAdminCount: number;
  secondAdminCount: number;
  federalCount: number;
  deepDiveDossiersCount: number;
  activeSectorsCount: number;
  sourceRecordsCount: number;
  documentsCount: number;
  contestedRecordsCount: number;
  backlogItemsCount: number;
  verifiedCount: number;
  pendingPrimaryCount: number;
  earliestYear: number;
  latestYear: number;
}
