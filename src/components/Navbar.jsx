import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import logo from "../assets/brand/neoriz-logo-horizontal.svg";
import logoDark from "../assets/brand/neoriz-logo-horizontal-dark.svg";
import useYearEndOffer from "../hooks/useYearEndOffer";
import { useTheme } from "../context/ThemeContext";
import { navigationGroups } from "../data/navigation";
import { getActiveJobs } from "../data/careersData";
import "./OfferBanner.css";

function DesktopMenus() {
  const [open, setOpen] = useState(null);
  const menus = useRef(null);
  const timer = useRef(null);

  function select(id) {
    clearTimeout(timer.current);
    setOpen(id);
  }

  useEffect(() => {
    const closeOutside = (event) => {
      if (!menus.current.contains(event.target)) select(null);
    };
    const escape = (event) => {
      if (event.key !== "Escape") return;
      const trigger = menus.current.querySelector('[aria-expanded="true"]');
      if (menus.current.contains(document.activeElement)) trigger?.focus();
      select(null);
    };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    document.addEventListener("keydown", escape);
    return () => {
      clearTimeout(timer.current);
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
      document.removeEventListener("keydown", escape);
    };
  }, []);

  return (
    <div className="nav-menus" ref={menus}>
      {navigationGroups.map(({ id, label, title, description, action, items }) => (
        <div
          className="nav-dropdown-wrapper nav-mega-wrapper"
          key={id}
          onPointerEnter={(event) => {
            if (event.pointerType !== "mouse") return;
            clearTimeout(timer.current);
            // A quick click should toggle once, even when it also enters the trigger.
            timer.current = setTimeout(() => select(id), 100);
          }}
          onPointerLeave={(event) => {
            if (event.pointerType !== "mouse") return;
            clearTimeout(timer.current);
            if (event.currentTarget.querySelector(":focus-visible")) return;
            timer.current = setTimeout(() => select(null), 180);
          }}
        >
          <button
            type="button"
            className={`nav-link-premium nav-dropdown-trigger ${open === id ? "active" : ""}`}
            aria-expanded={open === id}
            aria-controls={`desktop-${id}`}
            onClick={() => select(open === id ? null : id)}
            onFocus={() => { if (open && open !== id) select(null); }}
          >
            {label}
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
              className={`nav-dropdown-chevron ${open === id ? "open" : ""}`} aria-hidden="true">
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>

          <div className="nav-mega-menu" id={`desktop-${id}`} inert={open !== id}>
            <div className="nav-mega-summary">
              <strong className="nav-mega-title">{title}</strong>
              <p className="nav-mega-desc">{description}</p>
              <Link to={`/#${id}`} className="nav-mega-primary-link" onClick={() => select(null)}>
                {action} <span aria-hidden="true">→</span>
              </Link>
            </div>
            <div className="nav-mega-grid">
              {items.map(({ to, name, summary }) => (
                <Link key={to} to={to} className="nav-mega-item" onClick={() => select(null)}>
                  <span className="nav-mega-item-title">{name}</span>
                  <span className="nav-mega-item-desc">{summary}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Navbar({ onToggleMenu, isMenuOpen }) {
  const [isScrolled, setIsScrolled] = useState(() => window.scrollY > 20);
  const location = useLocation();
  const { active: offerActive } = useYearEndOffer();
  const { isDark, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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
        aria-label="Primary Navigation"
      >
        <div className="container nav-inner-premium">
          <Link to="/#hero" className="nav-logo-premium" aria-label="Neoriz Solutions Home">
            <img src={isDark ? logoDark : logo} alt="Neoriz Solutions" />
          </Link>

          <div className="nav-links-premium">
            <NavLink to="/about" className="nav-link-premium">About</NavLink>
            <DesktopMenus key={location.key} />
            <NavLink to="/work" className="nav-link-premium">Case Studies</NavLink>
            <NavLink to="/careers" className="nav-link-premium">
              Careers
              {getActiveJobs().length > 0 && <span className="nav-hiring-badge">Hiring</span>}
            </NavLink>
            <Link to="/#contact" className="nav-link-premium">Contact</Link>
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
              Schedule Consultation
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
              aria-haspopup="dialog"
              aria-controls={isMenuOpen ? "mobile-navigation" : undefined}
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
