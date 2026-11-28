import type { VerificationStatus } from "@/types/archive";

export interface PublicCorrectionRecord {
  id: string;
  catalogId: string;
  title: string;
  relatedRecordCatalogId: string;
  relatedRecordTitle: string;
  relatedRecordHref: string;
  correctionType: "Date Clarification" | "Financial Attribution" | "Lifecycle Separation" | "Provenance Note";
  originalStatement: string;
  clarificationSummary: string;
  editorialDecision: "Clarified & Annotated" | "Preserved as Contested" | "Pending Primary Gazette";
  supportingSourceIds: string[];
  publicationDate: string;
  resultingStatus: VerificationStatus;
}

/**
 * Approved Public Corrections & Historiographical Clarifications Registry
 *
 * Documents real methodological clarifications enforced across the archive's
 * datasets (never exposes private submitter details or unpublished editorial drafts).
 */
export const ARCHIVE_CORRECTIONS: PublicCorrectionRecord[] = [
  {
    id: "cor-2026-001",
    catalogId: "RMK-CNT-001-COR",
    title: "Clarification on June 2015 8th Senate Swearing-In Date Variance",
    relatedRecordCatalogId: "RMK-ERA-008",
    relatedRecordTitle: "Senator for Kano Central — 8th National Assembly (2015–2019)",
    relatedRecordHref: "/eras/senator-kano-central-8th-assembly",
    correctionType: "Date Clarification",
    originalStatement:
      "Secondary biographical summaries variously cite 9 June 2015, 11 June 2015, or 23 June 2015 as the exact swearing-in date for Senator Rabiu Musa Kwankwaso in the 8th Senate.",
    clarificationSummary:
      "The archive refuses to silently select one unverified day. The era chapter records the inauguration month as June 2015, preserves all three secondary dates in the Date-Validation Assessment, and queues the official 8th Senate Votes & Proceedings in Research Backlog RMK-BKL-006.",
    editorialDecision: "Pending Primary Gazette",
    supportingSourceIds: ["src-wikipedia-rmk", "src-nass-8th-profile"],
    publicationDate: "2026-11-28",
    resultingStatus: "Pending Primary Source Verification",
  },
  {
    id: "cor-2026-002",
    catalogId: "RMK-CNT-002-COR",
    title: "Separation of Announced vs. Independent Media Cost Figures on Satellite Cities",
    relatedRecordCatalogId: "RMK-PRJ-2012-002",
    relatedRecordTitle: "Kwankwasiyya, Amana, and Bandirawo Satellite Cities",
    relatedRecordHref: "/legacy/prj-satellite-cities",
    correctionType: "Financial Attribution",
    originalStatement:
      "Public commentary routinely merges state-announced project costs, contractor debt claims, and contested EFCC pension-remittance petition figures into a single unattributed financial total.",
    clarificationSummary:
      "All financial lines on RMK-PRJ-2012-002 are separated by FinancialCategory (Original Announced Amount vs. Reported Arrears / Claimed Liability), attributed explicitly to named independent media sources, and flagged as Contested pending signed KSIP contracts and audited treasury statements.",
    editorialDecision: "Preserved as Contested",
    supportingSourceIds: ["src-dailytrust-cities", "src-premiumtimes-efcc-2021"],
    publicationDate: "2026-11-28",
    resultingStatus: "Contested",
  },
  {
    id: "cor-2026-003",
    catalogId: "RMK-CNT-003-COR",
    title: "Clarification on 2007 Federal Ministry of Defence Exit Date & Special Envoy Commencement",
    relatedRecordCatalogId: "RMK-ERA-005",
    relatedRecordTitle: "Minister of Defence, Federal Republic of Nigeria (2003–2007)",
    relatedRecordHref: "/eras/minister-of-defence",
    correctionType: "Date Clarification",
    originalStatement:
      "Published biographical profiles disagree on whether ministerial tenure ended in early 2007 prior to the Kano governorship primary or at the May 2007 cabinet dissolution, and whether the Somalia/Darfur Special Envoy mandate began in 2006 or 2007.",
    clarificationSummary:
      "Both Era 05 and Era 06 retain year-precision display with explicit uncertainty notes until Federal Republic of Nigeria Official Gazettes and Presidency appointment instruments (RMK-BKL-005) are directly inspected.",
    editorialDecision: "Clarified & Annotated",
    supportingSourceIds: ["src-ournigeria-profile", "src-bbc-hausa-nddc-2020"],
    publicationDate: "2026-11-28",
    resultingStatus: "Pending Primary Source Verification",
  },
  {
    id: "cor-2026-004",
    catalogId: "RMK-CNT-004-COR",
    title: "Lifecycle Separation Between Commissioning and Post-Tenure Operational Assessments",
    relatedRecordCatalogId: "RMK-PRJ-2012-004",
    relatedRecordTitle: "26 Specialized Skills & Vocational Training Institutes",
    relatedRecordHref: "/legacy/prj-specialized-institutes",
    correctionType: "Lifecycle Separation",
    originalStatement:
      "Administrative handover summaries cite the establishment and commissioning of 26 specialized institutes without distinguishing subsequent multi-year operational status reported in independent field journalism.",
    clarificationSummary:
      "The 7-stage Project Lifecycle Tracker separates 'Commenced' and 'Commissioned' evidence from 'Independently Evaluated' field reporting (Daily Trust investigative review), ensuring commissioning is never conflated with continuous full-capacity operation.",
    editorialDecision: "Clarified & Annotated",
    supportingSourceIds: ["src-dailytrust-institutes"],
    publicationDate: "2026-11-28",
    resultingStatus: "Partially Verified",
  },
];
