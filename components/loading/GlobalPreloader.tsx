"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BrandLockup } from "@/components/branding/BrandMark";
import {
  ARCHIVE_EASE,
  useAdaptiveMotion,
} from "@/components/motion/MotionProvider";
import { useArchiveTheme } from "@/lib/theme/context";

const SESSION_FLAG = "kwankwaso-archive-booted-v2";
const MIN_DISPLAY_MS = 850;
const MAX_TIMEOUT_MS = 1650;

/**
 * Ceremonial Branded Application Preloader
 *
 * Presents the official "The Kwankwaso Legacy — Digital Historical Archive"
 * full logo lockup on a refined ceremonial stage once per browser session.
 * Features an architectural gold-crimson ambient aura, precision progress
 * beam (never fake percentages), strict maximum timeout safeguard, and full
 * prefers-reduced-motion compliance.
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
      const targetMin = shouldReduceMotion ? 140 : MIN_DISPLAY_MS;
      const wait = Math.max(0, targetMin - elapsed);
      window.setTimeout(() => setVisible(false), wait);
    };

    const hardCeiling = window.setTimeout(
      () => setVisible(false),
      shouldReduceMotion ? 220 : MAX_TIMEOUT_MS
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
          aria-label="Opening The Kwankwaso Legacy — Digital Historical Archive"
          initial={{ opacity: 1 }}
          exit={
            shouldReduceMotion
              ? { opacity: 0, transition: { duration: 0.12 } }
              : {
                  opacity: 0,
                  y: -14,
                  transition: { duration: 0.48, ease: ARCHIVE_EASE },
                }
          }
          className={`fixed inset-0 z-[100] flex flex-col items-center justify-between px-6 py-8 sm:py-10 overflow-hidden select-none ${
            isDark
              ? "bg-[#120408] text-white"
              : "bg-[#FAF8F6] text-ink"
          }`}
        >
          {/* Top & Bottom Ceremonial Kwankwasiyya Accent Bars */}
          <div
            aria-hidden="true"
            className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#65091B] via-[#C8102E] to-[#D4A44C]"
          />
          <div
            aria-hidden="true"
            className="fixed bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#D4A44C] via-[#C8102E] to-[#65091B]"
          />

          {/* Architectural Inner Hairline Frame */}
          <div
            aria-hidden="true"
            className={`pointer-events-none fixed inset-3 sm:inset-5 rounded-sm border ${
              isDark ? "border-[#D4A44C]/20" : "border-[#C8102E]/15"
            }`}
          />

          {/* Ambient Studio Spotlight Glow */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[360px] h-[360px] sm:w-[560px] sm:h-[560px] rounded-full blur-[96px] ${
              shouldReduceMotion ? "" : "animate-preloader-halo"
            } ${
              isDark
                ? "bg-[#C8102E]/25"
                : "bg-[#C8102E]/10"
            }`}
          />

          {/* Top Archival Masthead Caption */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.36, ease: ARCHIVE_EASE }}
            className="relative z-10 flex items-center gap-3 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.22em]"
          >
            <span
              className={`h-[1px] w-6 sm:w-10 ${
                isDark ? "bg-[#D4A44C]/50" : "bg-[#C8102E]/35"
              }`}
            />
            <span className={isDark ? "text-[#E9D19E]" : "text-brand-deep"}>
              1975 — Present · Kano State &amp; Nigeria
            </span>
            <span
              className={`h-[1px] w-6 sm:w-10 ${
                isDark ? "bg-[#D4A44C]/50" : "bg-[#C8102E]/35"
              }`}
            />
          </motion.div>

          {/* Centerpiece Official Logo Stage */}
          <motion.div
            initial={
              shouldReduceMotion
                ? false
                : { opacity: 0, scale: 0.94, y: 12 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.52, ease: ARCHIVE_EASE }}
            className="relative z-10 flex flex-col items-center max-w-xl w-full text-center space-y-6"
          >
            {/* Subtle Concentric Emblem Crest Ring Behind Logo */}
            <div className="relative flex items-center justify-center px-4 py-2">
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute -inset-4 sm:-inset-6 rounded-full border border-dashed ${
                  shouldReduceMotion ? "" : "animate-preloader-orbit"
                } ${
                  isDark ? "border-[#D4A44C]/18" : "border-[#C8102E]/12"
                }`}
              />
              <BrandLockup
                size="hero"
                surface={isDark ? "dark" : "light"}
                priority={true}
                className="relative z-10"
              />
            </div>

            {/* Accessible Screen-Reader / Semantic Brand Title */}
            <span className="sr-only">
              THE KWANKWASO LEGACY — Digital Historical Archive
            </span>

            {/* Precision Progress Beam + Status Line */}
            <div className="w-full max-w-xs sm:max-w-sm space-y-3 pt-1">
              <div
                aria-hidden="true"
                className={`relative w-full h-[3px] rounded-full overflow-hidden ${
                  isDark ? "bg-white/15" : "bg-[#E7E2E2]"
                }`}
              >
                <div
                  className={`h-full w-2/3 rounded-full bg-gradient-to-r from-[#65091B] via-[#C8102E] to-[#E5B85C] ${
                    shouldReduceMotion ? "w-full" : "animate-preloader-sweep"
                  }`}
                />
              </div>

              <div className="flex items-center justify-center gap-2">
                <span
                  aria-hidden="true"
                  className={`w-1.5 h-1.5 rounded-full bg-brand-primary ${
                    shouldReduceMotion ? "" : "animate-pulse"
                  }`}
                />
                <p
                  className={`font-sans text-xs sm:text-[13px] font-medium tracking-[0.04em] ${
                    isDark ? "text-white/80" : "text-slate-archival"
                  }`}
                >
                  Opening the historical archive…
                </p>
              </div>
            </div>
          </motion.div>

          {/* Bottom Institutional Attribution Footer */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.1, ease: ARCHIVE_EASE }}
            className="relative z-10 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[11px] font-sans text-center"
          >
            <span className={isDark ? "text-white/65" : "text-slate-archival"}>
              Powered by{" "}
              <strong
                className={
                  isDark ? "text-white font-semibold" : "text-ink font-semibold"
                }
              >
                Kwankwasiyya Twitter Forum
              </strong>
            </span>
            <span
              aria-hidden="true"
              className={isDark ? "text-[#D4A44C]/60" : "text-brand-primary/45"}
            >
              ·
            </span>
            <span className={isDark ? "text-white/65" : "text-slate-archival"}>
              Sponsored by{" "}
              <strong
                className={
                  isDark ? "text-white font-semibold" : "text-ink font-semibold"
                }
              >
                Farouk Sufi
              </strong>
            </span>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
