"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  ArrowRight,
  Calendar,
  Check,
  Columns3,
  Copy,
  FileText,
  Filter,
  FolderKanban,
  List,
  MapPin,
  RotateCcw,
  Scale,
  Search,
  X,
} from "lucide-react";
import type {
  ArchiveDocument,
  EraChapter,
  GeographicScope,
  LegacyProject,
  SourceRecord,
  TimelineEvent,
  TimelineRecordType,
  VerificationStatus,
} from "@/types/archive";
import { TIMELINE_RECORD_TYPES, VERIFICATION_STATUSES } from "@/lib/archive/constants";
import { useLanguage } from "@/lib/i18n/context";
import {
  CatalogIdBadge,
  DatePrecisionTag,
  VerificationBadge,
} from "@/components/archive/ArchivalBadges";
import {
  CitationList,
  EmptyArchiveState,
} from "@/components/archive/ArchivalPlacard";
import { AmbientArchivalBackdrop } from "@/components/motion/AmbientArchivalBackdrop";
import { TimelineScrollSpine } from "@/components/motion/ScrollProgress";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import {
  ARCHIVE_EASE,
  ARCHIVE_SPRING,
  useAdaptiveMotion,
} from "@/components/motion/MotionProvider";

const SCOPES: GeographicScope[] = [
  "Kano State",
  "Federal / National",
  "International",
];

