import React from "react";
import type { Metadata } from "next";
import { AdminRecordFormTemplate } from "@/components/admin/AdminRecordFormTemplate";
import { PROJECT_SECTORS, VERIFICATION_STATUSES } from "@/lib/archive/constants";
import { ALL_PROJECT_LOCATIONS } from "@/data/kano-lgas";
import { archiveRepository } from "@/lib/database/repository";

export const metadata: Metadata = {
  title: "Create Legacy Project",
};

export default function AdminCreateLegacyProjectPage() {
  const eras = archiveRepository.getEras();

  return (
    <AdminRecordFormTemplate
      eyebrow="Admin Group C · New Legacy Project (Page 70)"
      title="Create Public Project Record"
      subtitle="Enter verifiable project identification, administration attribution, controlled sector, and official LGA/scope classification."
      backHref="/admin/legacy"
      backLabel="Back to Manage Legacy Projects"
      citationRequirementNote="Do not conflate lifecycle stages or combine announced budgets with actual expenditure. Attach source citations per claim."
      fields={[
        { name: "catalogId", label: "Catalog ID", type: "text", required: true, placeholder: "RMK-PRJ-YYYY-NNN" },
        { name: "title", label: "Project Title (English)", type: "text", required: true },
        { name: "titleHa", label: "Project Title (Hausa)", type: "text" },
        { name: "eraId", label: "Administration / Era", type: "select", required: true, options: eras.map((e) => `${e.id} — ${e.title}`) },
        { name: "sector", label: "Controlled Sector", type: "select", required: true, options: PROJECT_SECTORS },
        { name: "lga", label: "Official LGA / Geographic Scope", type: "select", required: true, options: [...ALL_PROJECT_LOCATIONS] },
        { name: "location", label: "Specific Site / Address", type: "text", required: true },
        { name: "responsibleInstitution", label: "Responsible Ministry / Implementing Agency", type: "text", required: true },
        { name: "verificationStatus", label: "Verification Status", type: "select", required: true, options: Object.keys(VERIFICATION_STATUSES), defaultValue: "Pending Primary Source Verification" },
        { name: "shortSummary", label: "Neutral Project Summary", type: "textarea", required: true },
        { name: "narrative", label: "Implementation, Outcomes & Known Limitations", type: "textarea", required: true },
      ]}
    />
  );
}
