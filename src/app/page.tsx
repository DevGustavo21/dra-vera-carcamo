import type { Metadata } from "next";
import { HeroHome } from "@/components/home/HeroHome";
import { StatsCounter } from "@/components/home/StatsCounter";
import { CatalogPreview } from "@/components/home/CatalogPreview";
import { ParallaxBanner } from "@/components/home/ParallaxBanner";
import { PatientJourney } from "@/components/home/PatientJourney";
import { HomeCTA } from "@/components/home/HomeCTA";

export const metadata: Metadata = {
  title: "Inicio",
  description:
    "Su salud urológica, nuestra prioridad. Cirugía urológica segura, urología femenina y atención médica especializada con la Dra. Vera Cárcamo en Managua, Nicaragua.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <HeroHome />
      <StatsCounter />
      <CatalogPreview />
      <ParallaxBanner />
      <PatientJourney />
      <HomeCTA />
    </>
  );
}
