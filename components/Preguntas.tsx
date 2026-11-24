"use client";
import { useState } from "react";
import { faq } from "@/content/landing";
import { Phone } from "./Phone";
import { Reveal } from "./Reveal";

type FaqContent = { id: string; eyebrow: string; title: string; items: readonly { q: string; a: string }[] };

function PlusMinus({ open }: { open: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" width="20" height="20" className="shrink-0 text-ink" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <path d="M4 10h12" />
      <path d="M10 4v12" className="origin-center transition-[opacity,transform] duration-[250ms] ease-out" style={{ opacity: open ? 0 : 1, transform: open ? "scaleY(0)" : "scaleY(1)", transformBox: "fill-box" }} />
    </svg>
  );
}

/**
 * Acordeón: todas cerradas por defecto y solo una abierta a la vez. Cada fila es un <button> con aria-expanded y aria-controls.
 * Sin props es el de la home (centrado, con el móvil al lado). En /empresas se pasa `content`, `aside` (la tarjeta lateral)
 * y `variant="empresas"` (cabecera a la izquierda y lista ancha).
 */
export function Preguntas({ content = faq, aside, variant = "home" }: { content?: FaqContent; aside?: React.ReactNode; variant?: "home" | "empresas" }) {
  const [open, setOpen] = useState<number | null>(null);
  const emp = variant === "empresas";
  return (
    <section id={content.id} className={emp ? "wrap py-16 lg:py-32" : "wrap pt-12 pb-24 lg:py-16"}>
      <header className={`flex flex-col gap-3 lg:gap-4 ${emp ? "items-start text-left" : "items-center text-center"}`}>
        <Reveal><p className="eyebrow">{content.eyebrow}</p></Reveal>
        <Reveal delay={80}>
          <h2 className={emp ? "text-[32px] leading-[38px] font-semibold tracking-[-0.02em] text-ink lg:text-[50px] lg:leading-[60px]" : "h2"}>{content.title.split("\n").map((l, i) => <span key={i} className="block">{l}</span>)}</h2>
        </Reveal>
      </header>

      <div className={emp ? "mt-8 flex flex-col gap-10 lg:mt-14 lg:flex-row lg:items-start lg:gap-20" : "mt-8 flex justify-center lg:mt-[104px] lg:gap-[94px]"}>
        <ul className={emp ? "m-0 w-full list-none border-b border-line p-0 lg:flex-1" : "m-0 w-full max-w-[499px] list-none p-0 lg:w-[499px]"}>
          {content.items.map((it, i) => {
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
                      <span className={`shrink-0 text-ink-muted tabular-nums ${emp ? "w-6 text-[13px] leading-5 font-medium lg:w-8 lg:text-[14px]" : "w-6 text-[13px] leading-[18px] font-medium lg:w-5 lg:text-[15px] lg:leading-[22px]"}`}>{String(i + 1).padStart(2, "0")}</span>
                      <span className={`flex-1 font-medium text-ink ${emp ? "text-[18px] leading-6 lg:text-[20px] lg:leading-[30px]" : "text-[18px] leading-6 tracking-[-0.01em] lg:text-[22px] lg:leading-[30px]"}`}>{it.q}</span>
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
                      <p className={emp ? "pb-5 pl-9 text-[15px] leading-[22px] text-ink-muted lg:pr-10 lg:pb-6 lg:pl-12 lg:text-[16px] lg:leading-[26px]" : "pb-5 text-[15px] leading-[22px] text-ink-muted lg:pr-0 lg:pb-6 lg:pl-12 lg:text-[16px] lg:leading-[26px] lg:text-ink-soft"}>{it.a}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
        {aside ?? (
          /* El mockup solo en escritorio; entra con la aparición global y no se mueve */
          <div className="hidden w-[275px] shrink-0 lg:block">
            <Reveal className="-ml-[27px] -mt-5">
              <Phone screens={["inicio"]} width={329} alt="Pantalla de inicio de Hommi con los accesos a tu casa y los próximos pagos" />
            </Reveal>
          </div>
        )}
      </div>
    </section>
  );
}
