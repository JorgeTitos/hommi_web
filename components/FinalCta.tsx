import Image from "next/image";
import { finalCta, illustrations, waitlist } from "@/content/landing";
import { HeadlineIllustrated } from "./HeadlineIllustrated";
import { Reveal } from "./Reveal";
import { WaitlistInput } from "./WaitlistInput";

export function FinalCta() {
  const ill = illustrations.caracol;
  return (
    <section className="mx-auto max-w-[1200px] px-4 pb-24 md:px-16 md:pb-32">
      <Reveal>
        <div className="flex flex-col items-center gap-4 rounded-[var(--radius-lg)] bg-pastel-mantequilla px-6 py-12 text-center md:p-16">
          <Image src={ill.src} width={ill.width} height={ill.height} alt={ill.alt} sizes="142px" className="h-[125px] w-[142px] object-contain" style={{ transform: "rotate(-0.9deg)" }} />
          <HeadlineIllustrated parts={finalCta.headline} className="t-display-l text-on-mantequilla" />
          <p className="m-0 max-w-[520px] text-[19px] leading-[30px] text-on-mantequilla-soft">{finalCta.text}</p>
          <div className="mt-6 w-full"><WaitlistInput source="final_cta" tone="mantequilla" align="center" note={waitlist.ctaNote} /></div>
        </div>
      </Reveal>
    </section>
  );
}
