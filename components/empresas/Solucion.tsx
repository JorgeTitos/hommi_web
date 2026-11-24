"use client";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { isSegmentoId, type SegmentoId, solucion } from "@/content/empresas";
import { Phone } from "../Phone";
import { Reveal } from "../Reveal";
import { panelDomId, tabDomId, Tabs } from "../Tabs";
import { StatusBadge } from "./StatusBadge";

const PREFIX = "solucion";
const tabs = solucion.tabs.map((t) => ({ id: t.id, label: t.label }));
const screens = solucion.tabs.map((t) => t.mockup);

/** Visibilidad de cada panel: el activo se ve; los demás se quedan en la misma celda (así el panel conserva el alto del más alto). */
const shown = (on: boolean, extra = "") => `${on ? "visible translate-y-0 opacity-100" : "invisible translate-y-2 opacity-0"} transition-[opacity,transform,visibility] duration-[250ms] ease-out ${extra}`;

function SolucionView({ initial }: { initial: SegmentoId }) {
  const [active, setActive] = useState<SegmentoId>(initial);
  const index = solucion.tabs.findIndex((t) => t.id === active);
  const reduce = useReducedMotion();

  // Rotación automática cada 7 s mientras la persona no toque nada: se para al primer clic o tecla, y se pausa con el ratón o el foco
  // sobre el panel, con la pestaña oculta o con la sección fuera de pantalla. Con movimiento reducido no rota.
  const [interacted, setInteracted] = useState(false);
  const [paused, setPaused] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const section = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = section.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (reduce || interacted || paused || !onScreen) return;
    const id = window.setInterval(() => {
      if (document.hidden) return;
      setActive((a) => solucion.tabs[(solucion.tabs.findIndex((t) => t.id === a) + 1) % solucion.tabs.length].id);
    }, 7000);
    return () => window.clearInterval(id);
  }, [reduce, interacted, paused, onScreen]);

  return (
    <section ref={section} id={solucion.id} className="p-3 lg:p-6">
      <div className="rounded-3xl bg-white px-5 py-12 lg:px-[clamp(40px,8.611vw,124px)] lg:py-32">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-10">
          <header className="flex flex-col gap-3 lg:gap-4">
            <Reveal><p className="eyebrow">{solucion.eyebrow}</p></Reveal>
            <Reveal delay={80}><h2 className="max-w-[720px] text-[32px] leading-[38px] font-semibold tracking-[-0.02em] text-ink lg:text-[50px] lg:leading-[60px]">{solucion.title}</h2></Reveal>
            <Reveal delay={160}><p className="max-w-[620px] text-[17px] leading-[26px] text-ink-muted lg:text-[19px] lg:leading-[30px]">{solucion.text}</p></Reveal>
          </header>
          <Reveal delay={240}>
            <Tabs label={solucion.tabsLabel} idPrefix={PREFIX} tabs={tabs} value={active} onChange={setActive} onInteract={() => setInteracted(true)} />
          </Reveal>
        </div>

        <Reveal delay={320} className="mx-auto mt-8 max-w-[1440px] lg:mt-12">
          <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)} className="flex flex-col gap-8 rounded-[32px] bg-paper p-6 sm:p-10 lg:flex-row lg:items-center lg:gap-16 lg:p-14">
            {/* Textos: un panel por segmento, todos en la misma celda */}
            <div className="grid lg:min-w-0 lg:flex-1">
              {solucion.tabs.map((t) => {
                const on = t.id === active;
                return (
                  <div
                    key={t.id}
                    role="tabpanel"
                    id={panelDomId(PREFIX, t.id)}
                    aria-labelledby={tabDomId(PREFIX, t.id)}
                    tabIndex={on ? 0 : -1}
                    inert={!on}
                    className={`flex flex-col gap-7 [grid-area:1/1] ${shown(on)}`}
                  >
                    <h3 className="text-[26px] leading-[34px] font-semibold tracking-[-0.01em] text-ink lg:text-[34px] lg:leading-[42px]">{t.title}</h3>
                    <ul className="m-0 flex list-none flex-col gap-4 p-0">
                      {t.benefits.map((b) => (
                        <li key={b} className="flex items-start gap-[14px]">
                          <span className="flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full bg-white">
                            <Image src="/empresas/iconos/check.svg" width={16} height={16} alt="" unoptimized />
                          </span>
                          <span className="text-[16px] leading-[26px] text-ink-soft lg:text-[17px]">{b}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-col gap-[6px] border-t border-line pt-6">
                      <p className="text-[13px] leading-[18px] font-semibold tracking-[0.2em] text-ink-muted uppercase">{solucion.gainLabel}</p>
                      <p className="text-[18px] leading-7 font-medium text-ink lg:text-[19px]">{t.gain}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Visual: el marco del móvil no se mueve, solo cambia la captura; la tarjeta flotante cambia con cada segmento */}
            <div className="relative h-[520px] w-full shrink-0 overflow-hidden rounded-3xl bg-paper-deep lg:w-[460px]" aria-hidden={false}>
              <Phone
                className="absolute top-9 left-1/2 w-[240px]! -translate-x-1/2 sm:w-[329px]! lg:left-[65px] lg:translate-x-0"
                screens={screens}
                active={index}
                width={329}
                alt={solucion.mockupAlt}
              />
              {solucion.tabs.map((t) => {
                const on = t.id === active;
                return (
                  <div
                    key={t.id}
                    aria-hidden={!on}
                    className={`absolute top-[372px] right-4 left-4 flex flex-col items-start gap-[10px] rounded-2xl border border-line bg-white px-[18px] py-4 shadow-[0_12px_32px_rgba(20,20,18,0.1)] sm:right-auto sm:left-1/2 sm:w-[290px] sm:-translate-x-1/2 lg:left-[150px] lg:translate-x-0 ${on ? "visible opacity-100" : "invisible opacity-0"} transition-[opacity,visibility] duration-[250ms] ease-out ${on ? "delay-150" : ""}`}
                  >
                    <p className="text-[14px] leading-5 font-semibold text-ink">{t.card.title}</p>
                    <p className="text-[13px] leading-[18px] text-ink-muted">{t.card.text}</p>
                    <StatusBadge tone={t.card.badge.tone}>{t.card.badge.text}</StatusBadge>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/** Lee ?segmento= (promotoras | alquiler | servicios) y abre esa pestaña. */
function SolucionFromUrl() {
  const seg = useSearchParams().get("segmento");
  return <SolucionView key={seg ?? ""} initial={isSegmentoId(seg) ? seg : "promotoras"} />;
}

export function Solucion() {
  // useSearchParams necesita Suspense: mientras llega, se pinta la pestaña por defecto (así la página se prerenderiza entera).
  return (
    <Suspense fallback={<SolucionView initial="promotoras" />}>
      <SolucionFromUrl />
    </Suspense>
  );
}
