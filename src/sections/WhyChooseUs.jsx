import "./WhyChooseUs.css";

const reasons = [
  ["System architecture", "Map how applications share data and where new services will connect before development begins."],
  ["Access and data protection", "Define who can view and change information as part of each workflow."],
  ["Milestone reviews", "Review working features against agreed requirements while there is still time to adjust."],
  ["Cross-functional delivery", "Work directly with designers and engineers as a feature moves from prototype to release."]
];

export default function WhyChooseUs() {
  return (
    <section className="why-enterprise-section" id="why">
      <div className="container why-enterprise-grid">
        <header className="why-enterprise-intro">
          <h2 className="why-enterprise-title">Built for mission-critical delivery.</h2>
          <p className="why-enterprise-desc">
            When sales, orders and customer service depend on the same platform, a change in one place can affect the whole business. We plan for those connections from the start.
          </p>
        </header>
        <ol className="why-enterprise-cards">
          {reasons.map(([title, description], index) => (
            <li key={title} className="why-enterprise-card">
              <span className="why-enterprise-code" aria-hidden="true">0{index + 1}</span>
              <h3 className="why-enterprise-card-title">{title}</h3>
              <p className="why-enterprise-card-desc">{description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
