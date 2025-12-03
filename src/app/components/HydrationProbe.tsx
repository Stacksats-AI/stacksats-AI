"use client";
import { useEffect, useState } from "react";

export default function HydrationProbe() {
  const [hydratedAt, setHydratedAt] = useState<number | null>(null);
  useEffect(() => {
    const now = performance.now();
    setHydratedAt(now);
  }, []);

  if (process.env.NODE_ENV !== "development") return null;
  return (
    <div
      style={{
        position: "fixed",
        top: 8,
        right: 8,
        zIndex: 9999,
        background: "#111827",
        color: "#fff",
        fontSize: 11,
        padding: "4px 8px",
        borderRadius: 4,
        fontFamily: "system-ui, sans-serif",
        opacity: 0.9
      }}>

      Hydrated: {hydratedAt ? `${hydratedAt.toFixed(0)}ms` : "…"}
    </div>);

}