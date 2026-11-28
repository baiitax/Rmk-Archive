import React from "react";
import type { Metadata } from "next";
import { archiveRepository } from "@/lib/database/repository";
import { AdminTableTemplate, type AdminTableRow } from "@/components/admin/AdminTableTemplate";

export const metadata: Metadata = {
  title: "Manage Historical Eras",
};

export default function AdminErasPage() {
  const eras = archiveRepository.getEras();

  const rows: AdminTableRow[] = eras.map((era) => ({
    id: era.id,
    catalogId: era.catalogId,
    title: `Era ${era.eraNumber}: ${era.title}`,
    subtitle: era.institution,
    status: era.verificationStatus,
    meta: `${era.startDate.displayEn} – ${era.endDate.displayEn} · ${era.isFormalPublicOffice ? "Formal Office" : "Post-Office"}`,
    actions: [
      { label: "Edit Era", href: `/admin/eras/${era.id}/edit`, primary: true },
      { label: "Public View", href: `/eras/${era.slug}` },
    ],
  }));

  return (
    <AdminTableTemplate
      eyebrow="Admin Group C · Era Chapters (Page 63)"
      title="Manage Historical Eras"
      description="Maintain chronological era chapters, institutional context, date-validation assessments, and formal-office vs. post-office boundaries."
      createHref="/admin/eras/new"
      createLabel="Create Era Chapter"
      rows={rows}
    />
  );
}
