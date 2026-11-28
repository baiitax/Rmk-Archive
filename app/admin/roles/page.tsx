import React from "react";
import type { Metadata } from "next";
import { Check, Shield, X } from "lucide-react";

export const metadata: Metadata = {
  title: "Roles and Permissions Matrix",
};

const PERMISSION_MATRIX = [
  { capability: "Create & edit unpublished Draft records", researcher: true, editor: true, chief: true },
  { capability: "Attach Master Source citations & metadata", researcher: true, editor: true, chief: true },
  { capability: "Submit Draft to Research Review", researcher: true, editor: true, chief: true },
  { capability: "Advance records to Citation Review / Editorial Approval", researcher: false, editor: true, chief: true },
  { capability: "Request Revision from Researcher", researcher: false, editor: true, chief: true },
  { capability: "Authorize Public Publication (Requires >=1 Citation)", researcher: false, editor: false, chief: true },
  { capability: "Adjudicate Contested Status & Publish Corrections", researcher: false, editor: false, chief: true },
  { capability: "Supersede or Archive Published Records", researcher: false, editor: false, chief: true },
  { capability: "Modify Controlled Vocabularies / Taxonomy", researcher: false, editor: false, chief: true },
  { capability: "Inspect Full Immutable Audit Log", researcher: false, editor: true, chief: true },
];

export default function AdminRolesPage() {
  return (
    <div className="space-y-6">
      <header className="pb-4 border-b border-stone-warm/70 space-y-1">
        <p className="font-mono text-[11px] uppercase tracking-widest text-crimson-deep font-semibold">
          Admin Group F · RBAC Governance Model (Page 89)
        </p>
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-ink flex items-center gap-2">
          <Shield className="w-6 h-6 text-crimson-deep" aria-hidden="true" />
          <span>Roles &amp; Permissions Matrix</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-archival max-w-3xl">
          Enforced programmatically in `lib/permissions/workflow.ts` and
          mirrored in PostgreSQL Row Level Security policies (`supabase/migrations/0001_initial_archive_schema.sql`).
        </p>
      </header>

      <div className="bg-gallery-white border border-stone-warm/80 rounded-sm overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="bg-parchment/70 border-b border-stone-warm/80 font-mono uppercase text-[11px] text-slate-archival">
              <th className="py-3 px-4">Archival Capability</th>
              <th className="py-3 px-4 text-center">Researcher</th>
              <th className="py-3 px-4 text-center">Editor</th>
              <th className="py-3 px-4 text-center">Chief Archivist</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-warm/50">
            {PERMISSION_MATRIX.map((row) => (
              <tr key={row.capability}>
                <td className="py-3 px-4 font-medium text-ink">{row.capability}</td>
                {[row.researcher, row.editor, row.chief].map((allowed, i) => (
                  <td key={i} className="py-3 px-4 text-center">
                    {allowed ? (
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-olive/15 text-olive" aria-label="Allowed">
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    ) : (
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-parchment text-slate-archival/60" aria-label="Restricted">
                        <X className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
