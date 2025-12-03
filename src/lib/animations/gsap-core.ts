"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TextPlugin } from "gsap/TextPlugin";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, TextPlugin);
}

export const DURATIONS = {
  fast: 0.3,
  normal: 0.6,
  slow: 1,
  slower: 1.5
} as const;

export const EASINGS = {
  smooth: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
  bounce: "cubic-bezier(0.68, -0.55, 0.265, 1.55)",
  elastic: "cubic-bezier(0.175, 0.885, 0.32, 1.275)",
  back: "cubic-bezier(0.175, 0.885, 0.32, 1.275)"
} as const;

export const ANIMATIONS = {
  fadeIn: {
    opacity: 0,
    y: 50,
    duration: DURATIONS.normal,
    ease: EASINGS.smooth
  },
  fadeInUp: {
    opacity: 0,
    y: 30,
    duration: DURATIONS.normal,
    ease: EASINGS.smooth
  },
  fadeInDown: {
    opacity: 0,
    y: -30,
    duration: DURATIONS.normal,
    ease: EASINGS.smooth
  },
  fadeInLeft: {
    opacity: 0,
    x: -30,
    duration: DURATIONS.normal,
    ease: EASINGS.smooth
  },
  fadeInRight: {
    opacity: 0,
    x: 30,
    duration: DURATIONS.normal,
    ease: EASINGS.smooth
  },
  scaleIn: {
    opacity: 0,
    scale: 0.9,
    duration: DURATIONS.normal,
    ease: EASINGS.back
  },
  slideUp: {
    y: "100%",
    duration: DURATIONS.normal,
    ease: EASINGS.smooth
  },
  wave: {
    y: -15,
    duration: 3,
    ease: "sine.inOut",
    repeat: -1,
    yoyo: true
  },
  float: {
    y: -10,
    duration: 2,
    ease: "sine.inOut",
    repeat: -1,
    yoyo: true
  },
  rotate: {
    rotation: 360,
    duration: 10,
    ease: "none",
    repeat: -1
  }
} as const;

export class GSAPAnimation {
  private ctx: gsap.Context | null = null;

  constructor(scope?: Element | string) {
    if (typeof window !== "undefined") {
      this.ctx = gsap.context(() => {}, scope);
    }
  }

  to(target: gsap.TweenTarget, vars: gsap.TweenVars) {
    if (!this.ctx) return null;
    return this.ctx.add(() => gsap.to(target, vars));
  }

  from(target: gsap.TweenTarget, vars: gsap.TweenVars) {
    if (!this.ctx) return null;
    return this.ctx.add(() => gsap.from(target, vars));
  }

  fromTo(
  target: gsap.TweenTarget,
  fromVars: gsap.TweenVars,
  toVars: gsap.TweenVars)
  {
    if (!this.ctx) return null;
    return this.ctx.add(() => gsap.fromTo(target, fromVars, toVars));
  }

  timeline(vars?: gsap.TimelineVars) {
    if (!this.ctx) return null;
    return this.ctx.add(() => gsap.timeline(vars));
  }

  cleanup() {
    if (this.ctx) {
      this.ctx.revert();
      this.ctx = null;
    }
  }
}

export { gsap, ScrollTrigger, TextPlugin };