"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import SmartImage from "../SmartImage/SmartImage";
import AppleAppModal from "../AppleAppModal/AppleAppModal";

const whales = [
  {
    src: "/whale-1-2.svg",
    bubble: "/whale-bubble-1.svg",
    position:
      "top-[20%] 3xl:top-[20%] -left-[15%] md:-left-[30%]   lg:top-[30%] lg:left-[5%] 3xl:left-[3%] 3xl:top-[28%]",
    size: { mobile: 200, tablet: 300, desktop: 200 },
    bubbleSize: { mobile: 30, tablet: 40, desktop: 50 },
    responsiveClasses: "sm:w-4/8 lg:w-2/8 h-full",
    customClassName: "opacity-40 rotate-20",
    bubblePos: "top-[25%] left-[18%] lg:left-[20%] ",
    scale: "scale-95 md:scale-80 lg:scale-180",
    visibility: "hidden md:block",
    bubbleVisibility: "hidden md:block",
  },
  {
    src: "/whale-2.svg",
    bubble: "/whale-bubble-2.svg",
    position:
      "-top-[18%]  sm:-top-[10%] -right-[55%] lg:top-[4%] sm:-right-[15%] md:-right-[15%]  lg:right-[5%] ",
    size: { mobile: 200, tablet: 300, desktop: 400 },
    bubbleSize: { mobile: 25, tablet: 35, desktop: 45 },
    responsiveClasses: "w-full h-full",
    bubblePos:
      "top-[15%] right-[16%] sm:top-[20%] sm:right-[10%] lg:top-[10%] 2xl:right-[12%] 3xl:right-[8%]",
    scale: "scale-40 sm:scale-75 lg:scale-175",
    visibility: "block",
    bubbleVisibility: "block",
  },
  {
    src: "/whale-3.png",
    bubble: "/whale-bubble-2.svg",
    position:
      "bottom-[5%] sm:bottom-[20%] lg:bottom-[5%] -left-[15%] sm:left-[15%] md:left-[20%] lg:left-[0%] 3xl:left-[0%] 3xl:bottom-[0%]",
    size: { mobile: 250, tablet: 225, desktop: 300 },
    bubbleSize: { mobile: 20, tablet: 38, desktop: 48 },
    responsiveClasses: "w-fit h-[400px] lg:h-[450px] 3xl:h-[550px]",
    bubblePos:
      " left-[5%] sm:left-[8%] md:left-[15%] lg:left-[6%] bottom-[3%] 3xl:left-[5%] 3xl:bottom-[28%] sm:bottom-[20%] lg:bottom-[100px]",
    scale: "scale-100 sm:scale-110 md:scale-100 lg:scale-110",
    visibility: "hidden md:block",
    bubbleVisibility: "hidden",
  },
  {
    src: "/whale-4.svg",
    bubble: "/whale-bubble-3.svg",
    position:
      "right-0 sm:-right-[20%] sm:bottom-[0%] md:-bottom-[25%] lg:-right-[10%] lg:bottom-[0px] 2xl:right-0  bottom-[10%] 3xl:right-0 3xl:-bottom-[5%]",
    size: { mobile: 200, tablet: 300, desktop: 400 },
    bubbleSize: { mobile: 35, tablet: 45, desktop: 50 },
    responsiveClasses: "w-full h-full",
    bubblePos:
      "right-[19%] lg:right-[25%] bottom-[32%] lg:bottom-[300px] 3xl:right-[13%] 3xl:bottom-[31%]",
    scale: "md:scale-80 lg:scale-200",
    visibility: "hidden md:block",
    bubbleVisibility: "hidden md:block",
  },
];

