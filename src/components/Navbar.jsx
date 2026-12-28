import { useEffect, useRef, useState } from "react";
import { useLocation, Link, useNavigate } from "react-router-dom";
import logo from "../assets/brand/neoriz-logo-horizontal.svg";
import logoDark from "../assets/brand/neoriz-logo-horizontal-dark.svg";
import useYearEndOffer from "../hooks/useYearEndOffer";
import { useTheme } from "../context/ThemeContext";
import { servicesData } from "../data/portfolioData";
import { getActiveJobs } from "../data/careersData";
import "./OfferBanner.css";

export default function Navbar({ onToggleMenu, isMenuOpen }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const dropdownRef = useRef(null);
  const closeTimerRef = useRef(null);
  const location = useLocation();
  const [prevPath, setPrevPath] = useState(location.pathname + location.hash);
  const navigate = useNavigate();
  const { active: offerActive } = useYearEndOffer();
  const { isDark, toggleTheme } = useTheme();
  const isHome = location.pathname === "/";
  const hasActiveVacancies = getActiveJobs().length > 0;

  const currentPath = location.pathname + location.hash;
  if (prevPath !== currentPath) {
    setPrevPath(currentPath);
    if (servicesOpen) setServicesOpen(false);
  }

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!servicesOpen) return;
    const handleOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setServicesOpen(false);
      }
    };
    const handleEscape = (e) => {
      if (e.key === "Escape") setServicesOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    window.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      window.removeEventListener("keydown", handleEscape);
    };
  }, [servicesOpen]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  const openServicesMenu = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setServicesOpen(true);
  };

  const scheduleCloseServicesMenu = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      setServicesOpen(false);
      closeTimerRef.current = null;
    }, 180);
  };

  const handleServiceSelect = (slug) => {
    setServicesOpen(false);
    if (isHome) {
      const el = document.getElementById(`service-${slug}`) || document.getElementById("services");
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        window.history.pushState(null, "", `#service-${slug}`);
      }
    } else {
      navigate(`/#services`);
    }
  };

  const renderLink = (target, label, isAnchor = false, badge = null) => {
    if (isAnchor && isHome) {
      return (
        <a
          href={`#${target}`}
          className="nav-link-premium"
          onClick={(e) => {
            e.preventDefault();
            const el = document.getElementById(target);
            if (el) {
              el.scrollIntoView({ behavior: "smooth" });
              window.history.pushState(null, "", `#${target}`);
            }
          }}
        >
          {label}
        </a>
      );
    }

    if (isAnchor && !isHome) {
      return (
        <Link to={`/#${target}`} className="nav-link-premium">
          {label}
        </Link>
      );
    }

    const isActive =
      target === "/careers"
        ? location.pathname.startsWith("/careers")
        : location.pathname === target;
    const className = `nav-link-premium ${isActive ? "active" : ""}`;
    return (
      <Link to={target} className={className}>
        <span>{label}</span>
        {badge}
      </Link>
    );
  };

  return (
    <>
      {offerActive && (
        <>
          <aside className="offer-banner" aria-label="Year-end website offer">
            <div className="offer-banner-inner">
              <p className="offer-banner-message">
                <span className="offer-banner-label">Year-end offer</span>
                <span>
                  Websites from <strong>₹3,499</strong>
                </span>
                <span className="offer-banner-expiry">Ends 31 Dec</span>
              </p>
              <Link to="/offers" className="offer-banner-link">
                View offer <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </aside>
          <div className="offer-banner-spacer" aria-hidden="true" />
        </>
      )}

      <nav
        className={`nav-premium ${isScrolled ? "scrolled" : ""}`}
        style={offerActive ? { top: "44px" } : undefined}
        aria-label="Primary Navigation"
      >
        <div className="container nav-inner-premium">
          {/* LOGO */}
          {isHome ? (
            <a href="#hero" className="nav-logo-premium" aria-label="Neoriz Solutions Home">
              <img src={isDark ? logoDark : logo} alt="Neoriz Solutions" />
            </a>
          ) : (
            <Link to="/" className="nav-logo-premium" aria-label="Neoriz Solutions Home">
              <img src={isDark ? logoDark : logo} alt="Neoriz Solutions" />
            </Link>
          )}

          {/* DESKTOP LINKS */}
          <div className="nav-links-premium">
            {renderLink("/about", "About")}

            {/* Services Dropdown */}
            <div
              className="nav-dropdown-wrapper"
              ref={dropdownRef}
              onMouseEnter={openServicesMenu}
              onMouseLeave={scheduleCloseServicesMenu}
            >
              <button
                type="button"
                className={`nav-link-premium nav-dropdown-trigger ${servicesOpen ? "active" : ""}`}
                aria-expanded={servicesOpen}
                aria-haspopup="true"
                onClick={() => setServicesOpen((prev) => !prev)}
              >
                <span>Services</span>
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={`nav-dropdown-chevron ${servicesOpen ? "open" : ""}`}
                  aria-hidden="true"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>

              {servicesOpen && (
                <div className="nav-services-dropdown" role="menu" aria-label="Services Menu">
                  <div className="nav-services-dropdown-header">
                    <span>Core Capabilities</span>
                    <button
                      type="button"
                      className="nav-services-all-link"
                      onClick={() => handleServiceSelect("")}
                    >
                      All Services &rarr;
                    </button>
                  </div>
                  <div className="nav-services-dropdown-grid">
                    {servicesData.map((srv) => (
                      <button
                        key={srv.id}
                        type="button"
                        role="menuitem"
                        className="nav-services-dropdown-item"
                        onClick={() => handleServiceSelect(srv.slug)}
                      >
                        <span className="nav-services-item-title">{srv.name}</span>
                        <span className="nav-services-item-desc">{srv.benefits}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {renderLink("/work", "Work")}
            {renderLink(
              "/careers",
              "Careers",
              false,
              hasActiveVacancies ? (
                <span className="nav-hiring-badge" aria-label="Actively hiring">
                  Hiring
                </span>
              ) : null
            )}
            {renderLink("contact", "Contact", true)}
          </div>

          {/* RIGHT ACTIONS: THEME TOGGLE + CTA */}
          <div className="nav-cta-wrapper">
            <button
              type="button"
              className="nav-theme-toggle"
              onClick={toggleTheme}
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              title={isDark ? "Switch to light mode" : "Switch to dark mode"}
            >
              {isDark ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="5" />
                  <line x1="12" y1="1" x2="12" y2="3" />
                  <line x1="12" y1="21" x2="12" y2="23" />
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                  <line x1="1" y1="12" x2="3" y2="12" />
                  <line x1="21" y1="12" x2="23" y2="12" />
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                </svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              )}
            </button>

            <Link to="/contact" className="nav-cta-premium">
              Get in Touch
            </Link>
          </div>

          {/* MOBILE ACTIONS: THEME TOGGLE + MENU TOGGLE */}
          <div className="nav-mobile-controls">
            <button
              type="button"
              className="nav-theme-toggle"
              onClick={toggleTheme}
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            >
              {isDark ? (
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="5" />
                  <line x1="12" y1="1" x2="12" y2="3" />
                  <line x1="12" y1="21" x2="12" y2="23" />
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                  <line x1="1" y1="12" x2="3" y2="12" />
                  <line x1="21" y1="12" x2="23" y2="12" />
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                </svg>
              ) : (
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              )}
            </button>

            <button
              type="button"
              className={`nav-toggle-premium ${isMenuOpen ? "active" : ""}`}
              onClick={onToggleMenu}
              aria-label="Toggle Navigation"
              aria-expanded={isMenuOpen}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </nav>
    </>
  );
}
