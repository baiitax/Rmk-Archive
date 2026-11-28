"use client";

import React, { useEffect, useState } from "react";
import { RefreshCw, WifiOff } from "lucide-react";

/**
 * Offline & Network Degradation Banner (Page 52)
 *
 * Non-intrusively alerts visitors when browser connectivity drops and allows
 * safe retry without discarding form input or breaking reading state.
 */
export function NetworkStatusBanner() {
  const [isOffline, setIsOffline] = useState(false);

  useEffect(() => {
    const sync = () => setIsOffline(!navigator.onLine);
    sync();
    window.addEventListener("online", sync);
    window.addEventListener("offline", sync);
    return () => {
      window.removeEventListener("online", sync);
      window.removeEventListener("offline", sync);
    };
  }, []);

  if (!isOffline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="bg-crimson-obsidian text-gallery-white border-b border-crimson/60"
    >
      <div className="max-w-archive mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2">
          <WifiOff className="w-4 h-4 text-[#F5C2C2] shrink-0" aria-hidden="true" />
          <span>
            You appear to be offline. Currently loaded archival pages remain
            readable; form submissions and remote links require reconnection.
          </span>
        </div>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-gallery-white/15 hover:bg-gallery-white/25 text-gallery-white font-mono text-[11px]"
        >
          <RefreshCw className="w-3 h-3" aria-hidden="true" />
          <span>Retry Connection</span>
        </button>
      </div>
    </div>
  );
}
