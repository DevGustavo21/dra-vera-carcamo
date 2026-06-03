"use client";

import { useState, type FormEvent } from "react";
import { ActionButton } from "@/components/ui/Button";
import { IconCheck, IconWhatsapp } from "@/components/icons/MedicalIcons";
import { SITE } from "@/lib/site";

interface FormState {
  name: string;
  phone: string;
  email: string;
  reason: string;
  message: string;
  consent: boolean;
}

const REASONS = [
  "Consulta inicial general",
  "Cirugía programada",
  "Urología femenina",
  "Paquetes preventivos",
  "Seguimiento post-operatorio",
  "Otro motivo",
] as const;

const INITIAL: FormState = {
  name: "",
  phone: "",
  email: "",
  reason: REASONS[0],
  message: "",
  consent: false,
};

export function ContactForm() {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [submitted, setSubmitted] = useState<boolean>(false);

  function update<K extends keyof FormState>(key: K, value: FormState[K]): void {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    const text = [
      `Hola, soy ${form.name}.`,
      `Motivo: ${form.reason}.`,
      form.message ? `Detalle: ${form.message}` : null,
      `Teléfono: ${form.phone}`,
      form.email ? `Correo: ${form.email}` : null,
    ]
      .filter(Boolean)
      .join("\n");
    const url = `${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setSubmitted(true);
  }

  const inputBase =
    "w-full rounded-2xl border border-[#1E4E85]/12 bg-white px-4 py-3 text-[14px] text-[#0F2647] placeholder:text-[#1E4E85]/45 outline-none transition-all duration-300 focus:border-[#2F7ED0] focus:ring-2 focus:ring-[#48BBF4]/30";
  const labelBase =
    "flex flex-col gap-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#1E4E85]";

  if (submitted) {
    return (
      <div className="surface-card-elevated flex flex-col items-start gap-5 p-8">
        <span className="flex size-12 items-center justify-center rounded-full bg-[#F0F8FF] text-[#2F7ED0]">
          <IconCheck className="size-5" />
        </span>
        <div className="space-y-3">
          <h3 className="text-[22px] font-bold tracking-tight text-[#0F2647]">
            Su mensaje fue enviado por WhatsApp.
          </h3>
          <p className="text-[14px] leading-relaxed text-[#1E4E85]/85">
            Si la ventana de WhatsApp no se abrió automáticamente, puede contactarnos de forma
            directa en el botón inferior. Le responderemos lo antes posible en horario hábil.
          </p>
        </div>
        <a
          href={SITE.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-[#2F7ED0] py-3 pl-5 pr-5 text-[13px] font-semibold text-white transition-colors duration-500 hover:bg-[#1E4E85]"
        >
          <IconWhatsapp className="size-4" />
          Abrir WhatsApp
        </a>
        <button
          type="button"
          onClick={() => {
            setForm(INITIAL);
            setSubmitted(false);
          }}
          className="text-[13px] font-semibold text-[#2F7ED0] hover:text-[#1E4E85]"
        >
          Enviar otro mensaje
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate={false}
      className="surface-card-elevated flex flex-col gap-5 p-7 sm:p-8"
    >
      <div className="space-y-2">
        <h3 className="text-[22px] font-bold tracking-tight text-[#0F2647]">
          Reserve su consulta en pocos pasos
        </h3>
        <p className="text-[13.5px] leading-relaxed text-[#1E4E85]/80">
          Complete sus datos y enviaremos su solicitud directamente al WhatsApp del consultorio.
          Su información es tratada con absoluta confidencialidad.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className={labelBase}>
          Nombre completo
          <input
            type="text"
            required
            minLength={2}
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            placeholder="Ej: María Gómez"
            className={inputBase}
            autoComplete="name"
          />
        </label>
        <label className={labelBase}>
          Teléfono
          <input
            type="tel"
            required
            pattern="[0-9 +()-]{7,}"
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
            placeholder="+505 8000-0000"
            className={inputBase}
            autoComplete="tel"
          />
        </label>
      </div>

      <label className={labelBase}>
        Correo electrónico (opcional)
        <input
          type="email"
          value={form.email}
          onChange={(e) => update("email", e.target.value)}
          placeholder="ejemplo@correo.com"
          className={inputBase}
          autoComplete="email"
        />
      </label>

      <label className={labelBase}>
        Motivo de la consulta
        <select
          required
          value={form.reason}
          onChange={(e) => update("reason", e.target.value)}
          className={inputBase}
        >
          {REASONS.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
      </label>

      <label className={labelBase}>
        Cuéntenos brevemente su consulta
        <textarea
          required
          minLength={10}
          rows={4}
          value={form.message}
          onChange={(e) => update("message", e.target.value)}
          placeholder="Describa síntomas, fecha aproximada y cualquier información relevante."
          className={`${inputBase} resize-none`}
        />
      </label>

      <label className="flex items-start gap-3 text-[12.5px] leading-relaxed text-[#1E4E85]/85">
        <input
          type="checkbox"
          required
          checked={form.consent}
          onChange={(e) => update("consent", e.target.checked)}
          className="mt-0.5 size-4 shrink-0 rounded border border-[#1E4E85]/30 text-[#2F7ED0] focus:ring-2 focus:ring-[#48BBF4]/30"
        />
        <span>
          Acepto que la consulta sea atendida de forma confidencial y autorizo el contacto por
          WhatsApp o llamada en horario laboral.
        </span>
      </label>

      <div className="flex flex-wrap items-center gap-3 pt-2">
        <ActionButton type="submit" variant="primary">
          Enviar por WhatsApp
        </ActionButton>
        <span className="text-[12.5px] text-[#1E4E85]/65">
          Tiempo promedio de respuesta: menos de 4 horas hábiles.
        </span>
      </div>
    </form>
  );
}
