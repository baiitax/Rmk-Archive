import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import {
  INITIAL_AUDIT_LOGS,
  INITIAL_EDITORIAL_QUEUE,
  PROTOTYPE_USERS,
} from "@/data/admin";
import { INITIAL_SUBMISSIONS } from "@/data/admin/submissions";
import { archiveRepository } from "@/lib/database/repository";
import { AdminWorkbenchClient } from "@/components/admin/AdminWorkbenchClient";

export const metadata: Metadata = {
  title: "Administration Overview & Research Workbench",
  description:
    "Editorial governance dashboard and workbench prototype demonstrating Researcher, Editor, and Chief Archivist workflows, live repository metrics, and citation gating.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminPage() {
  const backlog = archiveRepository.getResearchBacklog();
  const metrics = archiveRepository.getArchiveMetrics();

  const draftCount = INITIAL_EDITORIAL_QUEUE.filter(
    (q) => q.workflowState === "Draft"
  ).length;
  const pendingApprovalCount = INITIAL_EDITORIAL_QUEUE.filter(
    (q) =>
      q.workflowState === "Editorial Approval" ||
      q.workflowState === "Citation Review"
  ).length;

  const dashboardStats = [
    { label: "Total Published Records", value: metrics.catalogedRecordsTotal, href: "/statistics" },
    { label: "Published Projects", value: metrics.publishedProjectsCount, href: "/admin/legacy" },
    { label: "Timeline Events", value: metrics.timelineEventsCount, href: "/admin/timeline" },
    { label: "Published Documents", value: metrics.documentsCount, href: "/admin/library" },
    { label: "Master Sources", value: metrics.sourceRecordsCount, href: "/admin/sources" },
    { label: "Pending Verification", value: metrics.pendingPrimaryCount, href: "/admin/research-queue" },
    { label: "Draft / Review Queue", value: draftCount + pendingApprovalCount, href: "/admin/review-queue" },
    { label: "Public Submissions", value: INITIAL_SUBMISSIONS.length, href: "/admin/submissions" },
  ];

  const quickActions = [
    { label: "New Era", href: "/admin/eras/new" },
    { label: "New Timeline Event", href: "/admin/timeline/new" },
    { label: "New Project", href: "/admin/legacy/new" },
    { label: "Register Document", href: "/admin/library/new" },
    { label: "New Source", href: "/admin/sources/new" },
    { label: "Triage Submissions", href: "/admin/submissions" },
  ];

  return (
    <div className="space-y-8">
      {/* Live System Dashboard Metrics Strip (Page 58) */}
      <section aria-label="Live archival repository metrics" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-crimson-deep font-semibold">
              Admin Group B · Overview Dashboard (Page 58)
            </p>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-ink">
              Archival Operations &amp; Editorial Overview
            </h1>
          </div>
          <Link
            href="/admin/audit-log"
            className="inline-flex items-center gap-1 font-mono text-xs text-crimson-deep hover:underline"
          >
            <span>Full Audit Log ({INITIAL_AUDIT_LOGS.length})</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {dashboardStats.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="bg-gallery-white border border-stone-warm/80 hover:border-crimson/50 rounded-sm p-4 transition-colors"
            >
              <p className="font-serif text-2xl font-bold text-crimson-deep">
                {item.value}
              </p>
              <p className="font-mono text-[10px] uppercase tracking-wider text-slate-archival mt-0.5">
                {item.label}
              </p>
            </Link>
          ))}
        </div>

        <div className="bg-gallery-white border border-stone-warm/80 rounded-sm p-3.5 flex flex-wrap items-center gap-2">
          <span className="font-mono text-[11px] uppercase text-slate-archival mr-1">
            Quick Actions:
          </span>
          {quickActions.map((act) => (
            <Link
              key={act.href}
              href={act.href}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-sm bg-parchment hover:bg-crimson-deep hover:text-gallery-white border border-stone-warm/70 text-xs font-mono transition-colors"
            >
              <Plus className="w-3 h-3" aria-hidden="true" />
              <span>{act.label}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Preserved Interactive Editorial Governance & Citation-Gating Workbench */}
      <AdminWorkbenchClient
        users={PROTOTYPE_USERS}
        initialQueue={INITIAL_EDITORIAL_QUEUE}
        initialLogs={INITIAL_AUDIT_LOGS}
        backlog={backlog}
      />
    </div>
  );
}
