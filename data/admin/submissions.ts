import type { SourceTier } from "@/types/archive";

export type SubmissionWorkflowStatus =
  | "New Intake"
  | "Accepted for Research"
  | "Clarification Requested"
  | "Converted to Research Record"
  | "Rejected";

export interface PublicSubmissionItem {
  id: string;
  referenceCode: string;
  category:
    | "Historical document"
    | "Project evidence"
    | "Government publication"
    | "Newspaper reference"
    | "Photograph"
    | "Video"
    | "Oral history"
    | "Correction"
    | "Other archival material";
  title: string;
  description: string;
  approximatePeriod: string;
  location: string;
  relatedEraSlug: string;
  targetCatalogId?: string;
  sourceTitle: string;
  sourceTier: SourceTier;
  sourceReference: string;
  rightsDeclaration: string;
  submitterLabel: string;
  submittedAt: string;
  status: SubmissionWorkflowStatus;
  editorialNote: string;
}

/**
 * Local Prototype Public Submissions Intake Queue (Admin Group E)
 *
 * Explicitly labeled as prototype demonstration records representing how
 * public/scholarly submissions enter editorial triage — never auto-published.
 */
export const INITIAL_SUBMISSIONS: PublicSubmissionItem[] = [
  {
    id: "sub-2026-001",
    referenceCode: "SUB-2026-001",
    category: "Government publication",
    title: "Kano State Gazette Reference — KUST Wudil Enabling Law (2001)",
    description:
      "Library catalog pointer to bound 2000–2001 Kano State Official Gazette volume held in Kano State Library Board reference shelves.",
    approximatePeriod: "2000–2001",
    location: "Wudil",
    relatedEraSlug: "first-tenure-governor-of-kano-state",
    targetCatalogId: "RMK-PRJ-2001-001",
    sourceTitle: "Kano State Official Gazette (2001 Enabling Law Vol.)",
    sourceTier: 1,
    sourceReference: "Kano State Library Board Reference Shelf — Archival Lead (Prototype Entry)",
    rightsDeclaration: "Public official legislation reference; physical scan not attached.",
    submitterLabel: "Academic Researcher (Redacted in Prototype)",
    submittedAt: "2026-11-26",
    status: "Accepted for Research",
    editorialNote: "Queued for physical verification by Kano Desk under RMK-BKL-004.",
  },
  {
    id: "sub-2026-002",
    referenceCode: "SUB-2026-002",
    category: "Correction",
    title: "Date Verification Lead — 8th Senate June 2015 Swearing-In Roll Call",
    description:
      "Pointer to National Assembly Library bound Votes and Proceedings for June 2015 plenary sessions to resolve 9/11/23 June variance.",
    approximatePeriod: "June 2015",
    location: "Federal / National",
    relatedEraSlug: "senator-kano-central-8th-assembly",
    targetCatalogId: "RMK-ERA-008",
    sourceTitle: "National Assembly 8th Senate Votes & Proceedings (June 2015)",
    sourceTier: 1,
    sourceReference: "National Assembly Library, Three Arms Zone, Abuja (Prototype Entry)",
    rightsDeclaration: "Bibliographic citation lead only; no copyrighted file uploaded.",
    submitterLabel: "Parliamentary Librarian (Redacted in Prototype)",
    submittedAt: "2026-11-27",
    status: "New Intake",
    editorialNote: "Awaiting verification desk assignment; must never auto-publish.",
  },
  {
    id: "sub-2026-003",
    referenceCode: "SUB-2026-003",
    category: "Photograph",
    title: "Wikimedia Commons Rights Check — Additional Kano Metropolitan Flyover View",
    description:
      "Suggested openly licensed CC BY-SA 4.0 photograph of Kano metropolitan interchange infrastructure for visual archive review.",
    approximatePeriod: "2016–2018",
    location: "Kano Municipal",
    relatedEraSlug: "second-tenure-governor-of-kano-state",
    targetCatalogId: "RMK-PRJ-2013-001",
    sourceTitle: "Wikimedia Commons Wiki Loves Monuments Nigeria Collection",
    sourceTier: 3,
    sourceReference: "Wikimedia Commons — Pending license & EXIF verification (Prototype Entry)",
    rightsDeclaration: "Open CC BY-SA 4.0 license asserted by submitter; requires independent license check.",
    submitterLabel: "Civic Archivist (Redacted in Prototype)",
    submittedAt: "2026-11-28",
    status: "Clarification Requested",
    editorialNote: "Requested exact Wikimedia File URL and original capture date before media ingestion.",
  },
];
