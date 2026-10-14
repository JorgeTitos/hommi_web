import Image from "next/image";
import { finalCta, illustrations } from "@/content/landing";
import { HeadlineIllustrated } from "./HeadlineIllustrated";
import { Reveal } from "./Reveal";
import { WaitlistInput } from "./WaitlistInput";

export function FinalCta() {
  const ill = illustrations.caracol;
  return (
    <section className="mx-auto max-w-[1200px] px-4 pb-24 md:px-16 md:pb-32">
      <Reveal>
        <div className="grid items-center gap-10 rounded-[var(--radius-lg)] bg-pastel-mantequilla p-6 md:grid-cols-[1.1fr_1fr] md:gap-8 md:p-16">
          <div>
            <HeadlineIllustrated parts={finalCta.headline} className="t-display-l text-on-mantequilla" imgHeight="1em" />
            <p className="mt-4 mb-8 text-[19px] leading-[30px] text-on-mantequilla-soft">{finalCta.text}</p>
            <WaitlistInput source="final_cta" tone="mantequilla" />
          </div>
          <Image src={ill.src} width={ill.width} height={ill.height} alt={ill.alt} className="mx-auto h-auto w-full max-w-[460px]" sizes="460px" />
        </div>
      </Reveal>
    </section>
  );
}
