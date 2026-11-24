"use client";
import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { webSelector } from "@/content/empresas";
import { useDemoModal } from "./DemoModalProvider";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Selector de web Particulares / Empresas: píldora fija abajo y centrada (Figma · «Selector de web · fijo»).
 * Solo aparece en / y /empresas. Se oculta con el modal abierto y cuando el footer entra en pantalla.
 * La píldora clara se desliza entre opciones con una layout animation compartida (el layout raíz no se desmonta).
 */
export function WebSelector() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const { open: modalOpen } = useDemoModal();
  const [footerVisible, setFooterVisible] = useState(false);
  const [entered, setEntered] = useState(false); // el retraso de 600 ms es solo para la primera entrada

  const active = pathname === "/empresas" ? "empresas" : pathname === "/" ? "particulares" : null;

  useEffect(() => {
    if (!active || typeof IntersectionObserver === "undefined") return;
    const footer = document.querySelector("footer");
    if (!footer) return;
    // El margen inferior de 80 px: se oculta justo antes de que el footer llegue a la altura de la píldora.
    const io = new IntersectionObserver(([e]) => setFooterVisible(e.isIntersecting), { rootMargin: "0px 0px -80px 0px" });
    io.observe(footer);
    return () => io.disconnect();
  }, [active, pathname]);

  if (!active) return null;
  const hidden = modalOpen || footerVisible;
  const dy = reduce ? 0 : 16;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-[calc(16px+env(safe-area-inset-bottom))] z-50 flex justify-center lg:bottom-6">
      <motion.div
        className="pointer-events-auto"
        initial={{ opacity: 0, y: dy }}
        animate={{ opacity: hidden ? 0 : 1, y: hidden ? dy : 0 }}
        transition={{ duration: reduce ? 0 : 0.4, ease: EASE, delay: entered || reduce ? 0 : 0.6 }}
        onAnimationComplete={() => setEntered(true)}
        inert={hidden}
      >
        <nav
          aria-label={webSelector.label}
          className="flex gap-1 rounded-full bg-ink p-[6px] shadow-[0_2px_3px_rgba(20,20,18,0.12),0_12px_16px_rgba(20,20,18,0.18)]"
        >
          {webSelector.options.map((o) => {
            const on = o.id === active;
            return (
              <Link
                key={o.id}
                href={o.href}
                aria-current={on ? "page" : undefined}
                className={`relative flex h-11 w-[127px] items-center justify-center rounded-full text-[16px] leading-[22px] font-medium whitespace-nowrap transition-colors duration-200 focus-visible:outline-paper lg:w-[148px] ${on ? "text-ink" : "text-on-ink/72 hover:text-on-ink"}`}
              >
                {on && (
                  <motion.span
                    layoutId="web-selector-pill"
                    aria-hidden
                    className="absolute inset-0 rounded-full bg-paper"
                    transition={{ duration: reduce ? 0 : 0.3, ease: EASE }}
                  />
                )}
                <span className="relative">{o.label}</span>
              </Link>
            );
          })}
        </nav>
      </motion.div>
    </div>
  );
}
