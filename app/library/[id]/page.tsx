import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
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
  if (!doc) return { title: "Document Not Found" };
  return {
    title: `${doc.title} (${doc.catalogId})`,
    description: doc.description,
  };
}

export default async function DocumentDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const doc = archiveRepository.getDocumentById(id);
  if (!doc) {
    notFound();
  }

  const sources = archiveRepository.getSourcesByIds(
    doc.citations.map((c) => c.sourceId)
  );
  const relatedEras = doc.relatedEraIds
    .map((eid) => archiveRepository.getEraById(eid))
    .filter((e): e is NonNullable<typeof e> => Boolean(e));
  const relatedEvents = doc.relatedEventIds
    .map((evid) => archiveRepository.getTimelineEventById(evid))
    .filter((ev): ev is NonNullable<typeof ev> => Boolean(ev));
  const relatedProjects = doc.relatedProjectIds
    .map((pid) => archiveRepository.getProjectById(pid))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="max-w-archive mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <nav aria-label="Breadcrumb" className="text-xs font-mono text-slate-archival">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" className="hover:text-burgundy">
              Archive
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/library" className="hover:text-burgundy">
              Document Library
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-ink font-medium">{doc.catalogId}</li>
        </ol>
      </nav>

      <DocumentReaderPanel
        doc={doc}
        sources={sources}
        relatedEras={relatedEras}
        relatedEvents={relatedEvents}
        relatedProjects={relatedProjects}
      />

      <div className="pt-6 border-t border-hairline">
        <Link
          href="/library"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-burgundy hover:underline"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Return to Document Library</span>
        </Link>
      </div>
    </div>
  );
}
