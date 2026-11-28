import React, { Suspense } from "react";
import type { Metadata } from "next";
import { EditorialPageShell } from "@/components/templates/EditorialPageShell";
import { SearchClient } from "@/components/archive/SearchClient";

export const metadata: Metadata = {
  title: "Unified Archive Search",
  description:
    "Search across all eras, timeline events, Kano State projects, LGAs, documents, sources, contested records, and research gaps.",
};

export default function SearchPage() {
  return (
    <EditorialPageShell
      eyebrow="Cross-Archive Discovery Engine · Page 04"
      title="Search the Complete Legacy Record"
      subtitle="Search by keyword, Kano LGA, policy sector, historical era, or exact Catalog ID (for example RMK-PRJ-2001-001 or RMK-DOC-2023-001)."
      breadcrumbs={[{ label: "Unified Search" }]}
      heroImageSrc="/images/archive/rmk-flag-portrait-02.jpg"
      heroImagePosition="50% 34%"
    >
      <Suspense
        fallback={
          <div className="py-16 text-sm font-mono text-slate-archival">
            Initializing archive search engine…
          </div>
        }
      >
        <SearchClient />
      </Suspense>
    </EditorialPageShell>
  );
}
