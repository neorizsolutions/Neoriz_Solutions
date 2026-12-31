import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { navigationGroups } from "../data/navigation";
import { getActiveJobs } from "../data/careersData";

export default function MobileMenu({ isOpen, onClose }) {
  return isOpen ? <MenuDialog onClose={onClose} /> : null;
}

function MenuDialog({ onClose }) {
  const dialog = useRef(null);
  const [expanded, setExpanded] = useState(null);

  useLayoutEffect(() => {
    const element = dialog.current;
    const toggle = document.querySelector(".nav-toggle-premium");
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    element.showModal();
    return () => {
      element.close();
      document.body.style.overflow = overflow;
      toggle?.focus({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1025px)");
    const closeOnDesktop = () => { if (desktop.matches) onClose(); };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, [onClose]);

  return (
    <dialog ref={dialog} id="mobile-navigation" className="mobile-menu" aria-label="Mobile navigation" onCancel={onClose}>
      <div className="mobile-menu-header">
        <span>Menu</span>
        <button className="mobile-menu-close" type="button" onClick={onClose} aria-label="Close navigation">
          <svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M5 5 19 19M5 19 19 5" />
          </svg>
        </button>
      </div>
      <nav className="mobile-menu-inner" aria-label="Main">
        <Link to="/about" className="mobile-link" onClick={onClose}>About</Link>
        {navigationGroups.map(({ id, label, action, items }) => (
          <div className="mobile-accordion" key={id}>
            <button
              type="button"
              className="mobile-link mobile-accordion-btn"
              aria-expanded={expanded === id}
              aria-controls={`mobile-${id}`}
              onClick={() => setExpanded(expanded === id ? null : id)}
            >
              {label}
              <svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" aria-hidden="true">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
            <div className="mobile-accordion-list" id={`mobile-${id}`} hidden={expanded !== id}>
              <Link className="mobile-sublink" to={`/#${id}`} onClick={onClose}>{action}</Link>
              {items.map(({ to, name }) => (
                <Link key={to} to={to} className="mobile-sublink" onClick={onClose}>{name}</Link>
              ))}
            </div>
          </div>
        ))}
        <Link to="/work" className="mobile-link" onClick={onClose}>Case Studies</Link>
        <Link to="/careers" className="mobile-link" onClick={onClose}>
          Careers
          {getActiveJobs().length > 0 && <span className="nav-hiring-badge">Hiring</span>}
        </Link>
        <Link to="/#contact" className="mobile-link" onClick={onClose}>Contact</Link>
        <Link to="/contact" className="mobile-cta-btn" onClick={onClose}>
          Schedule Consultation <span aria-hidden="true">→</span>
        </Link>
      </nav>
    </dialog>
  );
}
