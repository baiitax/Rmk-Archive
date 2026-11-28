import React, { Suspense } from "react";
import type { Metadata } from "next";
import { EditorialPageShell } from "@/components/templates/EditorialPageShell";
import { archiveRepository } from "@/lib/database/repository";
import { ContributeFormClient } from "@/components/forms/ContributeFormClient";

export const metadata: Metadata = {
  title: "Submit Historical Evidence or Request a Correction",
  description:
    "Structured intake portal for historians, librarians, journalists, and citizens submitting primary documents, photographs, oral history leads, or factual corrections.",
};

export default function ContributePage() {
  const eras = archiveRepository.getEras();

  return (
    <EditorialPageShell
      eyebrow="Public & Scholarly Participation · Intake Portal (Page 40)"
      title="Submit Historical Evidence or a Correction"
      subtitle="Contribute bibliographic leads to Kano State Official Gazettes, National Assembly Hansard, audited treasury statements, rights-cleared photographs, or documented corrections. Every submission enters independent editorial review."
      breadcrumbs={[{ label: "Submit Historical Evidence" }]}
      ambient
      subNav={[
        { label: "Submit Evidence", href: "/contribute", active: true },
        { label: "Public Research Gaps", href: "/research-gaps" },
        { label: "Corrections Log", href: "/corrections" },
        { label: "Copyright Policy", href: "/copyright" },
      ]}
    >
      <Suspense
        fallback={
          <div className="glass-panel rounded-sm p-8 text-xs font-mono text-slate-archival">
            Loading submission form…
          </div>
        }
      >
        <ContributeFormClient eras={eras} />
      </Suspense>
    </EditorialPageShell>
  );
}
