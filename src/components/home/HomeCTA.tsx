import { LinkButton } from "@/components/ui/Button";
import { IconWhatsapp, IconPhone } from "@/components/icons/MedicalIcons";
import { SITE } from "@/lib/site";

export function HomeCTA() {
  return (
    <section className="relative w-full bg-white pb-24 md:pb-32">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-[2rem] border border-[#1E4E85]/10 bg-gradient-to-br from-[#0F2647] via-[#1E4E85] to-[#2F7ED0] p-10 ring-medical sm:p-14 md:p-20">
          <div
            className="pointer-events-none absolute inset-0 opacity-60 mix-blend-overlay"
            style={{
              backgroundImage:
                "radial-gradient(60% 60% at 80% 20%, rgba(72,187,244,0.55) 0%, rgba(15,38,71,0) 60%), radial-gradient(70% 60% at 0% 100%, rgba(72,187,244,0.25) 0%, rgba(15,38,71,0) 60%)",
            }}
          />

          <div className="relative grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end">
            <div className="space-y-6 text-white">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#48BBF4] ring-1 ring-white/15">
                Reserve su consulta
              </span>
              <h2 className="text-balance text-[34px] font-extrabold leading-[1.05] tracking-tight text-white sm:text-[44px] md:text-[52px]">
                Cuidar su salud urológica empieza con una conversación honesta.
              </h2>
              <p className="max-w-xl text-[15.5px] leading-relaxed text-white/85 sm:text-[17px]">
                Agende su cita por WhatsApp o llamada directa. La Dra. Vera Cárcamo y su equipo
                le atenderán con discreción, claridad y respeto absoluto a su privacidad.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <LinkButton href="/contacto" variant="secondary">
                  Agendar consulta
                </LinkButton>
                <LinkButton href={SITE.whatsapp} variant="ghost" external className="text-white hover:text-[#48BBF4]">
                  <span className="inline-flex items-center gap-2">
                    <IconWhatsapp className="size-4" />
                    Escribir por WhatsApp
                  </span>
                </LinkButton>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <a
                href={`tel:+${SITE.phoneRaw}`}
                className="group flex items-center gap-4 rounded-2xl border border-white/15 bg-white/8 p-5 text-white backdrop-blur-md transition-colors hover:bg-white/12"
              >
                <span className="flex size-11 items-center justify-center rounded-full bg-white/15 text-[#48BBF4]">
                  <IconPhone className="size-5" />
                </span>
                <span className="leading-tight">
                  <span className="block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-white/70">
                    Llamada directa
                  </span>
                  <span className="block text-[17px] font-bold">{SITE.phoneDisplay}</span>
                </span>
              </a>
              <a
                href={SITE.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-2xl border border-white/15 bg-white/8 p-5 text-white backdrop-blur-md transition-colors hover:bg-white/12"
              >
                <span className="flex size-11 items-center justify-center rounded-full bg-white/15 text-[#48BBF4]">
                  <IconWhatsapp className="size-5" />
                </span>
                <span className="leading-tight">
                  <span className="block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-white/70">
                    WhatsApp 24/7
                  </span>
                  <span className="block text-[17px] font-bold">{SITE.phoneLocal}</span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
