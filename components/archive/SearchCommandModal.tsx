"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CornerDownLeft, Search, X } from "lucide-react";
import { SEARCH_SUGGESTIONS, searchArchive } from "@/lib/search/engine";
import { useLanguage } from "@/lib/i18n/context";
import {
  CatalogIdBadge,
  VerificationBadge,
} from "@/components/archive/ArchivalBadges";
import { ARCHIVE_EASE, useAdaptiveMotion } from "@/components/motion/MotionProvider";

/**
 * Institutional Search Command Interface (Section 7.1)
 *
 * Reuses the existing `searchArchive()` engine with Cmd+K / Ctrl+K shortcut,
 * autofocus on open, Escape-to-close, arrow-key selection, and focus restoration.
 */
export function SearchCommandModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const router = useRouter();
  const { t } = useLanguage();
  const { prefersReduced } = useAdaptiveMotion();
  const inputRef = useRef<HTMLInputElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);

  const results = useMemo(() => {
    const trimmed = query.trim();
    if (!trimmed) return null;
    return searchArchive({ q: trimmed, page: 1, pageSize: 8 });
  }, [query]);

  // Autofocus on open & restore prior focus on close
  useEffect(() => {
    if (open) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      const timer = window.setTimeout(() => {
        inputRef.current?.focus();
      }, 30);
      return () => window.clearTimeout(timer);
    } else if (previousFocusRef.current) {
      previousFocusRef.current.focus();
      previousFocusRef.current = null;
    }
  }, [open]);

  // Reset active highlight on query change
  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  // Keyboard navigation inside modal
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }

      const items = results?.items ?? [];
      if (items.length === 0) return;

      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % items.length);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + items.length) % items.length);
      } else if (e.key === "Enter" && items[selectedIndex]) {
        e.preventDefault();
        const target = items[selectedIndex]!.href;
        onClose();
        router.push(target);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose, results, selectedIndex, router]);

  return (
    <AnimatePresence>
      {open ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="command-search-title"
          className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-16 sm:pt-24"
        >
          {/* Frosted Obsidian Backdrop */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-crimson-obsidian/45 backdrop-blur-sm"
            aria-hidden="true"
          />

          {/* Command Surface */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.24, ease: ARCHIVE_EASE }}
            className="relative z-10 w-full max-w-2xl glass-drawer rounded-sm border border-stone-warm overflow-hidden shadow-museum-lg"
          >
            <h2 id="command-search-title" className="sr-only">
              Quick Archive Search
            </h2>

            {/* Search Input Header */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-stone-warm/70 bg-gallery-white/80">
              <Search
                className="w-5 h-5 text-crimson-deep shrink-0"
                aria-hidden="true"
              />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.common.searchPlaceholder}
                aria-label="Search archive records"
                className="flex-1 bg-transparent text-sm sm:text-base text-ink placeholder:text-slate-archival/75 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close archive search dialog"
                className="p-1.5 rounded-sm text-slate-archival hover:text-crimson-deep hover:bg-parchment/70"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Results / Suggestions Body */}
            <div className="max-h-[60vh] overflow-y-auto p-3 sm:p-4 space-y-3 bg-ivory/75">
              {!query.trim() ? (
                <div className="space-y-3 py-2">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-archival px-1">
                    Suggested Historical Queries
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {SEARCH_SUGGESTIONS.map((term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => setQuery(term)}
                        className="glass-pill px-3 py-1.5 rounded-sm font-mono text-xs"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                  <p className="text-xs text-slate-archival px-1 pt-2 border-t border-stone-warm/50">
                    Search across all 8 formal eras, post-2019 records, timeline
                    events, 44 Kano LGAs, legacy projects, documents, master
                    sources, and contested dossiers.
                  </p>
                </div>
              ) : results && results.items.length > 0 ? (
                <ul role="listbox" aria-label="Archive matches" className="space-y-1.5">
                  {results.items.map((item, idx) => {
                    const isSelected = idx === selectedIndex;
                    return (
                      <li key={`${item.category}-${item.id}`} role="option" aria-selected={isSelected}>
                        <Link
                          href={item.href}
                          onClick={onClose}
                          onMouseEnter={() => setSelectedIndex(idx)}
                          className={`block rounded-sm p-3 border transition-colors ${
                            isSelected
                              ? "bg-gallery-white border-crimson/50 shadow-museum-sm"
                              : "bg-gallery-white/60 border-transparent hover:border-stone-warm"
                          }`}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="font-mono text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded-[2px] bg-crimson/10 text-crimson-deep font-semibold">
                                {item.category}
                              </span>
                              <CatalogIdBadge catalogId={item.catalogId} />
                              <span className="font-mono text-[11px] text-slate-archival">
                                {item.dateLabel}
                              </span>
                            </div>
                            <VerificationBadge
                              status={item.verificationStatus}
                              compact
                            />
                          </div>
                          <p className="font-serif text-sm sm:text-base font-bold text-ink mt-1.5">
                            {item.title}
                          </p>
                          <p className="text-xs text-slate-archival line-clamp-1 mt-0.5">
                            {item.excerpt}
                          </p>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <div className="py-10 text-center space-y-2">
                  <p className="font-serif text-base font-semibold text-ink">
                    No matching archival records found for &ldquo;{query.trim()}&rdquo;
                  </p>
                  <p className="text-xs text-slate-archival">
                    Try searching by era year (e.g., 1999, 2011), Kano LGA
                    (Wudil, Madobi), project name, or catalog ID (RMK-PRJ-2001-001).
                  </p>
                </div>
              )}
            </div>

            {/* Footer Controls */}
            <div className="px-4 py-2.5 border-t border-stone-warm/70 bg-gallery-white/90 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-archival">
              <div className="hidden sm:flex items-center gap-3">
                <span className="inline-flex items-center gap-1">
                  <CornerDownLeft className="w-3 h-3" aria-hidden="true" />
                  <span>Open record</span>
                </span>
                <span>↑↓ Navigate</span>
                <span>ESC Close</span>
              </div>
              <Link
                href={
                  query.trim()
                    ? `/search?q=${encodeURIComponent(query.trim())}`
                    : "/search"
                }
                onClick={onClose}
                className="inline-flex items-center gap-1 text-crimson-deep font-semibold hover:underline ml-auto"
              >
                <span>
                  {results && results.total > results.items.length
                    ? `View all ${results.total} results`
                    : "Open Full Search Page"}
                </span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
