import React from "react";
import type { Metadata } from "next";
import { INITIAL_SUBMISSIONS } from "@/data/admin/submissions";
import { AdminTableTemplate, type AdminTableRow } from "@/components/admin/AdminTableTemplate";

export const metadata: Metadata = {
  title: "Public Submission Management",
};

export default function AdminSubmissionsPage() {
  const rows: AdminTableRow[] = INITIAL_SUBMISSIONS.map((sub) => ({
    id: sub.id,
    catalogId: sub.referenceCode,
    title: sub.title,
    subtitle: `${sub.category} · ${sub.sourceTitle} (Tier ${sub.sourceTier})`,
    status: sub.status,
    meta: `${sub.submittedAt} · ${sub.location} · Target: ${sub.targetCatalogId ?? "New Lead"}`,
    actions: [
      { label: "Triage Submission", href: `/admin/submissions/${sub.id}`, primary: true },
    ],
  }));

  return (
    <AdminTableTemplate
      eyebrow="Admin Group E · Public Participation Intake (Page 85)"
      title="Submission Management"
      description="Evaluate submitted historical documents, photographs, and factual corrections. Public submissions never publish automatically and require independent editorial verification."
      rows={rows}
    />
  );
}
