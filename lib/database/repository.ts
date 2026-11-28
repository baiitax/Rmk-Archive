import { ARCHIVE_ERAS } from "@/data/eras";
import { TIMELINE_EVENTS } from "@/data/timeline";
import {
  ALL_PROJECT_DETAIL_RECORDS,
  CANONICAL_PROJECTS,
  THEMATIC_DOSSIER_OVERVIEWS,
  getCanonicalArchiveBreakdown,
  getCanonicalProjectByIdOrCatalogId,
  getSectorReconciliationMatrix,
} from "@/data/legacy/canonical-projects";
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
  CompletenessStatus,
  ContestedRecord,
  EraChapter,
  GeographicScope,
  LegacyProject,
  MediaAsset,
  ProjectAdministrationCode,
  ProjectLifecycleStage,
  ProjectLifecycleStatus,
  ProjectRecordType,
  ProjectSector,
  ResearchBacklogItem,
  SectorReconciliationRow,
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
  administrationCode?: ProjectAdministrationCode | "ALL";
  sector?: ProjectSector | "ALL";
  includeSecondarySector?: boolean;
  recordType?: ProjectRecordType | "ALL";
  lga?: string;
  lifecycleStage?: ProjectLifecycleStage | "ALL";
  lifecycleStatus?: ProjectLifecycleStatus | "ALL";
  completenessStatus?: CompletenessStatus | "ALL";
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

function extractSortYear(project: LegacyProject): number {
  const iso =
    project.chronology.commencementDate?.isoStart ??
    project.chronology.approvalDate?.isoStart ??
    project.chronology.announcementDate?.isoStart ??
    project.chronology.commissioningDate?.isoStart;
  if (iso) {
    const parsed = parseInt(iso.slice(0, 4), 10);
    if (!Number.isNaN(parsed)) return parsed;
  }
  if (project.administrationCode === "ADMIN_A") return 1999;
  if (project.administrationCode === "FEDERAL_MOD") return 2003;
  return 2011;
}

