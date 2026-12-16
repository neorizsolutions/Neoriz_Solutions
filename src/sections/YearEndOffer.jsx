import { Link } from "react-router-dom";
import useYearEndOffer from "../hooks/useYearEndOffer";
import "./YearEndOffer.css";

const plans = [
  {
    name: "Basic", price: "3,499", regular: "9,999",
    description: "A simple start for your business online.",
    features: ["Single-page website", "Mobile responsive design", "WhatsApp integration", "1 month technical support"],
  },
  {
    name: "Business", price: "6,499", regular: "14,999",
    description: "Showcase your services with a custom website.",
    features: ["Custom website design", "Service showcase", "SEO setup", "3 months technical support"],
  },
  {
    name: "Premium", price: "9,999", regular: "19,999",
    description: "A richer experience with content you can manage.",
    features: ["Premium UI/UX design", "CMS dashboard", "Dynamic content", "6 months technical support"],
  },
];

export default function YearEndOffer() {
  const { active, countdown } = useYearEndOffer();

  return (
    <section id="year-end-offer" className="year-end-offer" aria-labelledby="offer-heading">
      <div className="container">
        {!active ? (
          <div className="offer-expired">
            <p className="offer-eyebrow">YEAR-END WEBSITE OFFER 2026</p>
            <h2 id="offer-heading">This offer has ended.</h2>
            <p>Tell us about your business for a current website quote.</p>
            <Link to="/contact" className="offer-button">Discuss your website <span aria-hidden="true">↗</span></Link>
          </div>
        ) : (
          <>
            <div className="offer-heading-row">
              <div>
                <p className="offer-eyebrow"><span className="offer-dot" /> LIMITED-TIME · YEAR-END 2026</p>
                <h2 id="offer-heading">Your next chapter.<br /><span>A website that means business.</span></h2>
                <p className="offer-intro">Professional websites from ₹3,499. Choose your plan and start building your online presence.</p>
              </div>
              <div className="offer-deadline">
                <p>Offer ends 31 December 2026</p>
                <div className="offer-countdown" role="timer" aria-label="Time remaining until 1 January 2027, midnight India Standard Time" aria-live="off">
                  {countdown.map(([label, value]) => (
                    <div key={label}><strong>{String(value).padStart(2, "0")}</strong><span>{label}</span></div>
                  ))}
                </div>
                <small>Until 11:59 PM IST · 31 December</small>
              </div>
            </div>
            <div className="offer-plans">
              {plans.map((plan) => (
                <article className={`offer-plan${plan.name === "Business" ? " offer-plan-featured" : ""}`} key={plan.name} aria-labelledby={`offer-${plan.name}`}>
                  <p className="offer-plan-label">{plan.name === "Business" ? "FOR GROWING BUSINESSES" : plan.name === "Basic" ? "GET STARTED" : "TAKE CONTROL"}</p>
                  <h3 id={`offer-${plan.name}`}>{plan.name}</h3>
                  <p className="offer-plan-description">{plan.description}</p>
                  <p className="offer-regular">Regular price <s>₹{plan.regular}</s></p>
                  <p className="offer-price">₹{plan.price}</p>
                  <ul>{plan.features.map((feature) => <li key={feature}><span aria-hidden="true">✓</span>{feature}</li>)}</ul>
                  <a className="offer-button" href={`https://wa.me/919447261739?text=${encodeURIComponent(`Hi Neoriz, I'm interested in the ${plan.name} website plan at ₹${plan.price} under your Year-End Website Offer 2026. I'd like to discuss my business requirements.`)}`} target="_blank" rel="noopener noreferrer" aria-label={`Enquire about the ${plan.name} plan on WhatsApp (opens in a new tab)`}>Enquire about {plan.name} <span aria-hidden="true">↗</span></a>
                </article>
              ))}
            </div>
            <div className="offer-inclusions"><span>✓ Lifetime free hosting on all plans</span><span>✓ Professional website design</span><span>✓ Support as per your selected plan</span></div>
            <p className="offer-note">Domain charges are separate. Offer valid until 31 December 2026. Share your business details and website requirements so we can recommend the right package.</p>
          </>
        )}
      </div>
    </section>
  );
}
