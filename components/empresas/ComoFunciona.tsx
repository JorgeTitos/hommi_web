import { comoFunciona } from "@/content/empresas";
import { Reveal } from "../Reveal";

/**
 * «Cómo funciona»: cuatro cajas con una barra de 4 px arriba (pista en line, relleno en ink).
 * Fase 2: cajas apiladas con las barras llenas (el estado de movimiento reducido). La barra ligada al scroll llega en la fase 4.
 */
export function ComoFunciona() {
  return (
    <section id={comoFunciona.id} className="wrap py-16 lg:py-32">
      <header className="flex flex-col items-center gap-3 text-center lg:gap-4">
        <Reveal><p className="eyebrow">{comoFunciona.eyebrow}</p></Reveal>
        <Reveal delay={80}><h2 className="max-w-[820px] text-[32px] leading-[38px] font-semibold tracking-[-0.02em] text-ink lg:text-[50px] lg:leading-[60px]">{comoFunciona.title}</h2></Reveal>
      </header>
      <ol className="m-0 mt-10 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
        {comoFunciona.steps.map((s, i) => (
          <li key={s.n} className="flex">
            <Reveal delay={i * 80} className="flex w-full">
              <div className="flex w-full flex-col gap-4 rounded-2xl bg-white px-6 pt-6 pb-7">
                <div className="h-1 w-full overflow-hidden rounded-sm bg-line" aria-hidden>
                  <div className="como-bar h-1 w-full rounded-sm bg-ink" />
                </div>
                <p className="text-[15px] leading-5 font-semibold text-ink">{s.n}</p>
                <div className="flex flex-col gap-2">
                  <h3 className="text-[20px] leading-[26px] font-semibold text-ink">{s.title}</h3>
                  <p className="text-[16px] leading-6 text-ink-muted">{s.text}</p>
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
