import Image from "next/image";
import { hero, mockups, waitlist } from "@/content/landing";
import { HeadlineIllustrated } from "./HeadlineIllustrated";
import { HERO_INPUT_ID } from "./Nav";
import { SocialProof } from "./SocialProof";
import { WaitlistInput } from "./WaitlistInput";

/*
 * Hero en dos tarjetas (Figma): a la izquierda una tarjeta rosa con el texto, abajo del todo, y a la derecha una
 * tarjeta blanca con el iPhone centrado. 680 + 16 + 616 px dentro de 1312 px; la altura llena la pantalla (menos el menú de 88 px y 24 px abajo). Entre el menú y la tarjeta quedan 24 px.
 * En móvil y tablet las tarjetas se apilan.
 */
export function Hero() {
  return (
    <section className="wrap-wide pt-3 pb-4 md:pb-6 md:pt-0">
      <div className="grid gap-4 lg:h-[max(640px,calc(100svh-7rem))] lg:grid-cols-[680fr_616fr]">
        <div className="flex flex-col justify-end rounded-[24px] bg-pastel-rosa p-6 pt-14 md:p-8 lg:pt-8">
          <div className="flex flex-col gap-8 md:gap-10">
            <div className="flex flex-col gap-8 md:gap-10">
              <p className="t-eyebrow t-eyebrow-hero m-0">{hero.eyebrow}</p>
              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-4">
                  <HeadlineIllustrated as="h1" parts={hero.headline} className="t-display-xl t-hero" />
                  <p className="m-0 max-w-[560px] text-[19px] leading-[30px] text-on-rosa-soft">{hero.subtitle}</p>
                </div>
                <WaitlistInput source="hero" inputId={HERO_INPUT_ID} tone="rosa" note={waitlist.heroNote} />
              </div>
            </div>
            <SocialProof ring="ring-pastel-rosa" />
          </div>
        </div>

        <div className="flex items-center justify-center overflow-hidden rounded-[24px] bg-card px-6 py-8 lg:p-0">
          <Image
            src={mockups.hero.src} width={mockups.hero.width} height={mockups.hero.height} alt={mockups.hero.alt}
            sizes="(min-width: 1024px) 330px, 300px" unoptimized priority
            className="h-auto w-[min(100%,300px)] lg:h-[80.6%] lg:w-auto"
          />
        </div>
      </div>
    </section>
  );
}
