"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AlertCircle, ArrowLeft, CheckCircle2, Save } from "lucide-react";

export interface AdminFormField {
  name: string;
  label: string;
  type: "text" | "textarea" | "select" | "date" | "url";
  required?: boolean;
  defaultValue?: string;
  placeholder?: string;
  options?: string[];
  helpText?: string;
}

/**
 * Reusable Validated Administrative Record Editor Template (Section 6)
 *
 * Used across Create/Edit routes for Eras, Timeline Events, Projects,
 * Contested Records, Documents, Sources, Media, and Users. Enforces field
 * validation and citation-gating reminders without fabricating DB persistence.
 */
export function AdminRecordFormTemplate({
  eyebrow,
  title,
  subtitle,
  backHref,
  backLabel,
  fields,
  citationRequirementNote,
  publicHref,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  backHref: string;
  backLabel: string;
  fields: AdminFormField[];
  citationRequirementNote?: string;
  publicHref?: string;
}) {
  const [values, setValues] = useState<Record<string, string>>(() => {
    const init: Record<string, string> = {};
    for (const f of fields) {
      init[f.name] = f.defaultValue ?? "";
    }
    return init;
  });
  const [errors, setErrors] = useState<string[]>([]);
  const [savedBanner, setSavedBanner] = useState<string | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: string[] = [];
    for (const f of fields) {
      if (f.required && !(values[f.name] ?? "").trim()) {
        errs.push(`${f.label} is required.`);
      }
    }
    if (errs.length > 0) {
      setErrors(errs);
      setSavedBanner(null);
      return;
    }
    setErrors([]);
    setConfirmOpen(true);
  };

  const confirmStage = () => {
    setConfirmOpen(false);
    setSavedBanner(
      "Form validated and confirmed in Local Prototype Mode. Production saves will execute authenticated Supabase RLS mutations and append an immutable audit log entry."
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link
          href={backHref}
          className="inline-flex items-center gap-1.5 font-mono text-xs text-crimson-deep hover:underline"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{backLabel}</span>
        </Link>
        {publicHref ? (
          <Link
            href={publicHref}
            className="font-mono text-xs text-slate-archival hover:text-crimson-deep hover:underline"
          >
            Inspect Published Public View →
          </Link>
        ) : null}
      </div>

      <header className="pb-4 border-b border-stone-warm/70 space-y-1">
        <p className="font-mono text-[11px] uppercase tracking-widest text-crimson-deep font-semibold">
          {eyebrow}
        </p>
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-ink">
          {title}
        </h1>
        <p className="text-xs sm:text-sm text-slate-archival">{subtitle}</p>
      </header>

      {citationRequirementNote ? (
        <aside className="bg-brand-light/70 border border-brand-primary/20 rounded-sm p-3.5 text-xs text-ink">
          <strong>Editorial Gate:</strong> {citationRequirementNote}
        </aside>
      ) : null}

      {errors.length > 0 ? (
        <div
          role="alert"
          className="bg-crimson-deep/10 border border-crimson/40 rounded-sm p-4 text-xs text-crimson-obsidian space-y-1"
        >
          <p className="font-semibold flex items-center gap-1.5">
            <AlertCircle className="w-4 h-4 text-crimson-deep" aria-hidden="true" />
            <span>Validation failed:</span>
          </p>
          <ul className="list-disc pl-5">
            {errors.map((err, i) => (
              <li key={i}>{err}</li>
            ))}
          </ul>
        </div>
      ) : null}

      {savedBanner ? (
        <div
          role="status"
          className="bg-[#E9F3EC] border border-[#B5D2BE] rounded-sm p-4 text-xs text-olive flex items-start gap-2"
        >
          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{savedBanner}</span>
        </div>
      ) : null}

      <form
        onSubmit={handleSubmit}
        noValidate
        className="bg-gallery-white border border-stone-warm/80 rounded-sm p-5 sm:p-6 space-y-5"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {fields.map((field) => {
            const val = values[field.name] ?? "";
            const spanFull = field.type === "textarea";
            return (
              <div key={field.name} className={spanFull ? "md:col-span-2" : ""}>
                <label
                  htmlFor={`field-${field.name}`}
                  className="block font-mono text-[11px] uppercase text-slate-archival mb-1"
                >
                  {field.label}
                  {field.required ? " *" : ""}
                </label>

                {field.type === "textarea" ? (
                  <textarea
                    id={`field-${field.name}`}
                    rows={4}
                    value={val}
                    onChange={(e) =>
                      setValues((prev) => ({ ...prev, [field.name]: e.target.value }))
                    }
                    placeholder={field.placeholder}
                    className="w-full bg-ivory border border-stone-warm/80 rounded-sm px-3 py-2 text-sm text-ink"
                  />
                ) : field.type === "select" ? (
                  <select
                    id={`field-${field.name}`}
                    value={val}
                    onChange={(e) =>
                      setValues((prev) => ({ ...prev, [field.name]: e.target.value }))
                    }
                    className="w-full bg-ivory border border-stone-warm/80 rounded-sm px-3 py-2 text-sm text-ink"
                  >
                    {(field.options ?? []).map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    id={`field-${field.name}`}
                    type={field.type}
                    value={val}
                    onChange={(e) =>
                      setValues((prev) => ({ ...prev, [field.name]: e.target.value }))
                    }
                    placeholder={field.placeholder}
                    className="w-full bg-ivory border border-stone-warm/80 rounded-sm px-3 py-2 text-sm text-ink"
                  />
                )}

                {field.helpText ? (
                  <p className="text-[11px] text-slate-archival mt-1">
                    {field.helpText}
                  </p>
                ) : null}
              </div>
            );
          })}
        </div>

        <div className="pt-4 border-t border-stone-warm/60 flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-[11px] text-slate-archival">
            State: Editing Draft · Audit Logging Required
          </span>
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-sm bg-burgundy text-ivory text-xs font-medium hover:bg-burgundy-hover transition-colors"
          >
            <Save className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Validate &amp; Stage Record Change</span>
          </button>
        </div>
      </form>

      {/* Accessible Confirmation Dialog before Staging Editorial Changes */}
      {confirmOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-stage-title"
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="bg-gallery-white border border-gold/40 rounded-sm max-w-md w-full p-6 shadow-2xl space-y-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-burgundy font-semibold">
              Editorial Governance Confirmation
            </p>
            <h2
              id="confirm-stage-title"
              className="font-display text-2xl font-semibold text-ink"
            >
              Confirm Record Staging?
            </h2>
            <p className="text-xs sm:text-sm text-slate-archival leading-relaxed">
              This action validates required metadata and prepares an editorial
              change record for citation verification. Published records never
              overwrite historical source provenance silently.
            </p>
            <div className="pt-3 border-t border-stone-warm/60 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setConfirmOpen(false)}
                className="px-4 py-2 rounded-sm border border-stone-warm text-xs font-medium text-ink hover:bg-parchment"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmStage}
                className="px-4 py-2 rounded-sm bg-burgundy text-ivory text-xs font-medium hover:bg-burgundy-hover"
              >
                Confirm &amp; Stage
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
