import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { RouteScrollReset } from "@/components/layout/RouteScrollReset";
import { SITE } from "@/lib/site";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://dravera-carcamo.com"),
  title: {
    default: `${SITE.doctor} | Especialista en Cirugía Urológica | Managua, Nicaragua`,
    template: `%s | ${SITE.doctor}`,
  },
  description:
    "Atención urológica especializada para hombres y mujeres en Managua, Nicaragua. Cirugía urológica segura, urología femenina, tratamientos médicos y consultas estrictamente confidenciales.",
  keywords: [
    "urólogo en Nicaragua",
    "cirugía urológica Managua",
    "urología femenina",
    "Dra. Vera Cárcamo",
    "circuncisión Managua",
    "vasectomía Nicaragua",
    "piedras en los riñones",
    "infecciones urinarias",
    "incontinencia urinaria",
    "disfunción eréctil tratamiento",
  ],
  authors: [{ name: SITE.doctor }],
  openGraph: {
    type: "website",
    locale: "es_NI",
    title: `${SITE.doctor} | Cirugía Urológica`,
    description:
      "Su salud urológica, nuestra prioridad. Profesionalismo, ética y experiencia en Managua, Nicaragua.",
    siteName: SITE.doctor,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.doctor} | Cirugía Urológica`,
    description:
      "Atención urológica especializada para hombres y mujeres en Nicaragua.",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#2F7ED0",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-NI" className={montserrat.variable} data-scroll-behavior="smooth">
      <body className="min-h-[100dvh] bg-white antialiased grain">
        <RouteScrollReset />
        <Navbar />
        <main id="content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
