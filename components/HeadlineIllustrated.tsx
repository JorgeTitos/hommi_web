import Image from "next/image";
import { illustrations } from "@/content/landing";

export type HeadlinePart = string | { br: true } | { illustration: keyof typeof illustrations };
type Part = HeadlinePart;

/**
 * Titular en serif con ilustraciones entre las palabras, a la altura de la línea (máximo dos).
 * Cada ilustración queda pegada a la palabra anterior para que no salte sola de línea.
 */
export function HeadlineIllustrated({
  parts, as: Tag = "h2", className = "t-display-l", imgHeight = "1.05em", priority = false,
}: { parts: Part[]; as?: "h1" | "h2"; className?: string; imgHeight?: string; priority?: boolean }) {
  const nodes: React.ReactNode[] = [];
  parts.forEach((p, i) => {
    if (typeof p === "string") {
      const next = parts[i + 1];
      const words = p.split(" ");
      const glue = next && typeof next !== "string" && "illustration" in next ? words.pop() : undefined;
      if (words.length) nodes.push(<span key={`t${i}`}>{words.join(" ")} </span>);
      if (glue !== undefined) {
        const ill = illustrations[(next as { illustration: keyof typeof illustrations }).illustration];
        nodes.push(
          <span key={`g${i}`} style={{ whiteSpace: "nowrap" }}>
            {glue}{" "}
            <Image
              src={ill.src} width={ill.width} height={ill.height} alt="" priority={priority} sizes="(max-width: 767px) 120px, 220px"
              style={{ display: "inline-block", height: imgHeight, width: "auto", verticalAlign: "-0.2em" }}
            />
          </span>,
        );
        // salto de línea tras cada ilustración (salvo al final), para que el titular se lea en bloques
        if (i + 2 < parts.length) nodes.push(<br key={`b${i}`} />);
      }
    } else if ("br" in p) {
      nodes.push(<br key={`br${i}`} />);
    } else if (typeof parts[i - 1] !== "string") {
      // ilustración sin palabra delante (caso raro): se pinta suelta
      const ill = illustrations[p.illustration];
      nodes.push(<Image key={`i${i}`} src={ill.src} width={ill.width} height={ill.height} alt="" style={{ display: "inline-block", height: imgHeight, width: "auto", verticalAlign: "-0.2em" }} />);
    }
  });
  return <Tag className={className}>{nodes}</Tag>;
}
