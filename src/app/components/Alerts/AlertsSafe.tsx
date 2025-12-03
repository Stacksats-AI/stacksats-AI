"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";


const AlertsSafe = () => {

  const [expandedCards, setExpandedCards] = useState({
    bitcoin: false,
    eth: false,
    tether: false,
    eth2: false,
    eth3: false
  });

  const toggleCard = (cardId: keyof typeof expandedCards) => {
    setExpandedCards((prev) => ({
      ...prev,
      [cardId]: !prev[cardId]
    }));
  };

  return (
    <section className="relative h-full min-h-[100svh] bg-white">
      <div className="relative container mx-auto flex h-full w-full flex-col items-center justify-center overflow-x-hidden px-6 py-12 lg:px-60">
        <div className="mx-auto flex h-full w-full flex-col items-baseline justify-center pb-12">
          <div className="left-0 flex items-center justify-center gap-4 text-left max-lg:hidden">
            <Image
              src="/lock-black.png"
              alt="StackSats alerts illustration"
              width={30}
              height={30} />

            <span className="text-4xl font-semibold text-black">History</span>
          </div>

          
          <div className="relative z-50 mt-6 flex w-full items-center gap-3 rounded-2xl bg-[#E0E0E0] px-4 py-3 lg:hidden">
            <Image
              src="/search.png"
              alt="Search icon"
              width={20}
              height={20}
              className="pointer-events-none h-5 w-5 flex-shrink-0 object-contain" />

            <input
              type="text"
              placeholder="Type here..."
              className="h-full w-full border-none bg-transparent text-sm font-bold text-black placeholder-[#002B4E] outline-none focus:ring-0 lg:text-base"
              autoComplete="off" />

          </div>

          <div className="flex w-full flex-col items-center justify-center">
            
            <div
              className={`mt-8 flex w-full gap-4 rounded-3xl border-1 border-black/30 bg-white px-4 py-4 transition-all duration-300 sm:gap-4 sm:px-6 ${
              expandedCards.bitcoin ?
              "min-h-[140px] shadow-lg" :
              "h-[100px] shadow-md"}`
              }>

              <div className="flex items-center justify-center self-start pt-1">
                <Image
                  src="/btc-logo.svg"
                  alt="Bitcoin logo"
                  width={50}
                  height={50}
                  className="h-14 w-16 sm:h-16 sm:w-16" />

              </div>
              <div className="relative flex w-full flex-col gap-2 sm:gap-3">
                <div className="flex w-full justify-end">
                  <span className="text-xs font-semibold text-black/20 sm:text-sm">
                    2 minutes ago
                  </span>
                </div>
                <div className="flex w-full items-start justify-between">
                  <span className="text-xl font-semibold text-[#002B4E]">
                    Bitcoin
                  </span>
                  <button
                    onClick={() => toggleCard("bitcoin")}
                    className="relative z-50 rounded-full p-2 transition-all duration-300 hover:scale-110 hover:bg-gray-50">

                    <Image
                      src={expandedCards.bitcoin ? "/min.svg" : "/plus.svg"}
                      alt={expandedCards.bitcoin ? "Collapse" : "Expand"}
                      width={16}
                      height={16}
                      className="cursor-pointer" />

                  </button>
                </div>
                {expandedCards.bitcoin &&
                <div className="mt-2">
                    <span className="block w-full text-xs leading-relaxed font-semibold text-[#002B4E] sm:text-sm">
                      BTC breaks key resistance - Volume confirms momentum shift
                    </span>
                  </div>
                }
              </div>
            </div>

            
            <div
              className={`relative mt-8 flex w-full gap-4 rounded-3xl border-1 border-black/30 bg-white px-4 py-4 transition-all duration-300 sm:gap-4 sm:px-6 ${
              expandedCards.eth ?
              "min-h-[140px] shadow-lg" :
              "h-[100px] shadow-md"}`
              }>

              <div className="flex items-center justify-center self-start pt-1">
                <div className="relative">
                  
                  <div className="absolute inset-0 rounded-full bg-[#fad34e]/40"></div>
                  <Image
                    src="/eth.png"
                    alt="Ethereum logo"
                    width={50}
                    height={50}
                    className="relative z-10 h-14 w-16 rounded-full sm:h-16 sm:w-17" />

                </div>
              </div>
              <div className="relative flex w-full flex-col gap-2 sm:gap-3">
                <div className="flex w-full justify-end">
                  <span className="text-xs font-semibold text-black/20 sm:text-sm">
                    2 minutes ago
                  </span>
                </div>
                <div className="flex w-full items-start justify-between">
                  <span className="text-xl font-semibold text-[#002B4E]">
                    ETH - Caution!
                  </span>
                  <button
                    onClick={() => toggleCard("eth")}
                    className="relative z-50 rounded-full p-2 transition-all duration-300 hover:scale-110 hover:bg-gray-50">

                    <Image
                      src={expandedCards.eth ? "/min.svg" : "/plus.svg"}
                      alt={expandedCards.eth ? "Collapse" : "Expand"}
                      width={16}
                      height={16} />

                  </button>
                </div>
                {expandedCards.eth &&
                <div className="mt-2">
                    <span className="block w-full text-xs leading-relaxed font-semibold text-[#002B4E] sm:text-sm">
                      BTC is rising – Suggesting a potential liquidity-driven
                      move
                    </span>
                  </div>
                }
              </div>
              <Image
                src="/warning.png"
                alt="Warning icon"
                width={30}
                height={30}
                className="absolute -top-2 -right-2 max-sm:h-6 max-sm:w-6" />

            </div>

            
            <div
              className={`mt-8 flex w-full gap-4 rounded-3xl border-1 border-black/30 bg-white px-4 py-4 transition-all duration-300 sm:gap-4 sm:px-6 ${
              expandedCards.tether ?
              "min-h-[140px] shadow-lg" :
              "h-[100px] shadow-md"}`
              }>

              <div className="flex items-center justify-center self-start pt-1">
                <div className="relative">
                  <div className="absolute inset-0 rounded-full bg-[#fc4343]/40"></div>
                  <Image
                    src="/tether.png"
                    alt="Tether logo"
                    width={50}
                    height={50}
                    className="relative z-10 h-14 w-16 rounded-full sm:h-16 sm:w-17" />

                </div>
              </div>
              <div className="relative flex w-full flex-col gap-2 sm:gap-3">
                <div className="flex w-full justify-end">
                  <span className="text-xs font-semibold text-[#FF0000] sm:text-sm">
                    Expired
                  </span>
                </div>
                <div className="flex w-full items-start justify-between">
                  <span className="text-xl font-semibold text-[#002B4E]">
                    Tether - More downside
                  </span>
                  <button
                    onClick={() => toggleCard("tether")}
                    className="relative z-50 rounded-full p-2 transition-all duration-300 hover:scale-110 hover:bg-gray-50">

                    <Image
                      src={expandedCards.tether ? "/min.svg" : "/plus.svg"}
                      alt={expandedCards.tether ? "Collapse" : "Expand"}
                      width={16}
                      height={16} />

                  </button>
                </div>
                {expandedCards.tether &&
                <div className="mt-2">
                    <span className="block w-full text-xs leading-relaxed font-semibold text-[#002B4E] sm:text-sm">
                      USDT outflows detected – $1,4B stablecoin outflow in 24h
                    </span>
                  </div>
                }
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center pb-24">
          <span className="text-xl font-semibold text-[#FF0000] max-lg:hidden">
            Live alerts are delivered instantly as push notifications on your
            phone
          </span>

          <span className="mt-4 text-sm font-semibold text-black sm:text-lg">
            Missing something?{" "}
            <Link
              href="mailto:info@stacksats.ai"
              className="inline-block transform pl-1 text-[#002B4E] underline transition-all duration-300 hover:scale-105">

              Request it
            </Link>
          </span>
        </div>
      </div>
    </section>);

};

export default AlertsSafe;