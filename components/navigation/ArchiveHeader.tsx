"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  ChevronDown,
  Globe,
  Moon,
  Search,
  Sun,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useLanguage } from "@/lib/i18n/context";
import { useArchiveTheme } from "@/lib/theme/context";
import { BrandWordmark } from "@/components/branding/BrandMark";
import { SearchCommandModal } from "@/components/archive/SearchCommandModal";
import {
  ARCHIVE_EASE,
  useAdaptiveMotion,
} from "@/components/motion/MotionProvider";

interface NavDropdownLink {
  href: string;
  label: string;
  description: string;
}

interface NavGroupItem {
  id: string;
  label: string;
  href?: string;
  matchPrefixes: string[];
  heading?: string;
  children?: NavDropdownLink[];
}

const NAV_ITEMS: NavGroupItem[] = [
  {
    id: "home",
    label: "Home",
    href: "/",
    matchPrefixes: ["/"],
  },
  {
    id: "journey",
    label: "The Journey",
    matchPrefixes: ["/about", "/statistics", "/methodology", "/research-team"],
    heading: "Historical Record & Standards",
    children: [
      {
        href: "/about",
        label: "About the Legacy",
        description: "Mission, scope, and public-service overview",
      },
      {
        href: "/statistics",
        label: "Coverage & Statistics",
        description: "Archival verification metrics and transparency data",
      },
      {
        href: "/methodology",
        label: "Archival Methodology",
        description: "Six-tier source classification and neutrality charter",
      },
      {
        href: "/methodology/verification",
        label: "Verification Badges",
        description: "How historical claims and records are audited",
      },
    ],
  },
  {
    id: "administrations",
    label: "Administrations",
    matchPrefixes: ["/eras"],
    heading: "Public-Service Chapters (1975–Present)",
    children: [
      {
        href: "/eras",
        label: "All Public-Service Eras",
        description: "Complete nine-chapter chronological directory",
      },
      {
        href: "/eras/first-tenure-governor-of-kano-state",
        label: "Governor — 1st Term (1999–2003)",
        description: "Administration A: 105 canonical records & KUT Wudil",
      },
      {
        href: "/eras/minister-of-defence",
        label: "Minister of Defence (2003–2007)",
        description: "Federal cabinet oversight and military reform",
      },
      {
        href: "/eras/second-tenure-governor-of-kano-state",
        label: "Governor — 2nd Term (2011–2015)",
        description: "Administration B: 140 records, NWU, flyovers & cities",
      },
      {
        href: "/eras/senator-kano-central-8th-assembly",
        label: "Senator, Kano Central (2015–2019)",
        description: "8th National Assembly planning & economic affairs",
      },
      {
        href: "/eras/post-office",
        label: "Post-2019 Public Activities",
        description: "National political leadership separated from public office",
      },
    ],
  },
  {
    id: "projects",
    label: "Projects",
    matchPrefixes: ["/legacy", "/locations", "/project-lifecycle"],
    heading: "Public Works & Spatial Ledger",
    children: [
      {
        href: "/legacy",
        label: "Canonical Project Register (234)",
        description: "All 234 unique projects, programmes & activities across 19 sectors",
      },
      {
        href: "/legacy?tab=lgas",
        label: "44-LGA Spatial Matrix",
        description: "Administration A & B breakdown for every Kano LGA",
      },
      {
        href: "/legacy?tab=finances",
        label: "Financial Register (Non-Additive)",
        description: "Audited budgets, contracts, expenditures & DMO data",
      },
      {
        href: "/locations",
        label: "Kano 44 LGAs Explorer",
        description: "Geographic directory of Kano State & federal jurisdictions",
      },
      {
        href: "/project-lifecycle",
        label: "7-Stage Lifecycle Standard",
        description: "Tracking initiation through present-day status",
      },
    ],
  },
  {
    id: "sectors",
    label: "Sectors",
    href: "/sectors",
    matchPrefixes: ["/sectors"],
  },
  {
    id: "timeline",
    label: "Timeline",
    href: "/timeline",
    matchPrefixes: ["/timeline"],
  },
  {
    id: "archive",
    label: "Archive",
    matchPrefixes: [
      "/library",
      "/speeches",
      "/visual-archive",
      "/research-gaps",
      "/corrections",
      "/contribute",
    ],
    heading: "Primary Documents & Media",
    children: [
      {
        href: "/library",
        label: "Document Library",
        description: "Primary records, white papers & reading room",
      },
      {
        href: "/speeches",
        label: "Speeches & Broadcasts",
        description: "Verified public addresses and lectures",
      },
      {
        href: "/visual-archive",
        label: "Photography Archive",
        description: "Curated historical & documentary photographs",
      },
      {
        href: "/research-gaps",
        label: "Open Research Gaps",
        description: "Unverified records and priority unavailable archives",
      },
      {
        href: "/corrections",
        label: "Corrections Log",
        description: "Public version history and transparent errata",
      },
      {
        href: "/contribute",
        label: "Contribute Evidence",
        description: "Submit primary documents or factual corrections",
      },
    ],
  },
];

