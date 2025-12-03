"use client";

import { useState, useEffect } from "react";
import SecondHeroBannerSafe from "./SecondHeroBanner/SecondHeroBannerSafe";

interface ConditionalHeroProps {
  title: string;
  description: string;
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


export default function ConditionalHero(props: ConditionalHeroProps) {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {

    const checkDesktop = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };

    checkDesktop();


    const handleResize = () => {
      checkDesktop();
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);


  if (!isDesktop) {
    return null;
  }

  return <SecondHeroBannerSafe {...props} />;
}