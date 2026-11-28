import React from "react";
import type { Metadata } from "next";
import { archiveRepository } from "@/lib/database/repository";
import { AdminTableTemplate, type AdminTableRow } from "@/components/admin/AdminTableTemplate";

export const metadata: Metadata = {
  title: "Research Queue",
};

export default function AdminResearchQueuePage() {
  const backlog = archiveRepository.getResearchBacklog();

  const rows: AdminTableRow[] = backlog.map((item) => ({
    id: item.id,
    catalogId: item.catalogId,
    title: item.topic,
    subtitle: item.notes,
    status: item.currentStatus,
    meta: `${item.priority} Priority · ${item.neededPrimarySources.length} primary sources required`,
    actions: [
      { label: "Public Gap View", href: "/research-gaps" },
      { label: "Review Workflow", href: "/admin/workflow", primary: true },
    ],
  }));

  return (
    <AdminTableTemplate
      eyebrow="Admin Group B · Primary Research Desk (Page 60)"
      title="Research Queue"
      description="Active primary-source retrieval tasks awaiting official Kano State Gazettes, National Assembly Hansard, WRECA personnel logs, and audited financial statements."
      rows={rows}
    />
  );
}
