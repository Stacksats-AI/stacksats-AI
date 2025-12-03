"use client";
import React from "react";
import { checkPublicEnv, hasEnvIssues } from "@/lib/env";

export default function EnvDebug() {

  if (process.env.NODE_ENV === "production" && !hasEnvIssues()) return null;
  const { missing, warnings } = checkPublicEnv();
  if (missing.length === 0 && warnings.length === 0) return null;

  return (
    <div
      style={{
        position: "fixed",
        bottom: 8,
        left: 8,
        zIndex: 9999,
        fontSize: "12px",
        lineHeight: 1.4,
        maxWidth: "280px",
        background: "#1f2937",
        color: "#fff",
        padding: "8px 10px",
        borderRadius: 6,
        boxShadow: "0 4px 16px rgba(0,0,0,0.4)",
        fontFamily: "system-ui, sans-serif"
      }}>

      <strong style={{ display: "block", marginBottom: 4 }}>Env Issues</strong>
      {missing.length > 0 &&
      <div style={{ marginBottom: warnings.length ? 6 : 0 }}>
          <span style={{ color: "#f87171" }}>Missing:</span>
          <ul style={{ margin: "4px 0 0", paddingLeft: 16 }}>
            {missing.map((m) =>
          <li key={m}>{m}</li>
          )}
          </ul>
        </div>
      }
      {warnings.length > 0 &&
      <div>
          <span style={{ color: "#fbbf24" }}>Warnings:</span>
          <ul style={{ margin: "4px 0 0", paddingLeft: 16 }}>
            {warnings.map((w, i) =>
          <li key={i}>{w}</li>
          )}
          </ul>
        </div>
      }
    </div>);

}