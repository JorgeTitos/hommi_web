"use client";
import { useEffect, useRef, useState } from "react";

/**
 * Aparición al hacer scroll (Figma · Aparición): se dispara cuando el 15 % del bloque entra en pantalla
 * y solo una vez. `delay` (ms) escalona los bloques de un mismo módulo. Sin JS o con movimiento reducido
 * el contenido se ve directamente (ver globals.css).
 */
export function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") { el.dataset.visible = "true"; return; }
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); io.disconnect(); } },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${className}`} data-visible={visible} style={delay ? { transitionDelay: `${delay}ms` } : undefined}>
      {children}
    </div>
  );
}
