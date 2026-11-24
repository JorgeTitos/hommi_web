"use client";
import Image from "next/image";
import { useSyncExternalStore } from "react";
import { logo, nav } from "@/content/landing";
import { BRAND_NAME } from "@/lib/brand";
import { type DemoOrigin, useDemoModal } from "./DemoModalProvider";
import { HERO_INPUT_ID } from "./WaitlistForm";

type NavLink = { label: string; href: string };

// ¿Se ha bajado más de 80 px? Se lee con useSyncExternalStore para no guardar el scroll en estado.
const subscribeScroll = (cb: () => void) => { window.addEventListener("scroll", cb, { passive: true }); return () => window.removeEventListener("scroll", cb); };
const scrolledPast80 = () => window.scrollY > 80;
const neverScrolled = () => false;

/**
 * Menú dentro de la tarjeta del hero: logo a la izquierda; enlaces (solo escritorio) y botón a la derecha.
 * Sin props es el de la home (el botón baja a la lista de espera). En /empresas se pasa `chip`, los enlaces y el
 * botón propios, y `demoOrigin` hace que el botón abra el modal «Reservar demo».
 */
export function HeroNav({ links = nav.links, cta = nav.cta, ctaShort = nav.ctaShort, chip, demoOrigin, fixedOnScroll = false }: {
  links?: readonly NavLink[]; cta?: string; ctaShort?: string; chip?: string; demoOrigin?: DemoOrigin;
  /** Al bajar más de 80 px el menú queda fijo arriba con fondo blanco al 90 %, desenfoque y filete inferior (200 ms). Solo /empresas. */
  fixedOnScroll?: boolean;
}) {
  const { openDemo } = useDemoModal();
  const past = useSyncExternalStore(subscribeScroll, scrolledPast80, neverScrolled);
  const stuck = fixedOnScroll && past;
  function goToWaitlist() {
    const input = document.getElementById(HERO_INPUT_ID);
    if (!input) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    input.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
    window.setTimeout(() => input.focus({ preventScroll: true }), reduce ? 0 : 350);
  }
  return (
    <div className="h-[72px] lg:h-[88px]">
    <div className={`flex h-[72px] items-center justify-between gap-3 px-5 transition-[background-color,border-color,backdrop-filter] duration-200 lg:h-[88px] ${stuck ? "fixed inset-x-0 top-0 z-40 border-b border-line bg-white/90 backdrop-blur-md lg:px-[88px]" : "border-b border-transparent lg:px-16"}`}>
      <a href="#" className="flex items-center gap-[6.4px] lg:gap-2" aria-label={`${BRAND_NAME}, inicio`}>
        <Image src={logo.src} width={logo.width} height={logo.height} alt="" priority className="h-[29px] w-[29px] object-contain lg:h-9 lg:w-9" />
        <span className="text-[22.4px] leading-[27px] font-semibold tracking-[-0.04em] text-ink lg:text-[28px] lg:leading-[34px]">{BRAND_NAME}</span>
        {chip && <span className="ml-1 hidden rounded-full bg-paper-deep px-[10px] py-1 text-[13px] leading-[18px] font-medium text-ink sm:inline-flex">{chip}</span>}
      </a>
      <div className="flex items-center gap-6">
        <nav aria-label="Principal" className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-[16px] leading-[26px] text-ink-soft hover:text-ink">{l.label}</a>
          ))}
        </nav>
        <button type="button" onClick={demoOrigin ? () => openDemo(demoOrigin) : goToWaitlist} className="inline-flex h-10 shrink-0 items-center justify-center rounded-full bg-ink px-3 text-[16px] whitespace-nowrap sm:px-4 leading-[22px] font-semibold text-on-ink transition-colors hover:bg-ink-soft">
          <span className="lg:hidden">{ctaShort}</span>
          <span className="hidden lg:inline">{cta}</span>
        </button>
      </div>
    </div>
    </div>
  );
}
