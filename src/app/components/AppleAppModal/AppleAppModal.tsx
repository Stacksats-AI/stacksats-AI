"use client";

import React, { useEffect, useState, useCallback, useRef } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";

interface AppleAppModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AppleAppModal: React.FC<AppleAppModalProps> = ({ isOpen, onClose }) => {
  const [isAnimating, setIsAnimating] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [portalContainer, setPortalContainer] = useState<Element | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [backgroundsLoaded, setBackgroundsLoaded] = useState({
    bg1: false,
    bg2: false,
    bg3: false,
  });
  const modalRef = useRef<HTMLDivElement>(null);
  const scrollYRef = useRef<number>(0);

  useEffect(() => {
    setIsMounted(true);

    setPortalContainer(document.body);

    setIsMobile(
      /iPad|iPhone|iPod|Android/.test(navigator.userAgent) ||
        window.innerWidth < 768
    );
    return () => setIsMounted(false);
  }, []);

  useEffect(() => {
    if (!isMounted) return;

    if (isOpen) {
      scrollYRef.current = window.scrollY;

      setIsAnimating(false);

      document.body.style.overflow = "hidden";
      document.body.style.paddingRight = `${window.innerWidth - document.documentElement.clientWidth}px`;

      requestAnimationFrame(() => {
        setIsAnimating(true);

        if (modalRef.current) {
          modalRef.current.focus();
        }
      });

      if (!isMobile) {
        const timer1 = setTimeout(() => {
          setBackgroundsLoaded((prev) => ({ ...prev, bg1: true }));
        }, 200);

        const timer2 = setTimeout(() => {
          setBackgroundsLoaded((prev) => ({ ...prev, bg2: true }));
        }, 400);

        const timer3 = setTimeout(() => {
          setBackgroundsLoaded((prev) => ({ ...prev, bg3: true }));
        }, 600);

        return () => {
          clearTimeout(timer1);
          clearTimeout(timer2);
          clearTimeout(timer3);
        };
      }
    } else if (!isOpen && scrollYRef.current !== undefined) {
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";

      setBackgroundsLoaded({ bg1: false, bg2: false, bg3: false });
      setIsAnimating(false);
    }
  }, [isOpen, isMounted]);
  useEffect(() => {
    return () => {
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";
    };
  }, []);

