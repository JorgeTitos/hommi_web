import Image from "next/image";
import { queEs } from "@/content/empresas";
import { Phone } from "../Phone";
import { Reveal } from "../Reveal";
import { Parallax } from "./Parallax";
import { StatusBadge } from "./StatusBadge";

/** «Qué es Hommi»: cabecera partida (título a la izquierda, texto a la derecha) y bento. A propósito distinto del texto revelado de la home. */
export function QueEsEmpresas() {
  return (
    <section id={queEs.id} className="wrap py-16 lg:py-32">
      <header className="flex flex-col gap-6 lg:flex-row lg:items-end lg:gap-20">
        <div className="flex flex-col gap-3 lg:flex-1 lg:gap-4">
          <Reveal><p className="eyebrow">{queEs.eyebrow}</p></Reveal>
          <Reveal delay={80}><h2 className="text-[32px] leading-[38px] font-semibold tracking-[-0.02em] text-ink lg:text-[50px] lg:leading-[60px]">{queEs.title}</h2></Reveal>
        </div>
        <Reveal delay={160} className="flex flex-col items-start gap-4 lg:flex-1">
          <p className="text-[17px] leading-[26px] text-ink-muted lg:text-[19px] lg:leading-[30px]">{queEs.text}</p>
          <StatusBadge tone="neutral">{queEs.beta}</StatusBadge>
        </Reveal>
      </header>

      <div className="mt-10 flex flex-col gap-4 lg:mt-14 lg:flex-row lg:gap-6">
        {/* Tarjeta grande con el mockup */}
        <Reveal className="lg:w-[500px] lg:shrink-0">
          <div className="relative h-[560px] overflow-hidden rounded-[28px] bg-paper-deep">
            <div className="absolute top-8 right-6 left-6 flex flex-col gap-2 lg:top-9 lg:right-9 lg:left-9">
              <p className="text-[13px] leading-[18px] font-semibold tracking-[0.2em] text-ink-muted uppercase">{queEs.tile.eyebrow}</p>
              <p className="text-[20px] leading-[28px] font-semibold text-ink lg:text-[22px] lg:leading-[30px]">{queEs.tile.title}</p>
            </div>
            {/* El mockup sube hasta 40 px ligado al scroll mientras la sección cruza la pantalla */}
            <div className="absolute top-[158px] left-1/2 -translate-x-1/2 lg:left-[85px] lg:translate-x-0">
              <Parallax distance={40}><Phone screens={[queEs.tile.mockup]} width={329} alt={queEs.tile.alt} /></Parallax>
            </div>
            <div className="queEs-card absolute top-[440px] left-4 flex items-center gap-3 rounded-2xl border border-line bg-white px-4 py-[14px] shadow-[0_12px_32px_rgba(20,20,18,0.1)] lg:left-9">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-paper">
                <Image src="/empresas/iconos/documento.svg" width={20} height={20} alt="" unoptimized />
              </span>
              <div className="whitespace-nowrap">
                <p className="text-[14px] leading-5 font-semibold text-ink">{queEs.tile.card.title}</p>
                <p className="text-[12px] leading-4 text-ink-muted">{queEs.tile.card.text}</p>
              </div>
              <StatusBadge tone="ok" className="queEs-badge">{queEs.tile.card.badge}</StatusBadge>
            </div>
          </div>
        </Reveal>

        {/* Rejilla de 2 × 2 */}
        <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-2 lg:min-w-0 lg:flex-1 lg:gap-6">
          {queEs.grid.map((g, i) => (
            <li key={g.title} className="flex">
              <Reveal delay={i * 80} className="flex w-full">
                <article className="queEs-tile flex min-h-[220px] w-full flex-col justify-between gap-8 rounded-3xl bg-white p-6 transition-transform duration-200 lg:p-7 lg:hover:-translate-y-0.5">
                  <span className="queEs-icon flex h-[52px] w-[52px] items-center justify-center rounded-full bg-paper">
                    <Image src={`/empresas/iconos/${g.icon}.svg`} width={26} height={26} alt="" unoptimized />
                  </span>
                  <div className="flex flex-col gap-2">
                    <h3 className="text-[20px] leading-7 font-semibold text-ink lg:text-[22px]">{g.title}</h3>
                    <p className="text-[16px] leading-6 text-ink-muted">{g.text}</p>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
