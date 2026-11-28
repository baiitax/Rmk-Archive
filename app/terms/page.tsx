import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { EditorialPageShell } from "@/components/templates/EditorialPageShell";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Permitted scholarly, journalistic, and civic uses, archival evidentiary disclaimers, attribution obligations, and responsible conduct on The Rabiu Musa Kwankwaso Digital Archive.",
};

const GOVERNANCE_SUBNAV = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Use", href: "/terms", active: true },
  { label: "Accessibility", href: "/accessibility" },
  { label: "Copyright & Attribution", href: "/copyright" },
];

export default function TermsOfUsePage() {
  return (
    <EditorialPageShell
      eyebrow="Institutional Governance & Terms"
      title="Terms of Use"
      subtitle="Conditions governing public, academic, journalistic, and civic use of The Rabiu Musa Kwankwaso Digital Archive."
      breadcrumbs={[{ label: "Terms of Use" }]}
      subNav={GOVERNANCE_SUBNAV}
    >
      <div className="space-y-6 max-w-4xl">
        <section className="glass-panel rounded-sm p-6 space-y-2.5">
          <h2 className="font-serif text-xl font-bold text-ink">
            1. Permitted Educational, Research &amp; Journalistic Use
          </h2>
          <p className="text-sm text-slate-archival leading-relaxed">
            You may read, search, bookmark, and cite cataloged metadata,
            original editorial summaries, and bibliographic records for
            non-commercial research, journalism, education, and civic reference,
            provided you preserve accurate attribution to both this archive
            (including the record Catalog ID) and the underlying primary or
            secondary sources.
          </p>
        </section>

        <section className="glass-panel rounded-sm p-6 space-y-2.5">
          <h2 className="font-serif text-xl font-bold text-ink">
            2. Evidentiary Scope &amp; Non-Endorsement
          </h2>
          <p className="text-sm text-slate-archival leading-relaxed">
            This repository is an evolving public-history resource provided on
            an &ldquo;as-documented&rdquo; basis. Inclusion of an official
            claim, press report, judicial commission reference, or fact-check
            does not imply political endorsement or condemnation. Users citing
            records marked <em>Pending Primary Source Verification</em>,{" "}
            <em>Partially Verified</em>, or <em>Contested</em> are responsible
            for preserving those verification qualifiers in their own work.
          </p>
        </section>

        <section className="glass-panel rounded-sm p-6 space-y-2.5">
          <h2 className="font-serif text-xl font-bold text-ink">
            3. Third-Party Rights &amp; Open Licenses
          </h2>
          <p className="text-sm text-slate-archival leading-relaxed">
            Photographs rendered in the Visual Archive remain governed by their
            respective Public Domain or Creative Commons BY-SA licenses listed
            on each media record and in our{" "}
            <Link href="/copyright" className="text-crimson-deep underline">
              Copyright &amp; Attribution Guide
            </Link>
            . Third-party external articles linked from citations remain the
            intellectual property of their respective publishers.
          </p>
        </section>

        <section className="glass-panel rounded-sm p-6 space-y-2.5">
          <h2 className="font-serif text-xl font-bold text-ink">
            4. Responsible Submission &amp; Platform Security
          </h2>
          <p className="text-sm text-slate-archival leading-relaxed">
            Users must not submit knowingly fabricated historical documents,
            defamatory claims without verifiable primary sourcing, unauthorized
            copyrighted works, or malicious files, nor attempt unauthorized
            access to administrative endpoints.
          </p>
        </section>
      </div>
    </EditorialPageShell>
  );
}
