import Image from "next/image";
import { problema } from "@/content/empresas";
import { Reveal } from "../Reveal";

/** «Problema»: cabecera centrada, tres tarjetas (una por segmento) y tres cifras con su fuente debajo. */
export function Problema() {
  return (
    <section className="wrap py-16 lg:py-32">
      <header className="mx-auto flex max-w-[820px] flex-col items-center gap-3 text-center lg:gap-4">
        <Reveal><p className="eyebrow">{problema.eyebrow}</p></Reveal>
        <Reveal delay={80}><h2 className="text-[32px] leading-[38px] font-semibold tracking-[-0.02em] text-ink lg:text-[50px] lg:leading-[60px]">{problema.title}</h2></Reveal>
        <Reveal delay={160}><p className="max-w-[640px] text-[17px] leading-[26px] text-ink-muted lg:text-[19px] lg:leading-[30px]">{problema.text}</p></Reveal>
      </header>

      <ul className="m-0 mt-10 grid list-none grid-cols-1 gap-4 p-0 lg:mt-16 lg:grid-cols-3 lg:gap-6">
        {problema.cards.map((c, i) => (
          <li key={c.title} className="flex">
            <Reveal delay={i * 100} className="flex w-full">
              <article className="flex w-full flex-col gap-8 rounded-3xl bg-white px-6 pt-8 pb-8 lg:px-8 lg:pb-10">
                <div className="problema-ill flex h-[170px] items-end">
                  <Image src={c.illustration} width={200} height={150} alt="" unoptimized className="h-[150px] w-auto max-w-full" />
                </div>
                <div className="flex flex-col gap-3">
                  <p className="text-[13px] leading-[18px] font-semibold tracking-[0.2em] text-ink-muted uppercase">{c.segment}</p>
                  <h3 className="text-[20px] leading-7 font-semibold text-ink lg:text-[22px]">{c.title}</h3>
                  <p className="text-[16px] leading-[26px] text-ink-muted">{c.text}</p>
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>

      <div className="mt-12 flex flex-col gap-5 lg:mt-16">
        <ul className="m-0 grid list-none grid-cols-1 gap-8 p-0 lg:grid-cols-3 lg:gap-6">
          {problema.figures.map((f) => (
            <li key={f.text} className="problema-figure border-t border-ink pt-7">
              <p className="text-[56px] leading-[64px] font-semibold tracking-[-0.02em] text-ink tabular-nums lg:text-[64px] lg:leading-[72px]">
                <span className="problema-count" data-value={f.value}>{f.value}</span>{f.suffix}
              </p>
              <p className="mt-2 text-[17px] leading-[26px] text-ink-soft">{f.text}</p>
            </li>
          ))}
        </ul>
        <p className="text-[14px] leading-5 text-ink-muted">{problema.source}</p>
      </div>
    </section>
  );
}
