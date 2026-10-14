"use client";
import { useEffect, useRef, useState } from "react";
import { features } from "@/content/landing";
import { PhoneMockup } from "./PhoneMockup";
import { SectionHeading } from "./SectionHeading";

/**
 * Desktop: iPhone fijo (sticky) que cambia de pantalla según el bloque visible (estilo Atoms).
 * Móvil: cada bloque apilado, texto y luego su iPhone.
 */
export function Features() {
  const [active, setActive] = useState(0);
  const blocks = useRef<Array<HTMLLIElement | null>>([]);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i)); }),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    blocks.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section id={features.id} className="mx-auto max-w-[1200px] px-4 py-24 md:px-16 md:py-32">
      <SectionHeading eyebrow={features.eyebrow} title={features.title} className="mb-12 md:mb-20" />
      <div className="grid gap-12 md:grid-cols-2 md:gap-16">
        <ol className="m-0 list-none p-0">
          {features.items.map((f, i) => (
            <li
              key={f.title}
              data-i={i}
              ref={(el) => { blocks.current[i] = el; }}
              className="flex flex-col justify-center gap-8 pb-16 md:min-h-[72vh] md:pb-0"
            >
              <div>
                <p className="hg-mono mt-0 mb-3 text-[15px] font-medium text-ink-muted">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="t-title-1 mb-4">{f.title}</h3>
                <p className="m-0 max-w-[40ch] text-[19px] leading-[30px] text-ink-muted">{f.text}</p>
              </div>
              {/* Móvil: el iPhone va debajo de su texto */}
              <div className="mx-auto w-[240px] md:hidden">
                {/* TODO: sustituir por mockup real */}
                <PhoneMockup screen={f.screen} sizes="240px" />
              </div>
            </li>
          ))}
        </ol>

        {/* Desktop: iPhone sticky con las pantallas apiladas; solo la activa se ve */}
        <div className="relative hidden md:block">
          <div className="sticky top-[calc(50vh-300px)] mx-auto w-[280px]">
            {/* TODO: sustituir por mockup real */}
            <PhoneMockup screen={features.items[active].screen} stack={features.items.map((f) => f.screen)} sizes="280px" />
          </div>
        </div>
      </div>
    </section>
  );
}
