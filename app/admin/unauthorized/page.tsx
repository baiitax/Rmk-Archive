import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ShieldAlert } from "lucide-react";

export const metadata: Metadata = {
  title: "Access Denied — Insufficient Editorial Privileges",
};

export default function AdminUnauthorizedPage() {
  return (
    <div className="w-full max-w-lg bg-gallery-white border border-stone-warm/80 rounded-sm p-8 text-center space-y-5 shadow-museum">
      <span className="w-12 h-12 rounded-sm bg-crimson-deep/10 text-crimson-deep inline-flex items-center justify-center mx-auto">
        <ShieldAlert className="w-6 h-6" aria-hidden="true" />
      </span>
      <div className="space-y-2">
        <p className="font-mono text-xs uppercase tracking-widest text-crimson-deep">
          HTTP 403 · Authorization Boundary
        </p>
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-ink">
          Access Denied
        </h1>
        <p className="text-sm text-slate-archival leading-relaxed">
          Your current session lacks the required institutional role
          (Researcher, Editor, or Chief Archivist) to access this administrative
          action. In production, authorization is strictly enforced server-side
          via verified Supabase JWT claims and PostgreSQL Row Level Security.
        </p>
      </div>
      <div className="flex flex-wrap justify-center gap-3 pt-2">
        <Link
          href="/admin/login"
          className="px-4 py-2.5 rounded-sm bg-crimson-deep text-gallery-white text-xs font-medium hover:bg-crimson-obsidian"
        >
          Sign In with Authorized Account
        </Link>
        <Link
          href="/"
          className="px-4 py-2.5 rounded-sm glass-pill text-xs font-medium"
        >
          Return to Public Archive
        </Link>
      </div>
    </div>
  );
}
