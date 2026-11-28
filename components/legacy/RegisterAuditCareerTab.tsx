"use client";

import React from "react";
import {
  AlertTriangle,
  Archive,
  Briefcase,
  CheckCircle2,
  ClipboardCheck,
  Scale,
} from "lucide-react";
import type { MasterProjectRegisterDataset } from "@/types/master-register";

export function RegisterAuditCareerTab({
  dataset,
}: {
  dataset: MasterProjectRegisterDataset;
}) {
  return (
    <div className="space-y-10">
      {/* 1. Present-Day Development Value Assessment */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2 border-b border-ink/12 pb-3">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-crimson-deep">
              Part VII · Present-Day Development Value Assessment
            </p>
            <h2 className="font-display text-2xl font-semibold text-ink">
              Long-Term Institutional &amp; Infrastructure Durability
            </h2>
          </div>
          <span className="font-mono text-xs px-2.5 py-1 rounded-sm bg-ink/8 text-ink">
            Assessment Date:{" "}
            {dataset.presentDayDevelopmentValueAssessment.assessmentDate}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {dataset.presentDayDevelopmentValueAssessment.themes.map(
            (item, idx) => (
              <article
                key={item.theme}
                className="rounded-sm surface-cinema text-white border border-brand-primary/40 p-5 space-y-2.5"
              >
                <div className="flex items-center gap-2 font-mono text-[11px] text-brand-light uppercase tracking-wider">
                  <Scale className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Assessment Theme 0{idx + 1}</span>
                </div>
                <h3 className="font-display text-lg font-semibold text-gallery-white">
                  {item.theme}
                </h3>
                <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
                  {item.assessment}
                </p>
              </article>
            )
          )}
        </div>
      </section>

      {/* 2. Provisional, Disputed Records & Priority Unavailable Archives */}
      <section className="space-y-4">
        <div className="border-b border-ink/12 pb-3">
          <p className="font-mono text-[11px] uppercase tracking-wider text-crimson-deep">
            Part VIII · Deliverable 8 — Transparency &amp; Evidentiary Controls
          </p>
          <h2 className="font-display text-2xl font-semibold text-ink">
            Provisional, Disputed Records &amp; Archival Gaps (9 Records)
          </h2>
        </div>

        <div className="rounded-sm border border-ink/12 bg-gallery-white overflow-x-auto shadow-sm">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-brand-dark text-white text-[11px] font-mono uppercase tracking-wider">
                <th className="py-3 px-4 w-24">ID</th>
                <th className="py-3 px-4 w-64">Disputed or Uncertain Item</th>
                <th className="py-3 px-4">
                  Nature of Conflict or Uncertainty
                </th>
                <th className="py-3 px-4 w-64">Required Verification</th>
                <th className="py-3 px-4 w-16 text-right">Page</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink/10">
              {dataset.provisionalDisputedRecordsAndGaps.records.map((rec) => (
                <tr
                  key={rec.id}
                  className="hover:bg-parchment/45 transition-colors align-top"
                >
                  <td className="py-3 px-4 font-mono text-xs font-semibold text-crimson-deep whitespace-nowrap">
                    <span className="inline-flex items-center gap-1">
                      <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                      {rec.id}
                    </span>
                  </td>
                  <td className="py-3 px-4 font-medium text-ink">
                    {rec.disputedOrUncertainItem}
                  </td>
                  <td className="py-3 px-4 text-xs sm:text-sm text-ink/85 leading-relaxed">
                    {rec.natureOfConflictOrUncertainty}
                  </td>
                  <td className="py-3 px-4 text-xs text-slate-archival leading-relaxed">
                    {rec.requiredVerification}
                  </td>
                  <td className="py-3 px-4 font-mono text-xs text-slate-archival text-right">
                    p. {rec.sourcePage}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* 5 Priority Unavailable Physical Archives */}
        <div className="glass-panel rounded-sm p-5 border border-ink/12 space-y-3">
          <h3 className="font-display text-lg font-semibold text-ink flex items-center gap-2">
            <Archive className="w-4 h-4 text-crimson-deep" aria-hidden="true" />
            <span>Priority Unavailable Physical Archives (5 Target Holdings)</span>
          </h3>
          <ol className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs sm:text-sm text-ink/90">
            {dataset.provisionalDisputedRecordsAndGaps.priorityUnavailableArchives.map(
              (arch, idx) => (
                <li
                  key={arch}
                  className="flex items-start gap-2.5 rounded-sm bg-gallery-white/80 border border-ink/10 p-3"
                >
                  <span className="font-mono text-xs font-semibold text-crimson-deep">
                    0{idx + 1}.
                  </span>
                  <span>{arch}</span>
                </li>
              )
            )}
          </ol>
        </div>
      </section>

      {/* 3. Historical Public Career Register (10 Roles) */}
      <section className="space-y-4">
        <div className="border-b border-ink/12 pb-3">
          <p className="font-mono text-[11px] uppercase tracking-wider text-crimson-deep">
            Part VI · Complete Public Service Chronology (1975–2026)
          </p>
          <h2 className="font-display text-2xl font-semibold text-ink flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-crimson-deep" aria-hidden="true" />
            <span>Historical Public Career Register (10 Roles)</span>
          </h2>
        </div>

        <div className="rounded-sm border border-ink/12 bg-gallery-white overflow-x-auto shadow-sm">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-charcoal text-white text-[11px] font-mono uppercase tracking-wider">
                <th className="py-3 px-4 w-24">ID</th>
                <th className="py-3 px-4 w-64">Office or Public Role</th>
                <th className="py-3 px-4 w-44">Exact Dates</th>
                <th className="py-3 px-4 w-52">Jurisdiction</th>
                <th className="py-3 px-4">
                  Key Responsibilities &amp; Documentary Record
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink/10">
              {dataset.historicalCareerRegister.map((role) => (
                <tr
                  key={role.id}
                  className="hover:bg-parchment/45 transition-colors align-top"
                >
                  <td className="py-3 px-4 font-mono text-xs font-semibold text-crimson-deep whitespace-nowrap">
                    {role.id}
                  </td>
                  <td className="py-3 px-4 font-medium text-ink">
                    {role.officeOrPublicRole}
                  </td>
                  <td className="py-3 px-4 font-mono text-xs text-ink/90 whitespace-nowrap">
                    {role.exactDates}
                  </td>
                  <td className="py-3 px-4 text-xs text-slate-archival">
                    {role.jurisdiction}
                  </td>
                  <td className="py-3 px-4 text-xs sm:text-sm text-ink/85 leading-relaxed">
                    {role.keyResponsibilitiesAndDocumentaryRecord}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 4. Quality Control Audit & Dataset Reconciliation */}
      <section className="space-y-4">
        <div className="border-b border-ink/12 pb-3">
          <p className="font-mono text-[11px] uppercase tracking-wider text-crimson-deep">
            Part IX · Pre-Publication Verification &amp; Reconciliation
          </p>
          <h2 className="font-display text-2xl font-semibold text-ink flex items-center gap-2">
            <ClipboardCheck
              className="w-5 h-5 text-crimson-deep"
              aria-hidden="true"
            />
            <span>Quality Control Audit (17 Checks Passed · 8 Metrics)</span>
          </h2>
        </div>

        <div className="rounded-sm bg-emerald-950/95 text-gallery-white border border-emerald-500/30 p-5 flex items-start gap-3">
          <CheckCircle2
            className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
            {dataset.qualityControlAudit.summary}
          </p>
        </div>

        <div className="rounded-sm border border-ink/12 bg-gallery-white overflow-x-auto shadow-sm">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-charcoal text-white text-[11px] font-mono uppercase tracking-wider">
                <th className="py-3 px-4">Dataset Metric</th>
                <th className="py-3 px-4 w-44">Total Table Rows (A + B)</th>
                <th className="py-3 px-4 w-44">Deduplicated Unique Total</th>
                <th className="py-3 px-4">Audit Reconciliation Notes</th>
                <th className="py-3 px-4 w-16 text-right">Page</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink/10">
              {dataset.qualityControlAudit.metrics.map((metric) => (
                <tr
                  key={metric.datasetMetric}
                  className="hover:bg-parchment/45 transition-colors align-top"
                >
                  <td className="py-3 px-4 font-medium text-ink">
                    {metric.datasetMetric}
                  </td>
                  <td className="py-3 px-4 font-mono text-xs text-ink font-semibold">
                    {metric.totalTableRowsAPlusB}
                  </td>
                  <td className="py-3 px-4 font-mono text-xs text-crimson-deep font-semibold">
                    {metric.deduplicatedUniqueTotal}
                  </td>
                  <td className="py-3 px-4 text-xs sm:text-sm text-ink/85 leading-relaxed">
                    {metric.auditReconciliationNotes}
                  </td>
                  <td className="py-3 px-4 font-mono text-xs text-slate-archival text-right">
                    p. {metric.sourcePage}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
