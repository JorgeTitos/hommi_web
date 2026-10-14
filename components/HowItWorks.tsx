"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { how, illustrations } from "@/content/landing";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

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
      <div className="relative mb-6 flex h-[190px] items-center justify-center rounded-[var(--radius-md)] bg-paper-deep">
        {/* esquinas del visor */}
        {["left-4 top-4 border-l-2 border-t-2", "right-4 top-4 border-r-2 border-t-2", "left-4 bottom-4 border-l-2 border-b-2", "right-4 bottom-4 border-r-2 border-b-2"].map((c) => (
          <span key={c} className={`absolute h-6 w-6 border-ink ${c}`} />
        ))}
        <div className="w-[140px] -rotate-3 rounded-[var(--radius-sm)] bg-card p-4" style={{ boxShadow: "var(--shadow-card)" }}>
          <div className="mb-3 h-2.5 w-16 rounded-full bg-line" />
          {[100, 82, 92, 58].map((w, i) => <div key={i} className="mb-2 h-2 rounded-full bg-paper-deep" style={{ width: `${w}%` }} />)}
          <div className="hg-mono mt-3 text-[13px] font-medium text-ink">1.240 €</div>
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
      <p className="t-small mt-4 mb-0 rounded-[var(--radius-sm)] bg-paper px-3 py-2 text-ink-soft">Guardado en Equipos › Caldera</p>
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

/**
 * Textos a la izquierda; tarjetas a la derecha, fijas (sticky) en escritorio, que cambian según el paso visible.
 * Móvil: cada paso apilado, texto y luego su tarjeta.
 */
export function HowItWorks() {
  const cat = illustrations.gato;
  const [active, setActive] = useState(0);
  const blocks = useRef<Array<HTMLLIElement | null>>([]);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i)); }),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    blocks.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section id={how.id} className="mx-auto max-w-[1200px] px-4 py-24 md:px-16 md:py-32">
      <SectionHeading eyebrow={how.eyebrow} title={how.title} className="mb-12 md:mb-20" />
      <div className="grid gap-12 md:grid-cols-2 md:gap-16">
        <ol className="m-0 list-none p-0">
          {how.steps.map((s, i) => {
            const Card = cards[i];
            return (
              <li
                key={s.n}
                data-i={i}
                ref={(el) => { blocks.current[i] = el; }}
                className="flex flex-col justify-center gap-8 pb-16 md:min-h-[70vh] md:pb-0"
              >
                <Reveal>
                  <p className="hg-mono mt-0 mb-3 text-[15px] font-medium text-ink-muted">{s.n}</p>
                  <h3 className="t-title-1 mb-4">{s.title}</h3>
                  <p className="m-0 max-w-[36ch] text-[19px] leading-[30px] text-ink-muted">{s.text}</p>
                  {i === 1 && (
                    <Image src={cat.src} width={cat.width} height={cat.height} alt={cat.alt} className="mt-8 hidden h-auto w-[190px] md:block" sizes="190px" />
                  )}
                </Reveal>
                {/* Móvil: la tarjeta va debajo de su texto */}
                <div className="w-full max-w-[520px] md:hidden"><Card /></div>
              </li>
            );
          })}
        </ol>

        {/* Escritorio: tarjetas apiladas en el mismo hueco; solo se ve la del paso activo */}
        <div className="relative hidden md:block">
          <div className="sticky top-[calc(50vh-230px)] grid">
            {cards.map((Card, i) => (
              <div key={i} className={`col-start-1 row-start-1 transition-opacity duration-500 ${i === active ? "opacity-100" : "pointer-events-none opacity-0"}`} aria-hidden={i !== active}>
                <Card />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
