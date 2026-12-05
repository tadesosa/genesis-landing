import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { About } from "@/components/sections/About";
import { Closing } from "@/components/sections/Closing";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { Laboratory } from "@/components/sections/Laboratory";
import { Library } from "@/components/sections/Library";
import { Method } from "@/components/sections/Method";
import { Paths } from "@/components/sections/Paths";
import { PersonalMap } from "@/components/sections/PersonalMap";
import { Podcast } from "@/components/sections/Podcast";
import { StartingPoint } from "@/components/sections/StartingPoint";
import { Testimonials } from "@/components/sections/Testimonials";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <StartingPoint />
        <Laboratory />
        <PersonalMap />
        <Paths />
        <Method />
        <Library />
        <About />
        <Testimonials />
        <Podcast />
        <Contact />
        <Closing />
      </main>
      <Footer />
      <RevealOnScroll />
    </>
  );
}
