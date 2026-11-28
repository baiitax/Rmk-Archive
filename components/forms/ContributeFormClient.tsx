"use client";

import React, { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AlertCircle, CheckCircle2, FileUp, Send, ShieldCheck } from "lucide-react";
import { ALL_PROJECT_LOCATIONS } from "@/data/kano-lgas";
import { validateArchivalMediaUpload } from "@/lib/storage/r2";
import type { EraChapter, SourceTier } from "@/types/archive";

const SUBMISSION_CATEGORIES = [
  "Historical document",
  "Project evidence",
  "Government publication",
  "Newspaper reference",
  "Photograph",
  "Video",
  "Oral history",
  "Correction",
  "Other archival material",
] as const;

export function ContributeFormClient({ eras }: { eras: EraChapter[] }) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const initialCategory = searchParams.get("type") === "Correction"
    ? "Correction"
    : "Historical document";
  const initialCatalogId = searchParams.get("catalogId") ?? "";
  const initialLocation = searchParams.get("location") ?? "Kano State";

  const [category, setCategory] = useState<string>(initialCategory);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [historicalPeriod, setHistoricalPeriod] = useState("");
  const [location, setLocation] = useState(initialLocation);
  const [eraSlug, setEraSlug] = useState("ALL");
  const [targetCatalogId, setTargetCatalogId] = useState(initialCatalogId);
  const [sourceTitle, setSourceTitle] = useState("");
  const [sourceTier, setSourceTier] = useState<SourceTier>(1);
  const [sourceReference, setSourceReference] = useState("");
  const [submitterName, setSubmitterName] = useState("");
  const [submitterEmail, setSubmitterEmail] = useState("");
  const [rightsConfirmed, setRightsConfirmed] = useState(false);
  const [fileError, setFileError] = useState<string | null>(null);
  const [selectedFileName, setSelectedFileName] = useState<string | null>(null);
  const [formErrors, setFormErrors] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFileError(null);
    const file = e.target.files?.[0];
    if (!file) {
      setSelectedFileName(null);
      return;
    }
    const validation = validateArchivalMediaUpload({
      mimeType: file.type,
      sizeBytes: file.size,
      hasProvenanceMetadata: true,
      hasRightsClearance: true,
    });
    if (!validation.valid) {
      setFileError(validation.error ?? "File failed archival format or size limits.");
      setSelectedFileName(null);
      return;
    }
    setSelectedFileName(`${file.name} (${Math.round(file.size / 1024)} KB)`);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: string[] = [];

    if (title.trim().length < 6) {
      errs.push("Please provide a descriptive submission title (at least 6 characters).");
    }
    if (description.trim().length < 20) {
      errs.push("Please provide a factual summary of at least 20 characters.");
    }
    if (sourceTitle.trim().length < 4) {
      errs.push("Please name the primary or secondary source title.");
    }
    if (sourceReference.trim().length < 4) {
      errs.push("Please provide a URL, archive box number, or repository location.");
    }
    if (submitterName.trim().length < 2) {
      errs.push("Please provide your name or institutional desk.");
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(submitterEmail.trim())) {
      errs.push("Please provide a valid contact email for verification follow-up.");
    }
    if (!rightsConfirmed) {
      errs.push("You must confirm the rights and provenance declaration before submitting.");
    }
    if (fileError) {
      errs.push(fileError);
    }

    if (errs.length > 0) {
      setFormErrors(errs);
      return;
    }

    setFormErrors([]);
    setSubmitting(true);

    const refCode = `SUB-${new Date().getFullYear()}-${String(
      Math.floor(1000 + Math.random() * 9000)
    )}`;

    try {
      sessionStorage.setItem(
        "rmk_last_submission",
        JSON.stringify({
          refCode,
          category,
          title: title.trim(),
          submittedAt: new Date().toISOString().slice(0, 10),
        })
      );
    } catch {
      // sessionStorage may be unavailable in strict private contexts
    }

    router.push(`/contribute/success?ref=${encodeURIComponent(refCode)}`);
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="glass-panel rounded-sm p-6 sm:p-8 space-y-6"
    >
      <div className="bg-brand-light/70 border border-brand-primary/20 rounded-sm p-4 flex items-start gap-3 text-xs sm:text-sm text-ink">
        <ShieldCheck className="w-4 h-4 text-ochre shrink-0 mt-0.5" aria-hidden="true" />
        <p className="leading-relaxed">
          <strong>Editorial Review Safeguard:</strong> Every public or scholarly
          submission enters our multi-stage verification queue.{" "}
          <strong>Submissions are never published automatically.</strong> In
          this local development preview, submissions validate client-side and
          generate a reference receipt without writing to a remote database.
        </p>
      </div>

      {formErrors.length > 0 ? (
        <div
          role="alert"
          className="bg-crimson-deep/10 border border-crimson/40 rounded-sm p-4 space-y-1.5 text-xs text-crimson-obsidian"
        >
          <p className="font-semibold flex items-center gap-1.5">
            <AlertCircle className="w-4 h-4 text-crimson-deep" aria-hidden="true" />
            <span>Please resolve the following before submitting:</span>
          </p>
          <ul className="list-disc pl-5 space-y-0.5">
            {formErrors.map((err, i) => (
              <li key={i}>{err}</li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label htmlFor="sub-category" className="block font-mono text-[11px] uppercase text-slate-archival mb-1">
            Submission Category *
          </label>
          <select
            id="sub-category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full bg-gallery-white border border-stone-warm/80 rounded-sm px-3 py-2.5 text-sm text-ink"
          >
            {SUBMISSION_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="sub-catalog-id" className="block font-mono text-[11px] uppercase text-slate-archival mb-1">
            Related Record Catalog ID (Optional)
          </label>
          <input
            id="sub-catalog-id"
            type="text"
            value={targetCatalogId}
            onChange={(e) => setTargetCatalogId(e.target.value)}
            placeholder="e.g., RMK-ERA-005 or RMK-PRJ-2001-001"
            className="w-full bg-gallery-white border border-stone-warm/80 rounded-sm px-3 py-2.5 text-sm font-mono text-ink"
          />
        </div>
      </div>

      <div>
        <label htmlFor="sub-title" className="block font-mono text-[11px] uppercase text-slate-archival mb-1">
          Submission Title *
        </label>
        <input
          id="sub-title"
          type="text"
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Concise, neutral title identifying the document, record, or correction"
          className="w-full bg-gallery-white border border-stone-warm/80 rounded-sm px-3 py-2.5 text-sm text-ink"
        />
      </div>

      <div>
        <label htmlFor="sub-desc" className="block font-mono text-[11px] uppercase text-slate-archival mb-1">
          Factual Description &amp; Historical Relevance *
        </label>
        <textarea
          id="sub-desc"
          rows={4}
          required
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe what the evidence establishes, exact page/section numbers, or what discrepancy requires review…"
          className="w-full bg-gallery-white border border-stone-warm/80 rounded-sm px-3 py-2.5 text-sm text-ink"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div>
          <label htmlFor="sub-period" className="block font-mono text-[11px] uppercase text-slate-archival mb-1">
            Historical Date or Period
          </label>
          <input
            id="sub-period"
            type="text"
            value={historicalPeriod}
            onChange={(e) => setHistoricalPeriod(e.target.value)}
            placeholder="e.g., June 2015 or 2001–2003"
            className="w-full bg-gallery-white border border-stone-warm/80 rounded-sm px-3 py-2.5 text-sm text-ink"
          />
        </div>

        <div>
          <label htmlFor="sub-location" className="block font-mono text-[11px] uppercase text-slate-archival mb-1">
            Relevant Location / LGA
          </label>
          <select
            id="sub-location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full bg-gallery-white border border-stone-warm/80 rounded-sm px-3 py-2.5 text-sm text-ink"
          >
            <option value="Kano State">Kano State (General)</option>
            {ALL_PROJECT_LOCATIONS.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="sub-era" className="block font-mono text-[11px] uppercase text-slate-archival mb-1">
            Related Historical Era
          </label>
          <select
            id="sub-era"
            value={eraSlug}
            onChange={(e) => setEraSlug(e.target.value)}
            className="w-full bg-gallery-white border border-stone-warm/80 rounded-sm px-3 py-2.5 text-sm text-ink"
          >
            <option value="ALL">Not Era-Specific / Cross-Era</option>
            {eras.map((era) => (
              <option key={era.id} value={era.slug}>
                Era {era.eraNumber}: {era.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Source Provenance */}
      <fieldset className="pt-4 border-t border-stone-warm/65 space-y-4">
        <legend className="font-serif text-lg font-bold text-ink">
          Source Provenance Information
        </legend>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          <div className="md:col-span-5">
            <label htmlFor="sub-src-title" className="block font-mono text-[11px] uppercase text-slate-archival mb-1">
              Source Title / Issuing Institution *
            </label>
            <input
              id="sub-src-title"
              type="text"
              required
              value={sourceTitle}
              onChange={(e) => setSourceTitle(e.target.value)}
              placeholder="e.g., Kano State Official Gazette No. 12"
              className="w-full bg-gallery-white border border-stone-warm/80 rounded-sm px-3 py-2.5 text-sm text-ink"
            />
          </div>
          <div className="md:col-span-3">
            <label htmlFor="sub-src-tier" className="block font-mono text-[11px] uppercase text-slate-archival mb-1">
              Proposed Source Tier
            </label>
            <select
              id="sub-src-tier"
              value={sourceTier}
              onChange={(e) => setSourceTier(Number(e.target.value) as SourceTier)}
              className="w-full bg-gallery-white border border-stone-warm/80 rounded-sm px-3 py-2.5 text-sm text-ink"
            >
              <option value={1}>Tier 1 — Primary Official</option>
              <option value={2}>Tier 2 — Institutional</option>
              <option value={3}>Tier 3 — Independent Press</option>
              <option value={4}>Tier 4 — Academic Research</option>
              <option value={5}>Tier 5 — Oral History</option>
              <option value={6}>Tier 6 — Secondary Context</option>
            </select>
          </div>
          <div className="md:col-span-4">
            <label htmlFor="sub-src-ref" className="block font-mono text-[11px] uppercase text-slate-archival mb-1">
              URL or Physical Archive Reference *
            </label>
            <input
              id="sub-src-ref"
              type="text"
              required
              value={sourceReference}
              onChange={(e) => setSourceReference(e.target.value)}
              placeholder="https://… or National Archives box number"
              className="w-full bg-gallery-white border border-stone-warm/80 rounded-sm px-3 py-2.5 text-sm text-ink"
            />
          </div>
        </div>

        {/* Optional File Validation (Cloudflare R2 Ready) */}
        <div className="space-y-1.5">
          <label htmlFor="sub-file" className="block font-mono text-[11px] uppercase text-slate-archival">
            Optional Supporting Scan / Document (PDF, JPG, PNG, WebP · Max 25 MB)
          </label>
          <div className="flex flex-wrap items-center gap-3">
            <label
              htmlFor="sub-file"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-sm glass-pill text-xs font-medium cursor-pointer"
            >
              <FileUp className="w-4 h-4 text-crimson-deep" aria-hidden="true" />
              <span>Select File for Validation</span>
            </label>
            <input
              id="sub-file"
              type="file"
              accept=".pdf,.jpg,.jpeg,.png,.webp"
              onChange={handleFileChange}
              className="sr-only"
            />
            {selectedFileName ? (
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-olive">
                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Validated: {selectedFileName}</span>
              </span>
            ) : (
              <span className="text-xs text-slate-archival">
                No file selected (bibliographic leads are welcome without file uploads)
              </span>
            )}
          </div>
          {fileError ? (
            <p className="text-xs text-crimson-deep">{fileError}</p>
          ) : null}
        </div>
      </fieldset>

      {/* Submitter Contact & Rights Declaration */}
      <fieldset className="pt-4 border-t border-stone-warm/65 space-y-4">
        <legend className="font-serif text-lg font-bold text-ink">
          Submitter Details &amp; Rights Declaration
        </legend>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="sub-name" className="block font-mono text-[11px] uppercase text-slate-archival mb-1">
              Your Name or Institutional Affiliation *
            </label>
            <input
              id="sub-name"
              type="text"
              required
              value={submitterName}
              onChange={(e) => setSubmitterName(e.target.value)}
              placeholder="e.g., Dr. Amina Bello, Bayero University Kano"
              className="w-full bg-gallery-white border border-stone-warm/80 rounded-sm px-3 py-2.5 text-sm text-ink"
            />
          </div>
          <div>
            <label htmlFor="sub-email" className="block font-mono text-[11px] uppercase text-slate-archival mb-1">
              Contact Email (Private — Never Published) *
            </label>
            <input
              id="sub-email"
              type="email"
              required
              value={submitterEmail}
              onChange={(e) => setSubmitterEmail(e.target.value)}
              placeholder="researcher@institution.edu.ng"
              className="w-full bg-gallery-white border border-stone-warm/80 rounded-sm px-3 py-2.5 text-sm text-ink"
            />
          </div>
        </div>

        <label className="flex items-start gap-2.5 text-xs sm:text-sm text-ink cursor-pointer">
          <input
            type="checkbox"
            checked={rightsConfirmed}
            onChange={(e) => setRightsConfirmed(e.target.checked)}
            className="mt-1 accent-crimson-deep"
          />
          <span className="leading-relaxed">
            I confirm that this submission accurately describes the referenced
            source to the best of my knowledge, respects copyright restrictions
            (no unauthorized full copyrighted works uploaded), and may be
            evaluated by editorial archivists. Submitter personal details will
            not be published publicly.
          </span>
        </label>
      </fieldset>

      <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-[11px] text-slate-archival">
          Fields marked * are required for verification intake.
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-crimson-deep text-gallery-white text-sm font-medium hover:bg-crimson-obsidian disabled:opacity-50 transition-colors"
        >
          <Send className="w-4 h-4" aria-hidden="true" />
          <span>{submitting ? "Validating Intake…" : "Submit for Editorial Review"}</span>
        </button>
      </div>
    </form>
  );
}
