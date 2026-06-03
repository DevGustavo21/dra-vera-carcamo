import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const baseProps: IconProps = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

export function IconKidney(props: IconProps) {
  return (
    <svg {...baseProps} {...props}>
      <path d="M8.5 3.5c-3.2 0-5.5 2.6-5.5 6.5 0 4.5 2.5 10.5 9 10.5s9-6 9-10.5c0-3.9-2.3-6.5-5.5-6.5-1.7 0-2.8.9-3.5 2-.7-1.1-1.8-2-3.5-2Z" />
      <path d="M12 11v6" />
      <path d="M9.5 14h5" />
    </svg>
  );
}

export function IconBladder(props: IconProps) {
  return (
    <svg {...baseProps} {...props}>
      <path d="M5 10c0-2 1.5-3.5 4-3.5h6c2.5 0 4 1.5 4 3.5v3a7 7 0 0 1-7 7 7 7 0 0 1-7-7v-3Z" />
      <path d="M9 6.5V4a3 3 0 0 1 6 0v2.5" />
      <path d="M12 13v4" />
    </svg>
  );
}

export function IconProstate(props: IconProps) {
  return (
    <svg {...baseProps} {...props}>
      <path d="M12 3c-3.5 0-6 2.8-6 6.2 0 2.7 1.4 4 2.7 5.6.9 1.1 1.3 2 1.3 3.7v2.5h4v-2.5c0-1.7.4-2.6 1.3-3.7C16.6 13.2 18 11.9 18 9.2 18 5.8 15.5 3 12 3Z" />
      <path d="M10 17h4" />
    </svg>
  );
}

export function IconShield(props: IconProps) {
  return (
    <svg {...baseProps} {...props}>
      <path d="M12 3 4.5 6v6c0 4.5 3 8.4 7.5 9 4.5-.6 7.5-4.5 7.5-9V6L12 3Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

export function IconStone(props: IconProps) {
  return (
    <svg {...baseProps} {...props}>
      <path d="M5 13c0-3.5 3-7 7-7 4 0 7 2.5 7 6 0 4-3 7.5-8 7.5-3.5 0-6-2-6-6.5Z" />
      <path d="M8.5 11.5c.5-1 1.5-1.8 2.7-2" />
    </svg>
  );
}

export function IconFlame(props: IconProps) {
  return (
    <svg {...baseProps} {...props}>
      <path d="M12 3c1 3 4 4.5 4 8.5 0 2.5-1.8 5.5-4 5.5s-4-3-4-5.5C8 9.5 9 7.5 10 6c.5-1 1.5-2 2-3Z" />
      <path d="M12 13c.6 1.4 2 2 2 3.5 0 1.4-.9 2.5-2 2.5s-2-1.1-2-2.5c0-1.5 1.4-2.1 2-3.5Z" />
    </svg>
  );
}

export function IconScalpel(props: IconProps) {
  return (
    <svg {...baseProps} {...props}>
      <path d="m3 21 7-7" />
      <path d="m10 14 7-7c1.5-1.5 4-1.5 4 1l-7 7-4-1Z" />
      <path d="m14 10 3 3" />
    </svg>
  );
}

export function IconStethoscope(props: IconProps) {
  return (
    <svg {...baseProps} {...props}>
      <path d="M6 3v6a4 4 0 0 0 8 0V3" />
      <path d="M10 13v3a4 4 0 0 0 4 4 4 4 0 0 0 4-4v-3" />
      <circle cx="18" cy="9" r="2" />
    </svg>
  );
}

export function IconMicroscope(props: IconProps) {
  return (
    <svg {...baseProps} {...props}>
      <path d="M6 18h12" />
      <path d="M8 21h8" />
      <path d="M14 4 9 9l3 3 5-5-3-3Z" />
      <path d="m9 9-2 2 3 3 2-2" />
      <path d="M10 15a5 5 0 0 0 5 3" />
    </svg>
  );
}

export function IconHeart(props: IconProps) {
  return (
    <svg {...baseProps} {...props}>
      <path d="M12 20s-7-4.5-7-10.5C5 6.5 7.5 4 10.5 4c1.5 0 2.7.7 3.5 2 .8-1.3 2-2 3.5-2 3 0 5.5 2.5 5.5 5.5 0 6-7 10.5-7 10.5Z" />
    </svg>
  );
}

export function IconWoman(props: IconProps) {
  return (
    <svg {...baseProps} {...props}>
      <circle cx="12" cy="5" r="2.5" />
      <path d="M9 9h6l1.5 6h-2l-.5 6h-4l-.5-6h-2L9 9Z" />
    </svg>
  );
}

export function IconDroplet(props: IconProps) {
  return (
    <svg {...baseProps} {...props}>
      <path d="M12 3s6 7.2 6 11.2A6 6 0 0 1 12 21a6 6 0 0 1-6-6.8C6 10.2 12 3 12 3Z" />
      <path d="M9.5 14a3 3 0 0 0 2.5 3" />
    </svg>
  );
}

export function IconMoon(props: IconProps) {
  return (
    <svg {...baseProps} {...props}>
      <path d="M21 13.5A8.5 8.5 0 1 1 10.5 3a7 7 0 0 0 10.5 10.5Z" />
    </svg>
  );
}

export function IconArrowRight(props: IconProps) {
  return (
    <svg {...baseProps} {...props}>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

export function IconCheck(props: IconProps) {
  return (
    <svg {...baseProps} {...props}>
      <path d="m5 12 5 5 9-11" />
    </svg>
  );
}

export function IconPhone(props: IconProps) {
  return (
    <svg {...baseProps} {...props}>
      <path d="M5 4.5A1.5 1.5 0 0 1 6.5 3h2.2c.7 0 1.3.5 1.5 1.2l.8 3a1.5 1.5 0 0 1-.4 1.5L9.2 10a13 13 0 0 0 4.8 4.8l1.3-1.4a1.5 1.5 0 0 1 1.5-.4l3 .8c.7.2 1.2.8 1.2 1.5v2.2A1.5 1.5 0 0 1 19.5 19C10.9 19 5 13.1 5 4.5Z" />
    </svg>
  );
}

export function IconWhatsapp(props: IconProps) {
  return (
    <svg {...baseProps} fill="currentColor" stroke="none" {...props}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413" />
    </svg>
  );
}

export function IconMail(props: IconProps) {
  return (
    <svg {...baseProps} {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

export function IconMapPin(props: IconProps) {
  return (
    <svg {...baseProps} {...props}>
      <path d="M12 21s7-6.5 7-12a7 7 0 1 0-14 0c0 5.5 7 12 7 12Z" />
      <circle cx="12" cy="9" r="2.5" />
    </svg>
  );
}

export function IconClock(props: IconProps) {
  return (
    <svg {...baseProps} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

export function IconQuote(props: IconProps) {
  return (
    <svg {...baseProps} {...props}>
      <path d="M7 7h4v4H7c0 3 1 4 3 5v2c-4-1-6-3-6-7V7Z" />
      <path d="M14 7h4v4h-4c0 3 1 4 3 5v2c-4-1-6-3-6-7V7Z" />
    </svg>
  );
}

export function IconLogoMark(props: IconProps) {
  return (
    <svg {...baseProps} viewBox="0 0 32 32" {...props}>
      <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="1.25" fill="none" />
      <path
        d="M16 7v18M9 12c2 0 3 2 3 4s-1 4-3 4M23 12c-2 0-3 2-3 4s1 4 3 4"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}
