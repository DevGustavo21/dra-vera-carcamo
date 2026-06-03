import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { LinkButton } from "@/components/ui/Button";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { FemaleSymptomsBanner } from "@/components/services/FemaleSymptomsBanner";
import {
  IconProstate,
  IconBladder,
  IconHeart,
  IconStone,
  IconDroplet,
  IconFlame,
  IconShield,
  IconScalpel,
  IconArrowRight,
} from "@/components/icons/MedicalIcons";
import type { ReactElement, SVGProps } from "react";

export const metadata: Metadata = {
  title: "Servicios urológicos",
  description:
    "Catálogo completo de servicios de la Dra. Vera Cárcamo: tratamientos médicos, cirugías urológicas y atención especializada en urología femenina. Managua, Nicaragua.",
  alternates: { canonical: "/servicios" },
};

interface ServiceItem {
  icon: (p: SVGProps<SVGSVGElement>) => ReactElement;
  title: string;
  body: string;
}

const TREATMENTS: ReadonlyArray<ServiceItem> = [
  {
    icon: IconProstate,
    title: "Problemas de próstata",
    body: "Evaluación clínica completa, tamizaje preventivo y manejo médico del crecimiento prostático benigno, prostatitis y vigilancia oncológica oportuna.",
  },
  {
    icon: IconBladder,
    title: "Infecciones urinarias",
    body: "Diagnóstico microbiológico, tratamiento dirigido y prevención de infecciones urinarias recurrentes en hombres y mujeres adultos.",
  },
  {
    icon: IconHeart,
    title: "Disfunción eréctil",
    body: "Estudio integral de causas orgánicas y funcionales, opciones de tratamiento médico actualizadas y acompañamiento confidencial.",
  },
  {
    icon: IconStone,
    title: "Piedras en los riñones",
    body: "Manejo de cálculos urinarios: evaluación, tratamiento médico, hidratación dirigida y derivación oportuna a procedimientos especializados.",
  },
  {
    icon: IconDroplet,
    title: "Incontinencia urinaria",
    body: "Plan diagnóstico para identificar el tipo de incontinencia y proponer tratamiento conservador, rehabilitación pélvica o intervención quirúrgica.",
  },
  {
    icon: IconFlame,
    title: "Balanitis y fimosis",
    body: "Atención de inflamaciones, infecciones y estrechez del prepucio en pacientes adultos, con opciones conservadoras y quirúrgicas según el caso.",
  },
  {
    icon: IconShield,
    title: "ETS y VPH",
    body: "Diagnóstico, tratamiento y seguimiento de enfermedades de transmisión sexual y manejo del virus del papiloma humano con discreción absoluta.",
  },
];

const SURGERIES: ReadonlyArray<ServiceItem> = [
  {
    icon: IconScalpel,
    title: "Circuncisión",
    body: "Procedimiento ambulatorio para indicaciones médicas o preventivas, con técnica precisa, recuperación rápida y seguimiento post-operatorio claro.",
  },
  {
    icon: IconShield,
    title: "Vasectomía",
    body: "Método anticonceptivo definitivo masculino, sencillo y seguro, con explicación detallada del procedimiento, riesgos y reposo recomendado.",
  },
  {
    icon: IconHeart,
    title: "Varicocelectomía",
    body: "Corrección quirúrgica de varicocele para mejorar dolor escrotal o factores asociados a fertilidad, con técnica microquirúrgica cuando corresponde.",
  },
  {
    icon: IconBladder,
    title: "Hidrocelectomía",
    body: "Resolución quirúrgica del hidrocele con técnica ambulatoria, control del dolor post-operatorio y reincorporación rápida a la vida cotidiana.",
  },
];

