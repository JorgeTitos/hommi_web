import Link from "next/link";
import { BRAND_NAME } from "@/lib/brand";

export type LegalSection = { heading: string; body: string[] };

/** Estructura común de las páginas legales. El texto son TODO: se redactará aparte. */
export function LegalPage({ title, intro, sections, children }: { title: string; intro: string; sections: LegalSection[]; children?: React.ReactNode }) {
  return (
    <>
      <header className="border-b border-line">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center px-4 md:px-16">
          <Link href="/" className="t-title-2 text-ink" style={{ fontSize: 26 }}>{BRAND_NAME}</Link>
        </div>
      </header>
      <main className="mx-auto max-w-[760px] px-4 py-16 md:px-16 md:py-24">
        <p className="t-eyebrow mt-0 mb-4">información legal</p>
        <h1 className="t-display-l mb-6">{title}</h1>
        <p className="mt-0 mb-12 text-[19px] leading-[30px] text-ink-muted">{intro}</p>
        {sections.map((s) => (
          <section key={s.heading} className="mb-10">
            <h2 className="t-title-2 mb-3">{s.heading}</h2>
            {s.body.map((b, i) => <p key={i} className="mt-0 mb-3 max-w-[65ch]">{b}</p>)}
          </section>
        ))}
        {children}
        <Link href="/" className="hg-btn hg-btn--link mt-6">Volver al inicio</Link>
      </main>
    </>
  );
}
