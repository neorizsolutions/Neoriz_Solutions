import { Link } from "react-router-dom";
import HeroBackgroundLoop from "../components/HeroBackgroundLoop";

export default function Hero() {
  return (
    <section className="hero-landscape" id="hero" tabIndex={-1} aria-labelledby="hero-heading">
      <HeroBackgroundLoop />
      <div className="container hero-inner">
        <div className="hero-copy">
          <h1 id="hero-heading">
            Custom software <br />for complex operations<span>.</span>
          </h1>
          <p>
            Neoriz Solutions builds web and mobile applications for teams managing
            orders, bookings, inventory and customer support.
          </p>
          <div className="hero-actions">
            <Link to="/contact" className="hero-primary">Schedule a consultation</Link>
            <Link to="/work" className="hero-secondary">Explore case studies</Link>
            <Link to="#services" className="hero-services">
              Capabilities
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M12 4v16m-6-6 6 6 6-6" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
