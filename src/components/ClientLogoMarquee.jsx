import "./ClientLogoMarquee.css";
import { Link } from "react-router-dom";

const clientBrands = [
  {
    name: "TABLO POS",
    slug: "tablo-pos",
    renderLogo: () => (
      <span className="nr-client-lockup">
        <img
          src="/images/logos/clients/tablo-pos.svg"
          alt="Tablo POS logo"
          width="110"
          height="28"
          decoding="async"
          className="nr-client-img-wordmark nr-client-tablo-light"
        />
        <img
          src="/images/logos/clients/tablo-pos-dark.svg"
          alt=""
          aria-hidden="true"
          width="110"
          height="28"
          decoding="async"
          className="nr-client-img-wordmark nr-client-tablo-dark"
        />
        <span className="nr-client-badge nr-client-badge-green">POS</span>
      </span>
    )
  },
  {
    name: "NOX Fight Club",
    slug: "nox-fight-club",
    renderLogo: () => (
      <span className="nr-client-lockup">
        <span className="nr-client-emblem-dark">
          <img
            src="/images/logos/clients/nox-fight-club.png"
            alt="NOX Fight Club emblem"
            width="36"
            height="36"
            decoding="async"
            className="nr-client-img-contain"
          />
        </span>
        <span className="nr-client-name-nox">
          <strong>NOX</strong> <span>FIGHT CLUB</span>
        </span>
      </span>
    )
  },
  {
    name: "Café Serenity",
    slug: "cafe-serenity",
    renderLogo: () => (
      <span className="nr-client-pill-cafe">
        <img
          src="/images/logos/clients/cafe-serenity.png"
          alt="Café Serenity official logo"
          width="126"
          height="28"
          decoding="async"
          className="nr-client-cafe-img"
        />
      </span>
    )
  },
  {
    name: "Emblingo",
    slug: "emblingo-learning-app",
    renderLogo: () => (
      <span className="nr-client-lockup">
        <img
          src="/images/logos/clients/emblingo.png"
          alt="Emblingo app icon"
          width="34"
          height="34"
          decoding="async"
          className="nr-client-img-icon"
        />
        <span className="nr-client-name-main">Emblingo</span>
      </span>
    )
  },
  {
    name: "Felora",
    slug: "felora-dress-rental",
    renderLogo: () => (
      <span className="nr-client-lockup">
        <img
          src="/images/logos/clients/felora-mark.svg"
          alt="Felora logo mark"
          width="28"
          height="28"
          decoding="async"
          className="nr-client-img-icon"
        />
        <span className="nr-client-name-felora">FELORA</span>
      </span>
    )
  },
  {
    name: "Tablo Self-Order",
    slug: "tablo-self-ordering",
    renderLogo: () => (
      <span className="nr-client-lockup">
        <img
          src="/images/logos/clients/tablo-self-ordering.png"
          alt="Tablo Self-Ordering icon"
          width="32"
          height="32"
          decoding="async"
          className="nr-client-img-icon"
        />
        <span className="nr-client-name-main">
          Tablo <span className="nr-client-sub-emerald">Self-Order</span>
        </span>
      </span>
    )
  },
  {
    name: "Neoriz Automation",
    slug: "neoriz-whatsapp-automation",
    renderLogo: () => (
      <span className="nr-client-lockup">
        <img
          src="/favicon.svg"
          alt="Neoriz Solutions mark"
          width="22"
          height="31"
          decoding="async"
          className="nr-client-img-neoriz"
        />
        <span className="nr-client-name-main">
          Neoriz <span className="nr-client-sub-blue">Automation</span>
        </span>
      </span>
    )
  }
];

export default function ClientLogoMarquee() {
  return (
    <section className="nr-client-marquee-section" aria-label="Clients and platforms">
      <div className="container">
        <div className="nr-client-marquee-viewport">
          <div className="nr-client-marquee-track">
            {[false, true].map((duplicate) => (
              <ul
                key={String(duplicate)}
                className={`nr-client-marquee-group${duplicate ? " nr-client-marquee-dup" : ""}`}
                aria-hidden={duplicate || undefined}
              >
                {clientBrands.map((brand) => (
                  <li key={brand.slug}>
                    <Link
                      to={`/project/${brand.slug}`}
                      className="nr-client-logo-item"
                      aria-label={`View ${brand.name} case study`}
                      tabIndex={duplicate ? -1 : undefined}
                    >
                      {brand.renderLogo()}
                    </Link>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
