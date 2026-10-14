"use client";
import Image from "next/image";
import { faq, illustrations } from "@/content/landing";
import { track } from "@/lib/analytics";
import { SectionHeading } from "./SectionHeading";

/** Acordeón con <details>/<summary>: accesible y con teclado de serie. */
export function Faq() {
  const ill = illustrations.gato;
  return (
    <section id={faq.id} className="mx-auto max-w-[1200px] px-4 py-24 md:px-16 md:py-32">
      <div className="grid gap-12 md:grid-cols-[1fr_1.6fr] md:gap-16">
        <div>
          <SectionHeading eyebrow={faq.eyebrow} title={faq.title} />
          <Image src={ill.src} width={ill.width} height={ill.height} alt={ill.alt} className="mt-10 hidden h-auto w-[220px] md:block" sizes="220px" />
        </div>
        <div className="border-t border-line">
          {faq.items.map((it, i) => (
            <details key={it.q} className="group border-b border-line" onToggle={(e) => { if ((e.currentTarget as HTMLDetailsElement).open) track("faq_opened", { question: i + 1 }); }}>
              <summary className="flex cursor-pointer list-none items-center gap-4 py-6 [&::-webkit-details-marker]:hidden">
                <span className="hg-mono w-8 shrink-0 text-[15px] font-medium text-ink-muted">{String(i + 1).padStart(2, "0")}</span>
                <span className="t-title-2 flex-1 text-ink" style={{ fontSize: 24, lineHeight: "30px" }}>{it.q}</span>
                <svg aria-hidden viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="var(--ink)" strokeWidth="1.75" strokeLinecap="round" className="shrink-0 transition-transform duration-200 group-open:rotate-45"><path d="M12 5v14M5 12h14" /></svg>
              </summary>
              <p className="mt-0 mb-6 max-w-[60ch] pl-12">{it.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
