import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BookOpen } from "lucide-react";
import { archiveRepository } from "@/lib/database/repository";
import { DocumentReaderPanel } from "@/components/documents/DocumentReaderPanel";

export const dynamicParams = false;

export function generateStaticParams() {
  return archiveRepository.getDocuments().map((doc) => ({ id: doc.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const doc = archiveRepository.getDocumentById(id);
  if (!doc) return { title: "Document Reader Not Found" };
  return {
    title: `Reader: ${doc.title} (${doc.catalogId})`,
    description: `Dedicated archival transcript and citation reader for ${doc.title}.`,
  };
}

export default async function DedicatedDocumentReaderPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const doc = archiveRepository.getDocumentById(id);
  if (!doc) notFound();

  const sources = archiveRepository.getSourcesByIds(
    doc.citations.map((c) => c.sourceId)
  );
  const relatedEras = doc.relatedEraIds
    .map((eid) => archiveRepository.getEraById(eid))
    .filter((e): e is NonNullable<typeof e> => Boolean(e));
  const relatedProjects = doc.relatedProjectIds
    .map((pid) => archiveRepository.getProjectById(pid))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="bg-gallery-white/40 min-h-[80vh]">
      <div className="border-b border-stone-warm/70 bg-parchment/60">
        <div className="max-w-archive mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
          <div className="flex items-center gap-3">
            <Link
              href={`/library/${doc.id}`}
              className="inline-flex items-center gap-1.5 text-crimson-deep hover:underline font-medium"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Return to Document Metadata ({doc.catalogId})</span>
            </Link>
          </div>
          <span className="inline-flex items-center gap-1.5 text-slate-archival">
            <BookOpen className="w-3.5 h-3.5 text-crimson-deep" aria-hidden="true" />
            <span>Dedicated Archival Reading Mode · Bilingual EN / HA</span>
          </span>
        </div>
      </div>

      <DocumentReaderPanel
        doc={doc}
        sources={sources}
        relatedEras={relatedEras}
        relatedProjects={relatedProjects}
      />
    </div>
  );
}
