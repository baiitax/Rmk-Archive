import React from "react";
import type { Metadata } from "next";
import { AdminRecordFormTemplate } from "@/components/admin/AdminRecordFormTemplate";

export const metadata: Metadata = {
  title: "Archive Settings",
};

export default function AdminSettingsPage() {
  return (
    <AdminRecordFormTemplate
      eyebrow="Admin Group F · Platform Configuration (Page 90)"
      title="Archive Settings"
      subtitle="Institutional display metadata, citation defaults, bilingual interface behavior, and editorial safety switches."
      backHref="/admin"
      backLabel="Back to Admin Overview"
      citationRequirementNote="Sensitive runtime secrets and database credentials are never managed or exposed through UI settings."
      fields={[
        { name: "siteTitle", label: "Institutional Archive Title", type: "text", required: true, defaultValue: "The Rabiu Musa Kwankwaso Digital Archive" },
        { name: "canonicalUrl", label: "Canonical Public Base URL", type: "url", required: true, defaultValue: process.env.NEXT_PUBLIC_SITE_URL || "https://rmkarchive.org" },
        { name: "defaultLocale", label: "Default Public Interface Language", type: "select", required: true, options: ["English (en)", "Hausa (ha)"], defaultValue: "English (en)" },
        { name: "citationGate", label: "Zero-Citation Publication Guard", type: "select", required: true, options: ["Strictly Enforced (Recommended)", "Audit Override Disabled"], defaultValue: "Strictly Enforced (Recommended)" },
        { name: "publicSubmissions", label: "Public Evidence Intake Policy", type: "select", required: true, options: ["Editorial Review Required (Never Auto-Publish)"], defaultValue: "Editorial Review Required (Never Auto-Publish)" },
        { name: "editionNote", label: "Public Footer Edition Statement", type: "text", defaultValue: "Archive Edition v1.0 · Public History Repository" },
      ]}
    />
  );
}
