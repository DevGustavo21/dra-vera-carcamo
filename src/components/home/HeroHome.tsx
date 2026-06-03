"use client";

import { useEffect, useRef } from "react";
import { gsap, registerGsap } from "@/lib/gsap";
import { LinkButton } from "@/components/ui/Button";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import {
  IconShield,
  IconStethoscope,
  IconWoman,
  IconWhatsapp,
} from "@/components/icons/MedicalIcons";
import { SITE } from "@/lib/site";

const ROTATING_PHRASES = [
  "Cirugías Urológicas Seguras",
  "Atención Especializada Femenina",
  "Tratamientos Quirúrgicos Avanzados",
] as const;

const TRUST_PILLS = [
  { icon: IconShield, label: "Cirugía segura" },
  { icon: IconWoman, label: "Urología femenina" },
  { icon: IconStethoscope, label: "Atención integral" },
] as const;

export function HeroHome() {
  const root = useRef<HTMLDivElement | null>(null);
  const rotatorRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    registerGsap();
    const el = root.current;
    const rotator = rotatorRef.current;
    if (!el || !rotator) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      if (!reduce) {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.fromTo(
          "[data-hero-fade]",
          { y: 28, opacity: 0 },
          { y: 0, opacity: 1, duration: 1, stagger: 0.09 },
        );
      }

      const phrasesTimeline = gsap.timeline({
        repeat: -1,
        defaults: { ease: "none" },
      });

      ROTATING_PHRASES.forEach((phrase) => {
        phrasesTimeline
          .to(rotator, {
            duration: 1.4,
            text: { value: phrase, delimiter: "" },
            ease: "power2.out",
          })
          .to(rotator, { duration: 2.2, opacity: 1 })
          .to(rotator, {
            duration: 0.9,
            text: { value: "", delimiter: "" },
            ease: "power2.in",
          });
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      className="relative w-full overflow-hidden bg-white pt-[120px] pb-24 md:pt-[150px] md:pb-32"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 gradient-soft" />
        <div className="absolute -left-32 top-24 size-[560px] rounded-full bg-[#48BBF4]/16 blur-3xl" />
        <div className="absolute -right-40 bottom-0 size-[520px] rounded-full bg-[#2F7ED0]/14 blur-3xl" />
      </div>

      <div className="relative mx-auto grid max-w-[1400px] gap-16 px-5 sm:px-8 lg:grid-cols-[1.18fr_1fr] lg:items-center">
        <div className="flex flex-col gap-7">
          <div data-hero-fade>
            <SectionEyebrow>
              Especialista en Cirugía Urológica · Managua
            </SectionEyebrow>
          </div>

          <h1
            data-hero-fade
            className="text-balance text-[44px] font-extrabold leading-[1.02] tracking-tight text-[#0F2647] sm:text-[60px] md:text-[72px]"
          >
            Su salud urológica,
            <br />
            <span className="bg-gradient-to-r from-[#2F7ED0] via-[#48BBF4] to-[#2F7ED0] bg-clip-text text-transparent">
              nuestra prioridad.
            </span>
          </h1>

          <div
            data-hero-fade
            className="flex items-center gap-3 rounded-2xl border border-[#1E4E85]/8 bg-white/70 p-4 backdrop-blur-md"
          >
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#F0F8FF] text-[#2F7ED0]">
              <IconStethoscope className="size-4.5" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#48BBF4]">
                Hoy enfocada en
              </p>
              <p className="mt-1 min-h-[28px] text-[16px] font-semibold text-[#1E4E85]">
                <span ref={rotatorRef} aria-live="polite" />
                <span className="ml-0.5 inline-block h-5 w-[2px] translate-y-0.5 animate-pulse bg-[#2F7ED0] align-middle" />
              </p>
            </div>
          </div>

          <p
            data-hero-fade
            className="max-w-xl text-pretty text-[16px] leading-relaxed text-[#1E4E85]/85 sm:text-[17.5px]"
          >
            Profesionalismo, ética y experiencia al servicio de hombres y mujeres en Nicaragua.
            Diagnóstico oportuno, cirugía urológica segura y consultas estrictamente
            confidenciales con la <strong className="font-semibold text-[#0F2647]">{SITE.doctor}</strong>.
          </p>

          <div data-hero-fade className="mt-2 flex flex-wrap items-center gap-3">
            <LinkButton href="/contacto" variant="primary">
              Agendar consulta
            </LinkButton>
            <LinkButton href={SITE.whatsapp} variant="secondary" external>
              <span className="inline-flex items-center gap-2">
                <IconWhatsapp className="size-4" />
                WhatsApp directo
              </span>
            </LinkButton>
          </div>

          <ul data-hero-fade className="mt-4 flex flex-wrap items-center gap-2.5">
            {TRUST_PILLS.map((pill) => {
              const Icon = pill.icon;
              return (
                <li
                  key={pill.label}
                  className="inline-flex items-center gap-2 rounded-full border border-[#1E4E85]/10 bg-white/80 px-3 py-1.5 text-[12px] font-medium text-[#1E4E85] backdrop-blur"
                >
                  <Icon className="size-3.5 text-[#2F7ED0]" />
                  {pill.label}
                </li>
              );
            })}
          </ul>
        </div>

        <div data-hero-fade className="relative">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] border border-white/60 ring-medical">
            <div className="absolute inset-0 bg-gradient-to-br from-[#48BBF4] via-[#2F7ED0] to-[#1E4E85]" />
            <img
              src="/images/dra-vera-carcamo-retrato.jpg"
              alt="Dra. Vera Cárcamo, especialista en cirugía urológica, en su consultorio en Managua"
              className="absolute inset-0 size-full object-cover"
              loading="eager"
            />
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5"
              style={{
                backgroundImage:
                  "linear-gradient(to top, rgba(15,38,71,0.78) 0%, rgba(15,38,71,0.18) 55%, rgba(15,38,71,0) 100%)",
              }}
            />
          </div>

          <div className="absolute -bottom-6 -left-6 hidden rounded-2xl border border-[#1E4E85]/8 bg-white/95 p-5 ring-medical sm:flex sm:flex-col sm:gap-1">
            <span className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#48BBF4]">
              Cita programada
            </span>
            <span className="text-[14px] font-semibold text-[#0F2647]">
              Consulta inicial 45 min
            </span>
            <span className="text-[12px] text-[#1E4E85]/70">
              Confidencial · Sin sala de espera abarrotada
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
