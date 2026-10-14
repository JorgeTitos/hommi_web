import { hero } from "@/content/landing";
import { HeadlineIllustrated } from "./HeadlineIllustrated";
import { HERO_INPUT_ID } from "./Nav";
import { PhoneMockup } from "./PhoneMockup";
import { WaitlistInput } from "./WaitlistInput";

export function Hero() {
  return (
    <section className="mx-auto flex max-w-[1200px] flex-col justify-center px-4 pt-10 pb-16 md:min-h-[calc(100svh-4rem)] md:px-16 md:py-12">
      {/* Escritorio: texto (664) y mockups (429, sobresalen 21 px del margen), como en Figma. Móvil: texto y luego los iPhone. */}
      <div className="grid items-center gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,0.62fr)] md:gap-0 lg:grid-cols-[minmax(0,1fr)_408px]">
        <div className="flex flex-col gap-4">
          <p className="t-eyebrow m-0">{hero.eyebrow}</p>
          <HeadlineIllustrated as="h1" parts={hero.headline} className="t-display-xl t-hero" imgHeight="1.125em" priority />
          <p className="m-0 max-w-[560px] text-[19px] leading-[30px] text-ink-muted">{hero.subtitle}</p>
          <WaitlistInput source="hero" inputId={HERO_INPUT_ID} note="short" />
        </div>

        {/* Dos iPhone flotando. Posiciones y giros tomados de Figma (contenedor de 429 × 640). */}
        <div className="relative mx-auto aspect-[429/640] w-full max-w-[429px] md:max-w-none lg:-mr-[21px] lg:w-[429px]">
          <div className="absolute w-[53.1%]" style={{ left: "17.5%", top: "13%", transform: "rotate(-6deg)" }}>
            {/* TODO: sustituir por mockup real */}
            <PhoneMockup screen={hero.screenBehind} sizes="300px" />
          </div>
          <div className="absolute z-10 w-[65.3%]" style={{ left: "42.2%", top: "8.1%", transform: "rotate(3deg)" }}>
            {/* TODO: sustituir por mockup real */}
            <PhoneMockup screen={hero.screen} priority sizes="340px" className="!aspect-[280/542]" />
          </div>
        </div>
      </div>
    </section>
  );
}
