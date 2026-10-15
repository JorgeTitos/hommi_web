"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { how, illustrations } from "@/content/landing";
import { Reveal } from "./Reveal";

/*
 * Cada paso es una fila horizontal (texto a un lado, tarjeta visual al otro) y las filas van una debajo de otra.
 * Las tarjetas visuales son ejemplos hechos con componentes del design system (Badge, DocumentRow, Field).
 * TODO: sustituir por capturas reales cuando haya producto.
 */
function ShotCard() {
  // Paso 1: añadir un papel
  return (
    <div aria-hidden className="hg-card p-6 md:p-8">
      <p className="t-heading mt-0 mb-5 text-ink">Añadir a Hommi</p>
      <div className="mb-6 flex h-[190px] items-center justify-center rounded-[var(--radius-md)] bg-pastel-mantequilla">
        <div className="w-[140px] rotate-3 rounded-[var(--radius-sm)] bg-card p-4">
          <div className="mb-3 h-2 w-16 rounded-full bg-line" />
          {[100, 82, 92, 58].map((w, i) => <div key={i} className="mb-2 h-2 rounded-full bg-paper-deep" style={{ width: `${w}%` }} />)}
          <div className="hg-mono mt-3 text-[15px] font-medium text-ink">1.240 €</div>
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        {["Hacer una foto", "Subir un PDF", "Reenviar un email"].map((c, i) => (
          <span key={c} className={`rounded-full px-4 py-2 text-[14px] font-medium ${i === 0 ? "bg-ink text-on-ink" : "border border-line-strong text-ink-soft"}`}>{c}</span>
        ))}
      </div>
    </div>
  );
}

function SortedCard() {
  // Paso 2: Hommi lo lee y lo guarda
  const rows: Array<[string, string, boolean]> = [
    ["Qué es", "Factura de caldera", false],
    ["Fecha", "12/03/2024", true],
    ["Importe", "1.240 €", true],
    ["Garantía hasta", "12/03/2027", true],
  ];
  return (
    <div aria-hidden className="hg-card p-6 md:p-8">
      <div className="mb-5 flex items-center justify-between gap-3">
        <p className="t-heading m-0 text-ink">Factura caldera.pdf</p>
        <span className="hg-badge hg-badge--ok">En vigor</span>
      </div>
      <dl className="m-0 divide-y divide-line">
        {rows.map(([k, v, mono]) => (
          <div key={k} className="flex items-baseline justify-between gap-4 py-3">
            <dt className="text-[14px] text-ink-muted">{k}</dt>
            <dd className={`m-0 text-[15px] text-ink ${mono ? "hg-mono font-medium" : "font-medium"}`}>{v}</dd>
          </div>
        ))}
      </dl>
      <p className="t-small m-0 rounded-[var(--radius-sm)] bg-pastel-cielo px-3 py-2 text-ink-soft">Guardado en Equipos › Caldera</p>
    </div>
  );
}

