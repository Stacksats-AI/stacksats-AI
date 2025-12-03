"use client";

import React, { useEffect, useState } from "react";
import SmartImage from "../SmartImage/SmartImage";
import LogoSlider from "../LogoSlider/LogoSlider";

const HeroBanner = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [showButtons, setShowButtons] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const checkDevice = () => {
      setIsDesktop(window.innerWidth >= 768);
    };

    checkDevice();
    window.addEventListener("resize", checkDevice);

    if (window.innerWidth >= 768) {
      const loadTimer = setTimeout(() => {
        setIsLoaded(true);
      }, 200);

      const buttonTimer = setTimeout(() => {
        setShowButtons(true);
      }, 300);

      return () => {
        window.removeEventListener("resize", checkDevice);
        clearTimeout(loadTimer);
        clearTimeout(buttonTimer);
      };
    } else {
      setIsLoaded(true);
      setShowButtons(true);

      return () => {
        window.removeEventListener("resize", checkDevice);
      };
    }
  }, []);

  return (
    <section className="bg-background-secondary relative -mt-25 flex min-h-[115vh] w-full items-center justify-center overflow-hidden px-4 sm:min-h-[125svh] sm:px-6 lg:px-8">
      <div className="absolute inset-0 h-full w-full max-md:hidden">
        <div
          aria-hidden
          className="3xl:-top-[20%] absolute -top-[26%] -left-[2%] h-full w-full translate-x-0 scale-110 bg-center bg-no-repeat opacity-70"
          style={{
            backgroundImage: "url('/background-1.svg')",
            backgroundSize: "contain",
          }}
        />

        <div
          aria-hidden
          className="3xl:-top-[17%] 3xl:left-0 absolute -top-[22%] h-full w-full translate-x-0 scale-115 bg-center bg-no-repeat opacity-60"
          style={{
            backgroundImage: "url('/background-2.png')",
            backgroundSize: "contain",
          }}
        />

        <div className="to-background-secondary/20 absolute inset-0 bg-gradient-to-b from-transparent via-transparent opacity-100" />
      </div>
      <div className="absolute inset-0 h-full w-full min-md:hidden">
        <div
          aria-hidden
          className="absolute -left-15 h-full w-full translate-x-0 scale-150 bg-center bg-no-repeat opacity-70 sm:top-[0%] sm:left-6"
          style={{
            backgroundImage: "url('/mb-background-1.svg')",
            backgroundSize: "contain",
          }}
        />

        <div
          aria-hidden
          className="absolute -top-[2%] left-3 h-full w-full translate-x-0 scale-150 bg-center bg-no-repeat opacity-50 sm:left-25"
          style={{
            backgroundImage: "url('/mb-background-2.svg')",
            backgroundSize: "contain",
          }}
        />
      </div>
      <div className="relative z-10 container flex h-full w-full flex-col items-center justify-center !px-8 text-center">
        <h1
          className={`transform text-3xl font-bold transition-all sm:text-5xl ${
            isDesktop
              ? `delay-[400ms] duration-[1200ms] ease-out ${
                  isLoaded
                    ? "translate-y-0 opacity-100"
                    : "translate-y-8 opacity-0"
                }`
              : "translate-y-0 opacity-100"
          }`}
        >
          Outsmart the Market with{" "}
          <span
            className={`text-secondary relative inline-block transform font-bold transition-all ${
              isDesktop
                ? `delay-[600ms] duration-[1200ms] ease-out ${
                    isLoaded
                      ? "translate-y-0 scale-100 opacity-100"
                      : "translate-y-8 scale-95 opacity-0"
                  }`
                : "translate-y-0 scale-100 opacity-100"
            }`}
          >
            <span
              className={`relative z-10 transition-all delay-[800ms] duration-500 ${
                isDesktop
                  ? isLoaded
                    ? "animate-pulse-glow-mobile sm:animate-pulse-glow"
                    : ""
                  : "animate-pulse-glow-mobile sm:animate-pulse-glow"
              }`}
            >
              STACKSATS
            </span>
          </span>{" "}
          AI
        </h1>
        <span
          className={`mt-8 w-fit transform text-center text-sm transition-all sm:mt-4 sm:w-full sm:text-base md:mt-6 md:text-2xl ${
            isDesktop
              ? `delay-[800ms] duration-[1000ms] ease-out ${
                  isLoaded
                    ? "translate-y-0 opacity-100"
                    : "translate-y-6 opacity-0"
                }`
              : "translate-y-0 opacity-100"
          }`}
        >
          Why guess when you can know? STACKSATS detects market signals
          instantly and alerts you when it matters most.
        </span>
        <a
          href="https://checkout.stacksats.ai/b/14A5kD6ZG0bi7f9fx66sw04"
          target="_blank"
          rel="noopener noreferrer"
          className={`btn mt-12 hidden transform flex-row-reverse items-center justify-center gap-2 bg-[#FF9400] !px-6 !py-3 !text-sm !font-bold uppercase transition-all hover:scale-105 hover:shadow-lg hover:shadow-[#FF9400]/30 sm:mt-20 sm:!px-10 sm:text-base md:flex md:!px-10 ${
            isDesktop
              ? `delay-100 duration-[1000ms] ease-out ${
                  showButtons
                    ? "translate-y-0 opacity-100"
                    : "translate-y-4 opacity-0"
                }`
              : "translate-y-0 opacity-100"
          }`}
          style={{ textShadow: "1px 3px 3px rgba(0, 0, 0, 0.5)" }}
        >
          <SmartImage
            src="/lock.png"
            alt="Lock icon"
            width={24}
            height={24}
            className="mr-2 inline-block"
            loadingStrategy="lazy"
            imageType="icon"
            enableBlur={true}
          />
          Start 7 day free trial
        </a>
        <div
          className={`mt-16 flex transform items-center justify-center gap-1 rounded-3xl bg-white px-4 py-4 transition-all hover:scale-105 hover:shadow-lg hover:shadow-white/20 sm:mt-20 sm:gap-2 sm:px-6 ${
            isDesktop
              ? `delay-[1200ms] duration-[500ms] ease-out ${
                  isLoaded
                    ? "translate-y-0 scale-100 opacity-100"
                    : "translate-y-6 scale-95 opacity-0"
                }`
              : "translate-y-0 scale-100 opacity-100"
          }`}
        >
          <SmartImage
            src="/btc-logo.svg"
            alt="Bitcoin logo"
            width={50}
            height={50}
            className={`transition-all hover:rotate-12 sm:h-16 sm:w-16 ${
              isDesktop
                ? `delay-[1400ms] duration-700 ${
                    isLoaded ? "rotate-0" : "scale-0 rotate-180"
                  }`
                : "rotate-0"
            }`}
            loadingStrategy="important"
            imageType="logo"
          />

          <span className="text-xs text-black sm:text-sm md:pr-10 md:text-lg">
            BTC breaks key resistance - Volume confirms momentum shift
          </span>
        </div>
        <a
          href="https://checkout.stacksats.ai/b/14A5kD6ZG0bi7f9fx66sw04"
          target="_blank"
          rel="noopener noreferrer"
          className={`btn mt-12 flex transform flex-row-reverse gap-2 bg-[#FF9400] !px-6 !py-3 !text-sm !font-bold uppercase transition-all hover:scale-105 hover:shadow-lg hover:shadow-[#FF9400]/30 sm:mt-20 sm:!px-10 sm:text-base md:hidden md:!px-20 ${
            isDesktop
              ? `delay-100 duration-[1000ms] ease-out ${
                  showButtons
                    ? "translate-y-0 opacity-100"
                    : "translate-y-4 opacity-0"
                }`
              : "translate-y-0 opacity-100"
          }`}
          style={{ textShadow: "1px 3px 3px rgba(0, 0, 0, 0.5)" }}
        >
          <SmartImage
            src="/lock.png"
            alt="Lock icon"
            width={20}
            height={20}
            className="mr-2 inline-block"
            loadingStrategy="lazy"
            imageType="icon"
            enableBlur={true}
          />
          Start 7 day free trial
        </a>
        <div
          className={`mt-12 w-full transform transition-all sm:mt-32 ${
            isDesktop
              ? `delay-[1400ms] duration-[1000ms] ease-out ${
                  isLoaded
                    ? "translate-y-0 opacity-100"
                    : "translate-y-8 opacity-0"
                }`
              : "translate-y-0 opacity-100"
          }`}
        >
          <div className="-mx-8 sm:mx-0">
            <LogoSlider />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;
