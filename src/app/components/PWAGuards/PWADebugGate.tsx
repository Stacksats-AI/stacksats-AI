"use client";

import React, { useEffect, useState } from "react";
import NetworkStatus from "../NetworkStatus/NetworkStatus";
import EnvDebug from "../EnvDebug";
import HydrationProbe from "../HydrationProbe";


export default function PWADebugGate() {
  const [isPWA, setIsPWA] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (typeof window !== "undefined") {
      const isStandalone = window.matchMedia(
        "(display-mode: standalone)"
      ).matches;
      const isInWebAppiOS =
      (window.navigator as unknown as {standalone?: boolean;}).standalone ===
      true;
      setIsPWA(isStandalone || isInWebAppiOS);
    }
  }, []);

  if (!mounted) return null;
  if (isPWA) return null;

  return (
    <>
      <NetworkStatus />
      <HydrationProbe />
      <EnvDebug />
    </>);

}