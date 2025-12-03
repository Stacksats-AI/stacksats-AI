"use client";

import { useEffect, useRef, MutableRefObject } from "react";
import { GSAPAnimation } from "./gsap-core";

export function useGSAP(
callback: (gsap: GSAPAnimation) => void,
dependencies: React.DependencyList = [])
{
  const ref = useRef<HTMLElement>(null);
  const animationRef = useRef<GSAPAnimation | null>(null);

  useEffect(() => {
    if (!ref.current) return;
    animationRef.current = new GSAPAnimation(ref.current);
    callback(animationRef.current);
    return () => {
      if (animationRef.current) {
        animationRef.current.cleanup();
        animationRef.current = null;
      }
    };

  }, [...dependencies, callback]);

  return ref;
}

export function useFadeIn(delay: number = 0) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    const animation = new GSAPAnimation(ref.current);

    animation.from(ref.current, {
      opacity: 0,
      y: 30,
      duration: 0.6,
      delay,
      ease: "cubic-bezier(0.25, 0.46, 0.45, 0.94)"
    });

    return () => animation.cleanup();
  }, [delay]);

  return ref;
}

export function useHoverAnimation(
hoverIn: gsap.TweenVars,
hoverOut: gsap.TweenVars)
{
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    const element = ref.current;
    const animation = new GSAPAnimation(element);

    const handleMouseEnter = () => {
      animation.to(element, { ...hoverIn, overwrite: true });
    };

    const handleMouseLeave = () => {
      animation.to(element, { ...hoverOut, overwrite: true });
    };

    element.addEventListener("mouseenter", handleMouseEnter);
    element.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      element.removeEventListener("mouseenter", handleMouseEnter);
      element.removeEventListener("mouseleave", handleMouseLeave);
      animation.cleanup();
    };
  }, [hoverIn, hoverOut]);

  return ref;
}

export function useMultipleRefs<T extends HTMLElement = HTMLElement>(
count: number)
: MutableRefObject<(T | null)[]> {
  const refs = useRef<(T | null)[]>([]);

  useEffect(() => {
    refs.current = Array(count).fill(null);
  }, [count]);

  return refs;
}