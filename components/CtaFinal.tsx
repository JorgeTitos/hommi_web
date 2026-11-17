"use client";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { finalCta } from "@/content/landing";
import { Phone } from "./Phone";
import { Reveal } from "./Reveal";
import { WaitlistForm } from "./WaitlistForm";

/**
 * CTA final: tarjeta blanca con el formulario y, abajo, el mockup recortado por el borde. El mockup sube
 * hasta 40 px mientras la sección entra en pantalla (parallax suave ligado al scroll).
 */
export function CtaFinal() {
  const card = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: card, offset: ["start end", "end end"] });
  const y = useTransform(scrollYProgress, [0, 1], [40, 0]);
  return (
    <section className="p-3 lg:p-6">
      <div ref={card} className="flex flex-col items-center gap-16 overflow-hidden rounded-[24px] bg-white px-5 pt-20 lg:px-[124px] lg:pt-[124px]">
        <div className="flex w-full max-w-[520px] flex-col items-center justify-center gap-6 text-center lg:min-h-[267px]">
          <div className="flex flex-col items-center gap-3">
            <Reveal><h2 className="text-[36px] leading-[42px] tracking-[-0.02em] lg:text-[50px] lg:leading-[60px]">{finalCta.title}</h2></Reveal>
            <Reveal delay={80}><p className="text-[16px] leading-6 text-ink lg:text-[19px] lg:leading-[30px]">{finalCta.text}</p></Reveal>
          </div>
          <Reveal delay={160} className="w-full max-w-[395px] text-left">
            <WaitlistForm source="final_cta" variant="cta" />
          </Reveal>
        </div>
        {/* Contenedor de 330 px de alto que recorta el móvil; el iPhone (296 de ancho con marco) sube con el scroll */}
        <div className="flex h-[330px] w-full justify-center overflow-hidden pt-[6px]">
          <motion.div className="cta-phone" style={{ y }}>
            <Phone screens={["valor"]} width={296} alt="Pantalla de Hommi con lo que ya es tuyo" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
