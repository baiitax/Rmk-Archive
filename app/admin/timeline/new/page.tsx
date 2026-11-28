import React from "react";
import type { Metadata } from "next";
import { AdminRecordFormTemplate } from "@/components/admin/AdminRecordFormTemplate";
import { TIMELINE_RECORD_TYPES, VERIFICATION_STATUSES } from "@/lib/archive/constants";
import { archiveRepository } from "@/lib/database/repository";

export const metadata: Metadata = {
  title: "Create Timeline Event",
};

export default function AdminCreateTimelineEventPage() {
  const eras = archiveRepository.getEras();

  return (
    <AdminRecordFormTemplate
      eyebrow="Admin Group C · New Timeline Event (Page 67)"
      title="Create Chronological Timeline Event"
      subtitle="Record a dated historical event preserving exact source date precision."
      backHref="/admin/timeline"
      backLabel="Back to Manage Timeline Events"
      citationRequirementNote="Never fabricate day or month values when primary records confirm only the year."
      fields={[
        { name: "catalogId", label: "Catalog ID", type: "text", required: true, placeholder: "RMK-TML-YYYY-NNN" },
        { name: "title", label: "Event Title (English)", type: "text", required: true },
        { name: "titleHa", label: "Event Title (Hausa)", type: "text" },
        { name: "eraId", label: "Associated Era", type: "select", required: true, options: eras.map((e) => `${e.id} — ${e.title}`) },
        { name: "dateDisplay", label: "Date Display", type: "text", required: true, placeholder: "e.g., 29 May 1999 or June 2015" },
        { name: "precision", label: "Date Precision", type: "select", required: true, options: ["exact", "month_year", "year", "approximate", "range", "unknown"], defaultValue: "year" },
        { name: "recordType", label: "Record Type", type: "select", required: true, options: TIMELINE_RECORD_TYPES },
        { name: "scope", label: "Geographic Scope", type: "select", required: true, options: ["Kano State", "Federal / National", "International"] },
        { name: "location", label: "Specific Location", type: "text", required: true },
        { name: "verificationStatus", label: "Verification Status", type: "select", required: true, options: Object.keys(VERIFICATION_STATUSES), defaultValue: "Pending Primary Source Verification" },
        { name: "institutionalContext", label: "Institutional Context", type: "text", required: true },
        { name: "description", label: "Historical Description", type: "textarea", required: true },
        { name: "uncertaintyNote", label: "Date Uncertainty / Research Note", type: "textarea" },
      ]}
    />
  );
}
