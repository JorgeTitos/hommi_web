import Image from "next/image";
import { piloto } from "@/content/empresas";
import { Reveal } from "../Reveal";
import { DemoButton } from "./DemoButton";

/** «Piloto»: banner amarillo (el único de la página) con el texto y el botón a la izquierda y los datos del piloto a la derecha. */
export function Piloto() {
  return (
    <section className="wrap py-16 lg:py-32">
      <Reveal className="piloto-reveal">
        <div className="piloto-banner flex flex-col gap-8 rounded-[32px] bg-pastel-mantequilla p-6 text-ink sm:p-10 lg:flex-row lg:items-center lg:gap-16 lg:p-16">
          <div className="flex flex-col items-start gap-5 lg:min-w-0 lg:flex-1">
            <Image src={piloto.illustration} width={194} height={153} alt="" unoptimized className="h-[153px] w-auto" />
            <h2 className="text-[32px] leading-[38px] font-semibold tracking-[-0.02em] text-ink lg:text-[50px] lg:leading-[60px]">{piloto.title}</h2>
            <p className="text-[17px] leading-[26px] lg:text-[19px] lg:leading-[30px]">{piloto.text}</p>
            <div className="pt-2"><DemoButton origin="piloto" variant="dark">{piloto.cta}</DemoButton></div>
          </div>
          <dl className="m-0 flex flex-col gap-3 lg:w-[420px] lg:shrink-0">
            {piloto.facts.map((f, i) => (
              <div key={f.label} style={{ transitionDelay: `${200 + i * 80}ms` }} className="piloto-fact flex items-center justify-between gap-4 rounded-2xl bg-white px-5 py-5 text-[16px] leading-[22px] sm:px-6">
                <dt className="text-ink-muted">{f.label}</dt>
                <dd className="m-0 text-right font-semibold text-ink">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Reveal>
    </section>
  );
}
