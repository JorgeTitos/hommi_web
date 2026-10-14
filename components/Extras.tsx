import { extras } from "@/content/landing";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Extras() {
  return (
    <section className="bg-paper-deep">
      <div className="mx-auto max-w-[1200px] px-4 py-24 md:px-16 md:py-32">
        <SectionHeading eyebrow={extras.eyebrow} title={extras.title} className="mb-12" />
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 md:gap-6">
          {extras.items.map((e, i) => (
            <Reveal key={e.title} delay={(i % 3) * 70}>
              <div className="hg-card h-full p-6" style={{ boxShadow: "none" }}>
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-paper"><Icon name={e.icon} /></div>
                <h3 className="t-heading mb-1">{e.title}</h3>
                <p className="m-0 text-ink-soft">{e.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
