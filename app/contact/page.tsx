import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { AlertCircle, ArrowRight, FileCheck2, FileText, Mail, Scale, Shield } from "lucide-react";
import { EditorialPageShell } from "@/components/templates/EditorialPageShell";

export const metadata: Metadata = {
  title: "Contact & Editorial Enquiries",
  description:
    "Structured channels for general enquiries, historical research references, factual corrections, copyright inquiries, and archival document submissions.",
};

export default function ContactPage() {
  const channels = [
    {
      title: "Historical Evidence & Document Submissions",
      icon: FileText,
      desc: "Share citations to Kano State Official Gazettes, National Assembly Hansard, audited financial reports, or openly licensed photography.",
      href: "/contribute",
      cta: "Open Evidence Submission Portal",
    },
    {
      title: "Factual Corrections & Date Clarifications",
      icon: FileCheck2,
      desc: "Report a documented date discrepancy, missing lifecycle stage, or financial attribution concern citing the record's Catalog ID.",
      href: "/contribute?type=Correction",
      cta: "Submit a Factual Correction",
    },
    {
      title: "Copyright, Attribution & Rights Enquiries",
      icon: Shield,
      desc: "Questions regarding Wikimedia Commons licenses, source attributions, permitted excerpts, or rights-holder notices.",
      href: "/copyright",
      cta: "Review Copyright & Reuse Protocol",
    },
    {
      title: "Research & Scholarly Enquiries",
      icon: Scale,
      desc: "Consult our Six-Tier Source Classification, Verification Framework, and Open Research Gaps before citing archive records.",
      href: "/methodology",
      cta: "Read Research Methodology",
    },
    {
      title: "General Institutional Enquiries",
      icon: Mail,
      desc: "Questions regarding archive scope, neutrality policies, bilingual Hausa/English documentation, or institutional governance.",
      href: "/faq",
      cta: "Read Frequently Asked Questions",
    },
  ];

  return (
    <EditorialPageShell
      eyebrow="Institutional Channels · Editorial Desk Routing (Page 43)"
      title="Contact & Editorial Enquiries"
      subtitle="Select the appropriate archival channel below so research references, factual corrections, and rights enquiries reach the right review process."
      breadcrumbs={[{ label: "Contact & Editorial Enquiries" }]}
      ambient
    >
      {/* Honest Disclosure of Unprovisioned Direct Contact Details */}
      <aside className="bg-brand-light/70 border border-brand-primary/20 rounded-sm p-4 sm:p-5 flex items-start gap-3 text-xs sm:text-sm text-ink">
        <AlertCircle className="w-5 h-5 text-ochre shrink-0 mt-0.5" aria-hidden="true" />
        <div className="space-y-1">
          <p className="font-semibold text-ochre">
            Direct Institutional Contact Details Pending Official Provisioning
          </p>
          <p className="text-slate-archival leading-relaxed">
            Official institutional email addresses, physical postal addresses,
            and telephone desks are not fabricated or displayed here prior to
            formal organizational provisioning. Please use the structured{" "}
            <Link href="/contribute" className="text-crimson-deep underline font-medium">
              Evidence &amp; Correction Submission Portal
            </Link>{" "}
            to prepare verifiable archival correspondence.
          </p>
        </div>
      </aside>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {channels.map(({ title, icon: Icon, desc, href, cta }) => (
          <article
            key={title}
            className="glass-panel glass-panel--interactive rounded-sm p-6 flex flex-col justify-between space-y-4"
          >
            <div className="space-y-2.5">
              <span className="w-9 h-9 rounded-sm bg-crimson-deep/10 text-crimson-deep inline-flex items-center justify-center">
                <Icon className="w-4 h-4" aria-hidden="true" />
              </span>
              <h2 className="font-serif text-lg font-bold text-ink leading-snug">
                {title}
              </h2>
              <p className="text-xs sm:text-sm text-slate-archival leading-relaxed">
                {desc}
              </p>
            </div>
            <Link
              href={href}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-crimson-deep hover:underline pt-2 border-t border-stone-warm/60"
            >
              <span>{cta}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </article>
        ))}
      </div>
    </EditorialPageShell>
  );
}
