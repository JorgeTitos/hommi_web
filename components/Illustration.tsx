import Image from "next/image";
import { illustrations, type IllustrationKey } from "@/content/landing";

/** Ilustración SVG del Figma. `unoptimized`: ya son vectores ligeros y no hace falta recomprimirlos. */
export function Illustration({ name, className = "", style, width, height }: {
  name: IllustrationKey; className?: string; style?: React.CSSProperties; width?: number; height?: number;
}) {
  const i = illustrations[name];
  return <Image src={i.src} width={width ?? i.width} height={height ?? i.height} alt="" unoptimized className={className} style={style} />;
}
