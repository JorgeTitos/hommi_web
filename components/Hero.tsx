import { hero } from "@/content/landing";
import { HeadlineIllustrated } from "./HeadlineIllustrated";
import { HERO_INPUT_ID } from "./Nav";
import { PhoneMockup } from "./PhoneMockup";
import { WaitlistInput } from "./WaitlistInput";

export function Hero() {
  return (
    <section className="mx-auto max-w-[1200px] px-4 pt-10 pb-16 md:px-16 md:pt-16 md:pb-24">
      {/* Layout vertical: antetítulo → titular → texto → email → mockup */}
      <p className="t-eyebrow mb-6 mt-0">{hero.eyebrow}</p>
      <HeadlineIllustrated as="h1" parts={hero.headline} className="t-display-xl" imgHeight="1.1em" priority />
      <p className="mt-6 mb-8 max-w-[560px] text-[19px] leading-[30px] text-ink-muted">{hero.subtitle}</p>
      <WaitlistInput source="hero" inputId={HERO_INPUT_ID} />

      {/* Dos iPhone: uno detrás, asomando, y el principal girado un poco. Se apoyan en una línea de suelo. */}
      <div className="relative mx-auto mt-14 flex w-full max-w-[720px] items-end justify-center pb-4 md:mt-20">
        <div className="relative w-[50%] max-w-[300px] -rotate-6 translate-x-[14%] translate-y-[-4%] opacity-95">
          {/* TODO: sustituir por mockup real */}
          <PhoneMockup screen={hero.screenBehind} sizes="300px" />
        </div>
        <div className="relative z-10 w-[54%] max-w-[320px] rotate-3 -translate-x-[10%]">
          {/* TODO: sustituir por mockup real */}
          <PhoneMockup screen={hero.screen} priority sizes="320px" />
        </div>
        <svg aria-hidden viewBox="0 0 400 12" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-3 w-full">
          <path d="M3 7 C 80 4, 160 9, 240 6 S 360 7, 397 5" fill="none" stroke="var(--ink)" strokeWidth="4.5" strokeLinecap="round" />
        </svg>
      </div>
    </section>
  );
}
