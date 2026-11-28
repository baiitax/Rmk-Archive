import React from "react";
import type { Metadata } from "next";
import { INITIAL_EDITORIAL_QUEUE } from "@/data/admin";
import { AdminTableTemplate, type AdminTableRow } from "@/components/admin/AdminTableTemplate";

export const metadata: Metadata = {
  title: "Editorial Review Queue",
};

export default function AdminReviewQueuePage() {
  const rows: AdminTableRow[] = INITIAL_EDITORIAL_QUEUE.map((rev) => ({
    id: rev.id,
    catalogId: rev.recordCatalogId,
    title: rev.recordTitle,
    subtitle: rev.reviewNote,
    status: rev.workflowState,
    meta: `${rev.recordType} · ${rev.citationCount} citations · Assigned: ${rev.assignedReviewer}`,
    actions: [
      { label: "Transition in Workbench", href: "/admin", primary: true },
      { label: "Workflow Rules", href: "/admin/workflow" },
    ],
  }));

  return (
    <AdminTableTemplate
      eyebrow="Admin Group B · Editorial Assessment Queue (Page 61)"
      title="Editorial Review Queue"
      description="Records staged across Draft, Research Review, Citation Review, Editorial Approval, and Published states. Records with zero citations are programmatically blocked from publication."
      rows={rows}
    />
  );
}
