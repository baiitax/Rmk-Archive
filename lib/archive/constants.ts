import type {
  CompletenessStatus,
  ContentPublicationStatus,
  EditorialWorkflowState,
  ProjectLifecycleStage,
  ProjectLifecycleStatus,
  ProjectRecordType,
  ProjectSector,
  SourceCategory,
  SourceTier,
  TimelineRecordType,
  TranslationStatus,
  VerificationStatus,
} from "@/types/archive";

export interface SourceTierMeta {
  tier: SourceTier;
  labelEn: string;
  labelHa: string;
  shortLabelEn: string;
  shortLabelHa: string;
  evidentiaryValue: string;
  limitations: string;
  appropriateUse: string;
  badgeTone: "olive" | "navy" | "gold" | "ochre" | "slate";
}

export const SOURCE_TIERS: Record<SourceTier, SourceTierMeta> = {
  1: {
    tier: 1,
    labelEn: "Tier 1 — Primary Official Records",
    labelHa: "Daraja ta 1 — Ainihin Takardun Gwamnati",
    shortLabelEn: "Tier 1 · Primary Official",
    shortLabelHa: "Daraja 1 · Ainihin Gwamnati",
    evidentiaryValue:
      "Official publications, appropriation budgets, signed contracts, certified INEC returns, parliamentary Hansard, and authenticated official speeches.",
    limitations:
      "Establishes official enactments, claims, or executive acts; an official announcement alone does not independently verify physical completion or social impact.",
    appropriateUse:
      "Foundational verification for dates of office, budgetary appropriations, electoral returns, and formal administrative acts.",
    badgeTone: "olive",
  },
  2: {
    tier: 2,
    labelEn: "Tier 2 — Institutional Records",
    labelHa: "Daraja ta 2 — Takardun Hukumomi da Ma'aikatu",
    shortLabelEn: "Tier 2 · Institutional",
    shortLabelHa: "Daraja 2 · Hukuma",
    evidentiaryValue:
      "Ministry annual reports, university charters/portals, Debt Management Office tables, NUC accreditation records, and National Assembly institutional dossiers.",
    limitations:
      "Institutional portals may omit administrative controversies or historical revisions; cross-checking against primary archives and independent audits remains essential.",
    appropriateUse:
      "Confirming institutional existence, academic/operational structures, regulatory status, and agency-level milestones.",
    badgeTone: "olive",
  },
  3: {
    tier: 3,
    labelEn: "Tier 3 — Independent Contemporary Reporting",
    labelHa: "Daraja ta 3 — Rahotannin Jaridu Masu Zaman Kansu",
    shortLabelEn: "Tier 3 · Independent Press",
    shortLabelHa: "Daraja 3 · Jarida Mai Zaman Kanta",
    evidentiaryValue:
      "Credible contemporary newspapers, broadcast journalism, on-site investigative reporting, and IFCN-signatory fact-checking reports (e.g., Daily Trust, Premium Times, Punch, BBC, Dubawa, CDD).",
    limitations:
      "Media-reported financial sums may reflect unverified official announcements rather than audited treasury payouts; repeated reprints of a single press release do not equal independent corroboration.",
    appropriateUse:
      "Documenting contemporaneous public events, field inspections, post-administration operational status, competing political statements, and independent fact-checks.",
    badgeTone: "navy",
  },
  4: {
    tier: 4,
    labelEn: "Tier 4 — Academic and Research Publications",
    labelHa: "Daraja ta 4 — Binciken Jami'o'i da Masana",
    shortLabelEn: "Tier 4 · Academic Research",
    shortLabelHa: "Daraja 4 · Binciken Masana",
    evidentiaryValue:
      "Peer-reviewed journal articles, university theses, electoral-institute monographs, and policy evaluations.",
    limitations:
      "Provides vital analytical context and comparative framing, though secondary interpretations may reflect methodological assumptions or incomplete primary archives.",
    appropriateUse:
      "Political, institutional, and socio-economic contextualization of eras, elections, and long-term policy outcomes.",
    badgeTone: "navy",
  },
  5: {
    tier: 5,
    labelEn: "Tier 5 — Attributed Oral History",
    labelHa: "Daraja ta 5 — Tarihin Baka da Hirarraki",
    shortLabelEn: "Tier 5 · Oral History",
    shortLabelHa: "Daraja 5 · Tarihin Baka",
    evidentiaryValue:
      "Recorded broadcast interviews, formal public lectures (e.g., Chatham House), eyewitness accounts, professional testimony, and beneficiary perspectives.",
    limitations:
      "Retrospective self-accounts are subject to memory, political framing, and hindsight; they prove what a speaker stated, not necessarily the underlying historical fact.",
    appropriateUse:
      "Preserving primary actors' stated rationales, eyewitness accounts, and citizen experiences alongside documentary corroboration.",
    badgeTone: "gold",
  },
  6: {
    tier: 6,
    labelEn: "Tier 6 — Secondary and Contextual Materials",
    labelHa: "Daraja ta 6 — Bayanan Sakandare da Karin Haske",
    shortLabelEn: "Tier 6 · Secondary Context",
    shortLabelHa: "Daraja 6 · Bayanin Sakandare",
    evidentiaryValue:
      "Biographies, civic directories, encyclopedias, retrospective commentary, and reference indexes used to map research leads.",
    limitations:
      "Insufficient on its own to elevate any historical claim to 'Verified' status; prone to propagating uncited errors or conflicting dates.",
    appropriateUse:
      "Identifying research leads, mapping preliminary chronologies marked 'Pending Primary Source Verification', and documenting historiography.",
    badgeTone: "slate",
  },
};

