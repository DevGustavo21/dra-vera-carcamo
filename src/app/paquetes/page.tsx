import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { LinkButton } from "@/components/ui/Button";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import {
  IconCheck,
  IconShield,
  IconStethoscope,
  IconMicroscope,
  IconArrowRight,
} from "@/components/icons/MedicalIcons";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Paquetes preventivos",
  description:
    "Paquetes de chequeo urológico y atención preventiva con precios estimados en córdobas nicaragüenses. Diseñados para evaluar, prevenir y dar seguimiento integral.",
  alternates: { canonical: "/paquetes" },
};

interface Package {
  id: string;
  name: string;
  intent: string;
  priceLabel: string;
  durationLabel: string;
  highlighted: boolean;
  features: string[];
  description: string;
}

const PACKAGES: ReadonlyArray<Package> = [
  {
    id: "esencial",
    name: "Esencial",
    intent: "Evaluación inicial",
    priceLabel: "C$ 1,800",
    durationLabel: "Consulta de 45 minutos",
    highlighted: false,
    description:
      "Una primera visita completa para entender el motivo de consulta, definir un diagnóstico y orientar los siguientes pasos.",
    features: [
      "Historia clínica urológica completa",
      "Exploración física respetuosa y dirigida",
      "Análisis de exámenes previos",
      "Plan diagnóstico y terapéutico inicial",
      "Receta y orientación nutricional básica",
    ],
  },
  {
    id: "integral",
    name: "Integral",
    intent: "Chequeo preventivo completo",
    priceLabel: "C$ 3,950",
    durationLabel: "Consulta + estudios básicos",
    highlighted: true,
    description:
      "El paquete más solicitado: consulta detallada combinada con estudios urológicos básicos para una evaluación verdaderamente preventiva.",
    features: [
      "Todo lo incluido en el paquete Esencial",
      "Uroanálisis y urocultivo si está indicado",
      "Examen de antígeno prostático (PSA) para hombres",
      "Evaluación funcional urinaria",
      "Recomendaciones personalizadas escritas",
      "Cita de seguimiento incluida",
    ],
  },
  {
    id: "premium",
    name: "Premium",
    intent: "Seguimiento prolongado",
    priceLabel: "C$ 6,500",
    durationLabel: "Programa de 3 meses",
    highlighted: false,
    description:
      "Pensado para pacientes con condiciones crónicas o post-operatorios que requieren seguimiento clínico cercano y constante.",
    features: [
      "Todo lo incluido en el paquete Integral",
      "Tres consultas presenciales programadas",
      "Atención prioritaria por WhatsApp",
      "Coordinación con laboratorio e imágenes",
      "Informe clínico final consolidado",
      "Plan de cuidado personalizado a largo plazo",
    ],
  },
];

const FEATURES = [
  {
    icon: IconShield,
    title: "Precios transparentes",
    body: "Los valores se confirman antes de cualquier procedimiento adicional. Sin sobresaltos, sin letras pequeñas.",
  },
  {
    icon: IconStethoscope,
    title: "Atención no fragmentada",
    body: "Cada paquete es atendido directamente por la Dra. Vera Cárcamo, sin derivar a terceros para la consulta principal.",
  },
  {
    icon: IconMicroscope,
    title: "Estudios bien indicados",
    body: "Solo se ordenan exámenes cuando aportan información útil al caso. Medicina basada en evidencia, no en sobre-estudio.",
  },
];

