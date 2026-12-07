import Hero from "@/components/sections/Hero";
import Marquee from "@/components/ui/Marquee";
import Expertise from "@/components/sections/Expertise";
import Experience from "@/components/sections/Experience";
import About from "@/components/sections/About";
import Projects from "@/components/sections/Projects";
import Clients from "@/components/sections/Clients";
import Process from "@/components/sections/Process";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/layout/Footer";

// Complete landing page.
export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <Marquee />
        <About />
        <Expertise />
        <Experience />
        <Projects />
        <Clients />
        <Process />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
