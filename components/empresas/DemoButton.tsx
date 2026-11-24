"use client";
import { type DemoOrigin, useDemoModal } from "../DemoModalProvider";

const VARIANTS = {
  /** Hero: amarillo, 48 px, esquinas de 14. */
  hero: "h-12 rounded-[14px] bg-cta px-6 text-[16px] leading-[22px] font-semibold text-ink transition-[filter] duration-200 hover:brightness-95",
  /** Tarjeta lateral de preguntas: secundario (contorno), 56 px. */
  secondary: "h-14 w-full rounded-full border-[1.5px] border-ink bg-white px-6 text-[17px] leading-[22px] font-medium text-ink transition-colors duration-200 hover:bg-paper-deep",
  /** Banner del piloto: principal (tinta) con flecha, 56 px. */
  dark: "h-14 gap-2 rounded-full bg-ink px-8 text-[17px] leading-[22px] font-medium text-on-ink transition-colors duration-200 hover:bg-ink-soft",
} as const;

/** Botón «Reservar demo»: abre el modal y le dice qué botón lo abrió (columna «origen» de la hoja). */
export function DemoButton({ origin, variant, children, className = "" }: {
  origin: DemoOrigin; variant: keyof typeof VARIANTS; children: React.ReactNode; className?: string;
}) {
  const { openDemo } = useDemoModal();
  return (
    <button type="button" onClick={() => openDemo(origin)} className={`inline-flex cursor-pointer items-center justify-center whitespace-nowrap ${VARIANTS[variant]} ${className}`}>
      {children}
      {variant === "dark" && (
        <svg aria-hidden viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
      )}
    </button>
  );
}
