"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, registerGsap } from "@/lib/gsap";
import { IconShield, IconCheck } from "@/components/icons/MedicalIcons";

const PILLARS = [
  "Privacidad estrictamente confidencial",
  "Comunicación honesta antes, durante y después",
  "Protocolos quirúrgicos con altos estándares",
  "Atención cercana y empática en cada consulta",
];

export function ParallaxBanner() {
  const root = useRef<HTMLDivElement | null>(null);
  const bgRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    registerGsap();
    const el = root.current;
    const bg = bgRef.current;
    const title = titleRef.current;
    if (!el || !bg || !title) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bg,
        { yPercent: -12, scale: 1.08 },
        {
          yPercent: 12,
          scale: 1.08,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        },
      );

      gsap.fromTo(
        title.children,
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 75%",
            once: true,
          },
        },
      );
    }, el);

    return () => {
      ctx.revert();
      ScrollTrigger.refresh();
    };
  }, []);

  return (
    <section
      ref={root}
      className="relative w-full overflow-hidden"
      aria-labelledby="parallax-title"
    >
      <div
        ref={bgRef}
        className="absolute inset-0 will-change-transform"
        aria-hidden
      >
        <div className="absolute inset-0 bg-gradient-to-br from-[#0F2647] via-[#1E4E85] to-[#2F7ED0]" />
        <div
          className="absolute inset-0 opacity-50 mix-blend-overlay"
          style={{
            backgroundImage:
              "radial-gradient(60% 50% at 80% 20%, rgba(72,187,244,0.45) 0%, rgba(15,38,71,0) 60%), radial-gradient(60% 60% at 10% 90%, rgba(72,187,244,0.25) 0%, rgba(15,38,71,0) 60%)",
          }}
        />
        <div
          className="absolute inset-0 opacity-30 mix-blend-soft-light"
          style={{
            backgroundImage:
              "url('https://picsum.photos/seed/managua-medical-skyline/1800/900')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-[1400px] px-5 py-28 sm:px-8 md:py-40">
        <div ref={titleRef} className="max-w-3xl space-y-6 text-white">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/12 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#48BBF4] ring-1 ring-white/15">
            <IconShield className="size-3.5" />
            Pilares de la práctica
          </span>
          <h2
            id="parallax-title"
            className="text-balance text-[34px] font-extrabold leading-[1.05] tracking-tight text-white sm:text-[44px] md:text-[56px]"
          >
            Profesionalismo, ética y experiencia que se notan desde la primera consulta.
          </h2>
          <p className="max-w-2xl text-[15.5px] leading-relaxed text-white/85 sm:text-[17px]">
            La práctica de la Dra. Vera Cárcamo se sostiene en principios claros que orientan
            cada decisión clínica y cada acompañamiento al paciente.
          </p>
        </div>

        <ul className="relative mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pillar) => (
            <li
              key={pillar}
              className="flex items-start gap-3 rounded-2xl border border-white/15 bg-white/8 p-5 text-white backdrop-blur-md"
            >
              <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-white/15 text-[#48BBF4]">
                <IconCheck className="size-4" />
              </span>
              <span className="text-[14px] font-medium leading-snug">{pillar}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
