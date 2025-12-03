// public/sw.js - Ultra-minimal for iPhone Safari compatibility
const VERSION = "2025-11-28-12";
const CACHE_NAME = "stacksats-v" + VERSION;

// Minimal offline fallback only
const PRECACHE_ASSETS = ["/offline"];

self.addEventListener("install", (e) => {
  e.waitUntil(
    (async () => {
      try {
        const cache = await caches.open(CACHE_NAME);
        await cache.addAll(PRECACHE_ASSETS);
      } catch (err) {
        console.warn("SW: Precache failed:", err);
      }
      self.skipWaiting();
    })()
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys.map((k) => (k !== CACHE_NAME ? caches.delete(k) : null))
      );
      await self.clients.claim();
    })()
  );
});

// MINIMAL fetch handling - only offline fallback
self.addEventListener("fetch", (event) => {
  const { request } = event;

  // Only handle navigation requests for offline fallback
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request).catch(async () => {
        const cache = await caches.open(CACHE_NAME);
        return (
          (await cache.match("/offline")) ||
          new Response("Offline", { status: 503 })
        );
      })
    );
    return;
  }

  // Let everything else pass through naturally - no caching interference
});
