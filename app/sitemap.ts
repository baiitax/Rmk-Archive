import type { MetadataRoute } from "next";
import { archiveRepository } from "@/lib/database/repository";
import { LOCATION_TAXONOMY, SECTOR_TAXONOMY } from "@/lib/archive/slugs";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://rmkarchive.org";
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/about",
    "/statistics",
    "/timeline",
    "/eras",
    "/eras/post-office",
    "/legacy",
    "/sectors",
    "/locations",
    "/project-lifecycle",
    "/library",
    "/speeches",
    "/visual-archive",
    "/methodology",
    "/methodology/source-classification",
    "/methodology/verification",
    "/methodology/editorial-policy",
    "/methodology/copyright",
    "/research-gaps",
    "/corrections",
    "/contribute",
    "/research-team",
    "/contact",
    "/faq",
    "/privacy",
    "/terms",
    "/accessibility",
    "/copyright",
    "/search",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: route === "" ? 1.0 : 0.8,
  }));

  const eraRoutes: MetadataRoute.Sitemap = archiveRepository
    .getEras()
    .map((era) => ({
      url: `${baseUrl}/eras/${era.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    }));

  const timelineRoutes: MetadataRoute.Sitemap = archiveRepository
    .getTimelineEvents()
    .map((ev) => ({
      url: `${baseUrl}/timeline/${ev.id}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.75,
    }));

  const projectRoutes: MetadataRoute.Sitemap = archiveRepository
    .getAllRoutableProjects()
    .map((prj) => ({
      url: `${baseUrl}/legacy/${prj.id}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    }));

  const sectorRoutes: MetadataRoute.Sitemap = SECTOR_TAXONOMY.map((s) => ({
    url: `${baseUrl}/sectors/${s.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const locationRoutes: MetadataRoute.Sitemap = LOCATION_TAXONOMY.map((loc) => ({
    url: `${baseUrl}/locations/${loc.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.65,
  }));

  const documentRoutes: MetadataRoute.Sitemap = archiveRepository
    .getDocuments()
    .flatMap((doc) => [
      {
        url: `${baseUrl}/library/${doc.id}`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.75,
      },
      {
        url: `${baseUrl}/library/${doc.id}/read`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.7,
      },
    ]);

  const speechRoutes: MetadataRoute.Sitemap = archiveRepository
    .getSpeeches()
    .map((s) => ({
      url: `${baseUrl}/speeches/${s.id}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.75,
    }));

  const mediaRoutes: MetadataRoute.Sitemap = archiveRepository
    .getMediaRegistry()
    .map((m) => ({
      url: `${baseUrl}/visual-archive/${m.id}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    }));

  const correctionRoutes: MetadataRoute.Sitemap = archiveRepository
    .getCorrections()
    .map((c) => ({
      url: `${baseUrl}/corrections/${c.id}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.65,
    }));

  return [
    ...staticRoutes,
    ...eraRoutes,
    ...timelineRoutes,
    ...projectRoutes,
    ...sectorRoutes,
    ...locationRoutes,
    ...documentRoutes,
    ...speechRoutes,
    ...mediaRoutes,
    ...correctionRoutes,
  ];
}
