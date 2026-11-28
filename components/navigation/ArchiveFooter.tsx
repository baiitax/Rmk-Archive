"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BrandLockup } from "@/components/branding/BrandMark";

export function ArchiveFooter() {
  const columns = [
    {
      title: "The Journey",
      links: [
        { href: "/", label: "Archive Home" },
        { href: "/about", label: "About the Legacy" },
        { href: "/timeline", label: "Interactive Timeline" },
        { href: "/eras", label: "Public-Service Eras" },
        { href: "/eras/post-office", label: "Post-2019 Activities" },
        { href: "/statistics", label: "Coverage & Statistics" },
      ],
    },
    {
      title: "Projects & Collections",
      links: [
        { href: "/legacy", label: "Canonical Project Register (234)" },
        { href: "/legacy?tab=lgas", label: "44-LGA Spatial Matrix" },
        { href: "/sectors", label: "19 Controlled Sectors" },
        { href: "/locations", label: "Kano 44 LGAs Explorer" },
        { href: "/project-lifecycle", label: "7-Stage Lifecycle Guide" },
        { href: "/library", label: "Document Library" },
        { href: "/speeches", label: "Speeches & Broadcasts" },
        { href: "/visual-archive", label: "Photography Archive" },
      ],
    },
    {
      title: "Verification & Research",
      links: [
        { href: "/methodology", label: "Archival Methodology" },
        { href: "/methodology/source-classification", label: "Six-Tier Sources" },
        { href: "/methodology/verification", label: "Verification Badges" },
        { href: "/methodology/editorial-policy", label: "Editorial Neutrality" },
        { href: "/research-gaps", label: "Open Research Gaps" },
        { href: "/corrections", label: "Corrections Log" },
      ],
    },
    {
      title: "Participation & Governance",
      links: [
        { href: "/contribute", label: "Submit Evidence or Correction" },
        { href: "/research-team", label: "Archival Desks" },
        { href: "/contact", label: "Contact & Inquiries" },
        { href: "/faq", label: "Frequently Asked Questions" },
        { href: "/privacy", label: "Privacy Policy" },
        { href: "/terms", label: "Terms & Citation License" },
        { href: "/accessibility", label: "Accessibility (WCAG 2.2 AA)" },
        { href: "/copyright", label: "Copyright & Attribution" },
      ],
    },
  ];

  return (
    <footer className="surface-burgundy-cinema border-t-2 border-brand-primary mt-auto">
      <div className="max-w-archive mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-12">
        {/* Top Brand Statement with Official Full Logo Lockup */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-white/15">
          <div className="space-y-4 max-w-2xl">
            <Link
              href="/"
              className="group inline-block focus-visible:rounded-sm"
              aria-label="The Kwankwaso Legacy — Digital Historical Archive Home"
            >
              <BrandLockup
                size="md"
                surface="dark"
                className="transition-transform duration-200 group-hover:scale-[1.015]"
              />
            </Link>
            <p className="text-sm text-white/80 leading-relaxed">
              A Digital Record of Public Service documenting 234 canonical
              projects, programmes, and public activities across 19 controlled
              sectors, 44 Kano LGAs, primary sources, and contested historical
              questions. Non-partisan public history governed by transparent
              verification.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/contribute"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-brand-primary hover:bg-brand-accent text-white text-xs font-semibold tracking-wide shadow-brand-sm transition-colors"
            >
              <span>Contribute Primary Evidence</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-sm bg-white/10 hover:bg-white/18 text-white text-xs font-semibold tracking-wide border border-white/20 transition-colors"
            >
              <span>Editorial Workbench</span>
            </Link>
          </div>
        </div>

        {/* 4-Column Directory */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {columns.map((col) => (
            <div key={col.title} className="space-y-3">
              <h2 className="font-sans text-xs uppercase tracking-[0.14em] text-brand-light font-semibold">
                {col.title}
              </h2>
              <ul className="space-y-2 text-xs sm:text-sm">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-white/75 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Institutional Attribution & Sponsorship Bar */}
        <div className="rounded-sm border border-[#D4A44C]/30 bg-white/[0.04] px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm">
            <p className="flex items-center gap-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#E9D19E] font-semibold">
                Powered by:
              </span>
              <span className="font-semibold text-white">
                Kwankwasiyya Twitter Forum
              </span>
            </p>
            <span
              aria-hidden="true"
              className="hidden sm:inline-block h-3.5 w-px bg-white/20"
            />
            <p className="flex items-center gap-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#E9D19E] font-semibold">
                Sponsored by:
              </span>
              <span className="font-semibold text-white">Farouk Sufi</span>
            </p>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/60">
            Community Archival Patronage
          </span>
        </div>

        {/* Bottom Governance & Edition Bar */}
        <div className="pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-white/65">
          <span>
            The Kwankwaso Legacy — Digital Historical Archive · Kwankwasiyya
            Identity Edition
          </span>
          <span>
            Independent Public History · Zero Ad Trackers · Citations Preserved
          </span>
        </div>
      </div>
    </footer>
  );
}
