export default function VisionMission() {
  return (
    <section className="vision-mission-section" id="vision-mission">
      <div className="container">
        <div className="vision-mission-header">
          <h2 className="vision-mission-title">
            Driven by Purpose.{" "}
            <span className="vision-highlight-text">Defined by Execution.</span>
          </h2>
        </div>

        <div className="vision-mission-grid">
          <div className="vision-card">
            <div className="vision-card-header">
              <div className="vision-icon-wrap" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </div>
              <span className="vision-card-tag">Our Vision</span>
            </div>
            <h3 className="vision-card-quote">
              “To make meaningful digital experiences and reliable technology accessible to businesses ready to grow.”
            </h3>
            <p className="vision-card-subtext">
              As a business adds locations, services or staff, its software should stay simple for the people using it.
            </p>
          </div>

          <div className="vision-card">
            <div className="vision-card-header">
              <div className="vision-icon-wrap" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
                </svg>
              </div>
              <span className="vision-card-tag">Our Mission</span>
            </div>
            <h3 className="vision-card-quote">
              “To understand each business deeply and deliver thoughtful digital products, practical software, and user-focused experiences that solve real problems.”
            </h3>
            <p className="vision-card-subtext">
              We start with the task a person needs to complete and design the interface and supporting systems around it.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
