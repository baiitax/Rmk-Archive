"use client";

import React, { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { ARCHIVE_EASE, useAdaptiveMotion } from "@/components/motion/MotionProvider";

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const { shouldReduceMotion } = useAdaptiveMotion();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 520);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: shouldReduceMotion ? "auto" : "smooth",
    });
  };

  return (
    <AnimatePresence>
      {visible ? (
        <motion.button
          type="button"
          onClick={scrollTop}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.92 }}
          transition={{ duration: 0.24, ease: ARCHIVE_EASE }}
          aria-label="Back to top"
          className="fixed bottom-6 right-5 z-40 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-brand-primary hover:bg-brand-deep text-white border border-white/25 shadow-brand-md text-xs font-semibold tracking-wide transition-colors"
        >
          <ArrowUp className="w-4 h-4" aria-hidden="true" />
          <span className="hidden sm:inline">Top</span>
        </motion.button>
      ) : null}
    </AnimatePresence>
  );
}
