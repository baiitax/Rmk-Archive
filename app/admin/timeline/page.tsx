import React from "react";
import type { Metadata } from "next";
import { archiveRepository } from "@/lib/database/repository";
import { AdminTableTemplate, type AdminTableRow } from "@/components/admin/AdminTableTemplate";

export const metadata: Metadata = {
  title: "Manage Timeline Events",
};

export default function AdminTimelinePage() {
  const events = archiveRepository.getTimelineEvents();

  const rows: AdminTableRow[] = events.map((ev) => ({
    id: ev.id,
    catalogId: ev.catalogId,
    title: ev.title,
    subtitle: ev.institutionalContext,
    status: ev.verificationStatus,
    meta: `${ev.eventDate.displayEn} (${ev.eventDate.precision}) · ${ev.recordType} · ${ev.scope}`,
    actions: [
      { label: "Edit Event", href: `/admin/timeline/${ev.id}/edit`, primary: true },
      { label: "Public View", href: `/timeline/${ev.id}` },
    ],
  }));

  return (
    <AdminTableTemplate
      eyebrow="Admin Group C · Chronological Milestones (Page 66)"
      title="Manage Timeline Events"
      description="Create and maintain dated milestones with strict date-precision tags, geographic scope classification, and linked citations."
      createHref="/admin/timeline/new"
      createLabel="Create Timeline Event"
      rows={rows}
    />
  );
}
