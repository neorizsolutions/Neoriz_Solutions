import { useEffect, useState } from "react";
import { useLocation, Link } from "react-router-dom";
import logo from "../assets/brand/neoriz-logo-horizontal.svg";
import useYearEndOffer from "../hooks/useYearEndOffer";
import "./OfferBanner.css";

export default function Navbar({ onToggleMenu, isMenuOpen }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const { active: offerActive } = useYearEndOffer();
  const isHome = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const renderLink = (target, label, isAnchor = false) => {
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

    const isActive = location.pathname === target;
    const className = `nav-link-premium ${isActive ? "active" : ""}`;
    return (
      <Link to={target} className={className}>
        {label}
      </Link>
    );
  };

  return (
    <>
    {offerActive && (
      <>
        <aside className="offer-banner" aria-label="Year-end website offer">
          <div className="offer-banner-window">
            <div className="offer-banner-track">
              {[0, 1].map((copy) => (
                <span className="offer-banner-message" key={copy} aria-hidden={copy === 1 ? true : undefined}>
                  <span>EXCLUSIVE YEAR-END OFFER 2026</span><span aria-hidden="true">✦</span>
                  Websites from ₹3,499 <span aria-hidden="true">✦</span>
                  Lifetime free hosting <span aria-hidden="true">✦</span>
                  Ends 31 December <span aria-hidden="true">✦</span>
                </span>
              ))}
            </div>
          </div>
          <Link to="/offers" className="offer-banner-link"><span>Unlock your offer</span><span aria-hidden="true">↗</span></Link>
        </aside>
        <div className="offer-banner-spacer" aria-hidden="true" />
      </>
    )}
    <nav className={`nav-premium ${isScrolled ? "scrolled" : ""}`} style={offerActive ? { top: "44px" } : undefined}>
      <div className="container nav-inner-premium">
        {/* LOGO */}
        {isHome ? (
          <a href="#hero" className="nav-logo-premium">
            <img src={logo} alt="Neoriz Solutions" />
          </a>
        ) : (
          <Link to="/" className="nav-logo-premium">
            <img src={logo} alt="Neoriz Solutions" />
          </Link>
        )}

        {/* LINKS (Center Column): About, Services, Work, Careers, Contact */}
        <div className="nav-links-premium">
          {renderLink("/about", "About")}
          {renderLink("services", "Services", true)}
          {renderLink("/work", "Work")}
          {renderLink("/careers", "Careers")}
          {renderLink("contact", "Contact", true)}
        </div>

        {/* PRIMARY CTA (Right Column) */}
        <div className="nav-cta-wrapper">
          <Link to="/contact?type=discovery" className="nav-cta-premium">
            Book a Discovery Call
          </Link>
        </div>

        {/* MOBILE TOGGLE */}
        <div 
          className={`nav-toggle-premium ${isMenuOpen ? "active" : ""}`} 
          onClick={onToggleMenu}
          aria-label="Toggle Navigation"
        >
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </nav>
    </>
  );
}
