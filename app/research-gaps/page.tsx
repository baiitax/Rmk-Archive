import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, HelpCircle, Search } from "lucide-react";
import { EditorialPageShell } from "@/components/templates/EditorialPageShell";
import { archiveRepository } from "@/lib/database/repository";
import {
  CatalogIdBadge,
  VerificationBadge,
} from "@/components/archive/ArchivalBadges";

export const metadata: Metadata = {
  title: "Public Research Gaps & Evidentiary Backlog",
  description:
    "Transparent public registry of missing primary gazettes, unverified dates, pending audited financials, and incomplete geographic coverage in the archive.",
};

export default function ResearchGapsPage() {
  const backlog = archiveRepository.getResearchBacklog();
  const stats = archiveRepository.getExtendedStatistics();
  const erasById = new Map(archiveRepository.getEras().map((e) => [e.id, e]));

  return (
    <EditorialPageShell
      eyebrow="Editorial Transparency · Open Research Backlog (Page 37)"
      title="Public Research Gaps"
      subtitle="An honest historical archive discloses what it has not yet verified. Below are publicly approved research gaps requiring primary official gazettes, audited financial statements, Hansard volumes, or LGA-level site records."
      breadcrumbs={[
        { label: "Research Methodology", href: "/methodology" },
        { label: "Research Gaps" },
      ]}
      ambient
      subNav={[
        { label: "Methodology", href: "/methodology" },
        { label: "Research Gaps", href: "/research-gaps", active: true },
        { label: "Corrections", href: "/corrections" },
        { label: "Statistics", href: "/statistics" },
        { label: "Submit Evidence", href: "/contribute" },
      ]}
    >
      {/* Dimensions of Known Gaps */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {[
          {
            title: "Missing Primary Official Documents",
            detail: `${backlog.length} priority dossiers awaiting Tier 1 gazettes, enabling laws, and National Assembly Hansard.`,
          },
          {
            title: "Incomplete Single-LGA Coverage",
            detail: `${stats.totalKanoLgas - stats.representedLgas.length} of 44 Kano LGAs currently await verified single-LGA project documentation.`,
          },
          {
            title: "Pending Primary Source Records",
            detail: `${stats.metrics.pendingPrimaryCount} published records carry 'Pending Primary Source Verification' or review flags.`,
          },
        ].map((box) => (
          <div key={box.title} className="glass-panel rounded-sm p-5 space-y-1.5">
            <h2 className="font-serif text-base font-bold text-ink">
              {box.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-archival leading-relaxed">
              {box.detail}
            </p>
          </div>
        ))}
      </section>

      {/* Publicly Disclosed Research Backlog Items */}
      <section className="space-y-4">
        <h2 className="font-serif text-2xl font-bold text-ink flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-crimson-deep" aria-hidden="true" />
          <span>Approved Public Research Backlog ({backlog.length} Dossiers)</span>
        </h2>

        <div className="space-y-4">
          {backlog.map((item) => {
            const era = item.eraId ? erasById.get(item.eraId) : undefined;
            return (
              <article key={item.id} className="glass-panel rounded-sm p-6 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <CatalogIdBadge catalogId={item.catalogId} />
                    <span
                      className={`font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-sm border ${
                        item.priority === "High"
                          ? "bg-crimson-deep/10 text-crimson-deep border-crimson/30 font-semibold"
                          : "bg-parchment text-ink border-stone-warm/70"
                      }`}
                    >
                      {item.priority} Priority
                    </span>
                    {era ? (
                      <Link
                        href={`/eras/${era.slug}`}
                        className="font-mono text-[11px] text-slate-archival hover:text-crimson-deep hover:underline"
                      >
                        Era {era.eraNumber}: {era.title}
                      </Link>
                    ) : null}
                  </div>
                  <VerificationBadge status={item.currentStatus} compact />
                </div>

                <h3 className="font-serif text-xl font-bold text-ink">
                  {item.topic}
                </h3>

                <p className="text-sm text-slate-archival leading-relaxed">
                  {item.notes}
                </p>

                <div className="pt-2 space-y-1.5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-crimson-deep font-semibold">
                    Primary Sources Needed to Close This Gap
                  </p>
                  <ul className="list-disc pl-5 text-xs sm:text-sm text-ink space-y-1">
                    {item.neededPrimarySources.map((src, idx) => (
                      <li key={idx}>{src}</li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 border-t border-stone-warm/60">
                  <Link
                    href={`/contribute?catalogId=${encodeURIComponent(item.catalogId)}`}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-crimson-deep hover:underline"
                  >
                    <Search className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Contribute Primary Source for {item.catalogId}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </EditorialPageShell>
  );
}
