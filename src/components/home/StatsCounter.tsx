"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, registerGsap } from "@/lib/gsap";

interface StatItem {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  description: string;
}

const STATS: ReadonlyArray<StatItem> = [
  {
    label: "Años de experiencia clínica",
    value: 10,
    prefix: "+",
    description:
      "Una década dedicada a la cirugía urológica y a la atención integral del paciente en Nicaragua.",
  },
  {
    label: "Pacientes atendidos",
    value: 1500,
    prefix: "+",
    description:
      "Hombres y mujeres acompañados en consulta, diagnóstico, cirugía y seguimiento post-operatorio.",
  },
  {
    label: "Áreas de especialidad",
    value: 12,
    prefix: "+",
    description:
      "Tratamientos médicos, cirugías urológicas y atención específica para urología femenina.",
  },
  {
    label: "Disponibilidad por WhatsApp",
    value: 24,
    suffix: "/7",
    description:
      "Canal directo para emergencias y consultas urgentes, atendido con discreción y rapidez.",
  },
];

function formatNumber(n: number): string {
  return new Intl.NumberFormat("es-NI").format(Math.round(n));
}

export function StatsCounter() {
  const root = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    registerGsap();
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      const numbers = gsap.utils.toArray<HTMLElement>("[data-stat-number]", el);

      numbers.forEach((node) => {
        const target = Number(node.dataset.target ?? "0");
        if (reduce) {
          node.textContent = formatNumber(target);
          return;
        }

        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 2.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: node,
            start: "top 85%",
            once: true,
          },
          onUpdate: () => {
            node.textContent = formatNumber(obj.val);
          },
        });
      });

      if (!reduce) {
        gsap.fromTo(
          "[data-stat-card]",
          { y: 32, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 80%",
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
  }, []);

  return (
    <section
      ref={root}
      className="relative w-full overflow-hidden bg-[#F0F8FF] py-24 md:py-32"
    >
      <div className="pointer-events-none absolute -top-32 right-[-10%] size-[480px] rounded-full bg-[#48BBF4]/14 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 left-[-12%] size-[420px] rounded-full bg-[#2F7ED0]/10 blur-3xl" />

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#2F7ED0] ring-1 ring-[#1E4E85]/8">
            Experiencia clínica
          </span>
          <h2 className="mt-5 text-[34px] font-extrabold leading-[1.05] tracking-tight text-[#0F2647] sm:text-[44px] md:text-[52px]">
            Una práctica médica construida con resultados verificables.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-[15.5px] leading-relaxed text-[#1E4E85]/80 sm:text-[16.5px]">
            Cada número representa pacientes reales acompañados con rigor científico, ética
            profesional y trato humano. La experiencia se mide en confianza, no en promesas.
          </p>
        </div>

        <ul className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((stat) => (
            <li
              key={stat.label}
              data-stat-card
              className="surface-card-elevated flex flex-col gap-3 p-7"
            >
              <p className="flex items-baseline gap-1 text-[#0F2647]">
                {stat.prefix && (
                  <span className="text-[28px] font-bold text-[#2F7ED0]">{stat.prefix}</span>
                )}
                <span
                  data-stat-number
                  data-target={stat.value}
                  className="text-[44px] font-extrabold leading-none tracking-tight sm:text-[52px]"
                >
                  0
                </span>
                {stat.suffix && (
                  <span className="text-[24px] font-bold text-[#2F7ED0]">{stat.suffix}</span>
                )}
              </p>
              <p className="text-[14.5px] font-semibold text-[#1E4E85]">{stat.label}</p>
              <p className="text-[13.5px] leading-relaxed text-[#1E4E85]/75">
                {stat.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
