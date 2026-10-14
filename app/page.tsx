import { Extras } from "@/components/Extras";
import { Faq } from "@/components/Faq";
import { Features } from "@/components/Features";
import { FinalCta } from "@/components/FinalCta";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { Moments } from "@/components/Moments";
import { Nav } from "@/components/Nav";
import { Privacy } from "@/components/Privacy";
import { Survey } from "@/components/Survey";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Moments />
        <HowItWorks />
        <Features />
        <Extras />
        <Privacy />
        <Survey />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
