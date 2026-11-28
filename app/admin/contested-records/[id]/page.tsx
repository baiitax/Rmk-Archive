import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { archiveRepository } from "@/lib/database/repository";
import { AdminRecordFormTemplate } from "@/components/admin/AdminRecordFormTemplate";
import { VERIFICATION_STATUSES } from "@/lib/archive/constants";

export const dynamicParams = false;

export function generateStaticParams() {
  return [
    { id: "new" },
    ...archiveRepository.getContestedRecords().map((c) => ({ id: c.id })),
  ];
}

export const metadata: Metadata = {
  title: "Create or Edit Contested Record",
};

export default async function AdminContestedRecordEditorPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const isNew = id === "new";
  const record = isNew ? undefined : archiveRepository.getContestedById(id);
  if (!isNew && !record) notFound();

  return (
    <AdminRecordFormTemplate
      eyebrow={`Admin Group C · ${isNew ? "New Contested Dossier" : `Edit ${record!.catalogId}`} (Page 74)`}
      title={isNew ? "Create Contested Historical Record" : `Edit: ${record!.title}`}
      subtitle="Every contested dossier must present competing documented claims neutrally with independent citations."
      backHref="/admin/contested-records"
      backLabel="Back to Contested Records"
      citationRequirementNote="Requires at least two distinct documented perspectives or one independent evaluation contradicting an official claim."
      fields={[
        { name: "catalogId", label: "Catalog ID", type: "text", required: true, defaultValue: record?.catalogId ?? "RMK-CNT-007" },
        { name: "title", label: "Contested Issue Title", type: "text", required: true, defaultValue: record?.title ?? "" },
        { name: "disputedDetail", label: "Specific Disputed Detail", type: "text", required: true, defaultValue: record?.disputedDetail ?? "" },
        { name: "archivalStatus", label: "Archival Status", type: "select", required: true, options: Object.keys(VERIFICATION_STATUSES), defaultValue: record?.archivalStatus ?? "Contested" },
        { name: "eventSummary", label: "Neutral Event Summary", type: "textarea", required: true, defaultValue: record?.eventSummary ?? "" },
        { name: "officialOrLegalRecord", label: "Official / Legal Position", type: "textarea", defaultValue: record?.officialOrLegalRecord ?? "" },
        { name: "independentEvidence", label: "Independent Reporting / Evaluation", type: "textarea", defaultValue: record?.independentEvidence ?? "" },
        { name: "editorialAssessment", label: "Editorial Assessment", type: "textarea", defaultValue: record?.editorialAssessment ?? "" },
      ]}
    />
  );
}
