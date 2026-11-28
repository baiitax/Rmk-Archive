import { ARCHIVE_ERAS } from "@/data/eras";
import { TIMELINE_EVENTS } from "@/data/timeline";
import { LEGACY_PROJECTS } from "@/data/legacy";
import { ARCHIVE_DOCUMENTS } from "@/data/documents";
import { ARCHIVE_SOURCES } from "@/data/sources";
import { CONTESTED_RECORDS } from "@/data/contested";
import { MEDIA_ASSETS_REGISTRY, RESEARCH_BACKLOG } from "@/data/backlog";
import {
  ARCHIVE_CORRECTIONS,
  type PublicCorrectionRecord,
} from "@/data/corrections";
import {
  CURATED_ARCHIVE_PHOTOS,
  type CuratedArchivePhoto,
} from "@/data/media";
import {
  ERA_SLUG_ALIASES,
  LOCATION_TAXONOMY,
  SECTOR_TAXONOMY,
  getLocationBySlug,
  getSectorBySlug,
  type LocationTaxonomyMeta,
  type SectorTaxonomyMeta,
} from "@/lib/archive/slugs";
import type {
  ArchiveDocument,
  ArchiveMetrics,
  ContestedRecord,
  EraChapter,
  GeographicScope,
  LegacyProject,
  MediaAsset,
  ProjectLifecycleStage,
  ProjectSector,
  ResearchBacklogItem,
  SourceCategory,
  SourceRecord,
  SourceTier,
  TimelineEvent,
  TimelineRecordType,
  VerificationStatus,
} from "@/types/archive";

export interface LegacyProjectQuery {
  q?: string;
  eraId?: string;
  sector?: ProjectSector | "ALL";
  lga?: string;
  lifecycleStage?: ProjectLifecycleStage | "ALL";
  verificationStatus?: VerificationStatus | "ALL";
  sort?: "chronological_asc" | "chronological_desc" | "title_asc" | "catalog_asc";
  page?: number;
  pageSize?: number;
}

export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface TimelineQuery {
  q?: string;
  eraId?: string;
  scope?: GeographicScope | "ALL";
  recordType?: TimelineRecordType | "ALL";
  verificationStatus?: VerificationStatus | "ALL";
  yearFrom?: number | null;
  yearTo?: number | null;
}

export interface DocumentQuery {
  q?: string;
  category?: SourceCategory | "ALL";
  sourceTier?: SourceTier | "ALL";
  language?: string;
  verificationStatus?: VerificationStatus | "ALL";
}

/**
 * Modular Archive Repository Abstraction (Section 6.2)
 *
 * Currently serves the verified local TypeScript development repository.
 * Designed so Supabase PostgreSQL queries can replace the backing provider
 * without restructuring UI components or route handlers.
 */
