"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  BookOpen,
  Calendar,
  ChevronLeft,
  Database,
  FileCheck2,
  FileText,
  FolderKanban,
  GitBranch,
  History,
  Image as ImageIcon,
  Inbox,
  Landmark,
  Languages,
  LayoutDashboard,
  ListChecks,
  Lock,
  Menu,
  Moon,
  Quote,
  Scale,
  Settings,
  Shield,
  ShieldAlert,
  Sun,
  Tags,
  UserCheck,
  Users,
  X,
} from "lucide-react";
import { BrandMark } from "@/components/branding/BrandMark";
import { useArchiveTheme } from "@/lib/theme/context";

const AUTH_ONLY_PATHS = new Set([
  "/admin/login",
  "/admin/forgot-password",
  "/admin/reset-password",
  "/admin/unauthorized",
]);

interface NavGroup {
  heading: string;
  items: Array<{
    href: string;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }>;
}

const ADMIN_NAV_GROUPS: NavGroup[] = [
  {
    heading: "Governance & Queues",
    items: [
      { href: "/admin", label: "Overview", icon: LayoutDashboard },
      { href: "/admin/workflow", label: "Editorial Workflow", icon: GitBranch },
      { href: "/admin/research-queue", label: "Research Queue", icon: ListChecks },
      { href: "/admin/review-queue", label: "Review Queue", icon: FileCheck2 },
      { href: "/admin/audit-log", label: "Audit Log", icon: History },
    ],
  },
  {
    heading: "Historical Records",
    items: [
      { href: "/admin/eras", label: "Eras", icon: Landmark },
      { href: "/admin/timeline", label: "Timeline Events", icon: Calendar },
      { href: "/admin/legacy", label: "Legacy Projects", icon: FolderKanban },
      { href: "/admin/contested-records", label: "Contested Records", icon: Scale },
    ],
  },
  {
    heading: "Documents & Media",
    items: [
      { href: "/admin/library", label: "Documents", icon: FileText },
      { href: "/admin/sources", label: "Master Sources", icon: BookOpen },
      { href: "/admin/citations", label: "Citations Audit", icon: Quote },
      { href: "/admin/media", label: "Media Library", icon: ImageIcon },
    ],
  },
  {
    heading: "Intake & Configuration",
    items: [
      { href: "/admin/submissions", label: "Public Submissions", icon: Inbox },
      { href: "/admin/users", label: "Users", icon: Users },
      { href: "/admin/roles", label: "Roles & Permissions", icon: Shield },
      { href: "/admin/taxonomy", label: "Taxonomy", icon: Tags },
      { href: "/admin/translations", label: "Translations (EN/HA)", icon: Languages },
      { href: "/admin/settings", label: "Archive Settings", icon: Settings },
      { href: "/admin/system", label: "System Status", icon: Activity },
    ],
  },
  {
    heading: "Account & Access",
    items: [
      { href: "/admin/profile", label: "Account Profile", icon: UserCheck },
      { href: "/admin/login", label: "Sign In Screen", icon: Lock },
    ],
  },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "/admin";
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { theme, toggleTheme, mounted: themeMounted } = useArchiveTheme();

  if (AUTH_ONLY_PATHS.has(pathname)) {
    return (
      <div className="min-h-screen bg-surface-warm text-ink flex flex-col">
        <header className="border-b border-hairline bg-surface-white px-4 sm:px-6 py-3.5 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold text-brand-primary hover:underline"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            <span>Return to Public Digital Archive</span>
          </Link>
          <span className="font-sans text-xs font-semibold uppercase tracking-[0.12em] text-slate-archival">
            Administrative Authentication
          </span>
        </header>
        <main className="flex-1 flex items-center justify-center p-4 sm:p-8">
          {children}
        </main>
      </div>
    );
  }

  const isActive = (href: string) =>
    href === "/admin"
      ? pathname === "/admin"
      : pathname === href || pathname.startsWith(`${href}/`);

  const SidebarContent = (
    <div className="flex flex-col h-full bg-[#180A0E] text-white border-r border-white/10">
      <div className="p-4 border-b border-white/12 space-y-3">
        <Link href="/admin" className="flex items-center gap-2.5 group">
          <BrandMark size="sm" variant="primary" />
          <div className="min-w-0">
            <p className="font-display text-base font-bold text-white tracking-tight truncate">
              THE KWANKWASO LEGACY
            </p>
            <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-brand-light">
              Editorial CMS
            </p>
          </div>
        </Link>
        <Link
          href="/"
          className="inline-flex items-center gap-1 text-xs font-medium text-white/75 hover:text-white transition-colors"
        >
          <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Public Legacy Platform</span>
        </Link>
      </div>

      <nav
        aria-label="Administrative workbench navigation"
        className="flex-1 overflow-y-auto p-3 space-y-5"
      >
        {ADMIN_NAV_GROUPS.map((group) => (
          <div key={group.heading} className="space-y-1">
            <p className="px-2.5 font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-white/50">
              {group.heading}
            </p>
            <ul className="space-y-0.5">
              {group.items.map(({ href, label, icon: Icon }) => {
                const active = isActive(href);
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      onClick={() => setSidebarOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={`flex items-center gap-2.5 px-2.5 py-2 rounded-sm text-xs font-medium transition-colors ${
                        active
                          ? "bg-brand-primary text-white font-semibold shadow-brand-sm"
                          : "text-white/78 hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span className="truncate">{label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="p-3.5 border-t border-white/10 bg-black/30 text-[11px] font-mono text-white/75 space-y-1">
        <p className="flex items-center gap-1.5 text-brand-light font-semibold">
          <Database className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Local Prototype Mode</span>
        </p>
        <p className="leading-snug text-white/60">
          Server-side Supabase Auth + RLS required for production mutations.
        </p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-surface-warm text-ink">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen">
        {SidebarContent}
      </aside>

      {/* Mobile Drawer Sidebar */}
      {sidebarOpen ? (
        <div
          className="fixed inset-0 z-50 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Administrative navigation drawer"
        >
          <div
            className="fixed inset-0 bg-black/60"
            onClick={() => setSidebarOpen(false)}
          />
          <div className="relative z-10 w-72 max-w-[85vw] h-full">
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              aria-label="Close admin sidebar"
              className="absolute top-3 right-3 z-20 p-1.5 rounded-sm bg-white/15 border border-white/25 text-white"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
            {SidebarContent}
          </div>
        </div>
      ) : null}

      {/* Main Admin Workspace */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Utility & Honest Production Security Boundary Bar */}
        <div className="bg-surface-white border-b border-hairline px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-ink">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open admin sidebar"
              className="lg:hidden p-1.5 rounded-sm bg-surface-warm border border-hairline text-ink mr-1"
            >
              <Menu className="w-4 h-4" aria-hidden="true" />
            </button>
            <ShieldAlert
              className="w-4 h-4 text-brand-primary shrink-0"
              aria-hidden="true"
            />
            <span className="truncate">
              <strong>Editorial Prototype Environment:</strong> Production
              mutations require server-side Supabase Auth + RLS enforcement.
            </span>
          </div>
          <div className="flex items-center gap-3 text-xs shrink-0">
            <Link
              href="/admin/unauthorized"
              className="text-slate-archival hover:text-brand-primary font-medium"
            >
              RBAC Preview
            </Link>
            <Link
              href="/admin/system"
              className="text-brand-primary hover:underline font-semibold"
            >
              System Status
            </Link>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle light and dark theme"
              className="inline-flex items-center justify-center w-8 h-8 rounded-sm border border-hairline bg-surface-warm text-ink hover:border-brand-primary hover:text-brand-primary transition-colors"
            >
              {themeMounted && theme === "dark" ? (
                <Sun className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <Moon className="w-3.5 h-3.5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
