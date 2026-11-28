import React from "react";
import type { Metadata } from "next";
import { archiveRepository } from "@/lib/database/repository";
import { AdminTableTemplate, type AdminTableRow } from "@/components/admin/AdminTableTemplate";

export const metadata: Metadata = {
  title: "Manage Documents",
};

export default function AdminLibraryPage() {
  const docs = archiveRepository.getDocuments();

  const rows: AdminTableRow[] = docs.map((doc) => ({
    id: doc.id,
    catalogId: doc.catalogId,
    title: doc.title,
    subtitle: `${doc.issuingInstitution} · ${doc.documentType} · Tier ${doc.sourceTier}`,
    status: doc.verificationStatus,
    meta: `${doc.language} · ${doc.transcriptHa ? "EN+HA" : "EN Only"} · ${doc.copyrightStatus}`,
    actions: [
      { label: "Edit", href: `/admin/library/${doc.id}/edit`, primary: true },
      { label: "Review", href: `/admin/library/${doc.id}/review` },
      { label: "Reader", href: `/library/${doc.id}/read` },
    ],
  }));

  return (
    <AdminTableTemplate
      eyebrow="Admin Group D · Digital Document Catalog (Page 75)"
      title="Manage Documents"
      description="Register official reports, speeches, interviews, and bibliographic references with strict copyright clearance and bilingual translation metadata."
      createHref="/admin/library/new"
      createLabel="Register / Upload Document"
      rows={rows}
    />
  );
}
