import { z } from "zod";
import { CATALOG_ID_REGEX } from "@/lib/archive/catalog";
import { ALL_PROJECT_LOCATIONS } from "@/data/kano-lgas";

export const VerificationStatusSchema = z.enum([
  "Pending Research",
  "Pending Primary Source Verification",
  "Under Review",
  "Partially Verified",
  "Verified",
  "Contested",
  "Rejected",
  "Archived / Superseded",
]);

export const EditorialWorkflowStateSchema = z.enum([
  "Draft",
  "Research Review",
  "Citation Review",
  "Editorial Approval",
  "Published",
  "Revision Requested",
  "Rejected",
  "Superseded",
  "Archived",
]);

export const SourceTierSchema = z.union([
  z.literal(1),
  z.literal(2),
  z.literal(3),
  z.literal(4),
  z.literal(5),
  z.literal(6),
]);

export const SourceCategorySchema = z.enum([
  "Primary Sources",
  "Institutional Sources",
  "Independent Reporting",
  "Academic Sources",
  "Oral History",
  "Visual Archives",
  "Secondary and Contextual Materials",
]);

export const DatePrecisionSchema = z.enum([
  "exact",
  "month_year",
  "year",
  "approximate",
  "range",
  "unknown",
]);

export const HistoricalDateSchema = z.object({
  isoStart: z.string().nullable(),
  isoEnd: z.string().nullable().optional(),
  displayEn: z.string().min(1),
  displayHa: z.string().optional(),
  precision: DatePrecisionSchema,
  uncertaintyNote: z.string().optional(),
});

export const SourceCitationSchema = z.object({
  sourceId: z.string().min(1),
  directlySupportsClaim: z.boolean(),
  isIndependent: z.boolean(),
  repeatsPrimaryStatement: z.boolean().optional(),
  contradictsOtherSource: z.boolean().optional(),
  claimScope: z.string().min(3),
  locatorNote: z.string().optional(),
});

export const SourceRecordSchema = z.object({
  id: z.string().min(1),
  catalogId: z.string().regex(CATALOG_ID_REGEX, "Invalid Source Catalog ID"),
  title: z.string().min(3),
  author: z.string().nullable(),
  institution: z.string().min(2),
  sourceCategory: SourceCategorySchema,
  sourceTier: SourceTierSchema,
  publicationDate: HistoricalDateSchema.nullable(),
  documentDate: HistoricalDateSchema.nullable(),
  originalUrl: z.string().url().nullable(),
  repositoryLocation: z.string().nullable(),
  documentReference: z.string().nullable(),
  pageOrSectionRef: z.string().nullable(),
  language: z.enum(["English", "Hausa", "English / Hausa"]),
  copyrightStatus: z.enum([
    "Public Domain",
    "Official Government Record (Public Interest Reference)",
    "Copyrighted — Bibliographic Reference & Lawful Link Only",
    "Open Institutional / Academic Access",
    "Rights Clearance Pending",
  ]),
  dateAccessed: z.string().nullable(),
  fileAttachmentRef: z.string().nullable(),
  verificationNotes: z.string().min(5),
  independenceNote: z.string().min(5),
  isCompleteCitation: z.boolean(),
});

export const FinancialRecordSchema = z.object({
  id: z.string().min(1),
  amount: z.number().nonnegative().nullable(),
  amountDisplay: z.string().min(1),
  currency: z.enum(["NGN", "USD", "GBP", "EUR", "Unspecified"]),
  category: z.enum([
    "Original Announced Amount",
    "Approved Budget",
    "Contract Value",
    "Revised Contract Value",
    "Disbursement",
    "Actual Expenditure",
    "Reported Arrears / Claimed Liability",
  ]),
  financialYear: z.string().nullable(),
  valueType: z.enum([
    "Original",
    "Revised",
    "Claimed / Contested",
    "Estimated / Media-Reported",
  ]),
  fundingSource: z.string().min(2),
  sourceId: z.string().min(1, "Every financial record must reference a traceable source"),
  dateRecorded: z.string().min(4),
  verificationStatus: VerificationStatusSchema,
  notes: z.string().min(5),
});

export const ProjectLifecycleEventSchema = z.object({
  id: z.string().min(1),
  projectId: z.string().min(1),
  stage: z.enum([
    "Announced",
    "Approved",
    "Commenced",
    "Completed",
    "Commissioned",
    "Operational",
    "Independently Evaluated",
  ]),
  eventDate: HistoricalDateSchema,
  description: z.string().min(5),
  evidenceSourceIds: z.array(z.string().min(1)).min(1),
  verificationStatus: VerificationStatusSchema,
});