function SearchCard() {
  // Paso 3: búsqueda
  const results: Array<[string, string, string, string]> = [
    ["Factura de la caldera", "factura · 12/03/2024", "En vigor", "hg-badge--ok"],
    ["Garantía de la caldera", "garantía · hasta 12/03/2027", "En vigor", "hg-badge--ok"],
    ["Manual de la caldera", "manual · PDF", "Sin fecha", "hg-badge--warn"],
  ];
  return (
    <div aria-hidden className="hg-card p-6 md:p-8">
      <div className="mb-5 flex h-[52px] items-center rounded-[var(--radius-md)] border-[length:var(--stroke-control)] border-line-strong px-4 text-[16px] text-ink">
        caldera<span className="ml-0.5 h-5 w-px bg-ink" />
      </div>
      <div className="flex flex-col gap-3">
        {results.map(([t, m, b, c]) => (
          <div key={t} className="flex items-center gap-3 rounded-[var(--radius-md)] bg-paper px-3 py-3">
            <div className="h-10 w-10 shrink-0 rounded-[var(--radius-sm)] bg-paper-deep" />
            <div className="min-w-0 flex-1">
              <p className="m-0 text-[15px] leading-5 font-semibold text-ink">{t}</p>
              <p className="hg-mono m-0 text-[12px] leading-4 text-ink-muted">{m}</p>
            </div>
            <span className={`hg-badge ${c} shrink-0`}>{b}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const cards = [ShotCard, SortedCard, SearchCard];

// Dónde (en vh, medido desde el inicio del bloque) empieza cada paso al hacer scroll en escritorio.
const STEP_STARTS = [0, 110, 190, 300];

/**
 * Escritorio: el bloque se queda fijo (sticky) mientras haces scroll. A la izquierda se van acumulando los títulos
 * de los pasos (el paso actual muestra además su texto; los anteriores se quedan solo con el título; el tercero
 * muestra siempre su texto) y a la derecha cambia la tarjeta.
 * Móvil: cada paso apilado, texto y luego su tarjeta.
 */
export function HowItWorks() {
  const house = illustrations.casa;
  const [active, setActive] = useState(0);
  const triggers = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i)); }),
      { rootMargin: "-50% 0px -50% 0px" },
    );
    triggers.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section id={how.id} className="mx-auto max-w-[1200px] px-4 py-24 md:px-16 md:pb-0 md:pt-32">
      {/* Cabecera con la casita al lado del titular (posición de Figma: 635 px de 1072, a 58 px de la parte superior) */}
      <div className="relative mb-12 md:mb-8">
        <p className="t-eyebrow mb-4 mt-0">{how.eyebrow}</p>
        <h2 className="t-display-l max-w-[700px]">
          {how.title.split("\n").map((l, i) => <span key={i}>{i > 0 && <br />}{l}</span>)}
        </h2>
        <Image src={house.src} width={house.width} height={house.height} alt="" className="absolute left-[59.2%] top-[58px] hidden h-[100px] w-[96px] object-contain md:block" sizes="96px" />
      </div>

      {/* Móvil: pasos apilados */}
      <ol className="m-0 flex list-none flex-col gap-16 p-0 md:hidden">
        {how.steps.map((s, i) => {
          const Card = cards[i];
          return (
            <li key={s.n} className="flex flex-col gap-8">
              <Reveal>
                <p className="hg-mono mt-0 mb-3 text-[15px] font-medium text-ink-muted">{s.n}</p>
                <h3 className="t-title-1 mb-4">{s.title}</h3>
                <p className="m-0 max-w-[36ch] text-[19px] leading-[30px] text-ink-muted">{s.text}</p>
              </Reveal>
              <div className="w-full max-w-[520px]"><Card /></div>
            </li>
          );
        })}
      </ol>

      {/* Escritorio: bloque largo con un tramo por paso; dentro, el contenido fijo */}
      <div className="relative hidden md:block" style={{ height: `${STEP_STARTS[3]}svh` }}>
        {how.steps.map((s, i) => (
          <div
            key={s.n}
            data-i={i}
            ref={(el) => { triggers.current[i] = el; }}
            aria-hidden
            className="pointer-events-none absolute inset-x-0"
            style={{ top: `${STEP_STARTS[i]}svh`, height: `${STEP_STARTS[i + 1] - STEP_STARTS[i]}svh` }}
          />
        ))}
        <div className="sticky top-16 flex h-[calc(100svh-4rem)] items-center">
          <div className="grid w-full grid-cols-2 items-center gap-16">
            <ol className="m-0 flex list-none flex-col gap-8 p-0">
              {how.steps.map((s, i) => (
                <li
                  key={s.n}
                  aria-hidden={i > active}
                  className={`transition-[opacity,transform] duration-500 ${i <= active ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
                >
                  <p className="hg-mono mt-0 mb-3 text-[15px] font-medium text-ink-muted">{s.n}</p>
                  <h3 className="t-title-1 m-0">{s.title}</h3>
                  <div className={`grid transition-[grid-template-rows,opacity] duration-500 ${i === active ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                    <div className="overflow-hidden">
                      <p className="m-0 max-w-[36ch] pt-4 text-[19px] leading-[30px] text-ink-muted">{s.text}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
            <div className="grid">
              {cards.map((Card, i) => (
                <div key={i} className={`col-start-1 row-start-1 w-full max-w-[504px] justify-self-end transition-opacity duration-500 ${i === active ? "opacity-100" : "pointer-events-none opacity-0"}`} aria-hidden={i !== active}>
                  <Card />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
