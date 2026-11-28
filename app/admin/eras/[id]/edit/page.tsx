import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { archiveRepository } from "@/lib/database/repository";
import { AdminRecordFormTemplate } from "@/components/admin/AdminRecordFormTemplate";
import { VERIFICATION_STATUSES } from "@/lib/archive/constants";

export const dynamicParams = false;

export function generateStaticParams() {
  return archiveRepository.getEras().map((e) => ({ id: e.id }));
}

export const metadata: Metadata = {
  title: "Edit Historical Era",
};

export default async function AdminEditEraPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const era = archiveRepository.getEraById(id);
  if (!era) notFound();

  return (
    <AdminRecordFormTemplate
      eyebrow={`Admin Group C · Edit Era (${era.catalogId}) (Page 65)`}
      title={`Edit: ${era.title}`}
      subtitle={`Canonical slug: /eras/${era.slug} · Currently ${era.citations.length} source citations linked.`}
      backHref="/admin/eras"
      backLabel="Back to Manage Eras"
      publicHref={`/eras/${era.slug}`}
      citationRequirementNote="Modifying core dates or verification status requires Chief Archivist review and an audit log rationale."
      fields={[
        { name: "catalogId", label: "Catalog ID", type: "text", required: true, defaultValue: era.catalogId },
        { name: "slug", label: "Canonical URL Slug", type: "text", required: true, defaultValue: era.slug },
        { name: "title", label: "Era Title (English)", type: "text", required: true, defaultValue: era.title },
        { name: "titleHa", label: "Era Title (Hausa)", type: "text", defaultValue: era.titleHa ?? "" },
        { name: "dateDisplay", label: "Date Range Display", type: "text", required: true, defaultValue: `${era.startDate.displayEn} – ${era.endDate.displayEn}` },
        { name: "verificationStatus", label: "Verification Status", type: "select", required: true, options: Object.keys(VERIFICATION_STATUSES), defaultValue: era.verificationStatus },
        { name: "institution", label: "Official Institution", type: "text", required: true, defaultValue: era.institution },
        { name: "officeType", label: "Office Classification", type: "select", required: true, options: ["Formal Public Office", "Post-Office Public Activity"], defaultValue: era.isFormalPublicOffice ? "Formal Public Office" : "Post-Office Public Activity" },
        { name: "summary", label: "Historical Background", type: "textarea", required: true, defaultValue: era.historicalBackground },
        { name: "dateValidationNote", label: "Date-Validation Assessment", type: "textarea", defaultValue: era.dateValidationNote },
      ]}
    />
  );
}
