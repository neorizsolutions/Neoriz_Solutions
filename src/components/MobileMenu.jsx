import { useEffect, useState } from "react";
import { useLocation, Link, useNavigate } from "react-router-dom";
import { servicesData } from "../data/portfolioData";
import { getActiveJobs } from "../data/careersData";

export default function MobileMenu({ isOpen, onClose }) {
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === "/";
  const [servicesExpanded, setServicesExpanded] = useState(false);
  const hasActiveVacancies = getActiveJobs().length > 0;

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  const handleServiceNav = (slug) => {
    onClose();
    if (isHome) {
      setTimeout(() => {
        const el = document.getElementById(`service-${slug}`) || document.getElementById("services");
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 150);
    } else {
      navigate("/#services");
    }
  };

  const renderLink = (target, label, isAnchor = false, badge = null) => {
    if (isAnchor && isHome) {
      return (
        <a
          href={`#${target}`}
          className="mobile-link"
          onClick={(e) => {
            e.preventDefault();
            onClose();
            const el = document.getElementById(target);
            if (el) {
              setTimeout(() => {
                el.scrollIntoView({ behavior: "smooth" });
              }, 150);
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
        <Link to={`/#${target}`} className="mobile-link" onClick={onClose}>
          {label}
        </Link>
      );
    }

    return (
      <Link to={target} className="mobile-link" onClick={onClose}>
        <span>{label}</span>
        {badge}
      </Link>
    );
  };

  return (
    <div
      className={`mobile-menu ${isOpen ? "active" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation"
      aria-hidden={!isOpen}
    >
      <div className="mobile-menu-inner">
        {renderLink("/about", "About")}

        <div className="mobile-accordion">
          <button
            type="button"
            className="mobile-link mobile-accordion-btn"
            aria-expanded={servicesExpanded}
            onClick={() => setServicesExpanded((prev) => !prev)}
          >
            <span>Services</span>
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{
                transform: servicesExpanded ? "rotate(180deg)" : "rotate(0deg)",
                transition: "transform 0.25s ease"
              }}
              aria-hidden="true"
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>

          {servicesExpanded && (
            <div className="mobile-accordion-list">
              {servicesData.map((srv) => (
                <button
                  key={srv.id}
                  type="button"
                  className="mobile-sublink"
                  onClick={() => handleServiceNav(srv.slug)}
                >
                  {srv.name}
                </button>
              ))}
            </div>
          )}
        </div>

        {renderLink("/work", "Work")}
        {renderLink(
          "/careers",
          "Careers",
          false,
          hasActiveVacancies ? (
            <span className="nav-hiring-badge" style={{ marginLeft: "10px", verticalAlign: "middle" }}>
              Hiring
            </span>
          ) : null
        )}
        {renderLink("contact", "Contact", true)}

        <Link to="/contact" className="mobile-cta-btn" onClick={onClose}>
          Get in Touch &rarr;
        </Link>
      </div>
    </div>
  );
}
