import React from "react";
import type { Metadata } from "next";
import { archiveRepository } from "@/lib/database/repository";
import { AdminTableTemplate, type AdminTableRow } from "@/components/admin/AdminTableTemplate";

export const metadata: Metadata = {
  title: "Manage Master Sources",
};

export default function AdminSourcesPage() {
  const sources = archiveRepository.getSources();

  const rows: AdminTableRow[] = sources.map((src) => ({
    id: src.id,
    catalogId: src.catalogId,
    title: src.title,
    subtitle: `${src.institution} · ${src.sourceCategory}`,
    status: `Tier ${src.sourceTier}`,
    meta: `${src.publicationDate?.displayEn ?? "Date n.d."} · ${src.isCompleteCitation ? "Complete Metadata" : "Incomplete Metadata"}`,
    actions: [
      { label: "Edit Source", href: `/admin/sources/${src.id}/edit`, primary: true },
      { label: "Public Registry", href: "/library?tab=sources" },
    ],
  }));

  return (
    <AdminTableTemplate
      eyebrow="Admin Group D · Master Source Registry (Page 79)"
      title="Manage Sources"
      description="Maintain authoritative primary, institutional, press, academic, oral history, and secondary sources referenced across the archive."
      createHref="/admin/sources/new"
      createLabel="Create Source Record"
      rows={rows}
    />
  );
}