const AnimatedWhale: React.FC<{
  whale: (typeof whales)[0];
  index: number;
  isSectionVisible: boolean;
}> = ({ whale, index, isSectionVisible }) => {
  const whaleRef = useRef<HTMLDivElement>(null);
  const bubbleRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<{ kill: () => void } | null>(null);
  const gsapRef = useRef<typeof import("gsap").gsap | null>(null);
  const [bubbleSize, setBubbleSize] = useState(whale.bubbleSize?.desktop || 50);
  const [isDesktop, setIsDesktop] = useState(true);
  const [isReducedMotion, setIsReducedMotion] = useState(false);
  const [isGsapReady, setIsGsapReady] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    const isMobileDevice = /iPad|iPhone|iPod|Android/.test(navigator.userAgent);
    if (isMobileDevice) {
      setIsReducedMotion(true);
      setIsGsapReady(false);
      return;
    }

    const checkReducedMotion = () => {
      if (typeof window !== "undefined" && window.matchMedia) {
        setIsReducedMotion(
          window.matchMedia("(prefers-reduced-motion: reduce)").matches
        );
      }
    };

    checkReducedMotion();

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleChange = () => checkReducedMotion();

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener("change", handleChange);
      return () => mediaQuery.removeEventListener("change", handleChange);
    }
  }, []);

  useEffect(() => {
    const isMobileDevice = /iPad|iPhone|iPod|Android/.test(navigator.userAgent);
    if (isReducedMotion || isMobileDevice || !isSectionVisible) {
      setIsGsapReady(false);
      return;
    }

    let cancelled = false;

    const schedule = (fn: () => void) => {
      if (typeof window.requestIdleCallback === "function") {
        window.requestIdleCallback(() => fn());
      } else {
        setTimeout(fn, 250);
      }
    };

    schedule(async () => {
      if (cancelled) return;
      try {
        const { gsap } = await import("gsap");
        if (cancelled) return;
        gsapRef.current = gsap;
        const isMobile =
          typeof window !== "undefined" && window.innerWidth < 768;
        gsap.ticker.fps(isMobile ? 30 : 60);
        gsap.defaults({ duration: 0.8 });
        setIsGsapReady(true);
      } catch {
        setIsGsapReady(false);
      }
    });

    return () => {
      cancelled = true;
      if (gsapRef.current) {
        gsapRef.current.killTweensOf("*");
      }
    };
  }, [isReducedMotion, isSectionVisible]);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (!isHydrated) return;

    let timeoutId: NodeJS.Timeout;

    const updateBubbleSize = () => {
      if (typeof window !== "undefined") {
        const isDesktopSize = window.innerWidth >= 768;
        setIsDesktop(isDesktopSize);

        const prefersReducedMotion = window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;
        setIsReducedMotion(prefersReducedMotion);

        if (window.innerWidth < 640) {
          setBubbleSize(whale.bubbleSize?.mobile || 50);
        } else if (window.innerWidth < 1024) {
          setBubbleSize(whale.bubbleSize?.tablet || 50);
        } else {
          setBubbleSize(whale.bubbleSize?.desktop || 50);
        }
      }
    };

    const throttledResize = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(updateBubbleSize, 250);
    };

    updateBubbleSize();
    window.addEventListener("resize", throttledResize, { passive: true });

    return () => {
      window.removeEventListener("resize", throttledResize);
      clearTimeout(timeoutId);
    };
  }, [whale.bubbleSize, isHydrated]);

  useEffect(() => {
    if (
      !whaleRef.current ||
      !bubbleRef.current ||
      !gsapRef.current ||
      !isGsapReady
    )
      return;

    if (isReducedMotion) return;

    const gsap = gsapRef.current;

    requestAnimationFrame(() => {
      const ctx = gsap.context(() => {
        gsap.set([whaleRef.current, bubbleRef.current], {
          opacity: 0,
          scale: 0.5,
          rotation: index % 2 === 0 ? 15 : -15,
        });

        const duration = isDesktop ? 0.3 : 0.2;
        const delay = 0;

        gsap.to(whaleRef.current, {
          opacity: 1,
          scale: 1,
          rotation: 0,
          duration: duration,
          delay: delay,
          ease: "back.out(1.7)",
        });

        gsap.to(bubbleRef.current, {
          opacity: 1,
          scale: 1,
          rotation: 0,
          duration: duration * 0.7,
          delay: 0.1,
          ease: "bounce.out",
        });

        if (isDesktop && window.innerWidth >= 1024) {
          animationRef.current = gsap.to(bubbleRef.current, {
            y: -20,
            duration: 2.5 + index * 0.3,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: 0.5,
          });
        }
      });

      return () => {
        ctx.revert();
        if (animationRef.current) {
          animationRef.current.kill();
          animationRef.current = null;
        }
      };
    });
  }, [index, isDesktop, isReducedMotion, isGsapReady]);

  const handleHover = (isHovering: boolean) => {
    if (
      !whaleRef.current ||
      !bubbleRef.current ||
      !isDesktop ||
      isReducedMotion ||
      !gsapRef.current
    )
      return;

    const gsap = gsapRef.current;

    requestAnimationFrame(() => {
      gsap.to(whaleRef.current, {
        scale: isHovering ? 1.05 : 1,
        rotation: isHovering ? (index % 2 === 0 ? 3 : -3) : 0,
        duration: 0.3,
        ease: "power2.out",
        overwrite: "auto",
      });

      if (window.innerWidth >= 1024) {
        gsap.to(bubbleRef.current, {
          scale: isHovering ? 1.2 : 1,
          y: isHovering ? -20 : 0,
          duration: 0.3,
          ease: "power2.out",
          overwrite: "auto",
        });
      }
    });
  };

  return (
    <>
      <div
        ref={whaleRef}
        className={`absolute ${whale.position} ${whale.visibility} ${isDesktop ? "group cursor-pointer" : ""} opacity-0 transition-all duration-300`}
        onMouseEnter={isDesktop ? () => handleHover(true) : undefined}
        onMouseLeave={isDesktop ? () => handleHover(false) : undefined}
      >
        <Image
          src={whale.src}
          alt={`Whale ${index + 1}`}
          width={whale.src.endsWith(".png") ? 300 : 250}
          height={whale.src.endsWith(".png") ? 225 : 170}
          className={`${whale.responsiveClasses || ""} ${whale.customClassName || ""} ${whale.scale || ""} transition-all duration-300 ${isDesktop ? "hover:drop-shadow-2xl" : ""}`}
          style={
            whale.src === "/whale-1-2.svg" ? { transform: "scaleX(-1)" } : {}
          }
          draggable={false}
          priority={false}
          loading="lazy"
          quality={whale.src.endsWith(".png") ? 30 : 80}
        />
      </div>

      <div
        ref={bubbleRef}
        className={`absolute ${whale.bubblePos} ${whale.bubbleVisibility} pointer-events-none opacity-0`}
      >
        <Image
          src={whale.bubble}
          alt={`Bubble ${index + 1}`}
          width={bubbleSize}
          height={bubbleSize}
          className="drop-shadow-lg transition-all duration-300"
          draggable={false}
          priority={false}
          loading="lazy"
          quality={80}
        />
      </div>
    </>
  );
};

