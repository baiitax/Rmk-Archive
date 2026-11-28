"use client";

import React, { useMemo, useState } from "react";
import { AlertTriangle, CheckCircle2, ShieldAlert, Users } from "lucide-react";
import type { MasterProjectRegisterDataset } from "@/types/master-register";

export function RegisterProgrammesTab({
  dataset,
}: {
  dataset: MasterProjectRegisterDataset;
}) {
  const [adminFilter, setAdminFilter] = useState<"ALL" | "ADMIN_A" | "ADMIN_B">(
    "ALL"
  );

  const items = useMemo(() => {
    return dataset.programmesAndBeneficiaries.filter(
      (item) =>
        adminFilter === "ALL" || item.administrationCode === adminFilter
    );
  }, [dataset.programmesAndBeneficiaries, adminFilter]);

  return (
    <div className="space-y-6">
      <section className="glass-panel rounded-sm p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3 border border-ink/10">
        <div className="space-y-1">
          <p className="font-mono text-[11px] uppercase tracking-wider text-crimson-deep">
            Part IV · Programmes, Social Investments &amp; Verified Beneficiary
            Records
          </p>
          <p className="text-xs sm:text-sm text-slate-archival">
            16 flagship statewide programmes audited separately across
            Administration A (4) and Administration B (12).
          </p>
        </div>

        <div className="inline-flex items-center gap-1.5">
          {(
            [
              { id: "ALL", label: "All (16)" },
              { id: "ADMIN_A", label: "Admin A (4)" },
              { id: "ADMIN_B", label: "Admin B (12)" },
            ] as const
          ).map((opt) => (
            <button
              key={opt.id}
              type="button"
              aria-pressed={adminFilter === opt.id}
              onClick={() => setAdminFilter(opt.id)}
              className={`px-3 py-1.5 rounded-sm text-xs font-medium border transition-colors ${
                adminFilter === opt.id
                  ? "bg-crimson-deep text-gallery-white border-crimson-deep"
                  : "bg-gallery-white text-ink border-ink/15 hover:border-crimson-deep/40"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {items.map((item) => {
          const isAdminA = item.administrationCode === "ADMIN_A";
          const corroborated = item.verificationStatus
            .toLowerCase()
            .includes("corroborated");
          return (
            <article
              key={item.id}
              className="glass-panel rounded-sm p-5 border border-ink/12 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-semibold text-crimson-deep">
                    {item.id}
                  </span>
                  <span
                    className={`font-mono text-[10px] px-2 py-0.5 rounded-[2px] ${
                      isAdminA
                        ? "bg-amber-900/15 text-amber-950"
                        : "bg-crimson-deep/12 text-crimson-deep"
                    }`}
                  >
                    {item.adminAndDatesRaw}
                  </span>
                </div>
                <span
                  className={`inline-flex items-center gap-1 font-mono text-[10px] px-2 py-0.5 rounded-[2px] ${
                    corroborated
                      ? "bg-emerald-900/10 text-emerald-900 border border-emerald-700/25"
                      : "bg-amber-900/10 text-amber-950 border border-amber-700/25"
                  }`}
                >
                  <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                  <span>{item.verificationStatus}</span>
                </span>
              </div>

              <h3 className="font-display text-lg font-semibold text-ink leading-snug">
                {item.programmeName}
              </h3>

              <p className="text-xs sm:text-sm text-ink/85 leading-relaxed">
                {item.verifiedOutputsAndBeneficiaries}
              </p>

              <div className="flex items-center justify-between pt-2 border-t border-ink/10 font-mono text-[11px] text-slate-archival">
                <span className="inline-flex items-center gap-1">
                  <Users className="w-3.5 h-3.5 text-crimson-deep" aria-hidden="true" />
                  <span>Period: {item.dates}</span>
                </span>
                <span>Register p. {item.sourcePage}</span>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

export function RegisterFinancialTab({
  dataset,
}: {
  dataset: MasterProjectRegisterDataset;
}) {
  return (
    <div className="space-y-6">
      {/* Mandatory Non-Additive Accounting Safeguard Banner */}
      <section
        role="note"
        aria-label="Non-Additive Accounting Safeguard"
        className="rounded-sm surface-burgundy-cinema text-white border-l-4 border-brand-primary p-5 sm:p-6 space-y-2.5 shadow-sm"
      >
        <div className="flex items-center gap-2 text-brand-light font-mono text-xs uppercase tracking-wider font-semibold">
          <ShieldAlert className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Mandatory Non-Additive Financial Accounting Safeguard</span>
        </div>
        <p className="text-sm sm:text-base text-gallery-white leading-relaxed font-medium">
          {dataset.financialRegister.accountingSafeguard}
        </p>
        <p className="text-xs text-white/75 leading-relaxed">
          Each row below preserves the exact reported currency figure, fiscal
          year, figure classification (statutory budget, cumulative expenditure,
          contract sum, DMO debt stock, or disputed liability), and documentary
          verification status without cross-category summation.
        </p>
      </section>

      {/* Financial Register Table */}
      <div className="rounded-sm border border-ink/12 bg-gallery-white overflow-x-auto shadow-sm">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="bg-charcoal text-white text-[11px] font-mono uppercase tracking-wider">
              <th className="py-3 px-4 w-24">ID</th>
              <th className="py-3 px-4">Project or Fiscal Item</th>
              <th className="py-3 px-4 w-36">Admin / FY</th>
              <th className="py-3 px-4 w-56">Reported Amount</th>
              <th className="py-3 px-4">Figure Type &amp; Context</th>
              <th className="py-3 px-4 w-44">Verification Status</th>
              <th className="py-3 px-4 w-16 text-right">Page</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink/10">
            {dataset.financialRegister.items.map((item) => {
              const isDisputed = item.verificationStatus
                .toLowerCase()
                .includes("disputed");
              return (
                <tr
                  key={item.id}
                  className="hover:bg-parchment/45 transition-colors align-top"
                >
                  <td className="py-3.5 px-4 font-mono text-xs font-semibold text-crimson-deep whitespace-nowrap">
                    {item.id}
                  </td>
                  <td className="py-3.5 px-4 font-medium text-ink">
                    {item.projectOrFiscalItem}
                  </td>
                  <td className="py-3.5 px-4 font-mono text-xs text-slate-archival whitespace-nowrap">
                    {item.administrationAndFY}
                  </td>
                  <td className="py-3.5 px-4 font-mono text-xs font-semibold text-crimson-obsidian">
                    <span className="bg-brand-light px-2 py-0.5 rounded-[2px] inline-block">
                      {item.reportedAmount}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-xs text-ink/85 leading-relaxed">
                    {item.figureType}
                  </td>
                  <td className="py-3.5 px-4 text-xs">
                    <span
                      className={`inline-flex items-center gap-1 font-mono text-[10px] px-2 py-0.5 rounded-[2px] ${
                        isDisputed
                          ? "bg-red-900/15 text-red-900 border border-red-700/30"
                          : "bg-ink/8 text-ink"
                      }`}
                    >
                      {isDisputed && (
                        <AlertTriangle className="w-3 h-3" aria-hidden="true" />
                      )}
                      <span>{item.verificationStatus}</span>
                    </span>
                  </td>
                  <td className="py-3.5 px-4 font-mono text-xs text-slate-archival text-right">
                    p. {item.sourcePage}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
