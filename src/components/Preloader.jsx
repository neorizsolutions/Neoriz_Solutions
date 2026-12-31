import { useLayoutEffect, useState } from "react";
import logo from "../assets/brand/neoriz-logo-horizontal.svg";
import logoDark from "../assets/brand/neoriz-logo-horizontal-dark.svg";
import { useTheme } from "../context/ThemeContext";

const PRELOADER_STORAGE_KEY = "neoriz_preloader_seen";

function shouldDisplayPreloader() {
  if (typeof window === "undefined") return false;
  try {
    if (window.sessionStorage.getItem(PRELOADER_STORAGE_KEY) === "1") {
      return false;
    }
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

export default function Preloader() {
  const { isDark } = useTheme();
  const [visible, setVisible] = useState(shouldDisplayPreloader);
  const [fading, setFading] = useState(false);

  useLayoutEffect(() => {
    if (!visible) return;

    // Start the exit timer after the fade commits, even on a slow first paint.
    if (fading) {
      const timer = window.setTimeout(() => setVisible(false), 400);
      return () => window.clearTimeout(timer);
    }

    try {
      window.sessionStorage.setItem(PRELOADER_STORAGE_KEY, "1");
    } catch {
      // Storage can be disabled in privacy mode.
    }

    const timer = window.setTimeout(() => setFading(true), 760);
    return () => window.clearTimeout(timer);
  }, [visible, fading]);

  if (!visible) return null;

  return (
    <div
      className={`nr-preloader ${fading ? "nr-preloader--fading" : ""}`}
      role="status"
      aria-live="polite"
      aria-label="Loading Neoriz Solutions"
    >
      <div className="nr-preloader-inner">
        <img
          src={isDark ? logoDark : logo}
          alt="Neoriz Solutions"
          className="nr-preloader-logo"
          width="196"
          height="56"
        />

        <div className="nr-preloader-track" aria-hidden="true">
          <div className="nr-preloader-line" />
        </div>

        <span className="nr-preloader-caption">Enterprise Digital Engineering</span>
      </div>
    </div>
  );
}
