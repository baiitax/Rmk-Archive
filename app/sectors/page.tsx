import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { EditorialPageShell } from "@/components/templates/EditorialPageShell";
import { archiveRepository } from "@/lib/database/repository";
import { SectorExplorer } from "@/components/cinematic/SectorExplorer";
import { toSectorSlug } from "@/lib/archive/slugs";

export const metadata: Metadata = {
  title: "Sector Directory — 19 Active Controlled Policy Sectors",
  description:
    "Explore all 19 active controlled sectors across 234 canonical projects, programmes, and public activities — each assigned one primary sector without double-counting.",
  alternates: { canonical: "/sectors" },
};

export default function SectorsDirectoryPage() {
  const summaries = archiveRepository.getAllSectorSummaries();
  const matrix = archiveRepository.getSectorReconciliation();
  const breakdown = archiveRepository.getCanonicalBreakdown();

  const sectorItems = summaries.map((s) => ({
    slug: s.meta.slug,
    name: s.meta.name,
    description: s.meta.description,
    projectCount: s.recordCount,
    secondaryCount: s.secondaryCount,
    verifiedCount: s.projects.filter((p) => p.verificationStatus === "Verified")
      .length,
  }));

  const totals = matrix.reduce(
    (acc, row) => ({
      firstAdmin: acc.firstAdmin + row.firstAdminCount,
      secondAdmin: acc.secondAdmin + row.secondAdminCount,
      federal: acc.federal + row.federalCount,
      individual: acc.individual + row.individualProjects,
      programmes: acc.programmes + row.programmes,
      policy: acc.policy + row.policyActivities,
      totalUnique: acc.totalUnique + row.totalUnique,
      secondary: acc.secondary + row.secondaryAssociations,
    }),
    {
      firstAdmin: 0,
      secondAdmin: 0,
      federal: 0,
      individual: 0,
      programmes: 0,
      policy: 0,
      totalUnique: 0,
      secondary: 0,
    }
  );

  return (
    <EditorialPageShell
      eyebrow={`Legacy Discovery · Controlled Sector Taxonomy (${summaries.length} Active Sectors)`}
      title="Explore the Legacy by Sector"
      subtitle={`Every one of the ${breakdown.totalUniqueCanonicalRecords} unique canonical public records is assigned a single primary sector based on its principal purpose. Secondary associations are tracked separately so unique counts are never inflated.`}
      breadcrumbs={[
        { label: "Legacy Database", href: "/legacy" },
        { label: "Sector Directory" },
      ]}
      heroImageSrc="/images/archive/kofar-nasarawa-2016.jpg"
      heroImagePosition="50% 44%"
      subNav={[
        { label: "Legacy Database", href: "/legacy" },
        { label: `${summaries.length} Sectors`, href: "/sectors", active: true },
        { label: "Kano 44 LGAs", href: "/locations" },
        { label: "7-Stage Lifecycle", href: "/project-lifecycle" },
      ]}
    >
      <div className="-mx-4 sm:-mx-6 lg:-mx-8">
        <SectorExplorer sectors={sectorItems} showAll />
      </div>

      {/* Live Reconciled Sector Matrix (Workstream B4) */}
      <section
        aria-labelledby="sector-reconciliation-heading"
        className="space-y-4 pt-6"
      >
        <div className="space-y-1">
          <p className="font-mono text-[11px] uppercase tracking-widest text-crimson-deep font-semibold">
            Live Database Reconciliation · Zero Unclassified · Zero Double-Counting
          </p>
          <h2
            id="sector-reconciliation-heading"
            className="font-serif text-2xl sm:text-3xl font-bold text-ink"
          >
            Sector Reconciliation Matrix ({totals.totalUnique} Unique Canonical Records)
          </h2>
          <p className="text-sm text-slate-archival max-w-3xl">
            Primary sector totals strictly sum to {totals.totalUnique} unique
            records ({totals.firstAdmin} First Administration 1999–2003,{" "}
            {totals.secondAdmin} Second Administration 2011–2015,{" "}
            {totals.federal} Federal Ministry of Defence 2003–2007).{" "}
            {breakdown.thematicOverviewCount} thematic multi-project overview
            dossiers and 12 cross-category register references are excluded from
            unique totals.
          </p>
        </div>

        <div className="overflow-x-auto glass-panel rounded-sm">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-parchment/80 border-b border-stone-warm/80 font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-slate-archival">
                <th className="py-3 px-4">Controlled Primary Sector</th>
                <th className="py-3 px-3 text-right">1999–2003</th>
                <th className="py-3 px-3 text-right">2011–2015</th>
                <th className="py-3 px-3 text-right">Fed.</th>
                <th className="py-3 px-3 text-right">Projects</th>
                <th className="py-3 px-3 text-right">Programmes</th>
                <th className="py-3 px-3 text-right">Policy</th>
                <th className="py-3 px-3 text-right text-crimson-deep">
                  Unique Total
                </th>
                <th className="py-3 px-4 text-right">Secondary Links</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-warm/60">
              {matrix.map((row) => (
                <tr key={row.sector} className="hover:bg-parchment/40">
                  <td className="py-2.5 px-4 font-medium text-ink">
                    <Link
                      href={`/sectors/${toSectorSlug(row.sector)}`}
                      className="text-crimson-deep hover:underline"
                    >
                      {row.sector}
                    </Link>
                  </td>
                  <td className="py-2.5 px-3 text-right font-mono tabular-nums">
                    {row.firstAdminCount}
                  </td>
                  <td className="py-2.5 px-3 text-right font-mono tabular-nums">
                    {row.secondAdminCount}
                  </td>
                  <td className="py-2.5 px-3 text-right font-mono tabular-nums">
                    {row.federalCount}
                  </td>
                  <td className="py-2.5 px-3 text-right font-mono tabular-nums">
                    {row.individualProjects}
                  </td>
                  <td className="py-2.5 px-3 text-right font-mono tabular-nums">
                    {row.programmes}
                  </td>
                  <td className="py-2.5 px-3 text-right font-mono tabular-nums">
                    {row.policyActivities}
                  </td>
                  <td className="py-2.5 px-3 text-right font-mono font-bold text-crimson-deep tabular-nums">
                    {row.totalUnique}
                  </td>
                  <td className="py-2.5 px-4 text-right font-mono text-slate-archival tabular-nums">
                    {row.secondaryAssociations}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="bg-parchment/90 border-t-2 border-crimson-deep/40 font-mono font-bold text-ink">
                <td className="py-3 px-4">TOTAL ({matrix.length} Active Sectors)</td>
                <td className="py-3 px-3 text-right tabular-nums">
                  {totals.firstAdmin}
                </td>
                <td className="py-3 px-3 text-right tabular-nums">
                  {totals.secondAdmin}
                </td>
                <td className="py-3 px-3 text-right tabular-nums">
                  {totals.federal}
                </td>
                <td className="py-3 px-3 text-right tabular-nums">
                  {totals.individual}
                </td>
                <td className="py-3 px-3 text-right tabular-nums">
                  {totals.programmes}
                </td>
                <td className="py-3 px-3 text-right tabular-nums">
                  {totals.policy}
                </td>
                <td className="py-3 px-3 text-right text-crimson-deep tabular-nums">
                  {totals.totalUnique}
                </td>
                <td className="py-3 px-4 text-right text-slate-archival tabular-nums">
                  {totals.secondary}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </section>
    </EditorialPageShell>
  );
}
