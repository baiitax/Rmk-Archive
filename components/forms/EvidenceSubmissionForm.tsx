"use client";

import React, { useState } from "react";
import { AlertCircle, CheckCircle2, Send } from "lucide-react";
import { PublicEvidenceSubmissionSchema } from "@/lib/validation/schemas";
import { SOURCE_TIERS } from "@/lib/archive/constants";
import type { SourceTier } from "@/types/archive";
import { useLanguage } from "@/lib/i18n/context";

export function EvidenceSubmissionForm() {
  const { t } = useLanguage();
  const [submissionType, setSubmissionType] = useState("New Historical Evidence");
  const [targetCatalogId, setTargetCatalogId] = useState("");
  const [submitterName, setSubmitterName] = useState("");
  const [submitterEmail, setSubmitterEmail] = useState("");
  const [affiliation, setAffiliation] = useState("");
  const [sourceTitle, setSourceTitle] = useState("");
  const [sourceTier, setSourceTier] = useState<SourceTier>(1);
  const [sourceUrlOrRepository, setSourceUrlOrRepository] = useState("");
  const [summary, setSummary] = useState("");

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const parsed = PublicEvidenceSubmissionSchema.safeParse({
      submissionType,
      targetCatalogId: targetCatalogId || undefined,
      submitterName,
      submitterEmail,
      affiliation: affiliation || undefined,
      sourceTitle,
      sourceTier,
      sourceUrlOrRepository,
      summary,
    });

    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!nextErrors[key]) nextErrors[key] = issue.message;
      }
      setErrors(nextErrors);
      return;
    }

    const refCode = `SUB-PROTO-${new Date().getFullYear()}-${String(
      Math.floor(1000 + Math.random() * 9000)
    )}`;
    setSubmittedRef(refCode);
  };

  if (submittedRef) {
    return (
      <div className="bg-[#E9F0EB] border border-[#B9CEBF] rounded-sm p-6 space-y-3">
        <div className="flex items-center gap-2 text-olive font-semibold">
          <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
          <span>Submission Validated (Prototype Preview)</span>
        </div>
        <p className="text-sm text-ink leading-relaxed">
          Your submission passed archival schema validation under reference{" "}
          <span className="font-mono font-semibold">{submittedRef}</span>.
          Because this repository currently runs in local development mode
          pending Supabase backend activation, no external database record was
          written.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmittedRef(null);
            setSourceTitle("");
            setSourceUrlOrRepository("");
            setSummary("");
          }}
          className="px-4 py-2 rounded-sm bg-burgundy text-ivory text-xs font-medium hover:bg-burgundy-hover"
        >
          Prepare Another Submission
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="bg-brand-light/70 border border-brand-primary/20 p-3.5 rounded-sm text-xs text-ink flex items-start gap-2">
        <AlertCircle className="w-4 h-4 text-ochre shrink-0 mt-0.5" aria-hidden="true" />
        <p>{t.methodology.submitPrototypeNotice}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="sub-type" className="block text-xs font-mono uppercase text-slate-archival mb-1">
            Submission Type
          </label>
          <select
            id="sub-type"
            value={submissionType}
            onChange={(e) => setSubmissionType(e.target.value)}
            className="w-full bg-ivory border border-hairline rounded-sm px-3 py-2 text-sm text-ink"
          >
            <option value="New Historical Evidence">New Historical Evidence</option>
            <option value="Factual Correction">Factual Correction</option>
            <option value="Contested Account / Dispute">
              Contested Account / Dispute
            </option>
            <option value="Hausa Translation Contribution">
              Hausa Translation Contribution
            </option>
          </select>
        </div>

        <div>
          <label htmlFor="sub-catalog" className="block text-xs font-mono uppercase text-slate-archival mb-1">
            Related Catalog ID (Optional)
          </label>
          <input
            id="sub-catalog"
            type="text"
            value={targetCatalogId}
            onChange={(e) => setTargetCatalogId(e.target.value)}
            placeholder="e.g., RMK-PRJ-2001-001 or RMK-ERA-005"
            className="w-full bg-ivory border border-hairline rounded-sm px-3 py-2 text-sm font-mono text-ink"
          />
        </div>

        <div>
          <label htmlFor="sub-name" className="block text-xs font-mono uppercase text-slate-archival mb-1">
            Your Name *
          </label>
          <input
            id="sub-name"
            type="text"
            value={submitterName}
            onChange={(e) => setSubmitterName(e.target.value)}
            className="w-full bg-ivory border border-hairline rounded-sm px-3 py-2 text-sm text-ink"
            aria-invalid={Boolean(errors.submitterName)}
          />
          {errors.submitterName ? (
            <p className="text-xs text-burgundy mt-1">{errors.submitterName}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor="sub-email" className="block text-xs font-mono uppercase text-slate-archival mb-1">
            Email Address *
          </label>
          <input
            id="sub-email"
            type="email"
            value={submitterEmail}
            onChange={(e) => setSubmitterEmail(e.target.value)}
            className="w-full bg-ivory border border-hairline rounded-sm px-3 py-2 text-sm text-ink"
            aria-invalid={Boolean(errors.submitterEmail)}
          />
          {errors.submitterEmail ? (
            <p className="text-xs text-burgundy mt-1">{errors.submitterEmail}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor="sub-affiliation" className="block text-xs font-mono uppercase text-slate-archival mb-1">
            Institutional Affiliation (Optional)
          </label>
          <input
            id="sub-affiliation"
            type="text"
            value={affiliation}
            onChange={(e) => setAffiliation(e.target.value)}
            placeholder="University, archive, newsroom, or independent citizen"
            className="w-full bg-ivory border border-hairline rounded-sm px-3 py-2 text-sm text-ink"
          />
        </div>

        <div>
          <label htmlFor="sub-tier" className="block text-xs font-mono uppercase text-slate-archival mb-1">
            Proposed Source Tier *
          </label>
          <select
            id="sub-tier"
            value={sourceTier}
            onChange={(e) => setSourceTier(Number(e.target.value) as SourceTier)}
            className="w-full bg-ivory border border-hairline rounded-sm px-3 py-2 text-sm text-ink"
          >
            {([1, 2, 3, 4, 5, 6] as SourceTier[]).map((tier) => (
              <option key={tier} value={tier}>
                {SOURCE_TIERS[tier].labelEn}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="sub-source-title" className="block text-xs font-mono uppercase text-slate-archival mb-1">
          Source / Document Title *
        </label>
        <input
          id="sub-source-title"
          type="text"
          value={sourceTitle}
          onChange={(e) => setSourceTitle(e.target.value)}
          placeholder="Official Gazette number, Hansard volume, court docket, or published report title"
          className="w-full bg-ivory border border-hairline rounded-sm px-3 py-2 text-sm text-ink"
          aria-invalid={Boolean(errors.sourceTitle)}
        />
        {errors.sourceTitle ? (
          <p className="text-xs text-burgundy mt-1">{errors.sourceTitle}</p>
        ) : null}
      </div>

      <div>
        <label htmlFor="sub-url" className="block text-xs font-mono uppercase text-slate-archival mb-1">
          Original URL, Physical Archive Reference, or Citation *
        </label>
        <input
          id="sub-url"
          type="text"
          value={sourceUrlOrRepository}
          onChange={(e) => setSourceUrlOrRepository(e.target.value)}
          placeholder="https://... or National Archives Kaduna / Kano State History & Culture Bureau box ref"
          className="w-full bg-ivory border border-hairline rounded-sm px-3 py-2 text-sm text-ink"
          aria-invalid={Boolean(errors.sourceUrlOrRepository)}
        />
        {errors.sourceUrlOrRepository ? (
          <p className="text-xs text-burgundy mt-1">
            {errors.sourceUrlOrRepository}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor="sub-summary" className="block text-xs font-mono uppercase text-slate-archival mb-1">
          Factual Summary of Evidence or Requested Correction *
        </label>
        <textarea
          id="sub-summary"
          rows={4}
          value={summary}
          onChange={(e) => setSummary(e.target.value)}
          placeholder="Specify exact dates, page numbers, institutions, or disputed details supported by the cited source…"
          className="w-full bg-ivory border border-hairline rounded-sm px-3 py-2 text-sm text-ink"
          aria-invalid={Boolean(errors.summary)}
        />
        {errors.summary ? (
          <p className="text-xs text-burgundy mt-1">{errors.summary}</p>
        ) : null}
      </div>

      <button
        type="submit"
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-burgundy text-ivory text-sm font-medium hover:bg-burgundy-hover transition-colors"
      >
        <Send className="w-4 h-4" aria-hidden="true" />
        <span>Validate &amp; Submit Evidence Dossier</span>
      </button>
    </form>
  );
}
