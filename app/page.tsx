import { Contacts } from "@/components/Contacts";
import { ContactForm } from "@/components/ContactForm";
import { FAQ } from "@/components/FAQ";
import { FloatingCallButton } from "@/components/FloatingCallButton";
import { Footer } from "@/components/Footer";
import { GsapAnimations } from "@/components/GsapAnimations";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { PainPoints } from "@/components/PainPoints";
import { Process } from "@/components/Process";
import { Reviews } from "@/components/Reviews";
import { SeoJsonLd } from "@/components/SeoJsonLd";
import { Services } from "@/components/Services";
import { Trust } from "@/components/Trust";

export default function Home() {
  return (
    <>
      <SeoJsonLd />
      <GsapAnimations />
      <Header />
      <main>
        <Hero />
        <PainPoints />
        <Services />
        <Process />
        <Trust />
        <Reviews />
        <ContactForm />
        <FAQ />
        <Contacts />
      </main>
      <Footer />
      <FloatingCallButton />
    </>
  );
}
