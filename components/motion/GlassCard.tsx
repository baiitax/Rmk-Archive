"use client";

import React from "react";
import { motion } from "framer-motion";
import { ARCHIVE_EASE, useAdaptiveMotion } from "./MotionProvider";

export function GlassCard({
  children,
  className = "",
  interactive = true,
  reveal = false,
  delay = 0,
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  interactive?: boolean;
  reveal?: boolean;
  delay?: number;
  as?: "div" | "article" | "section";
}) {
  const { prefersReduced } = useAdaptiveMotion();
  const baseClass = `glass-panel rounded-sm ${
    interactive ? "glass-panel--interactive" : ""
  } ${className}`;

  if (!reveal || prefersReduced) {
    const Tag = as;
    return <Tag className={baseClass}>{children}</Tag>;
  }

  const MotionTag =
    as === "article"
      ? motion.article
      : as === "section"
      ? motion.section
      : motion.div;

  return (
    <MotionTag
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.48, delay, ease: ARCHIVE_EASE }}
      className={baseClass}
    >
      {children}
    </MotionTag>
  );
}
