import React from "react";
import type { Metadata } from "next";
import { INITIAL_AUDIT_LOGS } from "@/data/admin";
import { AdminTableTemplate, type AdminTableRow } from "@/components/admin/AdminTableTemplate";

export const metadata: Metadata = {
  title: "Administrative Audit Log",
};

export default function AdminAuditLogPage() {
  const rows: AdminTableRow[] = INITIAL_AUDIT_LOGS.map((log) => ({
    id: log.id,
    catalogId: log.recordCatalogId,
    title: `${log.action} (${log.previousState} → ${log.nextState})`,
    subtitle: log.rationale,
    status: log.actorRole,
    meta: `${log.actorName} · ${log.timestamp}`,
    actions: [{ label: "Workflow", href: "/admin/workflow" }],
  }));

  return (
    <AdminTableTemplate
      eyebrow="Admin Group B · Immutable Governance Trail (Page 62)"
      title="Administrative Audit Log"
      description="Authorized activity log recording editorial transitions, date-discrepancy flags, contested-record classifications, and publication approvals. Zero credentials or private PII exposed."
      rows={rows}
    />
  );
}
