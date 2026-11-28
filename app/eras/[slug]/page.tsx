import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { archiveRepository } from "@/lib/database/repository";
import { EraChapterView } from "@/components/archive/EraChapterView";

export const dynamicParams = false;

export function generateStaticParams() {
  return archiveRepository.getEras().map((era) => ({ slug: era.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const era = archiveRepository.getEraBySlug(slug);
  if (!era) {
    return { title: "Era Not Found" };
  }
  return {
    title: `Era ${era.eraNumber}: ${era.title}`,
    description: era.shortDescription,
  };
}

export default async function EraChapterPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const era = archiveRepository.getEraBySlug(slug);
  if (!era) {
    notFound();
  }

  const allEras = archiveRepository.getEras();
  const idx = allEras.findIndex((e) => e.id === era.id);
  const prevEra = idx > 0 ? allEras[idx - 1] ?? null : null;
  const nextEra = idx >= 0 && idx < allEras.length - 1 ? allEras[idx + 1] ?? null : null;

  const assoc = archiveRepository.getEraAssociations(era.id);

  return (
    <EraChapterView
      era={era}
      events={assoc.events}
      projects={assoc.projects}
      documents={assoc.documents}
      contested={assoc.contested}
      backlog={assoc.backlog}
      sources={assoc.sources}
      prevEra={prevEra}
      nextEra={nextEra}
    />
  );
}
