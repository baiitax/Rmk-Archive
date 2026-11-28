import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { EditorialPageShell } from "@/components/templates/EditorialPageShell";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Accurate disclosure of browser storage, search preferences, evidence submission handling, and privacy protections in The Rabiu Musa Kwankwaso Digital Archive.",
};

const GOVERNANCE_SUBNAV = [
  { label: "Privacy Policy", href: "/privacy", active: true },
  { label: "Terms of Use", href: "/terms" },
  { label: "Accessibility", href: "/accessibility" },
  { label: "Copyright & Attribution", href: "/copyright" },
];

export default function PrivacyPolicyPage() {
  return (
    <EditorialPageShell
      eyebrow="Data Protection & Privacy · Actual Application Behavior"
      title="Privacy Policy"
      subtitle="Effective Date: November 2026. This policy strictly reflects how the archive web application actually operates today—without fictional data-broker clauses or undisclosed trackers."
      breadcrumbs={[{ label: "Privacy Policy" }]}
      subNav={GOVERNANCE_SUBNAV}
    >
      <div className="space-y-6 max-w-4xl">
        <section className="glass-panel rounded-sm p-6 space-y-2.5">
          <h2 className="font-serif text-xl font-bold text-ink">
            1. Public Browsing &amp; Zero Advertising Trackers
          </h2>
          <p className="text-sm text-slate-archival leading-relaxed">
            Browsing the public archive requires no user account, registration,
            or login. This application embeds <strong>no</strong> third-party
            advertising pixels, cross-site tracking cookies, or commercial user
            profiling scripts.
          </p>
        </section>

        <section className="glass-panel rounded-sm p-6 space-y-2.5">
          <h2 className="font-serif text-xl font-bold text-ink">
            2. Local Browser Storage (Strictly Functional)
          </h2>
          <p className="text-sm text-slate-archival leading-relaxed">
            The website uses browser storage exclusively for user-controlled
            interface preferences on your own device:
          </p>
          <ul className="list-disc pl-5 text-sm text-slate-archival space-y-1">
            <li>
              <strong>Language Preference (`localStorage`):</strong> Stores your
              chosen English (`en`) or Hausa (`ha`) interface setting.
            </li>
            <li>
              <strong>Optional Search History (`localStorage`):</strong> On{" "}
              <Link href="/search" className="text-crimson-deep underline">
                Global Search
              </Link>
              , recent queries may be stored locally in your browser with a
              one-click Clear History control and are never transmitted to
              third-party analytics.
            </li>
            <li>
              <strong>Submission Receipt (`sessionStorage`):</strong> Temporarily
              holds your intake reference code for the confirmation screen after
              using{" "}
              <Link href="/contribute" className="text-crimson-deep underline">
                /contribute
              </Link>
              .
            </li>
          </ul>
        </section>

        <section className="glass-panel rounded-sm p-6 space-y-2.5">
          <h2 className="font-serif text-xl font-bold text-ink">
            3. Historical Evidence &amp; Correction Submissions
          </h2>
          <p className="text-sm text-slate-archival leading-relaxed">
            When you voluntarily submit historical evidence or a factual
            correction, only the fields displayed on the form (name/affiliation,
            private contact email, and source provenance details) are collected
            for editorial verification. Submitter contact details are never
            published on public archive pages or in the Public Corrections Log.
            In the current local repository mode, submissions validate locally
            in-browser without persisting to an external database until
            production backend storage is provisioned.
          </p>
        </section>

        <section className="glass-panel rounded-sm p-6 space-y-2.5">
          <h2 className="font-serif text-xl font-bold text-ink">
            4. External Source Links
          </h2>
          <p className="text-sm text-slate-archival leading-relaxed">
            Archival citations link to external institutions, Nigerian
            newspapers, academic portals, and Wikimedia Commons. Once you leave
            this website via an external citation link, that third-party
            publisher&apos;s own privacy policy applies.
          </p>
        </section>
      </div>
    </EditorialPageShell>
  );
}
