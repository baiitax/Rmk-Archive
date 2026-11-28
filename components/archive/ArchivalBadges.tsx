"use client";

import React from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  FileCheck2,
  Scale,
  ShieldAlert,
} from "lucide-react";
import type {
  DatePrecision,
  SourceTier,
  VerificationStatus,
} from "@/types/archive";
import { SOURCE_TIERS, VERIFICATION_STATUSES } from "@/lib/archive/constants";
import { useLanguage } from "@/lib/i18n/context";

export function CatalogIdBadge({
  catalogId,
  className = "",
}: {
  catalogId: string;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center font-mono text-[11px] tracking-wider uppercase px-2 py-0.5 rounded-sm bg-gallery-white/80 border border-stone-warm/85 text-ink shadow-sm ${className}`}
      title={`Archival Catalog Identifier: ${catalogId}`}
    >
      <span
        className="w-1.5 h-1.5 rounded-full bg-crimson mr-1.5 shrink-0"
        aria-hidden="true"
      />
      {catalogId}
    </span>
  );
}

export function VerificationBadge({
  status,
  compact = false,
}: {
  status: VerificationStatus;
  compact?: boolean;
}) {
  const { locale } = useLanguage();
  const meta = VERIFICATION_STATUSES[status];
  const label = locale === "ha" ? meta.labelHa : status;

  const toneClasses: Record<typeof meta.tone, string> = {
    olive: "bg-[#E9F0EB] text-olive border-[#B9CEBF]",
    navy: "bg-[#E8EEF5] text-navy border-[#B8C7DB]",
    ochre: "bg-brand-light text-brand-primary border-brand-primary/25",
    burgundy: "bg-[#F5E8EA] text-burgundy border-[#D8B4BA]",
    slate: "bg-parchment text-slate-archival border-hairline",
  };

  const Icon =
    status === "Verified"
      ? CheckCircle2
      : status === "Partially Verified"
      ? FileCheck2
      : status === "Contested"
      ? Scale
      : status === "Rejected"
      ? ShieldAlert
      : status === "Pending Primary Source Verification" || status === "Under Review"
      ? Clock
      : AlertTriangle;

  return (
    <span
      className={`inline-flex items-center gap-1.5 border rounded-sm font-medium ${
        compact ? "text-[11px] px-2 py-0.5" : "text-xs px-2.5 py-1"
      } ${toneClasses[meta.tone]}`}
      title={locale === "ha" ? meta.definitionHa : meta.definitionEn}
    >
      <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}

export function SourceTierBadge({
  tier,
  compact = true,
}: {
  tier: SourceTier;
  compact?: boolean;
}) {
  const { locale } = useLanguage();
  const meta = SOURCE_TIERS[tier];
  const text = compact
    ? locale === "ha"
      ? meta.shortLabelHa
      : meta.shortLabelEn
    : locale === "ha"
    ? meta.labelHa
    : meta.labelEn;

  const toneClasses: Record<typeof meta.badgeTone, string> = {
    olive: "bg-[#EBF2ED] text-olive border-[#C0D3C6]",
    navy: "bg-[#E9EFF6] text-navy border-[#BCCBDC]",
    gold: "bg-[#F5EFE2] text-gold-accessible border-[#D9C7A3]",
    ochre: "bg-brand-light text-brand-primary border-brand-primary/25",
    slate: "bg-parchment text-slate-archival border-hairline",
  };

  return (
    <span
      className={`inline-flex items-center font-mono text-[11px] px-2 py-0.5 border rounded-sm ${toneClasses[meta.badgeTone]}`}
      title={meta.evidentiaryValue}
    >
      {text}
    </span>
  );
}

export function DatePrecisionTag({ precision }: { precision: DatePrecision }) {
  const labels: Record<DatePrecision, string> = {
    exact: "Exact Date",
    month_year: "Month & Year",
    year: "Year Only",
    approximate: "Approximate Period",
    range: "Date Range",
    unknown: "Date Unestablished",
  };

  return (
    <span className="inline-flex items-center font-mono text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded-sm bg-parchment text-slate-archival border border-hairline">
      {labels[precision]}
    </span>
  );
}
