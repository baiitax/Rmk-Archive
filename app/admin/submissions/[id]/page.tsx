"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, CheckCircle2, HelpCircle, Link2, XCircle } from "lucide-react";
import { INITIAL_SUBMISSIONS, type SubmissionWorkflowStatus } from "@/data/admin/submissions";

export default function AdminSubmissionDetailPage() {
  const params = useParams<{ id: string }>();
  const submission = INITIAL_SUBMISSIONS.find((s) => s.id === params.id);

  const [status, setStatus] = useState<SubmissionWorkflowStatus>(
    submission?.status ?? "New Intake"
  );
  const [note, setNote] = useState(submission?.editorialNote ?? "");
  const [actionBanner, setActionBanner] = useState<string | null>(null);

  if (!submission) {
    return (
      <div className="space-y-4">
        <Link href="/admin/submissions" className="font-mono text-xs text-crimson-deep hover:underline">
          ← Back to Submissions
        </Link>
        <p className="text-sm text-slate-archival">Submission record not found.</p>
      </div>
    );
  }

  const applyDecision = (next: SubmissionWorkflowStatus, msg: string) => {
    setStatus(next);
    setActionBanner(
      `${msg} (Prototype state updated locally — public catalog remains unchanged until Chief Archivist review.)`
    );
  };

  return (
    <div className="space-y-6">
      <Link
        href="/admin/submissions"
        className="inline-flex items-center gap-1.5 font-mono text-xs text-crimson-deep hover:underline"
      >
        <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
        <span>Back to Public Submissions</span>
      </Link>

      <header className="pb-4 border-b border-stone-warm/70 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-[11px] uppercase tracking-widest text-crimson-deep font-semibold">
            Admin Group E · Submission Triage ({submission.referenceCode}) (Page 86)
          </p>
          <span className="font-mono text-xs px-2.5 py-1 rounded-sm bg-parchment border border-stone-warm text-ink font-semibold">
            Status: {status}
          </span>
        </div>
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-ink">
          {submission.title}
        </h1>
        <p className="font-mono text-xs text-slate-archival">
          {submission.category} · Submitted {submission.submittedAt} ·{" "}
          {submission.submitterLabel}
        </p>
      </header>

      {actionBanner ? (
        <div
          role="status"
          className="bg-[#E9F3EC] border border-[#B5D2BE] rounded-sm p-4 text-xs text-olive flex items-start gap-2"
        >
          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{actionBanner}</span>
        </div>
      ) : null}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-7 bg-gallery-white border border-stone-warm/80 rounded-sm p-6 space-y-4 text-sm">
          <div>
            <p className="font-mono text-[11px] uppercase text-slate-archival">
              Submitted Description
            </p>
            <p className="text-ink leading-relaxed mt-1">{submission.description}</p>
          </div>
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-stone-warm/60 text-xs">
            <div>
              <dt className="font-mono uppercase text-slate-archival">Source Title</dt>
              <dd className="text-ink font-semibold mt-0.5">{submission.sourceTitle}</dd>
            </div>
            <div>
              <dt className="font-mono uppercase text-slate-archival">Proposed Tier</dt>
              <dd className="text-ink font-semibold mt-0.5">Tier {submission.sourceTier}</dd>
            </div>
            <div>
              <dt className="font-mono uppercase text-slate-archival">Source Pointer</dt>
              <dd className="text-ink mt-0.5">{submission.sourceReference}</dd>
            </div>
            <div>
              <dt className="font-mono uppercase text-slate-archival">Target Catalog ID</dt>
              <dd className="font-mono text-crimson-deep mt-0.5">
                {submission.targetCatalogId ?? "Unassigned"}
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="font-mono uppercase text-slate-archival">Rights Declaration</dt>
              <dd className="text-slate-archival mt-0.5">{submission.rightsDeclaration}</dd>
            </div>
          </dl>
        </section>

        <aside className="lg:col-span-5 bg-gallery-white border border-stone-warm/80 rounded-sm p-6 space-y-4">
          <h2 className="font-serif text-lg font-bold text-ink">
            Editorial Triage Actions
          </h2>
          <div>
            <label htmlFor="triage-note" className="block font-mono text-[11px] uppercase text-slate-archival mb-1">
              Internal Editorial Review Note
            </label>
            <textarea
              id="triage-note"
              rows={3}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="w-full bg-ivory border border-stone-warm/80 rounded-sm p-2.5 text-xs text-ink"
            />
          </div>

          <div className="space-y-2">
            <button
              type="button"
              onClick={() =>
                applyDecision(
                  "Accepted for Research",
                  "Accepted into the Research Queue for primary-source inspection."
                )
              }
              className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-sm bg-crimson-deep text-gallery-white text-xs font-medium hover:bg-crimson-obsidian"
            >
              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Accept for Research</span>
            </button>

            <button
              type="button"
              onClick={() =>
                applyDecision(
                  "Converted to Research Record",
                  "Converted into an unpublished Draft research record linked to target catalog ID."
                )
              }
              className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-sm bg-parchment border border-stone-warm text-ink text-xs font-medium hover:border-crimson"
            >
              <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Convert to Draft Research Record</span>
            </button>

            <button
              type="button"
              onClick={() =>
                applyDecision(
                  "Clarification Requested",
                  "Marked as Clarification Requested awaiting exact page/gazette pointer."
                )
              }
              className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-sm bg-parchment border border-stone-warm text-ink text-xs font-medium hover:border-crimson"
            >
              <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Request Clarification</span>
            </button>

            <button
              type="button"
              onClick={() =>
                applyDecision(
                  "Rejected",
                  "Rejected with internal audit note (unverified or outside archive scope)."
                )
              }
              className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-sm bg-gallery-white border border-crimson/40 text-crimson-deep text-xs font-medium hover:bg-crimson/5"
            >
              <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reject Submission</span>
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
