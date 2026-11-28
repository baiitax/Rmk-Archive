"use client";

import React from "react";
import { useArchiveTheme } from "@/lib/theme/context";

interface BrandMarkProps {
  size?: "sm" | "md" | "lg" | "xl" | "2xl";
  variant?: "primary" | "inverse" | "deep";
  className?: string;
}

const SIZE_MAP = {
  sm: "w-9 h-9",
  md: "w-11 h-11",
  lg: "w-14 h-14",
  xl: "w-20 h-20",
  "2xl": "w-28 h-28",
};

/**
 * Official Square Emblem — The Kwankwaso Legacy Digital Historical Archive
 *
 * Uses the transparent portrait medallion & open-book crest derived directly
 * from the official horizontal logo artwork. Always preserves 1:1 aspect ratio.
 */
export function BrandMark({
  size = "md",
  className = "",
}: BrandMarkProps) {
  return (
    <span
      className={`inline-flex items-center justify-center shrink-0 select-none ${SIZE_MAP[size]} ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/brand/kwankwaso-legacy-emblem.png"
        alt=""
        aria-hidden="true"
        width={128}
        height={128}
        className="w-full h-full object-contain drop-shadow-[0_2px_6px_rgba(0,0,0,0.28)]"
      />
    </span>
  );
}

interface BrandLockupProps {
  size?: "sm" | "md" | "lg" | "hero";
  surface?: "light" | "dark" | "auto";
  className?: string;
  priority?: boolean;
}

const LOCKUP_SIZE_MAP = {
  sm: "h-11 sm:h-12 w-auto",
  md: "h-16 sm:h-20 w-auto",
  lg: "h-24 sm:h-28 w-auto",
  hero: "h-28 sm:h-36 md:h-40 w-auto",
};

/**
 * Official Full Horizontal Logo Lockup — The Kwankwaso Legacy
 *
 * Renders the complete horizontal emblem + wordmark lockup. Automatically
 * switches between the light-surface original lockup and the luminance-lifted
 * dark-surface variant so "THE KWANKWASO LEGACY" retains crisp legibility on
 * deep burgundy and dark-mode canvases.
 */
export function BrandLockup({
  size = "md",
  surface = "auto",
  className = "",
  priority = false,
}: BrandLockupProps) {
  const { theme } = useArchiveTheme();
  const useDarkVariant =
    surface === "dark" || (surface === "auto" && theme === "dark");

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={
        useDarkVariant
          ? "/brand/kwankwaso-legacy-logo-dark.png"
          : "/brand/kwankwaso-legacy-logo.png"
      }
      alt="The Kwankwaso Legacy — Digital Historical Archive"
      width={600}
      height={306}
      loading={priority ? "eager" : "lazy"}
      decoding={priority ? "sync" : "async"}
      className={`${LOCKUP_SIZE_MAP[size]} max-w-full object-contain select-none drop-shadow-[0_4px_14px_rgba(0,0,0,0.22)] ${className}`}
    />
  );
}

export function BrandWordmark({
  inverted = false,
  compact = false,
  showDescriptor = true,
}: {
  inverted?: boolean;
  compact?: boolean;
  showDescriptor?: boolean;
}) {
  return (
    <span className="inline-flex items-center gap-2.5 sm:gap-3 min-w-0">
      <BrandMark
        size={compact ? "sm" : "md"}
        variant={inverted ? "inverse" : "primary"}
        className="transition-transform duration-200 group-hover:scale-[1.04]"
      />
      <span className="min-w-0 leading-tight flex flex-col">
        <span
          className={`font-display font-bold tracking-[-0.01em] truncate transition-colors ${
            compact ? "text-base sm:text-lg" : "text-[1.05rem] sm:text-[1.18rem]"
          } ${
            inverted
              ? "text-white group-hover:text-brand-light"
              : "text-ink group-hover:text-brand-primary"
          }`}
        >
          THE KWANKWASO LEGACY
        </span>
        {showDescriptor ? (
          <span
            className={`font-sans text-[10px] font-semibold tracking-[0.14em] uppercase truncate ${
              inverted ? "text-white/75" : "text-slate-archival"
            }`}
          >
            Digital Historical Archive
          </span>
        ) : null}
      </span>
    </span>
  );
}