export const archiveRepository = {
  getProviderMode(): "local" | "supabase" {
    return process.env.ARCHIVE_DATA_PROVIDER === "supabase" ? "supabase" : "local";
  },

  getEras(): EraChapter[] {
    return ARCHIVE_ERAS.filter((era) => era.workflowState === "Published");
  },

  getFormalOfficeEras(): EraChapter[] {
    return this.getEras().filter((era) => era.isFormalPublicOffice);
  },

  getPostOfficeEra(): EraChapter | undefined {
    return this.getEras().find((era) => !era.isFormalPublicOffice);
  },

  getEraBySlug(slug: string): EraChapter | undefined {
    return this.getEras().find((era) => era.slug === slug);
  },

  getEraById(id: string): EraChapter | undefined {
    return this.getEras().find((era) => era.id === id);
  },

  getSources(): SourceRecord[] {
    return ARCHIVE_SOURCES;
  },

  getSourceById(id: string): SourceRecord | undefined {
    return ARCHIVE_SOURCES.find((src) => src.id === id);
  },

  getSourcesByIds(ids: string[]): SourceRecord[] {
    const unique = new Set(ids);
    return ARCHIVE_SOURCES.filter((src) => unique.has(src.id));
  },

  getTimelineEvents(query?: TimelineQuery): TimelineEvent[] {
    let events = TIMELINE_EVENTS.filter((ev) => ev.workflowState === "Published");

    if (query?.eraId && query.eraId !== "ALL") {
      events = events.filter((ev) => ev.eraId === query.eraId);
    }
    if (query?.scope && query.scope !== "ALL") {
      events = events.filter((ev) => ev.scope === query.scope);
    }
    if (query?.recordType && query.recordType !== "ALL") {
      events = events.filter((ev) => ev.recordType === query.recordType);
    }
    if (query?.verificationStatus && query.verificationStatus !== "ALL") {
      events = events.filter((ev) => ev.verificationStatus === query.verificationStatus);
    }
    if (typeof query?.yearFrom === "number" && !Number.isNaN(query.yearFrom)) {
      events = events.filter((ev) => ev.sortYear >= query.yearFrom!);
    }
    if (typeof query?.yearTo === "number" && !Number.isNaN(query.yearTo)) {
      events = events.filter((ev) => ev.sortYear <= query.yearTo!);
    }
    if (query?.q && query.q.trim()) {
      const needle = query.q.trim().toLowerCase();
      events = events.filter((ev) =>
        [
          ev.title,
          ev.titleHa ?? "",
          ev.catalogId,
          ev.description,
          ev.institutionalContext,
          ev.location,
          ev.eventDate.displayEn,
        ]
          .join(" ")
          .toLowerCase()
          .includes(needle)
      );
    }

    return [...events].sort((a, b) =>
      a.sortYear !== b.sortYear ? a.sortYear - b.sortYear : a.sortOrder - b.sortOrder
    );
  },

  getTimelineEventById(idOrCatalogId: string): TimelineEvent | undefined {
    return TIMELINE_EVENTS.find(
      (ev) => ev.id === idOrCatalogId || ev.catalogId === idOrCatalogId
    );
  },

  getProjects(): LegacyProject[] {
    return LEGACY_PROJECTS.filter((prj) => prj.workflowState === "Published");
  },

  getProjectById(idOrCatalogId: string): LegacyProject | undefined {
    return this.getProjects().find(
      (prj) => prj.id === idOrCatalogId || prj.catalogId === idOrCatalogId
    );
  },

  queryProjects(query: LegacyProjectQuery = {}): PaginatedResult<LegacyProject> {
    let items = this.getProjects();

    if (query.eraId && query.eraId !== "ALL") {
      items = items.filter((p) => p.eraId === query.eraId);
    }
    if (query.sector && query.sector !== "ALL") {
      items = items.filter((p) => p.sector === query.sector);
    }
    if (query.lga && query.lga !== "ALL") {
      items = items.filter((p) => p.lga === query.lga);
    }
    if (query.lifecycleStage && query.lifecycleStage !== "ALL") {
      items = items.filter((p) =>
        p.lifecycleEvents.some((lc) => lc.stage === query.lifecycleStage)
      );
    }
    if (query.verificationStatus && query.verificationStatus !== "ALL") {
      items = items.filter((p) => p.verificationStatus === query.verificationStatus);
    }
    if (query.q && query.q.trim()) {
      const needle = query.q.trim().toLowerCase();
      items = items.filter((p) =>
        [
          p.title,
          p.titleHa ?? "",
          p.catalogId,
          p.shortSummary,
          p.sector,
          p.lga,
          p.location,
          p.administration,
          p.attribution.responsibleInstitution,
          p.narrative.projectDescription,
        ]
          .join(" ")
          .toLowerCase()
          .includes(needle)
      );
    }

    const sortMode = query.sort ?? "chronological_asc";
    items = [...items].sort((a, b) => {
      if (sortMode === "title_asc") return a.title.localeCompare(b.title);
      if (sortMode === "catalog_asc") return a.catalogId.localeCompare(b.catalogId);
      const yearA = parseInt(a.catalogId.split("-")[2] ?? "9999", 10) || 9999;
      const yearB = parseInt(b.catalogId.split("-")[2] ?? "9999", 10) || 9999;
      return sortMode === "chronological_desc" ? yearB - yearA : yearA - yearB;
    });

    const pageSize = Math.max(1, Math.min(50, query.pageSize ?? 6));
    const total = items.length;
    const totalPages = Math.max(1, Math.ceil(total / pageSize));
    const page = Math.max(1, Math.min(totalPages, query.page ?? 1));
    const start = (page - 1) * pageSize;

    return {
      items: items.slice(start, start + pageSize),
      total,
      page,
      pageSize,
      totalPages,
    };
  },

  getDocuments(query?: DocumentQuery): ArchiveDocument[] {
    let docs = ARCHIVE_DOCUMENTS.filter((doc) => doc.workflowState === "Published");

    if (query?.category && query.category !== "ALL") {
      docs = docs.filter((d) => d.sourceCategory === query.category);
    }
    if (query?.sourceTier && query.sourceTier !== "ALL") {
      docs = docs.filter((d) => d.sourceTier === query.sourceTier);
    }
    if (query?.language && query.language !== "ALL") {
      docs = docs.filter((d) => d.language.includes(query.language!));
    }
    if (query?.verificationStatus && query.verificationStatus !== "ALL") {
      docs = docs.filter((d) => d.verificationStatus === query.verificationStatus);
    }
    if (query?.q && query.q.trim()) {
      const needle = query.q.trim().toLowerCase();
      docs = docs.filter((d) =>
        [
          d.title,
          d.titleHa ?? "",
          d.catalogId,
          d.author ?? "",
          d.issuingInstitution,
          d.documentType,
          d.description,
          d.transcriptEn,
        ]
          .join(" ")
          .toLowerCase()
          .includes(needle)
      );
    }

    return docs;
  },

  getDocumentById(idOrCatalogId: string): ArchiveDocument | undefined {
    return this.getDocuments().find(
      (doc) => doc.id === idOrCatalogId || doc.catalogId === idOrCatalogId
    );
  },

  getContestedRecords(): ContestedRecord[] {
    return CONTESTED_RECORDS.filter((c) => c.workflowState === "Published");
  },

  getContestedForEra(eraId: string): ContestedRecord[] {
    return this.getContestedRecords().filter((c) => c.eraIds.includes(eraId));
  },

  getResearchBacklog(): ResearchBacklogItem[] {
    return RESEARCH_BACKLOG;
  },

  getMediaRegistry(): MediaAsset[] {
    return MEDIA_ASSETS_REGISTRY;
  },

  getEraAssociations(eraId: string) {
    const events = this.getTimelineEvents({ eraId });
    const projects = this.getProjects().filter((p) => p.eraId === eraId);
    const documents = this.getDocuments().filter((d) =>
      d.relatedEraIds.includes(eraId)
    );
    const contested = this.getContestedForEra(eraId);
    const backlog = this.getResearchBacklog().filter((b) => b.eraId === eraId);

    const sourceIdSet = new Set<string>();
    const era = this.getEraById(eraId);
    era?.citations.forEach((c) => sourceIdSet.add(c.sourceId));
    events.forEach((e) => e.citations.forEach((c) => sourceIdSet.add(c.sourceId)));
    projects.forEach((p) => p.citations.forEach((c) => sourceIdSet.add(c.sourceId)));
    documents.forEach((d) => d.citations.forEach((c) => sourceIdSet.add(c.sourceId)));
    contested.forEach((ct) => ct.citations.forEach((c) => sourceIdSet.add(c.sourceId)));

    const sources = this.getSourcesByIds(Array.from(sourceIdSet));

    return {
      events,
      projects,
      documents,
      contested,
      backlog,
      sources,
      totalRecords: events.length + projects.length + documents.length + contested.length,
    };
  },

  getEraRecordCount(eraId: string): number {
    return this.getEraAssociations(eraId).totalRecords;
  },

  getEraSourceCount(eraId: string): number {
    return this.getEraAssociations(eraId).sources.length;
  },

  /**
   * Live-calculated editorial metrics strip (Module 01B).
   * Strictly derived from actual records — zero hardcoded numbers.
   */
  getArchiveMetrics(): ArchiveMetrics {
    const eras = this.getEras();
    const formalOfficesEras = eras.filter((e) => e.isFormalPublicOffice);
    const events = this.getTimelineEvents();
    const projects = this.getProjects();
    const documents = this.getDocuments();
    const sources = this.getSources();
    const contested = this.getContestedRecords();
    const backlog = this.getResearchBacklog();

    const allStatuses: VerificationStatus[] = [
      ...eras.map((e) => e.verificationStatus),
      ...events.map((e) => e.verificationStatus),
      ...projects.map((p) => p.verificationStatus),
      ...documents.map((d) => d.verificationStatus),
      ...contested.map((c) => c.archivalStatus),
    ];

    const verifiedCount = allStatuses.filter((s) => s === "Verified").length;
    const pendingPrimaryCount = allStatuses.filter(
      (s) =>
        s === "Pending Primary Source Verification" ||
        s === "Pending Research" ||
        s === "Under Review"
    ).length;

    const years = events.map((e) => e.sortYear);
    const earliestYear = years.length > 0 ? Math.min(...years) : 1975;
    const latestYear = years.length > 0 ? Math.max(...years) : 2026;

    return {
      publishedErasCount: eras.length,
      formalOfficesErasCount: formalOfficesEras.length,
      catalogedRecordsTotal:
        eras.length + events.length + projects.length + documents.length + contested.length,
      timelineEventsCount: events.length,
      publishedProjectsCount: projects.length,
      sourceRecordsCount: sources.length,
      documentsCount: documents.length,
      contestedRecordsCount: contested.length,
      backlogItemsCount: backlog.length,
      verifiedCount,
      pendingPrimaryCount,
      earliestYear,
      latestYear,
    };
  },

  /**
   * Resolves both canonical era slugs and proposed Master Prompt 03 alias slugs.
   */
  getEraBySlugOrAlias(slug: string): EraChapter | undefined {
    const canonical = ERA_SLUG_ALIASES[slug] ?? slug;
    return this.getEraBySlug(canonical);
  },

  /**
   * Chronological previous/next navigation for `/timeline/[id]`.
   */
  getAdjacentTimelineEvents(idOrCatalogId: string): {
    previous: TimelineEvent | null;
    next: TimelineEvent | null;
  } {
    const ordered = this.getTimelineEvents();
    const idx = ordered.findIndex(
      (ev) => ev.id === idOrCatalogId || ev.catalogId === idOrCatalogId
    );
    if (idx === -1) return { previous: null, next: null };
    return {
      previous: idx > 0 ? ordered[idx - 1] ?? null : null,
      next: idx < ordered.length - 1 ? ordered[idx + 1] ?? null : null,
    };
  },

  getContestedById(idOrCatalogId: string): ContestedRecord | undefined {
    return this.getContestedRecords().find(
      (c) => c.id === idOrCatalogId || c.catalogId === idOrCatalogId
    );
  },

  /**
   * Speeches, Official Addresses & Recorded Broadcast Interviews
   * Derived strictly from shared `ARCHIVE_DOCUMENTS` (zero duplication).
   */
  getSpeeches(): ArchiveDocument[] {
    return this.getDocuments().filter(
      (doc) =>
        doc.documentType === "Official speech" ||
        doc.documentType === "Interview" ||
        doc.sourceCategory === "Oral History"
    );
  },

  getSpeechById(idOrCatalogId: string): ArchiveDocument | undefined {
    return this.getSpeeches().find(
      (doc) => doc.id === idOrCatalogId || doc.catalogId === idOrCatalogId
    );
  },

  /**
   * Unified Visual Archive Media Registry joining provenance records with
   * visually verified rights-cleared local photography.
   */
  getEnrichedMedia(): Array<{
    asset: MediaAsset;
    photo: CuratedArchivePhoto | null;
  }> {
    const photosByCatalog = new Map<string, CuratedArchivePhoto>();
    for (const photo of Object.values(CURATED_ARCHIVE_PHOTOS)) {
      photosByCatalog.set(photo.catalogId, photo);
    }
    return this.getMediaRegistry().map((asset) => ({
      asset,
      photo: photosByCatalog.get(asset.catalogId) ?? null,
    }));
  },

  getMediaById(idOrCatalogId: string): {
    asset: MediaAsset;
    photo: CuratedArchivePhoto | null;
  } | null {
    const found = this.getEnrichedMedia().find(
      (m) => m.asset.id === idOrCatalogId || m.asset.catalogId === idOrCatalogId
    );
    return found ?? null;
  },

  /**
   * Sector Directory & Detail Aggregation (Pages 20–21)
   */
  getAllSectorSummaries(): Array<{
    meta: SectorTaxonomyMeta;
    projects: LegacyProject[];
    eraIds: string[];
    recordCount: number;
  }> {
    const allProjects = this.getProjects();
    return SECTOR_TAXONOMY.map((meta) => {
      const projects = allProjects.filter((p) => p.sector === meta.name);
      const eraIds = Array.from(new Set(projects.map((p) => p.eraId)));
      return {
        meta,
        projects,
        eraIds,
        recordCount: projects.length,
      };
    });
  },

  getSectorDetail(slug: string) {
    const meta = getSectorBySlug(slug);
    if (!meta) return null;

    const projects = this.getProjects().filter((p) => p.sector === meta.name);
    const projectIdSet = new Set(projects.map((p) => p.id));
    const eraIdSet = new Set(projects.map((p) => p.eraId));

    const events = this.getTimelineEvents().filter(
      (ev) =>
        ev.relatedProjectIds.some((pid) => projectIdSet.has(pid)) ||
        (meta.name === "Legislation and Governance" &&
          (ev.recordType === "Legislation" || ev.recordType === "Election")) ||
        (meta.name === "Defence and Security" &&
          ev.eraId === "era-05-minister-of-defence") ||
        (meta.name === "Water and Drainage" && ev.eraId === "era-01-wreca")
    );

    const documents = this.getDocuments().filter((doc) =>
      doc.relatedProjectIds.some((pid) => projectIdSet.has(pid))
    );

    const locations = Array.from(new Set(projects.map((p) => p.lga)));
    const eras = this.getEras().filter((e) => eraIdSet.has(e.id));

    const verificationCounts: Record<string, number> = {};
    for (const p of projects) {
      verificationCounts[p.verificationStatus] =
        (verificationCounts[p.verificationStatus] ?? 0) + 1;
    }

    return {
      meta,
      projects,
      events,
      documents,
      locations,
      eras,
      verificationCounts,
    };
  },

  /**
   * Geographic Directory & Individual Location Aggregation (Pages 22–23)
   * Strictly matches explicit `lga` or `location` strings — zero geographic inference.
   */
  getAllLocationSummaries(): Array<{
    meta: LocationTaxonomyMeta;
    projectCount: number;
    eventCount: number;
    totalCount: number;
  }> {
    const projects = this.getProjects();
    const events = this.getTimelineEvents();

    return LOCATION_TAXONOMY.map((meta) => {
      const matchedProjects = projects.filter((p) =>
        meta.slug === "kano-state"
          ? p.lga !== "Federal / National" && p.lga !== "International"
          : p.lga === meta.name
      );
      const matchedEvents = events.filter((ev) => {
        if (meta.slug === "kano-state") return ev.scope === "Kano State";
        if (meta.slug === "federal-national") return ev.scope === "Federal / National";
        if (meta.slug === "international") return ev.scope === "International";
        return ev.location.toLowerCase().includes(meta.name.toLowerCase());
      });
      return {
        meta,
        projectCount: matchedProjects.length,
        eventCount: matchedEvents.length,
        totalCount: matchedProjects.length + matchedEvents.length,
      };
    });
  },

  getLocationDetail(slug: string) {
    const meta = getLocationBySlug(slug);
    if (!meta) return null;

    const projects = this.getProjects().filter((p) =>
      meta.slug === "kano-state"
        ? p.lga !== "Federal / National" && p.lga !== "International"
        : p.lga === meta.name
    );

    const events = this.getTimelineEvents().filter((ev) => {
      if (meta.slug === "kano-state") return ev.scope === "Kano State";
      if (meta.slug === "federal-national") return ev.scope === "Federal / National";
      if (meta.slug === "international") return ev.scope === "International";
      return ev.location.toLowerCase().includes(meta.name.toLowerCase());
    });

    const media = this.getEnrichedMedia().filter((m) => {
      const loc = (m.asset.location ?? "").toLowerCase();
      return (
        loc.includes(meta.name.toLowerCase()) ||
        (meta.slug === "kano-state" && loc.includes("kano"))
      );
    });

    const institutions = Array.from(
      new Set([
        ...projects.map((p) => p.attribution.responsibleInstitution),
        ...events.map((e) => e.institutionalContext),
      ])
    );

    const sourceIds = new Set<string>();
    projects.forEach((p) => p.citations.forEach((c) => sourceIds.add(c.sourceId)));
    events.forEach((e) => e.citations.forEach((c) => sourceIds.add(c.sourceId)));
    const sources = this.getSourcesByIds(Array.from(sourceIds));

    const eraIds = new Set([
      ...projects.map((p) => p.eraId),
      ...events.map((e) => e.eraId),
    ]);
    const backlog = this.getResearchBacklog().filter(
      (b) => (b.eraId && eraIds.has(b.eraId)) || meta.slug === "kano-state"
    );

    return {
      meta,
      projects,
      events,
      media,
      institutions,
      sources,
      backlog,
    };
  },

  /**
   * Public Editorial Corrections & Clarifications (Pages 38–39)
   */
  getCorrections(): PublicCorrectionRecord[] {
    return ARCHIVE_CORRECTIONS;
  },

  getCorrectionById(id: string): PublicCorrectionRecord | undefined {
    return ARCHIVE_CORRECTIONS.find(
      (c) => c.id === id || c.catalogId === id
    );
  },

  /**
   * Comprehensive Live Archive Statistics (Page 05 — `/statistics`)
   */
  getExtendedStatistics() {
    const metrics = this.getArchiveMetrics();
    const eras = this.getEras();
    const events = this.getTimelineEvents();
    const projects = this.getProjects();
    const documents = this.getDocuments();
    const sources = this.getSources();
    const contested = this.getContestedRecords();
    const media = this.getMediaRegistry();
    const backlog = this.getResearchBacklog();

    const byVerificationStatus: Record<VerificationStatus, number> = {
      Verified: 0,
      "Partially Verified": 0,
      "Pending Primary Source Verification": 0,
      "Under Review": 0,
      Contested: 0,
      "Pending Research": 0,
      Rejected: 0,
      "Archived / Superseded": 0,
    };

    const tallyStatus = (s: VerificationStatus) => {
      byVerificationStatus[s] = (byVerificationStatus[s] ?? 0) + 1;
    };
    eras.forEach((r) => tallyStatus(r.verificationStatus));
    events.forEach((r) => tallyStatus(r.verificationStatus));
    projects.forEach((r) => tallyStatus(r.verificationStatus));
    documents.forEach((r) => tallyStatus(r.verificationStatus));
    contested.forEach((r) => tallyStatus(r.archivalStatus));

    const bySourceTier: Record<SourceTier, number> = {
      1: 0,
      2: 0,
      3: 0,
      4: 0,
      5: 0,
      6: 0,
    };
    sources.forEach((src) => {
      bySourceTier[src.sourceTier] = (bySourceTier[src.sourceTier] ?? 0) + 1;
    });

    const byDocumentCategory: Record<string, number> = {};
    documents.forEach((d) => {
      byDocumentCategory[d.sourceCategory] =
        (byDocumentCategory[d.sourceCategory] ?? 0) + 1;
    });

    const representedLgas = Array.from(
      new Set(
        projects
          .map((p) => p.lga)
          .filter(
            (l) =>
              l !== "Federal / National" &&
              l !== "International" &&
              l !== "Multiple Locations (Kano State)" &&
              l !== "Location Not Established"
          )
      )
    );

    const bySector = this.getAllSectorSummaries().map((s) => ({
      sector: s.meta.name,
      slug: s.meta.slug,
      count: s.recordCount,
    }));

    return {
      metrics,
      mediaCount: media.length,
      speechesCount: this.getSpeeches().length,
      correctionsCount: ARCHIVE_CORRECTIONS.length,
      byVerificationStatus,
      bySourceTier,
      byDocumentCategory,
      bySector,
      representedLgas,
      totalKanoLgas: 44,
      backlogCount: backlog.length,
    };
  },
};
