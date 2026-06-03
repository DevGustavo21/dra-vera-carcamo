import Link from "next/link";
import {
  IconStethoscope,
  IconScalpel,
  IconWoman,
  IconArrowRight,
  IconCheck,
} from "@/components/icons/MedicalIcons";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";

interface CatalogBlock {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  href: string;
  hash?: string;
  bullets: string[];
  icon: typeof IconStethoscope;
  tone: "soft" | "deep" | "cyan";
}

const BLOCKS: ReadonlyArray<CatalogBlock> = [
  {
    id: "tratamientos",
    eyebrow: "Tratamientos médicos",
    title: "Diagnóstico clínico y manejo no quirúrgico",
    description:
      "Atención para problemas de próstata, infecciones urinarias, cálculos renales, disfunción eréctil, balanitis, fimosis y enfermedades de transmisión sexual.",
    href: "/servicios",
    hash: "#tratamientos",
    bullets: [
      "Estudios y manejo de próstata",
      "Infecciones urinarias y ETS",
      "Disfunción eréctil",
    ],
    icon: IconStethoscope,
    tone: "soft",
  },
  {
    id: "cirugias",
    eyebrow: "Cirugías urológicas",
    title: "Procedimientos seguros con tecnología actual",
    description:
      "Circuncisión, vasectomía, varicocelectomía e hidrocelectomía con protocolos quirúrgicos rigurosos y acompañamiento post-operatorio personalizado.",
    href: "/servicios",
    hash: "#cirugias",
    bullets: [
      "Circuncisión y vasectomía",
      "Varicocelectomía",
      "Hidrocelectomía",
    ],
    icon: IconScalpel,
    tone: "deep",
  },
  {
    id: "femenina",
    eyebrow: "Urología femenina",
    title: "Una consulta pensada también para mujeres",
    description:
      "Síntomas urinarios frecuentes en mujeres atendidos con discreción: urgencia, dolor al orinar, incontinencia, presión en la vejiga y más.",
    href: "/servicios",
    hash: "#urologia-femenina",
    bullets: [
      "Incontinencia urinaria",
      "Urgencia y dolor al orinar",
      "Atención confidencial",
    ],
    icon: IconWoman,
    tone: "cyan",
  },
];

const toneStyles: Record<CatalogBlock["tone"], { card: string; tag: string; icon: string }> = {
  soft: {
    card: "bg-white",
    tag: "bg-[#F0F8FF] text-[#2F7ED0]",
    icon: "bg-[#F0F8FF] text-[#2F7ED0]",
  },
  deep: {
    card: "bg-[#0F2647] text-white",
    tag: "bg-white/10 text-[#48BBF4]",
    icon: "bg-white/10 text-[#48BBF4]",
  },
  cyan: {
    card: "bg-gradient-to-br from-[#48BBF4] to-[#2F7ED0] text-white",
    tag: "bg-white/15 text-white",
    icon: "bg-white/15 text-white",
  },
};

export function CatalogPreview() {
  return (
    <section className="relative w-full bg-white py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl space-y-5">
            <SectionEyebrow>Catálogo clínico</SectionEyebrow>
            <h2 className="text-balance text-[34px] font-extrabold leading-[1.05] tracking-tight text-[#0F2647] sm:text-[44px] md:text-[52px]">
              Tres caminos para cuidar su salud urológica.
            </h2>
            <p className="max-w-xl text-[15.5px] leading-relaxed text-[#1E4E85]/85 sm:text-[16.5px]">
              Cada área de práctica está diseñada para resolver una necesidad clínica concreta,
              con protocolos claros, comunicación honesta y un trato respetuoso.
            </p>
          </div>
          <Link
            href="/servicios"
            className="group inline-flex items-center gap-2 self-start text-[14px] font-semibold text-[#2F7ED0] sm:self-end"
          >
            Explorar el catálogo completo
            <IconArrowRight className="size-4 transition-transform duration-500 group-hover:translate-x-1" />
          </Link>
        </div>

        <ul className="mt-14 grid gap-6 lg:grid-cols-3">
          {BLOCKS.map((block) => {
            const styles = toneStyles[block.tone];
            const Icon = block.icon;
            const isDark = block.tone !== "soft";
            return (
              <li key={block.id}>
                <Link
                  href={`${block.href}${block.hash ?? ""}`}
                  className={`group relative flex h-full flex-col gap-6 overflow-hidden rounded-[1.75rem] p-7 transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${styles.card} ${
                    isDark
                      ? "ring-1 ring-white/10 hover:-translate-y-1"
                      : "ring-1 ring-[#1E4E85]/8 hover:-translate-y-1 hover:shadow-[0_28px_70px_-30px_rgba(30,78,133,0.4)]"
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <span
                      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.18em] ${styles.tag}`}
                    >
                      {block.eyebrow}
                    </span>
                    <span
                      className={`flex size-11 items-center justify-center rounded-full transition-transform duration-500 group-hover:scale-105 ${styles.icon}`}
                    >
                      <Icon className="size-5" />
                    </span>
                  </div>

                  <h3
                    className={`text-balance text-[22px] font-bold leading-[1.15] tracking-tight sm:text-[24px] ${
                      isDark ? "text-white" : "text-[#0F2647]"
                    }`}
                  >
                    {block.title}
                  </h3>

                  <p
                    className={`text-[14px] leading-relaxed ${
                      isDark ? "text-white/80" : "text-[#1E4E85]/85"
                    }`}
                  >
                    {block.description}
                  </p>

                  <ul className="mt-auto space-y-2.5">
                    {block.bullets.map((b) => (
                      <li
                        key={b}
                        className={`flex items-start gap-2 text-[13.5px] ${
                          isDark ? "text-white/85" : "text-[#1E4E85]/90"
                        }`}
                      >
                        <IconCheck
                          className={`mt-0.5 size-4 shrink-0 ${
                            isDark ? "text-[#48BBF4]" : "text-[#2F7ED0]"
                          }`}
                        />
                        {b}
                      </li>
                    ))}
                  </ul>

                  <span
                    className={`mt-2 inline-flex items-center gap-2 text-[13px] font-semibold ${
                      isDark ? "text-white" : "text-[#2F7ED0]"
                    }`}
                  >
                    Conocer más
                    <IconArrowRight className="size-4 transition-transform duration-500 group-hover:translate-x-1" />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
