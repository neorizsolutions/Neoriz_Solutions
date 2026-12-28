import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import Navbar from "../components/Navbar";
import MobileMenu from "../components/MobileMenu";
import CustomCursor from "../components/CustomCursor";
import Footer from "../sections/Footer";
import { careersData } from "../data/careersData";
import useSEO from "../hooks/useSEO";
import "../components/Careers.css";

export default function CareersPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedDept, setSelectedDept] = useState("All");
  const shouldReduceMotion = useReducedMotion();

  const activeJobs = careersData.filter((job) => job.status !== "closed");
  const departments = ["All", ...Array.from(new Set(activeJobs.map((j) => j.department)))];
  const filteredJobs =
    selectedDept === "All"
      ? activeJobs
      : activeJobs.filter((j) => j.department === selectedDept);

  useSEO({
    title: "Careers at Neoriz Solutions | Build Your Career With Us",
    description:
      "Join a team of creative thinkers, developers and problem-solvers building technology that helps businesses grow. Explore open positions at Neoriz Solutions.",
    url: "https://neorizsolutions.com/careers"
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const scrollToOpenings = () => {
    const el = document.getElementById("open-positions");
    if (el) {
      el.scrollIntoView({ behavior: shouldReduceMotion ? "auto" : "smooth" });
    }
  };

  return (
    <>
      <CustomCursor />
      <Navbar onToggleMenu={() => setIsMenuOpen(!isMenuOpen)} isMenuOpen={isMenuOpen} />
      <MobileMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />

      <main className="nr-careers-main">
        {/* 1. Careers Hero Section + Team Collaboration Imagery */}
        <section className="nr-careers-hero bg-grid-pattern bg-radial-gradient">
          <div className="container">
            <div className="nr-careers-hero-grid">
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
              >
                <h1 className="nr-careers-h1">
                  Build your career with Neoriz Solutions
                </h1>
                <p className="nr-careers-lead">
                  Join a team of creative thinkers, developers and problem-solvers building technology that helps businesses grow.
                </p>
                <div className="nr-careers-hero-actions">
                  <button type="button" className="nr-btn-primary" onClick={scrollToOpenings}>
                    View Open Positions &darr;
                  </button>
                  <a href="#general-application" className="nr-btn-secondary">
                    General Application
                  </a>
                </div>
              </motion.div>

              <motion.div
                className="nr-careers-hero-media"
                initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.1 }}
              >
                <picture>
                  <source srcSet="/images/careers/team-collaboration.webp" type="image/webp" />
                  <img
                    src="/images/careers/team-collaboration.jpg"
                    alt="Neoriz Solutions team members collaborating around laptops in a modern workspace"
                    width="1280"
                    height="720"
                    loading="eager"
                  />
                </picture>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 2. Why Work With Us */}
        <section className="nr-why-section">
          <div className="container">
            <div className="nr-why-card">
              <span className="nr-job-dept">Why Work With Us</span>
              <h2
                style={{
                  fontFamily: "var(--nr-font-display)",
                  fontSize: "clamp(1.75rem, 3vw, 2.35rem)",
                  fontWeight: 700,
                  margin: "0 0 8px"
                }}
              >
                What working with Neoriz looks like
              </h2>
              <p style={{ color: "var(--nr-text-muted)", margin: 0, maxWidth: "65ch" }}>
                We focus on practical engineering, clear communication, and flexible remote collaboration.
              </p>

              <div className="nr-why-grid">
                <div className="nr-why-pillar">
                  <h3>Practical Ownership</h3>
                  <p>
                    Work directly on real client platforms, business automation tools, and in-house digital products where your contributions matter.
                  </p>
                </div>
                <div className="nr-why-pillar teal">
                  <h3>Remote &amp; Flexible</h3>
                  <p>
                    Collaborate from anywhere in India with structured async updates, clear expectations, and flexible working arrangements.
                  </p>
                </div>
                <div className="nr-why-pillar indigo">
                  <h3>Craft &amp; Growth</h3>
                  <p>
                    Learn modern web, software, UI/UX, and IT consulting workflows alongside experienced builders who value clean execution.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Current Openings */}
        <section className="nr-openings-section" id="open-positions">
          <div className="container" style={{ maxWidth: "1040px" }}>
            <div className="nr-openings-header">
              <div>
                <span className="nr-job-dept">Current Openings</span>
                <h2
                  style={{
                    fontFamily: "var(--nr-font-display)",
                    fontSize: "clamp(1.9rem, 3.4vw, 2.6rem)",
                    fontWeight: 700,
                    margin: 0
                  }}
                >
                  Open Positions ({filteredJobs.length})
                </h2>
              </div>

              {departments.length > 1 && (
                <div className="nr-faq-tabs" role="tablist" aria-label="Filter openings by department">
                  {departments.map((dept) => (
                    <button
                      key={dept}
                      type="button"
                      role="tab"
                      aria-selected={selectedDept === dept}
                      className={`nr-faq-tab ${selectedDept === dept ? "active" : ""}`}
                      onClick={() => setSelectedDept(dept)}
                    >
                      {dept}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="nr-openings-list">
              {filteredJobs.map((job) => (
                <article key={job.id} className="nr-job-card">
                  <div className="nr-job-card-top">
                    <div>
                      <span className="nr-job-dept">{job.department}</span>
                      <h3 className="nr-job-title">
                        <Link to={`/careers/${job.slug}`}>{job.title}</Link>
                      </h3>
                    </div>
                  </div>

                  {/* Prominent Badges */}
                  <div className="nr-job-badges" aria-label="Role highlights">
                    {(job.badges || []).map((badge) => {
                      const lower = badge.toLowerCase();
                      const variant = lower.includes("hiring")
                        ? "hiring"
                        : lower.includes("commission")
                          ? "commission"
                          : "";
                      return (
                        <span key={badge} className={`nr-badge ${variant}`}>
                          {badge}
                        </span>
                      );
                    })}
                  </div>

                  {job.isCommissionOnly && (
                    <div className="nr-commission-callout" role="note">
                      <strong>100% Commission-based – No fixed salary:</strong> Commission is earned on successfully converted projects. Terms are shared in writing prior to engagement.
                    </div>
                  )}

                  <p className="nr-job-summary">{job.roleDescription}</p>

                  <div className="nr-job-actions">
                    <Link to={`/careers/${job.slug}`} className="nr-btn-secondary">
                      View Details
                    </Link>
                    <Link to={`/careers/${job.slug}#apply`} className="nr-btn-primary">
                      Apply Now &rarr;
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. General Application Section */}
        <section className="nr-general-app-section" id="general-application">
          <div className="container" style={{ maxWidth: "1000px" }}>
            <div className="nr-general-app-card">
              <div style={{ maxWidth: "600px" }}>
                <span className="nr-job-dept">General Application</span>
                <h2
                  style={{
                    fontFamily: "var(--nr-font-display)",
                    fontSize: "clamp(1.45rem, 2.4vw, 1.9rem)",
                    fontWeight: 700,
                    margin: "0 0 10px"
                  }}
                >
                  Don’t see your exact role?
                </h2>
                <p style={{ color: "var(--nr-text-muted)", fontSize: "0.97rem", lineHeight: 1.65, margin: 0 }}>
                  We are always eager to connect with curious developers, UI/UX designers, digital marketers, and business development professionals. Send your résumé and portfolio to our recruitment team.
                </p>
              </div>

              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                <a
                  href="mailto:hradmin@neorizsolutions.com?subject=General%20Application%20-%20Neoriz%20Solutions"
                  className="nr-btn-primary"
                >
                  Email hradmin@neorizsolutions.com
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
