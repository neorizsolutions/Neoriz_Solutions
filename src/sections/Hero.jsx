import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  const headlineLines = [
    { text: "WE BUILD WHAT", muted: false },
    { text: "MOVES BUSINESS", muted: false },
    { text: "FORWARD.", muted: true }
  ];

  const tickerItems = [
    "WEB PLATFORMS",
    "MOBILE APPS",
    "CUSTOM SOFTWARE",
    "AUTOMATION",
    "CLOUD SYSTEMS"
  ];

  const containerVariants = {
    hidden: { opacity: 1 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.1,
        delayChildren: shouldReduceMotion ? 0 : 0.05
      }
    }
  };

  const lineVariants = {
    hidden: {
      y: shouldReduceMotion ? 0 : "105%",
      opacity: shouldReduceMotion ? 1 : 0
    },
    show: {
      y: 0,
      opacity: 1,
      transition: {
        duration: shouldReduceMotion ? 0.01 : 0.75,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  const fadeUpVariants = {
    hidden: {
      y: shouldReduceMotion ? 0 : 18,
      opacity: shouldReduceMotion ? 1 : 0
    },
    show: {
      y: 0,
      opacity: 1,
      transition: {
        duration: shouldReduceMotion ? 0.01 : 0.65,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  return (
    <section className="hero-white hero-landscape" id="hero">
      <div className="hero-landscape-bg" aria-hidden="true">
        <div className="hero-landscape-grid hero-grid-animated" />
        <div className="hero-landscape-glow hero-landscape-glow-1" />
        <div className="hero-landscape-glow hero-landscape-glow-2" />
      </div>

      <div className="container hero-container-white hero-landscape-grid-wrap">
        <motion.div
          className="hero-content-white hero-content-landscape"
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          <motion.div variants={fadeUpVariants} className="hero-eyebrow-pill">
            <span className="hero-eyebrow-dot" aria-hidden="true" />
            <span>Digital Engineering Studio &middot; Websites, Apps &amp; Platforms</span>
          </motion.div>

          <h1 className="hero-headline-white hero-headline-landscape" aria-label="WE BUILD WHAT MOVES BUSINESS FORWARD.">
            {headlineLines.map((line) => (
              <span key={line.text} className="hero-headline-line-wrapper">
                <motion.span
                  variants={lineVariants}
                  className={`hero-headline-line${line.muted ? " hero-headline-mono-accent" : ""}`}
                >
                  {line.text}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p variants={fadeUpVariants} className="hero-desc-white hero-desc-landscape">
            Neoriz Solutions creates thoughtful digital products, brands, platforms and experiences designed for real business growth.
          </motion.p>

          <motion.div variants={fadeUpVariants} className="hero-actions-white hero-actions-landscape">
            <Link to="/contact" className="btn-primary-white hero-btn-mono-primary">
              Start a Project
            </Link>
            <Link to="/work" className="btn-secondary-white hero-btn-mono-secondary">
              Explore Our Work
            </Link>
            <a
              href="#services"
              className="btn-tertiary-white hero-btn-mono-tertiary"
              onClick={(e) => {
                e.preventDefault();
                const el = document.getElementById("services");
                if (el) {
                  el.scrollIntoView({ behavior: "smooth" });
                  window.history.pushState(null, "", "#services");
                }
              }}
            >
              Explore Our Services
            </a>
          </motion.div>
        </motion.div>

        {/* Landscape Animated Monochrome Visual Panel */}
        <motion.div
          className="hero-visual-panel"
          aria-hidden="true"
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: shouldReduceMotion ? 0.01 : 0.85, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Orbiting monochrome rings behind stage */}
          <motion.svg
            className="hero-orbit-rings"
            viewBox="0 0 440 440"
            fill="none"
            animate={shouldReduceMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
          >
            <circle cx="220" cy="220" r="205" className="hero-orbit-ring" strokeDasharray="6 10" />
            <circle cx="220" cy="220" r="155" className="hero-orbit-ring hero-orbit-ring-inner" strokeDasharray="3 8" />
          </motion.svg>

          <motion.div
            className="hero-stage-card"
            animate={shouldReduceMotion ? undefined : { y: [0, -5, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="hero-stage-scanline" />

            <div className="hero-stage-header">
              <div className="hero-stage-dots">
                <span />
                <span />
                <span />
              </div>
              <span className="hero-stage-label">NEORIZ &middot; SYSTEMS</span>
            </div>

            <div className="hero-stage-chart">
              <svg viewBox="0 0 360 150" fill="none" className="hero-stage-svg">
                <defs>
                  <linearGradient id="heroMonoAreaGrad" x1="0" y1="15" x2="0" y2="150" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="currentColor" stopOpacity="0.16" />
                    <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
                  </linearGradient>
                </defs>

                <line x1="0" y1="35" x2="360" y2="35" className="hero-chart-gridline" />
                <line x1="0" y1="75" x2="360" y2="75" className="hero-chart-gridline" />
                <line x1="0" y1="115" x2="360" y2="115" className="hero-chart-gridline" />

                <motion.path
                  d="M 10 128 C 65 122, 95 88, 145 92 C 195 96, 225 48, 275 44 C 310 41, 330 24, 350 18 L 350 148 L 10 148 Z"
                  fill="url(#heroMonoAreaGrad)"
                  initial={{ opacity: shouldReduceMotion ? 1 : 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.9, delay: 0.4 }}
                />

                <motion.path
                  d="M 10 128 C 65 122, 95 88, 145 92 C 195 96, 225 48, 275 44 C 310 41, 330 24, 350 18"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  initial={{ pathLength: shouldReduceMotion ? 1 : 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: shouldReduceMotion ? 0.01 : 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                />

                {/* Traveling signal pulse along the curve */}
                {!shouldReduceMotion && (
                  <motion.path
                    d="M 10 128 C 65 122, 95 88, 145 92 C 195 96, 225 48, 275 44 C 310 41, 330 24, 350 18"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeDasharray="24 380"
                    initial={{ strokeDashoffset: 404 }}
                    animate={{ strokeDashoffset: 0 }}
                    transition={{ duration: 2.8, repeat: Infinity, ease: "linear", delay: 1.2 }}
                    style={{ opacity: 0.65 }}
                  />
                )}

                <motion.circle
                  cx="350"
                  cy="18"
                  r="5"
                  fill="currentColor"
                  initial={{ scale: shouldReduceMotion ? 1 : 0 }}
                  animate={shouldReduceMotion ? { scale: 1 } : { scale: [1, 1.4, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 1.1 }}
                />
              </svg>
            </div>

            {/* Live Monochrome Ticker inside Stage Card */}
            <div className="hero-stage-ticker">
              <div className="hero-stage-ticker-track">
                {[...tickerItems, ...tickerItems].map((item, idx) => (
                  <span key={`${item}-${idx}`} className="hero-stage-ticker-item">
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="hero-stage-metrics">
              <div className="hero-stage-metric">
                <span className="hero-metric-val">Web &amp; SaaS</span>
                <span className="hero-metric-sub">Custom Platforms</span>
              </div>
              <div className="hero-stage-metric">
                <span className="hero-metric-val">Mobile</span>
                <span className="hero-metric-sub">iOS &amp; Android</span>
              </div>
              <div className="hero-stage-metric">
                <span className="hero-metric-val">Automation</span>
                <span className="hero-metric-sub">Workflows &amp; AI</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="hero-float-chip hero-float-chip-top"
            animate={shouldReduceMotion ? undefined : { y: [0, -9, 0], x: [0, 4, 0] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
          >
            <span className="hero-chip-dot" />
            <span>Production-Ready Architecture</span>
          </motion.div>

          <motion.div
            className="hero-float-chip hero-float-chip-bottom"
            animate={shouldReduceMotion ? undefined : { y: [0, 9, 0], x: [0, -4, 0] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          >
            <span className="hero-chip-accent">&lt;/&gt;</span>
            <span>End-to-End Engineering</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
