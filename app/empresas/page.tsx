import type { Metadata } from "next";
import { DemoModal } from "@/components/DemoModal";
import { Footer } from "@/components/Footer";
import { ComoFunciona } from "@/components/empresas/ComoFunciona";
import { FaqEmpresas } from "@/components/empresas/FaqEmpresas";
import { HeroEmpresas } from "@/components/empresas/HeroEmpresas";
import { Piloto } from "@/components/empresas/Piloto";
import { Problema } from "@/components/empresas/Problema";
import { QueEsEmpresas } from "@/components/empresas/QueEsEmpresas";
import { Solucion } from "@/components/empresas/Solucion";
import { metadata as seo } from "@/content/empresas";

export const metadata: Metadata = {
  title: seo.title,
  description: seo.description,
  alternates: { canonical: seo.path }, // metadataBase (lib/site.ts) lo convierte en https://www.hommi.es/empresas
  openGraph: {
    title: seo.title,
    description: seo.description,
    url: seo.path,
    locale: "es_ES",
    type: "website",
    siteName: "Hommi",
    // La imagen para compartir es app/empresas/opengraph-image.jpg (1200×630), que Next añade sola.
  },
  twitter: { card: "summary_large_image", title: seo.title, description: seo.description },
};

export default function Empresas() {
  return (
    <>
      <main>
        <HeroEmpresas />
        <QueEsEmpresas />
        <Problema />
        <Solucion />
        <ComoFunciona />
        <FaqEmpresas />
        <Piloto />
      </main>
      {/* Espacio inferior para que el selector fijo no tape el final del footer (Figma: 96 px escritorio, 88 px móvil). */}
      <div className="bg-paper-deep pb-[88px] lg:pb-[96px]">
        <Footer />
      </div>
      <DemoModal />
    </>
  );
}
