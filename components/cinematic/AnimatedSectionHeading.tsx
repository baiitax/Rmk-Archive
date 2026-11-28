"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ARCHIVE_EASE,
  useAdaptiveMotion,
} from "@/components/motion/MotionProvider";

export function AnimatedSectionHeading({
  eyebrow,
  title,
  description,
  theme = "light",
  align = "left",
  id,
  action,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  theme?: "light" | "dark";
  align?: "left" | "center";
  id?: string;
  action?: React.ReactNode;
}) {
  const { shouldReduceMotion } = useAdaptiveMotion();
  const isDark = theme === "dark";
  const isCentered = align === "center";

  const content = (
    <div
      className={`flex flex-col ${
        isCentered
          ? "items-center text-center max-w-3xl mx-auto"
          : "md:flex-row md:items-end justify-between gap-6"
      }`}
    >
      <div className={isCentered ? "space-y-3" : "space-y-3 max-w-2xl"}>
        <div
          className={`inline-flex items-center gap-2.5 font-sans text-xs uppercase tracking-[0.14em] font-semibold ${
            isDark ? "text-brand-light" : "text-brand-primary"
          }`}
        >
          <span
            className={`inline-block h-[2px] w-7 ${
              isDark ? "bg-brand-accent" : "bg-brand-primary"
            }`}
            aria-hidden="true"
          />
          <span>{eyebrow}</span>
        </div>
        <h2
          id={id}
          className={`font-display text-section-fluid font-bold leading-[1.1] tracking-tight ${
            isDark ? "text-white" : "text-ink"
          }`}
        >
          {title}
        </h2>
        {description ? (
          <p
            className={`text-base leading-relaxed ${
              isDark ? "text-white/78" : "text-slate-archival"
            }`}
          >
            {description}
          </p>
        ) : null}
      </div>
      {action && !isCentered ? <div className="shrink-0">{action}</div> : null}
    </div>
  );

  if (shouldReduceMotion) return content;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.48, ease: ARCHIVE_EASE }}
    >
      {content}
    </motion.div>
  );
}
