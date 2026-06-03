import { IconQuote, IconStethoscope, IconShield, IconHeart } from "@/components/icons/MedicalIcons";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";

const STEPS = [
  {
    icon: IconStethoscope,
    title: "1 · Consulta inicial",
    body: "Conversación detallada, historia clínica completa y exploración respetuosa para entender el motivo real de la visita.",
  },
  {
    icon: IconShield,
    title: "2 · Plan claro",
    body: "Diagnóstico explicado en lenguaje sencillo, opciones de tratamiento honestas y costos transparentes antes de decidir.",
  },
  {
    icon: IconHeart,
    title: "3 · Acompañamiento",
    body: "Seguimiento cercano durante el tratamiento o procedimiento quirúrgico y controles post-operatorios programados.",
  },
];

export function PatientJourney() {
  return (
    <section className="relative w-full bg-white py-24 md:py-32">
      <div className="mx-auto grid max-w-[1400px] gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_1.2fr] lg:items-center">
        <div className="space-y-6">
          <SectionEyebrow>Cómo trabajamos</SectionEyebrow>
          <h2 className="text-balance text-[34px] font-extrabold leading-[1.05] tracking-tight text-[#0F2647] sm:text-[44px] md:text-[50px]">
            Tres pasos claros para resolver su consulta con tranquilidad.
          </h2>
          <p className="text-pretty text-[15.5px] leading-relaxed text-[#1E4E85]/85 sm:text-[16.5px]">
            Una ruta clínica diseñada para que el paciente entienda cada decisión y se sienta
            acompañado en todo momento. Sin trámites confusos, sin información a medias.
          </p>

          <figure className="mt-6 rounded-2xl border border-[#1E4E85]/10 bg-[#F0F8FF] p-6">
            <IconQuote className="size-6 text-[#2F7ED0]" />
            <blockquote className="mt-3 text-[15.5px] leading-relaxed text-[#1E4E85]">
              La atención fue clara desde el principio. Me explicaron todo, sin tecnicismos, y me
              dieron tiempo para preguntar. Salí con la sensación de estar realmente cuidada.
            </blockquote>
            <figcaption className="mt-4 text-[12.5px] text-[#1E4E85]/70">
              Paciente, consulta de urología femenina · Managua
            </figcaption>
          </figure>
        </div>

        <ol className="relative space-y-4">
          <span
            className="pointer-events-none absolute left-7 top-7 bottom-7 hidden w-px bg-gradient-to-b from-[#48BBF4] via-[#2F7ED0]/40 to-transparent lg:block"
            aria-hidden
          />
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <li
                key={step.title}
                className="relative flex gap-5 rounded-2xl border border-[#1E4E85]/8 bg-white p-6 ring-medical"
              >
                <span className="relative z-10 flex size-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#48BBF4] to-[#2F7ED0] text-white">
                  <Icon className="size-6" />
                </span>
                <div className="flex flex-col gap-2">
                  <h3 className="text-[17px] font-bold tracking-tight text-[#0F2647]">
                    {step.title}
                  </h3>
                  <p className="text-[14px] leading-relaxed text-[#1E4E85]/85">{step.body}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
