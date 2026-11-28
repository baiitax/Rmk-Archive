"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { ARCHIVE_EASE, useAdaptiveMotion } from "@/components/motion/MotionProvider";

/**
 * Smooth, restrained route-entry transition wrapper (Section 2.1).
 * Never delays content access; automatically bypasses motion when reduced motion is preferred.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { shouldReduceMotion } = useAdaptiveMotion();

  if (shouldReduceMotion) {
    return <>{children}</>;
  }

  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.34, ease: ARCHIVE_EASE }}
    >
      {children}
    </motion.div>
  );
}
