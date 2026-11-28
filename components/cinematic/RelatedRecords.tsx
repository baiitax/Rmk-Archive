import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export interface RelatedRecordLink {
  catalogId: string;
  category: string;
  title: string;
  subtitle?: string;
  href: string;
}

export function RelatedRecords({
  heading = "Connected Archival Records",
  items,
}: {
  heading?: string;
  items: RelatedRecordLink[];
}) {
  if (items.length === 0) return null;

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink">
          {heading}
        </h2>
        <span className="font-mono text-xs text-slate-archival">
          {items.length} linked
        </span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((item) => (
          <Link
            key={`${item.catalogId}-${item.href}`}
            href={item.href}
            className="group bg-gallery-white border border-stone-warm/80 hover:border-crimson/55 rounded-sm p-4 shadow-museum-sm hover:-translate-y-0.5 transition-all flex flex-col justify-between gap-3"
          >
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider">
                <span className="text-crimson-deep font-semibold">
                  {item.catalogId}
                </span>
                <span className="text-slate-archival">{item.category}</span>
              </div>
              <h3 className="font-display text-lg font-semibold text-ink group-hover:text-crimson-deep transition-colors leading-snug">
                {item.title}
              </h3>
              {item.subtitle ? (
                <p className="text-xs text-slate-archival line-clamp-2">
                  {item.subtitle}
                </p>
              ) : null}
            </div>
            <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-crimson-deep">
              <span>Inspect Record</span>
              <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
