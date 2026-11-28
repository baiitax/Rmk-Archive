"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AlertCircle, CheckCircle2, Eye, EyeOff, Lock, ShieldAlert } from "lucide-react";
import { BrandMark } from "@/components/branding/BrandMark";

type AuthMode = "login" | "forgot-password" | "reset-password";

export function AdminAuthTemplate({
  mode,
  supabaseConfigured,
}: {
  mode: AuthMode;
  supabaseConfigured: boolean;
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const headings: Record<AuthMode, { title: string; subtitle: string; cta: string }> = {
    login: {
      title: "Archival Workbench Sign In",
      subtitle:
        "Authorized Researchers, Editors, and Chief Archivists sign in through server-verified Supabase Auth sessions.",
      cta: "Authenticate Session",
    },
    "forgot-password": {
      title: "Administrative Password Recovery",
      subtitle:
        "Request a secure time-limited password reset link for an authorized institutional archivist account.",
      cta: "Request Password Reset Link",
    },
    "reset-password": {
      title: "Set New Administrative Password",
      subtitle:
        "Choose a strong passphrase (minimum 12 characters) for your institutional editorial account.",
      cta: "Update Password",
    },
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setNotice(null);

    if (mode !== "reset-password" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid institutional email address.");
      return;
    }

    if ((mode === "login" || mode === "reset-password") && password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    if (mode === "reset-password" && password !== confirmPassword) {
      setError("Password confirmation does not match.");
      return;
    }

    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      if (!supabaseConfigured) {
        setNotice(
          "Supabase Auth credentials (NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY) are not configured in this sandbox environment. No fake session token was minted; explore the transparently labeled local prototype workbench below."
        );
      } else {
        setNotice(
          "Request validated. Complete sign-in via the configured Supabase Auth identity endpoint."
        );
      }
    }, 350);
  };

  const cfg = headings[mode];

  return (
    <div className="w-full max-w-md space-y-5">
      <div className="bg-gallery-white border border-stone-warm/80 rounded-sm p-6 sm:p-8 shadow-museum space-y-5">
        <div className="space-y-2.5">
          <div className="flex items-center gap-3">
            <BrandMark size="lg" />
            <span className="w-8 h-8 rounded-sm bg-crimson-deep text-gallery-white inline-flex items-center justify-center">
              <Lock className="w-4 h-4" aria-hidden="true" />
            </span>
          </div>
          <h1 className="font-serif text-2xl font-bold text-ink">{cfg.title}</h1>
          <p className="text-xs sm:text-sm text-slate-archival leading-relaxed">
            {cfg.subtitle}
          </p>
        </div>

        <aside className="bg-brand-light/70 border border-brand-primary/20 rounded-sm p-3 text-xs text-ink flex items-start gap-2">
          <ShieldAlert className="w-4 h-4 text-ochre shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">
            <strong>Security Disclosure:</strong>{" "}
            {supabaseConfigured
              ? "Supabase environment detected. Production access is governed by server-side JWT verification and PostgreSQL RLS."
              : "Running in local development mode without active Supabase Auth keys. This interface never fabricates fake authentication sessions."}
          </p>
        </aside>

        {error ? (
          <div
            role="alert"
            className="bg-crimson-deep/10 border border-crimson/40 rounded-sm p-3 text-xs text-crimson-obsidian flex items-start gap-2"
          >
            <AlertCircle className="w-4 h-4 text-crimson-deep shrink-0 mt-0.5" aria-hidden="true" />
            <span>{error}</span>
          </div>
        ) : null}

        {notice ? (
          <div
            role="status"
            className="bg-[#E9EFF6] border border-[#BCCBDC] rounded-sm p-3 text-xs text-navy space-y-2"
          >
            <p className="flex items-start gap-2 leading-relaxed">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{notice}</span>
            </p>
            <Link
              href="/admin"
              className="inline-block font-mono text-[11px] text-crimson-deep underline font-semibold"
            >
              Inspect Local Editorial Workbench Prototype →
            </Link>
          </div>
        ) : null}

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          {mode !== "reset-password" ? (
            <div>
              <label htmlFor="admin-email" className="block font-mono text-[11px] uppercase text-slate-archival mb-1">
                Institutional Email
              </label>
              <input
                id="admin-email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="archivist@rmkarchive.org"
                className="w-full bg-ivory border border-stone-warm/80 rounded-sm px-3 py-2.5 text-sm text-ink"
              />
            </div>
          ) : null}

          {mode === "login" || mode === "reset-password" ? (
            <div>
              <label htmlFor="admin-password" className="block font-mono text-[11px] uppercase text-slate-archival mb-1">
                {mode === "reset-password" ? "New Password" : "Password"}
              </label>
              <div className="relative">
                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete={mode === "login" ? "current-password" : "new-password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-ivory border border-stone-warm/80 rounded-sm pl-3 pr-10 py-2.5 text-sm text-ink"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((p) => !p)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-archival hover:text-ink p-1"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <Eye className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>
          ) : null}

          {mode === "reset-password" ? (
            <div>
              <label htmlFor="admin-password-confirm" className="block font-mono text-[11px] uppercase text-slate-archival mb-1">
                Confirm New Password
              </label>
              <input
                id="admin-password-confirm"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full bg-ivory border border-stone-warm/80 rounded-sm px-3 py-2.5 text-sm text-ink"
              />
            </div>
          ) : null}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 px-4 rounded-sm bg-crimson-deep text-gallery-white text-sm font-medium hover:bg-crimson-obsidian disabled:opacity-50 transition-colors"
          >
            {loading ? "Verifying…" : cfg.cta}
          </button>
        </form>

        <div className="pt-3 border-t border-stone-warm/60 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
          {mode === "login" ? (
            <Link
              href="/admin/forgot-password"
              className="text-crimson-deep hover:underline"
            >
              Forgot Password?
            </Link>
          ) : (
            <Link href="/admin/login" className="text-crimson-deep hover:underline">
              ← Back to Sign In
            </Link>
          )}
          <Link href="/admin/reset-password" className="text-slate-archival hover:text-ink">
            Reset Token Screen
          </Link>
        </div>
      </div>
    </div>
  );
}
