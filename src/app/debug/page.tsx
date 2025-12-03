"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function DebugPage() {
  const [status, setStatus] = useState<string[]>([]);
  const [swStatus, setSwStatus] = useState<string>("Checking...");

  useEffect(() => {
    const logs: string[] = [];


    const clerkKey = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY;
    logs.push(
      `Clerk Key: ${clerkKey ? `${clerkKey.substring(0, 20)}...` : "❌ MISSING"}`
    );


    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.getRegistrations().then((registrations) => {
        if (registrations.length === 0) {
          setSwStatus("✅ No service workers registered");
        } else {
          setSwStatus(
            `⚠️ ${registrations.length} service worker(s) found - click Unregister below`
          );
        }
      });
    } else {
      setSwStatus("Service workers not supported");
    }

    logs.push(`Environment: ${process.env.NODE_ENV}`);
    setStatus(logs);
  }, []);

  const unregisterSW = async () => {
    if ("serviceWorker" in navigator) {
      const registrations = await navigator.serviceWorker.getRegistrations();
      for (const registration of registrations) {
        await registration.unregister();
      }

      if ("caches" in window) {
        const cacheNames = await caches.keys();
        await Promise.all(cacheNames.map((name) => caches.delete(name)));
      }
      setSwStatus("✅ All service workers and caches cleared!");
      alert("Service workers unregistered and caches cleared. Please reload.");
    }
  };

  return (
    <div style={{ padding: "2rem", fontFamily: "monospace" }}>
      <h1>🔧 Debug Page</h1>

      <div style={{ marginTop: "2rem" }}>
        <h2>Service Worker Status</h2>
        <p>{swStatus}</p>
        <button
          onClick={unregisterSW}
          style={{
            padding: "0.5rem 1rem",
            background: "#ff9400",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer"
          }}>

          Unregister Service Workers & Clear Caches
        </button>
      </div>

      <div style={{ marginTop: "2rem" }}>
        <h2>Environment Check</h2>
        {status.map((log, i) =>
        <p key={i}>{log}</p>
        )}
      </div>

      <div style={{ marginTop: "2rem" }}>
        <h2>Next Steps</h2>
        <ol>
          <li>Click the button above to unregister SW</li>
          <li>
            Add <code>NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY</code> to{" "}
            <code>.env.local</code> if missing
          </li>
          <li>
            Restart dev: <code>npm run dev</code>
          </li>
          <li>
            Test homepage: <Link href="/">Go to Home</Link>
          </li>
        </ol>
      </div>
    </div>);

}