import { survey } from "@/content/landing";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Survey() {
  return (
    <section className="bg-paper-deep">
      <div className="mx-auto max-w-[1200px] px-4 py-24 md:px-16 md:py-32">
        <SectionHeading eyebrow={survey.eyebrow} title={survey.title} className="mb-12" />
        <div className="grid gap-4 md:grid-cols-3 md:gap-6">
          {survey.stats.map((s, i) => (
            <Reveal key={s.value} delay={i * 80}>
              <div className="hg-card h-full p-6 md:p-8" style={{ boxShadow: "none" }}>
                <p className="t-number-l hg-mono m-0 text-ink" style={{ fontSize: "clamp(40px, 5vw, 64px)", lineHeight: 1.05 }}>{s.value}</p>
                <p className="mt-3 mb-0 max-w-[26ch] text-ink-soft">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="t-small mt-6 mb-0 text-ink-muted">{survey.note}</p>
      </div>
    </section>
  );
}
