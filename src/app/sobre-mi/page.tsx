import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { LinkButton } from "@/components/ui/Button";
import {
  IconShield,
  IconHeart,
  IconStethoscope,
  IconMicroscope,
  IconCheck,
  IconQuote,
} from "@/components/icons/MedicalIcons";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";

export const metadata: Metadata = {
  title: "Sobre mí",
  description:
    "Conozca a la Dra. Vera Cárcamo, especialista en cirugía urológica con sede en Managua, Nicaragua. Trayectoria, enfoque clínico y compromiso con la atención confidencial.",
  alternates: { canonical: "/sobre-mi" },
};

const PILLARS = [
  {
    icon: IconShield,
    title: "Confidencialidad absoluta",
    body: "Cada consulta se desarrolla en un entorno reservado, con protocolos estrictos de manejo de información clínica y respeto a la privacidad del paciente.",
  },
  {
    icon: IconHeart,
    title: "Trato humano",
    body: "Escucha activa, lenguaje claro y espacio para preguntas. La medicina urológica también es conversación: el paciente debe entender y decidir.",
  },
  {
    icon: IconStethoscope,
    title: "Diagnóstico riguroso",
    body: "Historia clínica detallada, exploración respetuosa y estudios complementarios cuando son necesarios. Nada de tratamientos sin un diagnóstico claro.",
  },
  {
    icon: IconMicroscope,
    title: "Práctica actualizada",
    body: "Educación médica continua, asistencia a congresos especializados y aplicación de protocolos quirúrgicos contemporáneos.",
  },
];

const TIMELINE = [
  {
    year: "Formación médica",
    title: "Doctora en Medicina y Cirugía",
    body: "Estudios completos en una de las facultades de medicina más reconocidas de la región, con énfasis temprano en cirugía y salud reproductiva.",
  },
  {
    year: "Especialización",
    title: "Especialista en Urología",
    body: "Programa de especialización en urología clínica y quirúrgica, con formación práctica en hospitales de referencia y rotaciones por las áreas de mayor demanda asistencial.",
  },
  {
    year: "Práctica clínica",
    title: "Más de una década de experiencia",
    body: "Consulta privada y atención hospitalaria, con un volumen creciente de pacientes provenientes de toda Nicaragua y referidos internacionales.",
  },
  {
    year: "Hoy",
    title: "Consulta especializada en Managua",
    body: "Atención integral en cirugía urológica para hombres y mujeres, con énfasis en urología femenina, salud preventiva y procedimientos ambulatorios seguros.",
  },
];

const COMMITMENTS = [
  "Diagnóstico claro y comunicación honesta sobre cada hallazgo.",
  "Consentimiento informado real antes de cualquier procedimiento.",
  "Costos transparentes desde la primera consulta.",
  "Seguimiento post-operatorio personalizado y oportuno.",
  "Coordinación con otras especialidades cuando el caso lo requiere.",
];

