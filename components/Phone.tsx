import Image from "next/image";
import type { ScreenKey } from "@/content/landing";

// Geometría del Figma: marco de 329 × 635, con la pantalla (275 × 595) a (27, 20). Las tres capturas miden lo mismo (786 × 1700).
const SCREENS: Record<ScreenKey, string> = {
  inicio: "/mockups/v2/screen-inicio.webp",
  valor: "/mockups/v2/screen-valor.webp",
  docs: "/mockups/v2/screen-docs.webp",
};
const pct = (n: number, of: number) => `${(n / of) * 100}%`;

/**
 * iPhone con marco: el marco es una sola imagen y las capturas se apilan detrás.
 * `active` elige cuál se ve (fundido cruzado de 400 ms ease-out); sin `active` se ve la primera.
 */
export function Phone({ screens, active = 0, width = 329, alt, priority = false, className = "" }: {
  screens: (ScreenKey | (string & {}))[]; active?: number; width?: number; alt?: string; priority?: boolean; className?: string;
}) {
  return (
    <div className={`relative shrink-0 ${className}`} style={{ width, aspectRatio: "329 / 635" }} role={alt ? "img" : undefined} aria-label={alt} aria-hidden={alt ? undefined : true}>
      <div className="absolute overflow-hidden" style={{ left: pct(27, 329), top: pct(20, 635), width: pct(275, 329), height: pct(595, 635) }}>
        {screens.map((k, i) => {
          return (
            <Image
              key={k}
              src={SCREENS[k as ScreenKey] ?? k}
              width={786}
              height={1700}
              alt=""
              unoptimized
              priority={priority && i === 0}
              className="absolute inset-0 h-full w-full max-w-none transition-opacity duration-[400ms] ease-out"
              style={{ opacity: i === active ? 1 : 0 }}
            />
          );
        })}
      </div>
      <Image src="/mockups/v2/frame.webp" width={658} height={1270} alt="" unoptimized priority={priority} className="pointer-events-none absolute inset-0 h-full w-full" />
    </div>
  );
}
