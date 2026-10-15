import Image from "next/image";
import Link from "next/link";
import { footer, logo } from "@/content/landing";
import { BRAND_NAME } from "@/lib/brand";

export function Footer() {
  return (
    <footer className="border-t border-line bg-paper-deep">
      <div className="mx-auto grid max-w-[1200px] gap-12 px-4 py-16 md:flex md:justify-between md:px-16">
        <div className="md:w-[320px]">
          <div className="flex items-center gap-2">
            <Image src={logo.src} width={logo.width} height={logo.height} alt="" className="h-9 w-9" />
            <span className="t-title-2 text-ink" style={{ fontSize: 26 }}>{BRAND_NAME}</span>
          </div>
          <p className="t-small mt-3 mb-0 max-w-[26ch] text-ink-muted">{footer.descriptor}</p>
        </div>
        {footer.columns.map((c) => (
          <div key={c.title} className="md:w-[180px]">
            <p className="t-label mt-0 mb-4 text-ink-muted">{c.title}</p>
            <ul className="m-0 flex list-none flex-col gap-3 p-0">
              {c.links.map((l) => (
                <li key={l.label}>
                  {l.href
                    ? l.href.startsWith("#")
                      ? <a href={l.href} className="text-ink-soft hover:text-ink">{l.label}</a>
                      : l.href.startsWith("mailto:")
                        ? <a href={l.href} className="text-ink-muted hover:text-ink">{l.label}</a>
                        : <Link href={l.href} className="text-ink-soft hover:text-ink">{l.label}</Link>
                    : <span className="text-ink-muted">{l.label}</span>}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mx-auto max-w-[1200px] px-4 pb-10 md:px-16">
        <p className="t-small m-0 text-ink-muted">{footer.copyright}</p>
      </div>
    </footer>
  );
}
