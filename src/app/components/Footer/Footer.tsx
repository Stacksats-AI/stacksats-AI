"use client";

import React, { useState, useEffect, useRef } from "react";
import SmartImage from "../SmartImage/SmartImage";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { navigateToAlertsWithLoadingBrowser } from "../PWANavigation/PWANavigation";
import { useLoading } from "../LoadingProvider";
import { gsap } from "gsap";


function NodeStatusIndicator({
  children,
  delay = 0



}: {children: React.ReactNode;delay?: number;}) {
  const indicatorRef = useRef<HTMLDivElement>(null);
  const pulseRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [isPWA, setIsPWA] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {

    const checkDevice = () => {
      if (typeof window !== "undefined") {
        setIsMobile(window.innerWidth < 768);
        setPrefersReducedMotion(
          window.matchMedia("(prefers-reduced-motion: reduce)").matches
        );

        const isStandalone = window.matchMedia(
          "(display-mode: standalone)"
        ).matches;
        const isInWebAppiOS =
        (window.navigator as unknown as {standalone?: boolean;}).
        standalone === true;
        setIsPWA(isStandalone || isInWebAppiOS);
      }
    };

    checkDevice();
    window.addEventListener("resize", checkDevice, { passive: true });
    return () => window.removeEventListener("resize", checkDevice);
  }, []);

  useEffect(() => {
    if (!indicatorRef.current || !pulseRef.current) return;


    if (prefersReducedMotion || isPWA) {
      gsap.set(indicatorRef.current, {
        scale: 1,
        boxShadow: "0 0 8px rgba(13, 255, 0, 0.4)"
      });
      gsap.set(pulseRef.current, { opacity: 0 });
      return;
    }


    const ctx = gsap.context(() => {

      const duration = isMobile ? 2.5 : 1.8;
      const scale = isMobile ? 1.08 : 1.15;

      const breathingTl = gsap.timeline({
        repeat: -1,
        delay: delay,
        ease: "sine.inOut"
      });

      breathingTl.
      to(indicatorRef.current, {
        scale: scale,
        duration: duration,
        ease: "sine.inOut"
      }).
      to(indicatorRef.current, {
        scale: 1,
        duration: duration,
        ease: "sine.inOut"
      });


      if (!isMobile) {
        const pulseAnimation = gsap.timeline({
          repeat: -1,
          repeatDelay: 3,
          delay: delay + 0.5
        });

        pulseAnimation.
        set(pulseRef.current, {
          scale: 1,
          opacity: 0.4,
          filter: "blur(0px)"
        }).
        to(pulseRef.current, {
          scale: 2.5,
          opacity: 0,
          filter: "blur(1px)",
          duration: 1.8,
          ease: "power2.out"
        });
      } else {

        gsap.set(pulseRef.current, { opacity: 0 });
      }


      gsap.set(indicatorRef.current, {
        boxShadow: "0 0 8px rgba(13, 255, 0, 0.4)"
      });

      if (!isMobile) {
        gsap.to(indicatorRef.current, {
          boxShadow: "0 0 12px rgba(13, 255, 0, 0.6)",
          duration: 2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: delay
        });
      }
    });

    return () => ctx.revert();
  }, [delay, isMobile, prefersReducedMotion, isPWA]);

  return (
    <span className="flex items-center gap-2">
      <div className="relative flex h-4 w-4 items-center justify-center">
        
        <div
          ref={pulseRef}
          className="absolute h-2 w-2 rounded-full border border-green-400"
          style={{ backgroundColor: "rgba(13, 255, 0, 0.3)" }} />

        
        <div
          ref={indicatorRef}
          className="relative z-10 h-2 w-2 rounded-full transition-all duration-300"
          style={{ backgroundColor: "#0DFF00" }} />

      </div>
      {children}
    </span>);

}


function CopyableBitcoinAddress() {
  const [copied, setCopied] = useState(false);
  const btcAddress = "32QQKPzfjoiH2ZpP1jF9fx4bhNadUcyHx4";

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(btcAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy: ", err);
    }
  };

  return (
    <div className="relative inline-flex items-center">
      <button
        onClick={copyToClipboard}
        className="group flex cursor-pointer items-center transition-all duration-300 hover:text-[#E18B2C]"
        aria-label="Copy Bitcoin address">

        <span className="mr-2">{btcAddress}</span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-4 w-4 opacity-60 transition-opacity duration-200 group-hover:opacity-100"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor">

          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />

        </svg>
        <span
          className={`bg-background-secondary border-border absolute -top-8 left-1/2 -translate-x-1/2 transform rounded border px-2 py-1 text-xs transition-all duration-300 ${
          copied ?
          "opacity-100" :
          "pointer-events-none opacity-0 group-hover:opacity-100"}`
          }>

          {copied ? "Copied!" : "Click to copy"}
        </span>
      </button>
    </div>);

}

