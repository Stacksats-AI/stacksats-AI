"use client";

import { useEffect, useRef, useState, useCallback } from "react";

interface Logo {
  name: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  optical?: number;
  opticalMobile?: number;
  type: "svg" | "png";
}

const logos: Logo[] = [
  {
    name: "Binance",
    src: "/binance.svg",
    alt: "Binance Exchange",
    width: 195,
    height: 39,
    optical: 1.0,
    opticalMobile: 0.85,
    type: "svg",
  },
  {
    name: "Bybit",
    src: "/bybit.svg",
    alt: "Bybit Exchange",
    width: 120,
    height: 40,
    optical: 0.85,
    opticalMobile: 0.75,
    type: "svg",
  },
  {
    name: "OKX",
    src: "/okx.png",
    alt: "OKX Exchange",
    width: 120,
    height: 35,
    optical: 1.0,
    opticalMobile: 0.9,
    type: "svg",
  },
  {
    name: "MEXC",
    src: "/mexc.svg",
    alt: "MEXC Exchange",
    width: 190,
    height: 50,
    optical: 1.45,
    opticalMobile: 1.1,
    type: "svg",
  },
  {
    name: "Bitvavo",
    src: "/bitvavo.svg",
    alt: "Bitvavo Exchange",
    width: 140,
    height: 35,
    optical: 1.05,
    opticalMobile: 0.9,
    type: "svg",
  },
  {
    name: "CoinGecko",
    src: "/coingecko.svg",
    alt: "CoinGecko",
    width: 194,
    height: 30,
    optical: 1.9,
    opticalMobile: 1.4,
    type: "svg",
  },
  {
    name: "CoinMarketCap",
    src: "/coinmarket-cap.svg",
    alt: "CoinMarketCap",
    width: 350,
    height: 60,
    optical: 1.2,
    opticalMobile: 1.3,
    type: "svg",
  },
  {
    name: "Bloomberg",
    src: "/bloomberg.svg",
    alt: "Bloomberg",
    width: 218,
    height: 41,
    optical: 0.95,
    opticalMobile: 0.8,
    type: "svg",
  },
  {
    name: "Blockchain",
    src: "/blockchain.svg",
    alt: "Blockchain.com",
    width: 150,
    height: 40,
    optical: 1.4,
    opticalMobile: 1.2,
    type: "svg",
  },
  {
    name: "Messari",
    src: "/messari.svg",
    alt: "Messari",
    width: 150,
    height: 40,
    optical: 1.25,
    opticalMobile: 1.1,
    type: "svg",
  },
];

const LOGO_SETS_COUNT = 12;

