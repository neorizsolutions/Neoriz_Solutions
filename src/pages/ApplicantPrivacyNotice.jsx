import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import MobileMenu from "../components/MobileMenu";
import CustomCursor from "../components/CustomCursor";
import Footer from "../sections/Footer";
import useSEO from "../hooks/useSEO";

export default function ApplicantPrivacyNotice() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useSEO({
    title: "Applicant Privacy Notice | Neoriz Solutions",
    description:
      "Learn how Neoriz Solutions collects, processes, stores, and protects candidate application data and résumés submitted through our Careers portal.",
    url: "https://neorizsolutions.com/applicant-privacy-notice"
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <CustomCursor />
      <Navbar onToggleMenu={() => setIsMenuOpen(!isMenuOpen)} isMenuOpen={isMenuOpen} />
      <MobileMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />

      <main style={{ paddingTop: "100px", background: "var(--nr-surface, var(--nr-white))", minHeight: "100vh" }}>
        <section
          className="bg-grid-pattern bg-radial-gradient"
          style={{ padding: "40px 0", borderBottom: "1px solid var(--nr-border-color, var(--nr-light-gray))" }}
        >
          <div className="container" style={{ maxWidth: "860px" }}>
            <div style={{ color: "var(--nr-blue)", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "16px", fontSize: "0.8125rem" }}>
              Recruitment &amp; Privacy
            </div>
            <h1 style={{ fontFamily: "var(--nr-font-display)", fontSize: "clamp(2.2rem, 4.6vw, 3.4rem)", fontWeight: 700, lineHeight: 1.1, letterSpacing: "-0.03em", marginBottom: "16px" }}>
              Applicant Privacy Notice
            </h1>
            <p style={{ color: "var(--nr-text-muted, var(--nr-medium-gray))", fontSize: "1rem", margin: 0 }}>
              Last Updated: December 25, 2026 &bull; Applies to all applications submitted to Neoriz Solutions
            </p>
          </div>
        </section>

        <section style={{ padding: "56px 0 96px" }}>
          <div className="container" style={{ maxWidth: "860px" }}>
            <div className="legal-article" style={{ fontSize: "1.03rem", lineHeight: 1.8 }}>
              <div style={{ background: "var(--nr-surface-alt, #F8FAFC)", border: "1px solid var(--nr-border-color, #E2E8F0)", borderRadius: "16px", padding: "24px 28px", marginBottom: "40px" }}>
                <p style={{ margin: 0, color: "var(--nr-text-muted, var(--nr-medium-gray))" }}>
                  <strong>Summary:</strong> This notice explains how Neoriz Solutions handles personal information, résumés, and screening responses submitted when you apply for a role, internship, or independent contractor opportunity with us.
                </p>
              </div>

              <section style={{ marginBottom: "40px" }}>
                <h2 style={{ fontFamily: "var(--nr-font-display)", fontSize: "1.55rem", fontWeight: 700, marginBottom: "12px" }}>
                  1. Information We Collect from Applicants
                </h2>
                <ul style={{ listStyle: "disc", paddingLeft: "24px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <li><strong>Identity &amp; Contact Details:</strong> Full name, email address, phone number, and current city and state.</li>
                  <li><strong>Professional &amp; Application Materials:</strong> Résumé/CV (PDF or DOCX), relevant experience summary, short introduction, and optional LinkedIn, portfolio, GitHub, or prior sales experience details.</li>
                  <li><strong>Screening Responses:</strong> Answers to role-specific eligibility and work-arrangement questions, plus acknowledgements of compensation terms where applicable.</li>
                  <li><strong>Technical Submission Metadata:</strong> Submission timestamp, application source, and anti-spam/rate-limiting request checks.</li>
                </ul>
              </section>

              <section style={{ marginBottom: "40px" }}>
                <h2 style={{ fontFamily: "var(--nr-font-display)", fontSize: "1.55rem", fontWeight: 700, marginBottom: "12px" }}>
                  2. How We Use Recruitment Information
                </h2>
                <p style={{ marginBottom: "12px" }}>
                  Your application data is used solely to:
                </p>
                <ul style={{ listStyle: "disc", paddingLeft: "24px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <li>Evaluate your qualifications and suitability for the role you applied for.</li>
                  <li>Communicate with you regarding application confirmation, interviews, and hiring decisions.</li>
                  <li>Verify role-specific requirements (such as remote availability or commission-only acknowledgement).</li>
                  <li>Prevent duplicate, automated, or fraudulent submissions.</li>
                </ul>
              </section>

              <section style={{ marginBottom: "40px" }}>
                <h2 style={{ fontFamily: "var(--nr-font-display)", fontSize: "1.55rem", fontWeight: 700, marginBottom: "12px" }}>
                  3. Résumé Handling, Access Control &amp; Third-Party Processors
                </h2>
                <p style={{ marginBottom: "12px" }}>
                  Applications and attached résumés submitted through our website are validated server-side (PDF/DOCX only, maximum 5 MB) and transmitted securely over HTTPS to our recruitment team inbox (<code>hradmin@neorizsolutions.com</code>) via our transactional email provider (Resend) and cloud hosting infrastructure (Vercel).
                </p>
                <p style={{ margin: 0 }}>
                  Access to applicant records is restricted to authorized personnel involved in recruitment and onboarding. We do not sell, rent, or publish applicant data, and we never expose private applicant details through public analytics.
                </p>
              </section>

              <section style={{ marginBottom: "40px" }}>
                <h2 style={{ fontFamily: "var(--nr-font-display)", fontSize: "1.55rem", fontWeight: 700, marginBottom: "12px" }}>
                  4. Data Retention &amp; Your Rights
                </h2>
                <p style={{ marginBottom: "12px" }}>
                  We retain recruitment records only for as long as reasonably necessary to complete the hiring evaluation or for future consideration if you request us to keep your profile on file.
                </p>
                <p style={{ margin: 0 }}>
                  You may request access to, correction of, or deletion of your application data at any time by emailing{" "}
                  <a href="mailto:hradmin@neorizsolutions.com" style={{ color: "var(--nr-blue)", textDecoration: "underline" }}>
                    hradmin@neorizsolutions.com
                  </a>
                  . For general privacy practices, please also review our{" "}
                  <Link to="/privacy-policy" style={{ color: "var(--nr-blue)", textDecoration: "underline" }}>
                    Privacy Policy
                  </Link>
                  .
                </p>
              </section>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
