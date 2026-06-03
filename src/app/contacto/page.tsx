import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { ContactForm } from "@/components/contact/ContactForm";
import { LinkButton } from "@/components/ui/Button";
import {
  IconPhone,
  IconWhatsapp,
  IconMail,
  IconMapPin,
  IconClock,
  IconShield,
} from "@/components/icons/MedicalIcons";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Reserve su consulta con la Dra. Vera Cárcamo. Formulario directo a WhatsApp, horarios de atención, ubicación del consultorio en Managua y línea telefónica directa.",
  alternates: { canonical: "/contacto" },
};

const FAQ = [
  {
    q: "¿Atienden tanto a hombres como a mujeres?",
    a: "Sí. La Dra. Vera Cárcamo atiende consultas de urología general para hombres y un programa específico de urología femenina para atender síntomas urinarios en mujeres con discreción y experiencia.",
  },
  {
    q: "¿Necesito una referencia médica para agendar?",
    a: "No es indispensable. Si cuenta con exámenes previos o referencia de otro médico, puede traerla a la consulta; si no, comenzaremos la evaluación desde la primera visita.",
  },
  {
    q: "¿Cómo se gestionan los procedimientos quirúrgicos?",
    a: "Tras la evaluación inicial se programa una cita exclusivamente quirúrgica donde se explica el procedimiento, los riesgos, la preparación previa y los costos. Solo se procede con su consentimiento informado.",
  },
  {
    q: "¿Se garantiza la confidencialidad de la consulta?",
    a: "La confidencialidad es un principio innegociable. La información clínica se maneja bajo protocolos estrictos y solo se comparte con otros profesionales cuando el paciente lo autoriza expresamente.",
  },
];

