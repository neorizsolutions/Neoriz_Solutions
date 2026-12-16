import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import MobileMenu from "../components/MobileMenu";
import CustomCursor from "../components/CustomCursor";
import Footer from "../sections/Footer";
import MagneticButton from "../components/MagneticButton";
import useSEO from "../hooks/useSEO";

export default function CareersPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useSEO({
    title: "Careers at Neoriz Solutions | Software Engineering & Product Roles",
    description: "Help us build websites, applications, and automation tools that solve practical business problems. Connect with the engineering team at Neoriz Solutions.",
    url: "https://neorizsolutions.com/careers"
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <CustomCursor />
      <Navbar onToggleMenu={() => setIsMenuOpen(!isMenuOpen)} isMenuOpen={isMenuOpen} />
      <MobileMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />

      <main style={{ paddingTop: "100px", background: "var(--nr-white)", minHeight: "100vh" }}>
        
        {/* 1. Careers Hero Header */}
        <section className="bg-grid-pattern bg-radial-gradient" style={{ padding: "48px 0 64px 0", borderBottom: "1px solid var(--nr-light-gray)" }}>
          <div className="container">
            <motion.div 
              initial={{ opacity: 0, y: 30 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ duration: 0.8 }} 
              style={{ maxWidth: "880px" }}
            >
              <div style={{ color: "var(--nr-blue)", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "20px", fontSize: "0.8125rem" }}>
                Join Neoriz Solutions
              </div>
              
              <h1 style={{ fontFamily: "var(--nr-font-display)", fontSize: "clamp(2.75rem, 5.5vw, 4.5rem)", fontWeight: 800, color: "var(--nr-deep-navy)", lineHeight: 1.08, letterSpacing: "-0.035em", marginBottom: "28px" }}>
                Careers at Neoriz Solutions
              </h1>
              
              <p style={{ fontSize: "clamp(1.1rem, 1.5vw, 1.25rem)", color: "var(--nr-medium-gray)", lineHeight: 1.65, maxWidth: "720px", margin: 0 }}>
                Help us build websites, applications, and automation tools that solve practical business problems. We welcome curious people who want to build with us.
              </p>
            </motion.div>
          </div>
        </section>

        {/* 2. Connect with our team */}
        <section style={{ padding: "72px 0 96px 0", background: "var(--nr-soft-white)" }}>
          <div className="container" style={{ maxWidth: "1000px" }}>
            
            {/* Speculative Application Callout */}
            <div style={{ 
              marginTop: "0",
              padding: "36px", 
              background: "var(--nr-white)", 
              borderRadius: "20px", 
              border: "1px solid var(--nr-light-gray)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "24px"
            }}>
              <div style={{ maxWidth: "600px" }}>
                <h4 style={{ fontFamily: "var(--nr-font-display)", fontSize: "1.25rem", fontWeight: 700, color: "var(--nr-deep-navy)", margin: "0 0 8px 0" }}>
                  Don’t see your exact role?
                </h4>
                <p style={{ color: "var(--nr-medium-gray)", fontSize: "0.95rem", lineHeight: 1.6, margin: 0 }}>
                  We are always eager to connect with curious developers, designers, and automation thinkers. Send your CV and portfolio to our engineering team.
                </p>
              </div>

              <div>
                <MagneticButton>
                  <a 
                    href="mailto:hradmin@neorizsolutions.com?subject=Speculative%20Application%20-%20Neoriz%20Solutions" 
                    className="btn-secondary"
                  >
                    Email hradmin@neorizsolutions.com
                  </a>
                </MagneticButton>
              </div>
            </div>

          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}
