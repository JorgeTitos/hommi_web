import { hero } from "@/content/landing";
import { HeadlineIllustrated } from "./HeadlineIllustrated";
import { HERO_INPUT_ID } from "./Nav";
import { PhoneMockup } from "./PhoneMockup";
import { WaitlistInput } from "./WaitlistInput";

export function Hero() {
  return (
    <section className="mx-auto max-w-[1200px] px-4 pt-10 pb-16 md:px-16 md:pt-16 md:pb-24">
      {/* Escritorio: 60 % texto / 40 % mockup. Móvil: texto y luego los iPhone. */}
      <div className="grid items-center gap-12 md:grid-cols-[3fr_2fr] md:gap-10">
        <div>
          <p className="t-eyebrow mb-6 mt-0">{hero.eyebrow}</p>
          <HeadlineIllustrated as="h1" parts={hero.headline} className="t-display-xl t-hero" imgHeight="1.1em" priority />
          <p className="mt-6 mb-8 max-w-[560px] text-[19px] leading-[30px] text-ink-muted">{hero.subtitle}</p>
          <WaitlistInput source="hero" inputId={HERO_INPUT_ID} />
        </div>

        {/* Dos iPhone flotando: uno detrás, asomando, y el principal girado un poco. */}
        <div className="relative mx-auto flex w-full max-w-[420px] items-center justify-center md:max-w-none">
          <div className="relative w-[58%] max-w-[250px] -rotate-6 translate-x-[14%] translate-y-[-4%] opacity-95">
            {/* TODO: sustituir por mockup real */}
            <PhoneMockup screen={hero.screenBehind} sizes="250px" />
          </div>
          <div className="relative z-10 w-[62%] max-w-[270px] rotate-3 -translate-x-[10%]">
            {/* TODO: sustituir por mockup real */}
            <PhoneMockup screen={hero.screen} priority sizes="270px" />
          </div>
        </div>
      </div>
    </section>
  );
}
