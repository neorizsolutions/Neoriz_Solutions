import { Link } from "react-router-dom";
import { servicesData } from "../data/portfolioData";
import { createSmoothSpotlight } from "../hooks/useSmoothSpotlight";

// Consistent scalable inline SVG icons for all 7 service categories
const serviceIcons = {
  "01": (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  ),
  "02": (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="5" y="2" width="14" height="20" rx="3" ry="3" />
      <line x1="12" y1="18" x2="12.01" y2="18" />
    </svg>
  ),
  "03": (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
      <line x1="14" y1="4" x2="10" y2="20" />
    </svg>
  ),
  "04": (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
    </svg>
  ),
  "05": (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="13.5" cy="6.5" r=".5" />
      <circle cx="17.5" cy="10.5" r=".5" />
      <circle cx="8.5" cy="7.5" r=".5" />
      <circle cx="6.5" cy="12.5" r=".5" />
      <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" />
    </svg>
  ),
  "06": (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 19l7-7 3 3-7 7-3-3z" />
      <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
      <path d="M2 2l7.586 7.586" />
      <circle cx="11" cy="11" r="2" />
    </svg>
  ),
  "07": (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="23 4 23 10 17 10" />
      <polyline points="1 20 1 14 7 14" />
      <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
    </svg>
  )
};

const spotlight = createSmoothSpotlight({ lerpFactor: 0.085 });

export default function Services() {
  return (
    <section className="services-section" id="services">
      <div className="container">
        <div className="services-header-area">
          <div className="services-badge">
            <span>Core Capabilities</span>
          </div>
          <h2 className="services-main-title">
            Digital Solutions{" "}
            <span className="services-highlight-word">Built</span>{" "}
            for Growth!
          </h2>
          <p className="section-description" style={{ marginTop: "14px" }}>
            End-to-end engineering, design, marketing, and automation services structured for measurable business outcomes.
          </p>
        </div>

        <div className="nr-services-grid" role="list">
          {servicesData.map((service) => (
            <div
              key={service.id}
              id={`service-${service.slug}`}
              className="nr-service-card"
              role="listitem"
              onMouseEnter={spotlight.onMouseEnter}
              onMouseMove={spotlight.onMouseMove}
              onMouseLeave={spotlight.onMouseLeave}
              style={{ scrollMarginTop: "100px" }}
            >
              <div className="nr-service-card-sweep" aria-hidden="true" />
              <div className="nr-service-card-content">
                <div className="nr-service-card-top">
                  <div className="nr-service-icon-wrap" aria-hidden="true">
                    {serviceIcons[service.id]}
                  </div>
                  <h3 className="nr-service-title">{service.name}</h3>
                </div>

                <p className="nr-service-desc" style={{ marginBottom: "14px" }}>
                  {service.description}
                </p>

                <div style={{ fontSize: "0.84rem", lineHeight: 1.55, marginBottom: "16px", opacity: 0.9 }}>
                  <div style={{ marginBottom: "4px" }}>
                    <strong>Benefits:</strong> {service.benefits}
                  </div>
                  <div>
                    <strong>Suitable for:</strong> {service.suitableFor}
                  </div>
                </div>

                <div style={{ marginTop: "auto" }}>
                  <Link
                    to={`/contact?service=${encodeURIComponent(service.name)}`}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                      fontSize: "0.86rem",
                      fontWeight: 700,
                      color: "var(--nr-blue)"
                    }}
                  >
                    Enquire About {service.name} &rarr;
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
