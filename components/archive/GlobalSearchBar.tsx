"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { SEARCH_SUGGESTIONS } from "@/lib/search/engine";
import { useLanguage } from "@/lib/i18n/context";

export function GlobalSearchBar({
  initialQuery = "",
  showSuggestions = true,
  compact = false,
}: {
  initialQuery?: string;
  showSuggestions?: boolean;
  compact?: boolean;
}) {
  const router = useRouter();
  const { t } = useLanguage();
  const [query, setQuery] = useState(initialQuery);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    router.push(trimmed ? `/search?q=${encodeURIComponent(trimmed)}` : "/search");
  };

  return (
    <div className="w-full">
      <form
        onSubmit={handleSubmit}
        role="search"
        aria-label="Global archive search"
        className="flex flex-col sm:flex-row gap-2"
      >
        <div className="relative flex-1">
          <Search
            className="w-4 h-4 text-slate-archival absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.common.searchPlaceholder}
            aria-label={t.common.searchButton}
            className={`w-full bg-ivory border border-hairline rounded-sm pl-10 pr-4 text-sm text-ink placeholder:text-slate-archival/75 focus:border-burgundy ${
              compact ? "py-2" : "py-3"
            }`}
          />
        </div>
        <button
          type="submit"
          className={`px-5 font-medium text-sm rounded-sm bg-burgundy text-ivory hover:bg-burgundy-hover transition-colors shrink-0 ${
            compact ? "py-2" : "py-3"
          }`}
        >
          {t.common.searchButton}
        </button>
      </form>

      {showSuggestions ? (
        <div className="mt-2.5 flex flex-wrap items-center gap-1.5 text-xs">
          <span className="font-mono text-[11px] text-slate-archival mr-1">
            Index Leads:
          </span>
          {SEARCH_SUGGESTIONS.slice(0, 7).map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => router.push(`/search?q=${encodeURIComponent(term)}`)}
              className="px-2 py-0.5 rounded-sm bg-parchment border border-hairline text-slate-archival hover:text-burgundy hover:border-burgundy transition-colors font-mono text-[11px]"
            >
              {term}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
