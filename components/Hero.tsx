import Image from "next/image";
import { avatars, hero } from "@/content/landing";
import { HeroNav } from "./HeroNav";
import { HERO_INPUT_ID, WaitlistForm } from "./WaitlistForm";

const delay = (ms: number) => ({ animationDelay: `${ms}ms` });

/** Avatares solapados + «+48» + frase. Mismo bloque en escritorio (en fila) y móvil (en columna). */
function Proof() {
  return (
    <div className="flex flex-col items-center gap-3 lg:flex-row lg:gap-3">
      <div className="flex -space-x-2.5" aria-hidden>
        {avatars.map((a, i) => (
          <span key={i} className="relative h-9 w-9 overflow-hidden rounded-full border-2 border-white bg-paper-deep">
            <Image src={a.src} width={a.width} height={a.height} alt="" unoptimized className="absolute top-0.5 left-0 h-[34px] w-9 max-w-none" />
          </span>
        ))}
        <span className="relative flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-ink text-[11px] font-semibold text-on-ink">{hero.proof.count}</span>
      </div>
      <p className="text-center text-[14px] leading-5 text-ink-muted lg:text-left">{hero.proof.text}</p>
    </div>
  );
}

export function Hero() {
  return (
    <section className="p-3 lg:p-6">
      <div className="relative flex flex-col overflow-hidden rounded-[28px] bg-white lg:h-[clamp(640px,calc(100svh-48px),788px)] lg:rounded-[24px]">
        <HeroNav />
        <div className="relative flex flex-1 flex-col lg:mx-16 lg:mt-16">
          {/* Texto */}
          <div className="flex flex-col px-5 pt-10 pb-6 lg:w-[52%] lg:flex-1 lg:justify-center lg:px-0 lg:py-0">
            <p className="eyebrow enter" style={delay(0)}>{hero.eyebrow}</p>
            <h1 className="enter mt-4 text-[42px] leading-[46px] font-semibold tracking-[-0.03em] lg:mt-10 lg:text-[clamp(44px,4.72vw,68px)] lg:leading-[1.03] lg:tracking-[-0.02em]" style={delay(80)}>
              {hero.headline.map((l, i) => <span key={i} className="block">{l}</span>)}
            </h1>
            <p className="enter mt-3 max-w-[560px] text-[17px] leading-[26px] text-ink-muted lg:mt-4 lg:text-[19px] lg:leading-[30px]" style={delay(160)}>{hero.subtitle}</p>
            <div className="enter mt-6" style={delay(240)}>
              <WaitlistForm source="hero" inputId={HERO_INPUT_ID} variant="hero" />
            </div>
            <div className="enter mt-6 lg:mt-10" style={delay(320)}><Proof /></div>
          </div>
          {/* Ilustración: en escritorio se sale a propósito por el borde derecho de la tarjeta */}
          <div className="px-4 py-8 lg:static lg:p-0">
            {/* Animada (webp en bucle). Con «reducir movimiento» se cambia por la versión fija en SVG. */}
            <Image
              src="/illustrations/v2/hamaca.webp"
              width={1280}
              height={720}
              alt="Una persona descansando en una hamaca, sin preocuparse por los papeles de su casa"
              unoptimized
              priority
              className="hamaca-anim h-auto w-full lg:absolute lg:top-1/2 lg:right-auto lg:left-[53%] lg:w-[46%] lg:max-w-none lg:-translate-y-1/2"
            />
            <Image
              src="/illustrations/v2/hamaca-fija.webp"
              width={1280}
              height={720}
              alt="Una persona descansando en una hamaca, sin preocuparse por los papeles de su casa"
              unoptimized
              className="hamaca-static hidden h-auto w-full lg:absolute lg:top-1/2 lg:right-auto lg:left-[53%] lg:w-[46%] lg:max-w-none lg:-translate-y-1/2"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
