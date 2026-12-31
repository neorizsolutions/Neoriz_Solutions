import { lazy, Suspense } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./context/ThemeContext";
import { CookieConsentProvider } from "./context/CookieConsentContext";
import CookieConsent from "./components/CookieConsent";
import ScrollToTopButton from "./components/ScrollToTopButton";
import Preloader from "./components/Preloader";

const OffersPage = lazy(() => import("./pages/OffersPage"));
const CaseStudy = lazy(() => import("./pages/CaseStudy"));
const ContactPage = lazy(() => import("./pages/ContactPage"));
const AboutPage = lazy(() => import("./pages/AboutPage"));
const ProcessPage = lazy(() => import("./pages/ProcessPage"));
const WorkPage = lazy(() => import("./pages/WorkPage"));
const CareersPage = lazy(() => import("./pages/CareersPage"));
const JobDetailPage = lazy(() => import("./pages/JobDetailPage"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const TermsOfUse = lazy(() => import("./pages/TermsOfUse"));
const CookiePolicy = lazy(() => import("./pages/CookiePolicy"));
const ApplicantPrivacyNotice = lazy(() => import("./pages/ApplicantPrivacyNotice"));
const NotFound = lazy(() => import("./pages/NotFound"));

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <CookieConsentProvider>
          <Router>
            <Preloader />
            <Suspense fallback={<div role="status" aria-label="Loading page" style={{ minHeight: "100vh" }} />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/offers" element={<OffersPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/solutions" element={<Navigate to="/#services" replace />} />
                <Route path="/services" element={<Navigate to="/#services" replace />} />
                <Route path="/process" element={<ProcessPage />} />
                <Route path="/work" element={<WorkPage />} />
                <Route path="/careers" element={<CareersPage />} />
                <Route path="/careers/:slug" element={<JobDetailPage />} />

                {/* Canonical Case Study Route */}
                <Route path="/project/:slug" element={<CaseStudy />} />

                {/* Backward compatibility: redirect /product/:slug to /project/:slug */}
                <Route path="/product/:slug" element={<ProductRedirect />} />

                {/* Legal Pages */}
                <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                <Route path="/terms-of-use" element={<TermsOfUse />} />
                <Route path="/terms-and-conditions" element={<TermsOfUse />} />
                <Route path="/cookie-policy" element={<CookiePolicy />} />
                <Route path="/applicant-privacy-notice" element={<ApplicantPrivacyNotice />} />

                <Route path="/contact" element={<ContactPage />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
            <CookieConsent />
            <ScrollToTopButton />
          </Router>
        </CookieConsentProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

function ProductRedirect() {
  const currentPath = window.location.pathname;
  const newPath = currentPath.replace("/product/", "/project/");
  return <Navigate to={newPath} replace />;
}
