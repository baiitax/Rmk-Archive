import React from "react";
import type { Metadata } from "next";
import { AlertCircle, Tags } from "lucide-react";
import {
  DOCUMENT_CATEGORIES,
  PROJECT_LIFECYCLE_STAGES,
  PROJECT_SECTORS,
  TIMELINE_RECORD_TYPES,
  VERIFICATION_STATUSES,
} from "@/lib/archive/constants";
import { KANO_44_LGAS, NON_LGA_LOCATION_SCOPES } from "@/data/kano-lgas";

export const metadata: Metadata = {
  title: "Taxonomy Management",
};

export default function AdminTaxonomyPage() {
  const vocabularies = [
    {
      title: `Controlled Project Sectors (${PROJECT_SECTORS.length})`,
      items: [...PROJECT_SECTORS],
    },
    {
      title: `Official Kano State LGAs (${KANO_44_LGAS.length})`,
      items: [...KANO_44_LGAS],
    },
    {
      title: `Non-LGA Geographic Scopes (${NON_LGA_LOCATION_SCOPES.length})`,
      items: [...NON_LGA_LOCATION_SCOPES],
    },
    {
      title: `Document & Source Categories (${DOCUMENT_CATEGORIES.length})`,
      items: [...DOCUMENT_CATEGORIES],
    },
    {
      title: `Verification Statuses (${Object.keys(VERIFICATION_STATUSES).length})`,
      items: Object.keys(VERIFICATION_STATUSES),
    },
    {
      title: `Timeline Record Types (${TIMELINE_RECORD_TYPES.length})`,
      items: [...TIMELINE_RECORD_TYPES],
    },
    {
      title: `Project Lifecycle Stages (${PROJECT_LIFECYCLE_STAGES.length})`,
      items: PROJECT_LIFECYCLE_STAGES.map((s) => `${s.order}. ${s.stage}`),
    },
    {
      title: "Supported Archival Languages (2)",
      items: ["English (en)", "Hausa (ha)"],
    },
  ];

  return (
    <div className="space-y-6">
      <header className="pb-4 border-b border-stone-warm/70 space-y-1">
        <p className="font-mono text-[11px] uppercase tracking-widest text-crimson-deep font-semibold">
          Admin Group F · Controlled Vocabularies (Page 91)
        </p>
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-ink flex items-center gap-2">
          <Tags className="w-6 h-6 text-crimson-deep" aria-hidden="true" />
          <span>Taxonomy Management</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-archival max-w-3xl">
          Canonical controlled vocabularies powering filtering, cross-archive
          linking, geographic directories, and database constraints.
        </p>
      </header>

      <aside className="bg-brand-light/70 border border-brand-primary/20 rounded-sm p-4 flex items-start gap-3 text-xs text-ink">
        <AlertCircle className="w-4 h-4 text-ochre shrink-0 mt-0.5" aria-hidden="true" />
        <p className="leading-relaxed">
          <strong>Controlled Vocabulary Safeguard:</strong> Controlled terms
          (including Kano State&apos;s 44 official LGAs, the 7 lifecycle stages,
          and the 8 verification statuses) are locked to Chief Archivist
          schema migrations so existing historical citations and public filter
          URLs never silently break.
        </p>
      </aside>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {vocabularies.map((vocab) => (
          <section
            key={vocab.title}
            className="bg-gallery-white border border-stone-warm/80 rounded-sm p-5 space-y-3"
          >
            <h2 className="font-serif text-lg font-bold text-ink">
              {vocab.title}
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {vocab.items.map((item) => (
                <span
                  key={item}
                  className="font-mono text-[11px] px-2 py-0.5 rounded-sm bg-ivory border border-stone-warm/70 text-ink"
                >
                  {item}
                </span>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
