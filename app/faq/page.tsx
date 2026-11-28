import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, HelpCircle } from "lucide-react";
import { EditorialPageShell } from "@/components/templates/EditorialPageShell";

export const metadata: Metadata = {
  title: "Frequently Asked Questions (FAQ)",
  description:
    "Answers to common research, verification, financial attribution, copyright, citation, and evidence submission questions for The Rabiu Musa Kwankwaso Digital Archive.",
};

const FAQS = [
  {
    q: "What is The Rabiu Musa Kwankwaso Digital Archive?",
    a: "It is a neutral, evidence-based digital public-history institution documenting the formal public-service career (1975–2019), post-office public activities (2019–present), governance projects, legislative history, speeches, and historical context of Senator Rabiu Musa Kwankwaso in Kano State and Nigeria.",
    link: { label: "Read About the Archive", href: "/about" },
  },
  {
    q: "How are historical records verified?",
    a: "Every record is evaluated against our Six-Tier Source Classification—ranging from Tier 1 Primary Official Records (gazettes, statutes, Hansard, audited budgets) and Tier 2 Institutional Records down to Tier 6 Secondary Directories. Records pass through Draft → Research Review → Citation Review → Editorial Approval → Published before receiving public verification badges.",
    link: { label: "Inspect Source Classification", href: "/methodology/source-classification" },
  },
  {
    q: "What does a verification badge mean?",
    a: "'Verified' means core facts are corroborated by authoritative Tier 1–3 evidence with complete citations. 'Partially Verified' means core existence is confirmed while primary gazettes or audited figures remain pending. 'Pending Primary Source Verification' flags secondary-sourced chronologies awaiting primary documents. 'Contested' means credible sources materially disagree and all documented perspectives are preserved side by side.",
    link: { label: "Read Verification Framework", href: "/methodology/verification" },
  },
  {
    q: "Why are some projects or eras marked pending?",
    a: "We never invent missing dates, unaudited budgets, or unverified completion statuses to make pages appear complete. Where official Kano State Gazettes, National Assembly Votes & Proceedings, or audited financial statements have not yet been directly inspected, the record transparently displays its pending status and links to the Public Research Gaps registry.",
    link: { label: "View Public Research Gaps", href: "/research-gaps" },
  },
  {
    q: "How are project costs and financial figures documented?",
    a: "Financial records are never merged into unattributed lump sums. Every figure is separated into explicit categories: Original Announced Amount, Approved Budget, Contract Value, Revised Contract Value, Disbursement, Actual Expenditure, or Reported Arrears / Claimed Liability—each tied to its named source and financial year.",
    link: { label: "Read Project Lifecycle Guide", href: "/project-lifecycle" },
  },
  {
    q: "How can historical records be corrected?",
    a: "Readers, journalists, and researchers can submit a structured correction citing the record's permanent Catalog ID (e.g., RMK-ERA-008) along with verifiable Tier 1–4 documentation. Approved editorial decisions update the record and appear transparently in our Public Corrections & Clarifications Log.",
    link: { label: "View Corrections Log", href: "/corrections" },
  },
  {
    q: "Can researchers and citizens contribute documents or photographs?",
    a: "Yes. Anyone with official gazette references, archival scans, oral history pointers, or openly licensed photography may submit structured metadata through our Evidence Submission Portal. Submissions never publish automatically and always undergo editorial review.",
    link: { label: "Submit Historical Evidence", href: "/contribute" },
  },
  {
    q: "How is copyright handled?",
    a: "Full copyrighted third-party newspapers and academic publications are never scraped or reproduced in full; we provide original factual abstracts, bibliographic metadata, and external links to the original publishers. All rendered photographs are verified Public Domain or Creative Commons BY-SA assets with mandatory creator credits.",
    link: { label: "Read Copyright & Reuse Policy", href: "/copyright" },
  },
  {
    q: "How can archive records be cited in academic or journalistic work?",
    a: "Every document record includes an interactive APA, Chicago, and MLA citation exporter generated directly from verified metadata, alongside a permanent deterministic Catalog ID (e.g., RMK-PRJ-2001-001, RMK-DOC-2023-001) and stable canonical URL.",
    link: { label: "Browse Document Library", href: "/library" },
  },
];

export default function FaqPage() {
  return (
    <EditorialPageShell
      eyebrow="Reader & Researcher Reference · Q&A (Page 44)"
      title="Frequently Asked Questions"
      subtitle="Clear answers on archive neutrality, verification tiers, pending records, financial attribution, corrections, copyright, and scholarly citation."
      breadcrumbs={[{ label: "FAQ" }]}
      ambient
      subNav={[
        { label: "About", href: "/about" },
        { label: "FAQ", href: "/faq", active: true },
        { label: "Methodology", href: "/methodology" },
        { label: "Contact", href: "/contact" },
      ]}
    >
      <div className="space-y-4">
        {FAQS.map((item, idx) => (
          <article key={item.q} className="glass-panel rounded-sm p-6 space-y-2.5">
            <h2 className="font-serif text-lg sm:text-xl font-bold text-ink flex items-start gap-2.5">
              <HelpCircle className="w-5 h-5 text-crimson-deep shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                {idx + 1}. {item.q}
              </span>
            </h2>
            <p className="text-sm text-slate-archival leading-relaxed pl-7">
              {item.a}
            </p>
            <div className="pl-7 pt-1">
              <Link
                href={item.link.href}
                className="inline-flex items-center gap-1 text-xs font-medium text-crimson-deep hover:underline"
              >
                <span>{item.link.label}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </EditorialPageShell>
  );
}
