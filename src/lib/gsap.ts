"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TextPlugin } from "gsap/TextPlugin";

let registered = false;

export function registerGsap(): void {
  if (registered) return;
  if (typeof window === "undefined") return;
  gsap.registerPlugin(ScrollTrigger, TextPlugin);
  registered = true;
}

export { gsap, ScrollTrigger, TextPlugin };
