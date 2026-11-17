import Image from "next/image";
import Link from "next/link";
import { footer, logo } from "@/content/landing";
import { BRAND_NAME } from "@/lib/brand";

export function Footer() {
  return (
    <footer className="bg-paper-deep px-5 pt-12 pb-10 lg:px-[184px] lg:pt-16 lg:pb-10">
      <div className="mx-auto flex max-w-[1072px] flex-col gap-8 lg:flex-row lg:justify-between lg:gap-0">
        <div className="flex flex-col gap-3 lg:w-[320px]">
          <Link href="/" className="flex items-center gap-2" aria-label={`${BRAND_NAME}, inicio`}>
            <Image src={logo.src} width={logo.width} height={logo.height} alt="" className="h-9 w-9 object-contain" />
            <span className="text-[28px] leading-[34px] font-semibold tracking-[-0.04em] text-ink">{BRAND_NAME}</span>
          </Link>
          <p className="text-[14px] leading-[21px] text-ink-muted">{footer.descriptor}</p>
        </div>
        {footer.columns.map((c) => (
          <div key={c.title} className="flex flex-col gap-4 lg:w-[180px]">
            <p className="text-[12px] leading-4 font-semibold tracking-[0.18em] text-ink-muted uppercase">{c.title}</p>
            <ul className="m-0 flex list-none flex-col gap-4 p-0">
              {c.links.map((l) => (
                <li key={l.label}>
                  {l.href.startsWith("mailto:")
                    ? <a href={l.href} className="text-[16px] leading-[26px] text-ink-muted hover:text-ink">{l.label}</a>
                    : <Link href={l.href} className="text-[16px] leading-[26px] text-ink-soft hover:text-ink">{l.label}</Link>}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="mx-auto mt-8 max-w-[1072px] text-[13px] leading-[18px] text-ink-muted lg:mt-12 lg:text-[14px] lg:leading-[21px]">{footer.copyright}</p>
    </footer>
  );
}
