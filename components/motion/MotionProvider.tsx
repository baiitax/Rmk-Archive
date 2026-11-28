"use client";

import React, { useEffect, useState } from "react";
import { MotionConfig, useReducedMotion } from "framer-motion";

/**
 * Controlled Institutional Spring Constants (Section 6)
 * Restrained museum cadence: no bouncy or gaming overshoot.
 */
export const ARCHIVE_SPRING = {
  stiffness: 120,
  damping: 26,
  mass: 0.4,
} as const;

export const ARCHIVE_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Global Framer Motion Provider respecting OS prefers-reduced-motion.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/**
 * Adaptive Motion Hook (Section 9 & 10)
 *
 * Evaluates reduced-motion preference, pointer capability (coarse vs fine),
 * and viewport width so mobile & touch devices reduce or disable expensive
 * parallax travel without relying on width alone.
 */
export function useAdaptiveMotion(): {
  prefersReduced: boolean;
  shouldReduceMotion: boolean;
  isTouchOrCompact: boolean;
  allowParallax: boolean;
  parallaxFactor: number;
} {
  const prefersReduced = Boolean(useReducedMotion());
  const [isTouchOrCompact, setIsTouchOrCompact] = useState(false);

  useEffect(() => {
    const check = () => {
      const coarse =
        typeof window !== "undefined" &&
        window.matchMedia("(pointer: coarse)").matches;
      const compact =
        typeof window !== "undefined" && window.innerWidth < 768;
      setIsTouchOrCompact(coarse || compact);
    };

    check();
    window.addEventListener("resize", check, { passive: true });
    return () => window.removeEventListener("resize", check);
  }, []);

  if (prefersReduced) {
    return {
      prefersReduced: true,
      shouldReduceMotion: true,
      isTouchOrCompact,
      allowParallax: false,
      parallaxFactor: 0,
    };
  }

  return {
    prefersReduced: false,
    shouldReduceMotion: false,
    isTouchOrCompact,
    allowParallax: !isTouchOrCompact,
    parallaxFactor: isTouchOrCompact ? 0.35 : 1,
  };
}
