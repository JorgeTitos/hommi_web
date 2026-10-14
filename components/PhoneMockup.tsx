import Image from "next/image";
import { screens, type ScreenKey } from "@/content/landing";

/**
 * Marco de iPhone genérico en CSS (sin imágenes de Apple). La pantalla es una imagen de
 * /public/mockups/: para cambiarla basta con sustituir el archivo.
 * Los usos llevan `TODO: sustituir por mockup real` mientras sean placeholders.
 */
export function PhoneMockup({
  screen, stack, className = "", priority = false, sizes = "(max-width: 767px) 260px, 320px",
}: {
  screen: ScreenKey;
  /** Si se pasa, se apilan todas estas pantallas y solo se ve `screen` (cambio suave entre ellas). */
  stack?: ScreenKey[];
  className?: string; priority?: boolean; sizes?: string;
}) {
  const list = stack ?? [screen];
  return (
    <div
      className={`relative aspect-[390/844] w-full overflow-hidden bg-ink ${className}`}
      style={{ borderRadius: "14% / 6.5%", padding: "3.2%", boxShadow: "var(--shadow-card)" }}
    >
      <div className="relative h-full w-full overflow-hidden bg-paper" style={{ borderRadius: "11% / 5.2%" }}>
        {list.map((k) => (
          <Image
            key={k} src={screens[k].src} alt={k === screen ? screens[k].alt : ""} fill sizes={sizes}
            priority={priority && k === screen} className={`object-cover transition-opacity duration-500 ${k === screen ? "opacity-100" : "opacity-0"}`}
          />
        ))}
      </div>
      {/* isla dinámica */}
      <div aria-hidden className="absolute left-1/2 -translate-x-1/2 rounded-full bg-ink" style={{ top: "3.6%", width: "28%", height: "2.6%" }} />
    </div>
  );
}