const WaveAlert = () => {
  const [isIOS, setIsIOS] = useState(false);

  useEffect(() => {
    setIsIOS(/iPad|iPhone|iPod/.test(navigator.userAgent));
  }, []);

  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef1 = useRef<HTMLSpanElement>(null);
  const subtitleRef2 = useRef<HTMLSpanElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const floatingAnimationRef = useRef<{ kill: () => void } | null>(null);
  const mainTimelineRef = useRef<{ kill: () => void } | null>(null);
  const mainGsapRef = useRef<typeof import("gsap").gsap | null>(null);

  const [isAppleModalOpen, setIsAppleModalOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isMainGsapReady, setIsMainGsapReady] = useState(false);
  const [isMainHydrated, setIsMainHydrated] = useState(false);

  useEffect(() => {
    if (isIOS) {
      setIsMainGsapReady(false);

      if (titleRef.current) titleRef.current.style.opacity = "1";
      if (subtitleRef1.current) subtitleRef1.current.style.opacity = "1";
      if (subtitleRef2.current) subtitleRef2.current.style.opacity = "1";
      if (imageRef.current) imageRef.current.style.opacity = "1";
      if (buttonsRef.current) {
        Array.from(buttonsRef.current.children).forEach((child: Element) => {
          (child as HTMLElement).style.opacity = "1";
        });
      }
      return;
    }

    (async () => {
      try {
        const { gsap } = await import("gsap");
        mainGsapRef.current = gsap;

        const isLowEnd = navigator.hardwareConcurrency <= 2;

        if (isLowEnd) {
          gsap.ticker.fps(30);
          gsap.defaults({
            duration: 0.6,
          });
        } else {
          gsap.ticker.fps(60);
          gsap.defaults({ duration: 0.8 });
        }

        setIsMainGsapReady(true);
      } catch (error) {
        // noop
      }
    })();
  }, [isIOS]);

  useEffect(() => {
    setIsMainHydrated(true);
  }, []);

  useEffect(() => {
    if (!isMainHydrated) return;

    let timeoutId: NodeJS.Timeout;

    const checkDevice = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        setIsMobile(window.innerWidth < 768);
        setPrefersReducedMotion(
          window.matchMedia("(prefers-reduced-motion: reduce)").matches
        );
      }, 200);
    };

    checkDevice();
    window.addEventListener("resize", checkDevice, { passive: true });

    return () => {
      window.removeEventListener("resize", checkDevice);
      clearTimeout(timeoutId);
    };
  }, [isMainHydrated]);

  const handleAppleClick = () => {
    setIsAppleModalOpen(true);
  };

  const handleAndroidClick = async () => {
    alert(
      'To install: Open browser menu > "Add to Home Screen" or "Install App"'
    );
  };

  useEffect(() => {
    if (!sectionRef.current || !mainGsapRef.current || !isMainGsapReady) return;

    const gsap = mainGsapRef.current;

    if (prefersReducedMotion) {
      if (titleRef.current) gsap.set(titleRef.current, { opacity: 1 });
      if (subtitleRef1.current) gsap.set(subtitleRef1.current, { opacity: 1 });
      if (subtitleRef2.current) gsap.set(subtitleRef2.current, { opacity: 1 });
      if (imageRef.current) gsap.set(imageRef.current, { opacity: 1 });
      if (buttonsRef.current)
        gsap.set(buttonsRef.current.children, { opacity: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      mainTimelineRef.current = tl;

      const duration = 0.3;
      const stagger = 0.05;
      if (titleRef.current) {
        gsap.set(titleRef.current, {
          opacity: 0,
          y: 10,
          scale: 1,
        });
      }
      if (subtitleRef1.current) {
        gsap.set(subtitleRef1.current, { opacity: 0, y: 5 });
      }
      if (subtitleRef2.current) {
        gsap.set(subtitleRef2.current, { opacity: 0, y: 5 });
      }
      if (imageRef.current) {
        gsap.set(imageRef.current, {
          opacity: 0,
          scale: 1,
          y: 10,
        });
      }
      if (buttonsRef.current) {
        gsap.set(buttonsRef.current.children, {
          opacity: 0,
          y: 5,
          scale: 1,
        });
      }

      if (titleRef.current) {
        tl.to(titleRef.current, {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: duration,
          ease: "power2.out",
        });
      }

      if (subtitleRef1.current) {
        tl.to(
          subtitleRef1.current,
          {
            opacity: 1,
            y: 0,
            duration: duration,
            ease: "power2.out",
          },
          "-=0.2"
        );
      }

      if (subtitleRef2.current) {
        tl.to(
          subtitleRef2.current,
          {
            opacity: 1,
            y: 0,
            duration: duration,
            ease: "power2.out",
          },
          "-=0.15"
        );
      }

      if (imageRef.current) {
        tl.to(
          imageRef.current,
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: duration,
            ease: "power2.out",
          },
          "-=0.1"
        );

        if (!isMobile && window.innerWidth >= 1024) {
          tl.add(() => {
            floatingAnimationRef.current = gsap.to(imageRef.current, {
              y: -3,
              duration: 3,
              ease: "sine.inOut",
              repeat: -1,
              yoyo: true,
            });
          });
        }
      }

      if (buttonsRef.current) {
        const buttons = buttonsRef.current.children;
        tl.to(
          buttons,
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: duration,
            stagger: stagger,
            ease: "power2.out",
          },
          "-=0.1"
        );
      }
    });

    return () => {
      ctx.revert();
      if (floatingAnimationRef.current) {
        floatingAnimationRef.current.kill();
        floatingAnimationRef.current = null;
      }
      if (mainTimelineRef.current) {
        mainTimelineRef.current.kill();
        mainTimelineRef.current = null;
      }
    };
  }, [isMobile, prefersReducedMotion, isMainGsapReady]);

  return (
    <section
      ref={sectionRef}
      className="bg-background-secondary relative z-20 flex h-[135svh] items-start justify-center overflow-hidden pt-12 sm:h-[170vh] sm:pt-16 2xl:h-[1250px]"
    >
      <div className="pointer-events-none absolute inset-0">
        {whales.map((whale, index) => (
          <AnimatedWhale
            key={index}
            whale={whale}
            index={index}
            isSectionVisible={isMainGsapReady}
          />
        ))}
      </div>

      <div className="relative z-10 container flex w-full flex-col items-center justify-center gap-8 lg:gap-12">
        <div className="flex flex-col items-center justify-center gap-4">
          <h3
            ref={titleRef}
            className="text-3xl font-bold opacity-0 sm:text-5xl lg:text-7xl"
          >
            Catch the wave
          </h3>

          <span
            ref={subtitleRef1}
            className="3xl:text-3xl text-center text-xs font-semibold opacity-0 sm:text-lg lg:text-xl"
          >
            Get the signal before the market reacts, delivered instantly to your
            phone.
          </span>

          <span
            ref={subtitleRef2}
            className="3xl:text-3xl text-xs font-semibold opacity-0 sm:text-lg lg:text-xl"
          >
            Turn on notifications and stay ahead, always.
          </span>
        </div>

        <div className="relative top-[5px] flex items-center justify-center pb-60 sm:top-[20px] sm:h-3/4 sm:w-3/4 sm:pb-64">
          <div
            ref={imageRef}
            className="relative z-10 opacity-0"
            style={{
              transform: "scale3d(1, 1, 1)",
              filter: "drop-shadow(0 10px 25px rgba(0, 0, 0, 0.15))",
            }}
          >
            <SmartImage
              src="/pop-up-mobile.png"
              alt="Wave Alert"
              width={700}
              height={700}
              loadingStrategy="critical"
              imageType="icon"
              customQuality={85}
              sizes="(max-width: 640px) 75vw, (max-width: 1024px) 50vw, 700px"
              className="mx-auto h-6/8 w-6/8 select-none sm:h-[350px] sm:w-[350px] md:h-[600px] md:w-[600px] lg:h-[750px] lg:w-full"
              draggable={false}
              enableBlur={true}
            />
          </div>
        </div>

        <div className="absolute top-[85%] flex h-fit w-fit transform flex-col items-center justify-center gap-4 px-2 pb-4 transition-all duration-500 ease-in-out sm:top-[88%]">
          <div ref={buttonsRef} className="flex flex-col gap-4 sm:flex-row">
            <button
              onClick={handleAppleClick}
              className="group flex flex-1 transform cursor-pointer items-center justify-center gap-2 rounded-full bg-[#FF9400] px-3 py-2 text-center font-medium text-white shadow-md transition-all duration-300 ease-in-out hover:scale-105 hover:px-4 hover:shadow-lg hover:shadow-[#FF9400]/30 active:scale-[0.98]"
            >
              <SmartImage
                src="/apple-logo.svg"
                alt="Apple Logo"
                width={25}
                height={25}
                loadingStrategy="lazy"
                imageType="logo"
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
              className="group flex flex-1 transform cursor-pointer items-center justify-center gap-2 rounded-full bg-[#FF9400] px-3 py-2 text-center font-medium text-white shadow-md transition-all duration-300 ease-in-out hover:scale-105 hover:px-4 hover:shadow-lg hover:shadow-[#FF9400]/30 active:scale-[0.98]"
            >
              <SmartImage
                src="/android-logo.svg"
                alt="Android Logo"
                width={40}
                height={40}
                loadingStrategy="lazy"
                imageType="logo"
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

          <span className="text-sm font-semibold sm:text-xl">
            Missing something?{" "}
            <Link
              href="mailto:info@stacksats.ai"
              className="text-secondary inline-block transform pl-1 underline transition-all duration-300 ease-out hover:scale-105 active:scale-95"
            >
              Request it
            </Link>
          </span>
        </div>
      </div>

      <AppleAppModal
        isOpen={isAppleModalOpen}
        onClose={() => setIsAppleModalOpen(false)}
      />
    </section>
  );
};

export default WaveAlert;
