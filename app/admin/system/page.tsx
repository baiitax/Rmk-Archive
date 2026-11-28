import React from "react";
import type { Metadata } from "next";
import { Activity, CheckCircle2, Database, HardDrive, Search, Shield } from "lucide-react";
import { archiveRepository } from "@/lib/database/repository";

export const metadata: Metadata = {
  title: "Database and Integration Status",
};

export default function AdminSystemStatusPage() {
  const providerMode = archiveRepository.getProviderMode();
  const metrics = archiveRepository.getArchiveMetrics();

  // Strictly boolean presence checks — NEVER expose or render env values or secrets
  const hasSupabaseUrl = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL);
  const hasSupabaseAnon = Boolean(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
  const hasR2Bucket = Boolean(process.env.R2_BUCKET_NAME);

  const services = [
    {
      name: "Active Data Repository Provider",
      icon: Database,
      status: providerMode === "supabase" ? "Supabase PostgreSQL" : "Local TypeScript Repository",
      ok: true,
      detail: `${metrics.catalogedRecordsTotal} published records + ${metrics.sourceRecordsCount} master sources active.`,
    },
    {
      name: "Supabase Auth & PostgreSQL Integration",
      icon: Shield,
      status: hasSupabaseUrl && hasSupabaseAnon ? "Configured (Env Present)" : "Not Provisioned in Sandbox",
      ok: hasSupabaseUrl && hasSupabaseAnon,
      detail:
        "Schema migration `supabase/migrations/0001_initial_archive_schema.sql` with RLS policies is ready for deployment.",
    },
    {
      name: "Cloudflare R2 Archival Storage",
      icon: HardDrive,
      status: hasR2Bucket ? "Configured (Env Present)" : "Local Static Asset Mode",
      ok: hasR2Bucket,
      detail:
        "MIME allowlist, 25 MB size guard, and provenance validators active in `lib/storage/r2.ts`.",
    },
    {
      name: "Cross-Archive Search Engine",
      icon: Search,
      status: "Operational (In-Memory Index)",
      ok: true,
      detail:
        "Indexes eras, timeline events, projects, documents, sources, contested dossiers, and research backlog with Catalog ID exact lookup.",
    },
  ];

  return (
    <div className="space-y-6">
      <header className="pb-4 border-b border-stone-warm/70 space-y-1">
        <p className="font-mono text-[11px] uppercase tracking-widest text-crimson-deep font-semibold">
          Admin Group F · Operational Diagnostics (Page 93)
        </p>
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-ink flex items-center gap-2">
          <Activity className="w-6 h-6 text-crimson-deep" aria-hidden="true" />
          <span>Database &amp; Integration Status</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-archival max-w-3xl">
          Safe operational status indicators across repository, authentication,
          object storage, and search subsystems. Secret keys and environment
          values are never rendered.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {services.map(({ name, icon: Icon, status, ok, detail }) => (
          <article
            key={name}
            className="bg-gallery-white border border-stone-warm/80 rounded-sm p-5 space-y-2.5"
          >
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-serif text-base font-bold text-ink flex items-center gap-2">
                <Icon className="w-4 h-4 text-crimson-deep" aria-hidden="true" />
                <span>{name}</span>
              </h2>
              <span
                className={`font-mono text-[10px] uppercase px-2 py-0.5 rounded-sm border ${
                  ok
                    ? "bg-[#E9F3EC] text-olive border-[#B5D2BE]"
                    : "bg-brand-light text-brand-primary border-brand-primary/25"
                }`}
              >
                {status}
              </span>
            </div>
            <p className="text-xs text-slate-archival leading-relaxed">{detail}</p>
          </article>
        ))}
      </div>

      <section className="bg-gallery-white border border-stone-warm/80 rounded-sm p-5 text-xs font-mono text-slate-archival flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-ink">
          <CheckCircle2 className="w-4 h-4 text-olive" aria-hidden="true" />
          <span>Application Version: rmk-digital-archive v1.0.0 (Next.js 15.5 App Router)</span>
        </span>
        <span>Zero Environment Secrets Disclosed</span>
      </section>
    </div>
  );
}
