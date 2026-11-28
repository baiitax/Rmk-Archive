import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { archiveRepository } from "@/lib/database/repository";
import { AdminRecordFormTemplate } from "@/components/admin/AdminRecordFormTemplate";
import { TIMELINE_RECORD_TYPES, VERIFICATION_STATUSES } from "@/lib/archive/constants";

export const dynamicParams = false;

export function generateStaticParams() {
  return archiveRepository.getTimelineEvents().map((ev) => ({ id: ev.id }));
}

export const metadata: Metadata = {
  title: "Edit Timeline Event",
};

export default async function AdminEditTimelineEventPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const ev = archiveRepository.getTimelineEventById(id);
  if (!ev) notFound();

  return (
    <AdminRecordFormTemplate
      eyebrow={`Admin Group C · Edit Timeline Event (${ev.catalogId}) (Page 68)`}
      title={`Edit: ${ev.title}`}
      subtitle={`Sort year: ${ev.sortYear} · ${ev.citations.length} source citations linked.`}
      backHref="/admin/timeline"
      backLabel="Back to Manage Timeline Events"
      publicHref={`/timeline/${ev.id}`}
      citationRequirementNote="Preserve date-precision qualifiers unless verified against a Tier 1 primary gazette or Hansard."
      fields={[
        { name: "catalogId", label: "Catalog ID", type: "text", required: true, defaultValue: ev.catalogId },
        { name: "title", label: "Event Title (English)", type: "text", required: true, defaultValue: ev.title },
        { name: "titleHa", label: "Event Title (Hausa)", type: "text", defaultValue: ev.titleHa ?? "" },
        { name: "dateDisplay", label: "Date Display", type: "text", required: true, defaultValue: ev.eventDate.displayEn },
        { name: "precision", label: "Date Precision", type: "select", required: true, options: ["exact", "month_year", "year", "approximate", "range", "unknown"], defaultValue: ev.eventDate.precision },
        { name: "recordType", label: "Record Type", type: "select", required: true, options: TIMELINE_RECORD_TYPES, defaultValue: ev.recordType },
        { name: "scope", label: "Geographic Scope", type: "select", required: true, options: ["Kano State", "Federal / National", "International"], defaultValue: ev.scope },
        { name: "location", label: "Location", type: "text", required: true, defaultValue: ev.location },
        { name: "verificationStatus", label: "Verification Status", type: "select", required: true, options: Object.keys(VERIFICATION_STATUSES), defaultValue: ev.verificationStatus },
        { name: "institutionalContext", label: "Institutional Context", type: "text", required: true, defaultValue: ev.institutionalContext },
        { name: "description", label: "Historical Description", type: "textarea", required: true, defaultValue: ev.description },
        { name: "uncertaintyNote", label: "Date Uncertainty Note", type: "textarea", defaultValue: ev.eventDate.uncertaintyNote ?? "" },
      ]}
    />
  );
}
