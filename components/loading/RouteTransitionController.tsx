"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ARCHIVE_EASE,
  useAdaptiveMotion,
} from "@/components/motion/MotionProvider";

/**
 * Global Route-Transition Indicator (Master Prompt 05 · Section 4.3 & 4.5)
 *
 * Intercepts internal Next.js anchor navigations without altering browser
 * history, back/forward navigation, or cached route instant loads.
 * Only displays if transition exceeds 100ms (preventing flicker on instant
 * static routes) and auto-resets via a 4s safety timeout.
 */
export function RouteTransitionController() {
  const pathname = usePathname();
  const { shouldReduceMotion } = useAdaptiveMotion();
  const [transitioning, setTransitioning] = useState(false);

  const delayTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const safetyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimers = () => {
    if (delayTimer.current) {
      clearTimeout(delayTimer.current);
      delayTimer.current = null;
    }
    if (safetyTimer.current) {
      clearTimeout(safetyTimer.current);
      safetyTimer.current = null;
    }
  };

  // End transition immediately when pathname updates
  useEffect(() => {
    clearTimers();
    setTransitioning(false);
  }, [pathname]);

  useEffect(() => {
    const onDocumentClick = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      ) {
        return;
      }

      const target = e.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (
        !href ||
        href.startsWith("#") ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:") ||
        anchor.target === "_blank" ||
        anchor.hasAttribute("download")
      ) {
        return;
      }

      try {
        const dest = new URL(anchor.href, window.location.href);
        if (dest.origin !== window.location.origin) return;
        if (dest.pathname === window.location.pathname) return;

        clearTimers();
        delayTimer.current = setTimeout(() => {
          setTransitioning(true);
        }, 100);
        safetyTimer.current = setTimeout(() => {
          setTransitioning(false);
        }, 4000);
      } catch {
        // Ignore malformed hrefs
      }
    };

    const onPopState = () => {
      clearTimers();
      setTransitioning(false);
    };

    document.addEventListener("click", onDocumentClick, true);
    window.addEventListener("popstate", onPopState);
    return () => {
      clearTimers();
      document.removeEventListener("click", onDocumentClick, true);
      window.removeEventListener("popstate", onPopState);
    };
  }, []);

  return (
    <AnimatePresence>
      {transitioning ? (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label="Navigating to next archive section"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: shouldReduceMotion ? 0.05 : 0.18, ease: ARCHIVE_EASE }}
          className="fixed top-0 left-0 right-0 z-[95] pointer-events-none"
        >
          <div className="h-[3px] w-full bg-brand-light/40 overflow-hidden">
            <div
              className={`h-full w-1/2 bg-gradient-to-r from-brand-deep via-brand-primary to-brand-accent ${
                shouldReduceMotion ? "w-full" : "animate-preloader-sweep"
              }`}
            />
          </div>
          <span className="sr-only">Loading requested archive page…</span>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
