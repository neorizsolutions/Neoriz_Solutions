import { Link } from "react-router-dom";
import ProjectShowcaseSlider from "../components/portfolio/ProjectShowcaseSlider";

export default function FeaturedWork() {
  return (
    <section className="nr-video-work-section" id="work">
      <div className="container">
        <div className="nr-work-header-corp">
          <div className="nr-work-header-copy">
            <h2 className="nr-work-title-corp">
              Selected Case Studies &amp; Proprietary Platforms
            </h2>
            <p className="nr-work-subtitle-corp">
              See how Neoriz builds tools for restaurant teams, retailers, learners and service businesses.
            </p>
          </div>
          <Link to="/work" className="nr-work-all-link">
            <span>View Full Portfolio</span>
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </div>

      <div className="nr-showcase-container-wrap">
        <ProjectShowcaseSlider title="" subtitle="" />
      </div>
    </section>
  );
}
