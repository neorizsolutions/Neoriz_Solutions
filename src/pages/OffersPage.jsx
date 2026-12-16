import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import MobileMenu from "../components/MobileMenu";
import Footer from "../sections/Footer";
import YearEndOffer from "../sections/YearEndOffer";
import useSEO from "../hooks/useSEO";

export default function OffersPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  useSEO({ title: "Website Offers | Neoriz Solutions", description: "Explore Neoriz Solutions website development packages, pricing, and offer details.", url: "https://neorizsolutions.com/offers" });
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <>
      <Navbar onToggleMenu={() => setIsMenuOpen(!isMenuOpen)} isMenuOpen={isMenuOpen} />
      <MobileMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
      <main style={{ paddingTop: "100px" }}><YearEndOffer /></main>
      <Footer />
    </>
  );
}