function Footer() {
  const router = useRouter();
  const { startLoading, stopLoading } = useLoading();

  const handleAlertsClick = (e: React.MouseEvent) => {
    e.preventDefault();
    navigateToAlertsWithLoadingBrowser(router, startLoading, stopLoading);
  };

  return (
    <footer className="bg-background-secondary text-secondary-foreground w-full">
      <div className="border-border w-full border-b-2">
        <div className="container mx-auto flex items-end justify-between py-6">
          <div className="flex items-end">
            <SmartImage
              src="/favicon.svg"
              alt="StackSats Logo"
              width={60}
              height={60}
              loadingStrategy="lazy"
              imageType="logo"
              className="inline-block h-12 w-12 sm:h-16 sm:w-16 md:h-12 md:w-12 lg:h-20 lg:w-20" />

            <div>
              <span className="flex pl-3 text-2xl font-semibold md:hidden">
                StackSats
              </span>
              
            </div>
          </div>
          <div className="hidden items-center justify-between gap-8 text-sm font-semibold md:flex lg:gap-16">
            <span>Nodes running:</span>
            <NodeStatusIndicator delay={0}>Bitcoin</NodeStatusIndicator>
            <NodeStatusIndicator delay={0.3}>Ethereum</NodeStatusIndicator>
            <NodeStatusIndicator delay={0.6}>Solana</NodeStatusIndicator>
          </div>
        </div>
      </div>
      <div className="container hidden w-full pb-16 md:flex">
        <div className="flex w-full flex-col items-baseline gap-10 py-4">
          <div className="flex gap-3">
            <Link
              href="#"
              className="flex h-10 w-10 items-center justify-center transition-colors duration-300 hover:text-[#E18B2C]"
              aria-label="YouTube">

              <svg
                className="h-8 w-8 text-white transition-colors duration-300 hover:text-[#E18B2C]"
                viewBox="0 0 24 24"
                fill="currentColor">

                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
            </Link>
            <Link
              href="#"
              className="flex h-10 w-10 items-center justify-center transition-colors duration-300 hover:text-[#E18B2C]"
              aria-label="Discord">

              <svg
                className="h-8 w-8 text-white transition-colors duration-300 hover:text-[#E18B2C]"
                viewBox="0 0 24 24"
                fill="currentColor">

                <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.191.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
              </svg>
            </Link>
            <Link
              href="#"
              className="flex h-10 w-10 items-center justify-center transition-colors duration-300 hover:text-[#E18B2C]"
              aria-label="Twitter">

              <svg
                className="h-8 w-8 text-white transition-colors duration-300 hover:text-[#E18B2C]"
                viewBox="0 0 24 24"
                fill="currentColor">

                <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
              </svg>
            </Link>
          </div>
          <div className="flex flex-col gap-1 text-sm text-[#C2C2C2]">
            <span className="font-semibold">
              © {new Date().getFullYear()} StackSats B.V.
            </span>
            <span>Company Registration No.: 91239745</span>
          </div>

          <div className="flex flex-col lg:flex-row">
            <span className="text-sm font-semibold text-[#C2C2C2]">
              Support our mission with a BTC donation:{" "}
              <CopyableBitcoinAddress />
            </span>
          </div>
        </div>
        <div className="mt-16 flex gap-16 py-4">
          <div className="flex flex-col gap-2">
            <h3 className="font-semibold text-white">Service</h3>
            <div className="flex flex-col gap-1 text-sm">
              <button
                onClick={handleAlertsClick}
                className="group relative inline-block w-fit cursor-pointer text-left transition-colors duration-300 hover:text-[#E18B2C]">

                <span>Alerts</span>
                <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-[#E18B2C] transition-all duration-300 group-hover:w-full"></span>
              </button>
              <Link
                href="/pricing"
                className="group relative inline-block w-fit transition-colors duration-300 hover:text-[#E18B2C]">

                <span>Pricing</span>
                <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-[#E18B2C] transition-all duration-300 group-hover:w-full"></span>
              </Link>
              <Link
                href="/contact"
                className="group relative inline-block w-fit transition-colors duration-300 hover:text-[#E18B2C]">

                <span>Contact</span>
                <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-[#E18B2C] transition-all duration-300 group-hover:w-full"></span>
              </Link>
            </div>
          </div>
          <div className="flex flex-col gap-2 whitespace-nowrap">
            <h3 className="font-semibold text-white">Legal</h3>
            <div className="flex flex-col gap-1 text-sm">
              <Link
                href="/cookie-policy"
                className="group relative inline-block w-fit transition-colors duration-300 hover:text-[#E18B2C]">

                <span>Cookies</span>
                <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-[#E18B2C] transition-all duration-300 group-hover:w-full"></span>
              </Link>
              <Link
                href="/disclaimer"
                className="group relative inline-block w-fit transition-colors duration-300 hover:text-[#E18B2C]">

                <span>Disclaimer</span>
                <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-[#E18B2C] transition-all duration-300 group-hover:w-full"></span>
              </Link>
              <Link
                href="/privacy-policy"
                className="group relative inline-block w-fit transition-colors duration-300 hover:text-[#E18B2C]">

                <span>Privacy policy</span>
                <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-[#E18B2C] transition-all duration-300 group-hover:w-full"></span>
              </Link>
              <Link
                href="/terms-of-service"
                className="group relative inline-block w-fit transition-colors duration-300 hover:text-[#E18B2C]">

                <span>Terms of service</span>
                <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-[#E18B2C] transition-all duration-300 group-hover:w-full"></span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="container flex flex-col gap-6 py-6 pb-12 sm:gap-8 sm:py-10 md:hidden">
        <div className="flex gap-6 sm:gap-10 md:hidden">
          <Link
            href="#"
            className="flex h-10 w-10 items-center justify-center transition-colors duration-300 hover:text-[#E18B2C]"
            aria-label="YouTube">

            <svg
              className="h-8 w-8 text-white transition-colors duration-300 hover:text-[#E18B2C]"
              viewBox="0 0 24 24"
              fill="currentColor">

              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
            </svg>
          </Link>
          <Link
            href="#"
            className="flex h-10 w-10 items-center justify-center transition-colors duration-300 hover:text-[#E18B2C]"
            aria-label="Discord">

            <svg
              className="h-8 w-8 text-white transition-colors duration-300 hover:text-[#E18B2C]"
              viewBox="0 0 24 24"
              fill="currentColor">

              <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.191.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
            </svg>
          </Link>
          <Link
            href="#"
            className="flex h-10 w-10 items-center justify-center transition-colors duration-300 hover:text-[#E18B2C]"
            aria-label="Twitter">

            <svg
              className="h-8 w-8 text-white transition-colors duration-300 hover:text-[#E18B2C]"
              viewBox="0 0 24 24"
              fill="currentColor">

              <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
            </svg>
          </Link>
        </div>
        <div className="flex flex-col gap-4 pr-10 text-sm font-semibold sm:flex-row md:hidden lg:gap-16">
          <span className="">Nodes running:</span>
          <div className="flex flex-row gap-6">
            <NodeStatusIndicator delay={0}>Bitcoin</NodeStatusIndicator>
            <NodeStatusIndicator delay={0.3}>Ethereum</NodeStatusIndicator>
            <NodeStatusIndicator delay={0.6}>Solana</NodeStatusIndicator>
          </div>
        </div>
        <div className="flex flex-col gap-8 pt-4 sm:flex-row sm:gap-16">
          <div className="flex flex-col gap-2">
            <h3 className="font-semibold text-white">Service</h3>
            <div className="flex flex-col gap-1 text-sm">
              <button
                onClick={handleAlertsClick}
                className="group relative inline-block w-fit cursor-pointer text-left transition-colors duration-300 hover:text-[#E18B2C]">

                <span>Alerts</span>
                <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-[#E18B2C] transition-all duration-300 group-hover:w-full"></span>
              </button>
              <Link
                href="/pricing"
                className="group relative inline-block w-fit transition-colors duration-300 hover:text-[#E18B2C]">

                <span>Pricing</span>
                <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-[#E18B2C] transition-all duration-300 group-hover:w-full"></span>
              </Link>
              <Link
                href="/contact"
                className="group relative inline-block w-fit transition-colors duration-300 hover:text-[#E18B2C]">

                <span>Contact</span>
                <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-[#E18B2C] transition-all duration-300 group-hover:w-full"></span>
              </Link>
            </div>
          </div>
          <div className="flex flex-col gap-2 whitespace-nowrap">
            <h3 className="font-semibold text-white">Legal</h3>
            <div className="flex flex-col gap-1 text-sm">
              <Link
                href="/cookie-policy"
                className="group relative inline-block w-fit transition-colors duration-300 hover:text-[#E18B2C]">

                <span>Cookies</span>
                <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-[#E18B2C] transition-all duration-300 group-hover:w-full"></span>
              </Link>
              <Link
                href="/disclaimer"
                className="group relative inline-block w-fit transition-colors duration-300 hover:text-[#E18B2C]">

                <span>Disclaimer</span>
                <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-[#E18B2C] transition-all duration-300 group-hover:w-full"></span>
              </Link>
              <Link
                href="/privacy-policy"
                className="group relative inline-block w-fit transition-colors duration-300 hover:text-[#E18B2C]">

                <span>Privacy policy</span>
                <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-[#E18B2C] transition-all duration-300 group-hover:w-full"></span>
              </Link>
              <Link
                href="/terms-of-service"
                className="group relative inline-block w-fit transition-colors duration-300 hover:text-[#E18B2C]">

                <span>Terms of service</span>
                <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-[#E18B2C] transition-all duration-300 group-hover:w-full"></span>
              </Link>
            </div>
          </div>
        </div>
        <div className="flex flex-col pt-6 text-[#C2C2C2]">
          <span className="text-sm font-semibold">
            © {new Date().getFullYear()} StackSats B.V.
          </span>
          <span>Company Registration No: 91239745</span>
          <span className="pt-6 text-sm font-semibold">
            Support our mission with a BTC donation:
            <CopyableBitcoinAddress />
          </span>
        </div>
      </div>
    </footer>);

}

export default Footer;