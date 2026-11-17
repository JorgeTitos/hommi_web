import Image from "next/image";
import type { ScreenKey } from "@/content/landing";

// Geometría del Figma: marco de 329 × 635, con la pantalla (275 × 596) a (27, 20). Cada captura tiene su propio recorte.
const SCREENS: Record<ScreenKey, { src: string; top: number; height: number }> = {
  inicio: { src: "/mockups/v2/screen-inicio.webp", top: -1, height: 598 },
  valor: { src: "/mockups/v2/screen-valor.webp", top: -2, height: 600 },
  docs: { src: "/mockups/v2/screen-docs.webp", top: -8, height: 611 },
};
const pct = (n: number, of: number) => `${(n / of) * 100}%`;

/**
 * iPhone con marco: el marco es una sola imagen y las capturas se apilan detrás.
 * `active` elige cuál se ve (fundido cruzado de 400 ms ease-out); sin `active` se ve la primera.
 */
export function Phone({ screens, active = 0, width = 329, alt, priority = false, className = "" }: {
  screens: ScreenKey[]; active?: number; width?: number; alt?: string; priority?: boolean; className?: string;
}) {
  return (
    <div className={`relative shrink-0 ${className}`} style={{ width, aspectRatio: "329 / 635" }} role={alt ? "img" : undefined} aria-label={alt} aria-hidden={alt ? undefined : true}>
      <div className="absolute overflow-hidden" style={{ left: pct(27, 329), top: pct(20, 635), width: pct(275, 329), height: pct(596, 635) }}>
        {screens.map((k, i) => {
          const s = SCREENS[k];
          return (
            <Image
              key={k}
              src={s.src}
              width={786}
              height={1708}
              alt=""
              unoptimized
              priority={priority && i === 0}
              className="absolute left-0 w-full max-w-none transition-opacity duration-[400ms] ease-out"
              style={{ top: pct(s.top, 596), height: pct(s.height, 596), opacity: i === active ? 1 : 0 }}
            />
          );
        })}
      </div>
      <Image src="/mockups/v2/frame.webp" width={658} height={1270} alt="" unoptimized priority={priority} className="pointer-events-none absolute inset-0 h-full w-full" />
    </div>
  );
}