export default function ServiciosPage() {
  return (
    <>
      <PageHero
        eyebrow="Catálogo clínico"
        title={
          <>
            Servicios urológicos pensados para
            <span className="bg-gradient-to-r from-[#2F7ED0] to-[#48BBF4] bg-clip-text text-transparent">
              {" "}hombres y mujeres.
            </span>
          </>
        }
        description="Una cartera integral de tratamientos médicos, procedimientos quirúrgicos y atención especializada en urología femenina. Cada servicio sigue protocolos clínicos rigurosos y se ofrece con información clara, discreción y respeto a la decisión del paciente."
      >
        <LinkButton href="#tratamientos" variant="primary">
          Ver tratamientos médicos
        </LinkButton>
        <LinkButton href="#cirugias" variant="secondary">
          Ver cirugías urológicas
        </LinkButton>
      </PageHero>

      <section id="tratamientos" className="relative w-full bg-white py-24 md:py-32">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:items-start">
            <div className="lg:sticky lg:top-32 lg:self-start">
              <SectionEyebrow>Tratamientos médicos</SectionEyebrow>
              <h2 className="mt-5 text-balance text-[32px] font-extrabold leading-[1.05] tracking-tight text-[#0F2647] sm:text-[40px] md:text-[44px]">
                Diagnóstico y manejo clínico de las condiciones más frecuentes.
              </h2>
              <p className="mt-4 text-[15.5px] leading-relaxed text-[#1E4E85]/85">
                Atención médica no quirúrgica con estudios bien indicados, tratamientos
                basados en evidencia y seguimiento personalizado.
              </p>
            </div>

            <RevealOnScroll
              as="ul"
              stagger
              staggerSelector="[data-reveal-child]"
              className="grid gap-5 sm:grid-cols-2"
            >
              {TREATMENTS.map((item) => {
                const Icon = item.icon;
                return (
                  <li
                    key={item.title}
                    data-reveal-child
                    className="surface-card flex flex-col gap-4 p-7 transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-1 hover:border-[#48BBF4]/40 hover:shadow-[0_24px_60px_-30px_rgba(47,126,208,0.4)]"
                  >
                    <span className="flex size-12 items-center justify-center rounded-full bg-[#F0F8FF] text-[#2F7ED0]">
                      <Icon className="size-5" />
                    </span>
                    <h3 className="text-[17px] font-bold leading-tight text-[#0F2647]">
                      {item.title}
                    </h3>
                    <p className="text-[13.5px] leading-relaxed text-[#1E4E85]/85">
                      {item.body}
                    </p>
                  </li>
                );
              })}
            </RevealOnScroll>
          </div>
        </div>
      </section>

      <section id="cirugias" className="relative w-full bg-[#F0F8FF] py-24 md:py-32">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <SectionEyebrow>Cirugías urológicas</SectionEyebrow>
            <h2 className="mt-5 text-balance text-[34px] font-extrabold leading-[1.05] tracking-tight text-[#0F2647] sm:text-[44px] md:text-[52px]">
              Procedimientos quirúrgicos seguros, programados y explicados con detalle.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-[15.5px] leading-relaxed text-[#1E4E85]/85 sm:text-[16.5px]">
              Cada cirugía se evalúa de forma individual: indicación clínica clara, preparación
              prequirúrgica adecuada y un protocolo de recuperación pensado para que el paciente
              vuelva pronto a su vida cotidiana.
            </p>
          </div>

          <RevealOnScroll
            as="ul"
            stagger
            staggerSelector="[data-reveal-child]"
            className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {SURGERIES.map((item) => {
              const Icon = item.icon;
              return (
                <li
                  key={item.title}
                  data-reveal-child
                  className="surface-card-elevated group flex flex-col gap-4 p-7 transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-1"
                >
                  <span className="flex size-12 items-center justify-center rounded-full bg-gradient-to-br from-[#48BBF4] to-[#2F7ED0] text-white">
                    <Icon className="size-5" />
                  </span>
                  <h3 className="text-[17px] font-bold leading-tight text-[#0F2647]">
                    {item.title}
                  </h3>
                  <p className="text-[13.5px] leading-relaxed text-[#1E4E85]/85">
                    {item.body}
                  </p>
                  <span className="mt-auto inline-flex items-center gap-2 text-[12.5px] font-semibold text-[#2F7ED0]">
                    Procedimiento ambulatorio
                    <IconArrowRight className="size-3.5 transition-transform duration-500 group-hover:translate-x-0.5" />
                  </span>
                </li>
              );
            })}
          </RevealOnScroll>
        </div>
      </section>

      <FemaleSymptomsBanner />

      <section className="relative w-full bg-white py-24 md:py-32">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <div className="relative overflow-hidden rounded-[2rem] border border-[#1E4E85]/8 bg-[#F0F8FF] p-10 sm:p-14">
            <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-center">
              <div className="space-y-5">
                <SectionEyebrow>¿No encontró su consulta?</SectionEyebrow>
                <h2 className="text-balance text-[28px] font-extrabold leading-tight tracking-tight text-[#0F2647] sm:text-[36px] md:text-[44px]">
                  Escríbanos su caso. Coordinaremos la atención adecuada.
                </h2>
                <p className="max-w-xl text-[15px] leading-relaxed text-[#1E4E85]/85">
                  La urología es una especialidad amplia. Si su consulta no está descrita aquí,
                  contáctenos y le orientaremos: muchos casos requieren una evaluación inicial
                  para definir el camino más adecuado.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 lg:justify-end">
                <LinkButton href="/contacto" variant="primary">
                  Conversar mi caso
                </LinkButton>
                <LinkButton href="/paquetes" variant="secondary">
                  Ver paquetes preventivos
                </LinkButton>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
