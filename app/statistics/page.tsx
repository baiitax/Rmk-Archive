import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { AlertCircle, ArrowRight, BarChart3, MapPin } from "lucide-react";
import { EditorialPageShell } from "@/components/templates/EditorialPageShell";
import { archiveRepository } from "@/lib/database/repository";
import { SOURCE_TIERS, VERIFICATION_STATUSES } from "@/lib/archive/constants";
import type { SourceTier, VerificationStatus } from "@/types/archive";

export const metadata: Metadata = {
  title: "Archive Statistics & Coverage Transparency",
  description:
    "Live data-driven coverage telemetry for The Rabiu Musa Kwankwaso Digital Archive across eras, projects, timeline events, documents, source tiers, and Kano State's 44 LGAs.",
};

export default function StatisticsPage() {
  const stats = archiveRepository.getExtendedStatistics();
  const { metrics } = stats;

  const headlineCards = [
    { label: "Published Cataloged Records", value: metrics.catalogedRecordsTotal, href: "/search" },
    { label: "Formal Public-Service Eras", value: metrics.formalOfficesErasCount, href: "/eras" },
    { label: "Chronological Timeline Events", value: metrics.timelineEventsCount, href: "/timeline" },
    { label: "Documented Legacy Projects", value: metrics.publishedProjectsCount, href: "/legacy" },
    { label: "Library Documents & Speeches", value: metrics.documentsCount, href: "/library" },
    { label: "Master Source Registry Entries", value: metrics.sourceRecordsCount, href: "/library?tab=sources" },
    { label: "Authenticated Media Assets", value: stats.mediaCount, href: "/visual-archive" },
    { label: "Logged Research Gaps", value: stats.backlogCount, href: "/research-gaps" },
  ];

  const totalTierSources = Object.values(stats.bySourceTier).reduce((a, b) => a + b, 0) || 1;
  const totalStatusRecords =
    Object.values(stats.byVerificationStatus).reduce((a, b) => a + b, 0) || 1;

  return (
    <EditorialPageShell
      eyebrow="Transparent Coverage Telemetry · Live Repository Metrics"
      title="Archive Statistics & Documentation Coverage"
      subtitle="All figures below are dynamically computed from published records in the shared archive repository. Zero counts are hardcoded."
      breadcrumbs={[{ label: "Archive Statistics" }]}
      ambient
      subNav={[
        { label: "About", href: "/about" },
        { label: "Statistics", href: "/statistics", active: true },
        { label: "Research Gaps", href: "/research-gaps" },
        { label: "Locations (44 LGAs)", href: "/locations" },
        { label: "Sectors", href: "/sectors" },
      ]}
    >
      {/* Mandatory Coverage Scope Disclaimer */}
      <aside className="bg-brand-light/70 border border-brand-primary/20 rounded-sm p-4 sm:p-5 flex items-start gap-3">
        <AlertCircle className="w-5 h-5 text-ochre shrink-0 mt-0.5" aria-hidden="true" />
        <div className="text-xs sm:text-sm text-ink space-y-1">
          <p className="font-semibold text-ochre">
            Important Interpretation Notice: Documented Coverage Only
          </p>
          <p className="text-slate-archival leading-relaxed">
            These statistics measure <strong>current archive coverage</strong>{" "}
            (records cataloged, cited, and published to date),{" "}
            <strong>not</strong> the total historical number of projects,
            speeches, policies, or activities undertaken across any
            administration. Items lacking primary documentation remain in the{" "}
            <Link href="/research-gaps" className="text-crimson-deep underline">
              Public Research Gaps Registry
            </Link>
            .
          </p>
        </div>
      </aside>

      {/* Headline Metrics Grid */}
      <section aria-label="Core archive counts" className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {headlineCards.map((card) => (
          <Link
            key={card.label}
            href={card.href}
            className="glass-panel glass-panel--interactive rounded-sm p-5 space-y-1.5"
          >
            <p className="font-serif text-3xl sm:text-4xl font-bold text-crimson-deep">
              {card.value}
            </p>
            <p className="text-xs font-mono uppercase tracking-wider text-slate-archival">
              {card.label}
            </p>
          </Link>
        ))}
      </section>

      {/* Verification Status & Source Tier Breakdowns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="glass-panel rounded-sm p-6 space-y-4">
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-stone-warm/65">
            <h2 className="font-serif text-xl font-bold text-ink flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-crimson-deep" aria-hidden="true" />
              <span>Records by Verification Status</span>
            </h2>
            <Link
              href="/methodology/verification"
              className="font-mono text-xs text-crimson-deep hover:underline"
            >
              Definitions
            </Link>
          </div>
          <ul className="space-y-3">
            {(Object.keys(VERIFICATION_STATUSES) as VerificationStatus[]).map(
              (status) => {
                const count = stats.byVerificationStatus[status] ?? 0;
                const pct = Math.round((count / totalStatusRecords) * 100);
                return (
                  <li key={status} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-ink">{status}</span>
                      <span className="font-mono text-slate-archival">
                        {count} ({pct}%)
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-parchment overflow-hidden">
                      <div
                        className="h-full bg-crimson-deep rounded-full"
                        style={{ width: `${Math.max(count > 0 ? 4 : 0, pct)}%` }}
                      />
                    </div>
                  </li>
                );
              }
            )}
          </ul>
        </section>

        <section className="glass-panel rounded-sm p-6 space-y-4">
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-stone-warm/65">
            <h2 className="font-serif text-xl font-bold text-ink">
              Master Sources by Six-Tier Classification
            </h2>
            <Link
              href="/methodology/source-classification"
              className="font-mono text-xs text-crimson-deep hover:underline"
            >
              Tier Rules
            </Link>
          </div>
          <ul className="space-y-3">
            {([1, 2, 3, 4, 5, 6] as SourceTier[]).map((tier) => {
              const count = stats.bySourceTier[tier] ?? 0;
              const pct = Math.round((count / totalTierSources) * 100);
              return (
                <li key={tier} className="space-y-1">
                  <div className="flex items-center justify-between text-xs gap-2">
                    <span className="font-medium text-ink truncate">
                      {SOURCE_TIERS[tier].labelEn}
                    </span>
                    <span className="font-mono text-slate-archival shrink-0">
                      {count} ({pct}%)
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-parchment overflow-hidden">
                    <div
                      className="h-full bg-gold-accessible rounded-full"
                      style={{ width: `${Math.max(count > 0 ? 4 : 0, pct)}%` }}
                    />
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      </div>

      {/* Canonical Register & Completeness Reconciliation */}
      <section className="glass-panel rounded-sm p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-stone-warm/65">
          <h2 className="font-serif text-xl font-bold text-ink">
            Canonical Public Records Reconciliation ({stats.canonicalBreakdown.totalUniqueCanonicalRecords} Unique Records)
          </h2>
          <Link
            href="/sectors#sector-reconciliation-heading"
            className="font-mono text-xs text-crimson-deep hover:underline"
          >
            Full Sector Matrix
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3 text-xs">
          {[
            { label: "First Admin (1999–2003)", value: stats.canonicalBreakdown.byAdmin.ADMIN_A },
            { label: "Second Admin (2011–2015)", value: stats.canonicalBreakdown.byAdmin.ADMIN_B },
            { label: "Federal Defence (2003–2007)", value: stats.canonicalBreakdown.byAdmin.FEDERAL_MOD },
            { label: "Individual Projects", value: stats.canonicalBreakdown.byRecordType.individualProjects },
            { label: "Programmes", value: stats.canonicalBreakdown.byRecordType.programmes },
            { label: "Policy & Institutional", value: stats.canonicalBreakdown.byRecordType.policyActivities },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-sm bg-gallery-white/80 border border-stone-warm/70 p-3 space-y-0.5"
            >
              <p className="font-serif text-2xl font-bold text-crimson-deep tabular-nums">
                {item.value}
              </p>
              <p className="font-mono text-[10px] uppercase tracking-wider text-slate-archival">
                {item.label}
              </p>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs pt-1">
          {[
            { label: "Complete (9/9 + Verified)", value: stats.canonicalBreakdown.byCompleteness.complete },
            { label: "Partially Documented", value: stats.canonicalBreakdown.byCompleteness.partiallyDocumented },
            { label: "Awaiting Verification", value: stats.canonicalBreakdown.byCompleteness.awaitingVerification },
            { label: "Incomplete (Open Gaps)", value: stats.canonicalBreakdown.byCompleteness.incomplete },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-sm bg-ivory border border-stone-warm/70 p-3 flex items-center justify-between gap-2"
            >
              <span className="text-slate-archival font-medium">{item.label}</span>
              <span className="font-mono font-bold text-ink tabular-nums">{item.value}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Geographic Coverage & Sector Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-5 glass-panel rounded-sm p-6 space-y-4">
          <h2 className="font-serif text-xl font-bold text-ink flex items-center gap-2">
            <MapPin className="w-4 h-4 text-crimson-deep" aria-hidden="true" />
            <span>Geographic &amp; LGA Coverage</span>
          </h2>
          <p className="text-sm text-slate-archival leading-relaxed">
            Explicit single-LGA project attribution currently covers{" "}
            <strong className="text-ink">
              {stats.representedLgas.length} of {stats.totalKanoLgas}
            </strong>{" "}
            official Kano State Local Government Areas, alongside multi-LGA
            statewide programmes, federal records, and international engagements.
          </p>
          {stats.representedLgas.length > 0 ? (
            <div className="flex flex-wrap gap-1.5">
              {stats.representedLgas.map((lga) => (
                <span
                  key={lga}
                  className="font-mono text-xs px-2.5 py-1 rounded-sm bg-parchment/80 border border-stone-warm/70 text-ink"
                >
                  {lga}
                </span>
              ))}
            </div>
          ) : null}
          <Link
            href="/locations"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-crimson-deep hover:underline pt-2"
          >
            <span>Explore Full 44-LGA Geographic Directory</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </section>

        <section className="lg:col-span-7 glass-panel rounded-sm p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-xl font-bold text-ink">
              Documented Projects by Sector
            </h2>
            <Link
              href="/sectors"
              className="font-mono text-xs text-crimson-deep hover:underline"
            >
              All {stats.bySector.length} Active Sectors
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {stats.bySector.map((item) => (
              <Link
                key={item.slug}
                href={`/sectors/${item.slug}`}
                className="flex items-center justify-between gap-2 px-3 py-2 rounded-sm bg-gallery-white/75 border border-stone-warm/65 hover:border-crimson/50 text-xs"
              >
                <span className="text-ink font-medium truncate">
                  {item.sector}
                </span>
                <span className="font-mono text-crimson-deep font-semibold shrink-0">
                  {item.count}
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </EditorialPageShell>
  );
}
