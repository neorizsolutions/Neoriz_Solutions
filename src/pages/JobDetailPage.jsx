import { useState, useEffect, useMemo } from "react";
import { useParams, Link, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import MobileMenu from "../components/MobileMenu";
import CustomCursor from "../components/CustomCursor";
import Footer from "../sections/Footer";
import NotFound from "./NotFound";
import JobApplicationForm from "../components/JobApplicationForm";
import { getJobBySlug } from "../data/careersData";
import useSEO from "../hooks/useSEO";
import "../components/Careers.css";

export default function JobDetailPage() {
  const { slug } = useParams();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const job = getJobBySlug(slug);
  const canonicalUrl = job ? `https://neorizsolutions.com/careers/${job.slug}` : "";

  // JobPosting structured data ONLY when status is "open"
  const jobJsonLd = useMemo(() => {
    if (!job || job.status !== "open") return null;

    const employmentType = job.type?.toLowerCase().includes("part-time")
      ? "PART_TIME"
      : job.type?.toLowerCase().includes("intern")
        ? "INTERN"
        : "CONTRACTOR";

    return {
      "@context": "https://schema.org",
      "@type": "JobPosting",
      title: job.title,
      description: `${job.companyDescription} ${job.roleDescription}`,
      datePosted: job.postedDate || "2026-10-16",
      ...(job.closingDate ? { validThrough: job.closingDate } : {}),
      employmentType,
      hiringOrganization: {
        "@type": "Organization",
        name: "Neoriz Solutions",
        sameAs: "https://neorizsolutions.com",
        logo: "https://neorizsolutions.com/favicon.svg"
      },
      jobLocationType: "TELECOMMUTE",
      applicantLocationRequirements: {
        "@type": "Country",
        name: "India"
      }
    };
  }, [job]);

  useSEO({
    title: job
      ? `${job.title} (${job.arrangement}) | Careers — Neoriz Solutions`
      : "Job Opening Not Found — Neoriz Solutions",
    description: job
      ? `${job.title} at Neoriz Solutions. ${job.type}, ${job.arrangement}. ${job.compensation}.`
      : "Careers opening details for Neoriz Solutions.",
    url: canonicalUrl,
    jsonLd: jobJsonLd
  });

  useEffect(() => {
    if (location.hash === "#apply") {
      const timer = setTimeout(() => {
        const el = document.getElementById("apply");
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 120);
      return () => clearTimeout(timer);
    }
    window.scrollTo(0, 0);
  }, [slug, location.hash]);

  if (!job) return <NotFound />;

  const shareUrl =
    typeof window !== "undefined" ? `${window.location.origin}/careers/${job.slug}` : canonicalUrl;
  const shareText = encodeURIComponent(`${job.title} at Neoriz Solutions (${job.arrangement})`);
  const encodedShareUrl = encodeURIComponent(shareUrl);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback
    }
  };

  const scrollToApply = () => {
    const el = document.getElementById("apply");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <CustomCursor />
      <Navbar onToggleMenu={() => setIsMenuOpen(!isMenuOpen)} isMenuOpen={isMenuOpen} />
      <MobileMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />

      <main className="nr-careers-main">
        {/* Header / Breadcrumb & Meta */}
        <section className="nr-careers-hero bg-grid-pattern bg-radial-gradient" style={{ padding: "48px 0 44px" }}>
          <div className="container" style={{ maxWidth: "940px" }}>
            <nav aria-label="Breadcrumb" style={{ marginBottom: "18px" }}>
              <ol
                style={{
                  listStyle: "none",
                  padding: 0,
                  margin: 0,
                  display: "flex",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: "8px",
                  fontSize: "0.875rem"
                }}
              >
                <li>
                  <Link to="/" style={{ color: "var(--nr-text-muted)" }}>
                    Home
                  </Link>
                </li>
                <li style={{ color: "var(--nr-text-muted)" }}>/</li>
                <li>
                  <Link to="/careers" style={{ color: "var(--nr-text-muted)" }}>
                    Careers
                  </Link>
                </li>
                <li style={{ color: "var(--nr-text-muted)" }}>/</li>
                <li aria-current="page" style={{ fontWeight: 600 }}>
                  {job.title}
                </li>
              </ol>
            </nav>

            <span className="nr-job-dept">{job.department}</span>
            <h1 className="nr-careers-h1" style={{ fontSize: "clamp(2rem, 4.2vw, 3.25rem)", marginBottom: "18px" }}>
              {job.title}
            </h1>

            {/* Badges */}
            <div className="nr-job-badges" style={{ marginBottom: "22px" }}>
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

            {/* Commission-only condition clearly displayed at beginning of vacancy */}
            {job.isCommissionOnly && (
              <div className="nr-commission-callout" role="note" style={{ marginBottom: "22px" }}>
                {job.compensationNotice}
              </div>
            )}

            {/* Quick Apply & Share Actions */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px" }}>
              <div className="nr-job-actions">
                {job.status === "open" ? (
                  <>
                    <button type="button" className="nr-btn-primary" onClick={scrollToApply}>
                      Apply on Website
                    </button>
                    {job.linkedInUrl && (
                      <a
                        href={job.linkedInUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="nr-btn-secondary"
                      >
                        Apply via LinkedIn &rarr;
                      </a>
                    )}
                  </>
                ) : (
                  <span className="nr-badge">Applications Closed</span>
                )}
              </div>

              <div className="nr-share-row" aria-label="Share this job">
                <button type="button" className="nr-share-btn" onClick={handleCopyLink}>
                  {copied ? "✓ Link Copied" : "Copy Job Link"}
                </button>
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedShareUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nr-share-btn"
                  aria-label="Share on LinkedIn"
                >
                  LinkedIn
                </a>
                <a
                  href={`https://twitter.com/intent/tweet?text=${shareText}&url=${encodedShareUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nr-share-btn"
                  aria-label="Share on X"
                >
                  X
                </a>
                <a
                  href={`https://wa.me/?text=${shareText}%20${encodedShareUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nr-share-btn"
                  aria-label="Share on WhatsApp"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Job Details Body + Application Form */}
        <section style={{ padding: "56px 0 96px" }}>
          <div className="container" style={{ maxWidth: "940px", display: "flex", flexDirection: "column", gap: "44px" }}>
            {/* Role Overview Metadata */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                gap: "16px",
                padding: "24px",
                borderRadius: "18px",
                background: "var(--nr-surface-alt, #F8FAFC)",
                border: "1px solid var(--nr-border-color, #E2E8F0)"
              }}
            >
              <div>
                <div className="nr-field-label">Company</div>
                <div style={{ fontWeight: 600, marginTop: "4px" }}>{job.company || "Neoriz Solutions"}</div>
              </div>
              <div>
                <div className="nr-field-label">Location</div>
                <div style={{ fontWeight: 600, marginTop: "4px" }}>{job.location}</div>
              </div>
              <div>
                <div className="nr-field-label">Work Schedule</div>
                <div style={{ fontWeight: 600, marginTop: "4px" }}>{job.type}</div>
              </div>
              <div>
                <div className="nr-field-label">Compensation</div>
                <div style={{ fontWeight: 600, marginTop: "4px" }}>{job.compensation}</div>
              </div>
              {job.experience && (
                <div>
                  <div className="nr-field-label">Experience</div>
                  <div style={{ fontWeight: 600, marginTop: "4px" }}>{job.experience}</div>
                </div>
              )}
              {job.engagement && (
                <div>
                  <div className="nr-field-label">Engagement</div>
                  <div style={{ fontWeight: 600, marginTop: "4px" }}>{job.engagement}</div>
                </div>
              )}
            </div>

            {/* About Neoriz Solutions */}
            <div style={{ borderBottom: "1px solid var(--nr-border-color, #E2E8F0)", paddingBottom: "36px" }}>
              <span className="nr-job-dept">About Neoriz Solutions</span>
              <h2 style={{ fontFamily: "var(--nr-font-display)", fontSize: "1.65rem", fontWeight: 700, margin: "0 0 12px" }}>
                Who We Are
              </h2>
              <p style={{ color: "var(--nr-text-muted)", fontSize: "1.02rem", lineHeight: 1.75, margin: 0 }}>
                {job.companyDescription}
              </p>
            </div>

            {/* About the Opportunity */}
            <div style={{ borderBottom: "1px solid var(--nr-border-color, #E2E8F0)", paddingBottom: "36px" }}>
              <span className="nr-job-dept">About the Opportunity</span>
              <h2 style={{ fontFamily: "var(--nr-font-display)", fontSize: "1.65rem", fontWeight: 700, margin: "0 0 12px" }}>
                Key Responsibilities
              </h2>
              <p style={{ color: "var(--nr-text-muted)", fontSize: "1.02rem", lineHeight: 1.75, margin: "0 0 20px" }}>
                {job.roleDescription}
              </p>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "12px" }}>
                {job.responsibilities.map((item, idx) => (
                  <li key={idx} style={{ display: "flex", gap: "12px", alignItems: "flex-start", lineHeight: 1.65 }}>
                    <span style={{ color: "var(--nr-blue)", fontWeight: 700 }}>&bull;</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Qualifications */}
            <div style={{ borderBottom: "1px solid var(--nr-border-color, #E2E8F0)", paddingBottom: "36px" }}>
              <span className="nr-job-dept">Requirements</span>
              <h2 style={{ fontFamily: "var(--nr-font-display)", fontSize: "1.65rem", fontWeight: 700, margin: "0 0 16px" }}>
                Qualifications
              </h2>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "12px" }}>
                {job.qualifications.map((item, idx) => (
                  <li key={idx} style={{ display: "flex", gap: "12px", alignItems: "flex-start", lineHeight: 1.65 }}>
                    <span style={{ color: "var(--nr-teal)", fontWeight: 700 }}>✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Compensation & Work Arrangement */}
            {job.compensationAndArrangement && (
              <div style={{ borderBottom: "1px solid var(--nr-border-color, #E2E8F0)", paddingBottom: "36px" }}>
                <span className="nr-job-dept">Terms &amp; Structure</span>
                <h2 style={{ fontFamily: "var(--nr-font-display)", fontSize: "1.65rem", fontWeight: 700, margin: "0 0 16px" }}>
                  Compensation and Work Arrangement
                </h2>
                <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "10px" }}>
                  {job.compensationAndArrangement.map((item, idx) => (
                    <li key={idx} style={{ display: "flex", gap: "12px", alignItems: "flex-start", lineHeight: 1.65 }}>
                      <span style={{ color: "var(--nr-blue)", fontWeight: 700 }}>&bull;</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Application Form */}
            {job.status === "open" && <JobApplicationForm job={job} />}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
