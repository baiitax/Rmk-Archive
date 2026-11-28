import React from "react";

/**
 * Contextual Content Skeletons (Master Prompt 05 · Section 4.4)
 *
 * Uses brand-harmonized surface tokens with reduced-motion-safe shimmer.
 */

export function GenericArchiveSkeleton() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading archival page"
      className="min-h-[70vh] bg-surface-warm"
    >
      {/* Masthead band skeleton */}
      <div className="surface-cinema py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-archive mx-auto space-y-4">
          <div className="h-3 w-44 rounded-sm bg-white/15" />
          <div className="h-11 w-3/4 max-w-2xl rounded-sm bg-white/20" />
          <div className="h-4 w-full max-w-xl rounded-sm bg-white/15" />
        </div>
      </div>

      {/* Content body skeleton */}
      <div className="max-w-archive mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="rounded-sm bg-surface-white border border-hairline p-5 space-y-3"
            >
              <div className="h-3 w-28 rounded-sm skeleton-block" />
              <div className="h-6 w-4/5 rounded-sm skeleton-block" />
              <div className="h-16 w-full rounded-sm skeleton-block" />
            </div>
          ))}
        </div>
      </div>
      <span className="sr-only">Loading archival content…</span>
    </div>
  );
}

export function ProjectArchiveSkeleton() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading Master Project Register"
      className="space-y-8 py-4"
    >
      {/* Executive overview banner skeleton */}
      <div className="rounded-sm surface-cinema p-6 sm:p-7 space-y-5">
        <div className="space-y-2.5 max-w-2xl">
          <div className="h-3 w-56 rounded-sm bg-white/20" />
          <div className="h-9 w-4/5 rounded-sm bg-white/20" />
          <div className="h-4 w-full rounded-sm bg-white/15" />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className="h-20 rounded-sm bg-white/10" />
          ))}
        </div>
      </div>

      {/* Filter bar skeleton */}
      <div className="rounded-sm bg-surface-white border border-hairline p-5 space-y-4">
        <div className="flex flex-wrap gap-2">
          <div className="h-9 w-36 rounded-sm skeleton-block" />
          <div className="h-9 w-36 rounded-sm skeleton-block" />
          <div className="h-9 w-36 rounded-sm skeleton-block" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-5 h-10 rounded-sm skeleton-block" />
          <div className="md:col-span-3 h-10 rounded-sm skeleton-block" />
          <div className="md:col-span-2 h-10 rounded-sm skeleton-block" />
          <div className="md:col-span-2 h-10 rounded-sm skeleton-block" />
        </div>
        <div className="h-4 w-64 rounded-sm skeleton-block" />
      </div>

      {/* Results & project card skeletons */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <div
            key={n}
            className="rounded-sm bg-surface-white border border-hairline p-5 space-y-3"
          >
            <div className="flex justify-between">
              <div className="h-4 w-28 rounded-sm skeleton-block" />
              <div className="h-4 w-16 rounded-sm skeleton-block" />
            </div>
            <div className="h-6 w-5/6 rounded-sm skeleton-block" />
            <div className="h-12 w-full rounded-sm skeleton-block" />
            <div className="h-4 w-2/3 rounded-sm skeleton-block" />
          </div>
        ))}
      </div>
      <span className="sr-only">Loading project archive and filters…</span>
    </div>
  );
}

