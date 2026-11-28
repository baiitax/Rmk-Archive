import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EditorialPageShell } from "@/components/templates/EditorialPageShell";
import { SOURCE_TIERS } from "@/lib/archive/constants";
import { archiveRepository } from "@/lib/database/repository";
import { SourceTierBadge } from "@/components/archive/ArchivalBadges";
import type { SourceTier } from "@/types/archive";

export const metadata: Metadata = {
  title: "Six-Tier Source Classification",
  description:
    "Evidentiary hierarchy, methodological limitations, and appropriate archival usage across all six source tiers in The Rabiu Musa Kwankwaso Digital Archive.",
};

const METHODOLOGY_SUBNAV = [
  { label: "Methodology Overview", href: "/methodology" },
  { label: "Source Classification", href: "/methodology/source-classification", active: true },
  { label: "Verification Framework", href: "/methodology/verification" },
  { label: "Editorial Policy", href: "/methodology/editorial-policy" },
  { label: "Copyright & Reuse", href: "/methodology/copyright" },
  { label: "Research Gaps", href: "/research-gaps" },
  { label: "Corrections", href: "/corrections" },
];

export default function SourceClassificationPage() {
  const stats = archiveRepository.getExtendedStatistics();

  return (
    <EditorialPageShell
      eyebrow="Research Methodology · Standard 03 (Page 33)"
      title="Six-Tier Source Classification Framework"
      subtitle="Every source in the Master Source Registry is assigned one of six evidentiary tiers so researchers can weigh primary official records separately from contemporary press, academic studies, oral history, and secondary directories."
      breadcrumbs={[
        { label: "Research Methodology", href: "/methodology" },
        { label: "Source Classification" },
      ]}
      subNav={METHODOLOGY_SUBNAV}
      ambient
    >
      <div className="space-y-4">
        {([1, 2, 3, 4, 5, 6] as SourceTier[]).map((tier) => {
          const meta = SOURCE_TIERS[tier];
          const count = stats.bySourceTier[tier] ?? 0;
          return (
            <article
              key={tier}
              className="glass-panel rounded-sm p-6 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-stone-warm/60">
                <div className="space-y-1">
                  <SourceTierBadge tier={tier} compact={false} />
                  <h2 className="font-serif text-xl font-bold text-ink">
                    {meta.labelEn}
                  </h2>
                  <p className="font-mono text-xs text-slate-archival">
                    Hausa: {meta.labelHa}
                  </p>
                </div>
                <span className="font-mono text-xs px-3 py-1 rounded-sm bg-parchment/80 border border-stone-warm/70 text-ink">
                  {count} {count === 1 ? "source" : "sources"} indexed
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-sm">
                <div className="space-y-1">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-crimson-deep font-semibold">
                    Evidentiary Value
                  </p>
                  <p className="text-slate-archival leading-relaxed">
                    {meta.evidentiaryValue}
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-ochre font-semibold">
                    Known Limitations
                  </p>
                  <p className="text-slate-archival leading-relaxed">
                    {meta.limitations}
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-olive font-semibold">
                    Appropriate Archival Use
                  </p>
                  <p className="text-slate-archival leading-relaxed">
                    {meta.appropriateUse}
                  </p>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="pt-2">
        <Link
          href="/library?tab=sources"
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-sm bg-crimson-deep text-gallery-white text-xs font-medium hover:bg-crimson-obsidian"
        >
          <span>Inspect Master Source Registry ({stats.metrics.sourceRecordsCount} Sources)</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
      </div>
    </EditorialPageShell>
  );
}
