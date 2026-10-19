import Image from "next/image";
import { finalCta, mockups, waitlist } from "@/content/landing";
import { HeadlineIllustrated } from "./HeadlineIllustrated";
import { Reveal } from "./Reveal";
import { WaitlistInput } from "./WaitlistInput";

/*
 * CTA final (Figma): tarjeta rosa de 1192 × 475 px con el texto a la izquierda (a 90 px del borde) y un iPhone a la
 * derecha que se corta por abajo. En móvil, el texto y debajo el iPhone asomando por el borde inferior.
 */
export function FinalCta() {
  return (
    <section className="wrap py-12 md:py-16">
      <Reveal>
        <div className="relative flex flex-col overflow-hidden rounded-[22px] bg-pastel-rosa px-6 pt-10 lg:h-[475px] lg:justify-center lg:p-16 lg:pl-[90px]">
          <div className="flex max-w-[520px] flex-col gap-6">
            <div className="flex flex-col gap-3">
              <HeadlineIllustrated parts={finalCta.headline} className="t-display-l text-on-mantequilla" />
              <p className="m-0 text-[19px] leading-[30px] text-on-mantequilla-soft">{finalCta.text}</p>
            </div>
            <WaitlistInput source="final_cta" tone="mantequilla" note={waitlist.ctaNote} />
          </div>
          <div className="mx-auto mt-10 h-[300px] w-[240px] overflow-hidden lg:absolute lg:right-[84px] lg:top-[54px] lg:mx-0 lg:mt-0 lg:h-auto lg:w-[296px] lg:overflow-visible">
            <Image
              src={mockups.cta.src} width={mockups.cta.width} height={mockups.cta.height} alt={mockups.cta.alt}
              sizes="296px" unoptimized className="h-auto w-full"
            />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
