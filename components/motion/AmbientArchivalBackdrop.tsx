import React from "react";

/**
 * Ambient Archival Light System (Section 4)
 *
 * Soft, oversized radial light orbs positioned strictly behind frosted glass
 * showcase sections. Uses Heritage Crimson, Blush Ivory, and Warm Parchment
 * with transform-only 24–28s organic drift, static on mobile & reduced-motion.
 */
export function AmbientArchivalBackdrop({
  variant = "hero",
}: {
  variant?: "hero" | "gallery" | "timeline";
}) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none -z-0"
    >
      {/* Orb 1: Heritage Crimson rgba(185, 28, 28, 0.08) */}
      <div
        className={`ambient-orb-a absolute rounded-full ${
          variant === "hero"
            ? "-top-28 -right-24 w-[32rem] h-[32rem] sm:w-[42rem] sm:h-[42rem]"
            : variant === "timeline"
            ? "top-8 -left-28 w-[26rem] h-[26rem] sm:w-[36rem] sm:h-[36rem]"
            : "-top-24 right-1/4 w-[28rem] h-[28rem] sm:w-[38rem] sm:h-[38rem]"
        }`}
        style={{
          background:
            "radial-gradient(circle, rgba(185, 28, 28, 0.08) 0%, rgba(185, 28, 28, 0) 70%)",
          filter: "blur(115px)",
        }}
      />

      {/* Orb 2: Blush Ivory rgba(245, 194, 194, 0.22) */}
      <div
        className={`ambient-orb-b absolute rounded-full ${
          variant === "hero"
            ? "top-1/3 -left-24 w-[28rem] h-[28rem] sm:w-[38rem] sm:h-[38rem]"
            : variant === "timeline"
            ? "bottom-12 right-0 w-[26rem] h-[26rem] sm:w-[34rem] sm:h-[34rem]"
            : "bottom-0 -left-16 w-[26rem] h-[26rem] sm:w-[34rem] sm:h-[34rem]"
        }`}
        style={{
          background:
            "radial-gradient(circle, rgba(245, 194, 194, 0.22) 0%, rgba(245, 194, 194, 0) 72%)",
          filter: "blur(120px)",
        }}
      />

      {/* Orb 3: Warm Parchment rgba(230, 224, 223, 0.35) */}
      <div
        className="absolute -bottom-24 right-1/3 w-[24rem] h-[24rem] sm:w-[34rem] sm:h-[34rem] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(230, 224, 223, 0.35) 0%, rgba(230, 224, 223, 0) 70%)",
          filter: "blur(110px)",
        }}
      />
    </div>
  );
}
