"use client";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

/**
 * Parallax ligado al scroll: el contenido sube como máximo `distance` px mientras el bloque cruza la pantalla.
 * `from="top"` (hero): empieza en 0 al cargar y sube al bajar. Con movimiento reducido no se mueve.
 */
export function Parallax({ children, distance, className = "", from = "bottom" }: {
  children: React.ReactNode; distance: number; className?: string; from?: "top" | "bottom";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: from === "top" ? ["start start", "end start"] : ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, -distance]);
  return <motion.div ref={ref} style={reduce ? undefined : { y }} className={className}>{children}</motion.div>;
}
