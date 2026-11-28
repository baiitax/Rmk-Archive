import React from "react";
import type { Metadata } from "next";
import { AlertCircle } from "lucide-react";
import { EditorialPageShell } from "@/components/templates/EditorialPageShell";
import { archiveRepository } from "@/lib/database/repository";
import {
  InteractiveLGAMap,
  type LgaExplorerEntry,
} from "@/components/cinematic/InteractiveLGAMap";

export const metadata: Metadata = {
  title: "Geographic Explorer — Kano State 44 LGAs & National Scopes",
  description:
    "Interactive exploration of Kano State's 44 official Local Government Areas plus statewide, federal, and international jurisdictions represented in the archive.",
};

export default function LocationsDirectoryPage() {
  const summaries = archiveRepository.getAllLocationSummaries();

  const locationEntries: LgaExplorerEntry[] = summaries.map((loc) => {
    const detail = archiveRepository.getLocationDetail(loc.meta.slug);
    const locProjects = detail?.projects ?? [];
    const uniqueSectors = Array.from(
      new Set(locProjects.map((p) => p.sector))
    ).sort();
    return {
      slug: loc.meta.slug,
      name: loc.meta.name,
      category: loc.meta.category,
      parentJurisdiction: loc.meta.parentJurisdiction,
      projectCount: loc.projectCount,
      eventCount: loc.eventCount,
      sectors: uniqueSectors,
      projects: locProjects.map((p) => ({
        id: p.id,
        catalogId: p.catalogId,
        title: p.title,
        sector: p.sector,
        administration: p.administration,
      })),
    };
  });

  return (
    <EditorialPageShell
      eyebrow="Geographic Discovery · Official Kano 44-LGA Explorer"
      title="Explore Kano & National Jurisdictions"
      subtitle="Select any of Kano State's 44 official Local Government Areas or federal/statewide jurisdictions to examine documented projects, sector presence, and historical events."
      breadcrumbs={[
        { label: "Legacy Database", href: "/legacy" },
        { label: "Geographic Explorer" },
      ]}
      heroImageSrc="/images/archive/kano-emir-gate-2005.jpg"
      heroImagePosition="50% 45%"
      subNav={[
        { label: "Legacy Database", href: "/legacy" },
        { label: "19 Sectors", href: "/sectors" },
        { label: "Kano 44 LGAs", href: "/locations", active: true },
        { label: "Archive Statistics", href: "/statistics" },
      ]}
    >
      <aside className="bg-brand-light/70 border border-brand-primary/20 rounded-sm p-4 flex items-start gap-3 text-xs sm:text-sm text-ink">
        <AlertCircle
          className="w-4 h-4 text-ochre shrink-0 mt-0.5"
          aria-hidden="true"
        />
        <p className="leading-relaxed">
          <strong>Strict Geographic Attribution Rule:</strong> The archive never
          infers an LGA link where primary documentation does not specify an
          exact locality. Multi-LGA initiatives are recorded transparently under{" "}
          <em>Multiple Locations (Kano State)</em> until exact site lists are
          verified.
        </p>
      </aside>

      <div className="-mx-4 sm:-mx-6 lg:-mx-8">
        <InteractiveLGAMap locations={locationEntries} compact />
      </div>
    </EditorialPageShell>
  );
}
