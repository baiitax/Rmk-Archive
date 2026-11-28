import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";

export interface EditorialBreadcrumb {
  label: string;
  href?: string;
}

export interface EditorialSubNavItem {
  label: string;
  href: string;
  active?: boolean;
}

/**
 * Unified Kwankwasiyya Brand Editorial Page Shell (Master Prompt 05)
 *
 * Deep Kwankwasiyya burgundy-charcoal masthead paired with luminous warm-white
 * reading canvas (`bg-surface-warm`) and responsive `clamp()` editorial typography.
 */
export function EditorialPageShell({
  eyebrow,
  title,
  subtitle,
  breadcrumbs = [],
  metaSlot,
  headerActions,
  subNav,
  ambient: _ambient,
  heroImageSrc,
  heroImageAlt = "",
  heroImagePosition = "50% 35%",
  children,
  maxWidth = "archive",
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  breadcrumbs?: EditorialBreadcrumb[];
  metaSlot?: React.ReactNode;
  headerActions?: React.ReactNode;
  subNav?: EditorialSubNavItem[];
  ambient?: boolean;
  heroImageSrc?: string;
  heroImageAlt?: string;
  heroImagePosition?: string;
  children: React.ReactNode;
  maxWidth?: "archive" | "reading";
}) {
  void _ambient;
  const containerClass =
    maxWidth === "reading" ? "max-w-reading" : "max-w-archive";

  return (
    <div className="bg-surface-warm min-h-[70vh]">
      {/* Kwankwasiyya Deep-Red Editorial Masthead */}
      <section className="relative overflow-hidden surface-cinema border-b-2 border-brand-primary/80">
        {heroImageSrc ? (
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none select-none"
          >
            <Image
              src={heroImageSrc}
              alt={heroImageAlt}
              fill
              priority
              sizes="100vw"
              className="object-cover opacity-25"
              style={{ objectPosition: heroImagePosition }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#1d050a]/96 via-[#460916]/84 to-[#1b080d]/82" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1a060b] via-transparent to-[#1a060b]/60" />
          </div>
        ) : null}

        <div
          className={`relative z-10 ${containerClass} mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-5`}
        >
          {breadcrumbs.length > 0 ? (
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-white/70"
            >
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              {breadcrumbs.map((crumb, idx) => (
                <React.Fragment key={`${crumb.label}-${idx}`}>
                  <ChevronRight
                    className="w-3.5 h-3.5 text-brand-accent shrink-0"
                    aria-hidden="true"
                  />
                  {crumb.href ? (
                    <Link
                      href={crumb.href}
                      className="hover:text-white transition-colors"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-white font-semibold">
                      {crumb.label}
                    </span>
                  )}
                </React.Fragment>
              ))}
            </nav>
          ) : null}

          <div className="space-y-3 max-w-4xl">
            <div className="inline-flex items-center gap-2.5 font-sans text-xs uppercase tracking-[0.14em] text-brand-light font-semibold">
              <span
                className="inline-block w-7 h-[2px] bg-brand-primary"
                aria-hidden="true"
              />
              <span>{eyebrow}</span>
            </div>
            <h1 className="font-display text-page-fluid font-bold text-white leading-[1.07] tracking-tight">
              {title}
            </h1>
            {subtitle ? (
              <p className="text-base sm:text-lg text-white/82 leading-relaxed max-w-3xl">
                {subtitle}
              </p>
            ) : null}
          </div>

          {metaSlot || headerActions ? (
            <div className="pt-2 flex flex-wrap items-center gap-2.5">
              {metaSlot}
              {headerActions}
            </div>
          ) : null}

          {subNav && subNav.length > 0 ? (
            <nav
              aria-label="Section sub-navigation"
              className="pt-4 mt-2 border-t border-white/15 flex flex-wrap items-center gap-2"
            >
              {subNav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={item.active ? "page" : undefined}
                  className={`px-3.5 py-1.5 rounded-sm font-sans text-xs font-semibold border transition-colors ${
                    item.active
                      ? "bg-brand-primary text-white border-brand-primary shadow-brand-sm"
                      : "bg-white/10 text-white/85 border-white/15 hover:bg-white/18 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          ) : null}
        </div>
      </section>

      {/* Luminous Warm-White Reading Canvas */}
      <div
        className={`${containerClass} mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10`}
      >
        {children}
      </div>
    </div>
  );
}
