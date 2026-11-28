import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { archiveRepository } from "@/lib/database/repository";
import { ProjectDetailView } from "@/components/legacy/ProjectDetailView";

export const dynamicParams = false;

export function generateStaticParams() {
  return archiveRepository.getAllRoutableProjects().map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const project = archiveRepository.getProjectById(id);
  if (!project) return { title: "Project Record Not Found" };
  return {
    title: `${project.title} (${project.catalogId})`,
    description: `${project.recordType} · ${project.sector} · ${project.administration}. ${project.shortSummary}`,
    alternates: {
      canonical: `/legacy/${project.id}`,
    },
    openGraph: {
      title: `${project.title} — Kwankwaso Historical Digital Archive`,
      description: project.shortSummary,
      type: "article",
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = archiveRepository.getProjectById(id);
  if (!project) {
    notFound();
  }

  const era = archiveRepository.getEraById(project.eraId) ?? null;

  const relatedEvents = project.relatedEventIds
    .map((eid) => archiveRepository.getTimelineEventById(eid))
    .filter((ev): ev is NonNullable<typeof ev> => Boolean(ev));

  const relatedDocuments = project.relatedDocumentIds
    .map((did) => archiveRepository.getDocumentById(did))
    .filter((doc): doc is NonNullable<typeof doc> => Boolean(doc));

  const relatedContested = archiveRepository
    .getContestedRecords()
    .filter((c) => project.relatedContestedIds.includes(c.id));

  const constituentProjects = (project.constituentProjectIds ?? [])
    .map((cid) => archiveRepository.getProjectById(cid))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const explicitRelatedIds = new Set(project.relatedProjectIds ?? []);
  const explicitRelated = Array.from(explicitRelatedIds)
    .map((rid) => archiveRepository.getProjectById(rid))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .filter((p) => p.id !== project.id);

  // Add up to 4 same-sector peer projects for scholarly cross-discovery
  const sameSectorPeers = archiveRepository
    .getProjects()
    .filter(
      (p) =>
        p.sector === project.sector &&
        p.id !== project.id &&
        !explicitRelatedIds.has(p.id) &&
        !(project.constituentProjectIds ?? []).includes(p.id)
    )
    .slice(0, 4);

  const relatedProjects = [...explicitRelated, ...sameSectorPeers].slice(0, 6);

  const sourceIdSet = new Set<string>();
  project.citations.forEach((c) => sourceIdSet.add(c.sourceId));
  project.financialRecords.forEach((f) => sourceIdSet.add(f.sourceId));
  project.lifecycleEvents.forEach((lc) =>
    lc.evidenceSourceIds.forEach((sid) => sourceIdSet.add(sid))
  );
  const sources = archiveRepository.getSourcesByIds(Array.from(sourceIdSet));

  return (
    <ProjectDetailView
      project={project}
      era={era}
      constituentProjects={constituentProjects}
      relatedProjects={relatedProjects}
      relatedEvents={relatedEvents}
      relatedDocuments={relatedDocuments}
      relatedContested={relatedContested}
      sources={sources}
    />
  );
}
