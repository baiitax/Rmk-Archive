"use client";

import React from "react";
import Link from "next/link";
import { AlertTriangle, LayoutDashboard, RefreshCw } from "lucide-react";
import { BrandMark } from "@/components/branding/BrandMark";

export default function AdminError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="max-w-xl mx-auto my-12 rounded-sm bg-surface-white border border-hairline p-8 text-center space-y-5 shadow-museum-sm">
      <div className="flex items-center justify-center gap-3">
        <BrandMark size="md" />
        <div className="inline-flex items-center justify-center w-11 h-11 rounded-sm bg-brand-light text-brand-primary border border-brand-primary/25">
          <AlertTriangle className="w-5 h-5" aria-hidden="true" />
        </div>
      </div>
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-primary">
          Editorial Workbench Recovery
        </p>
        <h1 className="font-display text-2xl font-bold text-ink">
          Administrative View Interrupted
        </h1>
        <p className="text-sm text-slate-archival leading-relaxed">
          This editorial module could not complete loading. Your draft records
          remain safe. Retry the request or return to the dashboard overview.
        </p>
        {error.digest ? (
          <p className="font-mono text-xs text-muted">
            Digest: {error.digest}
          </p>
        ) : null}
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => reset()}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-brand-primary hover:bg-brand-deep text-white text-sm font-semibold transition-colors"
        >
          <RefreshCw className="w-4 h-4" aria-hidden="true" />
          <span>Retry Module</span>
        </button>
        <Link
          href="/admin"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-sm border border-hairline text-sm font-semibold text-ink hover:border-brand-primary hover:text-brand-primary"
        >
          <LayoutDashboard className="w-4 h-4" aria-hidden="true" />
          <span>Dashboard Overview</span>
        </Link>
      </div>
    </div>
  );
}
