import React from "react";
import type { Metadata } from "next";
import { EditorialPageShell } from "@/components/templates/EditorialPageShell";
import { archiveRepository } from "@/lib/database/repository";
import { SpeechesClient } from "@/components/library/SpeechesClient";

export const metadata: Metadata = {
  title: "Speeches, Public Addresses & Broadcast Interviews",
  description:
    "Searchable index of official speeches, policy lectures, and attributed broadcast interviews preserved with original language and translation status metadata.",
};

export default function SpeechesIndexPage() {
  const speeches = archiveRepository.getSpeeches();
  const eras = archiveRepository.getEras();

  return (
    <EditorialPageShell
      eyebrow="Digital Library · Oral History & Public Statements (Page 28)"
      title="Speeches & Public Statements"
      subtitle="Curated archival records of formal policy lectures, broadcast interviews, and documented public remarks. All records preserve original language provenance and distinguish official transcripts from editorial summaries."
      breadcrumbs={[
        { label: "Document Library", href: "/library" },
        { label: "Speeches & Statements" },
      ]}
      heroImageSrc="/images/archive/rmk-podium-address.jpg"
      heroImagePosition="50% 28%"
      ambient
      subNav={[
        { label: "Document Catalog", href: "/library" },
        { label: "Speeches & Statements", href: "/speeches", active: true },
        { label: "Visual Archive", href: "/visual-archive" },
        { label: "Source Registry", href: "/library?tab=sources" },
      ]}
    >
      <SpeechesClient speeches={speeches} eras={eras} />
    </EditorialPageShell>
  );
}
