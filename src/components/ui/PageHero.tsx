import type { ReactNode } from "react";
import { SectionEyebrow } from "./SectionEyebrow";

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  description: string;
  align?: "left" | "center";
  children?: ReactNode;
}

export function PageHero({
  eyebrow,
  title,
  description,
  align = "left",
  children,
}: PageHeroProps) {
  const isCenter = align === "center";
  return (
    <section className="relative w-full overflow-hidden bg-white pt-[140px] pb-20 md:pt-[160px] md:pb-28">
      <div className="pointer-events-none absolute inset-0 gradient-soft" />
      <div className="pointer-events-none absolute -top-24 right-[-12%] size-[520px] rounded-full bg-[#48BBF4]/14 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 left-[-8%] size-[420px] rounded-full bg-[#2F7ED0]/12 blur-3xl" />

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8">
        <div
          className={`flex flex-col gap-6 ${
            isCenter ? "items-center text-center" : "max-w-3xl"
          }`}
        >
          <SectionEyebrow>{eyebrow}</SectionEyebrow>
          <h1 className="text-balance text-[40px] font-extrabold leading-[1.02] tracking-tight text-[#0F2647] sm:text-[52px] md:text-[64px]">
            {title}
          </h1>
          <p
            className={`text-pretty text-[16px] leading-relaxed text-[#1E4E85]/85 sm:text-[17.5px] ${
              isCenter ? "max-w-2xl" : "max-w-2xl"
            }`}
          >
            {description}
          </p>
          {children && <div className="mt-2 flex flex-wrap items-center gap-3">{children}</div>}
        </div>
      </div>
    </section>
  );
}