export interface VerificationStatusMeta {
  status: VerificationStatus;
  labelHa: string;
  definitionEn: string;
  definitionHa: string;
  tone: "olive" | "navy" | "ochre" | "burgundy" | "slate";
}

export const VERIFICATION_STATUSES: Record<VerificationStatus, VerificationStatusMeta> = {
  Verified: {
    status: "Verified",
    labelHa: "An Tabbatar",
    definitionEn:
      "Core facts corroborated by authoritative Tier 1–3 evidence with complete citation metadata and editorial sign-off.",
    definitionHa:
      "An tabbatar da bayanan da sahihan takardun Daraja 1–3 tare da cikakken tushe da amincewar edita.",
    tone: "olive",
  },
  "Partially Verified": {
    status: "Partially Verified",
    labelHa: "An Tabbatar da Wani Bangare",
    definitionEn:
      "Core event or institutional existence is supported by credible independent reporting, while primary official records, audited costs, or exact dates remain pending.",
    definitionHa:
      "An tabbatar da muhimman bayanai ta rahotanni masu zaman kansu, amma ainihin takardun gwamnati ko kudin aiki na jiran tabbaci.",
    tone: "navy",
  },
  "Pending Primary Source Verification": {
    status: "Pending Primary Source Verification",
    labelHa: "Yana Jiran Ainihin Takardar Tushe",
    definitionEn:
      "Documented in secondary directories or press accounts; awaiting direct archival inspection of official publications, contracts, Hansard, or personnel files.",
    definitionHa:
      "An same shi a bayanan sakandare ko jaridu; ana jiran ainihin takardar gwamnati, kwangila ko Hansard.",
    tone: "ochre",
  },
  "Under Review": {
    status: "Under Review",
    labelHa: "Yana Karkashin Nazari",
    definitionEn:
      "Actively undergoing editorial review to resolve source ambiguity, conflicting dates, or incomplete provenance.",
    definitionHa:
      "Yana karkashin binciken masu tace bayanai don daidaita sabanin kwanan wata ko karin hujja.",
    tone: "ochre",
  },
  Contested: {
    status: "Contested",
    labelHa: "Akwai Sabani / Muhawara",
    definitionEn:
      "Credible sources, official statements, or independent evaluations materially disagree; all documented positions are preserved transparently.",
    definitionHa:
      "Akwai bambancin ra'ayi ko hujjoji masu karo da juna; an adana dukkan bangarorin ba tare da son kai ba.",
    tone: "burgundy",
  },
  "Pending Research": {
    status: "Pending Research",
    labelHa: "Yana Jiran Bincike",
    definitionEn:
      "Identified historical lead logged in the Research Backlog; insufficient evidence currently available for publication as verified history.",
    definitionHa:
      "Batun bincike ne da ke kan jerin jira; ba a gama tattara hujjojin bugawa ba.",
    tone: "slate",
  },
  Rejected: {
    status: "Rejected",
    labelHa: "An Ki Amincewa",
    definitionEn:
      "Submitted claim failed evidentiary review or was refuted by primary official records; retained only in internal audit trails.",
    definitionHa:
      "Bayanin bai cika sharuddan hujja ba ko ya saba da ainihin takardun hukuma.",
    tone: "slate",
  },
  "Archived / Superseded": {
    status: "Archived / Superseded",
    labelHa: "An Adana / Sabon Bayani Ya Sauya",
    definitionEn:
      "Earlier record version superseded by newer primary evidence; preserved for historiographical transparency.",
    definitionHa:
      "Tsohon sigar bayani ne da sabbin hujjoji suka sabunta; an adana don tarihin sauye-sauye.",
    tone: "slate",
  },
};

