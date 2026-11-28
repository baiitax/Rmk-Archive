"use client";

import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { ARCHIVE_SPRING, useAdaptiveMotion } from "./MotionProvider";

/**
 * Subtle Crimson Reading Progress Hairline (Global Top Edge)
 */
export function ReadingScrollProgress() {
  const { prefersReduced } = useAdaptiveMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, ARCHIVE_SPRING);

  if (prefersReduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-crimson-deep via-crimson to-gold origin-left z-50 pointer-events-none"
      style={{ scaleX }}
    />
  );
}

/**
 * Vertical Scroll-Linked Timeline Progress Spine (Section 6.5)
 *
 * Attached to the timeline container ref so scroll progression smoothly
 * scales the crimson editorial spine down the chronological axis.
 */
export function TimelineScrollSpine({
  containerRef,
}: {
  containerRef: React.RefObject<HTMLElement | null>;
}) {
  const { prefersReduced } = useAdaptiveMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 70%"],
  });
  const scaleY = useSpring(scrollYProgress, ARCHIVE_SPRING);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute left-[11px] sm:left-[15px] top-2 bottom-2 w-[2px] bg-stone-warm/65 overflow-hidden rounded-full"
    >
      {prefersReduced ? (
        <div className="w-full h-full bg-crimson/75" />
      ) : (
        <motion.div
          className="w-full h-full origin-top bg-gradient-to-b from-crimson via-crimson-deep to-crimson-obsidian"
          style={{ scaleY }}
        />
      )}
    </div>
  );
}
