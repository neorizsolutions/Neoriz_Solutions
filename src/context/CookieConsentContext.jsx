/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState, useCallback } from "react";

export const CONSENT_VERSION = "2026.1";
export const CONSENT_EXPIRY_DAYS = 180;
const CONSENT_STORAGE_KEY = "neoriz_cookie_consent";
const CONSENT_COOKIE_NAME = "neoriz_consent";

const DEFAULT_PREFERENCES = {
  essential: true,
  functional: false,
  analytics: false,
  marketing: false
};

// Audit of actual cookies & browser storage used on Neoriz Solutions
export const COOKIE_AUDIT = [
  {
    name: "neoriz_consent / neoriz_cookie_consent",
    category: "Essential",
    provider: "Neoriz Solutions (First-party)",
    purpose: "Stores your cookie consent choices, consent version, and expiry timestamp.",
    retention: "180 days"
  },
  {
    name: "neoriz_theme",
    category: "Essential",
    provider: "Neoriz Solutions (First-party)",
    purpose: "Remembers your selected light or dark display mode when toggled.",
    retention: "Persistent (local browser storage)"
  },
  {
    name: "Vercel Edge / Security Headers",
    category: "Essential",
    provider: "Vercel Inc. (Hosting)",
    purpose: "Supports reliable page delivery, network routing, and abuse protection.",
    retention: "Session / Request"
  },
  {
    name: "Optional Analytics (Not active by default)",
    category: "Analytics",
    provider: "Google Analytics (Only if configured & consented)",
    purpose: "Measures aggregated page views and site performance when Analytics is enabled.",
    retention: "Up to 13 months (only when consented)"
  },
  {
    name: "Optional Marketing (None active)",
    category: "Marketing",
    provider: "None currently deployed",
    purpose: "Reserved for future campaign attribution; no advertising or retargeting pixels are active.",
    retention: "N/A"
  }
];

const CookieConsentContext = createContext(null);

function deleteCookieEverywhere(name) {
  if (typeof document === "undefined") return;
  const hostname = window.location.hostname;
  const domainParts = hostname.split(".");
  const domains = [undefined, hostname];
  if (domainParts.length >= 2) {
    domains.push("." + domainParts.slice(-2).join("."));
  }
  const paths = ["/", window.location.pathname];

  for (const domain of domains) {
    for (const path of paths) {
      const domainAttr = domain ? `; domain=${domain}` : "";
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=${path}${domainAttr}; SameSite=Lax`;
    }
  }
}

function purgeOptionalCookies() {
  if (typeof document === "undefined") return;
  const knownOptionalPrefixes = ["_ga", "_gid", "_gat", "_gcl", "_fbp", "_fbc", "AMP_TOKEN"];
  const allCookies = document.cookie ? document.cookie.split(";") : [];
  for (const rawCookie of allCookies) {
    const cookieName = rawCookie.split("=")[0]?.trim();
    if (!cookieName) continue;
    if (knownOptionalPrefixes.some((prefix) => cookieName === prefix || cookieName.startsWith(prefix))) {
      deleteCookieEverywhere(cookieName);
    }
  }

  // Disable GA if measurement ID is configured
  const gaId = import.meta.env.VITE_GA_MEASUREMENT_ID;
  if (gaId && typeof window !== "undefined") {
    window[`ga-disable-${gaId}`] = true;
  }

  // Remove any dynamically injected optional scripts
  const optionalScripts = document.querySelectorAll('script[data-consent-category="analytics"], script[data-consent-category="marketing"]');
  optionalScripts.forEach((script) => script.remove());
}

function loadOptionalAnalyticsIfConsented(preferences) {
  if (typeof window === "undefined" || typeof document === "undefined") return;
  const gaId = import.meta.env.VITE_GA_MEASUREMENT_ID;
  if (!gaId) return;

  if (!preferences.analytics) {
    window[`ga-disable-${gaId}`] = true;
    return;
  }

  window[`ga-disable-${gaId}`] = false;
  if (document.querySelector(`script[data-ga-id="${gaId}"]`)) return;

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
  script.setAttribute("data-consent-category", "analytics");
  script.setAttribute("data-ga-id", gaId);
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = window.gtag || gtag;
  window.gtag("js", new Date());
  window.gtag("config", gaId, { anonymize_ip: true });
}

function readStoredConsent() {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || parsed.version !== CONSENT_VERSION) return null;
    if (!parsed.expiresAt || Date.now() > parsed.expiresAt) {
      window.localStorage.removeItem(CONSENT_STORAGE_KEY);
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function CookieConsentProvider({ children }) {
  const [consentRecord, setConsentRecord] = useState(() => readStoredConsent());
  const [showBanner, setShowBanner] = useState(() => readStoredConsent() === null);
  const [showPreferences, setShowPreferences] = useState(false);

  const preferences = consentRecord?.preferences || DEFAULT_PREFERENCES;

  useEffect(() => {
    if (preferences.analytics) {
      loadOptionalAnalyticsIfConsented(preferences);
    } else {
      purgeOptionalCookies();
    }
  }, [preferences]);

  const persistConsent = useCallback((nextPrefs) => {
    const normalized = {
      essential: true,
      functional: Boolean(nextPrefs.functional),
      analytics: Boolean(nextPrefs.analytics),
      marketing: Boolean(nextPrefs.marketing)
    };
    const now = Date.now();
    const expiresAt = now + CONSENT_EXPIRY_DAYS * 24 * 60 * 60 * 1000;
    const record = {
      version: CONSENT_VERSION,
      updatedAt: new Date(now).toISOString(),
      expiresAt,
      preferences: normalized
    };

    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(record));
      const expiresUtc = new Date(expiresAt).toUTCString();
      const compactVal = encodeURIComponent(
        JSON.stringify({ v: CONSENT_VERSION, f: normalized.functional ? 1 : 0, a: normalized.analytics ? 1 : 0, m: normalized.marketing ? 1 : 0 })
      );
      document.cookie = `${CONSENT_COOKIE_NAME}=${compactVal}; expires=${expiresUtc}; path=/; SameSite=Lax`;
    } catch {
      // Ignore storage errors
    }

    if (!normalized.analytics && !normalized.marketing) {
      purgeOptionalCookies();
    } else {
      loadOptionalAnalyticsIfConsented(normalized);
    }

    setConsentRecord(record);
    setShowBanner(false);
    setShowPreferences(false);
  }, []);

  const acceptAll = useCallback(() => {
    persistConsent({ essential: true, functional: true, analytics: true, marketing: true });
  }, [persistConsent]);

  const rejectOptional = useCallback(() => {
    persistConsent({ essential: true, functional: false, analytics: false, marketing: false });
  }, [persistConsent]);

  const savePreferences = useCallback(
    (customPrefs) => {
      persistConsent({ ...customPrefs, essential: true });
    },
    [persistConsent]
  );

  const openPreferences = useCallback(() => {
    setShowPreferences(true);
  }, []);

  const closePreferences = useCallback(() => {
    setShowPreferences(false);
  }, []);

  return (
    <CookieConsentContext.Provider
      value={{
        consentRecord,
        preferences,
        hasConsented: consentRecord !== null,
        showBanner,
        showPreferences,
        acceptAll,
        rejectOptional,
        savePreferences,
        openPreferences,
        closePreferences
      }}
    >
      {children}
    </CookieConsentContext.Provider>
  );
}

export function useCookieConsent() {
  const ctx = useContext(CookieConsentContext);
  if (!ctx) {
    throw new Error("useCookieConsent must be used within CookieConsentProvider");
  }
  return ctx;
}
