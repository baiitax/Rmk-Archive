import React from "react";
import Link from "next/link";
import { ArrowRight, FileSearch, Home, Search } from "lucide-react";
import { BrandMark } from "@/components/branding/BrandMark";

export default function NotFound() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center space-y-6">
      <div className="flex items-center justify-center gap-3">
        <BrandMark size="lg" />
        <FileSearch className="w-9 h-9 text-crimson-deep" aria-hidden="true" />
      </div>
      <div className="space-y-2">
        <p className="font-mono text-xs uppercase tracking-widest text-crimson-deep">
          HTTP 404 · Archival Record Not Found
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-ink">
          Requested Archival Record Is Unavailable
        </h1>
        <p className="text-sm sm:text-base text-slate-archival leading-relaxed max-w-xl mx-auto">
          The requested catalog record does not exist, remains in unpublished
          editorial review, or has moved to a canonical archival identifier.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-3 pt-1">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-crimson-deep text-gallery-white text-sm font-medium hover:bg-crimson-obsidian transition-colors"
        >
          <Home className="w-4 h-4" aria-hidden="true" />
          <span>Return to Archive Home</span>
        </Link>
        <Link
          href="/search"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm glass-pill text-sm font-medium"
        >
          <Search className="w-4 h-4" aria-hidden="true" />
          <span>Search the Archive</span>
        </Link>
      </div>

      <div className="pt-6 border-t border-stone-warm/60 grid grid-cols-2 sm:grid-cols-4 gap-3 text-left">
        {[
          { href: "/timeline", label: "Historical Timeline" },
          { href: "/eras", label: "Era Directory" },
          { href: "/legacy", label: "Legacy Database" },
          { href: "/library", label: "Document Library" },
        ].map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="glass-panel rounded-sm p-3 text-xs font-mono text-ink hover:text-crimson-deep flex items-center justify-between gap-1"
          >
            <span>{item.label}</span>
            <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </Link>
        ))}
      </div>
    </div>
  );
}
