import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertCircle, ArrowRight, FileText, Landmark, MessageSquare, Shield } from "lucide-react";
import { archiveRepository } from "@/lib/database/repository";
import { EditorialPageShell } from "@/components/templates/EditorialPageShell";
import {
  CatalogIdBadge,
  VerificationBadge,
} from "@/components/archive/ArchivalBadges";
import { ParallaxEraBanner } from "@/components/motion/ParallaxEraBanner";
import { getCuratedPhotoForEra } from "@/data/media";

export const metadata: Metadata = {
  title: "Post-Office Public Activities (2019–Present)",
  description:
    "Structured documentation of public appearances, political activities, institutional affiliations, and public statements following formal public office, strictly separated from formal constitutional offices.",
};

export default function PostOfficeActivitiesPage() {
  const era = archiveRepository.getPostOfficeEra();
  if (!era) notFound();

  const assoc = archiveRepository.getEraAssociations(era.id);
  const photo = getCuratedPhotoForEra(era.slug);

  const speeches = assoc.documents.filter(
    (d) => d.documentType === "Official speech" || d.documentType === "Interview"
  );
  const politicalEvents = assoc.events.filter(
    (e) => e.recordType === "Election" || e.recordType === "Policy"
  );
  const otherEvents = assoc.events.filter(
    (e) => e.recordType !== "Election" && e.recordType !== "Policy"
  );

  return (
    <div className="space-y-8">
      <ParallaxEraBanner era={era} photo={photo} />

      <EditorialPageShell
        eyebrow="Non-Office Public Record · Strictly Distinguished From Formal Constitutional Office"
        title="Post-Office Public Activities (2019–Present)"
        subtitle="Documents verifiable post-2019 public appearances, political campaigns, party leadership affiliations, and public lectures without misclassifying partisan or civic activity as formal public office."
        breadcrumbs={[
          { label: "Era Directory", href: "/eras" },
          { label: "Post-Office Public Activities" },
        ]}
        headerActions={
          <div className="flex flex-wrap items-center gap-2">
            <CatalogIdBadge catalogId={era.catalogId} />
            <VerificationBadge status={era.verificationStatus} compact />
          </div>
        }
      >
        <aside className="glass-crimson rounded-sm p-5 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-[#F5C2C2] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="text-xs sm:text-sm text-gallery-white/90 space-y-1">
            <p className="font-mono uppercase tracking-wider text-[11px] text-[#F5C2C2] font-semibold">
              Constitutional Boundary Rule (Section 4 · Page 17)
            </p>
            <p className="leading-relaxed">
              Activities after the close of the 8th Senate term in June 2019 are
              explicitly categorized outside the 8 formal public-service offices.
              Political party leadership, presidential candidacy, and think-tank
              lectures are documented neutrally with traceable sources.
            </p>
          </div>
        </aside>

        {/* Separated Categories Required by Page 17 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <section className="glass-panel rounded-sm p-6 space-y-3">
            <h2 className="font-serif text-xl font-bold text-ink flex items-center gap-2">
              <Landmark className="w-4 h-4 text-crimson-deep" aria-hidden="true" />
              <span>Political Activities &amp; Electoral Participation</span>
            </h2>
            {politicalEvents.length > 0 ? (
              <ul className="space-y-3">
                {politicalEvents.map((ev) => (
                  <li key={ev.id} className="pb-3 border-b border-stone-warm/60 last:border-0 last:pb-0 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs text-crimson-deep font-semibold">
                        {ev.eventDate.displayEn}
                      </span>
                      <CatalogIdBadge catalogId={ev.catalogId} />
                    </div>
                    <Link
                      href={`/timeline/${ev.id}`}
                      className="font-serif text-base font-bold text-ink hover:text-crimson-deep hover:underline block"
                    >
                      {ev.title}
                    </Link>
                    <p className="text-xs text-slate-archival leading-relaxed">
                      {ev.description}
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-slate-archival">
                No verified political campaign events cataloged beyond the era narrative.
              </p>
            )}
          </section>

          <section className="glass-panel rounded-sm p-6 space-y-3">
            <h2 className="font-serif text-xl font-bold text-ink flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-crimson-deep" aria-hidden="true" />
              <span>Public Statements, Lectures &amp; Broadcast Interviews</span>
            </h2>
            {speeches.length > 0 ? (
              <ul className="space-y-3">
                {speeches.map((doc) => (
                  <li key={doc.id} className="pb-3 border-b border-stone-warm/60 last:border-0 last:pb-0 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs text-slate-archival">
                        {doc.documentType} · Tier {doc.sourceTier}
                      </span>
                      <CatalogIdBadge catalogId={doc.catalogId} />
                    </div>
                    <Link
                      href={`/speeches/${doc.id}`}
                      className="font-serif text-base font-bold text-ink hover:text-crimson-deep hover:underline block"
                    >
                      {doc.title}
                    </Link>
                    <p className="text-xs text-slate-archival leading-relaxed">
                      {doc.description}
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-slate-archival">
                No verified public statements currently linked.
              </p>
            )}
          </section>

          <section className="glass-panel rounded-sm p-6 space-y-3">
            <h2 className="font-serif text-xl font-bold text-ink flex items-center gap-2">
              <Shield className="w-4 h-4 text-crimson-deep" aria-hidden="true" />
              <span>Institutional Affiliations &amp; Public Appearances</span>
            </h2>
            <p className="text-sm text-slate-archival leading-relaxed">
              {era.politicalAndInstitutionalContext}
            </p>
            {otherEvents.length > 0 ? (
              <ul className="space-y-2 pt-2">
                {otherEvents.map((ev) => (
                  <li key={ev.id} className="text-xs">
                    <Link
                      href={`/timeline/${ev.id}`}
                      className="text-crimson-deep font-medium hover:underline"
                    >
                      {ev.eventDate.displayEn} — {ev.title}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : null}
          </section>

          <section className="glass-panel rounded-sm p-6 space-y-3">
            <h2 className="font-serif text-xl font-bold text-ink flex items-center gap-2">
              <FileText className="w-4 h-4 text-crimson-deep" aria-hidden="true" />
              <span>Documented Appointments &amp; Full Chapter Dossier</span>
            </h2>
            <p className="text-sm text-slate-archival leading-relaxed">
              <strong>Formal Public Appointments (2019–Present):</strong> None
              documented in the archive as a federal or state constitutional
              appointment since the conclusion of the 8th Senate term in June
              2019. Any future documented appointment will require Tier 1
              gazette verification before classification.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href={`/eras/${era.slug}`}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-crimson-deep text-gallery-white text-xs font-medium hover:bg-crimson-obsidian"
              >
                <span>Open Complete 12-Section Chapter ({era.catalogId})</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </section>
        </div>
      </EditorialPageShell>
    </div>
  );
}
