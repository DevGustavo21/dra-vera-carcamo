import type { ReactNode } from "react";

interface SectionEyebrowProps {
  children: ReactNode;
  className?: string;
}

export function SectionEyebrow({ children, className = "" }: SectionEyebrowProps) {
  return (
    <span
      className={`w-fit inline-flex items-center gap-2 rounded-full bg-[#F0F8FF] px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#2F7ED0] ${className}`}
    >
      <span className="size-1.5 rounded-full bg-[#48BBF4]" aria-hidden />
      {children}
    </span>
  );
}
