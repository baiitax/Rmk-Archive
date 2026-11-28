import React, { Suspense } from "react";
import type { Metadata } from "next";
import { archiveRepository } from "@/lib/database/repository";
import { getCuratedPhotoForEra } from "@/data/media";
import { EditorialPageShell } from "@/components/templates/EditorialPageShell";
import { InteractiveTimeline } from "@/components/cinematic/InteractiveTimeline";
import { TimelineExplorer } from "@/components/timeline/TimelineExplorer";
import { TimelineSkeleton } from "@/components/loading/ArchiveSkeletons";

export const metadata: Metadata = {
  title: "Interactive Historical Timeline",
  description:
    "Chronological archive of Senator Rabiu Musa Kwankwaso's public-service career and historical context across Kano State, Federal, and International scopes (1975–Present).",
};

export default function TimelinePage() {
  const events = archiveRepository.getTimelineEvents();
  const eras = archiveRepository.getEras();
  const projects = archiveRepository.getProjects();
  const documents = archiveRepository.getDocuments();
  const sources = archiveRepository.getSources();

  const eraStageItems = eras.map((era) => ({
    era,
    photo: getCuratedPhotoForEra(era.slug),
    recordCount: archiveRepository.getEraRecordCount(era.id),
    sourceCount: archiveRepository.getEraSourceCount(era.id),
  }));

  return (
    <EditorialPageShell
      eyebrow="Chronological Explorer · 1975 – Present (Page 06)"
      title="Master Historical Timeline"
      subtitle="Explore documented milestones across civil engineering, legislative chambers, two separate Kano governorships, federal defence, Senate service, and post-office public engagements."
      breadcrumbs={[{ label: "Historical Timeline" }]}
      heroImageSrc="/images/archive/kano-inauguration-2011.jpg"
      heroImagePosition="50% 38%"
      subNav={[
        { label: "Event Timeline", href: "/timeline", active: true },
        { label: "9 Historical Eras", href: "/eras" },
        { label: "Post-2019 Record", href: "/eras/post-office" },
      ]}
    >
      <div className="-mx-4 sm:-mx-6 lg:-mx-8">
        <InteractiveTimeline items={eraStageItems} compact />
      </div>

      <Suspense fallback={<TimelineSkeleton />}>
        <TimelineExplorer
          events={events}
          eras={eras}
          projects={projects}
          documents={documents}
          sources={sources}
        />
      </Suspense>
    </EditorialPageShell>
  );
}
