import Image from "next/image";
import { faq, illustrations } from "@/content/landing";
import { SectionHeading } from "./SectionHeading";

/** Preguntas numeradas con <details>/<summary> (accesible con teclado). Todas abiertas al cargar; se pueden cerrar con el "+". */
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
            <details key={it.q} open className="border-b border-line">
              <summary className="flex cursor-pointer list-none items-center gap-4 py-6 pb-3 [&::-webkit-details-marker]:hidden">
                <span className="hg-mono w-8 shrink-0 text-[15px] font-medium text-ink-muted">{String(i + 1).padStart(2, "0")}</span>
                <span className="t-title-2 flex-1 text-ink" style={{ fontSize: 24, lineHeight: "30px" }}>{it.q}</span>
                <svg aria-hidden viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="var(--ink)" strokeWidth="1.75" strokeLinecap="round" className="shrink-0"><path d="M12 5v14M5 12h14" /></svg>
              </summary>
              <p className="mt-0 mb-6 max-w-[60ch] pl-12">{it.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
