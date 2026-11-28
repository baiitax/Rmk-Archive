import { archiveRepository } from "@/lib/database/repository";
import type { VerificationStatus } from "@/types/archive";

export type SearchResultCategory =
  | "Era"
  | "Timeline Event"
  | "Legacy Project"
  | "Document"
  | "Source"
  | "Contested Record"
  | "Research Backlog";

export interface UnifiedSearchResult {
  id: string;
  catalogId: string;
  category: SearchResultCategory;
  title: string;
  subtitle: string;
  excerpt: string;
  href: string;
  dateLabel: string;
  verificationStatus: VerificationStatus;
  score: number;
}

export interface UnifiedSearchResponse {
  query: string;
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
  categoryCounts: Record<SearchResultCategory, number>;
  items: UnifiedSearchResult[];
}

export const SEARCH_SUGGESTIONS = [
  "Wudil",
  "WRECA",
  "Flyover",
  "Foreign Scholarship",
  "Kwankwasiyya City",
  "Watari Water",
  "KAROTA",
  "Tiga Hydro",
  "Defence",
  "Chatham House",
  "Kiru",
  "RMK-A-CAT-05-01",
];

function scoreMatch(haystack: string, title: string, catalogId: string, tokens: string[]): number {
  if (tokens.length === 0) return 1;
  const hayLower = haystack.toLowerCase();
  const titleLower = title.toLowerCase();
  const idLower = catalogId.toLowerCase();

  let score = 0;
  for (const token of tokens) {
    if (!hayLower.includes(token)) return 0; // Require all search terms to match
    if (idLower === token) score += 100;
    else if (idLower.includes(token)) score += 45;
    if (titleLower.includes(token)) score += 30;
    else score += 10;
  }
  return score;
}

function buildExcerpt(text: string, tokens: string[], maxLen = 210): string {
  if (text.length <= maxLen) return text;
  if (tokens.length > 0) {
    const idx = text.toLowerCase().indexOf(tokens[0]!);
    if (idx > 40) {
      const start = Math.max(0, idx - 50);
      return `…${text.slice(start, start + maxLen).trim()}…`;
    }
  }
  return `${text.slice(0, maxLen).trim()}…`;
}

/**
 * Unified Search & Discovery Engine (Section 10)
 *
 * Searches across all archival domains by name, institution, LGA, year,
 * catalog ID, keyword, or source title with pagination and category facets.
 * Designed to swap cleanly onto PostgreSQL `tsvector` full-text search in Phase 8.
 */