export default function SobreMiPage() {
  return (
    <>
      <PageHero
        eyebrow="Sobre la doctora"
        title={
          <>
            Una práctica urológica basada en
            <span className="bg-gradient-to-r from-[#2F7ED0] to-[#48BBF4] bg-clip-text text-transparent">
              {" "}rigor, ética y empatía.
            </span>
          </>
        }
        description="La Dra. Vera Cárcamo dirige una consulta especializada en cirugía urológica en Managua, Nicaragua. Su trabajo combina formación médica sólida, técnicas quirúrgicas actuales y una forma de atender al paciente que privilegia la conversación, la dignidad y el respeto a la confidencialidad."
      >
        <LinkButton href="/contacto" variant="primary">
          Agendar una primera consulta
        </LinkButton>
        <LinkButton href="/servicios" variant="secondary">
          Ver áreas de práctica
        </LinkButton>
      </PageHero>

      <section className="relative w-full bg-white py-24 md:py-32">
        <div className="mx-auto grid max-w-[1400px] gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_1.1fr] lg:items-start">
          <RevealOnScroll className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-[#1E4E85]/8 ring-medical">
              <div className="absolute inset-0 bg-gradient-to-br from-[#48BBF4] to-[#2F7ED0]" />
              <img
                src="/images/dra-vera-carcamo-cirugia.jpg"
                alt="La Dra. Vera Cárcamo durante un procedimiento de cirugía urológica"
                className="absolute inset-0 size-full object-cover"
                loading="lazy"
              />
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5"
                style={{
                  backgroundImage:
                    "linear-gradient(to top, rgba(15,38,71,0.82) 0%, rgba(15,38,71,0.2) 55%, rgba(15,38,71,0) 100%)",
                }}
              />
              <div className="absolute inset-x-5 bottom-5 rounded-2xl border border-white/30 bg-white/15 p-4 text-white backdrop-blur-xl">
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-white/80">
                  Cirugía Urológica
                </p>
                <p className="mt-1 text-[16px] font-bold">Dra. Vera Cárcamo</p>
                <p className="text-[12.5px] text-white/85">Managua, Nicaragua</p>
              </div>
            </div>

            <div className="mt-6 hidden rounded-2xl border border-[#1E4E85]/8 bg-[#F0F8FF] p-6 sm:block">
              <IconQuote className="size-6 text-[#2F7ED0]" />
              <blockquote className="mt-3 text-[15px] leading-relaxed text-[#1E4E85]">
                Mi compromiso es claro: explicar, escuchar y proponer un plan que el paciente
                entienda y acepte. La medicina urológica no debe vivirse con miedo ni con
                vergüenza.
              </blockquote>
              <figcaption className="mt-4 text-[12.5px] text-[#1E4E85]/70">
                Dra. Vera Cárcamo · Cirugía Urológica
              </figcaption>
            </div>
          </RevealOnScroll>

          <div className="space-y-10">
            <RevealOnScroll className="space-y-5">
              <SectionEyebrow>Biografía profesional</SectionEyebrow>
              <h2 className="text-balance text-[32px] font-extrabold leading-[1.05] tracking-tight text-[#0F2647] sm:text-[40px]">
                Una vida dedicada a resolver los problemas urológicos con responsabilidad.
              </h2>
              <p className="text-[15.5px] leading-relaxed text-[#1E4E85]/85">
                Desde su formación como médico y cirujano, la Dra. Vera Cárcamo se interesó por la
                urología como una especialidad que exige precisión técnica y, al mismo tiempo,
                una enorme sensibilidad para acompañar a pacientes que muchas veces consultan con
                temor o pudor. Esa convicción guía cada consulta y cada procedimiento quirúrgico
                que realiza en Nicaragua.
              </p>
              <p className="text-[15.5px] leading-relaxed text-[#1E4E85]/85">
                Su práctica se ha construido a lo largo de más de una década, atendiendo a
                hombres y mujeres con condiciones que van desde infecciones urinarias frecuentes
                hasta cirugías programadas como circuncisión, vasectomía o varicocelectomía.
                Cada caso se aborda con la misma exigencia: estudiar a fondo, explicar de manera
                comprensible y proponer la opción más adecuada para esa persona en particular.
              </p>
              <p className="text-[15.5px] leading-relaxed text-[#1E4E85]/85">
                La urología femenina ocupa un lugar especial en su consulta. Para muchas mujeres
                aún resulta incómodo hablar de síntomas urinarios; la Dra. Cárcamo trabaja para
                que esa primera conversación sea sencilla, profesional y libre de juicios.
              </p>
            </RevealOnScroll>

            <RevealOnScroll className="space-y-4" stagger staggerSelector="[data-reveal-child]">
              <SectionEyebrow>Compromisos con cada paciente</SectionEyebrow>
              <ul className="grid gap-3 sm:grid-cols-2">
                {COMMITMENTS.map((c) => (
                  <li
                    key={c}
                    data-reveal-child
                    className="flex items-start gap-3 rounded-2xl border border-[#1E4E85]/8 bg-white p-4"
                  >
                    <IconCheck className="mt-0.5 size-4 shrink-0 text-[#2F7ED0]" />
                    <span className="text-[13.5px] leading-snug text-[#1E4E85]">{c}</span>
                  </li>
                ))}
              </ul>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      <section className="relative w-full bg-[#F0F8FF] py-24 md:py-32">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <SectionEyebrow>Enfoque clínico</SectionEyebrow>
            <h2 className="mt-5 text-balance text-[34px] font-extrabold leading-[1.05] tracking-tight text-[#0F2647] sm:text-[44px] md:text-[52px]">
              Cuatro pilares que sostienen cada consulta.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-[15.5px] leading-relaxed text-[#1E4E85]/85 sm:text-[16.5px]">
              Estos principios no son una declaración decorativa: definen cómo se diagnostica,
              cómo se comunica una decisión médica y cómo se atiende a quien confía su salud a
              esta consulta.
            </p>
          </div>

          <RevealOnScroll
            stagger
            staggerSelector="[data-reveal-child]"
            className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
            as="ul"
          >
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <li
                  key={pillar.title}
                  data-reveal-child
                  className="surface-card-elevated flex flex-col gap-4 p-7"
                >
                  <span className="flex size-12 items-center justify-center rounded-full bg-gradient-to-br from-[#48BBF4] to-[#2F7ED0] text-white">
                    <Icon className="size-5" />
                  </span>
                  <h3 className="text-[17px] font-bold leading-tight text-[#0F2647]">
                    {pillar.title}
                  </h3>
                  <p className="text-[13.5px] leading-relaxed text-[#1E4E85]/80">
                    {pillar.body}
                  </p>
                </li>
              );
            })}
          </RevealOnScroll>
        </div>
      </section>

      <section className="relative w-full bg-white py-24 md:py-32">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.5fr]">
          <div className="space-y-5 lg:sticky lg:top-32 lg:self-start">
            <SectionEyebrow>Trayectoria</SectionEyebrow>
            <h2 className="text-balance text-[32px] font-extrabold leading-[1.05] tracking-tight text-[#0F2647] sm:text-[40px]">
              Una carrera construida paso a paso.
            </h2>
            <p className="text-[15.5px] leading-relaxed text-[#1E4E85]/85">
              Formación médica integral, especialización en urología, práctica clínica continua y
              educación médica permanente. Cada etapa fortalece el cuidado que reciben los
              pacientes hoy.
            </p>
          </div>

          <ol className="relative space-y-4">
            {TIMELINE.map((entry, i) => (
              <li
                key={entry.title}
                className="relative rounded-[1.5rem] border border-[#1E4E85]/8 bg-white p-7 ring-medical"
              >
                <span className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#48BBF4]">
                  {entry.year}
                </span>
                <h3 className="mt-2 text-[20px] font-bold leading-tight text-[#0F2647]">
                  {entry.title}
                </h3>
                <p className="mt-3 text-[14px] leading-relaxed text-[#1E4E85]/85">
                  {entry.body}
                </p>
                <span
                  className="absolute -left-3 top-7 hidden size-6 items-center justify-center rounded-full border border-[#48BBF4]/40 bg-white text-[11px] font-bold text-[#2F7ED0] lg:flex"
                  aria-hidden
                >
                  {i + 1}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="relative w-full bg-white pb-24 md:pb-32">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#0F2647] via-[#1E4E85] to-[#2F7ED0] p-10 ring-medical sm:p-14">
            <div className="relative grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-center">
              <div className="space-y-5 text-white">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#48BBF4] ring-1 ring-white/15">
                  Consulta confidencial
                </span>
                <h2 className="text-balance text-[28px] font-extrabold leading-tight tracking-tight text-white sm:text-[36px] md:text-[44px]">
                  ¿Listo para hablar de su salud urológica con tranquilidad?
                </h2>
                <p className="max-w-xl text-[15px] leading-relaxed text-white/85">
                  Reserve una primera consulta y le acompañaremos con un plan claro, costos
                  transparentes y absoluta confidencialidad.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 lg:justify-end">
                <LinkButton href="/contacto" variant="secondary">
                  Agendar consulta
                </LinkButton>
                <LinkButton href="/servicios" variant="ghost" className="text-white hover:text-[#48BBF4]">
                  Ver servicios
                </LinkButton>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
