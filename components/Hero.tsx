import { hero } from "@/content/landing";
import { HeadlineIllustrated } from "./HeadlineIllustrated";
import { HERO_INPUT_ID } from "./Nav";
import { PhoneMockup } from "./PhoneMockup";
import { WaitlistInput } from "./WaitlistInput";

export function Hero() {
  return (
    <section className="mx-auto flex max-w-[1200px] flex-col justify-center px-4 pt-10 pb-16 md:min-h-[calc(100svh-4rem)] md:px-16 md:py-12">
      {/* Escritorio: 60 % texto / 40 % mockup. Móvil: texto y luego los iPhone. */}
      <div className="grid items-center gap-12 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:gap-0">
        <div>
          <p className="t-eyebrow mb-6 mt-0">{hero.eyebrow}</p>
          <HeadlineIllustrated as="h1" parts={hero.headline} className="t-display-xl t-hero" imgHeight="0.85em" priority />
          <p className="mt-4 mb-8 max-w-[560px] text-[19px] leading-[30px] text-ink-muted">{hero.subtitle}</p>
          <WaitlistInput source="hero" inputId={HERO_INPUT_ID} />
        </div>

        {/* Dos iPhone flotando: uno detrás, asomando, y el principal girado un poco.
            En escritorio la columna se alarga hasta el margen derecho para que los móviles sean grandes. */}
        <div className="relative mx-auto aspect-[5/6] w-full max-w-[420px] md:-mr-16 md:ml-0 md:max-w-none md:aspect-[4/5]">
          <div className="absolute left-[2%] top-[8%] w-[50%] -rotate-6 opacity-95">
            {/* TODO: sustituir por mockup real */}
            <PhoneMockup screen={hero.screenBehind} sizes="300px" />
          </div>
          <div className="absolute right-[4%] top-[2%] z-10 w-[56%] rotate-3">
            {/* TODO: sustituir por mockup real */}
            <PhoneMockup screen={hero.screen} priority sizes="340px" />
          </div>
        </div>
      </div>
    </section>
  );
}
