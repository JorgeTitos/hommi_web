import Image from "next/image";
import { illustrations, moments, type PastelColor } from "@/content/landing";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

// Clases estáticas para que Tailwind las detecte. Titular en on-<color>, texto en on-<color>-soft.
const pastel: Record<PastelColor, { bg: string; title: string; text: string }> = {
  cielo: { bg: "bg-pastel-cielo", title: "text-on-cielo", text: "text-on-cielo-soft" },
  mantequilla: { bg: "bg-pastel-mantequilla", title: "text-on-mantequilla", text: "text-on-mantequilla-soft" },
  rosa: { bg: "bg-pastel-rosa", title: "text-on-rosa", text: "text-on-rosa-soft" },
  melocoton: { bg: "bg-pastel-melocoton", title: "text-on-melocoton", text: "text-on-melocoton-soft" },
};

export function Moments() {
  return (
    <section className="mx-auto max-w-[1200px] px-4 py-24 md:px-16 md:py-32">
      <SectionHeading eyebrow={moments.eyebrow} title={moments.title} className="mb-12" align="center" />
      <div className="grid gap-4 md:grid-cols-3 md:gap-6">
        {moments.cards.map((c, i) => {
          const ill = illustrations[c.illustration];
          const k = pastel[c.color];
          return (
            <Reveal key={c.title} delay={i * 80}>
              <article className={`flex h-full flex-col rounded-[var(--radius-lg)] p-6 md:p-8 ${k.bg}`}>
                <div style={{ width: c.size[0], height: c.size[1] }}>
                  <Image src={ill.src} width={ill.width} height={ill.height} alt={ill.alt} className="h-full w-full object-contain object-left" sizes="200px" />
                </div>
                <h3 className={`t-title-2 mt-8 mb-3 ${k.title}`}>{c.title}</h3>
                <p className={`m-0 ${k.text}`}>{c.text}</p>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
