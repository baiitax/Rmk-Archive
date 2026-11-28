import React from "react";
import type { Metadata } from "next";
import { AdminRecordFormTemplate } from "@/components/admin/AdminRecordFormTemplate";
import { DOCUMENT_CATEGORIES, VERIFICATION_STATUSES } from "@/lib/archive/constants";

export const metadata: Metadata = {
  title: "Upload or Register Document",
};

export default function AdminNewDocumentPage() {
  return (
    <AdminRecordFormTemplate
      eyebrow="Admin Group D · Register Archival Document (Page 76)"
      title="Upload or Register Document"
      subtitle="Attach verified bibliographic provenance, copyright status, and English/Hausa transcript metadata. Full copyrighted third-party press articles must never be uploaded."
      backHref="/admin/library"
      backLabel="Back to Manage Documents"
      citationRequirementNote="All file uploads undergo Cloudflare R2 MIME allowlist, size limit (<=25 MB), and rights-clearance checks before ingestion."
      fields={[
        { name: "catalogId", label: "Catalog ID", type: "text", required: true, placeholder: "RMK-DOC-YYYY-NNN" },
        { name: "title", label: "Document Title (English)", type: "text", required: true },
        { name: "titleHa", label: "Document Title (Hausa)", type: "text" },
        { name: "issuingInstitution", label: "Issuing Institution / Publisher", type: "text", required: true },
        { name: "documentType", label: "Document Type", type: "select", required: true, options: ["Government publication", "Official speech", "Legislative bill / motion", "Hansard record", "Government gazette", "Official report", "Budget document", "Interview", "Newspaper / broadcast reference", "Academic research", "Fact-check dossier"] },
        { name: "sourceCategory", label: "Source Category", type: "select", required: true, options: DOCUMENT_CATEGORIES },
        { name: "sourceTier", label: "Source Tier (1–6)", type: "select", required: true, options: ["1", "2", "3", "4", "5", "6"], defaultValue: "2" },
        { name: "copyrightStatus", label: "Copyright & Access Status", type: "select", required: true, options: ["Public Domain", "Official Government Record (Public Interest Reference)", "Copyrighted — Bibliographic Reference & Lawful Link Only", "Open Institutional / Academic Access", "Rights Clearance Pending"] },
        { name: "originalUrl", label: "Original Publisher / Source URL", type: "url", placeholder: "https://…" },
        { name: "verificationStatus", label: "Verification Status", type: "select", required: true, options: Object.keys(VERIFICATION_STATUSES), defaultValue: "Pending Primary Source Verification" },
        { name: "description", label: "Archival Abstract / Description", type: "textarea", required: true },
        { name: "transcriptEn", label: "English Archival Transcript or Factual Summary", type: "textarea", required: true },
      ]}
    />
  );
}
