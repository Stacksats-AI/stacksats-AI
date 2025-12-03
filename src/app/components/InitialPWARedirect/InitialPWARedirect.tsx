"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

// Isolated lightweight client component to handle initial PWA redirect
// Deferred via idle callback to avoid impacting first paint.
export default function InitialPWARedirect() {
  const redirectedRef = useRef(false);
  const router = useRouter();

  useEffect(() => {
    if (redirectedRef.current) return;

    const schedule = (fn: () => void) => {
      if (typeof window.requestIdleCallback === "function") {
        window.requestIdleCallback(fn, { timeout: 1200 });
      } else {
        setTimeout(fn, 450); // slight delay after paint
      }
    };

    schedule(() => {
      if (redirectedRef.current) return;
      const isStandalone = window.matchMedia(
        "(display-mode: standalone)"
      ).matches;
      const isInWebAppiOS =
        (window.navigator as unknown as { standalone?: boolean }).standalone ===
        true;
      const inPWAMode = isStandalone || isInWebAppiOS;
      const hasSeenAlerts = sessionStorage.getItem("pwa-initial-redirect");

      if (inPWAMode && !hasSeenAlerts) {
        sessionStorage.setItem("pwa-initial-redirect", "true");
        redirectedRef.current = true;
        router.replace("/alerts");
      }
    });
  }, [router]);

  return null;
}
