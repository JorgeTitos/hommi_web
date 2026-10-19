import { faq } from "@/content/landing";
import { SectionHeading } from "./SectionHeading";

/** Preguntas numeradas, todas visibles (son pocas, no hace falta plegarlas). */
export function Faq() {
  return (
    <section id={faq.id} className="mx-auto max-w-[1200px] px-4 py-24 md:px-16 md:py-32">
      <div className="grid gap-12 md:grid-cols-[1fr_1.6fr] md:gap-16">
        <SectionHeading eyebrow={faq.eyebrow} title={faq.title} />
        <div className="border-t border-line">
          {faq.items.map((it, i) => (
            <div key={it.q} className="border-b border-line py-6">
              <div className="flex items-center gap-4">
                <span className="hg-mono w-8 shrink-0 text-[15px] font-medium text-ink-muted">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="t-title-2 flex-1 text-ink" style={{ fontSize: 24, lineHeight: "30px" }}>{it.q}</h3>
              </div>
              <p className="mt-3 mb-0 max-w-[60ch] pl-12">{it.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
