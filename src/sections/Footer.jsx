import { Link, useLocation } from "react-router-dom";
import logoPrimary from "../assets/brand/neoriz-logo-primary.svg";
import { servicesData } from "../data/portfolioData";
import { getActiveJobs } from "../data/careersData";
import { useCookieConsent } from "../context/CookieConsentContext";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const location = useLocation();
  const isHome = location.pathname === "/";
  const { openPreferences } = useCookieConsent();
  const hasActiveVacancies = getActiveJobs().length > 0;

  const renderQuickLink = (path, label, badge = null) => (
    <Link to={path} className="footer-link-item">
      <span>{label}</span>
      {badge}
    </Link>
  );

  return (
    <footer className="footer-fedgix" role="contentinfo">
      <div className="container">
        {/* Main Footer — Four Columns */}
        <div className="footer-main-grid">
          {/* Column 1: Brand Identity */}
          <div className="footer-col footer-col-brand">
            {isHome ? (
              <a href="#hero" className="footer-brand-logo-link" aria-label="Neoriz Solutions Home">
                <img src={logoPrimary} alt="Neoriz Solutions" className="footer-brand-logo" />
              </a>
            ) : (
              <Link to="/" className="footer-brand-logo-link" aria-label="Neoriz Solutions Home">
                <img src={logoPrimary} alt="Neoriz Solutions" className="footer-brand-logo" />
              </Link>
            )}
            <p className="footer-brand-tagline">
              Building digital experiences, custom software, and business automation that move companies forward.
            </p>
          </div>

          {/* Column 2: Where to Find Us */}
          <div className="footer-col footer-col-contact">
            <h4 className="footer-col-title">Contact Information</h4>
            <ul className="footer-contact-list">
              <li className="footer-contact-item">
                <div className="footer-icon-circle" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <div className="footer-contact-text">
                  <span>Kochi Infopark,</span>
                  <span>Kerala, India</span>
                </div>
              </li>

              <li className="footer-contact-item">
                <div className="footer-icon-circle" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                </div>
                <div className="footer-contact-text">
                  <span>Mon – Fri: 9:00 AM – 6:00 PM IST</span>
                </div>
              </li>

              <li className="footer-contact-item">
                <div className="footer-icon-circle" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </div>
                <div className="footer-contact-text">
                  <a href="tel:+919447261739" className="footer-contact-link">
                    +91 9447261739
                  </a>
                </div>
              </li>

              <li className="footer-contact-item">
                <div className="footer-icon-circle" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </div>
                <div className="footer-contact-text">
                  <a href="mailto:hello@neorizsolutions.com" className="footer-contact-link">
                    hello@neorizsolutions.com
                  </a>
                </div>
              </li>
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div className="footer-col footer-col-links">
            <h4 className="footer-col-title">Quick Links</h4>
            <nav className="footer-nav-list" aria-label="Footer Quick Links">
              {renderQuickLink("/", "Home")}
              {renderQuickLink("/about", "About")}
              {renderQuickLink("/process", "Process")}
              {renderQuickLink("/work", "Work")}
              {renderQuickLink(
                "/careers",
                "Careers",
                hasActiveVacancies ? (
                  <span className="footer-hiring-pill">Hiring</span>
                ) : null
              )}
              {renderQuickLink("/contact", "Contact")}
            </nav>
          </div>

          {/* Column 4: Services */}
          <div className="footer-col footer-col-services">
            <h4 className="footer-col-title">Services</h4>
            <nav className="footer-nav-list" aria-label="Footer Services">
              {servicesData.map((service) =>
                isHome ? (
                  <a key={service.id} href={`#service-${service.slug}`} className="footer-link-item">
                    {service.name}
                  </a>
                ) : (
                  <Link key={service.id} to="/#services" className="footer-link-item">
                    {service.name}
                  </Link>
                )
              )}
            </nav>
          </div>
        </div>

        <div className="footer-divider" aria-hidden="true" />

        {/* Bottom Bar */}
        <div className="footer-bottom-bar">
          <div className="footer-copyright-text">
            Neoriz Solutions &copy; {currentYear} All rights reserved
          </div>

          <div className="footer-legal-group" aria-label="Legal navigation">
            <Link to="/privacy-policy" className="footer-legal-link">
              Privacy Policy
            </Link>
            <span className="footer-legal-dot" aria-hidden="true">&bull;</span>
            <Link to="/cookie-policy" className="footer-legal-link">
              Cookie Policy
            </Link>
            <span className="footer-legal-dot" aria-hidden="true">&bull;</span>
            <Link to="/terms-of-use" className="footer-legal-link">
              Terms &amp; Conditions
            </Link>
            <span className="footer-legal-dot" aria-hidden="true">&bull;</span>
            <Link to="/applicant-privacy-notice" className="footer-legal-link">
              Applicant Privacy
            </Link>
            <span className="footer-legal-dot" aria-hidden="true">&bull;</span>
            <button
              type="button"
              onClick={openPreferences}
              className="footer-legal-link footer-cookie-settings-btn"
            >
              Cookie Settings
            </button>
          </div>

          {/* Verified Social Media Links */}
          <div className="footer-social-group" aria-label="Social media channels">
            <a
              href="https://www.facebook.com/profile.php?id=61594974317218"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-btn"
              aria-label="Facebook"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
            <a
              href="https://www.instagram.com/neorizsolutions/"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-btn"
              aria-label="Instagram"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
            <a
              href="https://x.com/NoerizSolutions"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-btn"
              aria-label="X (Twitter)"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/company/neoriz-solutions/"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-btn"
              aria-label="LinkedIn"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <style>{`
        .footer-fedgix {
          background: #000000;
          color: #FFFFFF;
          padding: 96px 0 36px 0;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          position: relative;
        }
        .footer-main-grid {
          display: grid;
          grid-template-columns: 1.4fr 1.3fr 0.9fr 1.1fr;
          gap: 48px;
          margin-bottom: 64px;
        }
        .footer-col { display: flex; flex-direction: column; }
        .footer-brand-logo-link { display: inline-block; margin-bottom: 24px; outline: none; }
        .footer-brand-logo-link:focus-visible { outline: 2px solid var(--nr-blue); outline-offset: 4px; border-radius: 4px; }
        .footer-brand-logo { height: 42px; width: auto; max-width: 190px; object-fit: contain; filter: brightness(0) invert(1); }
        .footer-brand-tagline { color: #94A3B8; font-size: 0.9375rem; line-height: 1.65; margin: 0; max-width: 300px; }
        .footer-col-title { font-family: var(--nr-font-display); font-size: 1rem; font-weight: 700; color: #FFFFFF; margin: 0 0 22px 0; letter-spacing: -0.01em; }
        .footer-contact-list { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 16px; }
        .footer-contact-item { display: flex; align-items: flex-start; gap: 14px; }
        .footer-icon-circle { width: 34px; height: 34px; border-radius: 50%; background: rgba(255, 255, 255, 0.08); border: 1px solid rgba(255, 255, 255, 0.14); color: var(--nr-teal); display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .footer-contact-text { display: flex; flex-direction: column; color: #CBD5E1; font-size: 0.9rem; line-height: 1.5; padding-top: 3px; }
        .footer-contact-link { color: #CBD5E1; text-decoration: none; transition: color 0.2s ease; }
        .footer-contact-link:hover { color: #FFFFFF; }
        .footer-nav-list { display: flex; flex-direction: column; gap: 12px; }
        .footer-link-item { display: inline-flex; align-items: center; gap: 8px; color: #94A3B8; font-size: 0.92rem; text-decoration: none; transition: color 0.2s ease, transform 0.2s ease; width: fit-content; }
        .footer-link-item:hover { color: #FFFFFF; transform: translateX(3px); }
        .footer-hiring-pill { font-size: 0.68rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; padding: 2px 8px; border-radius: 9999px; background: rgba(8, 200, 176, 0.18); color: #5EEAD4; border: 1px solid rgba(8, 200, 176, 0.35); }
        .footer-divider { width: 100%; height: 1px; background: rgba(255, 255, 255, 0.1); margin-bottom: 28px; }
        .footer-bottom-bar { display: flex; align-items: center; justify-content: space-between; gap: 20px; flex-wrap: wrap; }
        .footer-copyright-text { color: #94A3B8; font-size: 0.85rem; }
        .footer-legal-group { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
        .footer-legal-link { color: #94A3B8; font-size: 0.84rem; text-decoration: none; transition: color 0.2s ease; background: none; border: none; padding: 0; font-family: inherit; cursor: pointer; }
        .footer-legal-link:hover { color: #FFFFFF; text-decoration: underline; }
        .footer-legal-dot { color: #475569; font-size: 0.75rem; }
        .footer-social-group { display: flex; align-items: center; gap: 10px; }
        .footer-social-btn { width: 34px; height: 34px; border-radius: 50%; border: 1px solid rgba(255, 255, 255, 0.18); color: #CBD5E1; display: inline-flex; align-items: center; justify-content: center; transition: all 0.2s ease; }
        .footer-social-btn:hover { color: #FFFFFF; border-color: var(--nr-teal); background: rgba(8, 200, 176, 0.12); transform: translateY(-2px); }
        @media (max-width: 1024px) { .footer-main-grid { grid-template-columns: repeat(2, 1fr); gap: 40px; } }
        @media (max-width: 640px) {
          .footer-fedgix { padding: 64px 0 32px; }
          .footer-main-grid { grid-template-columns: 1fr; gap: 36px; margin-bottom: 44px; }
          .footer-bottom-bar { flex-direction: column; align-items: flex-start; gap: 16px; }
        }
      `}</style>
    </footer>
  );
}
