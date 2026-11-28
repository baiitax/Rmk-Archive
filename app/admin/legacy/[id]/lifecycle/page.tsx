import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, Circle } from "lucide-react";
import { archiveRepository } from "@/lib/database/repository";
import { PROJECT_LIFECYCLE_STAGES } from "@/lib/archive/constants";
import { AdminRecordFormTemplate } from "@/components/admin/AdminRecordFormTemplate";

export const dynamicParams = false;

export function generateStaticParams() {
  return archiveRepository.getProjects().map((p) => ({ id: p.id }));
}

export const metadata: Metadata = {
  title: "Manage Project Lifecycle",
};

export default async function AdminProjectLifecyclePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const prj = archiveRepository.getProjectById(id);
  if (!prj) notFound();

  const eventsByStage = new Map(prj.lifecycleEvents.map((e) => [e.stage, e]));

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link
          href="/admin/legacy"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-crimson-deep hover:underline"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Back to Manage Legacy Projects</span>
        </Link>
        <div className="flex items-center gap-3 font-mono text-xs">
          <Link href={`/admin/legacy/${prj.id}/edit`} className="text-slate-archival hover:text-crimson-deep">
            Edit Project Metadata
          </Link>
          <Link href={`/legacy/${prj.id}`} className="text-crimson-deep hover:underline">
            Public Dossier →
          </Link>
        </div>
      </div>

      <header className="pb-4 border-b border-stone-warm/70 space-y-1">
        <p className="font-mono text-[11px] uppercase tracking-widest text-crimson-deep font-semibold">
          Admin Group C · 7-Stage Lifecycle Audit ({prj.catalogId}) (Page 72)
        </p>
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-ink">
          Lifecycle Manager: {prj.title}
        </h1>
        <p className="text-xs sm:text-sm text-slate-archival">
          Each of the seven lifecycle stages must be established by independent
          documentary evidence. Never auto-advance stages without source proof.
        </p>
      </header>

      {/* Current 7-Stage Audit Matrix */}
      <ol className="space-y-3">
        {PROJECT_LIFECYCLE_STAGES.map((stageMeta) => {
          const ev = eventsByStage.get(stageMeta.stage);
          return (
            <li
              key={stageMeta.stage}
              className={`rounded-sm p-4 border ${
                ev
                  ? "bg-gallery-white border-olive/40"
                  : "bg-parchment/45 border-stone-warm/70"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  {ev ? (
                    <CheckCircle2 className="w-4 h-4 text-olive" aria-hidden="true" />
                  ) : (
                    <Circle className="w-4 h-4 text-slate-archival/60" aria-hidden="true" />
                  )}
                  <span className="font-mono text-xs font-semibold uppercase text-ink">
                    0{stageMeta.order}. {stageMeta.stage}
                  </span>
                </div>
                <span className="font-mono text-[11px] text-slate-archival">
                  {ev
                    ? `${ev.eventDate.displayEn} · ${ev.evidenceSourceIds.length} source(s)`
                    : "Not Yet Evidenced"}
                </span>
              </div>
              <p className="text-xs text-slate-archival mt-1.5 pl-6 leading-relaxed">
                {ev ? ev.description : stageMeta.descriptionEn}
              </p>
            </li>
          );
        })}
      </ol>

      {/* Stage New Lifecycle Event Form */}
      <AdminRecordFormTemplate
        eyebrow="Append Lifecycle Stage Evidence"
        title="Stage New Lifecycle Milestone Update"
        subtitle="Propose an evidence-backed milestone for one of the seven stages above."
        backHref={`/admin/legacy/${prj.id}/edit`}
        backLabel="Switch to Project Metadata Form"
        citationRequirementNote="Attach at least one valid Source ID from Master Source Registry (`RMK-SRC-####`) before Chief Archivist sign-off."
        fields={[
          { name: "stage", label: "Lifecycle Stage", type: "select", required: true, options: PROJECT_LIFECYCLE_STAGES.map((s) => s.stage) },
          { name: "dateDisplay", label: "Milestone Date (Preserve Precision)", type: "text", required: true, placeholder: "e.g., May 2015 or 2022" },
          { name: "sourceIds", label: "Supporting Source IDs", type: "text", required: true, placeholder: "e.g., src-dailytrust-flyover-2015" },
          { name: "summary", label: "Documentary Evidence Summary", type: "textarea", required: true },
        ]}
      />
    </div>
  );
}
