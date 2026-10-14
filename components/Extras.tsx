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

// Mosaico de tarjetas de distinto tamaño (escritorio, 3 columnas):
//   A alta | B ancha      | D alta
//   A      | C     (col 2)| D
//   E      | F     (col 2)| D
// En móvil, todas apiladas.
const slots = [
  { span: "md:row-span-2", layout: "tall" },
  { span: "md:col-span-2", layout: "wide" },
  { span: "", layout: "small" },
  { span: "md:row-span-2", layout: "tall" },
  { span: "", layout: "small" },
  { span: "", layout: "small" },
] as const;

const imgHeight = { tall: "h-[200px] md:h-[300px]", wide: "h-[140px] md:h-[190px]", small: "h-[110px] md:h-[120px]" };

export function Extras() {
  return (
    <section className="mx-auto max-w-[1200px] px-4 py-24 md:px-16 md:py-32">
      <SectionHeading eyebrow={extras.eyebrow} title={extras.title} className="mb-12" />
      <div className="grid auto-rows-[minmax(230px,auto)] gap-4 md:grid-cols-3 md:gap-6">
        {extras.items.map((e, i) => {
          const slot = slots[i];
          const ill = illustrations[e.illustration];
          const k = pastel[e.color];
          const wide = slot.layout === "wide";
          return (
            <Reveal key={e.title} delay={(i % 3) * 70} className={`${slot.span} [&>*]:h-full`}>
              <article className={`flex h-full flex-col gap-6 rounded-[var(--radius-lg)] p-6 md:p-8 ${k.bg} ${wide ? "md:flex-row md:items-center md:gap-10" : ""}`}>
                <div className={`flex items-center ${slot.layout === "tall" ? "flex-1 justify-center" : wide ? "md:w-[42%] md:justify-center" : ""}`}>
                  <Image src={ill.src} width={ill.width} height={ill.height} alt={ill.alt} className={`w-auto max-w-full ${imgHeight[slot.layout]}`} sizes="320px" />
                </div>
                <div className={wide ? "md:flex-1" : ""}>
                  <h3 className={`t-title-2 mb-2 mt-0 ${k.title}`}>{e.title}</h3>
                  <p className={`m-0 ${k.text}`}>{e.text}</p>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
