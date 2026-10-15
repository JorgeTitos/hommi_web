"use client";
import { useEffect, useRef, useState } from "react";
import { how } from "@/content/landing";
import { Reveal } from "./Reveal";

/*
 * Las tarjetas visuales son ejemplos hechos con componentes del design system (Badge, DocumentRow, Field)
 * y se animan solo cuando están activas (ver styles/how-animations.css).
 * TODO: sustituir por capturas reales cuando haya producto.
 */
function ShotCard({ active }: { active: boolean }) {
  // Paso 1: añadir un papel. El papel entra, un escáner lo recorre y los chips van rotando.
  return (
    <div aria-hidden data-active={active} className="how-anim hg-card p-6 md:p-8">
      <p className="t-heading mt-0 mb-5 text-ink">Añadir a Hommi</p>
      <div className="relative mb-6 flex h-[190px] items-center justify-center overflow-hidden rounded-[var(--radius-md)] bg-pastel-mantequilla">
        <div className="a-paper">
          <div className="a-bob">
            <div className="w-[140px] rotate-3 rounded-[var(--radius-sm)] bg-card p-4">
              <div className="mb-3 h-2 w-16 rounded-full bg-line" />
              {[100, 82, 92, 58].map((w, i) => <div key={i} className="mb-2 h-2 rounded-full bg-paper-deep" style={{ width: `${w}%` }} />)}
              <div className="hg-mono mt-3 text-[15px] font-medium text-ink">1.240 €</div>
            </div>
          </div>
        </div>
        <div className="a-scan" />
        <div className="a-flash" />
      </div>
      <div className="flex flex-wrap gap-2">
        <span className="a-chip-1 rounded-full border border-ink bg-ink px-4 py-2 text-[14px] leading-[21px] text-on-ink">Hacer una foto</span>
        <span className="a-chip-2 rounded-full border border-line-strong px-4 py-2 text-[14px] leading-[21px] text-ink-soft">Subir un PDF</span>
        <span className="a-chip-3 rounded-full border border-line-strong px-4 py-2 text-[14px] leading-[21px] text-ink-soft">Reenviar un email</span>
      </div>
    </div>
  );
}

function SortedCard({ active }: { active: boolean }) {
  // Paso 2: Hommi lo lee y lo guarda; los datos aparecen uno a uno.
  const rows: Array<[string, string, boolean]> = [
    ["Qué es", "Factura de caldera", false],
    ["Fecha", "12/03/2024", true],
    ["Importe", "1.240 €", true],
    ["Garantía hasta", "12/03/2027", true],
  ];
  const row = (i: number) => ({ "--i": i } as React.CSSProperties);
  return (
    <div aria-hidden data-active={active} className="how-anim hg-card p-6 md:p-8">
      <div className="a-row mb-5 flex items-center justify-between gap-3" style={row(0)}>
        <p className="t-heading m-0 text-ink">Factura caldera.pdf</p>
        <span className="a-pop hg-badge hg-badge--ok">En vigor</span>
      </div>
      <dl className="m-0 divide-y divide-line">
        {rows.map(([k, v, mono], i) => (
          <div key={k} className="a-row flex items-baseline justify-between gap-4 py-3" style={row(i + 1)}>
            <dt className="text-[14px] text-ink-muted">{k}</dt>
            <dd className={`m-0 text-[15px] text-ink ${mono ? "hg-mono font-medium" : "font-medium"}`}>{v}</dd>
          </div>
        ))}
      </dl>
      <p className="a-row t-small m-0 mt-5 rounded-[var(--radius-sm)] bg-pastel-cielo px-3 py-2 text-ink-soft" style={row(5)}>Guardado en Equipos › Caldera</p>
    </div>
  );
}

function SearchCard({ active }: { active: boolean }) {
  // Paso 3: se escribe «caldera» y van apareciendo los resultados.
  const results: Array<[string, string, string, string]> = [
    ["Factura de la caldera", "factura · 12/03/2024", "En vigor", "hg-badge--ok"],
    ["Garantía de la caldera", "garantía · hasta 12/03/2027", "En vigor", "hg-badge--ok"],
    ["Manual de la caldera", "manual · PDF", "Pendiente de revisión", "hg-badge--warn"],
  ];
  return (
    <div aria-hidden data-active={active} className="how-anim hg-card p-6 md:p-8">
      <div className="mb-5 flex h-[52px] items-center rounded-[var(--radius-md)] border-[length:var(--stroke-control)] border-line-strong px-4 text-[16px] text-ink">
        <span className="a-type">caldera</span><span className="a-cursor ml-0.5 h-5 w-px bg-ink" />
      </div>
      <div className="flex flex-col gap-3">
        {results.map(([t, m, b, c], i) => (
          <div key={t} className={`a-res-${i + 1} flex items-center gap-3 rounded-[var(--radius-md)] bg-paper px-3 py-3`}>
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

/** En móvil la tarjeta solo se anima mientras está en pantalla. */
function InView({ children }: { children: (active: boolean) => React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className="w-full max-w-[520px]">{children(on)}</div>;
}

// Dónde (en vh, medido desde el inicio del bloque) empieza cada paso al hacer scroll en escritorio.
const STEP_STARTS = [0, 110, 190, 300];

/**
 * Escritorio: el bloque se queda fijo (sticky) mientras haces scroll. A la izquierda se van acumulando los títulos
 * de los pasos (el paso actual muestra además su texto; los anteriores se quedan solo con el título; el tercero
 * muestra siempre su texto) y a la derecha cambia la tarjeta.
 * Móvil: cada paso apilado, texto y luego su tarjeta.
 */
export function HowItWorks() {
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
      <div className="mb-12 md:mb-8">
        <p className="t-eyebrow mb-4 mt-0">{how.eyebrow}</p>
        <h2 className="t-display-l max-w-[700px]">
          {how.title.split("\n").map((l, i) => <span key={i}>{i > 0 && <br />}{l}</span>)}
        </h2>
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
              <InView>{(on) => <Card active={on} />}</InView>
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
                  <Card active={i === active} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
