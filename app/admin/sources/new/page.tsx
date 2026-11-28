import React from "react";
import type { Metadata } from "next";
import { AdminRecordFormTemplate } from "@/components/admin/AdminRecordFormTemplate";

export const metadata: Metadata = {
  title: "Create Source Record",
};

export default function AdminNewSourcePage() {
  return (
    <AdminRecordFormTemplate
      eyebrow="Admin Group D · New Master Source (Page 80)"
      title="Create Source Record"
      subtitle="Register an authoritative source with explicit Six-Tier classification and independence evaluation."
      backHref="/admin/sources"
      backLabel="Back to Manage Sources"
      citationRequirementNote="Tier 6 secondary directories may be registered for research mapping only and never independently promote a claim to Verified."
      fields={[
        { name: "catalogId", label: "Catalog ID", type: "text", required: true, placeholder: "RMK-SRC-0025" },
        { name: "title", label: "Source Title", type: "text", required: true },
        { name: "author", label: "Author / Compiler", type: "text", placeholder: "Leave blank if institutional authorship" },
        { name: "publisherOrInstitution", label: "Publisher or Issuing Institution", type: "text", required: true },
        { name: "sourceTier", label: "Source Tier (1–6)", type: "select", required: true, options: ["1", "2", "3", "4", "5", "6"], defaultValue: "1" },
        { name: "sourceType", label: "Source Type", type: "text", required: true, placeholder: "e.g., Government Gazette, Official Portal, Independent Newspaper" },
        { name: "publicationDate", label: "Publication Date Display", type: "text", placeholder: "e.g., 15 May 2018 or 2001" },
        { name: "url", label: "Canonical External URL (Optional)", type: "url", placeholder: "https://…" },
        { name: "independenceNote", label: "Editorial Independence Assessment", type: "textarea", required: true },
        { name: "verificationNotes", label: "Provenance & Verification Notes", type: "textarea" },
      ]}
    />
  );
}
