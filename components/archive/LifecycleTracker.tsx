"use client";

import React from "react";
import { Check, CircleDashed } from "lucide-react";
import type { ProjectLifecycleEvent, ProjectLifecycleStage } from "@/types/archive";
import { PROJECT_LIFECYCLE_STAGES } from "@/lib/archive/constants";
import { VerificationBadge } from "./ArchivalBadges";
import { useLanguage } from "@/lib/i18n/context";

/**
 * Seven-Stage Project Lifecycle Tracker (Module 04)
 *
 * Explicitly preserves all seven distinct stages (Announced -> Approved ->
 * Commenced -> Completed -> Commissioned -> Operational -> Independently Evaluated)
 * so documented milestones are never conflated with undocumented stages.
 */
export function LifecycleTracker({
  events,
  compact = false,
}: {
  events: ProjectLifecycleEvent[];
  compact?: boolean;
}) {
  const { locale } = useLanguage();
  const eventsByStage = new Map<ProjectLifecycleStage, ProjectLifecycleEvent[]>();

  for (const ev of events) {
    const existing = eventsByStage.get(ev.stage) ?? [];
    existing.push(ev);
    eventsByStage.set(ev.stage, existing);
  }

  if (compact) {
    return (
      <div
        className="flex flex-wrap gap-1.5"
        aria-label="Documented project lifecycle stages"
      >
        {PROJECT_LIFECYCLE_STAGES.map(({ stage, labelHa }) => {
          const hasStage = eventsByStage.has(stage);
          return (
            <span
              key={stage}
              className={`inline-flex items-center gap-1 text-[11px] font-mono px-2 py-0.5 rounded-sm border ${
                hasStage
                  ? "bg-[#E9F0EB] text-olive border-[#B9CEBF] font-medium"
                  : "bg-ivory text-slate-archival/70 border-hairline border-dashed"
              }`}
              title={
                hasStage
                  ? `Documented milestone: ${stage}`
                  : `No documented evidence recorded for stage: ${stage}`
              }
            >
              {hasStage ? (
                <Check className="w-3 h-3 shrink-0" aria-hidden="true" />
              ) : (
                <CircleDashed className="w-3 h-3 shrink-0 opacity-60" aria-hidden="true" />
              )}
              <span>{locale === "ha" ? labelHa : stage}</span>
            </span>
          );
        })}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Horizontal 7-stage indicator bar */}
      <ol className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
        {PROJECT_LIFECYCLE_STAGES.map(({ stage, order, labelHa, descriptionEn }) => {
          const stageEvents = eventsByStage.get(stage) ?? [];
          const documented = stageEvents.length > 0;
          return (
            <li
              key={stage}
              className={`p-3 rounded-sm border text-left ${
                documented
                  ? "bg-[#F1F6F2] border-[#B9CEBF]"
                  : "bg-ivory border-hairline border-dashed opacity-80"
              }`}
              title={descriptionEn}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-mono text-[10px] text-slate-archival">
                  0{order}
                </span>
                {documented ? (
                  <span className="w-4 h-4 rounded-full bg-olive text-ivory inline-flex items-center justify-center">
                    <Check className="w-2.5 h-2.5" aria-hidden="true" />
                  </span>
                ) : (
                  <CircleDashed
                    className="w-3.5 h-3.5 text-slate-archival/60"
                    aria-hidden="true"
                  />
                )}
              </div>
              <p
                className={`text-xs font-semibold leading-snug ${
                  documented ? "text-ink" : "text-slate-archival"
                }`}
              >
                {locale === "ha" ? labelHa : stage}
              </p>
              <p className="text-[11px] font-mono text-slate-archival mt-1">
                {documented
                  ? stageEvents[0]?.eventDate.displayEn
                  : locale === "ha"
                  ? "Ba a tabbatar ba"
                  : "Not documented"}
              </p>
            </li>
          );
        })}
      </ol>

      {/* Detailed chronological milestone cards */}
      <div className="space-y-3 pt-2">
        {events.map((ev) => (
          <div
            key={ev.id}
            className="archive-card rounded-sm p-4 flex flex-col sm:flex-row sm:items-start justify-between gap-3"
          >
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-burgundy">
                  {ev.stage}
                </span>
                <span className="text-hairline">·</span>
                <span className="font-mono text-xs text-slate-archival">
                  {ev.eventDate.displayEn}
                </span>
              </div>
              <p className="text-sm text-ink leading-relaxed">{ev.description}</p>
            </div>
            <div className="shrink-0">
              <VerificationBadge status={ev.verificationStatus} compact />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
