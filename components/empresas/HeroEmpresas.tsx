import Image from "next/image";
import { hero, nav } from "@/content/empresas";
import { HeroNav } from "../HeroNav";
import { Phone } from "../Phone";
import { DemoButton } from "./DemoButton";
import { Parallax } from "./Parallax";
import { StatusBadge } from "./StatusBadge";

const delay = (ms: number) => ({ animationDelay: `${ms}ms` });

/** Tarjeta flotante «Entregada por»: la empresa que entrega y sus tres filas (libro del edificio y dos garantías). */
function DeliveryCard({ className = "" }: { className?: string }) {
  const c = hero.card;
  return (
    <div className={`hero-card flex flex-col gap-[14px] rounded-2xl border border-line bg-white px-5 pt-[18px] pb-5 shadow-[0_12px_32px_rgba(20,20,18,0.1)] ${className}`}>
      <div className="flex items-center gap-[10px]">
        <Image src="/empresas/ilustraciones/hero-avatar.svg" width={32} height={32} alt="" unoptimized className="h-8 w-8 shrink-0" />
        <div>
          <p className="text-[12px] leading-4 text-ink-muted">{c.from}</p>
          <p className="text-[15px] leading-5 font-semibold text-ink">{c.company}</p>
        </div>
      </div>
      {c.rows.map((r, i) => (
        <div key={r.label} style={{ animationDelay: `${650 + i * 80}ms` }} className="hero-row flex items-center justify-between gap-2 border-t border-line pt-[10px] text-[12px] leading-[18px] min-[420px]:text-[13px]">
          <span className="text-ink-soft">{r.label}</span>
          {"badge" in r ? <StatusBadge tone="ok" className="hero-badge">{r.badge}</StatusBadge> : <span className="font-semibold whitespace-nowrap text-ink">{r.value}</span>}
        </div>
      ))}
    </div>
  );
}

/**
 * Visual del hero por capas (Figma · «Visual hero», 600 × 620): círculo crema, móvil, tarjeta «Entregada por»,
 * mano con llaves y destello. Hasta `md` se usa una composición más estrecha con las mismas capas.
 */
function HeroVisual() {
  return (
    <>
      {/* ≥ md: composición del Figma, posiciones en px sobre 600 × 620. Parallax ligado al scroll: móvil −30 px, tarjeta −50 px. */}
      <div className="relative hidden h-[620px] w-[600px] max-w-full shrink-0 md:mx-auto md:block xl:-mr-7">
        <Image src="/empresas/ilustraciones/hero-fondo.svg" width={500} height={500} alt="" unoptimized className="absolute top-[70px] left-[70px] h-[500px] w-[500px]" />
        <Parallax from="top" distance={30} className="absolute top-[-8px] left-[153px]">
          <Phone className="hero-phone" screens={[hero.mockup]} width={329} alt={hero.alt} priority />
        </Parallax>
        <Parallax from="top" distance={50} className="absolute top-[130px] left-[285px] w-[300px]">
          <DeliveryCard />
        </Parallax>
        <Image src="/empresas/ilustraciones/mano-llaves.svg" width={206} height={150} alt="" unoptimized className="hero-hand absolute top-[470px] left-[30px] h-[150px] w-[206px] max-w-none" />
        <Image src="/empresas/ilustraciones/hero-destello.svg" width={18} height={18} alt="" unoptimized className="hero-spark absolute top-[455px] left-[175px] h-[18px] w-[18px]" />
      </div>

      {/* < md: composición estrecha (no hay diseño móvil; mismas capas, más juntas) */}
      <div className="relative mx-auto h-[430px] w-[min(100%,340px)] md:hidden">
        <Image src="/empresas/ilustraciones/hero-fondo.svg" width={500} height={500} alt="" unoptimized className="absolute top-[40px] left-1/2 h-[300px] w-[300px] -translate-x-1/2" />
        <Parallax from="top" distance={30} className="absolute top-0 left-0">
          <Phone className="hero-phone" screens={[hero.mockup]} width={220} alt={hero.alt} />
        </Parallax>
        <Parallax from="top" distance={50} className="absolute top-[120px] right-0 w-[250px]">
          <DeliveryCard className="px-3.5! pt-3.5! pb-4!" />
        </Parallax>
        <Image src="/empresas/ilustraciones/mano-llaves.svg" width={206} height={150} alt="" unoptimized className="hero-hand absolute bottom-0 left-0 h-[105px] w-auto max-w-none" />
        <Image src="/empresas/ilustraciones/hero-destello.svg" width={18} height={18} alt="" unoptimized className="hero-spark absolute top-[300px] left-0 h-[18px] w-[18px]" />
      </div>
    </>
  );
}

export function HeroEmpresas() {
  return (
    <section className="p-3 lg:p-6">
      <div className="relative flex flex-col overflow-hidden rounded-[28px] bg-white xl:min-h-[clamp(720px,calc(100svh-48px),788px)] xl:rounded-[24px]">
        <HeroNav links={nav.links} cta={nav.cta} ctaShort={nav.cta} chip={nav.chip} demoOrigin="nav" fixedOnScroll />
        <div className="flex flex-1 flex-col gap-10 px-5 pt-8 pb-10 xl:flex-row xl:items-center xl:gap-8 xl:px-16 xl:pt-0 xl:pb-8">
          <div className="flex flex-col xl:min-w-0 xl:flex-1">
            <p className="eyebrow enter" style={delay(0)}>{hero.eyebrow}</p>
            <h1 className="enter mt-4 text-[42px] leading-[46px] font-semibold tracking-[-0.03em] text-ink xl:mt-10 xl:text-[clamp(44px,4.72vw,68px)] xl:leading-[1.03] xl:tracking-[-0.02em]" style={delay(80)}>{hero.title}</h1>
            <p className="enter mt-3 max-w-[560px] text-[17px] leading-[26px] text-ink-muted xl:mt-4 xl:text-[19px] xl:leading-[30px]" style={delay(160)}>{hero.subtitle}</p>
            <div className="enter mt-6 flex flex-wrap items-center gap-x-6 gap-y-4 xl:mt-6" style={delay(240)}>
              <DemoButton origin="hero" variant="hero">{hero.cta}</DemoButton>
              <a href={hero.link.href} className="inline-flex min-h-11 items-center gap-2 text-[16px] leading-[22px] font-medium text-ink hover:underline hover:underline-offset-4">
                {hero.link.label}<span aria-hidden>↓</span>
              </a>
            </div>
            <p className="enter mt-3 text-[14px] leading-[21px] text-ink-muted" style={delay(320)}>{hero.note}</p>
          </div>
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}
