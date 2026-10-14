import Image from "next/image";
import { illustrations, privacy } from "@/content/landing";
import { Reveal } from "./Reveal";

export function Privacy() {
  const ill = illustrations.llave;
  return (
    <section id={privacy.id} className="mx-auto max-w-[1200px] px-4 py-24 md:px-16 md:py-32">
      <Reveal>
        <div className="grid items-center gap-10 rounded-[var(--radius-lg)] bg-pastel-cielo p-6 md:grid-cols-[1.2fr_1fr] md:gap-12 md:p-16">
          <div>
            <p className="t-eyebrow mb-4 mt-0 text-on-cielo-soft">{privacy.eyebrow}</p>
            <h2 className="t-display-l mb-6 text-on-cielo">{privacy.title}</h2>
            <p className="mt-0 mb-8 max-w-[52ch] text-[19px] leading-[30px] text-on-cielo-soft">{privacy.text}</p>
            <ul className="m-0 flex list-none flex-col gap-3 p-0">
              {privacy.points.map((p) => (
                <li key={p} className="flex gap-3 text-on-cielo">
                  <svg aria-hidden viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="var(--on-cielo)" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 shrink-0"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
          <Image src={ill.src} width={ill.width} height={ill.height} alt={ill.alt} className="mx-auto h-auto w-full max-w-[420px]" sizes="420px" />
        </div>
      </Reveal>
    </section>
  );
}
