import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { logo, nav } from "@/content/landing";
import { privacidad } from "@/content/privacidad";
import { BRAND_NAME } from "@/lib/brand";

export const metadata: Metadata = {
  title: `${privacidad.title} · ${BRAND_NAME}`,
  description: "Qué datos trata Hommi, para qué los usa, con quién los comparte y qué puedes hacer con ellos.",
  alternates: { canonical: "/privacidad" },
};

export default function Privacidad() {
  return (
    <>
      {/* Menú sobre el fondo crema (sin tarjeta): logo a la izquierda; enlaces y botón a la derecha */}
      <header className="mx-auto flex h-[100px] max-w-[1440px] items-end px-5 pb-0 lg:px-[88px]">
        <div className="flex h-[72px] w-full items-center justify-between lg:h-[88px]">
          <Link href="/" className="flex items-center gap-2" aria-label={`${BRAND_NAME}, inicio`}>
            <Image src={logo.src} width={logo.width} height={logo.height} alt="" priority className="h-[29px] w-[29px] object-contain lg:h-9 lg:w-9" />
            <span className="text-[22.4px] leading-[27px] font-semibold tracking-[-0.04em] text-ink lg:text-[28px] lg:leading-[34px]">{BRAND_NAME}</span>
          </Link>
          <div className="flex items-center gap-6">
            <nav aria-label="Principal" className="hidden items-center gap-8 lg:flex">
              {nav.links.map((l) => (
                <Link key={l.href} href={`/${l.href}`} className="text-[16px] leading-[26px] text-ink-soft hover:text-ink">{l.label}</Link>
              ))}
            </nav>
            <Link href="/" className="inline-flex h-10 items-center justify-center rounded-full bg-ink px-4 text-[16px] leading-[22px] font-semibold text-on-ink transition-colors hover:bg-ink-soft">
              <span className="lg:hidden">{nav.ctaShort}</span>
              <span className="hidden lg:inline">{nav.cta}</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[720px] px-5 pt-12 pb-24 lg:px-0 lg:pt-24 lg:pb-[96px]">
        <header className="flex flex-col gap-3">
          <p className="eyebrow !text-[12px] !leading-4">{privacidad.eyebrow}</p>
          <h1 className="text-[34px] leading-10 tracking-[-0.02em] lg:text-[50px] lg:leading-[59px]">{privacidad.title}</h1>
          <p className="text-[14px] leading-5 text-ink-muted">{privacidad.updated}</p>
        </header>
        <p className="mt-10 text-[16px] leading-6 text-ink-soft lg:text-[18px] lg:leading-7">{privacidad.intro}</p>

        {privacidad.sections.map((s) => (
          <section key={s.n} aria-labelledby={`p-${s.n}`} className="mt-10 flex flex-col gap-3 pt-8">
            <h2 id={`p-${s.n}`} className="text-[20px] leading-[26px] tracking-[-0.01em] whitespace-pre lg:text-[22px] lg:leading-7">{`${s.n}  ${s.title}`}</h2>
            {s.blocks.map((b, i) =>
              "p" in b ? (
                <p key={i} className="text-[16px] leading-6 text-ink-soft">{b.p}</p>
              ) : (
                <ul key={i} className="m-0 flex list-none flex-col p-0 text-[16px] leading-7 text-ink-soft">
                  {b.ul.map((li) => (
                    <li key={li} className="flex gap-2"><span aria-hidden>·</span><span>{li}</span></li>
                  ))}
                </ul>
              ),
            )}
          </section>
        ))}
      </main>
      <Footer />
    </>
  );
}
