import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { IconArrowRight } from "@/components/icons/MedicalIcons";

type ButtonVariant = "primary" | "secondary" | "ghost";

interface CommonProps {
  variant?: ButtonVariant;
  children: ReactNode;
  withArrow?: boolean;
  className?: string;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-[#2F7ED0] text-white shadow-[0_8px_30px_-8px_rgba(47,126,208,0.55)] hover:bg-[#1E4E85] hover:shadow-[0_14px_40px_-10px_rgba(30,78,133,0.6)]",
  secondary:
    "bg-white text-[#1E4E85] ring-1 ring-[#1E4E85]/12 shadow-[0_4px_18px_-8px_rgba(30,78,133,0.18)] hover:ring-[#2F7ED0]/40 hover:text-[#2F7ED0]",
  ghost:
    "bg-transparent text-[#1E4E85] hover:text-[#2F7ED0]",
};

const innerIconBg: Record<ButtonVariant, string> = {
  primary: "bg-white/15 text-white",
  secondary: "bg-[#F0F8FF] text-[#2F7ED0]",
  ghost: "bg-[#F0F8FF] text-[#2F7ED0]",
};

const base =
  "group inline-flex items-center gap-2 rounded-full py-3 pl-6 pr-3 text-[14px] font-semibold leading-none transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.98]";

interface LinkButtonProps
  extends CommonProps,
    Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "children" | "className"> {
  href: string;
  external?: boolean;
}

export function LinkButton({
  href,
  external,
  variant = "primary",
  withArrow = true,
  children,
  className = "",
  ...rest
}: LinkButtonProps) {
  const classes = `${base} ${variantStyles[variant]} ${withArrow ? "" : "pr-6"} ${className}`;
  const inner = (
    <>
      <span>{children}</span>
      {withArrow && (
        <span
          className={`flex size-8 items-center justify-center rounded-full transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 ${innerIconBg[variant]}`}
        >
          <IconArrowRight className="size-3.5" />
        </span>
      )}
    </>
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        {...rest}
      >
        {inner}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...rest}>
      {inner}
    </Link>
  );
}

interface ActionButtonProps
  extends CommonProps,
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "className"> {}

export function ActionButton({
  variant = "primary",
  withArrow = true,
  children,
  className = "",
  ...rest
}: ActionButtonProps) {
  const classes = `${base} ${variantStyles[variant]} ${withArrow ? "" : "pr-6"} ${className}`;
  return (
    <button className={classes} {...rest}>
      <span>{children}</span>
      {withArrow && (
        <span
          className={`flex size-8 items-center justify-center rounded-full transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 ${innerIconBg[variant]}`}
        >
          <IconArrowRight className="size-3.5" />
        </span>
      )}
    </button>
  );
}
