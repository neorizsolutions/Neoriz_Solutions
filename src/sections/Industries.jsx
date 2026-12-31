import "./Industries.css";
import { Link } from "react-router-dom";
import { industriesData } from "../data/industriesData";

export default function Industries() {
  return (
    <section id="industries" tabIndex={-1} className="industries-enterprise-section" aria-labelledby="industries-heading">
      <div className="container">
        <header className="ind-header">
          <h2 className="ind-title" id="industries-heading">Software built around your industry.</h2>
          <p className="ind-subtitle">
            See where connected platforms and automation can simplify daily work.
          </p>
        </header>

        <div className="ind-grid">
          {industriesData.map((ind) => (
            <article
              key={ind.slug}
              id={`industry-${ind.slug}`}
              className="ind-card"
              tabIndex={-1}
            >
              <div className="ind-card-media">
                <img
                  src={ind.image}
                  alt={ind.imageAlt}
                  width="640"
                  height="400"
                  loading="lazy"
                  decoding="async"
                  className="ind-card-img"
                />
              </div>

              <div className="ind-card-body">
                <span className="ind-card-tag">{ind.tag}</span>
                <h3 className="ind-card-title">{ind.name}</h3>
                <p className="ind-card-desc">{ind.desc}</p>
                <Link
                  to={`/contact?industry=${encodeURIComponent(ind.name)}`}
                  className="ind-card-link"
                >
                  <span>Discuss {ind.name.split(" & ")[0]} Solutions</span>
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
