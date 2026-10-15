import Image from "next/image";
import { illustrations } from "@/content/landing";

export type HeadlinePart =
  | string
  | { soft: string } // texto en ink-soft (segunda línea del hero)
  | { br: true }
  | { brMobile: true } // salto de línea solo en móvil
  | { illustration: keyof typeof illustrations; rotate?: number; height?: string };

/**
 * Titular en serif con ilustraciones entre las palabras, a la altura de la línea (máximo dos).
 * Cada ilustración queda pegada a la palabra anterior para que no salte sola de línea.
 * `rotate` va en grados, en el sentido de las agujas del reloj.
 */
export function HeadlineIllustrated({
  parts, as: Tag = "h2", className = "t-display-l", imgHeight = "1.05em", priority = false,
}: { parts: HeadlinePart[]; as?: "h1" | "h2"; className?: string; imgHeight?: string; priority?: boolean }) {
  const nodes: React.ReactNode[] = [];
  parts.forEach((p, i) => {
    const next = parts[i + 1];
    const nextIll = next && typeof next !== "string" && "illustration" in next ? next : undefined;
    if (typeof p !== "string" && "br" in p) { nodes.push(<br key={`br${i}`} />); return; }
    if (typeof p !== "string" && "brMobile" in p) { nodes.push(<br key={`bm${i}`} className="md:hidden" />); return; }
    if (typeof p !== "string" && "illustration" in p) {
      // ilustración sin palabra delante (caso raro): se pinta suelta
      if (typeof parts[i - 1] === "string" || (parts[i - 1] && "soft" in (parts[i - 1] as object))) return;
      const ill = illustrations[p.illustration];
      nodes.push(<Image key={`i${i}`} src={ill.src} width={ill.width} height={ill.height} alt="" style={{ display: "inline-block", height: p.height ?? imgHeight, width: "auto", verticalAlign: "-0.2em" }} />);
      return;
    }
    const soft = typeof p !== "string";
    const text = typeof p === "string" ? p : p.soft;
    const words = text.split(" ");
    const glue = nextIll ? words.pop() : undefined;
    const cls = soft ? "text-ink-soft" : undefined;
    if (words.length) nodes.push(<span key={`t${i}`} className={cls}>{words.join(" ")} </span>);
    if (glue !== undefined && nextIll) {
      const ill = illustrations[nextIll.illustration];
      nodes.push(
        <span key={`g${i}`} className={cls} style={{ whiteSpace: "nowrap" }}>
          {glue}{" "}
          <Image
            src={ill.src} width={ill.width} height={ill.height} alt="" priority={priority} sizes="(max-width: 767px) 120px, 220px"
            style={{ display: "inline-block", height: nextIll.height ?? imgHeight, width: "auto", verticalAlign: "-0.2em", margin: "-0.3em 0", transform: nextIll.rotate ? `rotate(${nextIll.rotate}deg)` : undefined }}
          />
        </span>,
      );
      // salto de línea tras la ilustración si aún queda contenido
      if (i + 2 < parts.length) nodes.push(<br key={`b${i}`} />);
    }
  });
  return <Tag className={className}>{nodes}</Tag>;
}
