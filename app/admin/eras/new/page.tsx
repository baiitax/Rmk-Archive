import React from "react";
import type { Metadata } from "next";
import { AdminRecordFormTemplate } from "@/components/admin/AdminRecordFormTemplate";
import { VERIFICATION_STATUSES } from "@/lib/archive/constants";

export const metadata: Metadata = {
  title: "Create Historical Era",
};

export default function AdminCreateEraPage() {
  return (
    <AdminRecordFormTemplate
      eyebrow="Admin Group C · New Era Chapter (Page 64)"
      title="Create Historical Era Chapter"
      subtitle="Draft a new era chapter adhering to strict date precision and formal-office classification rules."
      backHref="/admin/eras"
      backLabel="Back to Manage Eras"
      citationRequirementNote="All new era chapters enter Draft state and require at least one traceable Tier 1–3 citation before promotion to Verified."
      fields={[
        { name: "catalogId", label: "Catalog ID", type: "text", required: true, placeholder: "RMK-ERA-010" },
        { name: "slug", label: "Canonical URL Slug", type: "text", required: true, placeholder: "era-canonical-slug" },
        { name: "title", label: "Era Title (English)", type: "text", required: true },
        { name: "titleHa", label: "Era Title (Hausa)", type: "text" },
        { name: "dateDisplay", label: "Date Range Display (Preserve Precision)", type: "text", required: true, placeholder: "e.g., May 2011 – May 2015" },
        { name: "officeType", label: "Constitutional Classification", type: "select", required: true, options: ["Formal Public Office", "Post-Office Public Activity"], defaultValue: "Formal Public Office" },
        { name: "verificationStatus", label: "Initial Verification Status", type: "select", required: true, options: Object.keys(VERIFICATION_STATUSES), defaultValue: "Pending Primary Source Verification" },
        { name: "institutionalContext", label: "Institutional & Constitutional Context", type: "text", required: true },
        { name: "summary", label: "Neutral Historical Summary", type: "textarea", required: true },
        { name: "dateUncertaintyNote", label: "Date-Validation & Source Discrepancy Note", type: "textarea" },
      ]}
    />
  );
}
