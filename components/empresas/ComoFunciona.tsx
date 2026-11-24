"use client";
import { type MotionValue, motion, useInView, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { useRef, useState } from "react";
import { comoFunciona } from "@/content/empresas";
import { Reveal } from "../Reveal";

type Step = (typeof comoFunciona.steps)[number];
const n = comoFunciona.steps.length;

function Header({ reveal }: { reveal: boolean }) {
  const eyebrow = <p className="eyebrow">{comoFunciona.eyebrow}</p>;
  const title = <h2 className="max-w-[820px] text-[32px] leading-[38px] font-semibold tracking-[-0.02em] text-ink lg:text-[50px] lg:leading-[60px]">{comoFunciona.title}</h2>;
  return (
    <header className="flex flex-col items-center gap-3 text-center lg:gap-4">
      {reveal ? <Reveal>{eyebrow}</Reveal> : eyebrow}
      {reveal ? <Reveal delay={80}>{title}</Reveal> : title}
    </header>
  );
}

function BoxBody({ step, on, bar }: { step: Step; on: boolean; bar: React.ReactNode }) {
  return (
    <div className={`flex h-full w-full flex-col gap-4 rounded-2xl bg-white px-6 pt-6 pb-7 transition-opacity duration-[250ms] ease-out ${on ? "opacity-100" : "opacity-60"}`}>
      <div className="h-1 w-full overflow-hidden rounded-sm bg-line" aria-hidden>{bar}</div>
      <p className={`text-[15px] leading-5 font-semibold transition-colors duration-[250ms] ${on ? "text-ink" : "text-ink-muted"}`}>{step.n}</p>
      <div className="flex flex-col gap-2">
        <h3 className={`text-[20px] leading-[26px] font-semibold transition-colors duration-[250ms] ${on ? "text-ink" : "text-ink-soft"}`}>{step.title}</h3>
        <p className="text-[16px] leading-6 text-ink-muted">{step.text}</p>
      </div>
    </div>
  );
}

/** Escritorio: la barra de cada paso se llena de forma continua con su cuarto del progreso total (0–25 %, 25–50 %…). */
function DesktopStep({ step, i, progress, active }: { step: Step; i: number; progress: MotionValue<number>; active: number }) {
  const fill = useTransform(progress, [i / n, (i + 1) / n], [0, 1], { clamp: true });
  return <li className="flex"><BoxBody step={step} on={i <= active} bar={<motion.div style={{ scaleX: fill }} className="h-1 w-full origin-left rounded-sm bg-ink" />} /></li>;
}

/** Móvil: sin sticky; cada barra se llena (600 ms) cuando su caja entra en pantalla. */
function MobileStep({ step, i }: { step: Step; i: number }) {
  const ref = useRef<HTMLLIElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.6 });
  return (
    <li ref={ref} className="flex">
      <Reveal delay={i * 80} className="flex w-full">
        <BoxBody step={step} on bar={<div className="como-fill h-1 w-full rounded-sm bg-ink" style={{ transform: `scaleX(${seen ? 1 : 0})` }} />} />
      </Reveal>
    </li>
  );
}

/**
 * «Cómo funciona»: cuatro cajas con una barra de 4 px arriba. En escritorio la sección queda fija (sticky, centrada en vertical)
 * durante ~200 vh de scroll y las barras se llenan una detrás de otra; al terminar el paso 04 se suelta.
 * Móvil, alturas bajas y movimiento reducido (con las barras ya llenas): cajas apiladas, ver empresas.css.
 */
export function ComoFunciona() {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => setActive(Math.min(n - 1, Math.max(0, Math.floor(v * n)))));

  return (
    <section id={comoFunciona.id}>
      {/* Escritorio */}
      <div ref={track} className="como-desktop relative h-[300svh]">
        <div className="wrap sticky top-0 flex h-svh flex-col items-center justify-center gap-16">
          <Header reveal={false} />
          <ol className="m-0 grid w-full list-none grid-cols-4 gap-4 p-0">
            {comoFunciona.steps.map((s, i) => <DesktopStep key={s.n} step={s} i={i} progress={scrollYProgress} active={active} />)}
          </ol>
        </div>
      </div>
      {/* Móvil / movimiento reducido */}
      <div className="como-mobile wrap py-16 lg:py-32">
        <Header reveal />
        <ol className="m-0 mt-10 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {comoFunciona.steps.map((s, i) => <MobileStep key={s.n} step={s} i={i} />)}
        </ol>
      </div>
    </section>
  );
}
