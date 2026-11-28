"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import type { ProjectSector } from "@/types/archive";
import { ARCHIVE_EASE, useAdaptiveMotion } from "@/components/motion/MotionProvider";
import { AnimatedSectionHeading } from "./AnimatedSectionHeading";
import { getSectorVisualMeta } from "./FeaturedProjectCard";

export interface SectorExplorerItem {
  slug: string;
  name: ProjectSector;
  description: string;
  projectCount: number;
  secondaryCount?: number;
  verifiedCount: number;
}

export function SectorExplorer({
  sectors,
  showAll = false,
}: {
  sectors: SectorExplorerItem[];
  showAll?: boolean;
}) {
  const { shouldReduceMotion } = useAdaptiveMotion();
  const visible = showAll ? sectors : sectors.slice(0, 12);

  return (
    <section
      aria-labelledby="sector-explorer-heading"
      className="py-16 sm:py-24 surface-cinema border-b border-gold/20"
    >
      <div className="max-w-archive mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <AnimatedSectionHeading
          id="sector-explorer-heading"
          theme="dark"
          eyebrow={`${sectors.length} Active Controlled Sectors`}
          title="Explore by Sector"
          description="Every unique project, programme, and public activity is assigned one primary sector by principal purpose — secondary sector associations are tracked separately so total counts are never inflated."
          action={
            !showAll ? (
              <Link
                href="/sectors"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-ivory/10 hover:bg-crimson-deep text-ivory text-xs font-mono uppercase tracking-wider border border-gold/35 transition-colors"
              >
                <span>All {sectors.length} Sectors</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-gold-light" aria-hidden="true" />
              </Link>
            ) : undefined
          }
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {visible.map((sec, idx) => {
            const visual = getSectorVisualMeta(sec.name);
            const Icon = visual.icon;
            return (
              <motion.div
                key={sec.slug}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.4,
                  delay: Math.min(idx * 0.035, 0.25),
                  ease: ARCHIVE_EASE,
                }}
              >
                <Link
                  href={`/sectors/${sec.slug}`}
                  className="group glass-cinema rounded-sm p-5 h-full flex flex-col justify-between gap-4 hover:border-gold/65 hover:-translate-y-1 transition-all"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="w-11 h-11 rounded-sm bg-crimson-deep/45 border border-gold/30 flex items-center justify-center group-hover:bg-crimson-deep transition-colors">
                      <Icon
                        className={`w-5 h-5 ${visual.accent}`}
                        aria-hidden="true"
                      />
                    </div>
                    <span
                      className={`font-mono text-[11px] px-2.5 py-0.5 rounded-[2px] border ${
                        sec.projectCount > 0
                          ? "bg-gold/18 text-gold-light border-gold/35 font-semibold"
                          : "bg-ivory/5 text-ivory/55 border-ivory/15"
                      }`}
                    >
                      {sec.projectCount}{" "}
                      {sec.projectCount === 1 ? "record" : "records"}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="font-display text-xl font-semibold text-ivory group-hover:text-gold-light transition-colors leading-snug">
                      {sec.name}
                    </h3>
                    <p className="text-xs text-ivory/65 line-clamp-2 leading-relaxed">
                      {sec.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-ivory/10 flex items-center justify-between text-[11px] font-mono">
                    <span className="text-ivory/55">
                      {sec.verifiedCount > 0
                        ? `${sec.verifiedCount} verified`
                        : "Documented"}
                      {sec.secondaryCount && sec.secondaryCount > 0
                        ? ` · +${sec.secondaryCount} secondary`
                        : ""}
                    </span>
                    <span className="inline-flex items-center gap-1 text-gold-light group-hover:translate-x-0.5 transition-transform">
                      <span>Explore</span>
                      <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
