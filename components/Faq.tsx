import Image from "next/image";
import { faq, illustrations } from "@/content/landing";
import { SectionHeading } from "./SectionHeading";

/** Lista de preguntas numeradas, todas abiertas (como en Figma). */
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
            <div key={it.q} className="border-b border-line py-6">
              <div className="flex items-center gap-4">
                <span className="hg-mono w-8 shrink-0 text-[15px] font-medium text-ink-muted">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="t-title-2 flex-1 text-ink" style={{ fontSize: 24, lineHeight: "30px" }}>{it.q}</h3>
                <svg aria-hidden viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="var(--ink)" strokeWidth="1.75" strokeLinecap="round" className="shrink-0"><path d="M12 5v14M5 12h14" /></svg>
              </div>
              <p className="mt-3 mb-0 max-w-[60ch] pl-12">{it.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
