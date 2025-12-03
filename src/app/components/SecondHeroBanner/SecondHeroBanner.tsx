"use client";

import React, { ReactNode, useState, useEffect } from "react";
import SmartImage from "../SmartImage/SmartImage";
import Link from "next/link";

interface SecondHeroBannerProps {
  title: string;
  description: string | ReactNode;
  subtitle: string;
  additionalSubline?: string;
  buttonText: string;
  buttonHref: string;
  buttonColor?: string;
  buttonIcon?: string;
  heroImage: string;
  heroImageAlt?: string;
  backgroundColor?: string;
  textColor?: string;
  highlightStacksats?: boolean;
}

const SecondHeroBanner = ({
  title,
  description,
  subtitle,
  additionalSubline,
  buttonText,
  buttonHref,
  buttonColor = "#FF9400",
  buttonIcon = "/lock.png",
  heroImage,
  heroImageAlt = "Hero Image",
  backgroundColor = "bg-background-secondary",
  textColor = "text-white",
  highlightStacksats = false
}: SecondHeroBannerProps) => {
  const [isPWA, setIsPWA] = useState(false);

  useEffect(() => {

    if (typeof window !== "undefined") {
      const isStandalone = window.matchMedia(
        "(display-mode: standalone)"
      ).matches;
      const isInWebAppiOS =
      (window.navigator as unknown as {standalone?: boolean;}).standalone ===
      true;
      setIsPWA(isStandalone || isInWebAppiOS);
    }
  }, []);

  const renderSubtitle = () => {
    if (highlightStacksats && subtitle.includes("STACKSATS")) {
      const parts = subtitle.split("STACKSATS");
      return (
        <span className="text-lg">
          {parts[0]}
          <span className="text-foreground-secondary bg-background-secondary rounded px-2 py-1">
            STACKSATS
          </span>
        </span>);

    }
    return <span className="text-lg">{subtitle}</span>;
  };

  return (
    <section
      className={`${backgroundColor} relative -top-40 z-10 hidden h-[600px] items-center justify-center overflow-hidden lg:flex`}>

      <div className="pointer-events-none absolute inset-0" aria-hidden>
        
        {!isPWA ?
        <>
            
            <div
            className="3xl:scale-100 3xl:-right-[33%] 4xl:top-0 4xl:scale-140 4xl:-right-[39%] absolute top-[3%] -right-[30%] h-full w-full transform bg-center bg-no-repeat opacity-80 transition-opacity duration-500 ease-out lg:scale-130"
            style={{
              backgroundImage: "url('/hb-bg-1.svg')",
              backgroundSize: "cover"
            }} />


            
            <div
            className="3xl:scale-165 3xl:-right-[39%] 4xl:-right-[43%] absolute top-0 -right-[38%] h-full w-full rotate-2 transform bg-center bg-no-repeat opacity-80 transition-opacity duration-500 ease-out lg:scale-150"
            style={{
              backgroundImage: "url('/hb-bg-2.svg')",
              backgroundSize: "cover"
            }} />


            
            <div
            className="3xl:scale-160 3xl:-right-[25%] 4xl:-right-[30%] absolute top-[6%] -right-[36%] h-full w-full rotate-5 transform bg-center bg-no-repeat opacity-80 transition-opacity duration-500 ease-out lg:scale-155"
            style={{
              backgroundImage: "url('/second-herobanner-3.svg')",
              backgroundSize: "cover"
            }} />

          </> :


        <div
          className="absolute inset-0 h-full w-full"
          style={{
            background:
            "linear-gradient(135deg, rgba(0, 43, 78, 0.95) 0%, rgba(0, 43, 78, 1) 100%)"
          }} />

        }

        
      </div>

      <div className="relative top-16 z-10 container flex h-full w-full items-center justify-around gap-12">
        <div
          className={`flex w-3/8 flex-col items-start justify-center gap-4 text-left font-semibold ${textColor}`}>

          <h1 className="text-5xl">{title}</h1>
          <div className="text-lg">
            {typeof description === "string" ?
            <div style={{ whiteSpace: "pre-line" }}>{description}</div> :

            description
            }
          </div>
          {renderSubtitle()}
          {additionalSubline &&
          <div className="text-lg" style={{ whiteSpace: "pre-line" }}>
              {additionalSubline}
            </div>
          }
          <Link
            href={buttonHref}
            className="btn mt-6 hidden flex-row-reverse items-center justify-center gap-2 !px-6 !py-3 !text-xs !font-bold uppercase transition-all duration-300 ease-out hover:scale-105 hover:shadow-lg sm:mt-4 sm:!px-6 md:flex md:!px-6"
            style={{
              backgroundColor: buttonColor,
              textShadow: "1px 3px 3px rgba(0, 0, 0, 0.5)",
              boxShadow: `0 4px 8px ${buttonColor}30`
            }}>

            <SmartImage
              src={buttonIcon}
              alt="Button icon"
              width={20}
              height={20}
              className="mr-2 inline-block"
              loadingStrategy="lazy"
              imageType="icon" />

            {buttonText}
          </Link>
        </div>
        <div>
          <SmartImage
            src={heroImage}
            alt={heroImageAlt}
            width={800}
            height={800}
            className="h-[450px] w-[450px] object-contain"
            loadingStrategy="important"
            imageType="photo"
            unoptimized
            style={{ objectPosition: "center" }} />

        </div>
      </div>
    </section>);

};

export default SecondHeroBanner;