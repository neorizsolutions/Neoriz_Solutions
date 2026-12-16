import { lazy, Suspense } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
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
const NotFound = lazy(() => import("./pages/NotFound"));
import ErrorBoundary from "./components/ErrorBoundary";

export default function App() {
  return (
    <ErrorBoundary>
      <Router>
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
          <Route path="/cookie-policy" element={<CookiePolicy />} />
          
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        </Suspense>
      </Router>
    </ErrorBoundary>
  );
}

function ProductRedirect() {
  const currentPath = window.location.pathname;
  const newPath = currentPath.replace("/product/", "/project/");
  return <Navigate to={newPath} replace />;
}
