import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Layers } from "lucide-react";
import { EditorialPageShell } from "@/components/templates/EditorialPageShell";
import { PROJECT_LIFECYCLE_STAGES } from "@/lib/archive/constants";

export const metadata: Metadata = {
  title: "Project Lifecycle Guide — Seven-Stage Verification Framework",
  description:
    "How The Rabiu Musa Kwankwaso Digital Archive separates Announced, Approved, Commenced, Completed, Commissioned, Operational, and Independently Evaluated project stages.",
};

export default function ProjectLifecycleGuidePage() {
  return (
    <EditorialPageShell
      eyebrow="Evidentiary Standard · Project Lifecycle Separation (Page 24)"
      title="Seven-Stage Project Lifecycle Guide"
      subtitle="In Nigerian public governance reporting, policy announcements, foundation-laying ceremonies, and ribbon-cuttings are frequently conflated with sustained operational outcomes. This archive strictly separates seven evidentiary stages."
      breadcrumbs={[
        { label: "Legacy Database", href: "/legacy" },
        { label: "Project Lifecycle Guide" },
      ]}
      ambient
      subNav={[
        { label: "Legacy Database", href: "/legacy" },
        { label: "Project Lifecycle Guide", href: "/project-lifecycle", active: true },
        { label: "Research Methodology", href: "/methodology" },
        { label: "Verification Framework", href: "/methodology/verification" },
      ]}
    >
      <section className="glass-crimson rounded-sm p-6 space-y-2">
        <p className="font-mono text-[11px] uppercase tracking-widest text-[#F5C2C2]">
          Core Non-Conflation Principle
        </p>
        <p className="font-serif text-lg sm:text-xl font-bold text-gallery-white">
          An official announcement never proves commencement; commissioning never
          proves sustained long-term operation.
        </p>
        <p className="text-xs sm:text-sm text-gallery-white/85 leading-relaxed max-w-3xl">
          Every project record in the Legacy Database tracks each lifecycle
          milestone independently with its own date precision, evidence notes,
          and source citations. Unproven stages remain visibly unmarked rather
          than assumed.
        </p>
      </section>

      <ol className="space-y-4">
        {PROJECT_LIFECYCLE_STAGES.map((item) => (
          <li
            key={item.stage}
            className="glass-panel rounded-sm p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-start"
          >
            <div className="md:col-span-4 space-y-1">
              <span className="inline-flex items-center gap-2 font-mono text-xs text-crimson-deep font-semibold">
                <span className="w-6 h-6 rounded-full bg-crimson-deep text-gallery-white inline-flex items-center justify-center text-[11px]">
                  {item.order}
                </span>
                <span>STAGE 0{item.order}</span>
              </span>
              <h2 className="font-serif text-xl font-bold text-ink">
                {item.stage}
              </h2>
              <p className="font-mono text-xs text-slate-archival">
                Hausa: {item.labelHa}
              </p>
            </div>
            <div className="md:col-span-8 space-y-2">
              <p className="text-sm text-ink leading-relaxed">
                {item.descriptionEn}
              </p>
              <p className="text-xs text-slate-archival flex items-start gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-olive shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  Requires explicit documentary, institutional, or independent
                  field evidence attached to that specific lifecycle event before
                  the stage is marked established.
                </span>
              </p>
            </div>
          </li>
        ))}
      </ol>

      <div className="flex flex-wrap gap-3 pt-2">
        <Link
          href="/legacy"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-crimson-deep text-gallery-white text-sm font-medium hover:bg-crimson-obsidian"
        >
          <Layers className="w-4 h-4" aria-hidden="true" />
          <span>Inspect Projects by Lifecycle Stage</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
    </EditorialPageShell>
  );
}
