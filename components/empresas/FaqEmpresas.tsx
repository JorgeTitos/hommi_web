import Image from "next/image";
import { faq } from "@/content/empresas";
import { Preguntas } from "../Preguntas";
import { Reveal } from "../Reveal";
import { DemoButton } from "./DemoButton";

/** Preguntas frecuentes de /empresas: el acordeón de la home con la tarjeta lateral «¿Tienes otra pregunta?» (fija, top 120 px). */
export function FaqEmpresas() {
  const c = faq.card;
  return (
    <Preguntas
      variant="empresas"
      content={faq}
      aside={
        <aside className="lg:sticky lg:top-[120px] lg:w-[400px] lg:shrink-0">
          <Reveal>
            <div className="flex flex-col items-start gap-5 rounded-3xl bg-white p-6 lg:p-10">
              <Image src={c.illustration} width={182} height={150} alt="" unoptimized className="h-[150px] w-auto" />
              <h3 className="text-[24px] leading-8 font-semibold text-ink">{c.title}</h3>
              <p className="text-[16px] leading-[26px] text-ink-muted">{c.text}</p>
              <DemoButton origin="preguntas" variant="secondary">{c.cta}</DemoButton>
            </div>
          </Reveal>
        </aside>
      }
    />
  );
}
