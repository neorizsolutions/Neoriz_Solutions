import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import MobileMenu from "../components/MobileMenu";
import CustomCursor from "../components/CustomCursor";
import Hero from "../sections/Hero";
import Services from "../sections/Services";
import VisionMission from "../sections/VisionMission";
import FeaturedWork from "../sections/FeaturedWork";
import ScrollingMarquee from "../components/ScrollingMarquee";
import Process from "../sections/Process";
import WhyChooseUs from "../sections/WhyChooseUs";
import FAQSection from "../components/FAQSection";
import Contact from "../sections/Contact";
import Footer from "../sections/Footer";
import useSEO from "../hooks/useSEO";

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  useSEO({
    title: "Neoriz Solutions | Digital Products, Websites & Platforms",
    description:
      "Neoriz Solutions builds premium custom web applications, mobile apps, digital platforms, UI/UX design, digital marketing, and business automation systems.",
    url: "https://neorizsolutions.com"
  });

  useEffect(() => {
    if (window.location.hash) {
      const id = window.location.hash.substring(1);
      const element = document.getElementById(id);
      if (element) {
        const timer = setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth" });
        }, 100);
        return () => clearTimeout(timer);
      }
    }
  }, []);

  return (
    <>
      <CustomCursor />
      <Navbar onToggleMenu={toggleMenu} isMenuOpen={isMenuOpen} />
      <MobileMenu isOpen={isMenuOpen} onClose={closeMenu} />

      <main style={{ position: "relative" }}>
        <Hero />
        <Services />
        <VisionMission />
        <FeaturedWork />

        <section className="marquee-section" style={{ background: "var(--nr-soft-white)" }}>
          <ScrollingMarquee />
        </section>

        <Process />
        <WhyChooseUs />
        <FAQSection />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
