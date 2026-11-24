import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { hero, metadata as seo } from "@/content/empresas";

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
    // Al definir openGraph aquí se pierde la imagen del layout raíz, así que se indica a mano.
    // TODO: imagen para compartir propia de /empresas (esta es la de la home, de la lista de espera).
    images: [{ url: "/opengraph-image.jpg", width: 1200, height: 630, alt: seo.imageAlt }],
  },
  twitter: { card: "summary_large_image", title: seo.title, description: seo.description, images: [{ url: "/twitter-image.jpg", width: 1200, height: 630, alt: seo.imageAlt }] },
};

export default function Empresas() {
  return (
    <>
      <main>
        {/* Fase 1: marcador de posición. Las secciones llegan en la fase 2. */}
        <section className="wrap py-24">
          <p className="eyebrow">{hero.eyebrow}</p>
          <h1 className="mt-4 text-[42px] leading-[46px] font-semibold tracking-[-0.03em] lg:text-[68px] lg:leading-[1.03]">{hero.title}</h1>
          <p className="mt-4 max-w-[560px] text-ink-muted">{hero.subtitle}</p>
        </section>
      </main>
      {/* Espacio inferior para que el selector fijo no tape el final del footer (Figma: 96 px escritorio, 88 px móvil). */}
      <div className="bg-paper-deep pb-[88px] lg:pb-[96px]">
        <Footer />
      </div>
    </>
  );
}
