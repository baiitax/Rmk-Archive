"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  Banknote,
  BookOpenCheck,
  ChevronDown,
  ClipboardList,
  FolderKanban,
  Map as MapIcon,
  ShieldCheck,
  Users,
} from "lucide-react";
import type { EraChapter, LegacyProject } from "@/types/archive";
import type { MasterProjectRegisterDataset } from "@/types/master-register";
import {
  ARCHIVE_EASE,
  useAdaptiveMotion,
} from "@/components/motion/MotionProvider";
import { LegacyDatabaseClient } from "./LegacyDatabaseClient";
import { RegisterMasterTab } from "./RegisterMasterTab";
import { RegisterLgaTab } from "./RegisterLgaTab";
import {
  RegisterFinancialTab,
  RegisterProgrammesTab,
} from "./RegisterProgrammesFinancesTab";
import { RegisterAuditCareerTab } from "./RegisterAuditCareerTab";

type RegisterTabId =
  | "register"
  | "lgas"
  | "programmes"
  | "finances"
  | "audit"
  | "dossiers";

const VALID_TABS: RegisterTabId[] = [
  "register",
  "lgas",
  "programmes",
  "finances",
  "audit",
  "dossiers",
];

function resolveInitialTab(params: URLSearchParams): RegisterTabId {
  const explicit = params.get("tab") as RegisterTabId | null;
  if (explicit && VALID_TABS.includes(explicit)) return explicit;
  // Preserve compatibility with deep links from /sectors, /project-lifecycle, /eras
  if (
    params.get("sector") ||
    params.get("stage") ||
    params.get("status") ||
    params.get("finance") ||
    params.get("era")
  ) {
    return "dossiers";
  }
  return "register";
}

