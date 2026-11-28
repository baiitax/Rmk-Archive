"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BrandMark } from "@/components/branding/BrandMark";
import {
  ARCHIVE_EASE,
  useAdaptiveMotion,
} from "@/components/motion/MotionProvider";
import { useArchiveTheme } from "@/lib/theme/context";

const SESSION_FLAG = "kwankwaso-archive-booted";
const MIN_DISPLAY_MS = 450;
const MAX_TIMEOUT_MS = 1200;

/**
 * Main Branded Initial Application Preloader (Master Prompt 05 · Section 4.1–4.2)
 *
 * Cinematic, minimal Kwankwasiyya entry curtain shown once per browser session
 * while the archive hydrates. Never presents fake percentages, respects
 * prefers-reduced-motion, and enforces a strict maximum timeout so visitors
 * can never be trapped in a loading state.
 */
export function GlobalPreloader() {
  const { shouldReduceMotion } = useAdaptiveMotion();
  const { theme } = useArchiveTheme();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(SESSION_FLAG) === "1") {
        return;
      }
      window.sessionStorage.setItem(SESSION_FLAG, "1");
    } catch {
      // Proceed gracefully if sessionStorage is restricted
    }

    setVisible(true);
    const startTime = Date.now();

    const finish = () => {
      const elapsed = Date.now() - startTime;
      const targetMin = shouldReduceMotion ? 120 : MIN_DISPLAY_MS;
      const wait = Math.max(0, targetMin - elapsed);
      window.setTimeout(() => setVisible(false), wait);
    };

    const hardCeiling = window.setTimeout(
      () => setVisible(false),
      shouldReduceMotion ? 180 : MAX_TIMEOUT_MS
    );

    if (document.readyState === "complete") {
      finish();
    } else {
      window.addEventListener("load", finish, { once: true });
    }

    return () => {
      window.clearTimeout(hardCeiling);
      window.removeEventListener("load", finish);
    };
  }, [shouldReduceMotion]);

  const isDark = theme === "dark";

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label="Opening the Kwankwaso Legacy historical archive"
          initial={{ opacity: 1 }}
          exit={
            shouldReduceMotion
              ? { opacity: 0, transition: { duration: 0.1 } }
              : { opacity: 0, transition: { duration: 0.42, ease: ARCHIVE_EASE } }
          }
          className={`fixed inset-0 z-[100] flex flex-col items-center justify-center px-6 text-center ${
            isDark
              ? "surface-burgundy-cinema text-white"
              : "bg-surface-warm text-ink"
          }`}
        >
          {/* Subtle top Kwankwasiyya Red accent rule */}
          <div
            aria-hidden="true"
            className="fixed top-0 left-0 right-0 h-1 bg-brand-primary"
          />

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.36, ease: ARCHIVE_EASE }}
            className="flex flex-col items-center max-w-md space-y-5"
          >
            <BrandMark
              size="xl"
              variant={isDark ? "inverse" : "primary"}
              className="shadow-brand-md"
            />

            <div className="space-y-1.5">
              <p
                className={`font-display text-2xl sm:text-3xl font-bold tracking-tight ${
                  isDark ? "text-white" : "text-ink"
                }`}
              >
                THE KWANKWASO LEGACY
              </p>
              <p
                className={`font-sans text-[11px] font-semibold uppercase tracking-[0.22em] ${
                  isDark ? "text-brand-light" : "text-brand-primary"
                }`}
              >
                Digital Historical Archive
              </p>
            </div>

            {/* Refined Animated Kwankwasiyya Red Progress Line (No Fake %) */}
            <div
              aria-hidden="true"
              className={`w-56 sm:w-64 h-[2.5px] rounded-full overflow-hidden ${
                isDark ? "bg-white/20" : "bg-hairline"
              }`}
            >
              <div
                className={`h-full w-2/3 rounded-full bg-gradient-to-r from-brand-deep via-brand-primary to-brand-accent ${
                  shouldReduceMotion ? "" : "animate-preloader-sweep"
                }`}
              />
            </div>

            <p
              className={`font-sans text-xs sm:text-sm font-medium ${
                isDark ? "text-white/80" : "text-slate-archival"
              }`}
            >
              Opening the historical archive…
            </p>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
