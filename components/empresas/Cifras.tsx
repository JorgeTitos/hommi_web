"use client";
import { animate, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

type Figure = { value: number; suffix: string; text: string };

/** Una cifra: el filete superior se dibuja de 0 al 100 % (600 ms) y el número cuenta de 0 a su valor (1.200 ms, ease-out). Una sola vez. */
function Cifra({ f }: { f: Figure }) {
  const li = useRef<HTMLLIElement>(null);
  const num = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = li.current, n = num.current;
    if (!el || !n || reduce || typeof IntersectionObserver === "undefined") return;
    // Se «arma» al montar (filete a 0 y número a 0); sin JavaScript o con movimiento reducido se ve el valor final.
    el.dataset.armed = "true";
    n.textContent = "0";
    let controls: { stop: () => void } | undefined;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      delete el.dataset.armed;
      controls = animate(0, f.value, { duration: 1.2, ease: "easeOut", onUpdate: (v) => { n.textContent = String(Math.round(v)); } });
    }, { threshold: 0.5 });
    io.observe(el);
    return () => { io.disconnect(); controls?.stop(); n.textContent = String(f.value); delete el.dataset.armed; };
  }, [f.value, reduce]);

  return (
    <li ref={li} className="problema-figure relative pt-7">
      <span aria-hidden className="problema-line absolute top-0 left-0 h-px w-full bg-ink" />
      <p className="text-[56px] leading-[64px] font-semibold tracking-[-0.02em] text-ink tabular-nums lg:text-[64px] lg:leading-[72px]">
        <span ref={num}>{f.value}</span>{f.suffix}
      </p>
      <p className="mt-2 text-[17px] leading-[26px] text-ink-soft">{f.text}</p>
    </li>
  );
}

export function Cifras({ figures }: { figures: readonly Figure[] }) {
  return (
    <ul className="m-0 grid list-none grid-cols-1 gap-8 p-0 lg:grid-cols-3 lg:gap-6">
      {figures.map((f) => <Cifra key={f.text} f={f} />)}
    </ul>
  );
}