export function ProjectsRegisterExperience({
  projects,
  eras,
  dataset,
}: {
  projects: LegacyProject[];
  eras: EraChapter[];
  dataset: MasterProjectRegisterDataset;
}) {
  const router = useRouter();
  const { prefersReduced } = useAdaptiveMotion();

  const [activeTab, setActiveTab] = useState<RegisterTabId>("register");
  const [methodologyOpen, setMethodologyOpen] = useState(false);
  const [registerLgaFilter, setRegisterLgaFilter] = useState<string>("ALL");
  const [lgaTabSearch, setLgaTabSearch] = useState<string>("");

  const sc = dataset.metadata.summaryCounts;

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const resolved = resolveInitialTab(params);
    if (resolved !== "register") {
      setActiveTab(resolved);
    }
    const lgaParam = params.get("lga");
    if (lgaParam) {
      setRegisterLgaFilter(lgaParam);
    }
  }, []);

  const switchTab = (next: RegisterTabId) => {
    setActiveTab(next);
    if (next !== "dossiers") {
      const qs = next === "register" ? "" : `?tab=${next}`;
      router.replace(`/legacy${qs}`, { scroll: false });
    }
  };

  const handleJumpToRegisterLga = (lgaName: string) => {
    setRegisterLgaFilter(lgaName);
    setActiveTab("register");
    router.replace(`/legacy?tab=register&lga=${encodeURIComponent(lgaName)}`, {
      scroll: false,
    });
  };

  const handleJumpToSpatialLga = (lgaName: string) => {
    setLgaTabSearch(lgaName);
    setActiveTab("lgas");
    router.replace("/legacy?tab=lgas", { scroll: false });
  };

  const tabs: Array<{
    id: RegisterTabId;
    label: string;
    count: string;
    Icon: React.ComponentType<{ className?: string }>;
  }> = [
    {
      id: "register",
      label: "Master Register",
      count: `${sc.totalMasterRegisterRows}`,
      Icon: ClipboardList,
    },
    {
      id: "lgas",
      label: "44-LGA Matrix",
      count: `${sc.totalLgas}`,
      Icon: MapIcon,
    },
    {
      id: "programmes",
      label: "Programmes",
      count: `${sc.programmesAndBeneficiariesCount}`,
      Icon: Users,
    },
    {
      id: "finances",
      label: "Financial Register",
      count: `${sc.financialRegisterItemsCount}`,
      Icon: Banknote,
    },
    {
      id: "audit",
      label: "Value, Career & QC Audit",
      count: `${sc.provisionalAndDisputedRecordsCount + sc.qualityControlAuditMetricsCount}`,
      Icon: ShieldCheck,
    },
    {
      id: "dossiers",
      label: "Deep-Dive Dossiers",
      count: `${projects.length}`,
      Icon: FolderKanban,
    },
  ];

  return (
    <div className="space-y-8">
      {/* Executive Register Overview & Reconciled Metrics Banner */}
      <section
        aria-label="Master Project Register Executive Overview"
        className="rounded-sm surface-cinema text-white border border-brand-primary/45 p-5 sm:p-7 space-y-5 shadow-cinema-glow"
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5 max-w-3xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-brand-light">
              {dataset.metadata.archiveSeries} · Assessment Date{" "}
              {dataset.metadata.assessmentDate}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-gallery-white leading-tight">
              {dataset.metadata.title}
            </h2>
            <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
              {dataset.metadata.subtitle} — strictly separating{" "}
              <strong className="text-brand-light">
                Administration A (1999–2003, {dataset.metadata.administrations[0]?.uniqueRecords ?? 104} register rows)
              </strong>{" "}
              and{" "}
              <strong className="text-gallery-white">
                Administration B (2011–2015, {dataset.metadata.administrations[1]?.totalTableRows ?? 140} rows / {dataset.metadata.administrations[1]?.uniqueRecords ?? 128} unique)
              </strong>{" "}
              across 19 active controlled sectors, all 44 Kano LGAs, and{" "}
              {projects.length} deep-dive dossiers. Every unique record opens its
              own dedicated detail page.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setMethodologyOpen((o) => !o)}
            aria-expanded={methodologyOpen}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-sm border border-white/25 bg-white/10 hover:bg-white/20 text-xs font-semibold text-white transition-colors shrink-0"
          >
            <BookOpenCheck className="w-4 h-4" aria-hidden="true" />
            <span>Methodological Standard</span>
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform ${
                methodologyOpen ? "rotate-180" : ""
              }`}
              aria-hidden="true"
            />
          </button>
        </div>

        {/* 6 Reconciled Metric Tiles */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {[
            {
              value: `${sc.totalMasterRegisterRows}`,
              label: "Master Register Rows",
              sub: `${sc.deduplicatedUniqueRecords} unique · ${sc.crossCategoryReferenceRows} x-refs`,
            },
            {
              value: `${sc.totalCategoryTables}`,
              label: "Category Tables",
              sub: "23 Admin A · 23 Admin B",
            },
            {
              value: `${sc.totalLgas}`,
              label: "Kano State LGAs",
              sub: "8 Metro · 21 Corr · 15 Rural",
            },
            {
              value: `${sc.rowsWithCurrencyFigures}`,
              label: "Currency-Figure Rows",
              sub: `${sc.financialRegisterItemsCount} non-additive lines`,
            },
            {
              value: `${sc.programmesAndBeneficiariesCount}`,
              label: "Flagship Programmes",
              sub: "4 Admin A · 12 Admin B",
            },
            {
              value: `${projects.length}`,
              label: "Deep-Dive Dossiers",
              sub: "7-stage lifecycle audited",
            },
          ].map((tile) => (
            <div
              key={tile.label}
              className="rounded-sm bg-white/[0.08] border border-white/15 p-3.5 space-y-0.5"
            >
              <p className="font-display text-2xl sm:text-3xl font-semibold text-brand-light tabular-nums">
                {tile.value}
              </p>
              <p className="font-mono text-[10px] uppercase tracking-wider text-gallery-white">
                {tile.label}
              </p>
              <p className="font-mono text-[10px] text-white/60">
                {tile.sub}
              </p>
            </div>
          ))}
        </div>

        {/* Expandable Methodological & Attribution Standard */}
        {methodologyOpen && (
          <div className="rounded-sm bg-black/35 border border-white/20 p-4 sm:p-5 space-y-3 text-xs sm:text-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-brand-light">
                Methodological &amp; Attribution Standard
              </span>
              <span className="font-mono text-[11px] text-white/65">
                Source: {dataset.metadata.sourceDocument} (
                {dataset.metadata.sourcePageCount} pages)
              </span>
            </div>
            <p className="text-white/90 leading-relaxed">
              {dataset.metadata.methodologicalAndAttributionStandard}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-white/12">
              {dataset.metadata.administrations.map((adm) => (
                <div
                  key={adm.code}
                  className="rounded-sm bg-white/8 p-3 space-y-1 text-xs"
                >
                  <p className="font-mono text-brand-light font-semibold">
                    {adm.label} · {adm.period}
                  </p>
                  <p className="text-white/85">
                    {adm.executiveLeadership}
                  </p>
                  <p className="font-mono text-[11px] text-white/65">
                    {adm.categoryCount} categories · {adm.totalTableRows} rows ·{" "}
                    {adm.uniqueRecords} unique ({adm.crossReferenceRows}{" "}
                    cross-refs)
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Primary Section Tabs */}
      <nav
        aria-label="Project Archive Sections"
        className="flex flex-wrap items-center gap-1.5 border-b border-ink/15 pb-3"
      >
        {tabs.map(({ id, label, count, Icon }) => {
          const active = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => switchTab(id)}
              className={`relative inline-flex items-center gap-2 px-3.5 py-2.5 rounded-sm text-xs sm:text-sm font-medium transition-colors ${
                active
                  ? "text-gallery-white"
                  : "text-ink/80 hover:text-ink hover:bg-ink/5"
              }`}
            >
              {active ? (
                <motion.span
                  layoutId={
                    prefersReduced ? undefined : "projects-register-tab-pill"
                  }
                  transition={{ duration: 0.22, ease: ARCHIVE_EASE }}
                  className="absolute inset-0 -z-10 rounded-sm bg-crimson-deep shadow-sm"
                />
              ) : null}
              <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{label}</span>
              <span
                className={`font-mono text-[10px] px-1.5 py-0.5 rounded-[2px] ${
                  active
                    ? "bg-gallery-white/15 text-gallery-white"
                    : "bg-ink/8 text-slate-archival"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Active Section Body */}
      <div>
        {activeTab === "register" && (
          <RegisterMasterTab
            dataset={dataset}
            initialLgaFilter={registerLgaFilter}
            onSelectLgaInSpatialTab={handleJumpToSpatialLga}
          />
        )}

        {activeTab === "lgas" && (
          <RegisterLgaTab
            dataset={dataset}
            initialSearch={lgaTabSearch}
            onJumpToRegisterLga={handleJumpToRegisterLga}
          />
        )}

        {activeTab === "programmes" && (
          <RegisterProgrammesTab dataset={dataset} />
        )}

        {activeTab === "finances" && <RegisterFinancialTab dataset={dataset} />}

        {activeTab === "audit" && <RegisterAuditCareerTab dataset={dataset} />}

        {activeTab === "dossiers" && (
          <div className="space-y-4">
            <div className="rounded-sm bg-parchment/80 border border-ink/12 px-4 py-3 text-xs sm:text-sm text-ink/85">
              <strong>Curated Deep-Dive Archival Dossiers (12):</strong>{" "}
              Full narrative dossiers with multi-source citations, 7-stage
              lifecycle timelines, attribution records, and photographic
              evidence — integrated with the canonical 234-record public archive
              Register.
            </div>
            <Suspense
              fallback={
                <div className="py-12 text-sm font-mono text-slate-archival">
                  Loading Deep-Dive Dossiers…
                </div>
              }
            >
              <LegacyDatabaseClient
                projects={projects}
                eras={eras}
                preserveTabParam="dossiers"
              />
            </Suspense>
          </div>
        )}
      </div>
    </div>
  );
}
