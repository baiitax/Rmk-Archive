import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, GitBranch } from "lucide-react";
import { INITIAL_EDITORIAL_QUEUE } from "@/data/admin";

export const metadata: Metadata = {
  title: "Editorial Workflow Pipeline",
};

const PRIMARY_PIPELINE = [
  {
    state: "Draft",
    owner: "Researcher",
    rule: "Initial structured entry with date precision, geography, and institutional context.",
  },
  {
    state: "Research Review",
    owner: "Researcher / Desk Lead",
    rule: "Cross-checks chronology, project lifecycle stage evidence, and primary archive leads.",
  },
  {
    state: "Citation Review",
    owner: "Editor",
    rule: "Audits source tier (1–6), citation independence, copyright status, and neutral tone.",
  },
  {
    state: "Editorial Approval",
    owner: "Editor → Chief Archivist",
    rule: "Confirms citation gating (>=1 valid citation) and contested-issue balance.",
  },
  {
    state: "Published",
    owner: "Chief Archivist Only",
    rule: "Visible on the public archive with permanent Catalog ID and immutable audit entry.",
  },
] as const;

const EXCEPTION_STATES = [
  { state: "Revision Requested", desc: "Returned to Researcher with explicit source or date-precision feedback." },
  { state: "Rejected", desc: "Failed evidentiary standards or contradicted by primary records; retained in internal audit trail only." },
  { state: "Superseded", desc: "Replaced by newly verified primary documentation with transparent historiographical linkage." },
  { state: "Archived", desc: "Retired from active display while preserving historical audit integrity." },
];

export default function AdminWorkflowPage() {
  const countsByState = new Map<string, number>();
  for (const item of INITIAL_EDITORIAL_QUEUE) {
    countsByState.set(
      item.workflowState,
      (countsByState.get(item.workflowState) ?? 0) + 1
    );
  }

  return (
    <div className="space-y-8">
      <header className="pb-4 border-b border-stone-warm/70 space-y-1">
        <p className="font-mono text-[11px] uppercase tracking-widest text-crimson-deep font-semibold">
          Admin Group B · Publication Governance (Page 59)
        </p>
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-ink flex items-center gap-2">
          <GitBranch className="w-6 h-6 text-crimson-deep" aria-hidden="true" />
          <span>Editorial Publication Workflow</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-archival max-w-3xl">
          Enforced five-stage publication pipeline plus four governance exception
          states preventing unverified or uncited records from entering the
          public catalog.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="font-serif text-xl font-bold text-ink">
          Primary Publication Pipeline
        </h2>
        <ol className="grid grid-cols-1 md:grid-cols-5 gap-3">
          {PRIMARY_PIPELINE.map((stage, idx) => (
            <li
              key={stage.state}
              className="bg-gallery-white border border-stone-warm/80 rounded-sm p-4 flex flex-col justify-between space-y-3"
            >
              <div className="space-y-1.5">
                <span className="font-mono text-[10px] uppercase tracking-wider text-crimson-deep font-semibold">
                  Stage 0{idx + 1} · {stage.owner}
                </span>
                <h3 className="font-serif text-base font-bold text-ink">
                  {stage.state}
                </h3>
                <p className="text-xs text-slate-archival leading-relaxed">
                  {stage.rule}
                </p>
              </div>
              <p className="pt-2 border-t border-stone-warm/50 font-mono text-xs text-ink">
                Queue items: <strong>{countsByState.get(stage.state) ?? 0}</strong>
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section className="space-y-3">
        <h2 className="font-serif text-xl font-bold text-ink">
          Governance Exception States
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {EXCEPTION_STATES.map((ex) => (
            <article
              key={ex.state}
              className="bg-gallery-white border border-stone-warm/80 rounded-sm p-4 space-y-1.5"
            >
              <h3 className="font-mono text-xs font-semibold uppercase text-crimson-deep">
                {ex.state}
              </h3>
              <p className="text-xs text-slate-archival leading-relaxed">
                {ex.desc}
              </p>
            </article>
          ))}
        </div>
      </section>

      <div className="flex flex-wrap gap-3">
        <Link
          href="/admin/review-queue"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-crimson-deep text-gallery-white text-xs font-medium hover:bg-crimson-obsidian"
        >
          <span>Open Editorial Review Queue</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
        <Link
          href="/admin/research-queue"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm glass-pill text-xs font-medium"
        >
          <span>Open Research Queue</span>
        </Link>
      </div>
    </div>
  );
}
