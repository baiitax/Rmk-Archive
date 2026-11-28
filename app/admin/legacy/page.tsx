import React from "react";
import type { Metadata } from "next";
import { archiveRepository } from "@/lib/database/repository";
import { AdminTableTemplate, type AdminTableRow } from "@/components/admin/AdminTableTemplate";

export const metadata: Metadata = {
  title: "Manage Legacy Projects",
};

export default function AdminLegacyPage() {
  const projects = archiveRepository.getProjects();

  const rows: AdminTableRow[] = projects.map((prj) => ({
    id: prj.id,
    catalogId: prj.catalogId,
    title: prj.title,
    subtitle: `${prj.sector} · ${prj.lga} · ${prj.administration}`,
    status: prj.verificationStatus,
    meta: `${prj.lifecycleEvents.length} lifecycle stages · ${prj.financialRecords.length} financial lines · ${prj.citations.length} citations`,
    actions: [
      { label: "Edit", href: `/admin/legacy/${prj.id}/edit`, primary: true },
      { label: "Lifecycle", href: `/admin/legacy/${prj.id}/lifecycle` },
      { label: "Public", href: `/legacy/${prj.id}` },
    ],
  }));

  return (
    <AdminTableTemplate
      eyebrow="Admin Group C · Legacy & Impact Database (Page 69)"
      title="Manage Legacy Projects"
      description="Maintain public projects, Kano 44-LGA geographic attribution, seven-stage lifecycle histories, separated financial lines, and independent evaluations."
      createHref="/admin/legacy/new"
      createLabel="Create Legacy Project"
      rows={rows}
    />
  );
}
