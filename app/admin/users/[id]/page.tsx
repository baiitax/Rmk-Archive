import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PROTOTYPE_USERS } from "@/data/admin";
import { AdminRecordFormTemplate } from "@/components/admin/AdminRecordFormTemplate";

export const dynamicParams = false;

export function generateStaticParams() {
  return [
    { id: "new" },
    ...PROTOTYPE_USERS.map((u) => ({ id: u.id })),
  ];
}

export const metadata: Metadata = {
  title: "Create or Edit User",
};

export default async function AdminUserEditorPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const isNew = id === "new";
  const user = isNew ? undefined : PROTOTYPE_USERS.find((u) => u.id === id);
  if (!isNew && !user) notFound();

  return (
    <AdminRecordFormTemplate
      eyebrow={`Admin Group F · ${isNew ? "Invite User" : `Edit ${user!.id}`} (Page 88)`}
      title={isNew ? "Create / Invite Editorial Account" : `Edit User: ${user!.name}`}
      subtitle="Assign institutional desk and least-privilege editorial role. Never grant publication rights to Research-only accounts."
      backHref="/admin/users"
      backLabel="Back to Manage Users"
      citationRequirementNote="Production role assignments must be persisted in server-protected Supabase `archive_profiles` with RLS."
      fields={[
        { name: "name", label: "Full Name & Title", type: "text", required: true, defaultValue: user?.name ?? "" },
        { name: "email", label: "Institutional Email", type: "text", required: true, placeholder: "desk@rmkarchive.org" },
        { name: "role", label: "Assigned Archival Role", type: "select", required: true, options: ["Researcher", "Editor", "Chief Archivist"], defaultValue: user?.role ?? "Researcher" },
        { name: "institutionAffiliation", label: "Desk / Institutional Affiliation", type: "text", required: true, defaultValue: user?.institutionAffiliation ?? "" },
      ]}
    />
  );
}
