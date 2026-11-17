"use client";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { illustrations, queEs } from "@/content/landing";
import { Illustration } from "./Illustration";

const LINE = "#D8D4C9";
const INK = "#141413";
const n = queEs.tokens.length;

/** Cada palabra pasa de «line» a «ink» según el progreso del scroll; el color se interpola de forma continua. */
function Token({ token, i, progress }: { token: (typeof queEs.tokens)[number]; i: number; progress: MotionValue<number> }) {
  const start = 0.04 + 0.78 * (i / (n - 1));
  const range = [start, start + 0.1];
  const color = useTransform(progress, range, [LINE, INK]);
  const opacity = useTransform(progress, range, [0.3, 1]);
  if (typeof token === "string") return <motion.span className="qe-word" style={{ color }}>{token}</motion.span>;
  const il = illustrations[token.icon];
  return (
    <motion.span className="qe-icon inline-flex" style={{ opacity }} aria-hidden>
      <Illustration name={token.icon} width={il.width} height={il.height} className="h-[1.357em] w-auto max-w-none lg:h-[1.29em]" />
    </motion.span>
  );
}

/**
 * «¿Qué es Hommi?»: la sección queda fijada (sticky, centrada en vertical) durante ~150 vh de scroll
 * (~120 vh en móvil) y el texto se va revelando. Con movimiento reducido se ve entero y sin fijar.
 */
export function QueEs() {
  const track = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });
  return (
    <section id={queEs.id}>
      <div ref={track} className="qe-track relative h-[220svh] lg:h-[250svh]">
        <div className="qe-sticky sticky top-0 flex h-svh flex-col items-center justify-center px-5 lg:px-[124px]">
          <p className="eyebrow text-center">{queEs.eyebrow}</p>
          <p className="mt-6 flex max-w-[350px] flex-wrap items-center justify-center gap-x-[7px] gap-y-[5px] text-center text-[28px] leading-9 font-medium tracking-[-0.02em] lg:mt-10 lg:max-w-[1080px] lg:gap-x-[14px] lg:gap-y-2 lg:text-[clamp(34px,3.33vw,48px)] lg:leading-[1.25]">
            {queEs.tokens.map((t, i) => <Token key={i} token={t} i={i} progress={scrollYProgress} />)}
          </p>
        </div>
      </div>
    </section>
  );
}
