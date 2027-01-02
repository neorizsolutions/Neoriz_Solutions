import { useLayoutEffect, useState } from "react";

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
  const [visible, setVisible] = useState(shouldDisplayPreloader);

  useLayoutEffect(() => {
    if (!visible) return;

    try {
      window.sessionStorage.setItem(PRELOADER_STORAGE_KEY, "1");
    } catch {
      // Storage can be disabled in privacy mode.
    }

    // Start the fallback at first paint so a slow mount doesn't cut off the fade.
    let timer;
    const frame = window.requestAnimationFrame(() => {
      timer = window.setTimeout(() => setVisible(false), 1200);
    });
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      className="nr-preloader"
      role="status"
      aria-label="Loading Neoriz Solutions"
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget) setVisible(false);
      }}
    >
      {/* Inline neoriz-logo-symbol.svg so the two halves can move independently. */}
      <svg className="nr-preloader-logo" viewBox="0 0 100 142" aria-hidden="true">
        <polygon points="95,98 95,21 71,5 71,69 5,25 5,38" fill="var(--nr-teal)" />
        <polygon points="5,44 5,121 29,137 29,73 95,117 95,104" fill="var(--nr-blue)" />
      </svg>
    </div>
  );
}
