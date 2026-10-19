import Image from "next/image";
import { extras, illustrations, type PastelColor } from "@/content/landing";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

// Las tarjetas son blancas (Figma); `color` solo tiñe el título y el texto.
const tint: Record<PastelColor, { title: string; text: string }> = {
  cielo: { title: "text-on-cielo", text: "text-on-cielo-soft" },
  mantequilla: { title: "text-on-mantequilla", text: "text-on-mantequilla-soft" },
  rosa: { title: "text-on-rosa", text: "text-on-rosa-soft" },
  melocoton: { title: "text-on-melocoton", text: "text-on-melocoton-soft" },
};

/*
 * Mosaico (escritorio, Figma): 1192 px de ancho, separación de 24 px.
 *   Fila 1 y 2, en 3 columnas (390 · 390 · 364):
 *     Se ordena solo | Desde el móvil (2 columnas)
 *     Historial      | Búsqueda rápida | Tu hogar compartido
 *   Fila 3, en 2 columnas (584 · 584):
 *     Tu patrimonio y rentabilidad | Tu casa es tuya y tus datos también.
 * Las ilustraciones de las dos tarjetas de arriba flotan y se cortan con el borde.
 * Por debajo de 1024 px todas las tarjetas se apilan, con el mismo alto y ancho y la ilustración debajo del texto.
 */
type Cfg = {
  grid: string;
  /** "float": absoluta en escritorio · "top": encima del texto · "bottom": debajo del texto */
  place: "float" | "top" | "bottom";
  size: string; // tamaño de la ilustración en escritorio (en móvil todas miden igual)
  pos?: string; // posición en escritorio (solo "float")
  extra?: string;
};
const M = "h-[111px] w-[144px]";
const cfg: Cfg[] = [
  { grid: "lg:col-start-1 lg:row-start-1", place: "float", size: `${M} lg:h-[132px] lg:w-[185px]`, pos: "lg:right-8 lg:top-[100px]" },
  { grid: "lg:col-start-2 lg:col-span-2 lg:row-start-1", place: "float", size: `${M} lg:h-[164px] lg:w-[190px]`, pos: "lg:right-[16.5%] lg:top-[59px]" },
  { grid: "lg:col-start-1 lg:row-start-2", place: "top", size: `${M} lg:h-[97px] lg:w-[97px]` },
  { grid: "lg:col-start-2 lg:row-start-2", place: "bottom", size: `${M} lg:h-[93px] lg:w-[151px]` },
  { grid: "lg:col-start-3 lg:row-start-2", place: "top", size: `${M} lg:h-[99px] lg:w-[140px]`, extra: "lg:self-end" },
  { grid: "", place: "top", size: `${M} lg:h-[82px] lg:w-[93px]` },
  { grid: "", place: "bottom", size: `${M} lg:h-[92px] lg:w-[122px]`, extra: "lg:self-end" },
];

export function Extras() {
  const card = (i: number) => {
    const e = extras.items[i];
    const c = cfg[i];
    const ill = illustrations[e.illustration];
    const k = tint[e.color];
    const image = (
      <Image
        src={ill.src} width={ill.width} height={ill.height} alt={ill.alt} sizes="240px"
        className={`object-contain object-left ${c.size} ${c.place === "float" ? `mt-6 lg:absolute lg:mt-0 ${c.pos}` : ""} ${c.extra ?? ""}`}
      />
    );
    return (
      <Reveal key={e.title} delay={(i % 3) * 70} className={`${c.grid} [&>*]:h-full`}>
        <article className={`relative flex min-h-[200px] flex-col gap-6 overflow-hidden rounded-[22px] bg-card p-6 lg:p-8 ${i === 4 ? "lg:pt-6" : ""} justify-between ${c.place === "float" ? "lg:justify-start" : ""}`}>
          {c.place === "top" && image}
          <div>
            <h3 className={`t-title-2 mb-2 mt-0 ${k.title}`}>{e.title}</h3>
            <p className={`m-0 ${k.text}`}>{e.text}</p>
          </div>
          {c.place !== "top" && image}
        </article>
      </Reveal>
    );
  };

  return (
    <section id={extras.id} className="wrap py-12 md:pb-16 md:pt-10">
      <SectionHeading eyebrow={extras.eyebrow} title={extras.title} className="mb-8" />
      <div className="grid auto-rows-fr gap-4 lg:flex lg:flex-col lg:gap-6">
        <div className="contents lg:grid lg:grid-cols-[390fr_390fr_364fr] lg:grid-rows-[206px_260px] lg:gap-6">
          {[0, 1, 2, 3, 4].map(card)}
        </div>
        <div className="contents lg:grid lg:grid-cols-2 lg:grid-rows-[230px] lg:gap-6">
          {[5, 6].map(card)}
        </div>
      </div>
    </section>
  );
}
