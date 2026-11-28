"use client";

import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { useAdaptiveMotion } from "@/components/motion/MotionProvider";

/**
 * Single Global Kwankwasiyya Red Scroll Progress Hairline
 */
export function ScrollProgress() {
  const { prefersReduced } = useAdaptiveMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  if (prefersReduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: "0% 50%" }}
      className="fixed top-0 left-0 right-0 h-[2.5px] z-[60] bg-gradient-to-r from-brand-deep via-brand-primary to-brand-accent pointer-events-none"
    />
  );
}
