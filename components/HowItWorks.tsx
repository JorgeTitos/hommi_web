import { how } from "@/content/landing";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

/* Mini mockups hechos con componentes del design system (DocumentRow, Badge, Field). Son de ejemplo. */
function MiniShot() {
  // Paso 1: la foto de un papel
  return (
    <div aria-hidden className="hg-card flex h-full items-center justify-center p-6">
      <div className="relative w-[150px] rotate-[-3deg] rounded-[var(--radius-sm)] border-[length:var(--stroke-control)] border-dashed border-line-strong bg-paper p-4">
        <div className="mb-3 h-2.5 w-20 rounded-full bg-line" />
        {[100, 85, 92, 60].map((w, i) => <div key={i} className="mb-2 h-2 rounded-full bg-paper-deep" style={{ width: `${w}%` }} />)}
        <div className="mt-4 hg-mono text-[13px] font-medium text-ink">412 €</div>
      </div>
    </div>
  );
}
function MiniSorted() {
  // Paso 2: ya está ordenado, con fechas e importes
  return (
    <div aria-hidden className="hg-card flex h-full flex-col justify-center gap-3 p-5">
      {[
        { t: "Caldera Junkers", m: "factura · 12/03/2024", b: "En vigor", c: "hg-badge--ok" },
        { t: "Lavavajillas Bosch", m: "garantía · 02/11/2026", b: "Vence en 20 días", c: "hg-badge--warn" },
      ].map((r) => (
        <div key={r.t} className="flex items-center gap-3">
          <div className="h-10 w-10 shrink-0 rounded-[var(--radius-sm)] bg-paper-deep" />
          <div className="min-w-0 flex-1">
            <p className="m-0 text-[15px] leading-5 font-semibold text-ink">{r.t}</p>
            <p className="hg-mono m-0 text-[12px] leading-4 text-ink-muted">{r.m}</p>
          </div>
          <span className={`hg-badge ${r.c} shrink-0`}>{r.b}</span>
        </div>
      ))}
    </div>
  );
}
function MiniSearch() {
  // Paso 3: búsqueda
  return (
    <div aria-hidden className="hg-card flex h-full flex-col justify-center gap-3 p-5">
      <div className="flex h-11 items-center rounded-[var(--radius-md)] border-[length:var(--stroke-control)] border-line-strong px-4 text-[15px] text-ink">caldera<span className="ml-0.5 h-5 w-px bg-ink" /></div>
      {["Factura · 12/03/2024", "Garantía · hasta 12/03/2027", "Manual de uso"].map((r) => (
        <div key={r} className="rounded-[var(--radius-sm)] bg-paper px-3 py-2 text-[14px] text-ink-soft">{r}</div>
      ))}
    </div>
  );
}

const minis = [MiniShot, MiniSorted, MiniSearch];

export function HowItWorks() {
  return (
    <section id={how.id} className="bg-paper-deep">
      <div className="mx-auto max-w-[1200px] px-4 py-24 md:px-16 md:py-32">
        <SectionHeading eyebrow={how.eyebrow} title={how.title} className="mb-12" />
        <ol className="m-0 grid list-none gap-10 p-0 md:grid-cols-3 md:gap-6">
          {how.steps.map((s, i) => {
            const Mini = minis[i];
            return (
              <li key={s.n} className="flex flex-col">
                <Reveal delay={i * 80} className="flex h-full flex-col">
                  <div className="h-[200px]"><Mini /></div>
                  <p className="hg-mono mt-6 mb-2 text-[15px] font-medium text-ink-muted">{s.n}</p>
                  <h3 className="t-title-2 mb-2">{s.title}</h3>
                  <p className="m-0 max-w-[34ch]">{s.text}</p>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
