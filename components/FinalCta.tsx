import { finalCta } from "@/content/landing";
import { HeadlineIllustrated } from "./HeadlineIllustrated";
import { Reveal } from "./Reveal";
import { WaitlistInput } from "./WaitlistInput";

export function FinalCta() {
  return (
    <section className="mx-auto max-w-[1200px] px-4 pb-24 md:px-16 md:pb-32">
      <Reveal>
        <div className="flex flex-col items-center rounded-[var(--radius-lg)] bg-pastel-mantequilla px-6 py-16 text-center md:px-16 md:py-24">
          <HeadlineIllustrated parts={finalCta.headline} className="t-display-l text-on-mantequilla" imgHeight="1em" />
          <p className="mt-4 mb-8 max-w-[44ch] text-[19px] leading-[30px] text-on-mantequilla-soft">{finalCta.text}</p>
          <WaitlistInput source="final_cta" tone="mantequilla" align="center" />
        </div>
      </Reveal>
    </section>
  );
}
