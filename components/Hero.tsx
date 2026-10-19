import Image from "next/image";
import { hero, mockups, waitlist } from "@/content/landing";
import { HeadlineIllustrated } from "./HeadlineIllustrated";
import { HERO_INPUT_ID } from "./Nav";
import { SocialProof } from "./SocialProof";
import { WaitlistInput } from "./WaitlistInput";

export function Hero() {
  return (
    <section className="mx-auto flex max-w-[1200px] flex-col justify-center px-4 pt-14 pb-16 md:min-h-[calc(100svh-4rem)] md:px-16 md:py-12">
      {/* Escritorio: texto a la izquierda y los dos iPhone a la derecha, centrados en vertical.
          Móvil: texto y debajo los iPhone, centrados. */}
      <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-0">
        <div className="flex flex-col gap-4">
          <p className="t-eyebrow t-eyebrow-hero m-0">{hero.eyebrow}</p>
          <HeadlineIllustrated as="h1" parts={hero.headline} className="t-display-xl t-hero" imgHeight="1.48em" priority />
          <p className="m-0 max-w-[560px] text-[19px] leading-[30px] text-ink-muted">{hero.subtitle}</p>
          <WaitlistInput source="hero" inputId={HERO_INPUT_ID} note={waitlist.heroNote} />
          {/* a buena distancia del formulario */}
          <div className="mt-10 md:mt-12"><SocialProof /></div>
        </div>

        {/* Móvil de delante a la izquierda (imágenes sin optimizar: se sirven los PNG originales para no perder nitidez) y el segundo asomando por detrás a la derecha (algo más bajo y pequeño).
            En escritorio el conjunto escala con el ancho de pantalla (de 300 a 410 px) y el segundo móvil sobresale un poco del margen. */}
        <div
          className="relative mx-auto aspect-[410/639] w-full max-w-[410px] lg:mx-0 lg:w-[var(--w)] lg:max-w-none lg:mr-[calc(var(--w)*-0.195)]"
          style={{ ["--w" as string]: "clamp(300px, 28.5vw, 410px)" }}
        >
          <Image
            src={mockups.back.src} width={mockups.back.width} height={mockups.back.height} alt={mockups.back.alt}
            sizes="(min-width: 1024px) 310px, 260px" unoptimized priority
            className="absolute right-0 top-[3.6%] h-auto w-[74.9%]"
          />
          <Image
            src={mockups.front.src} width={mockups.front.width} height={mockups.front.height} alt={mockups.front.alt}
            sizes="(min-width: 1024px) 360px, 300px" unoptimized priority
            className="absolute left-0 top-0 z-10 h-auto w-[82.4%]"
          />
        </div>
      </div>
    </section>
  );
}
