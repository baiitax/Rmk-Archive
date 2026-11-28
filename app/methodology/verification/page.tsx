import React from "react";
import type { Metadata } from "next";
import { EditorialPageShell } from "@/components/templates/EditorialPageShell";
import { VERIFICATION_STATUSES } from "@/lib/archive/constants";
import { archiveRepository } from "@/lib/database/repository";
import { VerificationBadge } from "@/components/archive/ArchivalBadges";
import type { VerificationStatus } from "@/types/archive";

export const metadata: Metadata = {
  title: "Verification Framework — Eight Archival Statuses",
  description:
    "Definitions and citation gating rules for all eight verification statuses used across The Rabiu Musa Kwankwaso Digital Archive.",
};

const METHODOLOGY_SUBNAV = [
  { label: "Methodology Overview", href: "/methodology" },
  { label: "Source Classification", href: "/methodology/source-classification" },
  { label: "Verification Framework", href: "/methodology/verification", active: true },
  { label: "Editorial Policy", href: "/methodology/editorial-policy" },
  { label: "Copyright & Reuse", href: "/methodology/copyright" },
  { label: "Research Gaps", href: "/research-gaps" },
  { label: "Corrections", href: "/corrections" },
];

export default function VerificationFrameworkPage() {
  const stats = archiveRepository.getExtendedStatistics();

  return (
    <EditorialPageShell
      eyebrow="Research Methodology · Standard 02 (Page 34)"
      title="Archival Verification Framework"
      subtitle="Every published record carries an explicit verification status badge so readers immediately see what is verified by authoritative records, what remains partially corroborated, what is pending primary gazettes, and what is contested."
      breadcrumbs={[
        { label: "Research Methodology", href: "/methodology" },
        { label: "Verification Framework" },
      ]}
      subNav={METHODOLOGY_SUBNAV}
      ambient
    >
      <section className="glass-crimson rounded-sm p-6 space-y-2">
        <p className="font-mono text-[11px] uppercase tracking-widest text-[#F5C2C2]">
          Mandatory Citation-Gating Rule
        </p>
        <p className="text-sm text-gallery-white/90 leading-relaxed max-w-3xl">
          No archival record may be promoted to <strong>Verified</strong>{" "}
          without at least one traceable Tier 1–3 citation directly supporting
          its core claim and editorial sign-off. Secondary Tier 6 biographical
          directories can establish preliminary leads only (
          <em>Pending Primary Source Verification</em>).
        </p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {(Object.keys(VERIFICATION_STATUSES) as VerificationStatus[]).map(
          (status) => {
            const meta = VERIFICATION_STATUSES[status];
            const count = stats.byVerificationStatus[status] ?? 0;
            return (
              <article
                key={status}
                className="glass-panel rounded-sm p-5 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-stone-warm/60">
                  <VerificationBadge status={status} compact={false} />
                  <span className="font-mono text-xs text-slate-archival">
                    {count} published
                  </span>
                </div>
                <p className="text-sm text-ink leading-relaxed">
                  {meta.definitionEn}
                </p>
                <p className="text-xs text-slate-archival leading-relaxed border-t border-stone-warm/50 pt-2">
                  <strong>Hausa ({meta.labelHa}):</strong> {meta.definitionHa}
                </p>
              </article>
            );
          }
        )}
      </div>
    </EditorialPageShell>
  );
}
