import Link from "next/link";
import { SITE } from "@/lib/site";
import {
  IconLogoMark,
  IconWhatsapp,
  IconPhone,
  IconMail,
  IconMapPin,
  IconClock,
  IconArrowRight,
} from "@/components/icons/MedicalIcons";

const footerColumns = [
  {
    title: "Atención clínica",
    links: [
      { label: "Sobre la doctora", href: "/sobre-mi" },
      { label: "Servicios urológicos", href: "/servicios" },
      { label: "Urología femenina", href: "/servicios#urologia-femenina" },
      { label: "Paquetes preventivos", href: "/paquetes" },
    ],
  },
  {
    title: "Visita y contacto",
    links: [
      { label: "Agendar consulta", href: "/contacto" },
      { label: "Horarios de atención", href: "/contacto#horarios" },
      { label: "Ubicación en Managua", href: "/contacto#ubicacion" },
      { label: "Preguntas frecuentes", href: "/contacto#faq" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative w-full overflow-hidden bg-[#0F2647] text-white">
      <div className="pointer-events-none absolute -left-32 -top-32 size-[420px] rounded-full bg-[#48BBF4]/12 blur-3xl" />
      <div className="pointer-events-none absolute -right-40 bottom-0 size-[520px] rounded-full bg-[#2F7ED0]/18 blur-3xl" />

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="grid gap-14 border-b border-white/10 py-20 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div className="space-y-6">
            <Link href="/" className="inline-flex items-center gap-3" aria-label="Inicio">
              <span className="flex size-11 items-center justify-center rounded-full bg-gradient-to-br from-[#48BBF4] to-[#2F7ED0] text-white ring-1 ring-white/20">
                <IconLogoMark className="size-5" />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="text-[16px] font-bold tracking-tight">Dra. Vera Cárcamo</span>
                <span className="text-[10.5px] font-medium uppercase tracking-[0.18em] text-[#48BBF4]">
                  Cirugía Urológica
                </span>
              </span>
            </Link>
            <p className="max-w-sm text-[14px] leading-relaxed text-white/70">
              Atención urológica especializada para hombres y mujeres en Nicaragua. Cirugía
              segura, diagnóstico oportuno y consultas estrictamente confidenciales.
            </p>
            <a
              href={SITE.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-white py-2.5 pl-5 pr-2 text-[13px] font-semibold text-[#0F2647] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-[#48BBF4] hover:text-white"
            >
              <IconWhatsapp className="size-4" />
              <span>Escribir por WhatsApp</span>
              <span className="flex size-7 items-center justify-center rounded-full bg-[#0F2647]/10 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:bg-white/15">
                <IconArrowRight className="size-3.5" />
              </span>
            </a>
          </div>

          {footerColumns.map((col) => (
            <div key={col.title}>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#48BBF4]">
                {col.title}
              </h3>
              <ul className="mt-5 space-y-3">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="group inline-flex items-center gap-2 text-[14px] text-white/75 transition-colors duration-300 hover:text-white"
                    >
                      <span>{link.label}</span>
                      <IconArrowRight className="size-3 opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="space-y-5">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#48BBF4]">
              Información del consultorio
            </h3>
            <ul className="space-y-4 text-[14px] text-white/80">
              <li className="flex items-start gap-3">
                <IconPhone className="mt-0.5 size-4 shrink-0 text-[#48BBF4]" />
                <a href={`tel:+${SITE.phoneRaw}`} className="hover:text-white">
                  {SITE.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <IconMail className="mt-0.5 size-4 shrink-0 text-[#48BBF4]" />
                <a href={`mailto:${SITE.email}`} className="hover:text-white">
                  {SITE.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <IconMapPin className="mt-0.5 size-4 shrink-0 text-[#48BBF4]" />
                <span>{SITE.address}, {SITE.city}</span>
              </li>
              <li className="flex items-start gap-3">
                <IconClock className="mt-0.5 size-4 shrink-0 text-[#48BBF4]" />
                <span>Lun a Vie 8 a.m. – 5 p.m. · Sáb 8 a.m. – 12 m.</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 py-8 text-[12px] text-white/55 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {SITE.doctor}. Todos los derechos reservados.
          </p>
          <p className="text-white/45">
            Atención médica especializada en Managua, Nicaragua.
          </p>
        </div>
      </div>
    </footer>
  );
}
