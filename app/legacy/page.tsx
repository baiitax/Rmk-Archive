import React, { Suspense } from "react";
import type { Metadata } from "next";
import { archiveRepository } from "@/lib/database/repository";
import { MASTER_PROJECT_REGISTER } from "@/data/legacy/master-register";
import { EditorialPageShell } from "@/components/templates/EditorialPageShell";
import { ProjectsRegisterExperience } from "@/components/legacy/ProjectsRegisterExperience";
import { ProjectArchiveSkeleton } from "@/components/loading/ArchiveSkeletons";

export const metadata: Metadata = {
  title: "Legacy & Public Impact Database — Canonical Project Register",
  description:
    "Explore all 234 canonical projects, programmes, and public activities across 19 active controlled sectors, all 44 Kano LGAs, Administration A (1999–2003), Administration B (2011–2015), and Federal Ministry of Defence (2003–2007).",
  alternates: { canonical: "/legacy" },
};

export default function LegacyPage() {
  const featuredDossiers = archiveRepository.getFeaturedDossiers();
  const eras = archiveRepository.getEras();
  const metrics = archiveRepository.getArchiveMetrics();

  return (
    <EditorialPageShell
      eyebrow="Historical Project, Programme & Public Activity Register"
      title="Legacy & Public Impact Database"
      subtitle={`Search, filter, and audit all ${metrics.publishedProjectsCount} canonical public records (${metrics.individualProjectsCount} individual projects, ${metrics.programmesCount} programmes, ${metrics.policyActivitiesCount} policy & institutional activities) across ${metrics.activeSectorsCount} active controlled sectors, all 44 Kano State LGAs, and ${metrics.deepDiveDossiersCount} flagship dossiers.`}
      breadcrumbs={[{ label: "Legacy Database" }]}
      heroImageSrc="/images/archive/yumsuk-kano-2024.jpg"
      heroImagePosition="50% 45%"
      subNav={[
        {
          label: `Canonical Register (${metrics.publishedProjectsCount})`,
          href: "/legacy",
          active: true,
        },
        { label: "44-LGA Matrix", href: "/legacy?tab=lgas" },
        { label: `${metrics.activeSectorsCount} Sectors`, href: "/sectors" },
        { label: "Kano 44 LGAs", href: "/locations" },
        { label: "7-Stage Lifecycle", href: "/project-lifecycle" },
      ]}
    >
      <Suspense fallback={<ProjectArchiveSkeleton />}>
        <ProjectsRegisterExperience
          projects={featuredDossiers}
          eras={eras}
          dataset={MASTER_PROJECT_REGISTER}
        />
      </Suspense>
    </EditorialPageShell>
  );
}
