"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { logo, nav } from "@/content/landing";
import { BRAND_NAME } from "@/lib/brand";

export const HERO_INPUT_ID = "waitlist-hero-email";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  function goToWaitlist() {
    const input = document.getElementById(HERO_INPUT_ID);
    if (!input) return;
    input.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "center" });
    window.setTimeout(() => input.focus({ preventScroll: true }), 350);
  }

  return (
    // la línea inferior es una sombra de 1 px para que no sume altura (el menú mide justo 88 px)
    <header className={`sticky top-0 z-40 bg-paper transition-shadow duration-200 ${scrolled ? "shadow-[0_1px_0_0_var(--line)]" : "shadow-[0_1px_0_0_transparent]"}`}>
      {/* Figma: altura según contenido (botón de 40 px + 24 px arriba y 24 px abajo = 88 px) y márgenes laterales de 64 px; el logo a la izquierda y, a la derecha, los enlaces (24 px de separación) y el botón */}
      <div className="wrap-wide flex items-center justify-between py-3 md:py-6">
        <a href="#" className="flex items-center gap-2" aria-label={`${BRAND_NAME}, inicio`}>
          <Image src={logo.src} width={logo.width} height={logo.height} alt="" priority className="h-9 w-9 object-contain" />
          <span className="t-title-2 text-ink" style={{ fontSize: 28 }}>{BRAND_NAME}</span>
        </a>
        <div className="flex items-center gap-6">
          <nav aria-label="Principal" className="hidden items-center gap-8 md:flex">
            {nav.links.map((l) => (
              <a key={l.href} href={l.href} className="text-[16px] leading-[26px] text-ink-soft hover:text-ink">{l.label}</a>
            ))}
          </nav>
          <button type="button" onClick={goToWaitlist} className="hg-btn hg-btn--sm">{nav.cta}</button>
        </div>
      </div>
    </header>
  );
}