export default function ContactoPage() {
  return (
    <>
      <PageHero
        eyebrow="Contacto"
        title={
          <>
            Hablemos de su consulta.
            <span className="bg-gradient-to-r from-[#2F7ED0] to-[#48BBF4] bg-clip-text text-transparent">
              {" "}Discreción y respuesta rápida.
            </span>
          </>
        }
        description="Reserve su cita por WhatsApp, llámenos directamente o utilice el formulario para que coordinemos su consulta. Atendemos a pacientes en Managua y en todo Nicaragua."
      >
        <LinkButton href={SITE.whatsapp} variant="primary" external>
          <span className="inline-flex items-center gap-2">
            <IconWhatsapp className="size-4" />
            WhatsApp directo
          </span>
        </LinkButton>
        <LinkButton href={`tel:+${SITE.phoneRaw}`} variant="secondary" external withArrow={false}>
          <span className="inline-flex items-center gap-2">
            <IconPhone className="size-4" />
            {SITE.phoneDisplay}
          </span>
        </LinkButton>
      </PageHero>

      <section className="relative w-full bg-white py-24 md:py-32">
        <div className="mx-auto grid max-w-[1400px] gap-10 px-5 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:items-start">
          <ContactForm />

          <div className="flex flex-col gap-5">
            <div className="surface-card-elevated grid gap-4 p-7 sm:grid-cols-2">
              <a
                href={`tel:+${SITE.phoneRaw}`}
                className="group flex items-start gap-3 rounded-2xl border border-[#1E4E85]/8 bg-[#F0F8FF] p-4 transition-colors duration-500 hover:bg-white"
              >
                <span className="flex size-10 items-center justify-center rounded-full bg-white text-[#2F7ED0] ring-1 ring-[#1E4E85]/8">
                  <IconPhone className="size-4.5" />
                </span>
                <div className="leading-tight">
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#48BBF4]">
                    Línea directa
                  </p>
                  <p className="mt-1 text-[15px] font-bold text-[#0F2647]">{SITE.phoneDisplay}</p>
                </div>
              </a>
              <a
                href={SITE.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-3 rounded-2xl border border-[#1E4E85]/8 bg-[#F0F8FF] p-4 transition-colors duration-500 hover:bg-white"
              >
                <span className="flex size-10 items-center justify-center rounded-full bg-white text-[#2F7ED0] ring-1 ring-[#1E4E85]/8">
                  <IconWhatsapp className="size-4.5" />
                </span>
                <div className="leading-tight">
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#48BBF4]">
                    WhatsApp 24/7
                  </p>
                  <p className="mt-1 text-[15px] font-bold text-[#0F2647]">{SITE.phoneLocal}</p>
                </div>
              </a>
              <a
                href={`mailto:${SITE.email}`}
                className="group flex items-start gap-3 rounded-2xl border border-[#1E4E85]/8 bg-[#F0F8FF] p-4 transition-colors duration-500 hover:bg-white"
              >
                <span className="flex size-10 items-center justify-center rounded-full bg-white text-[#2F7ED0] ring-1 ring-[#1E4E85]/8">
                  <IconMail className="size-4.5" />
                </span>
                <div className="leading-tight">
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#48BBF4]">
                    Correo
                  </p>
                  <p className="mt-1 break-all text-[14px] font-bold text-[#0F2647]">{SITE.email}</p>
                </div>
              </a>
              <div className="flex items-start gap-3 rounded-2xl border border-[#1E4E85]/8 bg-[#F0F8FF] p-4">
                <span className="flex size-10 items-center justify-center rounded-full bg-white text-[#2F7ED0] ring-1 ring-[#1E4E85]/8">
                  <IconMapPin className="size-4.5" />
                </span>
                <div className="leading-tight">
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#48BBF4]">
                    Consultorio
                  </p>
                  <p className="mt-1 text-[14px] font-bold text-[#0F2647]">
                    {SITE.address}
                  </p>
                  <p className="text-[12.5px] text-[#1E4E85]/75">{SITE.city}</p>
                </div>
              </div>
            </div>

            <div id="horarios" className="surface-card-elevated p-7">
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-full bg-[#F0F8FF] text-[#2F7ED0]">
                  <IconClock className="size-5" />
                </span>
                <div>
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#48BBF4]">
                    Horarios de atención
                  </p>
                  <h3 className="text-[18px] font-bold text-[#0F2647]">
                    Atención presencial y remota
                  </h3>
                </div>
              </div>
              <ul className="mt-6 divide-y divide-[#1E4E85]/8">
                {SITE.schedule.map((s) => (
                  <li
                    key={s.day}
                    className="flex items-center justify-between py-3 text-[14px]"
                  >
                    <span className="font-semibold text-[#1E4E85]">{s.day}</span>
                    <span className="text-[#1E4E85]/80">{s.hours}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="surface-card-elevated flex items-start gap-4 p-7">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#F0F8FF] text-[#2F7ED0]">
                <IconShield className="size-5" />
              </span>
              <div>
                <h3 className="text-[16px] font-bold text-[#0F2647]">Atención confidencial</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[#1E4E85]/85">
                  Su información clínica, fotografías diagnósticas y mensajes son manejados bajo
                  protocolos estrictos de confidencialidad. Nada se comparte con terceros sin su
                  consentimiento expreso.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="ubicacion" className="relative w-full bg-[#F0F8FF] py-24 md:py-32">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-center">
            <div className="space-y-5">
              <SectionEyebrow>Ubicación</SectionEyebrow>
              <h2 className="text-balance text-[32px] font-extrabold leading-[1.05] tracking-tight text-[#0F2647] sm:text-[40px] md:text-[44px]">
                Consultorio en Managua, fácil acceso.
              </h2>
              <p className="text-[15.5px] leading-relaxed text-[#1E4E85]/85">
                El consultorio se ubica en el área metropolitana de Managua, con accesos
                principales claramente identificados, parqueo cercano y sala de espera privada.
                Confirmaremos la dirección exacta y referencias al confirmar su cita.
              </p>
              <ul className="space-y-3 text-[14px] text-[#1E4E85]/85">
                <li className="flex items-start gap-3">
                  <span className="mt-1 size-1.5 shrink-0 rounded-full bg-[#48BBF4]" />
                  Indicaciones detalladas enviadas previo a la consulta.
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 size-1.5 shrink-0 rounded-full bg-[#48BBF4]" />
                  Sala de espera privada y trato discreto del personal.
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 size-1.5 shrink-0 rounded-full bg-[#48BBF4]" />
                  Coordinación de citas para pacientes que viajan desde el interior.
                </li>
              </ul>
            </div>

            <div className="relative overflow-hidden rounded-[2rem] border border-[#1E4E85]/8 ring-medical">
              <div className="aspect-[4/3] w-full">
                <iframe
                  title="Ubicación del consultorio en Managua"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=-86.3535%2C12.1018%2C-86.2235%2C12.1718&amp;layer=mapnik&amp;marker=12.1364%2C-86.2514"
                  className="size-full"
                  loading="lazy"
                />
              </div>
              <div className="absolute inset-x-5 bottom-5 flex flex-col gap-1 rounded-2xl border border-white/30 bg-white/90 p-4 backdrop-blur-xl">
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#48BBF4]">
                  Consultorio principal
                </p>
                <p className="text-[15px] font-bold text-[#0F2647]">
                  {SITE.address}, {SITE.city}
                </p>
                <Link
                  href="https://www.openstreetmap.org/?mlat=12.1364&mlon=-86.2514#map=14/12.1364/-86.2514"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-2 text-[12.5px] font-semibold text-[#2F7ED0] hover:text-[#1E4E85]"
                >
                  Ver en mapa abierto
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="relative w-full bg-white py-24 md:py-32">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:items-start">
            <div className="lg:sticky lg:top-32">
              <SectionEyebrow>Preguntas frecuentes</SectionEyebrow>
              <h2 className="mt-5 text-balance text-[32px] font-extrabold leading-[1.05] tracking-tight text-[#0F2647] sm:text-[40px]">
                Resuelva sus dudas antes de la consulta.
              </h2>
              <p className="mt-4 text-[15.5px] leading-relaxed text-[#1E4E85]/85">
                Si su pregunta no aparece aquí, escríbanos directamente. Atender estas dudas con
                claridad forma parte de nuestra atención.
              </p>
            </div>

            <ul className="divide-y divide-[#1E4E85]/10 rounded-[1.75rem] border border-[#1E4E85]/8 bg-white">
              {FAQ.map((item) => (
                <li key={item.q}>
                  <details className="group p-7 [&_summary::-webkit-details-marker]:hidden">
                    <summary className="flex cursor-pointer items-start justify-between gap-6 text-[16px] font-semibold text-[#0F2647] transition-colors duration-300 hover:text-[#2F7ED0]">
                      {item.q}
                      <span className="mt-1 flex size-7 shrink-0 items-center justify-center rounded-full bg-[#F0F8FF] text-[#2F7ED0] transition-transform duration-500 group-open:rotate-45">
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          className="size-3.5"
                        >
                          <path d="M12 5v14M5 12h14" />
                        </svg>
                      </span>
                    </summary>
                    <p className="mt-4 text-[14px] leading-relaxed text-[#1E4E85]/85">
                      {item.a}
                    </p>
                  </details>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
