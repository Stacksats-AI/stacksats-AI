"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import AppleAppModal from "../AppleAppModal/AppleAppModal";

const Alerts = () => {
  const [isAppleModalOpen, setIsAppleModalOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [isPWA, setIsPWA] = useState(false);
  const [expandedCards, setExpandedCards] = useState({
    bitcoin: false,
    eth: false,
    tether: false,
    eth2: false,
    eth3: false,
  });

  const toggleCard = (cardId: keyof typeof expandedCards) => {
    setExpandedCards((prev) => ({
      ...prev,
      [cardId]: !prev[cardId],
    }));
  };

  const handleAppleClick = () => {
    setIsAppleModalOpen(true);
  };

  const handleAndroidClick = () => {};

  useEffect(() => {
    setIsMounted(true);

    if (typeof window !== "undefined") {
      const isStandalone = window.matchMedia(
        "(display-mode: standalone)"
      ).matches;
      const isInWebAppiOS =
        (window.navigator as unknown as { standalone?: boolean }).standalone ===
        true;
      setIsPWA(isStandalone || isInWebAppiOS);
    }

    try {
      if (typeof window !== "undefined") {
        const hasSessionStorage = (() => {
          try {
            const testKey = "__ss_test__";
            window.sessionStorage.setItem(testKey, "1");
            window.sessionStorage.removeItem(testKey);
            return true;
          } catch {
            return false;
          }
        })();
        if (hasSessionStorage) {
          window.sessionStorage.removeItem("navigating-to-alerts");
        }
      }
    } catch {}

    return () => {
      setIsMounted(false);
    };
  }, []);

  if (!isMounted) {
    return (
      <section className="relative h-full min-h-[100svh] bg-white">
        <div className="flex min-h-[50vh] items-center justify-center">
          <div className="animate-pulse text-xl text-gray-400">
            Loading alerts...
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative h-full min-h-[100svh]">
      <div className="backdrop absolute -top-40 right-0 left-0 z-10 h-2 bg-gradient-to-t from-white via-[#002b4e] to-[#002b4e] transition-opacity duration-500 ease-out max-lg:hidden" />
      {!isPWA && (
        <div className="absolute inset-0 z-0 h-full w-full" aria-hidden>
          <div
            className="3xl:-top-[0%] 3xl:scale-150 3xl:left-[25%] absolute top-[20%] left-[25%] z-30 h-full w-full scale-110 rotate-22 transform bg-center bg-no-repeat transition-opacity duration-500 ease-out lg:scale-140"
            style={{
              backgroundImage: "url('/ft-background-1.svg')",
              backgroundSize: "contain",
            }}
          />

          <div
            className="3xl:top-0 3xl:-left-[10%] 3xl:scale-200 3xl:-rotate-15 absolute top-[0%] left-0 h-full w-full scale-120 -rotate-12 transform bg-center bg-no-repeat transition-opacity duration-500 ease-out lg:scale-150"
            style={{
              backgroundImage: "url('/ft-background-2.svg')",
              backgroundSize: "cover",
            }}
          />

          <div
            className="3xl:scale-180 absolute -top-[0%] -left-[25%] h-full w-full scale-120 rotate-20 transform bg-center bg-no-repeat transition-opacity duration-500 ease-out lg:scale-150"
            style={{
              backgroundImage: "url('/ft-background-3.svg')",
              backgroundSize: "cover",
            }}
          />
        </div>
      )}
      {isPWA && (
        <div
          className="absolute inset-0 z-0 h-full w-full"
          style={{
            background: "linear-gradient(135deg, #f5f5f5 0%, #ffffff 100%)",
          }}
          aria-hidden
        />
      )}
      <div className="relative container mx-auto flex h-full w-full flex-col items-center justify-center overflow-x-hidden !px-6 max-lg:pt-24 max-lg:pb-24 lg:!px-60">
        <div className="mx-auto flex h-full w-full flex-col items-baseline justify-center pb-12 max-lg:pt-10">
          <div className="left-0 flex items-center justify-center gap-4 text-left max-lg:hidden">
            <Image
              src="/lock-black.png"
              alt="StackSats alerts illustration"
              width={30}
              height={30}
            />

            <span className="text-4xl font-semibold text-black">History</span>
          </div>

          <div className="relative z-50 mt-6 flex w-full items-center gap-3 rounded-2xl bg-[#E0E0E0] px-4 py-3 lg:hidden">
            <Image
              src="/search.png"
              alt="Search icon"
              width={20}
              height={20}
              className="pointer-events-none h-5 w-5 flex-shrink-0 object-contain"
            />

            <input
              type="text"
              placeholder="Type here..."
              className="h-full w-full border-none bg-transparent text-sm font-bold text-black placeholder-[#002B4E] outline-none focus:ring-0 lg:text-base"
              autoComplete="off"
            />
          </div>

          <div className="flex w-full flex-col items-center justify-center">
            <div
              className={`mt-8 flex w-full gap-4 rounded-3xl border-1 !border-black/30 bg-white px-4 py-4 transition-all duration-300 ease-[cubic-bezier(0.25,0.8,0.25,1)] sm:gap-4 sm:px-6 ${
                expandedCards.bitcoin
                  ? "min-h-[140px] shadow-lg"
                  : "h-[100px] shadow-md"
              } lg:h-full`}
            >
              <div className="flex items-center justify-center self-start pt-1">
                <Image
                  src="/btc-logo.svg"
                  alt="Bitcoin logo"
                  width={50}
                  height={50}
                  className="h-14 w-16 sm:h-16 sm:w-16"
                />
              </div>
              <div className="relative flex w-full flex-col gap-2 sm:gap-3">
                <div className="flex w-full justify-end">
                  <span className="text-xs font-semibold text-black/20 sm:text-sm">
                    2 minutes ago
                  </span>
                </div>
                <div className="flex w-full items-start justify-between">
                  <span className="text-background-secondary font-semibold blur-sm sm:text-xl">
                    Bitcoin
                  </span>
                  <button
                    onClick={() => toggleCard("bitcoin")}
                    className="relative z-50 rounded-full p-2 pt-2 transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] hover:scale-110 hover:bg-gray-50 hover:opacity-80 focus:outline-none active:scale-95"
                  >
                    <div
                      className={`transition-transform duration-300 ease-[cubic-bezier(0.25,0.8,0.25,1)] ${
                        expandedCards.bitcoin ? "rotate-180" : "rotate-0"
                      }`}
                    >
                      {expandedCards.bitcoin ? (
                        <Image
                          src="/min.svg"
                          alt="Collapse description"
                          width={16}
                          height={16}
                          className="cursor-pointer"
                        />
                      ) : (
                        <Image
                          src="/plus.svg"
                          alt="Expand description"
                          width={16}
                          height={16}
                          className="cursor-pointer"
                        />
                      )}
                    </div>
                  </button>
                </div>
                <div
                  className={`overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.25,0.8,0.25,1)] ${
                    expandedCards.bitcoin
                      ? "mt-2 max-h-32 opacity-100"
                      : "mt-0 max-h-0 opacity-0"
                  }`}
                >
                  <div
                    className={`transition-all duration-300 ease-[cubic-bezier(0.25,0.8,0.25,1)] ${
                      expandedCards.bitcoin
                        ? "translate-y-0 transform"
                        : "-translate-y-2 transform"
                    }`}
                  >
                    <span className="text-background-secondary block w-full text-xs leading-relaxed font-semibold blur-xs sm:text-sm md:pr-10 md:text-sm">
                      BTC breaks key resistance - Volume confirms momentum shift
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div
              className={`relative mt-8 flex w-full gap-4 rounded-3xl border-1 !border-black/30 bg-white px-4 py-4 transition-all duration-300 ease-[cubic-bezier(0.25,0.8,0.25,1)] sm:gap-4 sm:px-6 ${
                expandedCards.eth
                  ? "min-h-[140px] shadow-lg"
                  : "h-[100px] shadow-md"
              } lg:h-full`}
            >
              <div className="flex items-center justify-center self-start pt-1">
                <div className="relative">
                  <div className="absolute inset-0 scale-115 rounded-full bg-[#fad34e] blur-xs"></div>
                  <div className="absolute inset-0 scale-110 rounded-full bg-[#fad34e] blur-sm"></div>
                  <Image
                    src="/eth.png"
                    alt="Ethereum logo"
                    width={50}
                    height={50}
                    className="relative z-10 h-14 w-16 rounded-full sm:h-16 sm:w-17"
                  />
                </div>
              </div>
              <div className="relative flex w-full flex-col gap-2 sm:gap-3">
                <div className="flex w-full justify-end">
                  <span className="text-xs font-semibold text-black/20 sm:text-sm">
                    2 minutes ago
                  </span>
                </div>
                <div className="flex w-full items-start justify-between">
                  <span className="text-background-secondary font-semibold sm:text-xl">
                    ETH - Caution!
                  </span>
                  <button
                    onClick={() => toggleCard("eth")}
                    className="relative z-50 rounded-full p-2 pt-2 transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] hover:scale-110 hover:bg-gray-50 hover:opacity-80 focus:outline-none active:scale-95"
                  >
                    <div
                      className={`transition-transform duration-300 ease-[cubic-bezier(0.25,0.8,0.25,1)] ${
                        expandedCards.eth ? "rotate-180" : "rotate-0"
                      }`}
                    >
                      {expandedCards.eth ? (
                        <Image
                          src="/min.svg"
                          alt="Collapse description"
                          width={16}
                          height={16}
                          className="cursor-pointer"
                        />
                      ) : (
                        <Image
                          src="/plus.svg"
                          alt="Expand description"
                          width={16}
                          height={16}
                          className="cursor-pointer"
                        />
                      )}
                    </div>
                  </button>
                </div>
                <div
                  className={`overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.25,0.8,0.25,1)] ${
                    expandedCards.eth
                      ? "mt-2 max-h-32 opacity-100"
                      : "mt-0 max-h-0 opacity-0"
                  }`}
                >
                  <div
                    className={`transition-all duration-300 ease-[cubic-bezier(0.25,0.8,0.25,1)] ${
                      expandedCards.eth
                        ? "translate-y-0 transform"
                        : "-translate-y-2 transform"
                    }`}
                  >
                    <span className="text-background-secondary block w-full text-xs leading-relaxed font-semibold sm:text-sm md:pr-10 md:text-sm">
                      BTC is rising – Suggesting a potential liquidity-driven
                      move, with key liquidity positioned around $130,000.
                    </span>
                  </div>
                </div>
              </div>
              <Image
                src="/warning.png"
                alt="Warning icon"
                width={30}
                height={30}
                className="absolute -top-2 -right-2 max-sm:h-6 max-sm:w-6"
              />
            </div>
          </div>
          <div className="flex w-full flex-col items-center justify-center">
            <div
              className={`mt-8 flex w-full gap-4 rounded-3xl border-1 !border-black/30 bg-white px-4 py-4 transition-all duration-300 ease-[cubic-bezier(0.25,0.8,0.25,1)] sm:gap-4 sm:px-6 ${
                expandedCards.tether
                  ? "min-h-[140px] shadow-lg"
                  : "h-[100px] shadow-md"
              } lg:h-full`}
            >
              <div className="flex items-center justify-center self-start pt-1">
                <div className="relative">
                  <div className="absolute inset-0 scale-115 rounded-full bg-[#fc4343] blur-xs"></div>
                  <div className="absolute inset-0 scale-110 rounded-full bg-[#fc4343] blur-sm"></div>
                  <Image
                    src="/tether.png"
                    alt="Tether logo"
                    width={50}
                    height={50}
                    className="relative z-10 h-14 w-16 rounded-full sm:h-16 sm:w-17"
                  />
                </div>
              </div>
              <div className="relative flex w-full flex-col gap-2 sm:gap-3">
                <div className="flex w-full justify-end">
                  <span className="text-xs font-semibold text-[#FF0000] sm:text-sm">
                    Expired
                  </span>
                </div>
                <div className="flex w-full items-start justify-between">
                  <span className="text-background-secondary font-semibold sm:text-xl">
                    Tether - More downside
                  </span>
                  <button
                    onClick={() => toggleCard("tether")}
                    className="relative z-50 rounded-full p-2 pt-2 transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] hover:scale-110 hover:bg-gray-50 hover:opacity-80 focus:outline-none active:scale-95"
                  >
                    <div
                      className={`transition-transform duration-300 ease-[cubic-bezier(0.25,0.8,0.25,1)] ${
                        expandedCards.tether ? "rotate-180" : "rotate-0"
                      }`}
                    >
                      {expandedCards.tether ? (
                        <Image
                          src="/min.svg"
                          alt="Collapse description"
                          width={16}
                          height={16}
                          className="cursor-pointer"
                        />
                      ) : (
                        <Image
                          src="/plus.svg"
                          alt="Expand description"
                          width={16}
                          height={16}
                          className="cursor-pointer"
                        />
                      )}
                    </div>
                  </button>
                </div>
                <div
                  className={`overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.25,0.8,0.25,1)] ${
                    expandedCards.tether
                      ? "mt-2 max-h-32 opacity-100"
                      : "mt-0 max-h-0 opacity-0"
                  }`}
                >
                  <div
                    className={`transition-all duration-300 ease-[cubic-bezier(0.25,0.8,0.25,1)] ${
                      expandedCards.tether
                        ? "translate-y-0 transform"
                        : "-translate-y-2 transform"
                    }`}
                  >
                    <span className="text-background-secondary block w-full text-xs leading-relaxed font-semibold sm:text-sm md:pr-10 md:text-sm">
                      USDT outflows detected – $1,4B stablecoin outflow in 24h,
                      suggesting capital rotation into Bitcoin.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="flex w-full flex-col items-center justify-center">
            <div
              className={`mt-8 flex w-full gap-4 rounded-3xl border-1 !border-black/30 bg-white px-4 py-4 transition-all duration-300 ease-[cubic-bezier(0.25,0.8,0.25,1)] sm:gap-4 sm:px-6 ${
                expandedCards.eth2
                  ? "min-h-[140px] shadow-lg"
                  : "h-[100px] shadow-md"
              } lg:h-full`}
            >
              <div className="flex items-center justify-center self-start pt-1">
                <div className="relative">
                  <div className="absolute inset-0 scale-115 rounded-full bg-[#fad34e] opacity-80 blur-xs"></div>
                  <div className="absolute inset-0 scale-110 rounded-full bg-[#fad34e] opacity-60 blur-sm"></div>
                  <Image
                    src="/eth.png"
                    alt="Ethereum logo"
                    width={50}
                    height={50}
                    className="relative z-10 h-14 w-16 rounded-full sm:h-16 sm:w-17"
                  />
                </div>
              </div>
              <div className="relative flex w-full flex-col gap-2 sm:gap-3">
                <div className="flex w-full justify-end">
                  <span className="text-xs font-semibold text-[#FF0000] sm:text-sm">
                    Expired
                  </span>
                </div>
                <div className="flex w-full items-start justify-between">
                  <span className="text-background-secondary font-semibold sm:text-xl">
                    ETH - More upside
                  </span>
                  <button
                    onClick={() => toggleCard("eth2")}
                    className="relative z-50 rounded-full p-2 pt-2 transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] hover:scale-110 hover:bg-gray-50 hover:opacity-80 focus:outline-none active:scale-95"
                  >
                    <div
                      className={`transition-transform duration-300 ease-[cubic-bezier(0.25,0.8,0.25,1)] ${
                        expandedCards.eth2 ? "rotate-180" : "rotate-0"
                      }`}
                    >
                      {expandedCards.eth2 ? (
                        <Image
                          src="/min.svg"
                          alt="Collapse description"
                          width={16}
                          height={16}
                          className="cursor-pointer"
                        />
                      ) : (
                        <Image
                          src="/plus.svg"
                          alt="Expand description"
                          width={16}
                          height={16}
                          className="cursor-pointer"
                        />
                      )}
                    </div>
                  </button>
                </div>
                <div
                  className={`overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.25,0.8,0.25,1)] ${
                    expandedCards.eth2
                      ? "mt-2 max-h-32 opacity-100"
                      : "mt-0 max-h-0 opacity-0"
                  }`}
                >
                  <div
                    className={`transition-all duration-300 ease-[cubic-bezier(0.25,0.8,0.25,1)] ${
                      expandedCards.eth2
                        ? "translate-y-0 transform"
                        : "-translate-y-2 transform"
                    }`}
                  >
                    <span className="text-background-secondary block w-full text-xs leading-relaxed font-semibold sm:text-sm md:pr-10 md:text-sm">
                      Golden Cross – MA50 (68.450) has crossed above MA200
                      (66.900), signaling long-term bullish momentum.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="flex w-full flex-col items-center justify-center">
            <div
              className={`mt-8 flex w-full gap-4 rounded-3xl border-1 !border-black/30 bg-white px-4 py-4 transition-all duration-300 ease-[cubic-bezier(0.25,0.8,0.25,1)] sm:gap-4 sm:px-6 ${
                expandedCards.eth3
                  ? "min-h-[140px] shadow-lg"
                  : "h-[100px] shadow-md"
              } lg:h-full`}
            >
              <div className="flex items-center justify-center self-start pt-1">
                <div className="relative">
                  <div className="absolute inset-0 scale-115 rounded-full bg-[#fad34e] opacity-80 blur-xs"></div>
                  <div className="absolute inset-0 scale-110 rounded-full bg-[#fad34e] opacity-60 blur-sm"></div>
                  <Image
                    src="/eth.png"
                    alt="Ethereum logo"
                    width={50}
                    height={50}
                    className="relative z-10 h-14 w-16 rounded-full sm:h-16 sm:w-17"
                  />
                </div>
              </div>
              <div className="relative flex w-full flex-col gap-2 sm:gap-3">
                <div className="flex w-full justify-end">
                  <span className="text-xs font-semibold text-[#FF0000] sm:text-sm">
                    Expired
                  </span>
                </div>
                <div className="flex w-full items-start justify-between">
                  <span className="text-background-secondary font-semibold sm:text-xl">
                    ETH - Reversal
                  </span>
                  <button
                    onClick={() => toggleCard("eth3")}
                    className="relative z-50 rounded-full p-2 pt-2 transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] hover:scale-110 hover:bg-gray-50 hover:opacity-80 focus:outline-none active:scale-95"
                  >
                    <div
                      className={`transition-transform duration-300 ease-[cubic-bezier(0.25,0.8,0.25,1)] ${
                        expandedCards.eth3 ? "rotate-180" : "rotate-0"
                      }`}
                    >
                      {expandedCards.eth3 ? (
                        <Image
                          src="/min.svg"
                          alt="Collapse description"
                          width={16}
                          height={16}
                          className="cursor-pointer"
                        />
                      ) : (
                        <Image
                          src="/plus.svg"
                          alt="Expand description"
                          width={16}
                          height={16}
                          className="cursor-pointer"
                        />
                      )}
                    </div>
                  </button>
                </div>
                <div
                  className={`overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.25,0.8,0.25,1)] ${
                    expandedCards.eth3
                      ? "mt-2 max-h-32 opacity-100"
                      : "mt-0 max-h-0 opacity-0"
                  }`}
                >
                  <div
                    className={`transition-all duration-300 ease-[cubic-bezier(0.25,0.8,0.25,1)] ${
                      expandedCards.eth3
                        ? "translate-y-0 transform"
                        : "-translate-y-2 transform"
                    }`}
                  >
                    <span className="text-background-secondary block w-full text-xs leading-relaxed font-semibold sm:text-sm md:pr-10 md:text-sm">
                      Golden Cross – MA50 (68.450) has crossed above MA200
                      (66.900), signaling long-term bullish momentum.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col items-center justify-center lg:pb-24">
          <span className="font-semibold text-[#FF0000] max-lg:hidden sm:text-xl">
            Live alerts are delivered instantly as push notifications on your
            phone
          </span>

          <div className="flex flex-col gap-4 sm:flex-row lg:mt-16">
            <button
              onClick={handleAppleClick}
              className="group flex flex-1 transform cursor-pointer items-center justify-center gap-2 rounded-full bg-[#FF9400] px-3 py-2 text-center font-medium text-white shadow-md transition-all duration-300 ease-in-out hover:scale-105 hover:px-4 hover:shadow-lg hover:shadow-[#FF9400]/30 active:scale-[0.98] max-lg:hidden"
            >
              <Image
                src="/apple-logo.svg"
                alt="Apple Logo"
                width={25}
                height={25}
                className="transform transition-all duration-300 ease-out"
              />

              <span
                className="transform text-sm font-semibold text-nowrap transition-all duration-300 ease-out group-hover:translate-x-0.5 md:text-base"
                style={{ textShadow: "1px 3px 3px rgba(0, 0, 0, 0.9)" }}
              >
                Get the app
              </span>
            </button>

            <button
              onClick={handleAndroidClick}
              className="group flex flex-1 transform cursor-pointer items-center justify-center gap-2 rounded-full bg-[#FF9400] px-3 py-2 text-center font-medium text-white shadow-md transition-all duration-300 ease-in-out hover:scale-105 hover:px-4 hover:shadow-lg hover:shadow-[#FF9400]/30 active:scale-[0.98] max-lg:hidden"
            >
              <Image
                src="/android-logo.svg"
                alt="Android Logo"
                width={40}
                height={40}
                className="h-[30px] w-[30px] transform transition-all duration-300 ease-out sm:h-full sm:w-full"
              />

              <span
                className="transform text-sm font-semibold text-nowrap transition-all duration-300 ease-out group-hover:translate-x-0.5 md:text-base"
                style={{ textShadow: "1px 3px 3px rgba(0, 0, 0, 0.9)" }}
              >
                Install App
              </span>
            </button>
          </div>

          <span className="text-sm font-semibold text-black sm:text-lg lg:mt-4">
            Missing something?{" "}
            <Link
              href="mailto:info@stacksats.ai"
              className="text-background-secondary inline-block transform pl-1 underline transition-all duration-300 ease-out hover:scale-105 active:scale-95"
            >
              Request it
            </Link>
          </span>
        </div>
        <div className="flex flex-col items-center justify-center gap-12 pb-24 max-lg:hidden">
          <h4 className="text-4xl font-semibold text-black">
            Curious what <span className="text-secondary">STACKSATS</span> can
            do for you?
          </h4>
          <span className="text-lg font-semibold text-black">
            Discover how AI helps you spot trends faster, make smarter
            decisions, and stay ahead of the market.
          </span>
          <Link
            href="/"
            className="btn bg-secondary hover:shadow-secondary/30 mt-12 flex-row-reverse items-center justify-center gap-2 !px-6 !py-3 !text-base !font-bold uppercase transition-all duration-300 ease-out hover:scale-105 hover:shadow-lg sm:mt-4 sm:!px-10 md:flex md:!px-10"
            style={{ textShadow: "1px 3px 3px rgba(0, 0, 0, 0.5)" }}
          >
            Start Stacking
          </Link>
        </div>
        <div className="flex flex-col items-center justify-center gap-6 pt-4 min-lg:hidden">
          <span className="text-base font-bold text-black">
            Want full access? Upgrade your plan.
          </span>
          <Link
            href="/"
            className="btn mt-16 flex-row-reverse items-center justify-center gap-2 bg-[#FF9400] !px-6 !py-3 !text-base !font-bold uppercase transition-all duration-300 ease-out hover:scale-105 hover:shadow-lg hover:shadow-[#FF9400]/30 sm:mt-4 sm:!px-10 md:flex md:!px-10 min-lg:hidden"
            style={{ textShadow: "1px 3px 3px rgba(0, 0, 0, 0.5)" }}
          >
            manage subscription
          </Link>
        </div>
      </div>

      <Image
        src="/alert-whale.png"
        alt="Whale alert decoration"
        width={600}
        height={600}
        className="absolute -top-[2%] -right-[35%] z-5 h-95 w-95 object-contain sm:-top-[4%] sm:-right-[15%] md:-right-[11%] md:h-90 md:w-90 lg:-top-[210px] lg:-right-[8%] lg:h-[400px] lg:w-[400px] xl:h-[600px] xl:w-[600px]"
        priority={false}
        sizes="(max-width: 768px) 320px, (max-width: 1200px) 400px, 500px"
        style={{ objectPosition: "center" }}
      />

      <div>
        <div>
          <Image
            src="/cloud.png"
            alt="cloud alert decoration"
            width={200}
            height={200}
            className="absolute top-10 right-33 z-10 h-fit w-50 sm:top-6 sm:right-46 lg:-top-25 lg:right-70 lg:w-[280px]"
            priority={false}
            sizes="(max-width: 768px) 80px, (max-width: 1200px) 80px, 100px"
            style={{ objectPosition: "center" }}
          />

          <span className="absolute top-12 right-42 z-20 text-lg font-semibold text-black sm:top-8 sm:right-55 md:top-28 md:right-48 lg:-top-20 lg:right-85 lg:text-2xl">
            Alerts incoming!
          </span>
        </div>
        <div className="absolute top-40 right-0 left-0 flex h-full w-full !px-6 sm:top-44 lg:hidden lg:!px-60"></div>
        <Image
          src="/alert-bubble.png"
          alt="Alert bubble decoration"
          width={60}
          height={60}
          className="absolute top-5 right-15 h-8 w-8 object-contain lg:-top-[110px] lg:right-[10%] lg:h-[40px] lg:w-[40px] xl:h-[60px] xl:w-[60px]"
          priority={false}
          sizes="(max-width: 768px) 32px, (max-width: 1200px) 40px, 60px"
          style={{ objectPosition: "center" }}
        />

        <Image
          src="/alert-meme-pause.png"
          alt="Alert meme decoration"
          width={200}
          height={200}
          className="absolute right-2 bottom-[0%] object-contain max-lg:hidden lg:h-[150px] lg:w-[150px] xl:h-[200px] xl:w-[200px] 2xl:h-[330px] 2xl:w-[330px]"
          priority={false}
          sizes="(max-width: 1200px) 150px, (max-width: 1536px) 200px, 250px"
          style={{ objectPosition: "center" }}
        />
      </div>

      <AppleAppModal
        isOpen={isAppleModalOpen}
        onClose={() => setIsAppleModalOpen(false)}
      />
    </section>
  );
};

export default Alerts;
