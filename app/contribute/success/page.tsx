import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Home, Search } from "lucide-react";
import { EditorialPageShell } from "@/components/templates/EditorialPageShell";

export const metadata: Metadata = {
  title: "Submission Received — Editorial Review Confirmation",
  description:
    "Confirmation that your archival evidence or correction submission has been recorded for multi-stage editorial verification.",
};

export default async function ContributeSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ ref?: string }>;
}) {
  const { ref } = await searchParams;

  return (
    <EditorialPageShell
      eyebrow="Participation Intake · Confirmation (Page 41)"
      title="Submission Received for Editorial Review"
      breadcrumbs={[
        { label: "Submit Historical Evidence", href: "/contribute" },
        { label: "Confirmation" },
      ]}
      ambient
    >
      <section className="glass-panel rounded-sm p-6 sm:p-8 max-w-3xl space-y-5">
        <div className="flex items-start gap-3">
          <span className="w-10 h-10 rounded-full bg-olive/15 text-olive inline-flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
          </span>
          <div className="space-y-1">
            <h2 className="font-serif text-2xl font-bold text-ink">
              Thank You for Contributing to the Historical Record
            </h2>
            {ref ? (
              <p className="font-mono text-xs text-crimson-deep font-semibold">
                Intake Reference: {ref}
              </p>
            ) : null}
          </div>
        </div>

        <p className="text-sm text-slate-archival leading-relaxed">
          Your submission has been formatted for archival intake and will never
          be published automatically. In accordance with our Editorial Policy,
          all submitted leads undergo independent verification before entering
          the public catalog:
        </p>

        <ol className="list-decimal pl-5 space-y-2 text-sm text-ink leading-relaxed">
          <li>
            <strong>Provenance Screening:</strong> Archivists verify whether the
            referenced gazette, publication, or media asset satisfies copyright
            and source-tier standards.
          </li>
          <li>
            <strong>Citation Cross-Checking:</strong> Facts and dates are checked
            against existing catalog records and competing sources.
          </li>
          <li>
            <strong>Editorial Decision:</strong> Approved additions or
            clarifications are published with traceable citations; submitter
            personal contact details remain strictly private.
          </li>
        </ol>

        <div className="pt-4 border-t border-stone-warm/60 flex flex-wrap gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-sm bg-crimson-deep text-gallery-white text-xs font-medium hover:bg-crimson-obsidian"
          >
            <Home className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Return to Archive Home</span>
          </Link>
          <Link
            href="/research-gaps"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-sm glass-pill text-xs font-medium"
          >
            <Search className="w-3.5 h-3.5" aria-hidden="true" />
            <span>View Open Research Gaps</span>
          </Link>
          <Link
            href="/contribute"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-sm glass-pill text-xs font-medium"
          >
            <span>Submit Another Reference</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </EditorialPageShell>
  );
}
