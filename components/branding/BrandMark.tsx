import React from "react";

interface BrandMarkProps {
  size?: "sm" | "md" | "lg" | "xl";
  variant?: "primary" | "inverse" | "deep";
  className?: string;
}

const SIZE_MAP = {
  sm: "w-8 h-8",
  md: "w-10 h-10",
  lg: "w-12 h-12",
  xl: "w-16 h-16",
};

/**
 * Custom Kwankwasiyya-Inspired Archival Monogram Emblem
 *
 * Geometric heraldic crest combining the iconic Kano northern arch,
 * an architectural ledger pillar, and the signature Kwankwasiyya red silhouette.
 * Always maintains 1:1 aspect ratio with crisp SVG edges at every viewport size.
 */
export function BrandMark({
  size = "md",
  variant = "primary",
  className = "",
}: BrandMarkProps) {
  const bgFill =
    variant === "inverse"
      ? "#FFFFFF"
      : variant === "deep"
      ? "#65091B"
      : "#C8102E";
  const strokeAccent =
    variant === "inverse" ? "#C8102E" : "rgba(255, 255, 255, 0.28)";
  const glyphFill = variant === "inverse" ? "#C8102E" : "#FFFFFF";
  const barFill = variant === "inverse" ? "#8F0D25" : "#FCE9ED";

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`${SIZE_MAP[size]} shrink-0 select-none ${className}`}
    >
      {/* Crest Foundation */}
      <rect x="1" y="1" width="46" height="46" rx="6" fill={bgFill} />
      <rect
        x="1.75"
        y="1.75"
        width="44.5"
        height="44.5"
        rx="5.25"
        stroke={strokeAccent}
        strokeWidth="1.25"
      />
      {/* Subtle Architectural Arch Top */}
      <path
        d="M11 16.5C14.8 11.8 19.2 10 24 10C28.8 10 33.2 11.8 37 16.5"
        stroke={barFill}
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.92"
      />
      {/* Signature Geometric 'K' Archival Pillar Monogram */}
      <path
        d="M15.5 16.5V34.5H19.4V27.1L28.8 34.5H34.2L23.5 25.6L33.5 16.5H28.3L19.4 24.4V16.5H15.5Z"
        fill={glyphFill}
      />
      {/* Base Horizon Rule */}
      <rect x="13" y="37.5" width="22" height="1.75" rx="0.875" fill={barFill} opacity="0.9" />
    </svg>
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
    <span className="inline-flex items-center gap-3 min-w-0">
      <BrandMark
        size={compact ? "sm" : "md"}
        variant={inverted ? "primary" : "primary"}
        className="shadow-brand-sm transition-transform duration-200 group-hover:scale-[1.03]"
      />
      <span className="min-w-0 leading-tight flex flex-col">
        <span
          className={`font-display font-bold tracking-[-0.01em] truncate transition-colors ${
            compact ? "text-base sm:text-lg" : "text-lg sm:text-[1.18rem]"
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
