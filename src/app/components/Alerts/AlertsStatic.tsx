"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";


const AlertsStatic = () => {
  return (
    <section className="relative h-full min-h-[100svh] bg-white">
      <div className="relative container mx-auto flex h-full w-full flex-col items-center justify-center !px-6 max-lg:pt-24 max-lg:pb-24 lg:!px-60">
        <div className="mx-auto flex h-full w-full flex-col items-baseline justify-center pb-12 max-lg:pt-10">
          <div className="left-0 flex items-center justify-center gap-4 text-left max-lg:hidden">
            <Image
              src="/lock-black.png"
              alt="StackSats alerts"
              width={30}
              height={30} />

            <span className="text-4xl font-semibold text-black">History</span>
          </div>

          <div className="flex w-full flex-col items-center justify-center">
            
            <div className="mt-8 flex h-[100px] w-full gap-4 rounded-3xl border border-black/30 bg-white px-4 py-4 sm:gap-4 sm:px-6">
              <div className="flex items-center justify-center self-start pt-1">
                <Image
                  src="/btc-logo.svg"
                  alt="Bitcoin logo"
                  width={50}
                  height={50}
                  className="h-14 w-16" />

              </div>
              <div className="relative flex w-full flex-col gap-2">
                <div className="flex w-full justify-end">
                  <span className="text-xs font-semibold text-black/20">
                    2 minutes ago
                  </span>
                </div>
                <div className="flex w-full items-start justify-between">
                  <span className="text-background-secondary text-xl font-semibold">
                    Bitcoin
                  </span>
                </div>
              </div>
            </div>

            
            <div className="relative mt-8 flex h-[100px] w-full gap-4 rounded-3xl border border-black/30 bg-white px-4 py-4 sm:gap-4 sm:px-6">
              <div className="flex items-center justify-center self-start pt-1">
                <div className="relative">
                  <div className="absolute inset-0 rounded-full bg-[#fad34e]/50"></div>
                  <Image
                    src="/eth.png"
                    alt="Ethereum logo"
                    width={50}
                    height={50}
                    className="relative z-10 h-14 w-16 rounded-full" />

                </div>
              </div>
              <div className="relative flex w-full flex-col gap-2">
                <div className="flex w-full justify-end">
                  <span className="text-xs font-semibold text-black/20">
                    2 minutes ago
                  </span>
                </div>
                <div className="flex w-full items-start justify-between">
                  <span className="text-background-secondary text-xl font-semibold">
                    ETH - Caution!
                  </span>
                </div>
              </div>
              <Image
                src="/warning.png"
                alt="Warning"
                width={30}
                height={30}
                className="absolute -top-2 -right-2 max-sm:h-6 max-sm:w-6" />

            </div>

            
            <div className="mt-8 flex h-[100px] w-full gap-4 rounded-3xl border border-black/30 bg-white px-4 py-4 sm:gap-4 sm:px-6">
              <div className="flex items-center justify-center self-start pt-1">
                <div className="relative">
                  <div className="absolute inset-0 rounded-full bg-[#fc4343]/50"></div>
                  <Image
                    src="/tether.png"
                    alt="Tether logo"
                    width={50}
                    height={50}
                    className="relative z-10 h-14 w-16 rounded-full" />

                </div>
              </div>
              <div className="relative flex w-full flex-col gap-2">
                <div className="flex w-full justify-end">
                  <span className="text-xs font-semibold text-[#FF0000]">
                    Expired
                  </span>
                </div>
                <div className="flex w-full items-start justify-between">
                  <span className="text-background-secondary text-xl font-semibold">
                    Tether - More downside
                  </span>
                </div>
              </div>
            </div>

            
            <div className="mt-8 flex h-[100px] w-full gap-4 rounded-3xl border border-black/30 bg-white px-4 py-4 sm:gap-4 sm:px-6">
              <div className="flex items-center justify-center self-start pt-1">
                <div className="relative">
                  <div className="absolute inset-0 rounded-full bg-[#fad34e]/40"></div>
                  <Image
                    src="/eth.png"
                    alt="Ethereum logo"
                    width={50}
                    height={50}
                    className="relative z-10 h-14 w-16 rounded-full" />

                </div>
              </div>
              <div className="relative flex w-full flex-col gap-2">
                <div className="flex w-full justify-end">
                  <span className="text-xs font-semibold text-[#FF0000]">
                    Expired
                  </span>
                </div>
                <div className="flex w-full items-start justify-between">
                  <span className="text-background-secondary text-xl font-semibold">
                    ETH - More upside
                  </span>
                </div>
              </div>
            </div>

            
            <div className="mt-8 flex h-[100px] w-full gap-4 rounded-3xl border border-black/30 bg-white px-4 py-4 sm:gap-4 sm:px-6">
              <div className="flex items-center justify-center self-start pt-1">
                <div className="relative">
                  <div className="absolute inset-0 rounded-full bg-[#fad34e]/40"></div>
                  <Image
                    src="/eth.png"
                    alt="Ethereum logo"
                    width={50}
                    height={50}
                    className="relative z-10 h-14 w-16 rounded-full" />

                </div>
              </div>
              <div className="relative flex w-full flex-col gap-2">
                <div className="flex w-full justify-end">
                  <span className="text-xs font-semibold text-[#FF0000]">
                    Expired
                  </span>
                </div>
                <div className="flex w-full items-start justify-between">
                  <span className="text-background-secondary text-xl font-semibold">
                    ETH - Reversal
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center lg:pb-24">
          <span className="text-xl font-semibold text-[#FF0000] max-lg:hidden">
            Live alerts are delivered instantly as push notifications on your
            phone
          </span>

          <span className="text-sm font-semibold text-black lg:mt-4">
            Missing something?{" "}
            <Link
              href="mailto:info@stacksats.ai"
              className="text-background-secondary inline-block pl-1 underline">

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
            className="btn bg-secondary mt-12 flex-row-reverse items-center justify-center gap-2 !px-6 !py-3 !text-base !font-bold uppercase sm:mt-4 sm:!px-10 md:flex md:!px-10">

            Start Stacking
          </Link>
        </div>

        <div className="flex flex-col items-center justify-center gap-6 pt-4 min-lg:hidden">
          <span className="text-base font-bold text-black">
            Want full access? Upgrade your plan.
          </span>
          <Link
            href="/"
            className="btn mt-16 flex-row-reverse items-center justify-center gap-2 bg-[#FF9400] !px-6 !py-3 !text-base !font-bold uppercase sm:mt-4 sm:!px-10 md:flex md:!px-10 min-lg:hidden">

            manage subscription
          </Link>
        </div>
      </div>
    </section>);

};

export default AlertsStatic;