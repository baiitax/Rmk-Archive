import React from "react";
import type { Metadata } from "next";
import { EditorialPageShell } from "@/components/templates/EditorialPageShell";
import { archiveRepository } from "@/lib/database/repository";
import { SectorExplorer } from "@/components/cinematic/SectorExplorer";

export const metadata: Metadata = {
  title: "Sector Directory — 17 Controlled Policy Sectors",
  description:
    "Explore all 17 controlled archival sectors documenting infrastructure, education, healthcare, agriculture, water, urban development, housing, defence, and governance.",
};

export default function SectorsDirectoryPage() {
  const sectorItems = archiveRepository.getAllSectorSummaries().map((s) => ({
    slug: s.meta.slug,
    name: s.meta.name,
    description: s.meta.description,
    projectCount: s.recordCount,
    verifiedCount: s.projects.filter((p) => p.verificationStatus === "Verified")
      .length,
  }));

  return (
    <EditorialPageShell
      eyebrow="Legacy Discovery · Controlled Sector Taxonomy (17 Sectors)"
      title="Explore the Legacy by Sector"
      subtitle="Every project is indexed under one of 17 controlled sectors. Counts strictly reflect cataloged records currently published in this archive; sectors with zero records transparently signal active research priorities."
      breadcrumbs={[
        { label: "Legacy Database", href: "/legacy" },
        { label: "Sector Directory" },
      ]}
      heroImageSrc="/images/archive/kofar-nasarawa-2016.jpg"
      heroImagePosition="50% 44%"
      subNav={[
        { label: "Legacy Database", href: "/legacy" },
        { label: "17 Sectors", href: "/sectors", active: true },
        { label: "Kano 44 LGAs", href: "/locations" },
        { label: "7-Stage Lifecycle", href: "/project-lifecycle" },
      ]}
    >
      <div className="-mx-4 sm:-mx-6 lg:-mx-8">
        <SectorExplorer sectors={sectorItems} showAll />
      </div>
    </EditorialPageShell>
  );
}
