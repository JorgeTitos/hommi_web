import { CtaFinal } from "@/components/CtaFinal";
import { Dentro } from "@/components/Dentro";
import { DiaADia } from "@/components/DiaADia";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Preguntas } from "@/components/Preguntas";
import { QueEs } from "@/components/QueEs";
import { TodoEnUnSitio } from "@/components/TodoEnUnSitio";

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <QueEs />
        <DiaADia />
        <Dentro />
        <TodoEnUnSitio />
        <Preguntas />
        <CtaFinal />
      </main>
      <Footer />
    </>
  );
}
