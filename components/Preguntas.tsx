"use client";
import { useState } from "react";
import { faq } from "@/content/landing";
import { Phone } from "./Phone";
import { Reveal } from "./Reveal";

function PlusMinus({ open }: { open: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" width="20" height="20" className="shrink-0 text-ink" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <path d="M4 10h12" />
      <path d="M10 4v12" className="origin-center transition-[opacity,transform] duration-[250ms] ease-out" style={{ opacity: open ? 0 : 1, transform: open ? "scaleY(0)" : "scaleY(1)", transformBox: "fill-box" }} />
    </svg>
  );
}

/** Acordeón: todas cerradas por defecto y solo una abierta a la vez. Cada fila es un <button> con aria-expanded y aria-controls. */
export function Preguntas() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section id={faq.id} className="wrap pt-12 pb-24 lg:py-16">
      <header className="flex flex-col items-center gap-3 text-center lg:gap-4">
        <Reveal><p className="eyebrow">{faq.eyebrow}</p></Reveal>
        <Reveal delay={80}>
          <h2 className="h2">{faq.title.split("\n").map((l, i) => <span key={i} className="block">{l}</span>)}</h2>
        </Reveal>
      </header>

      <div className="mt-8 flex justify-center lg:mt-[104px] lg:gap-[94px]">
        <ul className="m-0 w-full max-w-[499px] list-none p-0 lg:w-[499px]">
          {faq.items.map((it, i) => {
            const isOpen = open === i;
            return (
              <li key={it.q} className="border-t border-line">
                <Reveal delay={i * 60}>
                  <h3 className="text-[inherit]">
                    <button
                      type="button"
                      id={`faq-btn-${i}`}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${i}`}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="flex w-full cursor-pointer items-center gap-3 py-5 text-left lg:gap-4 lg:pt-6 lg:pb-6"
                    >
                      <span className="w-6 shrink-0 text-[13px] leading-[18px] font-medium text-ink-muted tabular-nums lg:w-5 lg:text-[15px] lg:leading-[22px]">{String(i + 1).padStart(2, "0")}</span>
                      <span className="flex-1 text-[18px] leading-6 font-medium tracking-[-0.01em] text-ink lg:text-[22px] lg:leading-[30px]">{it.q}</span>
                      <PlusMinus open={isOpen} />
                    </button>
                  </h3>
                  <div
                    id={`faq-panel-${i}`}
                    role="region"
                    aria-labelledby={`faq-btn-${i}`}
                    className="grid transition-[grid-template-rows,opacity] duration-[250ms] ease-out"
                    style={{ gridTemplateRows: isOpen ? "1fr" : "0fr", opacity: isOpen ? 1 : 0 }}
                    inert={!isOpen}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-5 text-[15px] leading-[22px] text-ink-muted lg:pr-0 lg:pb-6 lg:pl-12 lg:text-[16px] lg:leading-[26px] lg:text-ink-soft">{it.a}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
        {/* El mockup solo en escritorio; entra con la aparición global y no se mueve */}
        <div className="hidden w-[275px] shrink-0 lg:block">
          <Reveal className="-ml-[27px] -mt-5">
            <Phone screens={["inicio"]} width={329} alt="Pantalla de inicio de Hommi con los accesos a tu casa y los próximos pagos" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
