import React, { Suspense } from "react";
import type { Metadata } from "next";
import { archiveRepository } from "@/lib/database/repository";
import { MASTER_PROJECT_REGISTER } from "@/data/legacy/master-register";
import { EditorialPageShell } from "@/components/templates/EditorialPageShell";
import { ProjectsRegisterExperience } from "@/components/legacy/ProjectsRegisterExperience";
import { ProjectArchiveSkeleton } from "@/components/loading/ArchiveSkeletons";

export const metadata: Metadata = {
  title: "Legacy & Public Impact Database — 247-Record Master Project Register",
  description:
    "Explore the Kwankwaso Historical Project, Programme & Public Activity Register (247 rows across 46 categories and all 44 Kano LGAs, 1999–2003 & 2011–2015) alongside 12 deep-dive archival project dossiers.",
};

export default function LegacyPage() {
  const projects = archiveRepository.getProjects();
  const eras = archiveRepository.getEras();

  return (
    <EditorialPageShell
      eyebrow="Historical Project, Programme & Public Activity Register · Page 18"
      title="Legacy & Public Impact Database"
      subtitle="Search, filter, and audit all 247 master register entries across Administration A (1999–2003) and Administration B (2011–2015), all 44 Kano State LGAs, 16 flagship programmes, 14 non-additive financial items, quality control audits, and 12 curated deep-dive dossiers."
      breadcrumbs={[{ label: "Legacy Database" }]}
      heroImageSrc="/images/archive/yumsuk-kano-2024.jpg"
      heroImagePosition="50% 45%"
      subNav={[
        { label: "Projects Register (247)", href: "/legacy", active: true },
        { label: "44-LGA Matrix", href: "/legacy?tab=lgas" },
        { label: "17 Sectors", href: "/sectors" },
        { label: "Kano 44 LGAs", href: "/locations" },
        { label: "7-Stage Lifecycle", href: "/project-lifecycle" },
      ]}
    >
      <Suspense fallback={<ProjectArchiveSkeleton />}>
        <ProjectsRegisterExperience
          projects={projects}
          eras={eras}
          dataset={MASTER_PROJECT_REGISTER}
        />
      </Suspense>
    </EditorialPageShell>
  );
}
