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
    ...archiveRepository.getMediaRegistry().map((m) => ({ id: m.id })),
  ];
}

export const metadata: Metadata = {
  title: "Upload and Edit Media Asset",
};

export default async function AdminMediaEditorPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const isNew = id === "new";
  const found = isNew ? null : archiveRepository.getMediaById(id);
  if (!isNew && !found) notFound();

  const asset = found?.asset;

  return (
    <AdminRecordFormTemplate
      eyebrow={`Admin Group D · ${isNew ? "Register Media Asset" : `Edit ${asset!.catalogId}`} (Page 84)`}
      title={isNew ? "Upload & Register Media Asset" : `Edit Media: ${asset!.title}`}
      subtitle="Strict provenance and copyright metadata required before any photograph enters the Visual Archive or era/project frames."
      backHref="/admin/media"
      backLabel="Back to Media Library"
      publicHref={asset ? `/visual-archive/${asset.id}` : undefined}
      citationRequirementNote="Allowed types: image/jpeg, image/png, image/webp, application/pdf (<=25 MB). AI-generated photographs are strictly forbidden."
      fields={[
        { name: "catalogId", label: "Media Catalog ID", type: "text", required: true, defaultValue: asset?.catalogId ?? "RMK-MED-0007" },
        { name: "title", label: "Media Title", type: "text", required: true, defaultValue: asset?.title ?? "" },
        { name: "mediaType", label: "Media Type", type: "select", required: true, options: ["Photograph", "Video reference", "Document scan"], defaultValue: asset?.mediaType ?? "Photograph" },
        { name: "captureDate", label: "Capture Date Display", type: "text", required: true, defaultValue: asset?.captureDate?.displayEn ?? "" },
        { name: "location", label: "Location", type: "text", required: true, defaultValue: asset?.location ?? "" },
        { name: "creatorOrSource", label: "Creator / Original Source", type: "text", required: true, defaultValue: asset?.creatorOrSource ?? "" },
        { name: "copyrightOwner", label: "Copyright Holder", type: "text", required: true, defaultValue: asset?.copyrightOwner ?? "" },
        { name: "usagePermission", label: "License / Usage Permission", type: "text", required: true, defaultValue: asset?.usagePermission ?? "" },
        { name: "sourceUrl", label: "Source Verification URL", type: "url", required: true, defaultValue: asset?.sourceUrl ?? "" },
        { name: "verificationStatus", label: "Verification Status", type: "select", required: true, options: Object.keys(VERIFICATION_STATUSES), defaultValue: asset?.verificationStatus ?? "Pending Primary Source Verification" },
        { name: "attributionRequirement", label: "Attribution Requirement", type: "textarea", required: true, defaultValue: asset?.attributionRequirement ?? "" },
      ]}
    />
  );
}
