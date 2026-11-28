"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { useInView } from "framer-motion";
import { useAdaptiveMotion } from "@/components/motion/MotionProvider";

export interface StatMetricItem {
  label: string;
  value: number;
  suffix?: string;
  sublabel: string;
  qualification: "Verified" | "Documented Catalog" | "Controlled Taxonomy";
  href: string;
}

function AnimatedCounter({
  value,
  suffix = "",
}: {
  value: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const { shouldReduceMotion } = useAdaptiveMotion();
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!inView || shouldReduceMotion) {
      setDisplay(value);
      return;
    }
    let frame = 0;
    const duration = 900;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };
    setDisplay(0);
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value, shouldReduceMotion]);

  return (
    <span ref={ref} className="tabular-nums">
      {display.toLocaleString()}
      {suffix}
    </span>
  );
}

export function LegacyStats({
  metrics,
  verifiedCount,
  pendingCount,
}: {
  metrics: StatMetricItem[];
  verifiedCount: number;
  pendingCount: number;
}) {
  return (
    <section
      id="legacy-at-a-glance"
      aria-labelledby="legacy-stats-heading"
      className="relative bg-[#16080B] text-white border-b border-brand-primary/35"
    >
      <div className="max-w-archive mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="font-sans text-xs uppercase tracking-[0.14em] text-brand-light font-semibold">
              Live Database Telemetry
            </p>
            <h2
              id="legacy-stats-heading"
              className="font-display text-section-fluid font-bold text-white mt-1"
            >
              Legacy at a Glance
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-xs font-medium">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-sm bg-emerald-950/80 border border-emerald-500/40 text-emerald-200">
              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{verifiedCount} Verified Records</span>
            </span>
            <span className="px-3 py-1 rounded-sm bg-brand-deep/50 border border-brand-accent/40 text-brand-light">
              {pendingCount} Pending / Provisional
            </span>
            <Link
              href="/statistics"
              className="inline-flex items-center gap-1 text-white hover:text-brand-light font-semibold hover:underline"
            >
              <span>Full Coverage Report</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Horizontal Brand Dashboard Strip */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5">
          {metrics.map((m) => (
            <Link
              key={m.label}
              href={m.href}
              className="group glass-cinema rounded-sm p-5 flex flex-col justify-between hover:border-brand-primary transition-all hover:-translate-y-1"
            >
              <div className="flex items-start justify-between gap-2">
                <span className="font-sans text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-[2px] bg-brand-primary/25 text-brand-light border border-brand-primary/40">
                  {m.qualification}
                </span>
                <ArrowUpRight
                  className="w-3.5 h-3.5 text-white/45 group-hover:text-brand-accent transition-colors shrink-0"
                  aria-hidden="true"
                />
              </div>

              <div className="mt-5">
                <p className="font-display text-4xl sm:text-5xl font-bold text-white group-hover:text-brand-accent transition-colors leading-none">
                  <AnimatedCounter value={m.value} suffix={m.suffix} />
                </p>
                <p className="text-xs font-semibold text-white/95 mt-2.5 leading-snug">
                  {m.label}
                </p>
                <p className="font-mono text-[11px] text-white/65 mt-1">
                  {m.sublabel}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
