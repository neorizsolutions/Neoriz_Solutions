import "./EnterpriseTrust.css";
import { Link } from "react-router-dom";

const pillars = [
  {
    code: "01",
    title: "AI & Intelligent Automation",
    image: "/images/enterprise/ai-engineering.jpg",
    imageAlt: "Technology specialist interacting with a glowing holographic neural AI interface",
    detail: "Route enquiries to the right team, automate WhatsApp follow-ups and use AI to process documents."
  },
  {
    code: "02",
    title: "Cloud & Enterprise Platforms",
    image: "/images/enterprise/cloud-platforms.jpg",
    imageAlt: "Cloud engineer interacting with a luminous 3D cloud computing architecture projection",
    detail: "Connect customer apps, internal portals and point-of-sale systems through cloud services and APIs."
  },
  {
    code: "03",
    title: "Industry Digital Solutions",
    image: "/images/enterprise/industry-solutions.jpg",
    imageAlt: "Software engineering lead and technology team collaborating in a modern enterprise office",
    detail: "Design software around familiar tasks, from booking a dress fitting to practising for an exam."
  }
];

const techPartners = [
  {
    name: "Amazon Web Services",
    category: "Cloud Infrastructure",
    logo: "/images/logos/partners/aws.svg",
    maxWidth: 68,
    maxHeight: 34
  },
  {
    name: "Google Cloud",
    category: "Cloud & AI",
    logo: "/images/logos/partners/google-cloud.svg",
    maxWidth: 160,
    maxHeight: 28
  },
  {
    name: "Microsoft Azure",
    category: "Enterprise Cloud",
    logo: "/images/logos/partners/microsoft-azure.svg",
    wordmark: "Microsoft Azure",
    maxWidth: 26,
    maxHeight: 26
  },
  {
    name: "Oracle",
    category: "Enterprise Data",
    logo: "/images/logos/partners/oracle.svg",
    maxWidth: 138,
    maxHeight: 22
  },
  {
    name: "MongoDB",
    category: "NoSQL Database",
    logo: "/images/logos/partners/mongodb.svg",
    maxWidth: 132,
    maxHeight: 32
  },
  {
    name: "PostgreSQL",
    category: "Relational Database",
    logo: "/images/logos/partners/postgresql.svg",
    wordmark: "PostgreSQL",
    maxWidth: 28,
    maxHeight: 28
  },
  {
    name: "Hostinger",
    category: "Web Hosting",
    logo: "/images/logos/partners/hostinger.svg",
    maxWidth: 138,
    maxHeight: 28
  },
  {
    name: "Cloudflare",
    category: "Edge & Security",
    logo: "/images/logos/partners/cloudflare.svg",
    maxWidth: 124,
    maxHeight: 34
  },
  {
    name: "Vercel",
    category: "Edge Deployment",
    logo: "/images/logos/partners/vercel.svg",
    maxWidth: 118,
    maxHeight: 26
  },
  {
    name: "GoDaddy",
    category: "Domains & DNS",
    logo: "/images/logos/partners/godaddy.svg",
    maxWidth: 134,
    maxHeight: 28
  },
  {
    name: "OpenAI",
    category: "Generative AI",
    logo: "/images/logos/partners/openai.svg",
    maxWidth: 124,
    maxHeight: 32
  },
  {
    name: "Anthropic Claude",
    category: "Anthropic · AI Models",
    logo: "/images/logos/partners/claude.svg",
    maxWidth: 126,
    maxHeight: 28
  },
  {
    name: "Meta",
    category: "AI & Messaging",
    logo: "/images/logos/partners/meta.svg",
    maxWidth: 116,
    maxHeight: 26
  },
  {
    name: "Resend API",
    category: "Transactional Email",
    logo: "/images/logos/partners/resend.svg",
    maxWidth: 114,
    maxHeight: 24
  },
  {
    name: "Brevo",
    category: "CRM & Campaigns",
    logo: "/images/logos/partners/brevo.svg",
    maxWidth: 102,
    maxHeight: 26
  },
  {
    name: "Figma",
    category: "UI/UX & Systems",
    logo: "/images/logos/partners/figma.svg",
    wordmark: "Figma",
    maxWidth: 22,
    maxHeight: 28
  }
];

export default function EnterpriseTrust() {
  const partnerRows = [
    techPartners.slice(0, 8),
    techPartners.slice(8, 16)
  ];

  return (
    <section
      className="enterprise-trust-section"
      aria-labelledby="engineering-heading"
    >
      <div className="container">
        <div className="et-coe-banner">
          <div className="et-coe-copy">
            <h2 id="engineering-heading" className="et-title">One team for product design, engineering and automation.</h2>
            <p className="et-coe-desc">
              A customer places an order on a phone. The kitchen sees it, the counter updates the bill and the team can track the sale. We design and build the systems that connect each step.
            </p>
            <div className="et-coe-actions">
              <Link to="/process" className="et-coe-link">
                <span>Explore Delivery Methodology</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
              <Link to="/about" className="et-coe-link-muted">
                About Neoriz Solutions
              </Link>
            </div>
          </div>

          <div className="et-coe-media">
            <img
              src="/images/enterprise/capabilities-coe.jpg"
              alt="Two engineers comparing a mobile interface with designs on a desktop monitor"
              width="960"
              height="600"
              loading="lazy"
              decoding="async"
              className="et-coe-img"
            />
          </div>
        </div>

        {/* Core Engineering Pillars */}
        <div className="et-pillars-wrap">
          <div className="et-visual-grid">
            {pillars.map((item) => (
              <div key={item.code} className="et-visual-card">
                <div className="et-visual-img-wrap">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    width="960"
                    height="600"
                    loading="lazy"
                    decoding="async"
                    className="et-visual-img"
                  />
                </div>
                <div className="et-visual-body">
                  <h3 className="et-visual-title">
                    <span className="et-visual-code">{item.code}</span> {item.title}
                  </h3>
                  <p className="et-visual-detail">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Technology Partners & Ecosystem (Horizontally Auto-Moving Corporate Rows) */}
        <div className="et-partners-panel">
          <div className="et-partners-header">
            <h3 className="et-partners-title">Technology Partners &amp; Platforms</h3>
            <p className="et-partners-subtitle">
              Cloud infrastructure, databases, AI, messaging and design tools.
            </p>
          </div>

          <div
            className="et-partners-hviewport"
            role="region"
            aria-label="Technology platforms. Focus to pause scrolling."
            tabIndex={0}
          >
            {partnerRows.map((items, index) => (
              <div key={index} className="et-partner-hrow">
                <div className={`et-hmarquee-track ${index === 0 ? "et-hmarquee-left" : "et-hmarquee-right"}`}>
                  {[false, true].map((duplicate) => (
                    <ul
                      key={String(duplicate)}
                      className={`et-partner-hgroup${duplicate ? " et-partner-list-dup" : ""}`}
                      aria-hidden={duplicate || undefined}
                    >
                      {items.map(({ name, logo, wordmark, maxWidth, maxHeight, category }) => (
                        <li key={name} className="et-partner-tile">
                          <div className="et-partner-logo-stage">
                            <img
                              src={logo}
                              alt={wordmark ? "" : name}
                              decoding="async"
                              className="et-partner-logo-img"
                              style={{ "--logo-width": `${maxWidth}px`, maxHeight }}
                            />
                            {wordmark && <span className="et-partner-inline-wordmark">{wordmark}</span>}
                          </div>
                          <span className="et-partner-cat">{category}</span>
                        </li>
                      ))}
                    </ul>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
