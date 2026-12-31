import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  useCookieConsent,
  COOKIE_AUDIT,
  CONSENT_VERSION
} from "../context/CookieConsentContext";
import "./CookieConsent.css";

export default function CookieConsent() {
  const {
    consentRecord,
    preferences,
    showBanner,
    showPreferences,
    acceptAll,
    rejectOptional,
    savePreferences,
    openPreferences,
    closePreferences
  } = useCookieConsent();

  const [draft, setDraft] = useState(preferences);
  const bannerRef = useRef(null);

  // The consent notice wraps differently as the viewport and font size change.
  useLayoutEffect(() => {
    const banner = bannerRef.current;
    if (!banner) return;
    const root = document.documentElement;
    const measure = () => root.style.setProperty("--nr-cookie-height", banner.offsetHeight + "px");
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(banner);
    return () => {
      observer.disconnect();
      root.style.removeProperty("--nr-cookie-height");
    };
  }, [showBanner]);

  useEffect(() => {
    if (!showPreferences) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") closePreferences();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [showPreferences, closePreferences]);

  const handleOpenPreferences = () => {
    setDraft(preferences);
    openPreferences();
  };

  const currentStatusLabel = !consentRecord
    ? "Not set yet (Optional cookies disabled)"
    : preferences.analytics && preferences.functional && preferences.marketing
      ? "All Cookies Accepted"
      : !preferences.analytics && !preferences.functional && !preferences.marketing
        ? "Essential Only (Optional Rejected)"
        : "Custom Preferences Saved";

  return (
    <>
      {showBanner && (
        <aside
          ref={bannerRef}
          className="nr-cookie-banner"
          role="dialog"
          aria-live="polite"
          aria-label="Privacy and cookie consent"
        >
          <div className="nr-cookie-banner-inner">
            <div className="nr-cookie-banner-copy">
              <div className="nr-cookie-banner-title-row">
                <span className="nr-cookie-shield" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                </span>
                <h2 className="nr-cookie-banner-heading">Privacy &amp; Cookies</h2>
              </div>
              <p className="nr-cookie-banner-desc">
                We use essential cookies to keep our website working properly. With your permission, we also use optional cookies to understand how visitors use our website and improve their experience.{" "}
                <Link to="/cookie-policy" className="nr-cookie-learn-more">
                  Learn More
                </Link>
              </p>
            </div>

            <div className="nr-cookie-banner-actions">
              <button
                type="button"
                className="nr-cookie-btn nr-cookie-btn-equal nr-cookie-btn-reject"
                onClick={rejectOptional}
              >
                Reject Optional Cookies
              </button>
              <button
                type="button"
                className="nr-cookie-btn nr-cookie-btn-equal nr-cookie-btn-accept"
                onClick={acceptAll}
              >
                Accept All
              </button>
              <button
                type="button"
                className="nr-cookie-btn nr-cookie-btn-manage"
                onClick={handleOpenPreferences}
              >
                Manage Preferences
              </button>
            </div>
          </div>
        </aside>
      )}

      {showPreferences && (
        <div
          className="nr-cookie-modal-backdrop"
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) closePreferences();
          }}
        >
          <div
            className="nr-cookie-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="nr-cookie-modal-title"
          >
            <div className="nr-cookie-modal-header">
              <h2 id="nr-cookie-modal-title" className="nr-cookie-modal-title">
                Cookie Preferences
              </h2>
              <button
                type="button"
                className="nr-cookie-modal-close"
                onClick={closePreferences}
                aria-label="Close cookie preferences"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            <div className="nr-cookie-modal-body">
              <div className="nr-cookie-status-bar">
                <span>Current status:</span>
                <strong>{currentStatusLabel}</strong>
              </div>

              <div className="nr-cookie-categories">
                {/* Essential */}
                <div className="nr-cookie-cat-card">
                  <div className="nr-cookie-cat-head">
                    <div>
                      <h3>Essential Cookies</h3>
                      <p>Required for core navigation, security, form submissions, and saving your cookie consent choice.</p>
                    </div>
                    <span className="nr-cookie-always-on">Always enabled</span>
                  </div>
                </div>

                {/* Functional */}
                <label className="nr-cookie-cat-card nr-cookie-cat-interactive">
                  <div className="nr-cookie-cat-head">
                    <div>
                      <h3>Functional Cookies</h3>
                      <p>Remembers enhanced interface preferences to provide a more consistent experience.</p>
                    </div>
                    <input
                      type="checkbox"
                      className="nr-cookie-switch"
                      checked={draft.functional}
                      onChange={(e) => setDraft({ ...draft, functional: e.target.checked })}
                      aria-label="Toggle Functional Cookies"
                    />
                  </div>
                </label>

                {/* Analytics */}
                <label className="nr-cookie-cat-card nr-cookie-cat-interactive">
                  <div className="nr-cookie-cat-head">
                    <div>
                      <h3>Analytics Cookies</h3>
                      <p>Helps us understand aggregated page visits and performance. Disabled by default until consented.</p>
                    </div>
                    <input
                      type="checkbox"
                      className="nr-cookie-switch"
                      checked={draft.analytics}
                      onChange={(e) => setDraft({ ...draft, analytics: e.target.checked })}
                      aria-label="Toggle Analytics Cookies"
                    />
                  </div>
                </label>

                {/* Marketing */}
                <label className="nr-cookie-cat-card nr-cookie-cat-interactive">
                  <div className="nr-cookie-cat-head">
                    <div>
                      <h3>Marketing Cookies</h3>
                      <p>Currently no marketing or advertising trackers are deployed on Neoriz Solutions.</p>
                    </div>
                    <input
                      type="checkbox"
                      className="nr-cookie-switch"
                      checked={draft.marketing}
                      onChange={(e) => setDraft({ ...draft, marketing: e.target.checked })}
                      aria-label="Toggle Marketing Cookies"
                    />
                  </div>
                </label>
              </div>

              <div className="nr-cookie-audit-section">
                <h3>Cookie &amp; Storage Audit</h3>
                <div className="nr-cookie-audit-table-wrap">
                  <table className="nr-cookie-audit-table">
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Category</th>
                        <th>Provider</th>
                        <th>Purpose</th>
                        <th>Retention</th>
                      </tr>
                    </thead>
                    <tbody>
                      {COOKIE_AUDIT.map((item) => (
                        <tr key={item.name}>
                          <td><code>{item.name}</code></td>
                          <td>{item.category}</td>
                          <td>{item.provider}</td>
                          <td>{item.purpose}</td>
                          <td>{item.retention}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="nr-cookie-audit-note">
                  Job applications and contact forms work fully even when all optional cookies are rejected. Read our{" "}
                  <Link to="/cookie-policy" onClick={closePreferences}>
                    Cookie Policy
                  </Link>{" "}
                  for full details.
                </p>
                <p className="nr-cookie-audit-note">
                  Consent version {CONSENT_VERSION}
                </p>
              </div>
            </div>

            <div className="nr-cookie-modal-footer">
              <button
                type="button"
                className="nr-cookie-btn nr-cookie-btn-equal nr-cookie-btn-reject"
                onClick={rejectOptional}
              >
                Reject Optional Cookies
              </button>
              <button
                type="button"
                className="nr-cookie-btn nr-cookie-btn-equal nr-cookie-btn-accept"
                onClick={acceptAll}
              >
                Accept All
              </button>
              <button
                type="button"
                className="nr-cookie-btn nr-cookie-btn-save"
                onClick={() => savePreferences(draft)}
              >
                Save Preferences
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