export default function PaquetesPage() {
  return (
    <>
      <PageHero
        eyebrow="Paquetes preventivos"
        title={
          <>
            Chequeos urológicos diseñados para
            <span className="bg-gradient-to-r from-[#2F7ED0] to-[#48BBF4] bg-clip-text text-transparent">
              {" "}prevenir antes que tratar.
            </span>
          </>
        }
        description="Tres paquetes claros con precios estimados en córdobas nicaragüenses (C$). Cada uno cubre una etapa distinta del cuidado: evaluación inicial, chequeo preventivo integral y seguimiento prolongado para casos crónicos o post-operatorios."
      >
        <LinkButton href="#paquetes" variant="primary">
          Comparar paquetes
        </LinkButton>
        <LinkButton href={SITE.whatsapp} variant="secondary" external>
          Consultar por WhatsApp
        </LinkButton>
      </PageHero>

      <section id="paquetes" className="relative w-full bg-white py-24 md:py-32">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <RevealOnScroll
            as="ul"
            stagger
            staggerSelector="[data-reveal-child]"
            className="grid gap-6 lg:grid-cols-3 lg:items-stretch"
          >
            {PACKAGES.map((pkg) => (
              <li
                key={pkg.id}
                data-reveal-child
                className={`relative flex h-full flex-col overflow-hidden rounded-[2rem] p-8 transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                  pkg.highlighted
                    ? "scale-[1.01] bg-gradient-to-br from-[#48BBF4] via-[#2F7ED0] to-[#1E4E85] text-white shadow-[0_40px_120px_-30px_rgba(47,126,208,0.65)] ring-1 ring-white/20 lg:scale-[1.03]"
                    : "bg-white text-[#1E4E85] ring-1 ring-[#1E4E85]/8 hover:-translate-y-1 hover:shadow-[0_30px_70px_-30px_rgba(30,78,133,0.35)]"
                }`}
              >
                {pkg.highlighted && (
                  <>
                    <div
                      className="pointer-events-none absolute inset-0 opacity-50 mix-blend-overlay"
                      style={{
                        backgroundImage:
                          "radial-gradient(60% 50% at 80% 0%, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0) 60%)",
                      }}
                      aria-hidden
                    />
                    <span className="absolute right-6 top-6 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-white ring-1 ring-white/30 backdrop-blur">
                      <span className="size-1.5 rounded-full bg-white" aria-hidden />
                      Más recomendado
                    </span>
                  </>
                )}

                <div className="relative flex flex-col gap-2">
                  <span
                    className={`text-[10.5px] font-semibold uppercase tracking-[0.18em] ${
                      pkg.highlighted ? "text-white/80" : "text-[#48BBF4]"
                    }`}
                  >
                    {pkg.intent}
                  </span>
                  <h3
                    className={`text-[28px] font-extrabold leading-tight tracking-tight sm:text-[32px] ${
                      pkg.highlighted ? "text-white" : "text-[#0F2647]"
                    }`}
                  >
                    Paquete {pkg.name}
                  </h3>
                  <p
                    className={`text-[13.5px] leading-relaxed ${
                      pkg.highlighted ? "text-white/85" : "text-[#1E4E85]/85"
                    }`}
                  >
                    {pkg.description}
                  </p>
                </div>

                <div
                  className={`relative mt-6 flex items-baseline gap-2 border-y py-5 ${
                    pkg.highlighted ? "border-white/20" : "border-[#1E4E85]/10"
                  }`}
                >
                  <span
                    className={`text-[40px] font-extrabold leading-none tracking-tight ${
                      pkg.highlighted ? "text-white" : "text-[#0F2647]"
                    }`}
                  >
                    {pkg.priceLabel}
                  </span>
                  <span
                    className={`text-[12px] ${
                      pkg.highlighted ? "text-white/75" : "text-[#1E4E85]/70"
                    }`}
                  >
                    {pkg.durationLabel}
                  </span>
                </div>

                <ul className="relative mt-6 flex flex-1 flex-col gap-3">
                  {pkg.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <IconCheck
                        className={`mt-0.5 size-4 shrink-0 ${
                          pkg.highlighted ? "text-white" : "text-[#2F7ED0]"
                        }`}
                      />
                      <span
                        className={`text-[13.5px] leading-snug ${
                          pkg.highlighted ? "text-white/90" : "text-[#1E4E85]/90"
                        }`}
                      >
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="relative mt-8">
                  <LinkButton
                    href={`${SITE.whatsapp}?text=${encodeURIComponent(
                      `Hola, me interesa información del paquete ${pkg.name} de la Dra. Vera Cárcamo.`,
                    )}`}
                    variant={pkg.highlighted ? "secondary" : "primary"}
                    external
                    className="w-full justify-between"
                  >
                    Reservar este paquete
                  </LinkButton>
                </div>
              </li>
            ))}
          </RevealOnScroll>

          <p className="mx-auto mt-10 max-w-2xl text-center text-[12.5px] leading-relaxed text-[#1E4E85]/70">
            Los precios están expresados en córdobas nicaragüenses (C$) y son valores
            estimados. Algunos estudios complementarios pueden tener un costo adicional según el
            caso clínico, siempre con autorización previa del paciente.
          </p>
        </div>
      </section>

      <section className="relative w-full bg-[#F0F8FF] py-24 md:py-32">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <SectionEyebrow>Lo que respaldan estos paquetes</SectionEyebrow>
            <h2 className="mt-5 text-balance text-[34px] font-extrabold leading-[1.05] tracking-tight text-[#0F2647] sm:text-[44px] md:text-[50px]">
              Compromisos que sostienen el valor real de cada cita.
            </h2>
          </div>

          <RevealOnScroll
            as="ul"
            stagger
            staggerSelector="[data-reveal-child]"
            className="mt-14 grid gap-5 md:grid-cols-3"
          >
            {FEATURES.map((f) => {
              const Icon = f.icon;
              return (
                <li
                  key={f.title}
                  data-reveal-child
                  className="surface-card-elevated flex flex-col gap-4 p-7"
                >
                  <span className="flex size-12 items-center justify-center rounded-full bg-gradient-to-br from-[#48BBF4] to-[#2F7ED0] text-white">
                    <Icon className="size-5" />
                  </span>
                  <h3 className="text-[18px] font-bold leading-tight text-[#0F2647]">
                    {f.title}
                  </h3>
                  <p className="text-[13.5px] leading-relaxed text-[#1E4E85]/85">{f.body}</p>
                </li>
              );
            })}
          </RevealOnScroll>
        </div>
      </section>

      <section className="relative w-full bg-white pb-24 md:pb-32">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <div className="overflow-hidden rounded-[2rem] border border-[#1E4E85]/8 bg-white p-10 ring-medical sm:p-14">
            <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-center">
              <div className="space-y-5">
                <SectionEyebrow>¿Quiere un paquete a medida?</SectionEyebrow>
                <h2 className="text-balance text-[28px] font-extrabold leading-tight tracking-tight text-[#0F2647] sm:text-[36px]">
                  Coordinamos un plan acorde a su historia clínica y a su presupuesto.
                </h2>
                <p className="max-w-xl text-[15px] leading-relaxed text-[#1E4E85]/85">
                  Si su situación requiere algo distinto (post-operatorio prolongado,
                  combinación con cirugía programada, plan familiar), escríbanos y armaremos una
                  propuesta personalizada con costos claros.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 lg:justify-end">
                <LinkButton href="/contacto" variant="primary">
                  Solicitar propuesta
                </LinkButton>
                <LinkButton href={SITE.whatsapp} variant="secondary" external>
                  Escribir por WhatsApp
                </LinkButton>
              </div>
            </div>
            <span className="mt-8 inline-flex items-center gap-2 text-[12px] text-[#1E4E85]/65">
              <IconArrowRight className="size-3.5" />
              Respuesta promedio en menos de 4 horas hábiles.
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
