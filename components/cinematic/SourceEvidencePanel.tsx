"use client";

import React from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  FileSearch,
  Scale,
  ShieldCheck,
} from "lucide-react";
import { PROJECT_LIFECYCLE_STAGES } from "@/lib/archive/constants";
import { AnimatedSectionHeading } from "./AnimatedSectionHeading";

/**
 * Research Transparency & 7-Stage Lifecycle Visual Section (Section 3.10 & 4.10).
 * Communicates evidentiary rigor visually without making the page look like an academic report.
 */
export function SourceEvidencePanel({
  sourceCount,
  backlogCount,
  correctionsCount,
}: {
  sourceCount: number;
  backlogCount: number;
  correctionsCount: number;
}) {
  const pillars = [
    {
      icon: ShieldCheck,
      title: "Six-Tier Source Hierarchy",
      detail: `${sourceCount} master sources separated across official gazettes, parliamentary records, independent evaluations, journalism, and secondary directories.`,
      href: "/methodology/source-classification",
      cta: "Source Tiers",
    },
    {
      icon: Scale,
      title: "Contested History Preserved",
      detail:
        "Where official claims, audit findings, and successor white papers conflict, competing accounts are preserved side by side rather than suppressed.",
      href: "/methodology/editorial-policy",
      cta: "Editorial Policy",
    },
    {
      icon: FileSearch,
      title: "Explicit Research Gaps",
      detail: `${backlogCount} priority primary-source gaps are openly published where archives, gazettes, or commissioning dates remain unverified.`,
      href: "/research-gaps",
      cta: "View Research Gaps",
    },
    {
      icon: BookOpenCheck,
      title: "Public Corrections Log",
      detail: `${correctionsCount} transparent clarifications and updates logged publicly; submitted evidence enters editorial review and never auto-publishes.`,
      href: "/corrections",
      cta: "Corrections Log",
    },
  ];

  return (
    <section
      aria-labelledby="research-transparency-heading"
      className="py-16 sm:py-24 bg-ivory border-b border-stone-warm/70"
    >
      <div className="max-w-archive mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <AnimatedSectionHeading
          id="research-transparency-heading"
          eyebrow="Credibility & Evidentiary Standards"
          title="How This Record Is Verified"
          description="Visual richness never compromises archival honesty. Every date, budget figure, location, and project status is governed by verifiable source rules."
          action={
            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                href="/methodology"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-charcoal text-ivory hover:bg-crimson-deep text-xs font-mono uppercase tracking-wider transition-colors"
              >
                <span>Full Methodology</span>
                <ArrowRight className="w-3.5 h-3.5 text-gold-light" aria-hidden="true" />
              </Link>
              <Link
                href="/contribute"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-gallery-white hover:border-crimson text-ink border border-stone-warm text-xs font-mono uppercase tracking-wider transition-colors"
              >
                <span>Submit Evidence</span>
              </Link>
            </div>
          }
        />

        {/* 4 Editorial Transparency Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {pillars.map(({ icon: Icon, title, detail, href, cta }) => (
            <article
              key={title}
              className="bg-gallery-white border border-stone-warm/80 rounded-sm p-6 flex flex-col justify-between gap-5 shadow-museum-sm hover:border-crimson/45 transition-colors"
            >
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-sm bg-crimson-deep/10 border border-crimson/20 flex items-center justify-center text-crimson-deep">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-xl font-semibold text-ink">
                  {title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-archival leading-relaxed">
                  {detail}
                </p>
              </div>
              <Link
                href={href}
                className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider font-semibold text-crimson-deep hover:underline"
              >
                <span>{cta}</span>
                <ArrowRight className="w-3 h-3" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>

        {/* Visual 7-Stage Project Lifecycle Guide */}
        <div className="rounded-sm surface-cinema p-6 sm:p-8 border border-gold/25 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="space-y-1">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-gold-light font-semibold">
                Non-Conflation Standard · Seven Distinct Stages
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-ivory">
                An Announced Project Is Never Claimed as Completed
              </h3>
            </div>
            <Link
              href="/project-lifecycle"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-gold-light hover:underline shrink-0"
            >
              <span>Inspect Lifecycle Framework</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-2.5">
            {PROJECT_LIFECYCLE_STAGES.map((st) => (
              <li
                key={st.stage}
                className="glass-cinema rounded-sm p-3.5 flex flex-col justify-between gap-2"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-bold text-gold-light">
                    0{st.order}
                  </span>
                  {st.order >= 5 ? (
                    <CheckCircle2
                      className="w-3.5 h-3.5 text-[#9BD4AC]"
                      aria-hidden="true"
                    />
                  ) : (
                    <AlertTriangle
                      className="w-3.5 h-3.5 text-gold/75"
                      aria-hidden="true"
                    />
                  )}
                </div>
                <p className="font-display text-base font-semibold text-ivory leading-tight">
                  {st.stage}
                </p>
                <p className="text-[11px] text-ivory/65 leading-snug">
                  {st.descriptionEn}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
