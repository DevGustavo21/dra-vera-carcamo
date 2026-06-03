"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { ScrollTrigger, registerGsap } from "@/lib/gsap";

/**
 * On every route change, jump to the top of the page instantly (unless the URL
 * targets an in-page anchor) and recalculate ScrollTrigger positions so the
 * scroll-reveal animations initialize from a clean state.
 */
export function RouteScrollReset() {
  const pathname = usePathname();

  useEffect(() => {
    registerGsap();

    const toTop = () =>
      window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });

    const hash = window.location.hash;
    if (hash && hash.length > 1) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView();
      }
    } else {
      toTop();
    }

    const raf = requestAnimationFrame(() => {
      // Recalculate trigger positions, then re-assert the top position because
      // a refresh can nudge the scroll while measuring.
      ScrollTrigger.refresh();
      if (!(hash && hash.length > 1)) {
        toTop();
      }
    });

    return () => cancelAnimationFrame(raf);
  }, [pathname]);

  return null;
}
