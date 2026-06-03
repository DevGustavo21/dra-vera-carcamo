"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { SITE } from "@/lib/site";
import { IconLogoMark, IconArrowRight, IconWhatsapp } from "@/components/icons/MedicalIcons";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const onScroll = (): void => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter,box-shadow] duration-500 ${
        open
          ? "bg-white shadow-[0_1px_0_rgba(30,78,133,0.08)]"
          : scrolled
          ? "bg-white/85 backdrop-blur-xl shadow-[0_1px_0_rgba(30,78,133,0.06)]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-[1400px] items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          className="group flex items-center gap-3 text-[#1E4E85]"
          aria-label="Inicio - Dra. Vera Cárcamo"
        >
          <span className="flex size-10 items-center justify-center rounded-full bg-gradient-to-br from-[#48BBF4] to-[#2F7ED0] text-white ring-1 ring-white/30 ring-offset-1 ring-offset-white/20">
            <IconLogoMark className="size-5" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-[15px] font-bold tracking-tight text-[#0F2647]">
              Dra. Vera Cárcamo
            </span>
            <span className="text-[10.5px] font-medium uppercase tracking-[0.18em] text-[#2F7ED0]">
              Cirugía Urológica
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navegación principal">
          {SITE.nav.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative rounded-full px-4 py-2 text-[13.5px] font-medium transition-colors duration-300 ${
                  active
                    ? "text-[#2F7ED0]"
                    : "text-[#1E4E85]/85 hover:text-[#2F7ED0]"
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute inset-x-3 -bottom-0.5 h-px bg-[#2F7ED0]" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={SITE.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full bg-[#2F7ED0] py-2 pl-5 pr-2 text-[13px] font-semibold text-white shadow-[0_6px_24px_-6px_rgba(47,126,208,0.55)] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-[#1E4E85] hover:shadow-[0_10px_32px_-8px_rgba(30,78,133,0.6)] active:scale-[0.98]"
          >
            <span>Agendar cita</span>
            <span className="flex size-7 items-center justify-center rounded-full bg-white/15 text-white transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5">
              <IconArrowRight className="size-3.5" />
            </span>
          </a>
        </div>

        <button
          type="button"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="relative flex size-11 items-center justify-center rounded-full border border-[#1E4E85]/12 bg-white text-[#1E4E85] shadow-[0_6px_18px_-8px_rgba(30,78,133,0.35)] ring-1 ring-[#1E4E85]/5 lg:hidden"
        >
          <span className="relative block h-3.5 w-5">
            <span
              className={`absolute left-0 top-0 h-[1.5px] w-full origin-center bg-current transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                open ? "translate-y-[6px] rotate-45" : ""
              }`}
            />
            <span
              className={`absolute left-0 top-[6px] h-[1.5px] w-full bg-current transition-opacity duration-300 ${
                open ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute left-0 top-[12px] h-[1.5px] w-full origin-center bg-current transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                open ? "-translate-y-[6px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </div>

      <div
        className={`lg:hidden ${open ? "pointer-events-auto" : "pointer-events-none"}`}
        aria-hidden={!open}
      >
        <div
          className={`fixed inset-0 top-[72px] origin-top bg-white shadow-[0_24px_60px_-20px_rgba(15,38,71,0.25)] transition-opacity duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
            open ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="mx-auto flex h-full max-w-[1400px] flex-col justify-between px-6 pb-12 pt-8">
            <nav className="flex flex-col gap-2" aria-label="Navegación móvil">
              {SITE.nav.map((item, i) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    style={{ transitionDelay: open ? `${120 + i * 70}ms` : "0ms" }}
                    className={`group flex items-center justify-between border-b border-[#1E4E85]/8 py-5 text-[26px] font-bold transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                      open
                        ? "translate-y-0 opacity-100 blur-0"
                        : "translate-y-6 opacity-0 blur-md"
                    } ${active ? "text-[#2F7ED0]" : "text-[#0F2647]"}`}
                  >
                    {item.label}
                    <IconArrowRight className="size-5 text-[#2F7ED0] opacity-60 transition-transform duration-500 group-hover:translate-x-1" />
                  </Link>
                );
              })}
            </nav>
            <div
              className={`flex flex-col gap-3 transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
              }`}
              style={{ transitionDelay: open ? "500ms" : "0ms" }}
            >
              <a
                href={SITE.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-between gap-3 rounded-full bg-[#2F7ED0] py-3 pl-6 pr-3 text-[14px] font-semibold text-white"
              >
                <span className="flex items-center gap-2.5">
                  <IconWhatsapp className="size-4" />
                  WhatsApp directo
                </span>
                <span className="flex size-8 items-center justify-center rounded-full bg-white/15 transition-transform duration-500 group-hover:translate-x-0.5">
                  <IconArrowRight className="size-4" />
                </span>
              </a>
              <p className="text-center text-[12px] text-[#1E4E85]/70">
                {SITE.phoneDisplay} · {SITE.city}
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