export function ProjectDetailSkeleton() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading project dossier"
      className="min-h-[70vh] bg-surface-warm"
    >
      <div className="surface-cinema py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-archive mx-auto space-y-4">
          <div className="h-3 w-48 rounded-sm bg-white/15" />
          <div className="h-12 w-3/4 max-w-3xl rounded-sm bg-white/20" />
          <div className="flex gap-2 pt-2">
            <div className="h-6 w-28 rounded-sm bg-white/15" />
            <div className="h-6 w-36 rounded-sm bg-white/15" />
            <div className="h-6 w-32 rounded-sm bg-white/15" />
          </div>
        </div>
      </div>

      <div className="max-w-archive mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-6">
          <div className="aspect-[16/9] rounded-sm skeleton-block border border-hairline" />
          <div className="space-y-3">
            <div className="h-6 w-48 rounded-sm skeleton-block" />
            <div className="h-4 w-full rounded-sm skeleton-block" />
            <div className="h-4 w-11/12 rounded-sm skeleton-block" />
            <div className="h-4 w-4/5 rounded-sm skeleton-block" />
          </div>
        </div>
        <div className="lg:col-span-4 space-y-4">
          <div className="h-56 rounded-sm bg-surface-white border border-hairline p-5 space-y-3">
            <div className="h-4 w-32 rounded-sm skeleton-block" />
            <div className="h-4 w-full rounded-sm skeleton-block" />
            <div className="h-4 w-3/4 rounded-sm skeleton-block" />
            <div className="h-4 w-5/6 rounded-sm skeleton-block" />
          </div>
        </div>
      </div>
      <span className="sr-only">Loading project dossier details…</span>
    </div>
  );
}

export function DocumentLibrarySkeleton() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading document library"
      className="space-y-6 py-4"
    >
      <div className="rounded-sm bg-surface-white border border-hairline p-5 grid grid-cols-1 md:grid-cols-4 gap-3">
        <div className="md:col-span-2 h-10 rounded-sm skeleton-block" />
        <div className="h-10 rounded-sm skeleton-block" />
        <div className="h-10 rounded-sm skeleton-block" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <div
            key={n}
            className="rounded-sm bg-surface-white border border-hairline overflow-hidden"
          >
            <div className="h-40 w-full skeleton-block" />
            <div className="p-5 space-y-2.5">
              <div className="h-3 w-28 rounded-sm skeleton-block" />
              <div className="h-5 w-4/5 rounded-sm skeleton-block" />
              <div className="h-10 w-full rounded-sm skeleton-block" />
            </div>
          </div>
        ))}
      </div>
      <span className="sr-only">Loading document library items…</span>
    </div>
  );
}

export function TimelineSkeleton() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading historical timeline"
      className="space-y-6 py-4"
    >
      <div className="flex flex-wrap gap-2">
        {[1, 2, 3, 4, 5].map((n) => (
          <div key={n} className="h-9 w-28 rounded-sm skeleton-block" />
        ))}
      </div>
      <div className="relative pl-8 sm:pl-10 space-y-6 border-l-2 border-brand-primary/30 ml-3">
        {[1, 2, 3, 4].map((n) => (
          <div
            key={n}
            className="relative rounded-sm bg-surface-white border border-hairline p-5 space-y-3"
          >
            <span
              aria-hidden="true"
              className="absolute -left-[41px] sm:-left-[49px] top-6 w-4 h-4 rounded-full bg-brand-primary/40 border-2 border-surface-warm"
            />
            <div className="h-4 w-32 rounded-sm skeleton-block" />
            <div className="h-6 w-3/4 rounded-sm skeleton-block" />
            <div className="h-14 w-full rounded-sm skeleton-block" />
          </div>
        ))}
      </div>
      <span className="sr-only">Loading historical timeline milestones…</span>
    </div>
  );
}

export function AdminDashboardSkeleton() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading editorial workbench dashboard"
      className="space-y-6"
    >
      <div className="space-y-2">
        <div className="h-3 w-40 rounded-sm skeleton-block" />
        <div className="h-8 w-72 rounded-sm skeleton-block" />
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((n) => (
          <div
            key={n}
            className="h-24 rounded-sm bg-surface-white border border-hairline p-4 space-y-2"
          >
            <div className="h-7 w-16 rounded-sm skeleton-block" />
            <div className="h-3 w-28 rounded-sm skeleton-block" />
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 rounded-sm bg-surface-white border border-hairline p-5 space-y-3">
          {[1, 2, 3, 4, 5].map((n) => (
            <div key={n} className="h-10 w-full rounded-sm skeleton-block" />
          ))}
        </div>
        <div className="lg:col-span-4 rounded-sm bg-surface-white border border-hairline p-5 space-y-3">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="h-12 w-full rounded-sm skeleton-block" />
          ))}
        </div>
      </div>
      <span className="sr-only">Loading editorial dashboard…</span>
    </div>
  );
}
