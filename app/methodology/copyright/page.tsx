import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { EditorialPageShell } from "@/components/templates/EditorialPageShell";
import { archiveRepository } from "@/lib/database/repository";

export const metadata: Metadata = {
  title: "Copyright & Reuse Policy — Methodology",
  description:
    "Archival rules governing third-party document hosting, Creative Commons and Public Domain photography attribution, lawful excerpts, and outbound publisher linking.",
};

const METHODOLOGY_SUBNAV = [
  { label: "Methodology Overview", href: "/methodology" },
  { label: "Source Classification", href: "/methodology/source-classification" },
  { label: "Verification Framework", href: "/methodology/verification" },
  { label: "Editorial Policy", href: "/methodology/editorial-policy" },
  { label: "Copyright & Reuse", href: "/methodology/copyright", active: true },
  { label: "Research Gaps", href: "/research-gaps" },
  { label: "Corrections", href: "/corrections" },
];

export default function MethodologyCopyrightPage() {
  const media = archiveRepository.getMediaRegistry();

  return (
    <EditorialPageShell
      eyebrow="Research Methodology · Intellectual Property & Rights Clearance (Page 36)"
      title="Copyright & Archival Reuse Policy"
      subtitle="The archive respects Nigerian and international copyright law by strictly separating open public-domain / Creative Commons materials from copyrighted third-party press and academic publications."
      breadcrumbs={[
        { label: "Research Methodology", href: "/methodology" },
        { label: "Copyright & Reuse Policy" },
      ]}
      subNav={METHODOLOGY_SUBNAV}
      ambient
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <article className="glass-panel rounded-sm p-6 space-y-2.5">
          <h2 className="font-serif text-xl font-bold text-ink">
            1. Third-Party Newspapers &amp; Academic Works
          </h2>
          <p className="text-sm text-slate-archival leading-relaxed">
            Full copyrighted newspaper articles, paywalled journals, and
            commercial books are <strong>never scraped or hosted in full</strong>.
            The archive preserves factual original abstracts, bibliographic
            metadata, APA/Chicago/MLA citations, and direct links to the
            original publisher.
          </p>
        </article>

        <article className="glass-panel rounded-sm p-6 space-y-2.5">
          <h2 className="font-serif text-xl font-bold text-ink">
            2. Photography &amp; Visual Provenance Clearance
          </h2>
          <p className="text-sm text-slate-archival leading-relaxed">
            Every photograph rendered on this website carries explicit license
            clearance (Public Domain or Creative Commons BY-SA via Wikimedia
            Commons) with mandatory creator attribution, capture date, and
            source link. Where cleared photography does not exist, a neutral
            institutional archival frame is rendered.
          </p>
        </article>

        <article className="glass-panel rounded-sm p-6 space-y-2.5">
          <h2 className="font-serif text-xl font-bold text-ink">
            3. Official Government Gazettes &amp; Public Records
          </h2>
          <p className="text-sm text-slate-archival leading-relaxed">
            Nigerian statutory gazettes, certified INEC election returns,
            National Assembly Hansard, and audited public treasury statements
            are referenced in the public interest. Direct file downloads remain
            disabled until authenticated official scans are cleared for storage.
          </p>
        </article>

        <article className="glass-panel rounded-sm p-6 space-y-2.5">
          <h2 className="font-serif text-xl font-bold text-ink">
            4. Rights Inquiries &amp; Takedown Protocol
          </h2>
          <p className="text-sm text-slate-archival leading-relaxed">
            Rights holders who identify an attribution omission or licensing
            concern may report the exact Catalog ID through our{" "}
            <Link href="/contact" className="text-crimson-deep underline">
              Editorial &amp; Copyright Enquiries
            </Link>{" "}
            channel for prompt review.
          </p>
        </article>
      </div>

      {/* Live Visual Attribution Register */}
      <section className="glass-panel rounded-sm p-6 space-y-4">
        <h2 className="font-serif text-xl font-bold text-ink">
          Active Visual Archive License Register ({media.length} Assets)
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-stone-warm/70 font-mono uppercase text-[11px] text-slate-archival">
                <th className="py-2 pr-3">Catalog ID</th>
                <th className="py-2 pr-3">Title</th>
                <th className="py-2 pr-3">Creator / Source</th>
                <th className="py-2">License</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-warm/50">
              {media.map((m) => (
                <tr key={m.id}>
                  <td className="py-2.5 pr-3 font-mono text-crimson-deep whitespace-nowrap">
                    <Link href={`/visual-archive/${m.id}`} className="hover:underline">
                      {m.catalogId}
                    </Link>
                  </td>
                  <td className="py-2.5 pr-3 font-medium text-ink">{m.title}</td>
                  <td className="py-2.5 pr-3 text-slate-archival">{m.creatorOrSource}</td>
                  <td className="py-2.5 text-slate-archival">{m.usagePermission}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </EditorialPageShell>
  );
}
