import { Extras } from "@/components/Extras";
import { Faq } from "@/components/Faq";
import { FinalCta } from "@/components/FinalCta";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { Moments } from "@/components/Moments";
import { Nav } from "@/components/Nav";
import { Privacy } from "@/components/Privacy";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Moments />
        <HowItWorks />
        <Extras />
        <Privacy />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
