import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { archiveRepository } from "@/lib/database/repository";
import { AdminRecordFormTemplate } from "@/components/admin/AdminRecordFormTemplate";

export const dynamicParams = false;

export function generateStaticParams() {
  return archiveRepository.getSources().map((s) => ({ id: s.id }));
}

export const metadata: Metadata = {
  title: "Edit Source Record",
};

export default async function AdminEditSourcePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const src = archiveRepository.getSourceById(id);
  if (!src) notFound();

  return (
    <AdminRecordFormTemplate
      eyebrow={`Admin Group D · Edit Source (${src.catalogId}) (Page 81)`}
      title={`Edit: ${src.title}`}
      subtitle={`${src.institution} · Tier ${src.sourceTier} · ${src.sourceCategory}`}
      backHref="/admin/sources"
      backLabel="Back to Manage Sources"
      publicHref="/library?tab=sources"
      fields={[
        { name: "catalogId", label: "Catalog ID", type: "text", required: true, defaultValue: src.catalogId },
        { name: "title", label: "Source Title", type: "text", required: true, defaultValue: src.title },
        { name: "author", label: "Author / Compiler", type: "text", defaultValue: src.author ?? "" },
        { name: "institution", label: "Publisher / Institution", type: "text", required: true, defaultValue: src.institution },
        { name: "sourceTier", label: "Source Tier (1–6)", type: "select", required: true, options: ["1", "2", "3", "4", "5", "6"], defaultValue: String(src.sourceTier) },
        { name: "sourceCategory", label: "Source Category", type: "text", required: true, defaultValue: src.sourceCategory },
        { name: "publicationDate", label: "Publication Date", type: "text", defaultValue: src.publicationDate?.displayEn ?? "" },
        { name: "originalUrl", label: "External URL", type: "url", defaultValue: src.originalUrl ?? "" },
        { name: "independenceNote", label: "Independence Assessment", type: "textarea", required: true, defaultValue: src.independenceNote },
        { name: "verificationNotes", label: "Verification Notes", type: "textarea", defaultValue: src.verificationNotes },
      ]}
    />
  );
}