export const LegacyProjectSchema = z
  .object({
    id: z.string().min(1),
    catalogId: z.string().regex(CATALOG_ID_REGEX, "Invalid Project Catalog ID"),
    title: z.string().min(3),
    titleHa: z.string().optional(),
    shortSummary: z.string().min(10),
    shortSummaryHa: z.string().optional(),
    eraId: z.string().min(1),
    administration: z.string().min(3),
    sector: z.enum([
      "Education",
      "Healthcare and Public Health",
      "Roads and Transportation",
      "Water Supply and Sanitation",
      "Drainage and Flood Control",
      "Agriculture and Rural Development",
      "Housing and Urban Development",
      "Markets and Commerce",
      "Youth Development and Empowerment",
      "Women Development and Empowerment",
      "Sports and Recreation",
      "Security and Public Safety",
      "Public Administration and Government Institutions",
      "Community Development",
      "Environment and Sanitation",
      "Energy and Electricity",
      "Industrial and Economic Development",
      "Social Welfare and Poverty Reduction",
      "Religious and Community Institutions",
    ]),
    classification: z.string().min(3),
    scope: z.enum(["Kano State", "Federal / National", "International"]),
    location: z.string().min(2),
    lga: z.enum(ALL_PROJECT_LOCATIONS),
    attribution: z.object({
      sponsoringGovernment: z.string().min(2),
      responsibleInstitution: z.string().min(2),
      implementingAgency: z.string().min(2),
      fundingSource: z.string().min(2),
      projectOwner: z.string().min(2),
      contractor: z.string().nullable(),
      officeholderRelationship: z.string().min(5),
      attributionUncertaintyNote: z.string().optional(),
    }),
    chronology: z.object({
      announcementDate: HistoricalDateSchema.nullable(),
      approvalDate: HistoricalDateSchema.nullable(),
      contractDate: HistoricalDateSchema.nullable(),
      commencementDate: HistoricalDateSchema.nullable(),
      completionDate: HistoricalDateSchema.nullable(),
      commissioningDate: HistoricalDateSchema.nullable(),
      operationalVerificationDate: HistoricalDateSchema.nullable(),
    }),
    financialRecords: z.array(FinancialRecordSchema),
    lifecycleEvents: z.array(ProjectLifecycleEventSchema).min(1),
    narrative: z.object({
      problemAddressed: z.string().min(10),
      policyObjective: z.string().min(10),
      projectDescription: z.string().min(10),
      implementationHistory: z.string().min(10),
      documentedOutcomes: z.string().min(10),
      knownLimitations: z.string().min(10),
      postAdministrationContinuity: z.string().min(10),
      presentDayStatus: z.string().min(10),
      presentDayStatusVerification: VerificationStatusSchema,
    }),
    relatedEventIds: z.array(z.string()),
    relatedDocumentIds: z.array(z.string()),
    relatedContestedIds: z.array(z.string()),
    researchNotes: z.array(z.string()),
    verificationStatus: VerificationStatusSchema,
    workflowState: EditorialWorkflowStateSchema,
    citations: z.array(SourceCitationSchema),
  })
  .refine(
    (data) =>
      data.verificationStatus !== "Verified" || data.citations.length > 0,
    {
      message: "A record marked Verified must have at least one traceable citation.",
      path: ["verificationStatus"],
    }
  );

export const PublicEvidenceSubmissionSchema = z.object({
  submissionType: z.enum([
    "New Historical Evidence",
    "Factual Correction",
    "Contested Account / Dispute",
    "Hausa Translation Contribution",
  ]),
  targetCatalogId: z.string().trim().optional(),
  submitterName: z.string().trim().min(2, "Please provide your name or institutional handle."),
  submitterEmail: z.string().trim().email("Please provide a valid email address."),
  affiliation: z.string().trim().optional(),
  sourceTitle: z.string().trim().min(3, "Please identify the source or document title."),
  sourceTier: SourceTierSchema,
  sourceUrlOrRepository: z
    .string()
    .trim()
    .min(5, "Please provide a URL, archive repository reference, or publication citation."),
  summary: z
    .string()
    .trim()
    .min(25, "Please provide a factual summary of at least 25 characters explaining the evidence or correction."),
});

export type PublicEvidenceSubmissionInput = z.infer<
  typeof PublicEvidenceSubmissionSchema
>;
