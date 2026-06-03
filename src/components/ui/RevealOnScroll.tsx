"use client";

import { createElement, useEffect, useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, registerGsap } from "@/lib/gsap";

type RevealTag = "div" | "section" | "article" | "ul" | "li";

interface RevealOnScrollProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: RevealTag;
  stagger?: boolean;
  staggerSelector?: string;
}

export function RevealOnScroll({
  children,
  delay = 0,
  y = 28,
  className,
  as = "div",
  stagger = false,
  staggerSelector = "[data-reveal-child]",
}: RevealOnScrollProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    registerGsap();
    const el = ref.current;
    if (!el) return;
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      if (stagger) {
        const items = gsap.utils.toArray<HTMLElement>(staggerSelector, el);
        gsap.fromTo(
          items,
          { y, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            delay,
            ease: "power3.out",
            stagger: 0.08,
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              once: true,
            },
          },
        );
      } else {
        gsap.fromTo(
          el,
          { y, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            delay,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              once: true,
            },
          },
        );
      }
    }, el);

    return () => {
      ctx.revert();
      ScrollTrigger.refresh();
    };
  }, [delay, y, stagger, staggerSelector]);

  return createElement(as, { ref, className }, children);
}