const LogoSlider = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const rafRef = useRef<number | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth <= 1024);
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const updateEffects = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;

    const styles = getComputedStyle(container);
    const baseGapStr = styles.getPropertyValue("--base-gap").trim();
    const rootFont = parseFloat(
      getComputedStyle(document.documentElement).fontSize || "16"
    );
    const parseLength = (v: string) =>
      v.endsWith("rem")
        ? parseFloat(v) * rootFont
        : v.endsWith("px")
          ? parseFloat(v)
          : 40;
    const BASE_GAP = parseLength(baseGapStr) || (isMobile ? 32 : 40);

    const COMP_STRENGTH = isMobile ? 6 : 8;

    const slotWidth =
      parseLength(styles.getPropertyValue("--slot-w").trim()) ||
      (isMobile ? 192 : 216);
    const totalGap = BASE_GAP;

    const centerZoneWidth = isMobile
      ? (slotWidth + totalGap) * 0.6
      : (slotWidth + totalGap) * 1.4;

    itemRefs.current.forEach((el) => {
      if (!el) return;

      const itemBox = el.getBoundingClientRect();
      const itemCenter = itemBox.left + itemBox.width / 2;
      const dist = Math.abs(centerX - itemCenter);

      let mediaScale: number;
      let opacity: number;

      if (dist <= centerZoneWidth) {
        const normalizedDist = dist / centerZoneWidth;

        const scaleFactor = Math.cos((normalizedDist * Math.PI) / 2);

        const minScale = 0.8;
        const maxScale = 1.0;

        mediaScale = minScale + (maxScale - minScale) * scaleFactor;

        const minOpacity = 0.4;
        const maxOpacity = 1.0;
        opacity = minOpacity + (maxOpacity - minOpacity) * scaleFactor;
      } else {
        mediaScale = 0.8;
        opacity = 0.4;
      }

      const halfGapPx = BASE_GAP / 2 + COMP_STRENGTH * (mediaScale - 1);
      const safeHalfGap = Math.max(8, Math.min(64, halfGapPx));

      el.style.setProperty("--media-scale", String(mediaScale));
      el.style.setProperty("--item-half-gap", `${Math.round(safeHalfGap)}px`);
      el.style.setProperty("--item-opacity", String(opacity));
    });
  }, [isMobile]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const items = Array.from(
      track.querySelectorAll<HTMLDivElement>(".logo-item")
    );
    itemRefs.current = items;

    const duration = isMobile ? 160 : 120;
    track.style.setProperty("--slide-duration", `${duration}s`);

    // Throttle layout-intensive measurements to reduce forced reflows.
    let lastRun = 0;
    const THROTTLE_MS = 240; // ~4fps enough for subtle effect changes

    const loop = (ts: number) => {
      if (ts - lastRun >= THROTTLE_MS) {
        updateEffects();
        lastRun = ts;
      }
      rafRef.current = requestAnimationFrame(loop);
    };
    updateEffects();
    rafRef.current = requestAnimationFrame(loop);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [updateEffects, isMobile]);

  return (
    <>
      <style jsx global>{`
        @keyframes slideInfinite {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-8.333%);
          }
        }

        .logo-slider {
          --slot-w: 10rem;
          --slot-h: 3.5rem;
          --base-gap: 0.8rem;

          mask: linear-gradient(
            90deg,
            transparent 0%,
            black 5%,
            black 95%,
            transparent 100%
          );
          -webkit-mask: linear-gradient(
            90deg,
            transparent 0%,
            black 5%,
            black 95%,
            transparent 100%
          );
        }
        @media (min-width: 640px) {
          .logo-slider {
            --slot-w: 12.5rem;
            --slot-h: 4.25rem;
            --base-gap: 2.75rem;
          }
        }
        @media (min-width: 768px) {
          .logo-slider {
            --slot-w: 13rem;
            --slot-h: 4.5rem;
            --base-gap: 3rem;
          }
        }
        @media (min-width: 1024px) {
          .logo-slider {
            --slot-w: 13.5rem;
            --slot-h: 5rem;
            --base-gap: 3.25rem;
          }
        }

        .logo-track {
          display: flex;
          align-items: center;

          gap: 0;
          animation: slideInfinite var(--slide-duration, 30s) linear infinite;
          will-change: transform;
        }

        .logo-item {
          width: var(--slot-w);
          height: var(--slot-h);
          flex: 0 0 var(--slot-w);

          margin-left: var(--item-half-gap, calc(var(--base-gap) / 2));
          margin-right: var(--item-half-gap, calc(var(--base-gap) / 2));
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: var(--item-opacity, 1);
          transition: opacity 0.15s cubic-bezier(0.4, 0, 0.2, 1);
          overflow: visible;
        }

        .logo-media {
          max-width: 84%;
          max-height: 80%;
          transform-origin: center center;
          transition: transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
          display: block;
        }

        .logo-media.svg-logo {
          filter: brightness(0) invert(1);
        }

        .logo-slider:not(.in-view) .logo-track {
          animation-play-state: paused;
        }
      `}</style>

      <div
        ref={containerRef}
        className="logo-slider in-view relative w-full overflow-hidden"
        style={{
          touchAction: "pan-y",
          userSelect: "none",
          WebkitUserSelect: "none",
          WebkitTouchCallout: "none",
          overscrollBehavior: "none",
        }}
      >
        <div
          ref={trackRef}
          className="logo-track"
          style={{
            width: "fit-content",
            pointerEvents: "none",
            touchAction: "none",
            userSelect: "none",
            WebkitUserSelect: "none",
          }}
        >
          {Array.from({ length: LOGO_SETS_COUNT }, (_, setIndex) =>
            logos.map((logo, idx) => {
              const key = `set-${setIndex}-logo-${idx}`;
              const optical = isMobile
                ? (logo.opticalMobile ?? logo.optical ?? 1)
                : (logo.optical ?? 1);
              const eager = setIndex === 0 && idx < 4; // only a few first logos eager for quicker visual completeness

              return (
                <div key={key} className="logo-item" data-optical={optical}>
                  <img
                    src={logo.src}
                    alt={logo.alt}
                    width={logo.width}
                    height={logo.height}
                    decoding="async"
                    loading={eager ? "eager" : "lazy"}
                    className={`logo-media h-auto w-auto object-contain ${logo.src.endsWith(".svg") ? "svg-logo" : ""}`}
                    draggable={false}
                    style={{
                      transform: `scale(calc(var(--media-scale, 1) * ${optical}))`,
                    }}
                  />
                </div>
              );
            })
          )}
        </div>
      </div>
    </>
  );
};

export default LogoSlider;
