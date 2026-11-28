import React from "react";
import type { Metadata } from "next";
import { PROTOTYPE_USERS } from "@/data/admin";
import { AdminTableTemplate, type AdminTableRow } from "@/components/admin/AdminTableTemplate";

export const metadata: Metadata = {
  title: "Manage Users",
};

export default function AdminUsersPage() {
  const rows: AdminTableRow[] = PROTOTYPE_USERS.map((u) => ({
    id: u.id,
    catalogId: u.id.toUpperCase(),
    title: u.name,
    subtitle: u.institutionAffiliation,
    status: u.role,
    meta: `${u.permissions.length} role capabilities · Demo Profile`,
    actions: [
      { label: "Edit Account", href: `/admin/users/${u.id}`, primary: true },
      { label: "Role Matrix", href: "/admin/roles" },
    ],
  }));

  return (
    <AdminTableTemplate
      eyebrow="Admin Group F · Governance Accounts (Page 87)"
      title="Manage Users"
      description="Demonstration user directory illustrating separation between Researcher, Editor, and Chief Archivist desks. Production account provisioning occurs via Supabase Auth."
      createHref="/admin/users/new"
      createLabel="Create / Invite User"
      rows={rows}
    />
  );
}
