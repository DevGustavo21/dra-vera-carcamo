export const SITE = {
  doctor: "Dra. Vera Cárcamo",
  specialty: "Cirugía Urológica",
  city: "Managua, Nicaragua",
  phoneRaw: "50582919035",
  phoneDisplay: "+505 8291-9035",
  phoneLocal: "8291-9035",
  whatsapp: "https://wa.me/50582919035",
  email: "contacto@dravera-carcamo.com",
  address: "Centro Médico, Managua",
  schedule: [
    { day: "Lunes a Viernes", hours: "8:00 a.m. – 5:00 p.m." },
    { day: "Sábados", hours: "8:00 a.m. – 12:00 m." },
    { day: "Emergencias", hours: "Atención 24/7 vía WhatsApp" },
  ],
  nav: [
    { label: "Inicio", href: "/" },
    { label: "Sobre mí", href: "/sobre-mi" },
    { label: "Servicios", href: "/servicios" },
    { label: "Paquetes", href: "/paquetes" },
    { label: "Contacto", href: "/contacto" },
  ],
} as const;

export type NavItem = (typeof SITE.nav)[number];
