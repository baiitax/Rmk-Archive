import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { archiveRepository } from "@/lib/database/repository";
import { AdminRecordFormTemplate } from "@/components/admin/AdminRecordFormTemplate";
import { PROJECT_SECTORS, VERIFICATION_STATUSES } from "@/lib/archive/constants";
import { ALL_PROJECT_LOCATIONS } from "@/data/kano-lgas";

export const dynamicParams = false;

export function generateStaticParams() {
  return archiveRepository.getProjects().map((p) => ({ id: p.id }));
}

export const metadata: Metadata = {
  title: "Edit Legacy Project",
};

export default async function AdminEditLegacyProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const prj = archiveRepository.getProjectById(id);
  if (!prj) notFound();

  return (
    <AdminRecordFormTemplate
      eyebrow={`Admin Group C · Edit Project (${prj.catalogId}) (Page 71)`}
      title={`Edit: ${prj.title}`}
      subtitle={`${prj.sector} · ${prj.lga} · ${prj.citations.length} citations · Manage 7-stage milestones separately in Lifecycle view.`}
      backHref="/admin/legacy"
      backLabel="Back to Manage Legacy Projects"
      publicHref={`/legacy/${prj.id}`}
      citationRequirementNote="All financial updates must preserve FinancialCategory separation (Announced vs. Approved vs. Contract vs. Audited Expenditure)."
      fields={[
        { name: "catalogId", label: "Catalog ID", type: "text", required: true, defaultValue: prj.catalogId },
        { name: "title", label: "Project Title (English)", type: "text", required: true, defaultValue: prj.title },
        { name: "titleHa", label: "Project Title (Hausa)", type: "text", defaultValue: prj.titleHa ?? "" },
        { name: "sector", label: "Controlled Sector", type: "select", required: true, options: PROJECT_SECTORS, defaultValue: prj.sector },
        { name: "lga", label: "Official LGA / Scope", type: "select", required: true, options: [...ALL_PROJECT_LOCATIONS], defaultValue: prj.lga },
        { name: "location", label: "Specific Location", type: "text", required: true, defaultValue: prj.location },
        { name: "responsibleInstitution", label: "Responsible Institution", type: "text", required: true, defaultValue: prj.attribution.responsibleInstitution },
        { name: "verificationStatus", label: "Verification Status", type: "select", required: true, options: Object.keys(VERIFICATION_STATUSES), defaultValue: prj.verificationStatus },
        { name: "shortSummary", label: "Short Summary", type: "textarea", required: true, defaultValue: prj.shortSummary },
        { name: "narrative", label: "Project Narrative", type: "textarea", required: true, defaultValue: prj.narrative.projectDescription },
      ]}
    />
  );
}
