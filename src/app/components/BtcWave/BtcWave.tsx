"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { DURATIONS, EASINGS } from "@/lib/animations/gsap-core";

const BtcWave: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const waveRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const wave = waveRef.current;

    if (!section || !wave) return;


    const ctx = gsap.context(() => {

      gsap.fromTo(
        wave,
        {
          opacity: 0,
          scale: 1.05
        },
        {
          opacity: 1,
          scale: 1,
          duration: DURATIONS.slow,
          ease: EASINGS.smooth
        }
      );


      let hoverTween: gsap.core.Tween;

      const handleMouseEnter = () => {
        if (hoverTween) hoverTween.kill();
        hoverTween = gsap.to(wave, {
          scale: 1.01,
          filter: "brightness(1.05) saturate(1.05)",
          duration: DURATIONS.fast,
          ease: EASINGS.smooth
        });
      };

      const handleMouseLeave = () => {
        if (hoverTween) hoverTween.kill();
        hoverTween = gsap.to(wave, {
          scale: 1,
          filter: "brightness(1) saturate(1)",
          duration: DURATIONS.fast,
          ease: EASINGS.smooth
        });
      };

      section.addEventListener("mouseenter", handleMouseEnter);
      section.addEventListener("mouseleave", handleMouseLeave);

      return () => {
        section.removeEventListener("mouseenter", handleMouseEnter);
        section.removeEventListener("mouseleave", handleMouseLeave);
      };
    }, section);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="group from-background via-background 3xl:min-h-[160vh] relative mx-auto h-[50vh] w-full cursor-pointer overflow-hidden bg-gradient-to-br to-yellow-50/50 md:h-[100svh]"
      style={{ zIndex: 1 }}>

      
      <div
        ref={waveRef}
        className="absolute inset-0 -top-[25%] w-full transition-all duration-300 ease-out hover:brightness-105"
        style={{
          backgroundImage: "url('/btcwave.svg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          zIndex: -1
        }} />

    </section>);

};

export default BtcWave;