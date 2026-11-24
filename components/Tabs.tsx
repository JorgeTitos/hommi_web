"use client";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

export const tabDomId = (prefix: string, id: string) => `${prefix}-tab-${id}`;
export const panelDomId = (prefix: string, id: string) => `${prefix}-panel-${id}`;

/**
 * Pestañas accesibles (WAI-ARIA): `role="tablist"`, una sola pestaña en el orden de tabulación (tabIndex 0 la activa)
 * y flechas ←/→ (también ↑/↓), Inicio y Fin. Se activa al enfocar. Solo pinta la lista: los paneles
 * (`role="tabpanel"`, ids `panelDomId`) los pinta quien la usa. El fondo oscuro de la activa se desliza a la nueva (300 ms).
 * En móvil son chips con scroll horizontal.
 */
export function Tabs<T extends string>({ label, idPrefix, tabs, value, onChange, onInteract }: {
  label: string;
  idPrefix: string;
  tabs: readonly { id: T; label: string }[];
  value: T;
  onChange: (id: T) => void;
  /** Se llama cuando la persona toca una pestaña o usa el teclado (para parar la rotación automática). */
  onInteract?: () => void;
}) {
  const reduce = useReducedMotion();
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});
  const first = useRef(true);

  // Con scroll horizontal (móvil), la pestaña activa se acerca al centro del contenedor sin mover la página en vertical.
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const el = refs.current[value];
    const box = el?.closest<HTMLElement>("[data-tabs-scroll]");
    if (!el || !box || box.scrollWidth <= box.clientWidth) return;
    box.scrollTo({ left: el.offsetLeft - (box.clientWidth - el.offsetWidth) / 2, behavior: reduce ? "auto" : "smooth" });
  }, [value, reduce]);

  function onKeyDown(e: React.KeyboardEvent) {
    const i = tabs.findIndex((t) => t.id === value);
    let n = i;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") n = (i + 1) % tabs.length;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") n = (i - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") n = 0;
    else if (e.key === "End") n = tabs.length - 1;
    else return;
    e.preventDefault();
    onInteract?.();
    onChange(tabs[n].id);
    refs.current[tabs[n].id]?.focus();
  }

  return (
    <div data-tabs-scroll className="-mx-5 overflow-x-auto px-5 [scrollbar-width:none] lg:mx-0 lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden">
      <div role="tablist" aria-label={label} aria-orientation="horizontal" onKeyDown={onKeyDown} className="inline-flex gap-1 rounded-full bg-paper p-[6px]">
        {tabs.map((t) => {
          const on = t.id === value;
          return (
            <button
              key={t.id}
              ref={(el) => { refs.current[t.id] = el; }}
              type="button"
              role="tab"
              id={tabDomId(idPrefix, t.id)}
              aria-selected={on}
              aria-controls={panelDomId(idPrefix, t.id)}
              tabIndex={on ? 0 : -1}
              onClick={() => { onInteract?.(); onChange(t.id); }}
              className={`relative flex h-12 shrink-0 cursor-pointer items-center rounded-full px-[22px] text-[16px] leading-[22px] font-medium whitespace-nowrap transition-colors duration-300 ${on ? "text-white" : "text-ink-soft hover:text-ink"}`}
            >
              {on && (
                <motion.span
                  layoutId={`${idPrefix}-tab-bg`}
                  aria-hidden
                  className="absolute inset-0 rounded-full bg-ink"
                  transition={{ duration: reduce ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] }}
                />
              )}
              <span className="relative">{t.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
