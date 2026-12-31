import { Link } from "react-router-dom";
export default function ProjectShowcaseContent({ project }) {
return (<>
{/* Meta row: Industry / Scope only */}
                {project.industry && (
                  <div className="nr-showcase-meta-row">
                    <span className="nr-showcase-meta-industry">
                      {project.industry}
                    </span>
                  </div>
                )}

                {/* Project Title */}
                <h3 className="nr-showcase-project-title">
                  <Link to={`/project/${project.slug}`}>
                    {project.name}
                  </Link>
                </h3>

                {/* Project Tagline or Concise Overview */}
                <p className="nr-showcase-project-desc">
                  {project.tagline || project.description}
                </p>

                {/* Capability & Tech Highlights */}
                {project.techStack && project.techStack.length > 0 && (
                  <div className="nr-showcase-tags-wrap" aria-label="Project capabilities">
                    {project.techStack.slice(0, 4).map((tech, i) => (
                      <span key={i} className="nr-showcase-tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                )}

                {/* Action Links */}
                <div className="nr-showcase-actions-row">
                  <Link
                    to={`/project/${project.slug}`}
                    className="nr-showcase-cta-primary"
                    aria-label={`View Case Study for ${project.name}`}
                  >
                    <span>View Case Study</span>
                    <span className="nr-showcase-arrow" aria-hidden="true">→</span>
                  </Link>

                  {project.website && project.website !== "#" && (
                    <a
                      href={project.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="nr-showcase-cta-secondary"
                      aria-label={`${project.ctaLabel || "Live Demo"} for ${project.name} (opens in a new tab)`}
                    >
                      <span>{project.ctaLabel || "Live Demo"}</span>
                      <span className="nr-showcase-ext" aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
</>);
}
