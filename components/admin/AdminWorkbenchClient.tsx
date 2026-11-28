"use client";

import React, { useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  ClipboardList,
  Database,
  History,
  Lock,
  ShieldAlert,
  UserCheck,
} from "lucide-react";
import type {
  ArchiveRole,
  ArchiveUser,
  AuditLog,
  EditorialReview,
  EditorialWorkflowState,
  ResearchBacklogItem,
} from "@/types/archive";
import { evaluateWorkflowTransition } from "@/lib/permissions/workflow";
import { useLanguage } from "@/lib/i18n/context";
import {
  CatalogIdBadge,
  VerificationBadge,
} from "@/components/archive/ArchivalBadges";

const WORKFLOW_PIPELINE: EditorialWorkflowState[] = [
  "Draft",
  "Research Review",
  "Citation Review",
  "Editorial Approval",
  "Published",
];

export function AdminWorkbenchClient({
  users,
  initialQueue,
  initialLogs,
  backlog,
}: {
  users: ArchiveUser[];
  initialQueue: EditorialReview[];
  initialLogs: AuditLog[];
  backlog: ResearchBacklogItem[];
}) {
  const { t } = useLanguage();
  const [activeRole, setActiveRole] = useState<ArchiveRole>("Editor");
  const [queue, setQueue] = useState<EditorialReview[]>(initialQueue);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(initialLogs);
  const [activeTab, setActiveTab] = useState<"queue" | "audit" | "backlog" | "security">(
    "queue"
  );
  const [feedback, setFeedback] = useState<{
    type: "success" | "blocked";
    message: string;
  } | null>(null);

  const activeUser = users.find((u) => u.role === activeRole) ?? users[0]!;

  const attemptTransition = (
    review: EditorialReview,
    targetState: EditorialWorkflowState
  ) => {
    const decision = evaluateWorkflowTransition({
      role: activeRole,
      review,
      targetState,
    });

    if (!decision.allowed) {
      setFeedback({ type: "blocked", message: decision.reason });
      return;
    }

    setQueue((prev) =>
      prev.map((item) =>
        item.id === review.id
          ? {
              ...item,
              workflowState: targetState,
              lastUpdated: new Date().toISOString().slice(0, 10),
            }
          : item
      )
    );

    const logEntry: AuditLog = {
      id: `aud-sim-${Date.now()}`,
      timestamp: new Date().toISOString(),
      actorName: activeUser.name,
      actorRole: activeRole,
      action: `TRANSITION_TO_${targetState.toUpperCase().replace(/\s+/g, "_")}`,
      recordCatalogId: review.recordCatalogId,
      previousState: review.workflowState,
      nextState: targetState,
      rationale: `${decision.reason} (Prototype UI simulation — local browser state only)`,
    };

    setAuditLogs((prev) => [logEntry, ...prev]);
    setFeedback({
      type: "success",
      message: `${review.recordCatalogId}: ${review.workflowState} → ${targetState}. Audit log appended.`,
    });
  };

  return (
    <div className="max-w-archive mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Mandatory Explicit Prototype & Security Disclosure Banner (Module 07 & Sec. 13) */}
      <div
        role="alert"
        className="bg-[#F5E8EA] border-2 border-burgundy rounded-sm p-5 flex items-start gap-3"
      >
        <ShieldAlert className="w-6 h-6 text-burgundy shrink-0 mt-0.5" aria-hidden="true" />
        <div className="space-y-1">
          <p className="font-mono text-xs font-bold uppercase tracking-wider text-burgundy">
            {t.admin.prototypeBannerTitle}
          </p>
          <p className="text-sm text-ink leading-relaxed">
            {t.admin.prototypeBannerBody}
          </p>
        </div>
      </div>

      {/* Header + Role Simulator */}
      <header className="pb-6 border-b border-hairline flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-widest text-gold-accessible">
            Module 07 · Editorial CMS Governance Prototype
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-ink mt-1">
            {t.admin.heading}
          </h1>
          <p className="text-sm text-slate-archival mt-2 max-w-2xl">
            Interactive demonstration of archival editorial workflow, citation
            gating, role permissions, and immutable audit trails prior to
            Supabase Authentication &amp; Row Level Security activation.
          </p>
        </div>

        <div className="archive-surface rounded-sm p-4 space-y-2 shrink-0">
          <p className="font-mono text-[10px] uppercase tracking-wider text-slate-archival">
            {t.admin.activeRoleLabel}
          </p>
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Simulate role">
            {(["Researcher", "Editor", "Chief Archivist"] as ArchiveRole[]).map(
              (role) => (
                <button
                  key={role}
                  type="button"
                  onClick={() => {
                    setActiveRole(role);
                    setFeedback(null);
                  }}
                  aria-pressed={activeRole === role}
                  className={`px-3 py-1.5 rounded-sm text-xs font-mono transition-colors ${
                    activeRole === role
                      ? "bg-burgundy text-ivory font-semibold"
                      : "bg-ivory border border-hairline text-ink hover:border-burgundy"
                  }`}
                >
                  {role}
                </button>
              )
            )}
          </div>
          <p className="text-[11px] text-slate-archival">
            Active Preview Profile: <strong className="text-ink">{activeUser.name}</strong>
          </p>
        </div>
      </header>

      {/* Active Role Permission Matrix */}
      <section className="archive-card rounded-sm p-5 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 space-y-1.5">
          <p className="font-mono text-[11px] uppercase tracking-wider text-gold-accessible inline-flex items-center gap-1.5">
            <UserCheck className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Role Capabilities ({activeRole})</span>
          </p>
          <h2 className="font-serif text-lg font-bold text-ink">
            {activeUser.institutionAffiliation}
          </h2>
          <p className="text-xs text-slate-archival">
            Workflow Path:{" "}
            <span className="font-mono text-ink">
              Draft → Research Review → Citation Review → Editorial Approval →
              Published
            </span>
          </p>
        </div>
        <ul className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-ink">
          {activeUser.permissions.map((perm) => (
            <li
              key={perm}
              className="archive-surface px-3 py-2 rounded-sm flex items-center gap-2"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-olive shrink-0" aria-hidden="true" />
              <span>{perm}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Live Governance Feedback Banner */}
      {feedback ? (
        <div
          role="status"
          className={`rounded-sm p-4 text-xs sm:text-sm flex items-start gap-2.5 border ${
            feedback.type === "success"
              ? "bg-[#E9F0EB] border-[#B9CEBF] text-olive"
              : "bg-brand-light border-brand-primary/25 text-brand-primary"
          }`}
        >
          {feedback.type === "success" ? (
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          ) : (
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          )}
          <span className="font-medium">{feedback.message}</span>
        </div>
      ) : null}

      {/* Workbench Navigation Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-hairline pb-3">
        {[
          { id: "queue", label: `Editorial Review Queue (${queue.length})`, icon: ClipboardList },
          { id: "audit", label: `Audit Trail (${auditLogs.length})`, icon: History },
          { id: "backlog", label: `Research Backlog (${backlog.length})`, icon: Database },
          { id: "security", label: "Phase 8 Production Security Plan", icon: Lock },
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              aria-pressed={activeTab === tab.id}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-sm font-mono text-xs border transition-colors ${
                activeTab === tab.id
                  ? "bg-burgundy text-ivory border-burgundy"
                  : "bg-parchment text-ink border-hairline hover:border-burgundy"
              }`}
            >
              <Icon className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: Editorial Review Queue */}
      {activeTab === "queue" ? (
        <div className="space-y-4">
          {queue.map((item) => {
            const stageIdx = WORKFLOW_PIPELINE.indexOf(item.workflowState);
            return (
              <article
                key={item.id}
                className="archive-card rounded-sm p-5 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-hairline">
                  <div className="flex flex-wrap items-center gap-2">
                    <CatalogIdBadge catalogId={item.recordCatalogId} />
                    <span className="font-mono text-[11px] uppercase px-2 py-0.5 rounded-sm bg-parchment border border-hairline text-slate-archival">
                      {item.recordType}
                    </span>
                    <VerificationBadge status={item.verificationStatus} compact />
                  </div>
                  <span className="font-mono text-xs font-semibold text-burgundy">
                    State: {item.workflowState}
                  </span>
                </div>

                <div>
                  <h3 className="font-serif text-lg font-bold text-ink">
                    {item.recordTitle}
                  </h3>
                  <p className="text-xs text-slate-archival mt-1">
                    Submitted by {item.submittedBy} · Assigned to{" "}
                    {item.assignedReviewer} · Citations Attached:{" "}
                    <strong className={item.citationCount === 0 ? "text-burgundy" : "text-olive"}>
                      {item.citationCount}
                    </strong>{" "}
                    · Primary Source: {item.hasPrimarySource ? "Yes" : "Pending"}
                  </p>
                  <p className="text-xs text-ink/90 mt-2 bg-parchment/70 p-3 rounded-sm">
                    {item.reviewNote}
                  </p>
                </div>

                {/* Pipeline visual progress */}
                <ol className="grid grid-cols-2 sm:grid-cols-5 gap-1.5 text-[10px] font-mono">
                  {WORKFLOW_PIPELINE.map((st, idx) => (
                    <li
                      key={st}
                      className={`px-2 py-1.5 rounded-sm border text-center ${
                        item.workflowState === st
                          ? "bg-burgundy text-ivory border-burgundy font-semibold"
                          : stageIdx > idx
                          ? "bg-[#E9F0EB] text-olive border-[#B9CEBF]"
                          : "bg-ivory text-slate-archival border-hairline"
                      }`}
                    >
                      {st}
                    </li>
                  ))}
                </ol>

                {/* Role-Gated Action Buttons */}
                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-hairline">
                  <span className="font-mono text-[10px] uppercase text-slate-archival mr-1">
                    Test Governance Action ({activeRole}):
                  </span>
                  {(
                    [
                      "Research Review",
                      "Citation Review",
                      "Editorial Approval",
                      "Published",
                      "Revision Requested",
                      "Superseded",
                      "Archived",
                    ] as EditorialWorkflowState[]
                  ).map((target) => {
                    const check = evaluateWorkflowTransition({
                      role: activeRole,
                      review: item,
                      targetState: target,
                    });
                    return (
                      <button
                        key={target}
                        type="button"
                        onClick={() => attemptTransition(item, target)}
                        className={`px-2.5 py-1 rounded-sm text-[11px] font-mono border transition-colors ${
                          check.allowed
                            ? "bg-parchment border-burgundy text-burgundy hover:bg-burgundy hover:text-ivory"
                            : "bg-ivory border-hairline text-slate-archival/65 hover:border-ochre"
                        }`}
                        title={check.reason}
                      >
                        → {target}
                      </button>
                    );
                  })}
                </div>
              </article>
            );
          })}
        </div>
      ) : null}

      {/* Tab 2: Audit Trail */}
      {activeTab === "audit" ? (
        <div className="overflow-x-auto border border-hairline rounded-sm bg-[#FBF9F5]">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-parchment border-b border-hairline font-mono uppercase text-slate-archival">
                <th className="py-3 px-4">Timestamp (UTC)</th>
                <th className="py-3 px-4">Actor &amp; Role</th>
                <th className="py-3 px-4">Catalog ID</th>
                <th className="py-3 px-4">Transition</th>
                <th className="py-3 px-4">Rationale</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              {auditLogs.map((log) => (
                <tr key={log.id}>
                  <td className="py-3 px-4 font-mono whitespace-nowrap">
                    {log.timestamp.replace("T", " ").slice(0, 19)}
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    <span className="font-medium text-ink">{log.actorName}</span>
                    <span className="block font-mono text-[10px] text-slate-archival">
                      {log.actorRole}
                    </span>
                  </td>
                  <td className="py-3 px-4 font-mono whitespace-nowrap">
                    {log.recordCatalogId}
                  </td>
                  <td className="py-3 px-4 font-mono text-burgundy whitespace-nowrap">
                    {log.previousState} → {log.nextState}
                  </td>
                  <td className="py-3 px-4 text-ink/90">{log.rationale}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}

      {/* Tab 3: Research Backlog */}
      {activeTab === "backlog" ? (
        <div className="space-y-3">
          {backlog.map((item) => (
            <div key={item.id} className="archive-card rounded-sm p-5 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <CatalogIdBadge catalogId={item.catalogId} />
                <VerificationBadge status={item.currentStatus} compact />
              </div>
              <h3 className="font-serif text-base font-bold text-ink">
                {item.topic}
              </h3>
              <p className="text-xs text-slate-archival">{item.notes}</p>
            </div>
          ))}
        </div>
      ) : null}

      {/* Tab 4: Production Security Readiness */}
      {activeTab === "security" ? (
        <div className="archive-surface rounded-sm p-6 space-y-4 text-sm">
          <h2 className="font-serif text-xl font-bold text-ink">
            Production Activation Prerequisites (Phase 8 Gate)
          </h2>
          <ul className="space-y-2 text-xs sm:text-sm text-ink/90 list-disc pl-5">
            <li>
              <strong>Supabase Authentication:</strong> Replace prototype role
              switcher with authenticated JWT sessions tied to{" "}
              <code className="font-mono">public.archive_users</code>.
            </li>
            <li>
              <strong>PostgreSQL Row Level Security (RLS):</strong> Migration{" "}
              <code className="font-mono">
                supabase/migrations/0001_initial_archive_schema.sql
              </code>{" "}
              strictly limits anonymous public reads to{" "}
              <code className="font-mono">workflow_state = &apos;Published&apos;</code>{" "}
              and blocks draft/internal research notes from accidental exposure.
            </li>
            <li>
              <strong>Server-Side Authorization:</strong> All editorial mutations
              execute via Next.js Route Handlers / Server Actions verifying
              session role claims; service-role keys are never imported in client
              bundles.
            </li>
            <li>
              <strong>Cloudflare R2 Upload Security:</strong> Server-generated
              presigned URLs gated by{" "}
              <code className="font-mono">validateArchivalMediaUpload()</code>{" "}
              enforcing MIME allowlist, size caps, and mandatory rights metadata.
            </li>
          </ul>
        </div>
      ) : null}
    </div>
  );
}
