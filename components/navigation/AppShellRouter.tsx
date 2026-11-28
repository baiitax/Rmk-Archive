"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { ArchiveHeader } from "@/components/navigation/ArchiveHeader";
import { ArchiveFooter } from "@/components/navigation/ArchiveFooter";
import { NetworkStatusBanner } from "@/components/archive/NetworkStatusBanner";
import { PageTransition } from "@/components/cinematic/PageTransition";
import { BackToTop } from "@/components/cinematic/BackToTop";
import { ScrollProgress } from "@/components/cinematic/ScrollProgress";
import { GlobalPreloader } from "@/components/loading/GlobalPreloader";
import { RouteTransitionController } from "@/components/loading/RouteTransitionController";

/**
 * Unified App Shell Router (Master Prompt 05)
 *
 * Mounts the Global Branded Preloader, Global Route-Transition Controller,
 * single top-edge Kwankwasiyya Red Reading Scroll Progress bar, redesigned
 * Public Navbar/Footer, and cleanly isolates Administrative CMS routes.
 */
export function AppShellRouter({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdminRoute = pathname === "/admin" || pathname.startsWith("/admin/");

  if (isAdminRoute) {
    return (
      <>
        <RouteTransitionController />
        <NetworkStatusBanner />
        {children}
      </>
    );
  }

  return (
    <>
      <GlobalPreloader />
      <RouteTransitionController />
      <NetworkStatusBanner />
      <ScrollProgress />
      <ArchiveHeader />
      <main id="main-content" className="flex-1">
        <PageTransition>{children}</PageTransition>
      </main>
      <ArchiveFooter />
      <BackToTop />
    </>
  );
}
