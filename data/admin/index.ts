import type { ArchiveUser, AuditLog, EditorialReview } from "@/types/archive";

/**
 * Administration & Editorial Workbench Prototype Seed Data (Module 07)
 *
 * Clearly labeled as a UI prototype demonstration dataset reflecting the
 * target Supabase Auth + Row Level Security governance model.
 */
export const PROTOTYPE_USERS: ArchiveUser[] = [
  {
    id: "usr-researcher",
    name: "Amina S. Danbatta (Demo Profile)",
    role: "Researcher",
    institutionAffiliation: "Historical Research Unit — Kano Desk",
    permissions: [
      "Create draft records",
      "Attach source citations & metadata",
      "Submit records to Research Review",
      "Add internal research notes",
      "Propose factual corrections",
    ],
  },
  {
    id: "usr-editor",
    name: "Dr. Ibrahim M. Kura (Demo Profile)",
    role: "Editor",
    institutionAffiliation: "Editorial Verification & Citations Board",
    permissions: [
      "Review research submissions",
      "Audit citation independence & source tiers",
      "Request revision or clarification",
      "Approve editorial descriptions for Chief Archivist sign-off",
      "Return unverified claims to Research Review",
    ],
  },
  {
    id: "usr-archivist",
    name: "Prof. Hauwa B. Garba (Demo Profile)",
    role: "Chief Archivist",
    institutionAffiliation: "Archival Governance & Standards Council",
    permissions: [
      "Authorize publication of verified records",
      "Resolve contested-record classifications",
      "Enforce citation gating before Verified status",
      "Review complete immutable audit history",
      "Supersede or archive outdated records",
    ],
  },
];

export const INITIAL_EDITORIAL_QUEUE: EditorialReview[] = [
  {
    id: "rev-001",
    recordCatalogId: "RMK-PRJ-2001-001",
    recordTitle: "Kano University of Science and Technology (KUST), Wudil",
    recordType: "Legacy Project",
    workflowState: "Published",
    verificationStatus: "Verified",
    submittedBy: "Amina S. Danbatta",
    assignedReviewer: "Prof. Hauwa B. Garba",
    citationCount: 1,
    hasPrimarySource: true,
    lastUpdated: "2026-11-28",
    reviewNote:
      "Verified via official institutional portal (RMK-SRC-0001). Original 2001 enabling law gazette remains logged in Research Backlog.",
  },
  {
    id: "rev-002",
    recordCatalogId: "RMK-ERA-005",
    recordTitle: "Minister of Defence, Federal Republic of Nigeria (2003–2007)",
    recordType: "Era",
    workflowState: "Citation Review",
    verificationStatus: "Pending Primary Source Verification",
    submittedBy: "Amina S. Danbatta",
    assignedReviewer: "Dr. Ibrahim M. Kura",
    citationCount: 2,
    hasPrimarySource: false,
    lastUpdated: "2026-11-28",
    reviewNote:
      "Secondary and independent press dates corroborated; exact 2007 ministerial resignation date requires Federal Official Gazette before upgrade to Verified.",
  },
  {
    id: "rev-003",
    recordCatalogId: "RMK-PRJ-2012-002",
    recordTitle: "Kwankwasiyya, Amana, and Bandirawo Satellite Cities",
    recordType: "Legacy Project",
    workflowState: "Editorial Approval",
    verificationStatus: "Contested",
    submittedBy: "Amina S. Danbatta",
    assignedReviewer: "Prof. Hauwa B. Garba",
    citationCount: 4,
    hasPrimarySource: false,
    lastUpdated: "2026-11-28",
    reviewNote:
      "Four independent press sources linked (Daily Trust, Vanguard, Premium Times, Punch). Financial figures explicitly separated into media-reported cost, claimed contractor debt, and contested EFCC petition figure.",
  },
  {
    id: "rev-004",
    recordCatalogId: "RMK-TML-1992-001",
    recordTitle: "Election to House of Representatives & Deputy Speakership (1992–1993)",
    recordType: "Timeline Event",
    workflowState: "Research Review",
    verificationStatus: "Pending Primary Source Verification",
    submittedBy: "Amina S. Danbatta",
    assignedReviewer: "Dr. Ibrahim M. Kura",
    citationCount: 1,
    hasPrimarySource: false,
    lastUpdated: "2026-11-28",
    reviewNote:
      "Awaiting Third Republic National Assembly Votes & Proceedings retrieval from Abuja library.",
  },
  {
    id: "rev-005",
    recordCatalogId: "RMK-BKL-006",
    recordTitle: "8th Senate Sponsored Bills & Roll-Call Voting Dossier (Draft)",
    recordType: "Document",
    workflowState: "Draft",
    verificationStatus: "Pending Research",
    submittedBy: "Amina S. Danbatta",
    assignedReviewer: "Unassigned",
    citationCount: 0,
    hasPrimarySource: false,
    lastUpdated: "2026-11-28",
    reviewNote:
      "Blocked from publication: Zero verified NASS Bill Tracker citations attached. Must remain unpublished until official Senate Bill numbers are verified.",
  },
];

export const INITIAL_AUDIT_LOGS: AuditLog[] = [
  {
    id: "aud-001",
    timestamp: "2026-11-28T09:15:00Z",
    actorName: "Prof. Hauwa B. Garba",
    actorRole: "Chief Archivist",
    action: "APPROVED_PUBLICATION",
    recordCatalogId: "RMK-PRJ-2001-001",
    previousState: "Editorial Approval",
    nextState: "Published",
    rationale: "Institutional portal (Tier 2) confirms 2001 founding and active operations.",
  },
  {
    id: "aud-002",
    timestamp: "2026-11-28T10:02:00Z",
    actorName: "Dr. Ibrahim M. Kura",
    actorRole: "Editor",
    action: "FLAGGED_DATE_DISCREPANCY",
    recordCatalogId: "RMK-ERA-008",
    previousState: "Research Review",
    nextState: "Citation Review",
    rationale:
      "Recorded conflicting June 2015 swearing-in dates (9 June vs. 11 June vs. 23 June) pending Senate Votes & Proceedings.",
  },
  {
    id: "aud-003",
    timestamp: "2026-11-28T11:30:00Z",
    actorName: "Dr. Ibrahim M. Kura",
    actorRole: "Editor",
    action: "CLASSIFIED_CONTESTED",
    recordCatalogId: "RMK-CNT-003",
    previousState: "Citation Review",
    nextState: "Editorial Approval",
    rationale:
      "Preserved competing NNPP and former Ganduje administration scholarship accounts alongside March 2017 PCACC report.",
  },
  {
    id: "aud-004",
    timestamp: "2026-11-28T12:10:00Z",
    actorName: "Amina S. Danbatta",
    actorRole: "Researcher",
    action: "BLOCKED_UNVERIFIED_DRAFT",
    recordCatalogId: "RMK-BKL-006",
    previousState: "Draft",
    nextState: "Draft",
    rationale:
      "Held in Draft per Section 2.4 (No Fabricated Historical Content) until NASS Hansard bill numbers are verified.",
  },
];
