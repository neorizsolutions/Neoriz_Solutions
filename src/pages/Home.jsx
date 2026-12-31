import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import MobileMenu from "../components/MobileMenu";
import Hero from "../sections/Hero";
import ClientLogoMarquee from "../components/ClientLogoMarquee";
import EnterpriseTrust from "../sections/EnterpriseTrust";
import Services from "../sections/Services";
import Industries from "../sections/Industries";
import VisionMission from "../sections/VisionMission";
import FeaturedWork from "../sections/FeaturedWork";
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

  const location = useLocation();
  useEffect(() => {
    if (!location.hash) return;
    const target = document.getElementById(location.hash.slice(1));
    if (!target) return;
    target.focus({ preventScroll: true });
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: still ? "instant" : "smooth" });
  }, [location]);

  return (
    <>
      <Navbar onToggleMenu={toggleMenu} isMenuOpen={isMenuOpen} />
      <MobileMenu isOpen={isMenuOpen} onClose={closeMenu} />

      <main style={{ position: "relative" }}>
        <Hero />
        <ClientLogoMarquee />
        <EnterpriseTrust />
        <Services />
        <Industries />
        <VisionMission />
        <FeaturedWork />

        <Process />
        <WhyChooseUs />
        <FAQSection />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
