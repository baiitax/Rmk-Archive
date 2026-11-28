import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { KeyRound, Shield, UserCheck } from "lucide-react";
import { PROTOTYPE_USERS } from "@/data/admin";

export const metadata: Metadata = {
  title: "Admin Account Profile",
};

export default function AdminProfilePage() {
  const demoChief = PROTOTYPE_USERS.find((u) => u.role === "Chief Archivist") ?? PROTOTYPE_USERS[0]!;
  const supabaseConfigured = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL);

  return (
    <div className="space-y-6">
      <header className="pb-4 border-b border-stone-warm/70 space-y-1">
        <p className="font-mono text-[11px] uppercase tracking-widest text-crimson-deep font-semibold">
          Admin Group A · Account Profile (Page 57)
        </p>
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-ink">
          Administrative Account Profile
        </h1>
        <p className="text-xs sm:text-sm text-slate-archival">
          Assigned governance role, security posture, password recovery links,
          and active session status.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-7 bg-gallery-white border border-stone-warm/80 rounded-sm p-6 space-y-4">
          <div className="flex items-center gap-3">
            <span className="w-11 h-11 rounded-sm bg-crimson-deep text-gallery-white inline-flex items-center justify-center">
              <UserCheck className="w-5 h-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-serif text-xl font-bold text-ink">
                {demoChief.name}
              </h2>
              <p className="font-mono text-xs text-crimson-deep">
                Role: {demoChief.role} · {demoChief.institutionAffiliation}
              </p>
            </div>
          </div>

          <div className="pt-3 border-t border-stone-warm/60 space-y-2">
            <p className="font-mono text-[11px] uppercase text-slate-archival">
              Assigned Role Permissions
            </p>
            <ul className="list-disc pl-5 text-sm text-ink space-y-1">
              {demoChief.permissions.map((perm) => (
                <li key={perm}>{perm}</li>
              ))}
            </ul>
          </div>
        </section>

        <aside className="lg:col-span-5 bg-gallery-white border border-stone-warm/80 rounded-sm p-6 space-y-4">
          <h2 className="font-serif text-lg font-bold text-ink flex items-center gap-2">
            <Shield className="w-4 h-4 text-crimson-deep" aria-hidden="true" />
            <span>Session &amp; Security Controls</span>
          </h2>
          <dl className="text-xs space-y-2.5">
            <div className="flex justify-between gap-2 pb-2 border-b border-stone-warm/50">
              <dt className="font-mono text-slate-archival">Auth Backend</dt>
              <dd className="font-mono font-semibold text-ink">
                {supabaseConfigured ? "Supabase Auth Configured" : "Local Prototype (No Live Session)"}
              </dd>
            </div>
            <div className="flex justify-between gap-2 pb-2 border-b border-stone-warm/50">
              <dt className="font-mono text-slate-archival">RLS Enforcement</dt>
              <dd className="font-mono font-semibold text-ink">
                SQL Policy Ready (`0001_initial_archive_schema.sql`)
              </dd>
            </div>
          </dl>
          <div className="flex flex-wrap gap-2 pt-2">
            <Link
              href="/admin/reset-password"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-sm bg-crimson-deep text-gallery-white text-xs font-medium hover:bg-crimson-obsidian"
            >
              <KeyRound className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Password Management</span>
            </Link>
            <Link
              href="/admin/roles"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-sm glass-pill text-xs font-medium"
            >
              <span>Inspect Role Matrix</span>
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