export function ArchiveHeader() {
  const pathname = usePathname() || "/";
  const { locale, setLocale } = useLanguage();
  const { theme, toggleTheme, mounted: themeMounted } = useArchiveTheme();
  const { shouldReduceMotion } = useAdaptiveMotion();

  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<Record<string, boolean>>(
    { projects: true }
  );
  const [searchOpen, setSearchOpen] = useState(false);

  const navContainerRef = useRef<HTMLDivElement>(null);
  const mobileMenuBtnRef = useRef<HTMLButtonElement>(null);
  const mobileFirstFocusRef = useRef<HTMLButtonElement>(null);
  const closeHoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isHomepage = pathname === "/";
  const isTransparentHeroState = isHomepage && !scrolled && !mobileOpen && !openDropdown;

  const isItemActive = useCallback(
    (item: NavGroupItem) => {
      if (item.href === "/") return pathname === "/";
      return item.matchPrefixes.some(
        (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
      );
    },
    [pathname]
  );

  // Scroll state detection
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Global keyboard shortcuts (Cmd/Ctrl+K search, Escape closes menus)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        if (openDropdown) setOpenDropdown(null);
        if (mobileOpen) {
          setMobileOpen(false);
          mobileMenuBtnRef.current?.focus();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [openDropdown, mobileOpen]);

  // Close dropdown on outside pointer click
  useEffect(() => {
    if (!openDropdown) return;
    const onPointerDown = (e: MouseEvent) => {
      if (
        navContainerRef.current &&
        !navContainerRef.current.contains(e.target as Node)
      ) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [openDropdown]);

  // Close menus on route change
  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  // Lock background scroll & manage focus while mobile overlay is open
  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = setTimeout(() => {
      mobileFirstFocusRef.current?.focus();
    }, 60);
    return () => {
      clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileOpen]);

  const scheduleHoverClose = () => {
    if (closeHoverTimer.current) clearTimeout(closeHoverTimer.current);
    closeHoverTimer.current = setTimeout(() => setOpenDropdown(null), 160);
  };

  const cancelHoverClose = () => {
    if (closeHoverTimer.current) {
      clearTimeout(closeHoverTimer.current);
      closeHoverTimer.current = null;
    }
  };

  const toggleMobileSection = (id: string) => {
    setMobileExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const headerPositionClass = isHomepage ? "fixed top-0 left-0 right-0" : "sticky top-0";

  return (
    <>
      <header
        ref={navContainerRef}
        className={`${headerPositionClass} z-40 h-16 lg:h-[72px] transition-all duration-300 ${
          isTransparentHeroState ? "nav-surface-transparent" : "nav-surface-solid"
        }`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:bg-brand-primary focus:text-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:rounded-sm"
        >
          Skip to main archival content
        </a>

        <div className="max-w-archive mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
          {/* Left: Brand Wordmark */}
          <Link
            href="/"
            className="group flex items-center min-w-0 shrink-0 focus-visible:rounded-sm"
            aria-label="The Kwankwaso Legacy — Digital Historical Archive Home"
          >
            <BrandWordmark
              inverted={isTransparentHeroState}
              compact={false}
              showDescriptor={true}
            />
          </Link>

          {/* Centre: Desktop Navigation (7 Primary Slots with Dropdowns) */}
          <nav
            aria-label="Primary archive navigation"
            className="hidden xl:flex items-center gap-0.5"
          >
            {NAV_ITEMS.map((item) => {
              const active = isItemActive(item);
              const isOpen = openDropdown === item.id;
              const textColor = isTransparentHeroState
                ? active
                  ? "text-white font-semibold"
                  : "text-white/85 hover:text-white"
                : active
                ? "text-brand-primary font-semibold"
                : "text-ink/80 hover:text-brand-primary";

              if (!item.children) {
                return (
                  <Link
                    key={item.id}
                    href={item.href!}
                    aria-current={active ? "page" : undefined}
                    className={`relative px-3 py-2 text-[14px] font-medium rounded-sm transition-colors whitespace-nowrap ${textColor}`}
                  >
                    <span>{item.label}</span>
                    {active ? (
                      <motion.span
                        layoutId={
                          shouldReduceMotion ? undefined : "kwankwasiyya-nav-active"
                        }
                        transition={{ duration: 0.24, ease: ARCHIVE_EASE }}
                        className={`absolute left-3 right-3 -bottom-1 h-[2.5px] rounded-full ${
                          isTransparentHeroState ? "bg-white" : "bg-brand-primary"
                        }`}
                      />
                    ) : null}
                  </Link>
                );
              }

              return (
                <div
                  key={item.id}
                  className="relative"
                  onMouseEnter={() => {
                    cancelHoverClose();
                    setOpenDropdown(item.id);
                  }}
                  onMouseLeave={scheduleHoverClose}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                    onClick={() =>
                      setOpenDropdown((prev) => (prev === item.id ? null : item.id))
                    }
                    className={`relative inline-flex items-center gap-1 px-3 py-2 text-[14px] font-medium rounded-sm transition-colors whitespace-nowrap ${textColor}`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                    {active ? (
                      <motion.span
                        layoutId={
                          shouldReduceMotion ? undefined : "kwankwasiyya-nav-active"
                        }
                        transition={{ duration: 0.24, ease: ARCHIVE_EASE }}
                        className={`absolute left-3 right-3 -bottom-1 h-[2.5px] rounded-full ${
                          isTransparentHeroState ? "bg-white" : "bg-brand-primary"
                        }`}
                      />
                    ) : null}
                  </button>

                  <AnimatePresence>
                    {isOpen ? (
                      <motion.div
                        initial={
                          shouldReduceMotion
                            ? { opacity: 1 }
                            : { opacity: 0, y: 8, scale: 0.98 }
                        }
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={
                          shouldReduceMotion
                            ? { opacity: 0 }
                            : { opacity: 0, y: 6, scale: 0.98 }
                        }
                        transition={{ duration: 0.18, ease: ARCHIVE_EASE }}
                        onMouseEnter={cancelHoverClose}
                        onMouseLeave={scheduleHoverClose}
                        className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[340px] z-50"
                      >
                        <div className="rounded-md bg-surface-white border border-hairline shadow-museum-lg overflow-hidden">
                          <div className="px-4 py-2.5 bg-surface-subtle border-b border-hairline flex items-center justify-between">
                            <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-primary">
                              {item.heading}
                            </span>
                          </div>
                          <ul className="p-2 space-y-0.5">
                            {item.children.map((child) => {
                              const childActive = pathname === child.href;
                              return (
                                <li key={child.href}>
                                  <Link
                                    href={child.href}
                                    onClick={() => setOpenDropdown(null)}
                                    className={`block px-3 py-2.5 rounded-sm transition-colors ${
                                      childActive
                                        ? "bg-brand-light text-brand-primary"
                                        : "hover:bg-surface-subtle text-ink"
                                    }`}
                                  >
                                    <span className="block text-[14px] font-semibold leading-snug">
                                      {child.label}
                                    </span>
                                    <span className="block text-[12px] text-slate-archival mt-0.5 leading-snug">
                                      {child.description}
                                    </span>
                                  </Link>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            })}
          </nav>

          {/* Right Controls: Search, Language, Theme Toggle, Explore Archive CTA & Mobile Menu */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Search Button */}
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Open archive search (Command+K or Ctrl+K)"
              className={`inline-flex items-center gap-2 px-2.5 sm:px-3 py-2 rounded-sm text-xs font-medium border transition-colors ${
                isTransparentHeroState
                  ? "bg-white/10 hover:bg-white/20 border-white/25 text-white"
                  : "bg-surface-white hover:bg-brand-light border-hairline text-ink hover:text-brand-primary hover:border-brand-primary/35"
              }`}
            >
              <Search className="w-4 h-4" aria-hidden="true" />
              <span className="hidden md:inline">Search</span>
              <kbd
                className={`hidden 2xl:inline-block font-mono text-[10px] px-1.5 py-0.5 rounded-[2px] border ${
                  isTransparentHeroState
                    ? "bg-black/25 border-white/20 text-white/85"
                    : "bg-surface-subtle border-hairline text-slate-archival"
                }`}
              >
                ⌘K
              </kbd>
            </button>

            {/* Language Selector (Desktop) */}
            <button
              type="button"
              onClick={() => setLocale(locale === "en" ? "ha" : "en")}
              aria-label="Toggle language between English and Hausa"
              className={`hidden sm:inline-flex items-center gap-1.5 px-2.5 py-2 rounded-sm text-xs font-semibold border transition-colors ${
                isTransparentHeroState
                  ? "bg-white/10 hover:bg-white/20 border-white/25 text-white"
                  : "bg-surface-white hover:bg-brand-light border-hairline text-ink hover:text-brand-primary hover:border-brand-primary/35"
              }`}
            >
              <Globe className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{locale === "en" ? "EN" : "HA"}</span>
            </button>

            {/* Light / Dark Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === "dark"
                  ? "Switch to light warm-white theme"
                  : "Switch to dark charcoal-burgundy theme"
              }
              className={`inline-flex items-center justify-center w-9 h-9 rounded-sm border transition-colors ${
                isTransparentHeroState
                  ? "bg-white/10 hover:bg-white/20 border-white/25 text-white"
                  : "bg-surface-white hover:bg-brand-light border-hairline text-ink hover:text-brand-primary hover:border-brand-primary/35"
              }`}
            >
              {themeMounted && theme === "dark" ? (
                <Sun className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4" aria-hidden="true" />
              )}
            </button>

            {/* Explore Archive Primary CTA (Desktop) */}
            <Link
              href="/legacy"
              className="hidden lg:inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-brand-primary hover:bg-brand-deep text-white text-[13px] font-semibold shadow-brand-sm transition-colors whitespace-nowrap"
            >
              <span>Explore Archive</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>

            {/* Mobile Animated Hamburger-to-X Trigger */}
            <button
              ref={mobileMenuBtnRef}
              type="button"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-overlay"
              aria-label={
                mobileOpen ? "Close navigation menu" : "Open navigation menu"
              }
              onClick={() => setMobileOpen((prev) => !prev)}
              className={`xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-sm border transition-colors ${
                isTransparentHeroState
                  ? "bg-white/10 border-white/25 text-white hover:bg-white/20"
                  : "bg-surface-white border-hairline text-ink hover:border-brand-primary"
              }`}
            >
              <span className="relative w-5 h-4 flex flex-col justify-between">
                <span
                  className={`block h-[2px] w-full rounded-full bg-current transition-transform duration-200 origin-center ${
                    mobileOpen ? "translate-y-[7px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`block h-[2px] w-full rounded-full bg-current transition-opacity duration-200 ${
                    mobileOpen ? "opacity-0" : "opacity-100"
                  }`}
                />
                <span
                  className={`block h-[2px] w-full rounded-full bg-current transition-transform duration-200 origin-center ${
                    mobileOpen ? "-translate-y-[7px] -rotate-45" : ""
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Intentional Full-Screen Mobile Navigation Overlay */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-navigation-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: ARCHIVE_EASE }}
            className="xl:hidden fixed inset-0 top-16 lg:top-[72px] z-50 bg-surface-warm text-ink overflow-y-auto flex flex-col justify-between border-t border-hairline"
          >
            <div className="px-5 py-6 space-y-5 max-w-2xl w-full mx-auto">
              {/* Quick Search Trigger */}
              <button
                ref={mobileFirstFocusRef}
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setSearchOpen(true);
                }}
                className="w-full flex items-center justify-between gap-3 px-4 py-3 rounded-sm bg-surface-white border border-hairline text-sm text-slate-archival hover:border-brand-primary transition-colors"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Search className="w-4 h-4 text-brand-primary" aria-hidden="true" />
                  <span>Search 234 projects, 19 sectors, LGAs &amp; sources…</span>
                </span>
                <span className="font-mono text-[11px] text-brand-primary font-semibold">
                  Search
                </span>
              </button>

              {/* Hierarchical Navigation Accordion */}
              <nav aria-label="Mobile navigation links" className="divide-y divide-hairline">
                {NAV_ITEMS.map((item) => {
                  const active = isItemActive(item);
                  if (!item.children) {
                    return (
                      <Link
                        key={item.id}
                        href={item.href!}
                        onClick={() => setMobileOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={`flex items-center justify-between py-3.5 text-base font-semibold transition-colors ${
                          active
                            ? "text-brand-primary"
                            : "text-ink hover:text-brand-primary"
                        }`}
                      >
                        <span>{item.label}</span>
                        {active ? (
                          <span className="w-2 h-2 rounded-full bg-brand-primary" />
                        ) : null}
                      </Link>
                    );
                  }

                  const expanded = Boolean(mobileExpanded[item.id]);
                  return (
                    <div key={item.id} className="py-1">
                      <button
                        type="button"
                        aria-expanded={expanded}
                        onClick={() => toggleMobileSection(item.id)}
                        className={`w-full flex items-center justify-between py-3 text-base font-semibold transition-colors ${
                          active ? "text-brand-primary" : "text-ink"
                        }`}
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={`w-4 h-4 text-slate-archival transition-transform duration-200 ${
                            expanded ? "rotate-180 text-brand-primary" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      {expanded ? (
                        <ul className="pb-3 pl-3 space-y-1 border-l-2 border-brand-primary/30 ml-1">
                          {item.children.map((child) => (
                            <li key={child.href}>
                              <Link
                                href={child.href}
                                onClick={() => setMobileOpen(false)}
                                className={`block px-3 py-2.5 rounded-sm transition-colors ${
                                  pathname === child.href
                                    ? "bg-brand-light text-brand-primary"
                                    : "text-ink hover:bg-surface-subtle"
                                }`}
                              >
                                <span className="block text-sm font-semibold">
                                  {child.label}
                                </span>
                                <span className="block text-xs text-slate-archival mt-0.5">
                                  {child.description}
                                </span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </div>
                  );
                })}
              </nav>
            </div>

            {/* Bottom Utility & Primary CTA Bar */}
            <div className="border-t border-hairline bg-surface-white px-5 py-5 space-y-3">
              <div className="max-w-2xl mx-auto space-y-3">
                <Link
                  href="/legacy"
                  onClick={() => setMobileOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-sm bg-brand-primary hover:bg-brand-deep text-white text-sm font-semibold shadow-brand-sm transition-colors"
                >
                  <span>Explore the Archive (234 Records)</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>

                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setLocale(locale === "en" ? "ha" : "en")}
                    className="inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-sm border border-hairline bg-surface-warm text-xs font-semibold text-ink hover:border-brand-primary"
                  >
                    <Globe className="w-3.5 h-3.5 text-brand-primary" aria-hidden="true" />
                    <span>
                      {locale === "en" ? "Switch to Hausa" : "Switch to English"}
                    </span>
                  </button>
                  <Link
                    href="/admin"
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex items-center justify-center px-3 py-2.5 rounded-sm border border-hairline bg-surface-warm text-xs font-semibold text-ink hover:border-brand-primary"
                  >
                    Editorial CMS
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <SearchCommandModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
      />
    </>
  );
}
