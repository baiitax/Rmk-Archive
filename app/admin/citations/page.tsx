import React from "react";
import type { Metadata } from "next";
import { archiveRepository } from "@/lib/database/repository";
import { AdminTableTemplate, type AdminTableRow } from "@/components/admin/AdminTableTemplate";

export const metadata: Metadata = {
  title: "Manage Citations & Independence Audit",
};

export default function AdminCitationsPage() {
  const sourcesById = new Map(
    archiveRepository.getSources().map((s) => [s.id, s])
  );

  const rows: AdminTableRow[] = [];

  for (const era of archiveRepository.getEras()) {
    era.citations.forEach((cit, idx) => {
      const src = sourcesById.get(cit.sourceId);
      rows.push({
        id: `cit-era-${era.id}-${idx}`,
        catalogId: era.catalogId,
        title: `${era.title} → ${src?.catalogId ?? cit.sourceId}`,
        subtitle: cit.claimScope,
        status: cit.isIndependent ? "Independent" : "Self / Official",
        meta: `Era Citation · Tier ${src?.sourceTier ?? "?"} · ${src?.institution ?? "Unknown"}`,
        actions: [
          { label: "Edit Era", href: `/admin/eras/${era.id}/edit` },
          { label: "Edit Source", href: `/admin/sources/${cit.sourceId}/edit`, primary: true },
        ],
      });
    });
  }

  for (const prj of archiveRepository.getProjects()) {
    prj.citations.forEach((cit, idx) => {
      const src = sourcesById.get(cit.sourceId);
      rows.push({
        id: `cit-prj-${prj.id}-${idx}`,
        catalogId: prj.catalogId,
        title: `${prj.title} → ${src?.catalogId ?? cit.sourceId}`,
        subtitle: cit.claimScope,
        status: cit.isIndependent ? "Independent" : "Self / Official",
        meta: `Project Citation · Tier ${src?.sourceTier ?? "?"} · ${src?.institution ?? "Unknown"}`,
        actions: [
          { label: "Edit Project", href: `/admin/legacy/${prj.id}/edit` },
          { label: "Edit Source", href: `/admin/sources/${cit.sourceId}/edit`, primary: true },
        ],
      });
    });
  }

  return (
    <AdminTableTemplate
      eyebrow="Admin Group D · Cross-Archive Citation Graph (Page 82)"
      title="Manage Citations"
      description="Audit explicit evidentiary links connecting historical eras and legacy projects to Master Source Registry records, flagging source independence and tier levels."
      createHref="/admin/sources/new"
      createLabel="Add Source for Citation"
      rows={rows}
    />
  );
}
