import type { BadgeTone } from "@/content/empresas";

const TONES: Record<BadgeTone, string> = {
  ok: "bg-ok-soft text-ok",
  warn: "bg-warn-soft text-warn",
  neutral: "bg-paper-deep text-ink-soft",
};

/** Insignia de estado del Figma («Insignia de estado»): siempre con palabra; los tonos usan los tokens ok / warn / neutro. */
export function StatusBadge({ tone, children, className = "" }: { tone: BadgeTone; children: React.ReactNode; className?: string }) {
  return <span className={`inline-flex shrink-0 rounded-full px-2 py-1 text-[12px] leading-4 font-medium whitespace-nowrap ${TONES[tone]} ${className}`}>{children}</span>;
}