export function TimelineExplorer({
  events,
  eras,
  projects,
  documents,
  sources,
}: {
  events: TimelineEvent[];
  eras: EraChapter[];
  projects: LegacyProject[];
  documents: ArchiveDocument[];
  sources: SourceRecord[];
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { locale, t } = useLanguage();
  const { prefersReduced } = useAdaptiveMotion();
  const timelineListRef = useRef<HTMLOListElement>(null);
  const closeDrawerBtnRef = useRef<HTMLButtonElement>(null);

  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const [selectedEra, setSelectedEra] = useState(searchParams.get("era") ?? "ALL");
  const [selectedScope, setSelectedScope] = useState(
    searchParams.get("scope") ?? "ALL"
  );
  const [selectedType, setSelectedType] = useState(
    searchParams.get("type") ?? "ALL"
  );
  const [selectedStatus, setSelectedStatus] = useState(
    searchParams.get("status") ?? "ALL"
  );
  const [yearFrom, setYearFrom] = useState(searchParams.get("from") ?? "");
  const [yearTo, setYearTo] = useState(searchParams.get("to") ?? "");
  const [layoutMode, setLayoutMode] = useState<"vertical" | "horizontal">("vertical");
  const [activeEventId, setActiveEventId] = useState<string | null>(
    searchParams.get("event")
  );
  const [copiedLink, setCopiedLink] = useState(false);

  const erasById = useMemo(
    () => new Map(eras.map((e) => [e.id, e])),
    [eras]
  );
  const projectsById = useMemo(
    () => new Map(projects.map((p) => [p.id, p])),
    [projects]
  );
  const docsById = useMemo(
    () => new Map(documents.map((d) => [d.id, d])),
    [documents]
  );
  const sourcesById = useMemo(
    () => new Map(sources.map((s) => [s.id, s])),
    [sources]
  );

  // Sync active filters to URL query string for bookmarkable research links
  useEffect(() => {
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (selectedEra !== "ALL") params.set("era", selectedEra);
    if (selectedScope !== "ALL") params.set("scope", selectedScope);
    if (selectedType !== "ALL") params.set("type", selectedType);
    if (selectedStatus !== "ALL") params.set("status", selectedStatus);
    if (yearFrom.trim()) params.set("from", yearFrom.trim());
    if (yearTo.trim()) params.set("to", yearTo.trim());
    if (activeEventId) params.set("event", activeEventId);

    const qs = params.toString();
    router.replace(qs ? `/timeline?${qs}` : "/timeline", { scroll: false });
  }, [
    query,
    selectedEra,
    selectedScope,
    selectedType,
    selectedStatus,
    yearFrom,
    yearTo,
    activeEventId,
    router,
  ]);

  // Close dossier modal on Escape key for WCAG keyboard accessibility
  useEffect(() => {
    if (!activeEventId) return;
    if (activeEventId) {
      window.setTimeout(() => closeDrawerBtnRef.current?.focus(), 40);
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveEventId(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeEventId]);

  const filteredEvents = useMemo(() => {
    const fromNum = yearFrom ? parseInt(yearFrom, 10) : null;
    const toNum = yearTo ? parseInt(yearTo, 10) : null;
    const needle = query.trim().toLowerCase();

    return events.filter((ev) => {
      if (selectedEra !== "ALL" && ev.eraId !== selectedEra) return false;
      if (selectedScope !== "ALL" && ev.scope !== selectedScope) return false;
      if (selectedType !== "ALL" && ev.recordType !== selectedType) return false;
      if (selectedStatus !== "ALL" && ev.verificationStatus !== selectedStatus)
        return false;
      if (fromNum && !Number.isNaN(fromNum) && ev.sortYear < fromNum) return false;
      if (toNum && !Number.isNaN(toNum) && ev.sortYear > toNum) return false;
      if (needle) {
        const hay = [
          ev.title,
          ev.titleHa ?? "",
          ev.catalogId,
          ev.description,
          ev.institutionalContext,
          ev.location,
          ev.eventDate.displayEn,
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(needle)) return false;
      }
      return true;
    });
  }, [
    events,
    query,
    selectedEra,
    selectedScope,
    selectedType,
    selectedStatus,
    yearFrom,
    yearTo,
  ]);

  const activeEvent = useMemo(
    () =>
      activeEventId
        ? events.find(
            (ev) => ev.catalogId === activeEventId || ev.id === activeEventId
          ) ?? null
        : null,
    [activeEventId, events]
  );

  const resetFilters = () => {
    setQuery("");
    setSelectedEra("ALL");
    setSelectedScope("ALL");
    setSelectedType("ALL");
    setSelectedStatus("ALL");
    setYearFrom("");
    setYearTo("");
  };

  const handleCopyDeepLink = async (catalogId: string) => {
    try {
      const url = `${window.location.origin}/timeline?event=${encodeURIComponent(catalogId)}`;
      await navigator.clipboard.writeText(url);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <div className="relative overflow-x-clip">
      <AmbientArchivalBackdrop variant="timeline" />
      <div className="relative z-10 max-w-archive mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Header */}
        <header className="pb-6 border-b border-stone-warm/70 mb-8">
          <p className="font-mono text-[11px] uppercase tracking-widest text-crimson-deep font-semibold">
            Module 02 · Chronological Historical Index
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-ink mt-1">
            {t.timeline.heading}
          </h1>
          <p className="text-sm sm:text-base text-slate-archival mt-2 max-w-3xl leading-relaxed">
            {t.timeline.intro}
          </p>
        </header>

        {/* Desktop Era Scrubber Strip */}
        <section
          aria-label={t.timeline.desktopScrubberLabel}
          className="mb-6 glass-panel rounded-sm p-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span className="font-mono text-[11px] uppercase tracking-widest text-slate-archival">
              {t.timeline.desktopScrubberLabel}
            </span>
            <div className="hidden md:inline-flex items-center gap-0.5 glass-pill p-0.5 rounded-sm">
              {(
                [
                  { id: "vertical", label: t.timeline.viewVertical, Icon: List },
                  {
                    id: "horizontal",
                    label: t.timeline.viewHorizontal,
                    Icon: Columns3,
                  },
                ] as const
              ).map(({ id, label, Icon }) => {
                const active = layoutMode === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setLayoutMode(id)}
                    aria-pressed={active}
                    className={`relative z-10 inline-flex items-center gap-1.5 px-3 py-1 text-xs rounded-[2px] font-medium transition-colors ${
                      active
                        ? "text-gallery-white"
                        : "text-slate-archival hover:text-ink"
                    }`}
                  >
                    {active ? (
                      <motion.span
                        layoutId={prefersReduced ? undefined : "timeline-view-pill"}
                        transition={{ duration: 0.22, ease: ARCHIVE_EASE }}
                        className="absolute inset-0 -z-10 rounded-[2px] bg-crimson-deep"
                      />
                    ) : null}
                    <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => setSelectedEra("ALL")}
              aria-pressed={selectedEra === "ALL"}
              className={`relative px-3 py-1.5 rounded-sm text-xs font-mono whitespace-nowrap transition-colors ${
                selectedEra === "ALL"
                  ? "glass-pill--active"
                  : "glass-pill"
              }`}
            >
              All Eras ({events.length})
            </button>
            {eras.map((era) => {
              const count = events.filter((e) => e.eraId === era.id).length;
              const active = selectedEra === era.id;
              return (
                <button
                  key={era.id}
                  type="button"
                  onClick={() => setSelectedEra(era.id)}
                  aria-pressed={active}
                  className={`relative px-3 py-1.5 rounded-sm text-xs font-mono whitespace-nowrap transition-colors ${
                    active ? "glass-pill--active" : "glass-pill"
                  }`}
                >
                  {era.eraNumber}. {era.startDate.isoStart?.slice(0, 4) ?? "—"}
                  {era.endDate.isoStart
                    ? `–${era.endDate.isoStart.slice(0, 4)}`
                    : "–Now"}{" "}
                  ({count})
                </button>
              );
            })}
          </div>
        </section>

        {/* Multi-Dimensional Filter Controls */}
        <section
          aria-label="Timeline filters"
          className="glass-panel rounded-sm p-4 sm:p-5 mb-8 space-y-4"
        >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-archival">
            <Filter className="w-3.5 h-3.5 text-gold-accessible" aria-hidden="true" />
            <span>
              Showing {filteredEvents.length} of {events.length} chronological records
            </span>
          </div>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-burgundy hover:text-burgundy-hover"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.common.clearFilters}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
          <div className="sm:col-span-2">
            <label htmlFor="timeline-search" className="block text-[11px] font-mono uppercase text-slate-archival mb-1">
              Search Milestones
            </label>
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-archival absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
              <input
                id="timeline-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Keyword, catalog ID, institution…"
                className="w-full bg-ivory border border-hairline rounded-sm pl-9 pr-3 py-2 text-sm text-ink"
              />
            </div>
          </div>

          <div>
            <label htmlFor="timeline-scope" className="block text-[11px] font-mono uppercase text-slate-archival mb-1">
              {t.timeline.filterScope}
            </label>
            <select
              id="timeline-scope"
              value={selectedScope}
              onChange={(e) => setSelectedScope(e.target.value)}
              className="w-full bg-ivory border border-hairline rounded-sm px-2.5 py-2 text-sm text-ink"
            >
              <option value="ALL">{t.common.all}</option>
              {SCOPES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="timeline-type" className="block text-[11px] font-mono uppercase text-slate-archival mb-1">
              {t.timeline.filterType}
            </label>
            <select
              id="timeline-type"
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="w-full bg-ivory border border-hairline rounded-sm px-2.5 py-2 text-sm text-ink"
            >
              <option value="ALL">{t.common.all}</option>
              {TIMELINE_RECORD_TYPES.map((rt: TimelineRecordType) => (
                <option key={rt} value={rt}>
                  {rt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="timeline-status" className="block text-[11px] font-mono uppercase text-slate-archival mb-1">
              {t.timeline.filterStatus}
            </label>
            <select
              id="timeline-status"
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full bg-ivory border border-hairline rounded-sm px-2.5 py-2 text-sm text-ink"
            >
              <option value="ALL">{t.common.all}</option>
              {(Object.keys(VERIFICATION_STATUSES) as VerificationStatus[]).map(
                (st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                )
              )}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label htmlFor="timeline-from" className="block text-[11px] font-mono uppercase text-slate-archival mb-1">
                {t.timeline.yearFrom}
              </label>
              <input
                id="timeline-from"
                type="number"
                min={1970}
                max={2030}
                value={yearFrom}
                onChange={(e) => setYearFrom(e.target.value)}
                placeholder="1975"
                className="w-full bg-ivory border border-hairline rounded-sm px-2.5 py-2 text-sm text-ink font-mono"
              />
            </div>
            <div>
              <label htmlFor="timeline-to" className="block text-[11px] font-mono uppercase text-slate-archival mb-1">
                {t.timeline.yearTo}
              </label>
              <input
                id="timeline-to"
                type="number"
                min={1970}
                max={2030}
                value={yearTo}
                onChange={(e) => setYearTo(e.target.value)}
                placeholder="2026"
                className="w-full bg-ivory border border-hairline rounded-sm px-2.5 py-2 text-sm text-ink font-mono"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Results */}
      {filteredEvents.length === 0 ? (
        <EmptyArchiveState
          action={
            <button
              type="button"
              onClick={resetFilters}
              className="px-4 py-2 rounded-sm bg-burgundy text-ivory text-xs font-medium hover:bg-burgundy-hover"
            >
              {t.common.clearFilters}
            </button>
          }
        />
      ) : layoutMode === "horizontal" ? (
        /* Horizontal Scrubber Timeline (Desktop) */
        <div className="overflow-x-auto pb-4">
          <ol className="flex gap-5 min-w-max pt-4 border-t-2 border-crimson/55">
            {filteredEvents.map((ev) => {
              const era = erasById.get(ev.eraId);
              return (
                <li
                  key={ev.id}
                  className="w-80 shrink-0 glass-panel glass-panel--interactive rounded-sm p-5 flex flex-col justify-between relative"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="font-mono text-sm font-bold text-crimson-deep">
                        {ev.sortYear}
                      </span>
                      <CatalogIdBadge catalogId={ev.catalogId} />
                    </div>
                    <p className="font-mono text-xs text-slate-archival mb-2">
                      {ev.eventDate.displayEn}
                    </p>
                    <h2 className="font-serif text-lg font-bold text-ink leading-snug">
                      {locale === "ha" && ev.titleHa ? ev.titleHa : ev.title}
                    </h2>
                    <p className="text-xs text-slate-archival mt-2 line-clamp-3 leading-relaxed">
                      {locale === "ha" && ev.descriptionHa
                        ? ev.descriptionHa
                        : ev.description}
                    </p>
                    {era ? (
                      <p className="font-mono text-[10px] uppercase tracking-wider text-gold-accessible mt-3">
                        Era {era.eraNumber} · {ev.scope} · {ev.recordType}
                      </p>
                    ) : null}
                  </div>
                  <div className="pt-4 mt-4 border-t border-stone-warm/65 space-y-2.5">
                    <VerificationBadge status={ev.verificationStatus} compact />
                    <button
                      type="button"
                      onClick={() => setActiveEventId(ev.catalogId)}
                      className="w-full py-2 px-3 rounded-sm glass-pill text-xs font-medium text-crimson-deep"
                    >
                      {t.common.openDossier}
                    </button>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      ) : (
        /* Vertical Reading Timeline with Scroll-Linked Crimson Progress Spine (Section 6.5) */
        <ol
          ref={timelineListRef}
          className="relative pl-7 sm:pl-10 space-y-6"
        >
          <TimelineScrollSpine containerRef={timelineListRef} />
          {filteredEvents.map((ev, idx) => {
            const era = erasById.get(ev.eraId);
            return (
              <li key={ev.id} className="relative">
                {/* Restrained Heritage Crimson Milestone Node */}
                <span
                  className="absolute -left-[22px] sm:-left-[30px] top-6 w-3.5 h-3.5 rounded-full bg-gallery-white border-2 border-crimson shadow-[0_0_0_4px_rgba(185,28,28,0.12)]"
                  aria-hidden="true"
                />
                <ScrollReveal delay={Math.min(idx * 0.025, 0.12)}>
                  <article className="glass-panel glass-panel--interactive rounded-sm p-5 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-stone-warm/65">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-crimson-deep">
                          <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>
                            {locale === "ha" && ev.eventDate.displayHa
                              ? ev.eventDate.displayHa
                              : ev.eventDate.displayEn}
                          </span>
                        </span>
                        <DatePrecisionTag precision={ev.eventDate.precision} />
                      </div>
                      <CatalogIdBadge catalogId={ev.catalogId} />
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
                      <div className="lg:col-span-9 space-y-2">
                        <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-archival">
                          <span className="glass-pill px-2 py-0.5 rounded-[2px] text-ink">
                            {ev.recordType}
                          </span>
                          <span>{ev.scope}</span>
                          <span>·</span>
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="w-3 h-3 text-crimson-deep" aria-hidden="true" />
                            {ev.location}
                          </span>
                        </div>

                        <h2 className="font-serif text-xl font-bold text-ink leading-snug">
                          <button
                            type="button"
                            onClick={() => setActiveEventId(ev.catalogId)}
                            className="text-left hover:text-crimson-deep transition-colors"
                          >
                            {locale === "ha" && ev.titleHa ? ev.titleHa : ev.title}
                          </button>
                        </h2>

                        <p className="text-sm text-slate-archival leading-relaxed">
                          {locale === "ha" && ev.descriptionHa
                            ? ev.descriptionHa
                            : ev.description}
                        </p>

                        {ev.eventDate.uncertaintyNote ? (
                          <p className="text-xs text-brand-deep bg-brand-light border border-brand-primary/25 px-3 py-1.5 rounded-sm inline-flex items-start gap-1.5">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                            <span>{ev.eventDate.uncertaintyNote}</span>
                          </p>
                        ) : null}
                      </div>

                      <div className="lg:col-span-3 flex flex-col items-start lg:items-end gap-2.5">
                        <VerificationBadge status={ev.verificationStatus} compact />
                        {era ? (
                          <Link
                            href={`/eras/${era.slug}`}
                            className="font-mono text-[11px] text-gold-accessible hover:text-crimson-deep underline underline-offset-2"
                          >
                            Era {era.eraNumber}: {era.title.slice(0, 28)}…
                          </Link>
                        ) : null}
                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setActiveEventId(ev.catalogId)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-sm bg-crimson-deep text-gallery-white text-xs font-medium hover:bg-crimson-obsidian transition-colors"
                          >
                            <span>{t.common.openDossier}</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                          <Link
                            href={`/timeline/${ev.id}`}
                            className="inline-flex items-center gap-1 px-3 py-2 rounded-sm glass-pill text-xs font-mono hover:text-crimson-deep"
                          >
                            Full Page
                          </Link>
                        </div>
                      </div>
                    </div>
                  </article>
                </ScrollReveal>
              </li>
            );
          })}
        </ol>
      )}

      {/* Frosted Slide-Over Archival Dossier Drawer (Section 7.2) */}
      <AnimatePresence>
        {activeEvent ? (
          <motion.div
            key="timeline-dossier-backdrop"
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 bg-crimson-obsidian/45 backdrop-blur-sm flex justify-end"
            role="dialog"
            aria-modal="true"
            aria-labelledby="dossier-title"
            onClick={(e) => {
              if (e.target === e.currentTarget) setActiveEventId(null);
            }}
          >
            <motion.div
              initial={prefersReduced ? false : { x: "100%" }}
              animate={{ x: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { x: "100%" }}
              transition={{ type: "spring", ...ARCHIVE_SPRING }}
              className="glass-drawer w-full max-w-2xl h-full overflow-y-auto p-6 sm:p-8 space-y-6"
            >
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-stone-warm/70">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <CatalogIdBadge catalogId={activeEvent.catalogId} />
                    <VerificationBadge
                      status={activeEvent.verificationStatus}
                      compact
                    />
                  </div>
                  <h2
                    id="dossier-title"
                    className="font-serif text-2xl font-bold text-ink leading-snug"
                  >
                    {locale === "ha" && activeEvent.titleHa
                      ? activeEvent.titleHa
                      : activeEvent.title}
                  </h2>
                </div>
                <button
                  ref={closeDrawerBtnRef}
                  type="button"
                  onClick={() => setActiveEventId(null)}
                  className="glass-pill p-2.5 rounded-sm min-w-[42px] min-h-[42px] inline-flex items-center justify-center"
                  aria-label={t.timeline.closeDossier}
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

            {/* Metadata Placard */}
            <dl className="archive-surface rounded-sm p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <dt className="font-mono uppercase text-slate-archival">
                  {t.common.date}
                </dt>
                <dd className="text-ink font-medium mt-0.5 flex flex-wrap items-center gap-1.5">
                  <span>{activeEvent.eventDate.displayEn}</span>
                  <DatePrecisionTag precision={activeEvent.eventDate.precision} />
                </dd>
              </div>
              <div>
                <dt className="font-mono uppercase text-slate-archival">
                  {t.common.institution}
                </dt>
                <dd className="text-ink font-medium mt-0.5">
                  {activeEvent.institutionalContext}
                </dd>
              </div>
              <div>
                <dt className="font-mono uppercase text-slate-archival">
                  {t.common.location}
                </dt>
                <dd className="text-ink mt-0.5">
                  {activeEvent.location} ({activeEvent.scope})
                </dd>
              </div>
              <div>
                <dt className="font-mono uppercase text-slate-archival">
                  Associated Era
                </dt>
                <dd className="mt-0.5">
                  {erasById.get(activeEvent.eraId) ? (
                    <Link
                      href={`/eras/${erasById.get(activeEvent.eraId)!.slug}`}
                      className="text-burgundy underline underline-offset-2 font-medium"
                    >
                      Era {erasById.get(activeEvent.eraId)!.eraNumber} —{" "}
                      {erasById.get(activeEvent.eraId)!.title}
                    </Link>
                  ) : (
                    "—"
                  )}
                </dd>
              </div>
            </dl>

            <div className="space-y-2">
              <h3 className="font-serif text-base font-bold text-ink">
                Neutral Historical Summary
              </h3>
              <p className="text-sm text-ink/90 leading-relaxed">
                {activeEvent.description}
              </p>
              {activeEvent.eventDate.uncertaintyNote ? (
                <p className="text-xs text-brand-deep bg-brand-light border border-brand-primary/25 p-3 rounded-sm">
                  <strong>Date Validation Note:</strong>{" "}
                  {activeEvent.eventDate.uncertaintyNote}
                </p>
              ) : null}
            </div>

            {/* Linked Projects */}
            {activeEvent.relatedProjectIds.length > 0 ? (
              <div className="space-y-2">
                <h3 className="font-serif text-base font-bold text-ink flex items-center gap-1.5">
                  <FolderKanban className="w-4 h-4 text-gold-accessible" aria-hidden="true" />
                  <span>{t.timeline.relatedProjects}</span>
                </h3>
                <ul className="space-y-2">
                  {activeEvent.relatedProjectIds.map((pid) => {
                    const prj = projectsById.get(pid);
                    if (!prj) return null;
                    return (
                      <li key={pid}>
                        <Link
                          href={`/legacy/${prj.id}`}
                          className="block archive-card p-3 rounded-sm hover:border-burgundy"
                        >
                          <span className="font-mono text-[11px] text-slate-archival">
                            {prj.catalogId} · {prj.lga}
                          </span>
                          <p className="text-sm font-medium text-burgundy mt-0.5">
                            {prj.title}
                          </p>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ) : null}

            {/* Linked Documents */}
            {activeEvent.relatedDocumentIds.length > 0 ? (
              <div className="space-y-2">
                <h3 className="font-serif text-base font-bold text-ink flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-gold-accessible" aria-hidden="true" />
                  <span>{t.timeline.relatedDocuments}</span>
                </h3>
                <ul className="space-y-2">
                  {activeEvent.relatedDocumentIds.map((did) => {
                    const doc = docsById.get(did);
                    if (!doc) return null;
                    return (
                      <li key={did}>
                        <Link
                          href={`/library/${doc.id}`}
                          className="block archive-card p-3 rounded-sm hover:border-burgundy"
                        >
                          <span className="font-mono text-[11px] text-slate-archival">
                            {doc.catalogId} · {doc.documentType}
                          </span>
                          <p className="text-sm font-medium text-burgundy mt-0.5">
                            {doc.title}
                          </p>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ) : null}

            {/* Contested Flag */}
            {activeEvent.relatedContestedIds.length > 0 ? (
              <div className="bg-[#F5E8EA] border border-[#D8B4BA] rounded-sm p-4 text-xs text-ink">
                <p className="font-semibold text-burgundy flex items-center gap-1.5 mb-1">
                  <Scale className="w-4 h-4" aria-hidden="true" />
                  <span>Linked Contested Historical Record</span>
                </p>
                <p className="leading-relaxed">
                  Competing accounts or independent fact-checks are preserved for this milestone. Inspect the associated Era Chapter&apos;s Contested Context section for all documented viewpoints.
                </p>
              </div>
            ) : null}

            {/* Citations */}
            <div className="space-y-3">
              <h3 className="font-serif text-base font-bold text-ink">
                {t.timeline.sourceCitations}
              </h3>
              <CitationList
                citations={activeEvent.citations}
                sourcesById={sourcesById}
              />
            </div>

            {/* Deep Link Footer */}
            <div className="pt-4 border-t border-hairline flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => handleCopyDeepLink(activeEvent.catalogId)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-sm bg-parchment border border-hairline text-xs font-medium text-ink hover:border-burgundy"
              >
                {copiedLink ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-olive" aria-hidden="true" />
                    <span>Deep Link Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy Permanent Record Link</span>
                  </>
                )}
              </button>
              <div className="flex flex-wrap items-center gap-2">
                <Link
                  href={`/timeline/${activeEvent.id}`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-sm glass-pill text-xs font-medium text-crimson-deep"
                >
                  <span>Open Canonical Event Page</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  onClick={() => setActiveEventId(null)}
                  className="px-4 py-2 rounded-sm bg-crimson-deep text-gallery-white text-xs font-medium hover:bg-crimson-obsidian"
                >
                  {t.timeline.closeDossier}
                </button>
              </div>
            </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
      </div>
    </div>
  );
}
