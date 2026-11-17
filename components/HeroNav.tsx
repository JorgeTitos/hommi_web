"use client";
import Image from "next/image";
import { logo, nav } from "@/content/landing";
import { BRAND_NAME } from "@/lib/brand";
import { HERO_INPUT_ID } from "./WaitlistForm";

/** Menú dentro de la tarjeta del hero: logo a la izquierda; enlaces (solo escritorio) y botón a la derecha. */
export function HeroNav() {
  function goToWaitlist() {
    const input = document.getElementById(HERO_INPUT_ID);
    if (!input) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    input.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
    window.setTimeout(() => input.focus({ preventScroll: true }), reduce ? 0 : 350);
  }
  return (
    <div className="flex h-[72px] items-center justify-between px-5 lg:h-[88px] lg:px-16">
      <a href="#" className="flex items-center gap-[6.4px] lg:gap-2" aria-label={`${BRAND_NAME}, inicio`}>
        <Image src={logo.src} width={logo.width} height={logo.height} alt="" priority className="h-[29px] w-[29px] object-contain lg:h-9 lg:w-9" />
        <span className="text-[22.4px] leading-[27px] font-semibold tracking-[-0.04em] text-ink lg:text-[28px] lg:leading-[34px]">{BRAND_NAME}</span>
      </a>
      <div className="flex items-center gap-6">
        <nav aria-label="Principal" className="hidden items-center gap-8 lg:flex">
          {nav.links.map((l) => (
            <a key={l.href} href={l.href} className="text-[16px] leading-[26px] text-ink-soft hover:text-ink">{l.label}</a>
          ))}
        </nav>
        <button type="button" onClick={goToWaitlist} className="inline-flex h-10 items-center justify-center rounded-full bg-ink px-4 text-[16px] leading-[22px] font-semibold text-on-ink transition-colors hover:bg-ink-soft">
          <span className="lg:hidden">{nav.ctaShort}</span>
          <span className="hidden lg:inline">{nav.cta}</span>
        </button>
      </div>
    </div>
  );
}
