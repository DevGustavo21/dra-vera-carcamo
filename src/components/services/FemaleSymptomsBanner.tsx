"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, registerGsap } from "@/lib/gsap";
import {
  IconFlame,
  IconClock,
  IconMoon,
  IconDroplet,
  IconHeart,
  IconShield,
  IconArrowRight,
} from "@/components/icons/MedicalIcons";
import Link from "next/link";

interface Symptom {
  icon: typeof IconFlame;
  title: string;
  body: string;
}

const SYMPTOMS: ReadonlyArray<Symptom> = [
  {
    icon: IconFlame,
    title: "Ardor o dolor al orinar",
    body: "Molestia persistente que suele indicar infección urinaria, inflamación o irritación de la vía urinaria baja.",
  },
  {
    icon: IconClock,
    title: "Urgencia urinaria frecuente",
    body: "Necesidad repentina e intensa de orinar, con poco tiempo para llegar al baño, incluso con la vejiga poco llena.",
  },
  {
    icon: IconMoon,
    title: "Levantarse varias veces en la noche",
    body: "Nicturia que interrumpe el descanso y suele ser síntoma de un problema funcional o estructural tratable.",
  },
  {
    icon: IconDroplet,
    title: "Pérdidas involuntarias de orina",
    body: "Escapes al reír, toser, estornudar o hacer ejercicio. Es frecuente y, sobre todo, tiene tratamiento efectivo.",
  },
  {
    icon: IconHeart,
    title: "Dolor o presión en la vejiga",
    body: "Sensación de peso, presión o incomodidad en la zona pélvica baja que merece estudio especializado.",
  },
  {
    icon: IconShield,
    title: "Sangre en la orina",
    body: "Hematuria visible o detectada en estudios de laboratorio. Siempre requiere evaluación urológica oportuna.",
  },
];

const ROTATING_HEADLINE = [
  "Atención urológica para mujeres.",
  "Síntomas urinarios bajo cuidado experto.",
  "Una conversación sin tabúes ni prisas.",
] as const;

export function FemaleSymptomsBanner() {
  const root = useRef<HTMLElement | null>(null);
  const headlineRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    registerGsap();
    const el = root.current;
    const headline = headlineRef.current;
    if (!el || !headline) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      if (!reduce) {
        gsap.fromTo(
          "[data-fem-card]",
          { y: 32, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.07,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 75%",
              once: true,
            },
          },
        );
      }

      const tl = gsap.timeline({ repeat: -1 });
      ROTATING_HEADLINE.forEach((phrase) => {
        tl.to(headline, {
          duration: 1.1,
          text: { value: phrase, delimiter: "" },
          ease: "power2.out",
        })
          .to(headline, { duration: 2.6, opacity: 1 })
          .to(headline, {
            duration: 0.7,
            text: { value: "", delimiter: "" },
            ease: "power2.in",
          });
      });
    }, el);

    return () => {
      ctx.revert();
      ScrollTrigger.refresh();
    };
  }, []);

  return (
    <section
      ref={root}
      id="urologia-femenina"
      className="relative w-full overflow-hidden bg-gradient-to-br from-[#48BBF4] via-[#2F7ED0] to-[#1E4E85] py-24 text-white md:py-32"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-60 mix-blend-overlay"
        style={{
          backgroundImage:
            "radial-gradient(70% 60% at 80% 10%, rgba(255,255,255,0.4) 0%, rgba(15,38,71,0) 60%), radial-gradient(60% 60% at 0% 100%, rgba(15,38,71,0.55) 0%, rgba(15,38,71,0) 60%)",
        }}
      />

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div className="space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/12 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-white ring-1 ring-white/20">
              Sección destacada · Urología femenina
            </span>
            <h2 className="text-balance text-[36px] font-extrabold leading-[1.05] tracking-tight text-white sm:text-[48px] md:text-[58px]">
              <span ref={headlineRef} aria-live="polite" />
              <span className="ml-0.5 inline-block h-[0.9em] w-[3px] translate-y-[0.1em] animate-pulse bg-white align-middle" />
            </h2>
            <p className="max-w-xl text-[16px] leading-relaxed text-white/90 sm:text-[17.5px]">
              Los síntomas urinarios son más frecuentes de lo que se cree y casi siempre tienen
              solución. La Dra. Vera Cárcamo atiende a sus pacientes mujeres en un entorno
              respetuoso, con tiempo suficiente para escuchar, explorar y proponer un plan.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/contacto"
                className="group inline-flex items-center gap-2 rounded-full bg-white py-3 pl-6 pr-2 text-[14px] font-semibold leading-none text-[#1E4E85] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-[#F0F8FF] active:scale-[0.98]"
              >
                <span>Agendar consulta femenina</span>
                <span className="flex size-8 items-center justify-center rounded-full bg-[#F0F8FF] text-[#2F7ED0] transition-transform duration-500 group-hover:translate-x-0.5">
                  <IconArrowRight className="size-3.5" />
                </span>
              </Link>
            </div>
          </div>

          <ul className="grid gap-3 sm:grid-cols-2">
            {SYMPTOMS.map((symptom) => {
              const Icon = symptom.icon;
              return (
                <li
                  key={symptom.title}
                  data-fem-card
                  className="group rounded-2xl border border-white/15 bg-white/8 p-5 backdrop-blur-md transition-colors duration-500 hover:bg-white/12"
                >
                  <span className="flex size-10 items-center justify-center rounded-full bg-white/15 text-white">
                    <Icon className="size-5" />
                  </span>
                  <h3 className="mt-4 text-[15px] font-bold leading-tight text-white">{symptom.title}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-white/80">
                    {symptom.body}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
