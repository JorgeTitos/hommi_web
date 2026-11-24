"use client";
import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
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
  const router = useRouter();
  const goTop = useRef(false); // true cuando el cambio de página lo ha pedido el selector
  const reduce = useReducedMotion();
  const { open: modalOpen } = useDemoModal();
  const [footerVisible, setFooterVisible] = useState(false);
  const [entered, setEntered] = useState(false); // el retraso de 600 ms es solo para la primera entrada

  const active = pathname === "/empresas" ? "empresas" : pathname === "/" ? "particulares" : null;

  // Al cambiar de web con el selector se llega siempre al principio (hero) de la página nueva. Next decide solo si hace scroll y,
  // con scroll-behavior: smooth en la página, a veces acababa en el footer o a medias. Se desactiva el suyo y se hace aquí,
  // sin animación y antes de que se pinte la página nueva. El botón Atrás del navegador sigue restaurando su posición.
  useLayoutEffect(() => {
    if (!goTop.current) return;
    goTop.current = false;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  function onSelect(e: React.MouseEvent<HTMLAnchorElement>, href: string, isActive: boolean) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; // abrir en pestaña nueva, etc.
    e.preventDefault();
    if (isActive) { window.scrollTo({ top: 0, left: 0, behavior: "instant" }); return; }
    goTop.current = true;
    router.push(href, { scroll: false });
  }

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
                onClick={(e) => onSelect(e, o.href, on)}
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
