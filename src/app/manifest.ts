import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "StackSats - AI‑Driven Crypto Alerts & Market Insights",
    short_name: "StackSats",
    description:
    "Get smarter crypto investments with StackSats' AI-powered alerts and real-time market insights.",
    start_url: "/",
    display: "standalone",
    background_color: "#002b4e",
    theme_color: "#002b4e",
    icons: [
    {
      src: "/favicon.png",
      sizes: "512x512",
      type: "image/png"
    },
    {
      src: "/favicon.svg",
      sizes: "any",
      type: "image/svg+xml"
    },
    {
      src: "/icon-192x192.png",
      sizes: "192x192",
      type: "image/png"
    },
    {
      src: "/icon-512x512.png",
      sizes: "512x512",
      type: "image/png"
    }]

  };
}