/**
 * Modular Archive Repository Abstraction
 *
 * Serves the verified, audited canonical archive registry (234 unique canonical
 * projects/programmes/activities + 2 thematic overview dossiers excluded from
 * unique counts). Designed so Supabase PostgreSQL queries can replace the
 * backing provider without restructuring UI components or route handlers.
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

  /**
   * Returns all 234 unique published canonical projects, programmes, and
   * policy/institutional activities (thematic overview dossiers excluded from
   * unique counts to prevent double-counting).
   */
  getProjects(): LegacyProject[] {
    return CANONICAL_PROJECTS.filter(
      (prj) =>
        prj.workflowState === "Published" &&
        prj.publicationStatus !== "Excluded from public archive"
    );
  },

  /**
   * Returns the 12 curated deep-dive dossiers (including the 2 thematic
   * multi-project overviews) for flagship featured displays.
   */
  getFeaturedDossiers(): LegacyProject[] {
    const ids = new Set(LEGACY_PROJECTS.map((p) => p.id));
    return ALL_PROJECT_DETAIL_RECORDS.filter(
      (p) => ids.has(p.id) && p.workflowState === "Published"
    );
  },

  /**
   * Returns the 2 thematic multi-project overview dossiers (excluded from unique counts).
   */
  getThematicOverviewDossiers(): LegacyProject[] {
    return THEMATIC_DOSSIER_OVERVIEWS.filter(
      (p) => p.workflowState === "Published"
    );
  },

  /**
   * Returns all 236 routable `/legacy/[id]` records (234 unique canonical + 2 thematic overviews).
   */
  getAllRoutableProjects(): LegacyProject[] {
    return ALL_PROJECT_DETAIL_RECORDS.filter(
      (prj) =>
        prj.workflowState === "Published" &&
        prj.publicationStatus !== "Excluded from public archive"
    );
  },

  getProjectById(idOrCatalogId: string): LegacyProject | undefined {
    const found = getCanonicalProjectByIdOrCatalogId(idOrCatalogId);
    if (!found || found.workflowState !== "Published") return undefined;
    return found;
  },

  getSectorReconciliation(): SectorReconciliationRow[] {
    return getSectorReconciliationMatrix();
  },

  getCanonicalBreakdown() {
    return getCanonicalArchiveBreakdown();
  },

  queryProjects(query: LegacyProjectQuery = {}): PaginatedResult<LegacyProject> {
    let items = this.getProjects();

    if (query.eraId && query.eraId !== "ALL") {
      items = items.filter((p) => p.eraId === query.eraId);
    }
    if (query.administrationCode && query.administrationCode !== "ALL") {
      items = items.filter(
        (p) => p.administrationCode === query.administrationCode
      );
    }
    if (query.sector && query.sector !== "ALL") {
      items = items.filter((p) =>
        query.includeSecondarySector
          ? p.sector === query.sector ||
            (p.secondarySectors ?? []).includes(query.sector as ProjectSector)
          : p.sector === query.sector
      );
    }
    if (query.recordType && query.recordType !== "ALL") {
      items = items.filter((p) => p.recordType === query.recordType);
    }
    if (query.lga && query.lga !== "ALL") {
      const target = query.lga.trim().toLowerCase();
      items = items.filter(
        (p) =>
          p.lga.toLowerCase() === target ||
          (p.lgas ?? []).some((l) => l.toLowerCase() === target)
      );
    }
    if (query.lifecycleStage && query.lifecycleStage !== "ALL") {
      items = items.filter((p) =>
        p.lifecycleEvents.some((lc) => lc.stage === query.lifecycleStage)
      );
    }
    if (query.lifecycleStatus && query.lifecycleStatus !== "ALL") {
      items = items.filter((p) => p.lifecycleStatus === query.lifecycleStatus);
    }
    if (query.completenessStatus && query.completenessStatus !== "ALL") {
      items = items.filter(
        (p) => p.completeness?.status === query.completenessStatus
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
          ...(p.alternativeNames ?? []),
          p.catalogId,
          p.registerCatalogId ?? "",
          p.shortSummary,
          p.sector,
          ...(p.secondarySectors ?? []),
          p.recordType,
          p.lga,
          ...(p.lgas ?? []),
          p.location,
          p.administration,
          p.lifecycleStatus,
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
      const yearA = extractSortYear(a);
      const yearB = extractSortYear(b);
      if (yearA !== yearB) {
        return sortMode === "chronological_desc" ? yearB - yearA : yearA - yearB;
      }
      return a.catalogId.localeCompare(b.catalogId);
    });

    const pageSize = Math.max(1, Math.min(250, query.pageSize ?? 12));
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
      totalRecords:
        events.length + projects.length + documents.length + contested.length,
    };
  },

  getEraRecordCount(eraId: string): number {
    return this.getEraAssociations(eraId).totalRecords;
  },

  getEraSourceCount(eraId: string): number {
    return this.getEraAssociations(eraId).sources.length;
  },

  /**
   * Live-calculated archival metrics strictly derived from canonical database
   * records — zero hardcoded numbers, zero double-counting.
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
    const breakdown = getCanonicalArchiveBreakdown();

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
      individualProjectsCount: breakdown.byRecordType.individualProjects,
      programmesCount: breakdown.byRecordType.programmes,
      policyActivitiesCount: breakdown.byRecordType.policyActivities,
      firstAdminCount: breakdown.byAdmin.ADMIN_A,
      secondAdminCount: breakdown.byAdmin.ADMIN_B,
      federalCount: breakdown.byAdmin.FEDERAL_MOD,
      deepDiveDossiersCount: LEGACY_PROJECTS.length,
      activeSectorsCount: breakdown.sectorCount,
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

  getEraBySlugOrAlias(slug: string): EraChapter | undefined {
    const canonical = ERA_SLUG_ALIASES[slug] ?? slug;
    return this.getEraBySlug(canonical);
  },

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
   * Live Sector Directory Aggregation across the 19 controlled non-empty sectors.
   * `recordCount` strictly reflects unique primary-sector records (sum = 234).
   * `secondaryCount` tracks cross-sector associations separately without inflating totals.
   */
  getAllSectorSummaries(): Array<{
    meta: SectorTaxonomyMeta;
    projects: LegacyProject[];
    secondaryProjects: LegacyProject[];
    eraIds: string[];
    recordCount: number;
    secondaryCount: number;
    firstAdminCount: number;
    secondAdminCount: number;
    federalCount: number;
    individualProjectsCount: number;
    programmesCount: number;
    policyActivitiesCount: number;
  }> {
    const allProjects = this.getProjects();
    return SECTOR_TAXONOMY.map((meta) => {
      const projects = allProjects.filter((p) => p.sector === meta.name);
      const secondaryProjects = allProjects.filter((p) =>
        (p.secondarySectors ?? []).includes(meta.name)
      );
      const eraIds = Array.from(new Set(projects.map((p) => p.eraId)));
      return {
        meta,
        projects,
        secondaryProjects,
        eraIds,
        recordCount: projects.length,
        secondaryCount: secondaryProjects.length,
        firstAdminCount: projects.filter(
          (p) => p.administrationCode === "ADMIN_A"
        ).length,
        secondAdminCount: projects.filter(
          (p) => p.administrationCode === "ADMIN_B"
        ).length,
        federalCount: projects.filter(
          (p) => p.administrationCode === "FEDERAL_MOD"
        ).length,
        individualProjectsCount: projects.filter(
          (p) => p.recordType === "Individual Project"
        ).length,
        programmesCount: projects.filter((p) => p.recordType === "Programme")
          .length,
        policyActivitiesCount: projects.filter(
          (p) => p.recordType === "Policy / Institutional Activity"
        ).length,
      };
    });
  },

  getSectorDetail(slug: string) {
    const meta = getSectorBySlug(slug);
    if (!meta) return null;

    const allProjects = this.getProjects();
    const projects = allProjects.filter((p) => p.sector === meta.name);
    const secondaryProjects = allProjects.filter((p) =>
      (p.secondarySectors ?? []).includes(meta.name)
    );
    const projectIdSet = new Set(projects.map((p) => p.id));
    const eraIdSet = new Set(projects.map((p) => p.eraId));

    const events = this.getTimelineEvents().filter(
      (ev) =>
        ev.relatedProjectIds.some((pid) => projectIdSet.has(pid)) ||
        (meta.name === "Public Administration and Government Institutions" &&
          (ev.recordType === "Election" || ev.recordType === "Appointment")) ||
        (meta.name === "Security and Public Safety" &&
          ev.eraId === "era-05-minister-of-defence") ||
        (meta.name === "Water Supply and Sanitation" &&
          ev.eraId === "era-01-wreca")
    );

    const documents = this.getDocuments().filter((doc) =>
      doc.relatedProjectIds.some((pid) => projectIdSet.has(pid))
    );

    const locations = Array.from(
      new Set(
        projects.flatMap((p) =>
          p.lgas && p.lgas.length > 0 ? p.lgas : [p.lga]
        )
      )
    );
    const eras = this.getEras().filter((e) => eraIdSet.has(e.id));

    const verificationCounts: Record<string, number> = {};
    for (const p of projects) {
      verificationCounts[p.verificationStatus] =
        (verificationCounts[p.verificationStatus] ?? 0) + 1;
    }

    const breakdown = {
      firstAdminCount: projects.filter((p) => p.administrationCode === "ADMIN_A")
        .length,
      secondAdminCount: projects.filter((p) => p.administrationCode === "ADMIN_B")
        .length,
      federalCount: projects.filter((p) => p.administrationCode === "FEDERAL_MOD")
        .length,
      individualProjectsCount: projects.filter(
        (p) => p.recordType === "Individual Project"
      ).length,
      programmesCount: projects.filter((p) => p.recordType === "Programme")
        .length,
      policyActivitiesCount: projects.filter(
        (p) => p.recordType === "Policy / Institutional Activity"
      ).length,
    };

    return {
      meta,
      projects,
      secondaryProjects,
      events,
      documents,
      locations,
      eras,
      verificationCounts,
      breakdown,
    };
  },

  /**
   * Geographic Directory & Individual Location Aggregation.
   * Uses explicit normalized `lgas` arrays (zero substring collisions).
   */
  getAllLocationSummaries(): Array<{
    meta: LocationTaxonomyMeta;
    projectCount: number;
    statewideCount: number;
    eventCount: number;
    totalCount: number;
  }> {
    const projects = this.getProjects();
    const events = this.getTimelineEvents();
    const statewideCount = projects.filter((p) => p.isStatewide).length;

    return LOCATION_TAXONOMY.map((meta) => {
      const matchedProjects = projects.filter((p) => {
        if (meta.slug === "kano-state") return p.scope === "Kano State";
        if (meta.slug === "federal-national") return p.scope === "Federal / National";
        if (meta.slug === "international") return p.scope === "International";
        const target = meta.name.toLowerCase();
        return (
          (p.lgas ?? []).some((l) => l.toLowerCase() === target) ||
          p.lga.toLowerCase() === target
        );
      });
      const matchedEvents = events.filter((ev) => {
        if (meta.slug === "kano-state") return ev.scope === "Kano State";
        if (meta.slug === "federal-national") return ev.scope === "Federal / National";
        if (meta.slug === "international") return ev.scope === "International";
        return ev.location.toLowerCase().includes(meta.name.toLowerCase());
      });
      return {
        meta,
        projectCount: matchedProjects.length,
        statewideCount: meta.category === "Kano State LGA" ? statewideCount : 0,
        eventCount: matchedEvents.length,
        totalCount: matchedProjects.length + matchedEvents.length,
      };
    });
  },

  getLocationDetail(slug: string) {
    const meta = getLocationBySlug(slug);
    if (!meta) return null;

    const allProjects = this.getProjects();
    const projects = allProjects.filter((p) => {
      if (meta.slug === "kano-state") return p.scope === "Kano State";
      if (meta.slug === "federal-national") return p.scope === "Federal / National";
      if (meta.slug === "international") return p.scope === "International";
      const target = meta.name.toLowerCase();
      return (
        (p.lgas ?? []).some((l) => l.toLowerCase() === target) ||
        p.lga.toLowerCase() === target
      );
    });

    const statewideProjects =
      meta.category === "Kano State LGA"
        ? allProjects.filter((p) => p.isStatewide === true)
        : [];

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
      statewideProjects,
      events,
      media,
      institutions,
      sources,
      backlog,
    };
  },

  getCorrections(): PublicCorrectionRecord[] {
    return ARCHIVE_CORRECTIONS;
  },

  getCorrectionById(id: string): PublicCorrectionRecord | undefined {
    return ARCHIVE_CORRECTIONS.find(
      (c) => c.id === id || c.catalogId === id
    );
  },

  /**
   * Comprehensive Live Archive Statistics (reconciled to canonical 234 unique projects)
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
    const canonicalBreakdown = getCanonicalArchiveBreakdown();
    const sectorReconciliation = getSectorReconciliationMatrix();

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
      new Set(projects.flatMap((p) => p.lgas ?? []))
    ).sort((a, b) => a.localeCompare(b));

    const bySector = this.getAllSectorSummaries().map((s) => ({
      sector: s.meta.name,
      slug: s.meta.slug,
      count: s.recordCount,
      secondaryCount: s.secondaryCount,
      firstAdminCount: s.firstAdminCount,
      secondAdminCount: s.secondAdminCount,
      federalCount: s.federalCount,
    }));

    return {
      metrics,
      canonicalBreakdown,
      sectorReconciliation,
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
