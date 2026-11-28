import React, { Suspense } from "react";
import type { Metadata } from "next";
import { archiveRepository } from "@/lib/database/repository";
import { EditorialPageShell } from "@/components/templates/EditorialPageShell";
import { LibraryClient } from "@/components/library/LibraryClient";
import { DocumentLibrarySkeleton } from "@/components/loading/ArchiveSkeletons";

export const metadata: Metadata = {
  title: "Digital Reading Room & Master Source Library",
  description:
    "Curated reading room of institutional documents, official speeches, independent reports, academic studies, and APA/Chicago/MLA master source citations.",
};

export default function LibraryPage() {
  const documents = archiveRepository.getDocuments();
  const sources = archiveRepository.getSources();

  return (
    <EditorialPageShell
      eyebrow="Digital Reading Room · Primary & Institutional Holdings (Page 25)"
      title="Documents, Speeches & Source Library"
      subtitle="Browse official publications, speeches, broadcast interviews, and the six-tier Master Source Registry complete with copyright notices and bilingual English/Hausa provenance."
      breadcrumbs={[{ label: "Digital Library" }]}
      heroImageSrc="/images/archive/rmk-broadcast-interview.jpg"
      heroImagePosition="50% 24%"
      subNav={[
        { label: "Document Reading Room", href: "/library", active: true },
        { label: "Speeches & Addresses", href: "/speeches" },
        { label: "Visual Archive", href: "/visual-archive" },
        { label: "Copyright Policy", href: "/copyright" },
      ]}
    >
      <Suspense fallback={<DocumentLibrarySkeleton />}>
        <LibraryClient documents={documents} sources={sources} />
      </Suspense>
    </EditorialPageShell>
  );
}
