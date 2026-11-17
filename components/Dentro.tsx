"use client";
import { useMotionValueEvent, useScroll } from "motion/react";
import { useRef, useState } from "react";
import { dentro } from "@/content/landing";
import { Phone } from "./Phone";
import { Reveal } from "./Reveal";

const screens = dentro.steps.map((s) => s.screen);

/**
 * «Dentro de Hommi». Escritorio: sección de ~300 vh con un contenedor sticky de 100 vh y un único mockup que
 * cambia de pantalla según el progreso del scroll (0–33 % · 33–66 % · 66–100 %). Al terminar el paso 3 se suelta.
 * Móvil y movimiento reducido: sin sticky; los tres pasos apilados (texto encima y mockup debajo).
 */
export function Dentro() {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });
  const toStep = (v: number) => (v < 1 / 3 ? 0 : v < 2 / 3 ? 1 : 2);
  useMotionValueEvent(scrollYProgress, "change", (v) => setActive((a) => { const s = toStep(v); return s === a ? a : s; }));

  // Cada texto ocupa la misma celda; el saliente sube 12 px y se desvanece, el entrante llega desde 12 px más abajo (350 ms, 80 ms después de la pantalla).
  const textStyle = (i: number): React.CSSProperties => {
    const on = i === active;
    const dy = on ? 0 : i < active ? -12 : 12;
    const t = `${on ? "350ms ease-out 80ms" : "350ms ease-out 0ms"}`;
    return { opacity: on ? 1 : 0, transform: `translateY(${dy}px)`, transition: `opacity ${t}, transform ${t}` };
  };

  return (
    <section id={dentro.id}>
      <header className="wrap flex flex-col items-center gap-3 pt-12 pb-0 text-center lg:gap-4 lg:pt-16">
        <Reveal><p className="eyebrow">{dentro.eyebrow}</p></Reveal>
        <Reveal delay={80}>
          <h2 className="h2">{dentro.title.split("\n").map((l, i) => <span key={i} className="block">{l}</span>)}</h2>
        </Reveal>
      </header>

      {/* Móvil / movimiento reducido: pasos apilados */}
      <ol className="dentro-mobile wrap m-0 mt-16 flex list-none flex-col gap-16 pb-24 lg:hidden">
        {dentro.steps.map((s) => (
          <li key={s.n} className="flex flex-col items-center gap-8 text-center">
            <Reveal>
              <div className="mx-auto flex max-w-[460px] flex-col items-center gap-2">
                <p className="text-[13px] leading-[18px] font-medium text-ink-muted">{s.n}</p>
                <h3 className="text-[24px] leading-[30px] tracking-[-0.01em]">{s.title}</h3>
                <p className="text-[16px] leading-6 text-ink-muted">{s.text}</p>
              </div>
            </Reveal>
            <Reveal delay={80}><Phone screens={[s.screen]} width={296} alt={s.alt} /></Reveal>
          </li>
        ))}
      </ol>

      {/* Escritorio: bloque largo con el contenedor fijo */}
      <div ref={track} className="dentro-desktop relative mt-8 hidden h-[300svh] lg:block">
        <div className="wrap sticky top-0 flex h-svh items-center">
          <div className="grid w-full grid-cols-[1fr_auto_1fr] items-center gap-10">
            <div className="flex max-w-[261px] flex-col gap-8">
              <div className="grid">
                {dentro.steps.map((s, i) => (
                  <div key={s.n} className="[grid-area:1/1]" style={textStyle(i)} aria-hidden={i !== active}>
                    <p className="text-[15px] leading-[22px] font-medium text-ink-muted">{s.n}</p>
                    <h3 className="mt-3 text-[26px] leading-[34px] tracking-[-0.01em]">{s.title}</h3>
                  </div>
                ))}
              </div>
              <div className="flex gap-2" aria-hidden>
                {dentro.steps.map((s, i) => <span key={s.n} className={`h-[2px] w-6 transition-colors duration-300 ${i === active ? "bg-ink" : "bg-line"}`} />)}
              </div>
            </div>

            <Phone
              screens={screens}
              active={active}
              width={329}
              alt={dentro.steps[active].alt}
              className="[width:min(329px,calc((100svh-48px)*0.518))]!"
            />

            <div className="grid max-w-[261px] justify-self-end">
              {dentro.steps.map((s, i) => (
                <p key={s.n} className="text-[19px] leading-[30px] text-ink-muted [grid-area:1/1]" style={textStyle(i)} aria-hidden={i !== active}>{s.text}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