  useEffect(() => {
    if (!isOpen || !isMounted) return;

    const handleResize = () => {
      if (modalRef.current) {
        modalRef.current.style.transform = "none";
        requestAnimationFrame(() => {
          if (modalRef.current) {
            modalRef.current.style.transform = "";
          }
        });
      }
    };

    const handleVisibilityChange = () => {
      if (!document.hidden && modalRef.current && isAnimating) {
        modalRef.current.focus();
      }
    };

    window.addEventListener("resize", handleResize);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [isOpen, isMounted, isAnimating]);

  const handleClose = useCallback(() => {
    setIsAnimating(false);

    setBackgroundsLoaded({ bg1: false, bg2: false, bg3: false });

    setTimeout(() => {
      onClose();
    }, 200);
  }, [onClose]);

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      handleClose();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      handleClose();
    }
  };

  useEffect(() => {
    if (!isOpen || !isMounted) return;

    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        handleClose();
      }

      if (e.key === "Tab" && modalRef.current) {
        const focusableElements = modalRef.current.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        const firstElement = focusableElements[0] as HTMLElement;
        const lastElement = focusableElements[
          focusableElements.length - 1
        ] as HTMLElement;

        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            e.preventDefault();
            lastElement?.focus();
          }
        } else {
          if (document.activeElement === lastElement) {
            e.preventDefault();
            firstElement?.focus();
          }
        }
      }
    };

    document.addEventListener("keydown", handleGlobalKeyDown, true);

    return () => {
      document.removeEventListener("keydown", handleGlobalKeyDown, true);
    };
  }, [isOpen, isMounted, handleClose]);

  if (!isOpen || !isMounted || !portalContainer) return null;

  const modalContent = (
    <div
      ref={modalRef}
      className={`z-[99999] flex items-center justify-center p-4 backdrop-blur-md transition-all duration-300 ease-out ${
        isAnimating ? "opacity-100" : "opacity-0"
      }`}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        width: "100vw",
        height: "100vh",
        backgroundColor: "rgba(0, 0, 0, 0.6)",
        pointerEvents: isAnimating ? "auto" : "none",
      }}
      onClick={handleBackdropClick}
      onKeyDown={handleKeyDown}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-labelledby="apple-app-modal-title"
    >
      <div
        className={`bg-background-secondary relative h-[80vh] w-full max-w-7xl transform overflow-hidden rounded-2xl p-6 shadow-2xl transition-all duration-300 ease-out lg:h-[75vh] 2xl:h-[80vh] ${
          isAnimating
            ? "translate-y-0 scale-100 opacity-100"
            : "translate-y-4 scale-95 opacity-0"
        }`}
        style={{
          boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
        }}
      >
        <div className="absolute inset-0 h-full w-full max-md:hidden">
          <div
            className={`absolute -top-10 z-10 h-full w-full transform transition-opacity duration-500 ease-out lg:top-0 ${
              backgroundsLoaded.bg1
                ? "scale-y-[-1] rotate-180 opacity-80"
                : "opacity-0"
            }`}
          >
            <Image
              src="/background-1.svg"
              alt="StackSats desktop background vector SVG"
              fill
              className="object-none xl:object-cover"
              loading="lazy"
              style={{ objectPosition: "center" }}
            />
          </div>

          <div
            className={`absolute left-0 z-10 h-full w-full transform transition-opacity duration-500 ease-out ${
              backgroundsLoaded.bg2
                ? "scale-y-[-1] rotate-180 opacity-80"
                : "opacity-0"
            }`}
          >
            <Image
              src="/background-2.png"
              alt="StackSats desktop secondary background vector SVG"
              fill
              className="object-none xl:object-cover"
              loading="lazy"
              sizes="3900px"
              style={{ objectPosition: "center" }}
            />
          </div>

          <div
            className={`absolute top-[30%] z-10 h-full w-full transform transition-opacity duration-500 ease-out ${
              backgroundsLoaded.bg3
                ? "scale-y-[-1] rotate-180 opacity-80"
                : "opacity-0"
            }`}
          >
            <Image
              src="/ft-bg-background-3.svg"
              alt="StackSats desktop tertiary background vector SVG"
              fill
              className="object-none xl:object-cover"
              loading="lazy"
              sizes="1100px"
              style={{ objectPosition: "center" }}
            />
          </div>

          <div
            className={`to-background-secondary/20 absolute inset-0 bg-gradient-to-b from-transparent via-transparent transition-opacity duration-500 ease-out ${
              backgroundsLoaded.bg3 ? "opacity-100" : "opacity-0"
            }`}
          />
        </div>

        <div className="absolute inset-0 h-full w-full min-md:hidden">
          <div
            className={`absolute top-[0%] left-0 z-10 h-full w-full transform transition-opacity duration-500 ease-out sm:top-[0%] sm:left-6 ${
              backgroundsLoaded.bg1 ? "scale-100 opacity-80" : "opacity-0"
            }`}
          >
            <Image
              src="/pop-up-mobile.svg"
              alt="StackSats mobile background vector SVG"
              fill
              className="hidden object-cover lg:block"
              loading="lazy"
              sizes="1200px"
              style={{ objectPosition: "center" }}
            />
          </div>

          <div
            className={`absolute -top-[0%] left-3 h-full w-full transform transition-opacity duration-500 ease-out sm:left-25 ${
              backgroundsLoaded.bg2 ? "scale-110 opacity-80" : "opacity-0"
            }`}
          >
            <Image
              src="/mb-ft-bg-2.svg"
              alt="StackSats mobile secondary background vector SVG"
              fill
              className="object-cover"
              loading="lazy"
              style={{ objectPosition: "center" }}
            />
          </div>
        </div>

        <button
          onClick={handleClose}
          className="absolute top-4 right-4 z-30 cursor-pointer rounded-full bg-black/20 p-2 transition-all duration-200 ease-out hover:scale-110 hover:bg-black/40 focus:ring-2 focus:ring-white/50 focus:outline-none"
          aria-label="Close modal"
        >
          <Image
            src="/close.svg"
            alt="Close modal"
            width={21}
            height={21}
            className="h-5 w-5 transition-transform duration-200 ease-out hover:rotate-90"
          />
        </button>

        <div className="relative z-20 container flex h-full w-full flex-col items-center justify-center gap-8 xl:flex-row xl:gap-12">
          <div className="flex flex-1 items-center justify-center">
            <div className="w-full rounded-lg p-6">
              <h2
                id="apple-app-modal-title"
                className="mb-4 text-xl font-bold text-white xl:text-2xl"
              >
                Get Alerts!
              </h2>

              <p className="mb-4 text-sm text-white/90">
                Follow these steps to start receiving alerts:
              </p>

              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full text-sm font-bold text-white">
                    1
                  </div>
                  <span className="text-sm text-white/90">
                    Open the share menu
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full text-sm font-bold text-white">
                    2
                  </div>
                  <span className="text-sm text-white/90">
                    Select Add to Home Screen
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full text-sm font-bold text-white">
                    3
                  </div>
                  <span className="text-sm text-white/90">Tap Add</span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full text-sm font-bold text-white">
                    4
                  </div>
                  <span className="text-sm text-white/90">
                    Open the app and accept alerts
                  </span>
                </div>
              </div>

              <div className="mt-6">
                <p className="text-xs font-semibold text-cyan-400">
                  You will now have the app on your home screen and will start
                  receiving alerts directly on your device!
                </p>
              </div>
            </div>
          </div>

          <div className="relative flex flex-1 items-center justify-center p-4">
            <div
              className={`absolute inset-0 z-10 flex transform items-center justify-center transition-all delay-200 duration-1000 ease-out lg:top-80 ${
                isAnimating ? "scale-100 opacity-70" : "scale-75 opacity-0"
              }`}
            >
              <Image
                src="/ft-blue-bg.svg"
                alt="StackSats blue circular highlight background SVG"
                width={400}
                height={300}
                className="h-auto w-[300px] object-contain xl:w-[300px] 2xl:w-[550px]"
                loading="lazy"
              />
            </div>

            <div
              className={`relative z-20 transform transition-all duration-700 ease-out max-lg:hidden ${
                isAnimating
                  ? "translate-y-0 opacity-100"
                  : "translate-y-8 opacity-0"
              }`}
            >
              <Image
                src="/pop-up-mobile.png"
                alt="Mobile device showing StackSats app installation"
                width={8000}
                height={10000}
                className="h-[300px] w-[150%] object-contain xl:h-[500px] 2xl:h-[650px]"
                loading="lazy"
              />
            </div>

            <div
              className={`relative z-20 flex transform flex-col items-center justify-center gap-3 transition-all duration-700 ease-out lg:hidden ${
                isAnimating
                  ? "translate-y-0 opacity-100"
                  : "translate-y-8 opacity-0"
              }`}
            >
              <div className="relative w-full">
                <div className="absolute top-2 -right-2 -z-10 h-full w-[97%] rounded-lg border border-gray-500/20 bg-gray-600/60 shadow-lg"></div>
                <div className="absolute top-4 -right-4 -z-20 h-full w-[94%] rounded-lg border border-gray-400/15 bg-gray-500/50 shadow-md"></div>

                <div
                  className="relative z-10 flex w-full items-center gap-2 rounded-lg bg-gray-800/90 p-3 shadow-2xl ring-2 shadow-white/40 ring-white/50 backdrop-blur-sm sm:gap-3 sm:p-4"
                  style={{
                    boxShadow:
                      "0 20px 40px -4px rgba(0, 0, 0, 0.5), 0 8px 16px -4px rgba(0, 0, 0, 0.3), 0 0 0 2px rgba(255, 255, 255, 0.2), 0 0 30px rgba(255, 255, 255, 0.4), 0 0 60px rgba(255, 255, 255, 0.2)",
                  }}
                >
                  <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-orange-500 sm:h-10 sm:w-10">
                    <span className="text-sm font-bold text-white sm:text-lg">
                      ₿
                    </span>
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-semibold text-white sm:text-sm">
                      BTC breaks key resistance
                    </p>
                    <p className="text-xs text-gray-300">
                      Volume confirms momentum shift
                    </p>
                  </div>
                </div>
              </div>

              <div className="relative w-full">
                <div className="absolute top-2 -right-2 -z-10 h-full w-[97%] rounded-lg border border-gray-500/20 bg-gray-600/60 shadow-lg"></div>
                <div className="absolute top-4 -right-4 -z-20 h-full w-[94%] rounded-lg border border-gray-400/15 bg-gray-500/50 shadow-md"></div>

                <div
                  className="relative z-10 flex w-full items-center gap-2 rounded-lg bg-gray-800/90 p-3 shadow-2xl ring-2 shadow-white/40 ring-white/50 backdrop-blur-sm sm:gap-3 sm:p-4"
                  style={{
                    boxShadow:
                      "0 20px 40px -4px rgba(0, 0, 0, 0.5), 0 8px 16px -4px rgba(0, 0, 0, 0.3), 0 0 0 2px rgba(255, 255, 255, 0.2), 0 0 30px rgba(255, 255, 255, 0.4), 0 0 60px rgba(255, 255, 255, 0.2)",
                  }}
                >
                  <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-blue-500 sm:h-10 sm:w-10">
                    <span className="text-sm font-bold text-white sm:text-lg">
                      ♦
                    </span>
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-semibold text-white sm:text-sm">
                      ETH golden cross detected
                    </p>
                    <p className="text-xs text-gray-300">
                      Bullish continuation likely
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, portalContainer);
};

export default AppleAppModal;
