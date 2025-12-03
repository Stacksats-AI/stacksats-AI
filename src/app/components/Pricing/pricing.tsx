"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const Pricing = () => {
  const [isYearly, setIsYearly] = useState(false);
  const [expandedCard, setExpandedCard] = useState<"basic" | "pro" | null>(
    null
  );

  const handleToggle = () => {
    setIsYearly((prev) => !prev);
  };

  const handleCardExpand = (cardType: "basic" | "pro") => {
    setExpandedCard(expandedCard === cardType ? null : cardType);
  };

  return (
    <section className="relative flex h-full flex-col max-lg:pt-44 sm:justify-center md:min-h-[90svh] lg:h-auto lg:justify-start lg:pt-40">
      <div className="absolute inset-0 z-0 h-full w-full" aria-hidden>
        <div className="3xl:-top-[0%] 3xl:scale-150 3xl:left-[25%] absolute top-[20%] left-[25%] z-30 h-full w-full scale-110 rotate-22 transform transition-opacity duration-500 ease-out lg:scale-140">
          <Image
            src="/ft-background-1.svg"
            alt=""
            fill
            loading="lazy"
            quality={80}
            className="object-contain object-center" />

        </div>

        <div className="3xl:top-0 3xl:-left-[10%] 3xl:scale-200 3xl:-rotate-15 absolute top-[0%] left-0 h-full w-full scale-120 -rotate-12 transform transition-opacity duration-500 ease-out lg:scale-150">
          <Image
            src="/ft-background-2.svg"
            alt=""
            fill
            loading="lazy"
            quality={80}
            className="object-cover object-center" />

        </div>
        <div className="3xl:scale-180 absolute -top-[0%] -left-[25%] h-full w-full scale-120 rotate-20 transform transition-opacity duration-500 ease-out lg:scale-150">
          <Image
            src="/ft-background-3.svg"
            alt=""
            fill
            loading="lazy"
            quality={80}
            className="object-cover object-center" />

        </div>
      </div>
      <div className="container flex flex-col items-center justify-start gap-8 text-black max-md:hidden">
        <h1 className="text-5xl font-semibold">
          Choose the case that fits you
        </h1>
        <p className="text-lg font-semibold">Save more when you commit.</p>
      </div>

      
      <div className="container flex flex-col items-center justify-center gap-8 text-black max-md:hidden">
        <div className="flex items-center gap-6 pt-12">
          <span
            className={`text-lg font-medium transition-colors duration-300 ease-in-out ${!isYearly ? "text-[#089FF2]" : "text-gray-500"}`}>

            Billed monthly
          </span>
          <div className="relative flex items-center justify-center">
            <button
              onClick={handleToggle}
              className="relative inline-flex h-8 w-14 transform cursor-pointer items-center rounded-full transition-all duration-150 ease-out focus:ring-2 focus:ring-[#089FF2] focus:ring-offset-2 focus:outline-none active:scale-95"
              style={{
                backgroundColor: isYearly ? "#089FF2" : "#FF9400",
                transition:
                "background-color 0.2s cubic-bezier(0.4, 0, 0.2, 1), transform 0.15s ease-out"
              }}>

              <span
                className="inline-block h-5 w-5 transform cursor-pointer rounded-full shadow-sm"
                style={{
                  backgroundColor: isYearly ? "#FF9400" : "white",
                  transform: isYearly ? "translateX(28px)" : "translateX(4px)",
                  transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)"
                }} />

            </button>
          </div>
          <span
            className={`text-lg font-medium transition-colors duration-300 ease-in-out ${isYearly ? "text-[#089FF2]" : "text-gray-500"}`}>

            Billed yearly
          </span>
        </div>
      </div>

      
      <div className="flex h-full w-full flex-col items-start justify-center gap-10 pt-20 max-md:hidden md:flex-row lg:h-auto">
        
        <div
          className="relative z-10 flex flex-col gap-3 rounded-2xl bg-white px-8 py-4"
          style={{
            width: "320px",
            height: "auto",
            minHeight: isYearly ? "450px" : "450px"
          }}>

          <h4 className="text-xl font-semibold text-black">Basic</h4>
          <span className="font-semibold text-black">
            Perfect for crypto starters
          </span>

          <div className="transition-all duration-500 ease-in-out">
            {!isYearly ?
            <>
                <span className="pt-2 text-3xl font-semibold text-black">
                  $27.90
                </span>
                <span className="font-semibold text-black/60">Monthly</span>
              </> :

            <>
                <span className="pt-2 text-3xl font-semibold text-black">
                  $229
                </span>
                <span className="font-semibold text-black/60">Yearly</span>
              </>
            }
          </div>

          <div className="flex flex-col gap-2 pt-4">
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-black">•</span>
              <span className="text-sm font-semibold text-black">
                Up to 3 alerts/day
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-black">•</span>
              <span className="text-sm font-semibold text-black">
                Market & price alerts
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-black">•</span>
              <span className="text-sm font-semibold text-black">
                Access via StackSats app
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-black">•</span>
              <span className="text-sm font-semibold text-black">
                Real-time push notifications
              </span>
            </div>
          </div>

          <div
            className={`flex cursor-pointer items-center justify-center transition-all duration-500 ease-in-out ${isYearly ? "mt-19" : "mt-19"}`}>

            <Link
              href={
              isYearly ?
              "https://checkout.stacksats.ai/b/5kQdR94Rye28czt5Ww6sw06" :
              "https://checkout.stacksats.ai/b/14A5kD6ZG0bi7f9fx66sw04"
              }
              className="w-full cursor-pointer rounded-2xl bg-[#089FF2] px-6 py-1 text-center font-semibold text-white uppercase transition-colors duration-300 hover:bg-[#0891e6]">

              START STACKING
            </Link>
          </div>
        </div>

        
        <div
          className="relative z-10 flex flex-col gap-3 rounded-2xl bg-white px-8 py-4"
          style={{
            width: "320px",
            height: "auto",
            minHeight: "450px",
            border: "2px solid #089FF2",
            boxSizing: "border-box"
          }}>

          <span
            className="absolute -top-5 left-1/2 w-fit rounded-2xl px-5 py-2 text-center text-sm font-semibold text-white"
            style={{
              backgroundColor: "#089FF2",
              transform: "translateX(-50%)"
            }}>

            {isYearly ? "Recommend" : "Recommend"}
          </span>

          <h4 className="text-xl font-semibold text-black">Pro</h4>
          <span className="font-semibold text-black transition-all duration-500 ease-in-out">
            {isYearly ? "Built for whales" : "Built for whales"}
          </span>

          <div className="transition-all duration-500 ease-in-out">
            {!isYearly ?
            <>
                <span className="pt-2 text-3xl font-semibold text-black">
                  $34.90
                </span>
                <span className="font-semibold text-black/60">Monthly</span>
              </> :

            <>
                <span className="pt-2 text-3xl font-semibold text-black">
                  $279
                </span>
                <span className="font-semibold text-black/60">Yearly</span>
              </>
            }
          </div>

          <div className="flex flex-col gap-2 pt-4">
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-black">•</span>
              <span className="text-sm font-semibold text-black">
                Everything in Basic
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-black">•</span>
              <span className="text-sm font-semibold text-black">
                Unlimited alerts
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-black">•</span>
              <span className="text-sm font-semibold text-black">
                Priority support
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-black">•</span>
              <span className="text-sm font-semibold text-black">
                Receive alerts 5 minutes earlier
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-black">•</span>
              <span className="text-sm font-semibold text-black">
                Multi-indicator signal validation
              </span>
            </div>
          </div>

          <div className="flex flex-col pt-6">
            <Link
              href={
              isYearly ?
              "https://checkout.stacksats.ai/b/3cI14n1Fm2jq42XdoY6sw07" :
              "https://checkout.stacksats.ai/b/aFabJ183Ke282YT70A6sw05"
              }
              className="w-full cursor-pointer rounded-2xl bg-[#089FF2] px-6 py-1 text-center font-semibold text-white uppercase transition-colors duration-300 hover:bg-[#0891e6]">

              START STACKING
            </Link>
            <Link
              href={
              isYearly ?
              "https://checkout.stacksats.ai/b/3cI14n1Fm2jq42XdoY6sw07" :
              "https://checkout.stacksats.ai/b/aFabJ183Ke282YT70A6sw05"
              }
              className="mt-2 w-full rounded-2xl bg-[#FF9400] px-6 py-2 text-center text-sm font-semibold text-white uppercase transition-colors duration-300 hover:bg-[#e8860a]">

              START 7 DAY FREE TRIAL
            </Link>
          </div>
        </div>
      </div>

      
      <div className="relative flex flex-col items-center justify-start px-4 pt-10 md:hidden">
        <div
          className="mobile-whale-image absolute transition-all duration-500 ease-in-out sm:right-0"
          style={{

            top: "-10rem",
            right: "-1.25rem"
          }}>

          <Image
            src="/price-1.png"
            alt="Basic Plan"
            width={250}
            height={250}
            loading="lazy"
            quality={60}
            className="" />

        </div>

        
        <div
          className="mb-4 w-full sm:w-[600px]"
          style={{ position: "relative", zIndex: 1 }}>

          <div
            onClick={() => handleCardExpand("basic")}
            className="relative w-full cursor-pointer rounded-2xl border-2 border-gray-300 bg-white px-6 py-4 shadow-lg transition-all duration-300 ease-in-out hover:border-[#089FF2] hover:shadow-xl"
            style={{
              transformOrigin: "top center",
              position: "relative"
            }}>

            <div className="flex items-center justify-between">
              <div className="flex-1 text-center">
                <h4 className="text-lg font-semibold text-black">Basic</h4>
                <span className="text-sm font-medium text-gray-600">
                  Perfect for crypto starters
                </span>
                <div className="mt-2">
                  <span className="text-2xl font-bold text-black">
                    {isYearly ? "$229" : "$27.90"}
                  </span>
                  <span className="ml-1 text-sm text-gray-500">
                    {isYearly ? "Yearly" : "Monthly"}
                  </span>
                </div>
              </div>
              <div className="ml-4 flex items-center">
                <svg
                  className={`h-6 w-6 text-gray-400 transition-transform duration-300 ${
                  expandedCard === "basic" ? "rotate-180" : ""}`
                  }
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24">

                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7" />

                </svg>
              </div>
            </div>

            
            <div
              className={`overflow-hidden transition-all duration-500 ease-in-out ${
              expandedCard === "basic" ?
              "mt-4 max-h-[500px] opacity-100" :
              "max-h-0 opacity-0"}`
              }
              style={{
                transformOrigin: "top center",
                position: "relative",
                zIndex: 2
              }}>

              <div className="space-y-3 pb-4 text-center">
                <div className="text-sm font-semibold text-black">
                  Up to 3 alerts/day
                </div>
                <div className="text-sm font-semibold text-black">
                  Market & price alerts
                </div>
                <div className="text-sm font-semibold text-black">
                  Access via StackSats app
                </div>
                <div className="text-sm font-semibold text-black">
                  Real-time push notifications
                </div>
                <div className="mt-4 cursor-pointer space-y-2">
                  <Link
                    href={
                    isYearly ?
                    "https://checkout.stacksats.ai/b/5kQdR94Rye28czt5Ww6sw06" :
                    "https://checkout.stacksats.ai/b/14A5kD6ZG0bi7f9fx66sw04"
                    }
                    className="w-full rounded-2xl bg-[#089FF2] px-4 py-2 text-center font-semibold text-white uppercase transition-colors duration-300 hover:bg-[#0891e6]">

                    START STACKING
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        
        <div
          className="mb-6 sm:w-[600px]"
          style={{ position: "relative", zIndex: 1 }}>

          <div
            onClick={() => handleCardExpand("pro")}
            className="relative w-full cursor-pointer rounded-2xl bg-white px-6 py-4 shadow-lg transition-all duration-300 ease-in-out hover:shadow-xl"
            style={{
              border: "2px solid #089FF2",
              boxSizing: "border-box",
              transformOrigin: "top center",
              position: "relative"
            }}>

            <span className="absolute -top-3 left-1/2 -translate-x-1/2 transform rounded-full bg-[#089FF2] px-4 py-1 text-xs font-semibold text-white">
              Recommended
            </span>
            <div className="flex items-center justify-between">
              <div className="flex-1 text-center">
                <h4 className="text-lg font-semibold text-black">Pro</h4>
                <span className="text-sm font-medium text-gray-600">
                  Built for whales
                </span>
                <div className="mt-2">
                  <span className="text-2xl font-bold text-black">
                    {isYearly ? "$279" : "$34.90"}
                  </span>
                  <span className="ml-1 text-sm text-gray-500">
                    {isYearly ? "Yearly" : "Monthly"}
                  </span>
                </div>
              </div>
              <div className="ml-4 flex items-center">
                <svg
                  className={`h-6 w-6 text-gray-400 transition-transform duration-300 ${
                  expandedCard === "pro" ? "rotate-180" : ""}`
                  }
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24">

                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7" />

                </svg>
              </div>
            </div>

            
            <div
              className={`overflow-hidden transition-all duration-500 ease-in-out ${
              expandedCard === "pro" ?
              "mt-4 max-h-[500px] opacity-100" :
              "max-h-0 opacity-0"}`
              }
              style={{
                transformOrigin: "top center",
                position: "relative",
                zIndex: 2
              }}>

              <div className="space-y-4 px-12 pb-4 text-center">
                <div className="text-sm font-semibold text-black">
                  Everything in Basic
                </div>
                <div className="text-sm font-semibold text-black">
                  Unlimited alerts
                </div>
                <div className="text-sm font-semibold text-black">
                  Priority support
                </div>
                <div className="text-sm font-semibold text-black">
                  Receive alerts 5 minutes earlier
                </div>
                <div className="text-sm font-semibold text-black">
                  Multi-indicator signal validation
                </div>
                <div className="mt-4 space-y-2">
                  <div className="pb-4">
                    <Link
                      href={
                      isYearly ?
                      "https://checkout.stacksats.ai/b/3cI14n1Fm2jq42XdoY6sw07" :
                      "https://checkout.stacksats.ai/b/aFabJ183Ke282YT70A6sw05"
                      }
                      className="w-fit cursor-pointer rounded-2xl bg-[#089FF2] px-4 py-2 text-center font-semibold text-white uppercase transition-colors duration-300 hover:bg-[#0891e6]">

                      START STACKING
                    </Link>
                  </div>
                  <div>
                    <Link
                      href={
                      isYearly ?
                      "https://checkout.stacksats.ai/b/3cI14n1Fm2jq42XdoY6sw07" :
                      "https://checkout.stacksats.ai/b/aFabJ183Ke282YT70A6sw05"
                      }
                      className="w-fit rounded-2xl bg-[#FF9400] px-4 py-2 text-center text-sm font-semibold text-white uppercase transition-colors duration-300 hover:bg-[#e8860a]">

                      START 7 DAY FREE TRIAL
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        
        <div className="mb-8 flex flex-col items-center gap-4">
          <div className="flex items-center gap-4">
            <span
              className={`text-sm font-medium transition-colors duration-300 ease-in-out ${!isYearly ? "text-[#089FF2]" : "text-gray-500"}`}>

              Billed monthly
            </span>
            <button
              onClick={handleToggle}
              className="relative inline-flex h-6 w-12 transform cursor-pointer items-center rounded-full transition-all duration-150 ease-out focus:ring-2 focus:ring-[#089FF2] focus:ring-offset-2 focus:outline-none active:scale-95"
              style={{
                backgroundColor: isYearly ? "#089FF2" : "#FF9400",
                transition:
                "background-color 0.2s cubic-bezier(0.4, 0, 0.2, 1), transform 0.15s ease-out"
              }}>

              <span
                className="inline-block h-4 w-4 transform cursor-pointer rounded-full shadow-sm"
                style={{
                  backgroundColor: isYearly ? "#FF9400" : "white",
                  transform: isYearly ? "translateX(24px)" : "translateX(4px)",
                  transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)"
                }} />

            </button>
            <span
              className={`text-sm font-medium transition-colors duration-300 ease-in-out ${isYearly ? "text-[#089FF2]" : "text-gray-500"}`}>

              Billed yearly
            </span>
          </div>
          
        </div>
      </div>

      <div className="mt-24 flex h-fit items-start justify-center pb-8 max-md:hidden">
        <p className="text-lg font-semibold text-black">
          *Free{" "}
          <span className="font-medium italic">
            for 7 days. No commitment. Cancel anytime.
          </span>
        </p>
      </div>
      <div className="flex h-auto w-full items-center justify-center pt-8 pb-16 text-4xl font-semibold text-black max-md:hidden">
        <span>Are you a whale? Or a ...</span>
        <Image
          src="/price-shrimp.png"
          alt="Shrimp"
          width={120}
          height={120}
          loading="lazy"
          quality={70}
          className="ml-4 inline-block" />

      </div>
    </section>);

};

export default Pricing;