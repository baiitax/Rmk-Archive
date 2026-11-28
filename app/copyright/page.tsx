import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EditorialPageShell } from "@/components/templates/EditorialPageShell";
import { archiveRepository } from "@/lib/database/repository";

export const metadata: Metadata = {
  title: "Copyright & Attribution Guide",
  description:
    "Concise public guidance on citing archival records, reusing openly licensed Wikimedia photographs, and respecting third-party newspaper copyrights.",
};

const LEGAL_SUBNAV = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Use", href: "/terms" },
  { label: "Accessibility", href: "/accessibility" },
  { label: "Copyright & Attribution", href: "/copyright", active: true },
];

export default function CopyrightPage() {
  const media = archiveRepository.getMediaRegistry();

  return (
    <EditorialPageShell
      eyebrow="Public Reuse & Scholarly Citation Guide (Page 48)"
      title="Copyright & Attribution"
      subtitle="Clear public-facing rules for citing records, crediting visual archive photography, and respecting external publisher rights."
      breadcrumbs={[{ label: "Copyright & Attribution" }]}
      subNav={LEGAL_SUBNAV}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section className="glass-panel rounded-sm p-6 space-y-2.5">
          <h2 className="font-serif text-xl font-bold text-ink">
            Citing Archive Records
          </h2>
          <p className="text-sm text-slate-archival leading-relaxed">
            When citing any page, era chapter, project dossier, or document
            abstract from this website, please include the archive name, the
            record&apos;s permanent Catalog ID (e.g.,{" "}
            <code className="font-mono text-xs text-ink">RMK-PRJ-2001-001</code>
            ), its verification status, and the underlying cited primary or
            secondary source.
          </p>
        </section>

        <section className="glass-panel rounded-sm p-6 space-y-2.5">
          <h2 className="font-serif text-xl font-bold text-ink">
            Third-Party Sources &amp; External Links
          </h2>
          <p className="text-sm text-slate-archival leading-relaxed">
            Copyright in linked newspapers (Daily Trust, Premium Times, Punch,
            Vanguard, BBC, Dubawa) and institutional publications remains solely
            with their respective publishers. This archive hosts factual
            abstracts and bibliographic metadata rather than copied full texts.
          </p>
        </section>
      </div>

      <section className="glass-panel rounded-sm p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-serif text-xl font-bold text-ink">
            Visual Archive Open License Attributions ({media.length} Photographs)
          </h2>
          <Link
            href="/methodology/copyright"
            className="inline-flex items-center gap-1 text-xs font-medium text-crimson-deep hover:underline"
          >
            <span>Detailed Methodology Copyright Policy</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
        <ul className="space-y-2.5 text-xs sm:text-sm text-slate-archival">
          {media.map((m) => (
            <li key={m.id} className="pb-2.5 border-b border-stone-warm/50 last:border-0 last:pb-0">
              <strong className="font-mono text-ink">{m.catalogId}</strong> —{" "}
              <Link href={`/visual-archive/${m.id}`} className="text-crimson-deep hover:underline font-medium">
                {m.title}
              </Link>
              <span className="block text-xs mt-0.5">
                Creator: {m.creatorOrSource} · License: {m.usagePermission}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </EditorialPageShell>
  );
}
