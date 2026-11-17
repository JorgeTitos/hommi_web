import { diaADia } from "@/content/landing";
import { Illustration } from "./Illustration";
import { Reveal } from "./Reveal";

// Posición de cada ilustración respecto al texto de su tarjeta (Figma, a 1440) y alto en móvil.
const OFFSET = [22, 22, -16];
const MOBILE_H = ["h-[154px]", "h-[140px]", "h-[140px]"];

export function DiaADia() {
  return (
    <section className="wrap pt-12 pb-24 lg:py-32">
      <header className="flex flex-col items-center gap-3 text-center lg:gap-4">
        <Reveal><p className="eyebrow">{diaADia.eyebrow}</p></Reveal>
        <Reveal delay={80}>
          <h2 className="h2">{diaADia.title.split("\n").map((l, i) => <span key={i} className="block">{l}</span>)}</h2>
        </Reveal>
      </header>
      <div className="mt-12 flex flex-col gap-12 lg:mt-8 lg:flex-row lg:gap-6">
        {diaADia.cards.map((c, i) => (
          <Reveal key={c.title} delay={160 + i * 100} className="lg:flex-1">
            <article className="flex flex-col items-center gap-2 text-center lg:min-h-[456px] lg:items-stretch lg:gap-8 lg:rounded-[22px] lg:p-8 lg:text-left">
              <div className="flex h-[154px] items-center justify-center lg:h-[200px] lg:items-start lg:justify-start">
                <Illustration name={c.illustration} className={`${MOBILE_H[i]} w-auto max-w-none lg:ml-[var(--off)] lg:h-auto`} style={{ "--off": `${OFFSET[i]}px` } as React.CSSProperties} />
              </div>
              <div className="flex flex-col gap-2 lg:gap-3">
                <h3 className="text-[20px] leading-[26px] lg:leading-[22px]">{c.title}</h3>
                <p className="text-[16px] leading-6 text-ink-muted lg:leading-[26px]">{c.text}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
