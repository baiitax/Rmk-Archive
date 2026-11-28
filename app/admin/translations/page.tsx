import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Languages } from "lucide-react";
import { archiveRepository } from "@/lib/database/repository";
import { TRANSLATION_STATUS_LABELS } from "@/lib/archive/constants";

export const metadata: Metadata = {
  title: "Translation Management (English / Hausa)",
};

export default function AdminTranslationsPage() {
  const docs = archiveRepository.getDocuments();
  const translatedCount = docs.filter((d) => Boolean(d.transcriptHa)).length;
  const pendingCount = docs.length - translatedCount;

  return (
    <div className="space-y-6">
      <header className="pb-4 border-b border-stone-warm/70 space-y-1">
        <p className="font-mono text-[11px] uppercase tracking-widest text-crimson-deep font-semibold">
          Admin Group F · Bilingual Coverage Audit (Page 92)
        </p>
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-ink flex items-center gap-2">
          <Languages className="w-6 h-6 text-crimson-deep" aria-hidden="true" />
          <span>Translation Management (EN / HA)</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-archival max-w-3xl">
          Audit English and Hausa transcript provenance across the document
          catalog. Editorial Hausa summaries must remain explicitly labeled
          separately from official institutional translations.
        </p>
      </header>

      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-gallery-white border border-stone-warm/80 rounded-sm p-4">
          <p className="font-serif text-3xl font-bold text-crimson-deep">100%</p>
          <p className="font-mono text-[11px] uppercase text-slate-archival">
            Core UI Chrome Localized (EN + HA)
          </p>
        </div>
        <div className="bg-gallery-white border border-stone-warm/80 rounded-sm p-4">
          <p className="font-serif text-3xl font-bold text-olive">{translatedCount}</p>
          <p className="font-mono text-[11px] uppercase text-slate-archival">
            Documents with Hausa Text
          </p>
        </div>
        <div className="bg-gallery-white border border-stone-warm/80 rounded-sm p-4">
          <p className="font-serif text-3xl font-bold text-ochre">{pendingCount}</p>
          <p className="font-mono text-[11px] uppercase text-slate-archival">
            Documents Marked Translation Pending
          </p>
        </div>
      </section>

      <div className="bg-gallery-white border border-stone-warm/80 rounded-sm overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="bg-parchment/70 border-b border-stone-warm/80 font-mono uppercase text-[11px] text-slate-archival">
              <th className="py-3 px-4">Catalog ID</th>
              <th className="py-3 px-4">Document</th>
              <th className="py-3 px-4">Original</th>
              <th className="py-3 px-4">Hausa Provenance</th>
              <th className="py-3 px-4 text-right">Edit</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-warm/50">
            {docs.map((doc) => (
              <tr key={doc.id}>
                <td className="py-3 px-4 font-mono text-crimson-deep whitespace-nowrap">
                  {doc.catalogId}
                </td>
                <td className="py-3 px-4 font-medium text-ink">{doc.title}</td>
                <td className="py-3 px-4 text-slate-archival">{doc.originalLanguage}</td>
                <td className="py-3 px-4 font-mono text-[11px] text-ink">
                  {TRANSLATION_STATUS_LABELS[doc.transcriptHaStatus].en}
                </td>
                <td className="py-3 px-4 text-right">
                  <Link
                    href={`/admin/library/${doc.id}/edit`}
                    className="font-mono text-[11px] text-crimson-deep hover:underline"
                  >
                    Manage
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
