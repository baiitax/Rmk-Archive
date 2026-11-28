"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, Home, RefreshCw, Search } from "lucide-react";
import { BrandMark } from "@/components/branding/BrandMark";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    if (process.env.NODE_ENV === "development") {
      console.error("[Kwankwaso Archive Error Boundary]", error.message);
    }
  }, [error]);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center space-y-6">
      <div className="flex items-center justify-center gap-3">
        <BrandMark size="md" variant="primary" />
        <span className="inline-flex items-center justify-center w-10 h-10 rounded-sm bg-brand-light text-brand-primary border border-brand-primary/25">
          <AlertTriangle className="w-5 h-5" aria-hidden="true" />
        </span>
      </div>
      <div className="space-y-2.5">
        <p className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-brand-primary">
          Archival Retrieval Interrupted
        </p>
        <h1 className="font-display text-section-fluid font-bold text-ink">
          Unable to Render This Archival View
        </h1>
        <p className="text-sm sm:text-base text-slate-archival leading-relaxed max-w-xl mx-auto">
          An unexpected application error interrupted rendering. No historical
          records have been altered. Retry loading this page or continue
          exploring the archive below.
        </p>
        {error.digest ? (
          <p className="font-mono text-xs text-muted pt-1">
            Reference Digest: {error.digest}
          </p>
        ) : null}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <button
          type="button"
          onClick={() => reset()}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-brand-primary hover:bg-brand-deep text-white text-sm font-semibold shadow-brand-sm transition-colors"
        >
          <RefreshCw className="w-4 h-4" aria-hidden="true" />
          <span>Retry Loading Page</span>
        </button>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm glass-pill text-sm font-semibold"
        >
          <Home className="w-4 h-4" aria-hidden="true" />
          <span>Archive Home</span>
        </Link>
        <Link
          href="/search"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm glass-pill text-sm font-semibold"
        >
          <Search className="w-4 h-4" aria-hidden="true" />
          <span>Search Archive</span>
        </Link>
      </div>
    </div>
  );
}
