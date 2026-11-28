import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { archiveRepository } from "@/lib/database/repository";
import {
  ERA_SLUG_ALIASES,
  LOCATION_TAXONOMY,
  SECTOR_TAXONOMY,
  getLocationBySlug,
  getSectorBySlug,
} from "@/lib/archive/slugs";
import { INITIAL_SUBMISSIONS } from "@/data/admin/submissions";

describe("Complete Website Page Architecture & Repository Integrity (Master Prompt 03)", () => {
  it("provides unique URL-safe slugs for all 19 active controlled sectors and 49 locations (44 Kano LGAs + 5 scopes)", () => {
    expect(SECTOR_TAXONOMY).toHaveLength(19);
    const sectorSlugs = new Set(SECTOR_TAXONOMY.map((s) => s.slug));
    expect(sectorSlugs.size).toBe(19);
    for (const s of SECTOR_TAXONOMY) {
      expect(getSectorBySlug(s.slug)?.name).toBe(s.name);
    }

    expect(LOCATION_TAXONOMY).toHaveLength(49);
    const locationSlugs = new Set(LOCATION_TAXONOMY.map((l) => l.slug));
    expect(locationSlugs.size).toBe(49);
    for (const loc of LOCATION_TAXONOMY) {
      expect(getLocationBySlug(loc.slug)?.name).toBe(loc.name);
    }
    expect(LOCATION_TAXONOMY.filter((l) => l.category === "Kano State LGA")).toHaveLength(44);
  });

  it("exposes valid era slug alias mappings pointing exclusively to canonical era slugs", () => {
    const canonicalSlugs = new Set(archiveRepository.getEras().map((e) => e.slug));
    const aliasValues = Object.values(ERA_SLUG_ALIASES);
    expect(aliasValues.length).toBeGreaterThanOrEqual(6);
    for (const targetSlug of aliasValues) {
      expect(canonicalSlugs.has(targetSlug)).toBe(true);
    }
  });

  it("connects speeches, visual archive, post-office era, timeline details, and corrections to the shared repository", () => {
    const speeches = archiveRepository.getSpeeches();
    expect(speeches.length).toBeGreaterThanOrEqual(3);
    for (const sp of speeches) {
      expect(archiveRepository.getDocumentById(sp.id)?.catalogId).toBe(sp.catalogId);
    }

    const postOffice = archiveRepository.getPostOfficeEra();
    expect(postOffice).toBeDefined();
    expect(postOffice?.isFormalPublicOffice).toBe(false);

    const events = archiveRepository.getTimelineEvents();
    expect(events.length).toBeGreaterThanOrEqual(17);
    const firstEvent = events[0];
    expect(firstEvent).toBeDefined();
    expect(archiveRepository.getTimelineEventById(firstEvent!.id)?.catalogId).toBe(
      firstEvent!.catalogId
    );

    const media = archiveRepository.getMediaRegistry();
    expect(media).toHaveLength(18);
    for (const m of media) {
      const resolved = archiveRepository.getMediaById(m.id);
      expect(resolved?.asset.catalogId).toBe(m.catalogId);
      expect(resolved?.photo?.catalogId).toBe(m.catalogId);
    }

    const corrections = archiveRepository.getCorrections();
    expect(corrections.length).toBeGreaterThanOrEqual(4);
    for (const cor of corrections) {
      expect(archiveRepository.getCorrectionById(cor.id)?.catalogId).toBe(
        cor.catalogId
      );
    }
  });

  it("keeps public submissions isolated in editorial intake and never auto-published", () => {
    expect(INITIAL_SUBMISSIONS.length).toBeGreaterThanOrEqual(3);
    for (const sub of INITIAL_SUBMISSIONS) {
      expect(sub.status).not.toBe("Published");
    }
  });

  it("verifies all required Public (01–52) and Admin (53–93) Next.js route files exist in app/", () => {
    const appDir = path.join(process.cwd(), "app");
    const requiredRouteFiles = [
      // Public Core & Discovery
      "page.tsx",
      "about/page.tsx",
      "search/page.tsx",
      "statistics/page.tsx",
      "timeline/page.tsx",
      "timeline/[id]/page.tsx",
      "eras/page.tsx",
      "eras/[slug]/page.tsx",
      "eras/post-office/page.tsx",
      "legacy/page.tsx",
      "legacy/[id]/page.tsx",
      "sectors/page.tsx",
      "sectors/[slug]/page.tsx",
      "locations/page.tsx",
      "locations/[slug]/page.tsx",
      "project-lifecycle/page.tsx",
      "library/page.tsx",
      "library/[id]/page.tsx",
      "library/[id]/read/page.tsx",
      "speeches/page.tsx",
      "speeches/[id]/page.tsx",
      "visual-archive/page.tsx",
      "visual-archive/[id]/page.tsx",
      // Methodology, Research & Participation
      "methodology/page.tsx",
      "methodology/source-classification/page.tsx",
      "methodology/verification/page.tsx",
      "methodology/editorial-policy/page.tsx",
      "methodology/copyright/page.tsx",
      "research-gaps/page.tsx",
      "corrections/page.tsx",
      "corrections/[id]/page.tsx",
      "contribute/page.tsx",
      "contribute/success/page.tsx",
      "research-team/page.tsx",
      "contact/page.tsx",
      "faq/page.tsx",
      // Legal & System
      "privacy/page.tsx",
      "terms/page.tsx",
      "accessibility/page.tsx",
      "copyright/page.tsx",
      "not-found.tsx",
      "error.tsx",
      "loading.tsx",
      // Admin Auth & Profile (53–57)
      "admin/layout.tsx",
      "admin/login/page.tsx",
      "admin/forgot-password/page.tsx",
      "admin/reset-password/page.tsx",
      "admin/unauthorized/page.tsx",
      "admin/profile/page.tsx",
      // Admin Dashboard & Queues (58–62)
      "admin/page.tsx",
      "admin/workflow/page.tsx",
      "admin/research-queue/page.tsx",
      "admin/review-queue/page.tsx",
      "admin/audit-log/page.tsx",
      // Admin Content CRUD (63–74)
      "admin/eras/page.tsx",
      "admin/eras/new/page.tsx",
      "admin/eras/[id]/edit/page.tsx",
      "admin/timeline/page.tsx",
      "admin/timeline/new/page.tsx",
      "admin/timeline/[id]/edit/page.tsx",
      "admin/legacy/page.tsx",
      "admin/legacy/new/page.tsx",
      "admin/legacy/[id]/edit/page.tsx",
      "admin/legacy/[id]/lifecycle/page.tsx",
      "admin/contested-records/page.tsx",
      "admin/contested-records/[id]/page.tsx",
      // Admin Library, Sources, Citations, Media (75–84)
      "admin/library/page.tsx",
      "admin/library/new/page.tsx",
      "admin/library/[id]/edit/page.tsx",
      "admin/library/[id]/review/page.tsx",
      "admin/sources/page.tsx",
      "admin/sources/new/page.tsx",
      "admin/sources/[id]/edit/page.tsx",
      "admin/citations/page.tsx",
      "admin/media/page.tsx",
      "admin/media/[id]/page.tsx",
      // Admin Submissions & System (85–93)
      "admin/submissions/page.tsx",
      "admin/submissions/[id]/page.tsx",
      "admin/users/page.tsx",
      "admin/users/[id]/page.tsx",
      "admin/roles/page.tsx",
      "admin/settings/page.tsx",
      "admin/taxonomy/page.tsx",
      "admin/translations/page.tsx",
      "admin/system/page.tsx",
    ];

    for (const rel of requiredRouteFiles) {
      const fullPath = path.join(appDir, rel);
      expect(fs.existsSync(fullPath), `Missing route file: app/${rel}`).toBe(
        true
      );
    }
  });
});