export function searchArchive(params: {
  q?: string;
  category?: SearchResultCategory | "ALL";
  verificationStatus?: VerificationStatus | "ALL";
  page?: number;
  pageSize?: number;
}): UnifiedSearchResponse {
  const rawQuery = (params.q ?? "").trim();
  const tokens = rawQuery
    .toLowerCase()
    .split(/\s+/)
    .filter((t) => t.length > 0);

  const candidates: UnifiedSearchResult[] = [];

  for (const era of archiveRepository.getEras()) {
    const hay = [
      era.catalogId,
      era.title,
      era.titleHa,
      era.officialPosition,
      era.institution,
      era.shortDescription,
      era.historicalBackground,
      era.startDate.displayEn,
      era.endDate.displayEn,
    ].join(" ");
    const score = scoreMatch(hay, era.title, era.catalogId, tokens);
    if (score > 0) {
      candidates.push({
        id: era.id,
        catalogId: era.catalogId,
        category: "Era",
        title: era.title,
        subtitle: `${era.officialPosition} · ${era.institution}`,
        excerpt: buildExcerpt(era.shortDescription, tokens),
        href: `/eras/${era.slug}`,
        dateLabel: `${era.startDate.displayEn} – ${era.endDate.displayEn}`,
        verificationStatus: era.verificationStatus,
        score,
      });
    }
  }

  for (const ev of archiveRepository.getTimelineEvents()) {
    const hay = [
      ev.catalogId,
      ev.title,
      ev.titleHa ?? "",
      ev.description,
      ev.institutionalContext,
      ev.location,
      ev.recordType,
      ev.scope,
      ev.eventDate.displayEn,
      String(ev.sortYear),
    ].join(" ");
    const score = scoreMatch(hay, ev.title, ev.catalogId, tokens);
    if (score > 0) {
      candidates.push({
        id: ev.id,
        catalogId: ev.catalogId,
        category: "Timeline Event",
        title: ev.title,
        subtitle: `${ev.recordType} · ${ev.institutionalContext}`,
        excerpt: buildExcerpt(ev.description, tokens),
        href: `/timeline?event=${encodeURIComponent(ev.catalogId)}`,
        dateLabel: ev.eventDate.displayEn,
        verificationStatus: ev.verificationStatus,
        score,
      });
    }
  }

  for (const prj of archiveRepository.getProjects()) {
    const hay = [
      prj.catalogId,
      prj.registerCatalogId ?? "",
      prj.title,
      prj.titleHa ?? "",
      ...(prj.alternativeNames ?? []),
      prj.shortSummary,
      prj.sector,
      ...(prj.secondarySectors ?? []),
      prj.recordType,
      prj.lifecycleStatus,
      prj.lga,
      ...(prj.lgas ?? []),
      prj.location,
      prj.administration,
      prj.attribution.responsibleInstitution,
      prj.narrative.projectDescription,
      prj.narrative.documentedOutcomes,
    ].join(" ");
    const score = scoreMatch(hay, prj.title, prj.catalogId, tokens);
    if (score > 0) {
      candidates.push({
        id: prj.id,
        catalogId: prj.catalogId,
        category: "Legacy Project",
        title: prj.title,
        subtitle: `${prj.recordType} · ${prj.sector} · ${prj.lga} · ${prj.administration}`,
        excerpt: buildExcerpt(prj.shortSummary, tokens),
        href: `/legacy/${prj.id}`,
        dateLabel: prj.administration,
        verificationStatus: prj.verificationStatus,
        score,
      });
    }
  }

  for (const doc of archiveRepository.getDocuments()) {
    const hay = [
      doc.catalogId,
      doc.title,
      doc.titleHa ?? "",
      doc.author ?? "",
      doc.issuingInstitution,
      doc.documentType,
      doc.sourceCategory,
      doc.description,
      doc.transcriptEn,
    ].join(" ");
    const score = scoreMatch(hay, doc.title, doc.catalogId, tokens);
    if (score > 0) {
      candidates.push({
        id: doc.id,
        catalogId: doc.catalogId,
        category: "Document",
        title: doc.title,
        subtitle: `${doc.documentType} · Tier ${doc.sourceTier} · ${doc.issuingInstitution}`,
        excerpt: buildExcerpt(doc.description, tokens),
        href: `/library/${doc.id}`,
        dateLabel: doc.publicationDate?.displayEn ?? doc.eventDate?.displayEn ?? "Date unestablished",
        verificationStatus: doc.verificationStatus,
        score,
      });
    }
  }

  for (const src of archiveRepository.getSources()) {
    const hay = [
      src.catalogId,
      src.title,
      src.author ?? "",
      src.institution,
      src.sourceCategory,
      src.verificationNotes,
      src.documentReference ?? "",
    ].join(" ");
    const score = scoreMatch(hay, src.title, src.catalogId, tokens);
    if (score > 0) {
      candidates.push({
        id: src.id,
        catalogId: src.catalogId,
        category: "Source",
        title: src.title,
        subtitle: `Tier ${src.sourceTier} · ${src.institution}`,
        excerpt: buildExcerpt(src.verificationNotes, tokens),
        href: `/library?q=${encodeURIComponent(src.institution)}`,
        dateLabel: src.publicationDate?.displayEn ?? "Date unestablished",
        verificationStatus: src.isCompleteCitation
          ? "Verified"
          : "Pending Primary Source Verification",
        score,
      });
    }
  }

  for (const cnt of archiveRepository.getContestedRecords()) {
    const hay = [
      cnt.catalogId,
      cnt.title,
      cnt.disputedDetail,
      cnt.eventSummary,
      cnt.officialRecord,
      cnt.independentEvidence,
      cnt.alternativeAccounts,
    ].join(" ");
    const score = scoreMatch(hay, cnt.title, cnt.catalogId, tokens);
    if (score > 0) {
      const primaryEra = cnt.eraIds[0]
        ? archiveRepository.getEraById(cnt.eraIds[0])
        : undefined;
      candidates.push({
        id: cnt.id,
        catalogId: cnt.catalogId,
        category: "Contested Record",
        title: cnt.title,
        subtitle: `Contested Historical Issue · ${cnt.disputedDetail.slice(0, 80)}`,
        excerpt: buildExcerpt(cnt.eventSummary, tokens),
        href: primaryEra ? `/eras/${primaryEra.slug}#contested` : "/methodology",
        dateLabel: `Reviewed ${cnt.lastReviewedDate}`,
        verificationStatus: cnt.archivalStatus,
        score,
      });
    }
  }

  for (const bkl of archiveRepository.getResearchBacklog()) {
    const hay = [
      bkl.catalogId,
      bkl.topic,
      bkl.notes,
      ...bkl.neededPrimarySources,
    ].join(" ");
    const score = scoreMatch(hay, bkl.topic, bkl.catalogId, tokens);
    if (score > 0) {
      candidates.push({
        id: bkl.id,
        catalogId: bkl.catalogId,
        category: "Research Backlog",
        title: bkl.topic,
        subtitle: `${bkl.priority} Priority Research Gap`,
        excerpt: buildExcerpt(bkl.notes, tokens),
        href: "/methodology#research-backlog",
        dateLabel: "Primary Acquisition Pending",
        verificationStatus: bkl.currentStatus,
        score,
      });
    }
  }

  const categoryCounts: Record<SearchResultCategory, number> = {
    Era: 0,
    "Timeline Event": 0,
    "Legacy Project": 0,
    Document: 0,
    Source: 0,
    "Contested Record": 0,
    "Research Backlog": 0,
  };

  let filtered = candidates;
  if (params.verificationStatus && params.verificationStatus !== "ALL") {
    filtered = filtered.filter(
      (item) => item.verificationStatus === params.verificationStatus
    );
  }

  for (const item of filtered) {
    categoryCounts[item.category] += 1;
  }

  if (params.category && params.category !== "ALL") {
    filtered = filtered.filter((item) => item.category === params.category);
  }

  filtered.sort((a, b) =>
    b.score !== a.score ? b.score - a.score : a.catalogId.localeCompare(b.catalogId)
  );

  const pageSize = Math.max(1, Math.min(50, params.pageSize ?? 12));
  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const page = Math.max(1, Math.min(totalPages, params.page ?? 1));
  const start = (page - 1) * pageSize;

  return {
    query: rawQuery,
    total,
    page,
    pageSize,
    totalPages,
    categoryCounts,
    items: filtered.slice(start, start + pageSize),
  };
}
