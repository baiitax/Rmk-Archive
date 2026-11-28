import React from "react";
import type { Metadata } from "next";
import { archiveRepository } from "@/lib/database/repository";
import { AdminTableTemplate, type AdminTableRow } from "@/components/admin/AdminTableTemplate";

export const metadata: Metadata = {
  title: "Manage Contested Records",
};

export default function AdminContestedRecordsPage() {
  const contested = archiveRepository.getContestedRecords();

  const rows: AdminTableRow[] = contested.map((c) => ({
    id: c.id,
    catalogId: c.catalogId,
    title: c.title,
    subtitle: c.eventSummary,
    status: c.archivalStatus,
    meta: `Reviewed ${c.lastReviewedDate} · ${c.citations.length} citations`,
    actions: [
      { label: "Edit Dossier", href: `/admin/contested-records/${c.id}`, primary: true },
      { label: "Search Public", href: `/search?q=${encodeURIComponent(c.catalogId)}` },
    ],
  }));

  return (
    <AdminTableTemplate
      eyebrow="Admin Group C · Neutrality & Contested History (Page 73)"
      title="Manage Contested Records"
      description="Maintain neutral multi-perspective dossiers where credible sources, successor administrations, auditors, or fact-checkers materially disagree."
      createHref="/admin/contested-records/new"
      createLabel="Create Contested Dossier"
      rows={rows}
    />
  );
}
