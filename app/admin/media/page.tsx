import React from "react";
import type { Metadata } from "next";
import { archiveRepository } from "@/lib/database/repository";
import { AdminTableTemplate, type AdminTableRow } from "@/components/admin/AdminTableTemplate";

export const metadata: Metadata = {
  title: "Media Library Management",
};

export default function AdminMediaPage() {
  const media = archiveRepository.getMediaRegistry();

  const rows: AdminTableRow[] = media.map((m) => ({
    id: m.id,
    catalogId: m.catalogId,
    title: m.title,
    subtitle: `${m.creatorOrSource} · ${m.usagePermission}`,
    status: m.verificationStatus,
    meta: `${m.captureDate?.displayEn ?? "Date Pending"} · ${m.location}`,
    actions: [
      { label: "Edit / Rights", href: `/admin/media/${m.id}`, primary: true },
      { label: "Public View", href: `/visual-archive/${m.id}` },
    ],
  }));

  return (
    <AdminTableTemplate
      eyebrow="Admin Group D · Visual Archive & Cloudflare R2 Registry (Page 83)"
      title="Media Library Management"
      description="Audit photography rights clearance, Creative Commons / Public Domain licenses, creator credits, and related catalog IDs. Synthetic historical imagery is prohibited."
      createHref="/admin/media/new"
      createLabel="Upload / Register Media Asset"
      rows={rows}
    />
  );
}
