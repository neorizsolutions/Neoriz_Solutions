const processSteps = [
  ["Discover", "Meet the people who use the system and identify where work slows down."],
  ["Define", "Agree on scope, integrations, milestones and acceptance criteria."],
  ["Design", "Prototype the main workflows and test them with the people who will use them."],
  ["Develop", "Build and test in stages, with working software to review at each milestone."],
  ["Deliver", "Verify performance, deploy the release and walk your team through the handover."]
];

export default function Process() {
  return (
    <section className="nr-process-enterprise" id="process">
      <div className="container">
        <header className="nr-process-header">
          <h2 className="nr-process-title">Structured for predictable execution.</h2>
          <p className="nr-process-subtitle">
            Each stage gives your team a clear decision to make before the next one begins.
          </p>
        </header>
        <ol className="nr-process-grid">
          {processSteps.map(([title, description], index) => (
            <li key={title} className="nr-process-card">
              <div className="nr-process-card-top" aria-hidden="true">
                <span className="nr-process-step-num">0{index + 1}</span>
                <span className="nr-process-step-rule" />
              </div>
              <h3 className="nr-process-card-title">{title}</h3>
              <p className="nr-process-card-desc">{description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
