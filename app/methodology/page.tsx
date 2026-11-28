import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertTriangle,
  BookOpen,
  Camera,
  Copyright,
  FileCheck2,
  GitBranch,
  Landmark,
  Scale,
  ShieldCheck,
} from "lucide-react";
import {
  PROJECT_LIFECYCLE_STAGES,
  SOURCE_TIERS,
  VERIFICATION_STATUSES,
} from "@/lib/archive/constants";
import { archiveRepository } from "@/lib/database/repository";
import type { SourceTier, VerificationStatus } from "@/types/archive";
import {
  CatalogIdBadge,
  SourceTierBadge,
  VerificationBadge,
} from "@/components/archive/ArchivalBadges";
import { EvidenceSubmissionForm } from "@/components/forms/EvidenceSubmissionForm";
import { AmbientArchivalBackdrop } from "@/components/motion/AmbientArchivalBackdrop";

export const metadata: Metadata = {
  title: "Research Methodology & Editorial Standards",
  description:
    "Editorial independence, six-tier source classification, historical verification procedures, seven-stage project lifecycle, financial integrity, and contested-record policies.",
};

export default function MethodologyPage() {
  const backlog = archiveRepository.getResearchBacklog();

  return (
    <div className="relative overflow-hidden">
      <AmbientArchivalBackdrop variant="gallery" />
      <div className="relative z-10 max-w-archive mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      <header className="pb-6 border-b border-stone-warm/70 space-y-3">
        <p className="font-mono text-[11px] uppercase tracking-widest text-crimson-deep font-semibold">
          Module 06 · Archival Governance &amp; Historiographical Standards
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-ink">
          Research Methodology &amp; Editorial Standards
        </h1>
        <p className="text-sm sm:text-base text-slate-archival max-w-3xl leading-relaxed">
          The Rabiu Musa Kwankwaso Digital Archive is governed as an independent
          digital public-history institution. Every published entry adheres to
          twelve explicit evidentiary standards separating documented records from
          political claims and unverified assertions.
        </p>
        <nav aria-label="Methodology sub-pages" className="flex flex-wrap gap-2 pt-2">
          {[
            { href: "/methodology/source-classification", label: "Source Classification" },
            { href: "/methodology/verification", label: "Verification Framework" },
            { href: "/methodology/editorial-policy", label: "Editorial Policy" },
            { href: "/methodology/copyright", label: "Copyright & Reuse" },
            { href: "/project-lifecycle", label: "Project Lifecycle Guide" },
            { href: "/research-gaps", label: "Public Research Gaps" },
            { href: "/corrections", label: "Corrections Log" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="glass-pill px-3 py-1.5 rounded-sm font-mono text-xs hover:text-crimson-deep"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </header>

      {/* 1 & 2. Purpose & Editorial Independence */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <article className="archive-card rounded-sm p-6 space-y-3">
          <div className="flex items-center gap-2 text-burgundy">
            <Landmark className="w-5 h-5" aria-hidden="true" />
            <h2 className="font-serif text-xl font-bold">
              1. Purpose of the Archive
            </h2>
          </div>
          <p className="text-sm text-ink/90 leading-relaxed">
            Built under the mandate{" "}
            <em>
              &ldquo;Preserve the Record. Organize the Evidence. Make History
              Searchable.&rdquo;
            </em>
            , the repository enables historians, journalists, students,
            policymakers, and citizens to inspect primary, institutional, and
            independent contemporary records covering Senator Rabiu Musa
            Kwankwaso&apos;s public service and wider Kano State and Nigerian
            political history.
          </p>
          <p className="text-xs text-slate-archival bg-parchment p-3 rounded-sm border border-hairline">
            <strong>Official Claim vs. Independent Verification:</strong> An
            official press release or government announcement proves that an
            administration made a statement; it never independently verifies
            project completion, fiscal accuracy, or social impact.
          </p>
        </article>

        <article className="archive-card rounded-sm p-6 space-y-3">
          <div className="flex items-center gap-2 text-burgundy">
            <ShieldCheck className="w-5 h-5" aria-hidden="true" />
            <h2 className="font-serif text-xl font-bold">
              2. Editorial Independence &amp; Historical Attribution
            </h2>
          </div>
          <p className="text-sm text-ink/90 leading-relaxed">
            This archive is not a political campaign website, party platform, or
            personal portfolio. All prose uses neutral, encyclopedic language and
            preserves documented achievements, implementation limitations,
            anti-graft inquiries, fact-checks, and competing historical accounts.
          </p>
          <p className="text-sm text-ink/90 leading-relaxed">
            Every project dossier separates the officeholder from the sponsoring
            government, responsible ministry, implementing agency, funding
            authority, legal owner, and contractor—preventing federal or
            multi-administration projects from being misattributed personally.
          </p>
        </article>
      </section>

      {/* 3. Six-Tier Source Classification */}
      <section id="source-tiers" className="space-y-4">
        <div className="pb-2 border-b border-hairline">
          <h2 className="font-serif text-2xl font-bold text-ink flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-burgundy" aria-hidden="true" />
            <span>3. Six-Tier Source Classification System</span>
          </h2>
          <p className="text-xs text-slate-archival mt-1">
            No single tier automatically guarantees factual accuracy. Source
            provenance, independence, and limitations are always recorded.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {([1, 2, 3, 4, 5, 6] as SourceTier[]).map((tierNum) => {
            const meta = SOURCE_TIERS[tierNum];
            return (
              <article
                key={tierNum}
                className="archive-card rounded-sm p-5 space-y-3"
              >
                <SourceTierBadge tier={tierNum} compact={false} />
                <div className="space-y-2 text-xs leading-relaxed">
                  <p>
                    <strong className="text-ink block font-mono uppercase text-[10px] tracking-wider">
                      Evidentiary Scope
                    </strong>
                    <span className="text-ink/90">{meta.evidentiaryValue}</span>
                  </p>
                  <p>
                    <strong className="text-ochre block font-mono uppercase text-[10px] tracking-wider">
                      Known Limitations
                    </strong>
                    <span className="text-slate-archival">{meta.limitations}</span>
                  </p>
                  <p>
                    <strong className="text-olive block font-mono uppercase text-[10px] tracking-wider">
                      Appropriate Use
                    </strong>
                    <span className="text-slate-archival">{meta.appropriateUse}</span>
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 4. Historical Verification Procedures & 8 Statuses */}
      <section className="space-y-4">
        <div className="pb-2 border-b border-hairline">
          <h2 className="font-serif text-2xl font-bold text-ink flex items-center gap-2">
            <FileCheck2 className="w-5 h-5 text-burgundy" aria-hidden="true" />
            <span>4. Verification Procedures &amp; Eight Record Statuses</span>
          </h2>
          <p className="text-xs text-slate-archival mt-1">
            A record can never become &ldquo;Verified&rdquo; simply by toggling a
            label: it requires traceable citations, independent corroboration
            (excluding duplicate reprints of one press release), date-precision
            validation, and editorial review sign-off.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {(Object.keys(VERIFICATION_STATUSES) as VerificationStatus[]).map((st) => (
            <div key={st} className="archive-surface rounded-sm p-4 space-y-2">
              <VerificationBadge status={st} compact />
              <p className="text-xs text-ink/90 leading-relaxed">
                {VERIFICATION_STATUSES[st].definitionEn}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Seven-Stage Project Lifecycle */}
      <section className="space-y-4">
        <div className="pb-2 border-b border-hairline">
          <h2 className="font-serif text-2xl font-bold text-ink">
            5. Seven-Stage Project Lifecycle Taxonomy
          </h2>
          <p className="text-xs text-slate-archival mt-1">
            Lifecycle stages are non-interchangeable. The archive records
            milestone histories so a commissioned facility that later fell dormant
            is never misrepresented as continuously operational.
          </p>
        </div>

        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3">
          {PROJECT_LIFECYCLE_STAGES.map((item) => (
            <li
              key={item.stage}
              className="archive-card rounded-sm p-4 space-y-1.5"
            >
              <span className="font-mono text-xs font-bold text-burgundy">
                STAGE 0{item.order}
              </span>
              <h3 className="font-serif text-sm font-bold text-ink">
                {item.stage}
              </h3>
              <p className="text-[11px] text-slate-archival leading-relaxed">
                {item.descriptionEn}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* 6, 7, 8, 9, 11, 12 — Governance Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <article className="archive-card rounded-sm p-6 space-y-2.5">
          <h2 className="font-serif text-xl font-bold text-ink">
            6. Financial Data Integrity
          </h2>
          <p className="text-sm text-ink/90 leading-relaxed">
            Original announced estimates, approved budgets, signed contract
            values, revised contract sums, actual treasury disbursements, and
            claimed arrears are stored as strictly separate financial records tied
            to currency, financial year, and traceable source ID. Historical
            naira amounts are never silently inflation-adjusted without an
            explicitly documented methodology.
          </p>
        </article>

        <article className="archive-card rounded-sm p-6 space-y-2.5">
          <h2 className="font-serif text-xl font-bold text-ink flex items-center gap-2">
            <Scale className="w-4 h-4 text-burgundy" aria-hidden="true" />
            <span>7. Contradictory Sources &amp; Disputed Records</span>
          </h2>
          <p className="text-sm text-ink/90 leading-relaxed">
            When credible sources disagree—over project costs, scholarship
            arrears, exact Senate oath dates, or policy duration—the archive
            preserves each source side by side, isolates the exact disputed
            detail, records an objective editorial assessment, and retains version
            history rather than silently choosing one political narrative.
          </p>
        </article>

        <article className="archive-card rounded-sm p-6 space-y-2.5">
          <h2 className="font-serif text-xl font-bold text-ink flex items-center gap-2">
            <Camera className="w-4 h-4 text-burgundy" aria-hidden="true" />
            <span>8. Authentication of Historical Photographs &amp; Media</span>
          </h2>
          <p className="text-sm text-ink/90 leading-relaxed">
            Every photograph requires creator/agency attribution, capture date (or
            explicitly unknown date), location, copyright status, and provenance
            review prior to Cloudflare R2 hosting. Synthetic or AI-generated
            illustrations are strictly prohibited from being displayed as
            historical photographs; neutral museum placeholders are used whenever
            cleared imagery is unavailable.
          </p>
        </article>

        <article className="archive-card rounded-sm p-6 space-y-2.5">
          <h2 className="font-serif text-xl font-bold text-ink flex items-center gap-2">
            <Copyright className="w-4 h-4 text-burgundy" aria-hidden="true" />
            <span>9. Copyright, Fair Dealing &amp; Reuse Policies</span>
          </h2>
          <p className="text-sm text-ink/90 leading-relaxed">
            Copyrighted newspaper articles and restricted publications are never
            reproduced in full. Instead, the Document Library provides accurate
            bibliographic metadata, neutral analytical summaries, minimal lawful
            quotations where verified, APA/Chicago/MLA citation generators, and
            direct links to the original publishers.
          </p>
        </article>

        <article className="archive-card rounded-sm p-6 space-y-2.5">
          <h2 className="font-serif text-xl font-bold text-ink">
            11. Handling Corrections &amp; Evidentiary Disputes
          </h2>
          <p className="text-sm text-ink/90 leading-relaxed">
            Researchers, institutions, and citizens may challenge any published
            fact by citing Tier 1–4 evidence via the submission workflow below.
            Substantiated disputes place the target record under{" "}
            <span className="font-mono text-xs">Under Review</span> or{" "}
            <span className="font-mono text-xs">Contested</span> pending Chief
            Archivist review.
          </p>
        </article>

        <article className="archive-card rounded-sm p-6 space-y-2.5">
          <h2 className="font-serif text-xl font-bold text-ink flex items-center gap-2">
            <GitBranch className="w-4 h-4 text-burgundy" aria-hidden="true" />
            <span>12. Revision, Supersession &amp; Catalog Permanence</span>
          </h2>
          <p className="text-sm text-ink/90 leading-relaxed">
            Catalog identifiers (e.g.,{" "}
            <span className="font-mono text-xs">RMK-PRJ-2001-001</span>) are
            permanent and never reused. When new primary gazettes or court rulings
            update a record, previous assessments are superseded transparently
            with immutable audit-log entries rather than erased.
          </p>
        </article>
      </section>

      {/* Public Research Backlog (Section 16) */}
      <section id="research-backlog" className="space-y-4">
        <div className="pb-2 border-b border-hairline">
          <h2 className="font-serif text-2xl font-bold text-ink flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-ochre" aria-hidden="true" />
            <span>Active Research Backlog ({backlog.length} Priority Gaps)</span>
          </h2>
          <p className="text-xs text-slate-archival mt-1">
            Topics awaiting Tier 1 primary official documents remain transparently
            documented here rather than published with fabricated dates or sums.
          </p>
        </div>

        <div className="space-y-3">
          {backlog.map((item) => (
            <article key={item.id} className="archive-surface rounded-sm p-5 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <CatalogIdBadge catalogId={item.catalogId} />
                  <span className="font-mono text-xs font-semibold text-burgundy">
                    {item.priority} Priority
                  </span>
                </div>
                <VerificationBadge status={item.currentStatus} compact />
              </div>
              <h3 className="font-serif text-lg font-bold text-ink">
                {item.topic}
              </h3>
              <p className="text-xs text-slate-archival leading-relaxed">
                {item.notes}
              </p>
              <div className="pt-1">
                <p className="font-mono text-[10px] uppercase tracking-wider text-gold-accessible mb-1">
                  Primary Documents Needed
                </p>
                <ul className="list-disc pl-5 text-xs text-ink/90 space-y-0.5">
                  {item.neededPrimarySources.map((src, i) => (
                    <li key={i}>{src}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 10. Public Evidence Submission & Correction Intake */}
      <section
        id="submit-evidence"
        className="archive-card rounded-sm p-6 sm:p-8 space-y-5"
      >
        <div className="space-y-1">
          <p className="font-mono text-[11px] uppercase tracking-widest text-gold-accessible">
            Standard 10 · Public &amp; Scholarly Participation
          </p>
          <h2 className="font-serif text-2xl font-bold text-ink">
            Submit Historical Evidence or Request a Correction
          </h2>
          <p className="text-sm text-slate-archival">
            Have access to a Kano State Official Gazette, National Assembly
            Hansard, audited treasury document, or documented correction? Submit
            structured source provenance for editorial review.
          </p>
        </div>

        <EvidenceSubmissionForm />
      </section>
      </div>
    </div>
  );
}