export const PROJECT_LIFECYCLE_STAGES: {
  stage: ProjectLifecycleStage;
  order: number;
  labelHa: string;
  descriptionEn: string;
}[] = [
  {
    stage: "Announced",
    order: 1,
    labelHa: "An Sanar",
    descriptionEn: "Publicly proposed or declared by an official or administration; does not imply funding or execution.",
  },
  {
    stage: "Approved",
    order: 2,
    labelHa: "An Amince",
    descriptionEn: "Formally authorized through Executive Council memo, statutory budget appropriation, or regulatory charter.",
  },
  {
    stage: "Commenced",
    order: 3,
    labelHa: "An Fara Aiki",
    descriptionEn: "Contract mobilization, site construction, academic intake, or programme disbursement demonstrably begun.",
  },
  {
    stage: "Completed",
    order: 4,
    labelHa: "An Kammala",
    descriptionEn: "Physical works or programme delivery substantially finished as documented by completion evidence.",
  },
  {
    stage: "Commissioned",
    order: 5,
    labelHa: "An Kaddamar",
    descriptionEn: "Formally inaugurated or opened to the public; commissioning alone does not prove sustained operation.",
  },
  {
    stage: "Operational",
    order: 6,
    labelHa: "Yana Aiki",
    descriptionEn: "Verified active public usage, staffing, academic enrollment, or service delivery over time.",
  },
  {
    stage: "Independently Evaluated",
    order: 7,
    labelHa: "An Yi Nazari Mai Zaman Kansa",
    descriptionEn: "Assessed by independent auditors, investigative journalists, academic researchers, or fact-checking bodies.",
  },
];

export const PROJECT_LIFECYCLE_STATUSES: ProjectLifecycleStatus[] = [
  "Proposed",
  "Announced",
  "Approved",
  "Contracted",
  "Commenced",
  "Under construction",
  "Completed",
  "Commissioned",
  "Operational",
  "Rehabilitated",
  "Expanded",
  "Suspended",
  "Abandoned",
  "Status unknown",
];

export const PROJECT_RECORD_TYPES: ProjectRecordType[] = [
  "Individual Project",
  "Programme",
  "Policy / Institutional Activity",
];

export const CONTENT_PUBLICATION_STATUSES: ContentPublicationStatus[] = [
  "Draft",
  "Under research",
  "Awaiting review",
  "Approved for publication",
  "Published",
  "Archived",
  "Excluded from public archive",
];

export const COMPLETENESS_STATUSES: CompletenessStatus[] = [
  "Complete",
  "Partially documented",
  "Incomplete",
  "Awaiting verification",
];

/**
 * Controlled 19-Sector Primary Taxonomy (Workstream B1 — zero empty sectors,
 * zero duplicate/overlapping categories, zero legal-record classifications).
 */
export const PROJECT_SECTORS: ProjectSector[] = [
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
];

export const TIMELINE_RECORD_TYPES: TimelineRecordType[] = [
  "Appointment",
  "Election",
  "Policy",
  "Project",
  "Speech",
  "Official document",
  "Historical context",
];

export const DOCUMENT_CATEGORIES: SourceCategory[] = [
  "Primary Sources",
  "Institutional Sources",
  "Independent Reporting",
  "Academic Sources",
  "Oral History",
  "Visual Archives",
];

export const EDITORIAL_WORKFLOW_STATES: EditorialWorkflowState[] = [
  "Draft",
  "Research Review",
  "Citation Review",
  "Editorial Approval",
  "Published",
  "Revision Requested",
  "Rejected",
  "Superseded",
  "Archived",
];

export const TRANSLATION_STATUS_LABELS: Record<
  TranslationStatus,
  { en: string; ha: string }
> = {
  original: {
    en: "Original Language Text",
    ha: "Rubutu a Harshen Asali",
  },
  official_translation: {
    en: "Official Translation",
    ha: "Fassarar Hukuma",
  },
  editorial_translation: {
    en: "Editorial Translation (Archive Desk)",
    ha: "Fassarar Edita (Ma'ajiya)",
  },
  community_translation: {
    en: "Community Translation (Under Review)",
    ha: "Fassarar Al'umma (A Karkashin Nazari)",
  },
  translation_pending: {
    en: "Translation Pending — Original Language Retained",
    ha: "Ba a Gama Fassarawa Ba — An Bar Harshen Asali",
  },
};
