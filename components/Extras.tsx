import Image from "next/image";
import { extras, illustrations, type PastelColor } from "@/content/landing";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const pastel: Record<PastelColor, { bg: string; title: string; text: string }> = {
  cielo: { bg: "bg-pastel-cielo", title: "text-on-cielo", text: "text-on-cielo-soft" },
  mantequilla: { bg: "bg-pastel-mantequilla", title: "text-on-mantequilla", text: "text-on-mantequilla-soft" },
  rosa: { bg: "bg-pastel-rosa", title: "text-on-rosa", text: "text-on-rosa-soft" },
  melocoton: { bg: "bg-pastel-melocoton", title: "text-on-melocoton", text: "text-on-melocoton-soft" },
};

/*
 * Mosaico de 5 tarjetas (escritorio, 3 columnas × 2 filas), igual que en Figma:
 *   Se ordena solo | Desde el móvil (2 columnas)
 *   Historial      | Búsqueda rápida | Para tu pareja también
 * Las ilustraciones de las dos tarjetas de arriba van flotando abajo a la derecha y se cortan con el borde.
 * En móvil todas las tarjetas van apiladas, con el mismo alto y ancho, y se reordenan para no repetir color seguido (mantequilla ≠ mantequilla).
 */
type Cfg = {
  grid: string;
  /** "float": absoluta en escritorio · "top": encima del texto · "bottom": debajo del texto */
  place: "float" | "top" | "bottom";
  size: string; // tamaño de la ilustración en escritorio (en móvil todas miden como la del gato)
  pos?: string; // posición en escritorio (solo "float")
  extra?: string;
  /** orden en móvil (en escritorio cada tarjeta tiene su sitio fijo) */
  order: string;
};
const M = "h-[111px] w-[144px]"; // en móvil todas las ilustraciones miden igual
const cfg: Cfg[] = [
  { order: "order-1", grid: "md:col-start-1 md:row-start-1", place: "float", size: `${M} md:h-[132px] md:w-[185px]`, pos: "md:right-8 md:top-[100px]" },
  { order: "order-2", grid: "md:col-start-2 md:col-span-2 md:row-start-1", place: "float", size: `${M} md:h-[164px] md:w-[190px]`, pos: "md:right-[57px] md:top-[59px]" },
  { order: "order-4", grid: "md:col-start-1 md:row-start-2", place: "top", size: `${M} md:h-[97px] md:w-[97px]` },
  { order: "order-3", grid: "md:col-start-2 md:row-start-2", place: "bottom", size: `${M} md:h-[93px] md:w-[151px]` },
  { order: "order-5", grid: "md:col-start-3 md:row-start-2", place: "top", size: `${M} md:h-[99px] md:w-[140px]`, extra: "md:self-end" },
];

export function Extras() {
  return (
    <section id={extras.id} className="mx-auto max-w-[1200px] px-4 py-24 md:px-16 md:py-32">
      <SectionHeading eyebrow={extras.eyebrow} title={extras.title} className="mb-12" />
      <div className="grid auto-rows-fr gap-4 md:auto-rows-auto md:grid-cols-3 md:grid-rows-[206px_260px] md:gap-6">
        {extras.items.map((e, i) => {
          const c = cfg[i];
          const ill = illustrations[e.illustration];
          const k = pastel[e.color];
          const image = (
            <Image
              src={ill.src} width={ill.width} height={ill.height} alt={ill.alt} sizes="240px"
              className={`object-contain object-left ${c.size} ${c.place === "float" ? `mt-6 md:absolute md:mt-0 ${c.pos}` : ""} ${c.extra ?? ""}`}
            />
          );
          const text = (
            <div>
              <h3 className={`t-title-2 mb-2 mt-0 ${k.title}`}>{e.title}</h3>
              <p className={`m-0 ${k.text}`}>{e.text}</p>
            </div>
          );
          return (
            <Reveal key={e.title} delay={(i % 3) * 70} className={`${c.order} md:order-none ${c.grid} [&>*]:h-full`}>
              <article className={`relative flex min-h-[200px] flex-col gap-6 overflow-hidden rounded-[var(--radius-lg)] p-6 md:p-8 ${i === 4 ? "md:pt-6" : ""} justify-between ${c.place === "float" ? "md:justify-start" : ""} ${k.bg}`}>
                {c.place === "top" && image}
                {text}
                {c.place !== "top" && image}
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
