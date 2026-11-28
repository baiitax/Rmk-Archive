import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { archiveRepository } from "@/lib/database/repository";
import { AdminRecordFormTemplate } from "@/components/admin/AdminRecordFormTemplate";
import { DOCUMENT_CATEGORIES, VERIFICATION_STATUSES } from "@/lib/archive/constants";

export const dynamicParams = false;

export function generateStaticParams() {
  return archiveRepository.getDocuments().map((d) => ({ id: d.id }));
}

export const metadata: Metadata = {
  title: "Edit Document",
};

export default async function AdminEditDocumentPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const doc = archiveRepository.getDocumentById(id);
  if (!doc) notFound();

  return (
    <AdminRecordFormTemplate
      eyebrow={`Admin Group D · Edit Document (${doc.catalogId}) (Page 77)`}
      title={`Edit: ${doc.title}`}
      subtitle={`${doc.issuingInstitution} · ${doc.sourceCategory} · Tier ${doc.sourceTier}`}
      backHref="/admin/library"
      backLabel="Back to Manage Documents"
      publicHref={`/library/${doc.id}`}
      citationRequirementNote="Never mark an editorial Hausa summary as an 'official_translation'; preserve explicit translation provenance."
      fields={[
        { name: "catalogId", label: "Catalog ID", type: "text", required: true, defaultValue: doc.catalogId },
        { name: "title", label: "Document Title (English)", type: "text", required: true, defaultValue: doc.title },
        { name: "titleHa", label: "Document Title (Hausa)", type: "text", defaultValue: doc.titleHa ?? "" },
        { name: "issuingInstitution", label: "Issuing Institution", type: "text", required: true, defaultValue: doc.issuingInstitution },
        { name: "sourceCategory", label: "Source Category", type: "select", required: true, options: DOCUMENT_CATEGORIES, defaultValue: doc.sourceCategory },
        { name: "sourceTier", label: "Source Tier", type: "select", required: true, options: ["1", "2", "3", "4", "5", "6"], defaultValue: String(doc.sourceTier) },
        { name: "originalUrl", label: "Original Source URL", type: "url", defaultValue: doc.originalUrl ?? "" },
        { name: "verificationStatus", label: "Verification Status", type: "select", required: true, options: Object.keys(VERIFICATION_STATUSES), defaultValue: doc.verificationStatus },
        { name: "description", label: "Archival Description", type: "textarea", required: true, defaultValue: doc.description },
        { name: "transcriptEn", label: "English Transcript / Abstract", type: "textarea", required: true, defaultValue: doc.transcriptEn },
      ]}
    />
  );
}
