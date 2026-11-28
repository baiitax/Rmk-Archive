"use client";

import React from "react";
import { motion } from "framer-motion";
import { ARCHIVE_EASE, useAdaptiveMotion } from "./MotionProvider";

/**
 * Restrained Viewport Scroll Reveal (Section 6.5 & 10)
 *
 * Reveals once on viewport entry (`once: true`) with minimal opacity + vertical
 * offset so content never re-animates during ordinary scrolling and never hides
 * content when reduced motion is enabled.
 */
export function ScrollReveal({
  children,
  className = "",
  delay = 0,
  yOffset = 14,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
}) {
  const { prefersReduced } = useAdaptiveMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, delay, ease: ARCHIVE_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
