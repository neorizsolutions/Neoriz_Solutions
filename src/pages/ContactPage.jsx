import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "../components/Navbar";
import MobileMenu from "../components/MobileMenu";
import CustomCursor from "../components/CustomCursor";
import MagneticButton from "../components/MagneticButton";
import { servicesData } from "../data/portfolioData";

import useSEO from "../hooks/useSEO";

export default function ContactPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const isDiscovery = params.get("type") === "discovery";
  const preselectedService = params.get("service") || "";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    projectType: isDiscovery ? "Discovery Call / Consultation" : preselectedService,
    budget: "",
    timeline: "",
    message: "",
    bot_field: ""
  });
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  useSEO({
    title: "Contact Us | Start a Project | Neoriz Solutions",
    description: "Ready to build something? Contact Neoriz Solutions to discuss your project requirements, custom software needs, or digital platform goals.",
    url: "https://neorizsolutions.com/contact"
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
    if (submitError) setSubmitError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Please enter your name.";
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = "Please enter a valid email address.";
    if (!formData.message.trim()) newErrors.message = "Please tell us about your project.";
    if (!privacyAccepted) newErrors.privacy = "Please acknowledge our Privacy Policy to submit your enquiry.";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      const data = await response.json();
      
      if (!response.ok || !data.success) {
        throw new Error(data.message || "We couldn't send your inquiry right now. Please try again or email us directly at support@neorizsolutions.com.");
      }
      
      setIsSubmitted(true);
    } catch (err) {
      setSubmitError(err.message || "We couldn't send your inquiry right now. Please try again or email us directly at support@neorizsolutions.com.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputStyle = (error) => ({
    width: "100%",
    padding: "16px 20px",
    border: error ? "1px solid #FF3333" : "1px solid #EAEAEA",
    borderRadius: "12px",
    background: "var(--nr-surface-elevated, #FFFFFF)",
    fontSize: "1rem",
    outline: "none",
    transition: "all 0.3s ease",
    fontFamily: "var(--font-primary)",
    color: "var(--nr-heading-color, var(--nr-deep-navy))"
  });

  const labelStyle = {
    fontSize: "0.75rem",
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: "0.05em",
    color: "var(--nr-text-muted, var(--nr-medium-gray))",
    marginBottom: "8px",
    display: "block"
  };

  return (
    <>
      <CustomCursor />
      <Navbar onToggleMenu={() => setIsMenuOpen(!isMenuOpen)} isMenuOpen={isMenuOpen} />
      <MobileMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.6 }}
        style={{ background: "var(--nr-surface, #FFFFFF)", color: "var(--nr-text-color, #000000)", minHeight: "100vh", paddingTop: "115px", paddingBottom: "80px" }}
        className="bg-grid-pattern bg-radial-gradient"
      >
        <div className="container">
          
          <div className="grid-system grid-2-col" style={{ marginTop: "16px" }}>
            
            {/* Left Column: Details */}
            <div>
              <div style={{ color: "var(--nr-blue)", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "24px", fontSize: "0.875rem" }}>
                Start a Conversation
              </div>
              <h1 className="section-title" style={{ fontFamily: "var(--nr-font-display)", fontSize: "clamp(2.5rem, 5vw, 4rem)", letterSpacing: "-0.04em", marginBottom: "32px", lineHeight: "1.1", color: "var(--nr-heading-color, var(--nr-deep-navy))" }}>
                WHAT ARE YOU<br />READY TO BUILD?
              </h1>
              <p className="section-description" style={{ color: "var(--nr-text-muted, var(--nr-medium-gray))", fontSize: "1.25rem", lineHeight: 1.6, marginBottom: "60px", maxWidth: "480px" }}>
                Whether you have a clear plan or just the beginning of an idea, NEORIZ can help turn it into an engineered digital solution. Let's discuss your objectives.
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: "40px" }}>
                <div style={{ display: "flex", alignItems: "start", gap: "20px" }}>
                  <div style={{ width: "40px", height: "40px", borderRadius: "50%", background: "var(--nr-surface-alt, var(--nr-soft-white))", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--nr-blue)" }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                  </div>
                  <div>
                    <div style={{ fontSize: "0.75rem", fontWeight: "700", textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--nr-text-muted, var(--nr-medium-gray))", marginBottom: "4px" }}>Email Inquiry</div>
                    <a href="mailto:hello@neorizsolutions.com" style={{ fontSize: "1.25rem", fontWeight: "500", color: "var(--nr-heading-color, var(--nr-deep-navy))", textDecoration: "none" }}>hello@neorizsolutions.com</a>
                  </div>
                </div>

                <div style={{ display: "flex", alignItems: "start", gap: "20px" }}>
                  <div style={{ width: "40px", height: "40px", borderRadius: "50%", background: "var(--nr-surface-alt, var(--nr-soft-white))", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--nr-blue)" }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                  </div>
                  <div>
                    <div style={{ fontSize: "0.75rem", fontWeight: "700", textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--nr-text-muted, var(--nr-medium-gray))", marginBottom: "4px" }}>WhatsApp / Direct</div>
                    <a href="https://wa.me/919447261739" target="_blank" rel="noopener noreferrer" style={{ fontSize: "1.25rem", fontWeight: "500", color: "var(--nr-heading-color, var(--nr-deep-navy))", textDecoration: "none" }}>+91 9447261739</a>
                  </div>
                </div>

                <div style={{ display: "flex", alignItems: "start", gap: "20px" }}>
                  <div style={{ width: "40px", height: "40px", borderRadius: "50%", background: "var(--nr-surface-alt, var(--nr-soft-white))", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--nr-blue)" }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                  </div>
                  <div>
                    <div style={{ fontSize: "0.75rem", fontWeight: "700", textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--nr-text-muted, var(--nr-medium-gray))", marginBottom: "4px" }}>Headquarters</div>
                    <div style={{ fontSize: "1.25rem", fontWeight: "500", color: "var(--nr-heading-color, var(--nr-deep-navy))" }}>Kochi / Infopark, Kerala, India</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Form */}
            <div id="contact-form-card" style={{ background: "var(--nr-surface-elevated, var(--nr-white))", border: "1px solid var(--nr-border-color, var(--nr-light-gray))", borderRadius: "24px", padding: "48px", boxShadow: "var(--nr-shadow-xl)", scrollMarginTop: "110px" }}>
              
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.div
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                  >
                    <h2 style={{ fontSize: "1.5rem", fontWeight: 700, color: "var(--nr-heading-color, var(--nr-deep-navy))", marginBottom: "32px", letterSpacing: "-0.02em" }}>Project Inquiry</h2>
                    
                    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "24px" }} noValidate>
                      
                      {/* Honeypot Spam Protection */}
                      <input 
                        type="text" 
                        name="bot_field" 
                        value={formData.bot_field} 
                        onChange={handleChange} 
                        style={{ display: "none" }} 
                        tabIndex="-1" 
                        autoComplete="off" 
                      />

                      <div style={{ display: "flex", gap: "24px", flexWrap: "wrap" }}>
                        <div style={{ flex: "1 1 200px" }}>
                          <label htmlFor="contact_name" style={labelStyle}>Name *</label>
                          <input 
                            id="contact_name"
                            type="text" 
                            name="name" 
                            value={formData.name}
                            onChange={handleChange}
                            style={inputStyle(errors.name)}
                            placeholder="Full name"
                            onFocus={(e) => e.target.style.borderColor = "var(--nr-deep-navy)"}
                            onBlur={(e) => e.target.style.borderColor = errors.name ? "#FF3333" : "#EAEAEA"}
                            disabled={isSubmitting}
                            aria-invalid={errors.name ? "true" : "false"}
                            aria-describedby={errors.name ? "name-error" : undefined}
                          />
                          {errors.name && <span id="name-error" style={{ fontSize: "0.75rem", color: "#FF3333", marginTop: "6px", display: "block" }}>{errors.name}</span>}
                        </div>
                        
                        <div style={{ flex: "1 1 200px" }}>
                          <label htmlFor="contact_email" style={labelStyle}>Email *</label>
                          <input 
                            id="contact_email"
                            type="email" 
                            name="email" 
                            value={formData.email}
                            onChange={handleChange}
                            style={inputStyle(errors.email)}
                            placeholder="Email address"
                            onFocus={(e) => e.target.style.borderColor = "var(--nr-deep-navy)"}
                            onBlur={(e) => e.target.style.borderColor = errors.email ? "#FF3333" : "#EAEAEA"}
                            disabled={isSubmitting}
                            aria-invalid={errors.email ? "true" : "false"}
                            aria-describedby={errors.email ? "email-error" : undefined}
                          />
                          {errors.email && <span id="email-error" style={{ fontSize: "0.75rem", color: "#FF3333", marginTop: "6px", display: "block" }}>{errors.email}</span>}
                        </div>
                      </div>

                      <div>
                        <label htmlFor="contact_company" style={labelStyle}>Company / Organization (Optional)</label>
                        <input 
                          id="contact_company"
                          type="text" 
                          name="company" 
                          value={formData.company}
                          onChange={handleChange}
                          style={inputStyle(false)}
                          placeholder="Your company name"
                          onFocus={(e) => e.target.style.borderColor = "var(--nr-deep-navy)"}
                          onBlur={(e) => e.target.style.borderColor = "#EAEAEA"}
                          disabled={isSubmitting}
                        />
                      </div>

                      <div style={{ display: "flex", gap: "24px", flexWrap: "wrap" }}>
                        <div style={{ flex: "1 1 200px" }}>
                          <label htmlFor="contact_projectType" style={labelStyle}>Project Type</label>
                          <select
                            id="contact_projectType"
                            name="projectType"
                            value={formData.projectType}
                            onChange={handleChange}
                            style={{ ...inputStyle(false), appearance: "none", cursor: "pointer" }}
                            onFocus={(e) => e.target.style.borderColor = "var(--nr-deep-navy)"}
                            onBlur={(e) => e.target.style.borderColor = "#EAEAEA"}
                            disabled={isSubmitting}
                          >
                            <option value="">Select a service or enquiry type...</option>
                            <option value="Project Enquiry">Project Enquiry</option>
                            <option value="Discovery Call / Consultation">Discovery Call / Consultation</option>
                            <option value="Website Development">Website Development</option>
                            <option value="Mobile Application Development">Mobile Application Development</option>
                            <option value="Custom Software Development">Custom Software Development</option>
                            <option value="Digital Marketing">Digital Marketing</option>
                            <option value="Branding and Graphic Design">Branding and Graphic Design</option>
                            <option value="UI/UX Design">UI/UX Design</option>
                            <option value="Business Automation">Business Automation</option>
                            <option value="Other">Other</option>
                          </select>
                        </div>

                        <div style={{ flex: "1 1 200px" }}>
                          <label htmlFor="contact_budget" style={labelStyle}>Estimated Budget (Optional)</label>
                          <select
                            id="contact_budget"
                            name="budget"
                            value={formData.budget}
                            onChange={handleChange}
                            style={{ ...inputStyle(false), appearance: "none", cursor: "pointer" }}
                            onFocus={(e) => e.target.style.borderColor = "var(--nr-deep-navy)"}
                            onBlur={(e) => e.target.style.borderColor = "#EAEAEA"}
                            disabled={isSubmitting}
                          >
                            <option value="">Select range...</option>
                            <option value="Under ₹50,000">Under ₹50,000</option>
                            <option value="₹50,000 - ₹1 Lakh">₹50,000 – ₹1 Lakh</option>
                            <option value="₹1 Lakh - ₹3 Lakhs">₹1 Lakh – ₹3 Lakhs</option>
                            <option value="₹3 Lakhs - ₹5 Lakhs">₹3 Lakhs – ₹5 Lakhs</option>
                            <option value="₹5 Lakhs - ₹10 Lakhs">₹5 Lakhs – ₹10 Lakhs</option>
                            <option value="₹10 Lakhs+">₹10 Lakhs+</option>
                            <option value="To be discussed">To be discussed</option>
                          </select>
                        </div>
                      </div>

                      {(() => {
                        const selectedService = servicesData.find(
                          (s) => s.name === formData.projectType
                        );
                        if (!selectedService) return null;
                        return (
                          <div
                            aria-live="polite"
                            style={{
                              padding: "18px 20px",
                              borderRadius: "14px",
                              background: "var(--nr-surface-alt, var(--nr-soft-white))",
                              border: "1px solid var(--nr-border-color, var(--nr-light-gray))",
                              display: "flex",
                              flexDirection: "column",
                              gap: "8px"
                            }}
                          >
                            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>
                              <span style={{ fontSize: "0.72rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--nr-blue)" }}>
                                Service Overview
                              </span>
                              <span style={{ fontSize: "0.78rem", fontWeight: 600, color: "var(--nr-heading-color, var(--nr-deep-navy))" }}>
                                {selectedService.name}
                              </span>
                            </div>
                            <p style={{ margin: 0, fontSize: "0.9rem", lineHeight: 1.55, color: "var(--nr-text-color, var(--nr-dark-navy))" }}>
                              {selectedService.description}
                            </p>
                            <div style={{ fontSize: "0.82rem", lineHeight: 1.5, color: "var(--nr-text-muted, var(--nr-medium-gray))" }}>
                              <strong style={{ color: "var(--nr-heading-color, var(--nr-deep-navy))" }}>Benefits:</strong> {selectedService.benefits}
                            </div>
                            <div style={{ fontSize: "0.82rem", lineHeight: 1.5, color: "var(--nr-text-muted, var(--nr-medium-gray))" }}>
                              <strong style={{ color: "var(--nr-heading-color, var(--nr-deep-navy))" }}>Suitable for:</strong> {selectedService.suitableFor}
                            </div>
                          </div>
                        );
                      })()}

                      <div>
                        <label htmlFor="contact_message" style={labelStyle}>Project Details *</label>
                        <textarea 
                          id="contact_message"
                          name="message" 
                          value={formData.message}
                          onChange={handleChange}
                          rows="4"
                          style={{ ...inputStyle(errors.message), resize: "vertical" }}
                          placeholder="Tell us about your goals, features, and timeline..."
                          onFocus={(e) => e.target.style.borderColor = "var(--nr-deep-navy)"}
                          onBlur={(e) => e.target.style.borderColor = errors.message ? "#FF3333" : "#EAEAEA"}
                          disabled={isSubmitting}
                          aria-invalid={errors.message ? "true" : "false"}
                          aria-describedby={errors.message ? "message-error" : undefined}
                        />
                        {errors.message && <span id="message-error" style={{ fontSize: "0.75rem", color: "#FF3333", marginTop: "6px", display: "block" }}>{errors.message}</span>}
                      </div>

                      <div>
                        <label style={{ display: "flex", alignItems: "flex-start", gap: "10px", fontSize: "0.875rem", color: "var(--nr-text-muted, var(--nr-medium-gray))", cursor: "pointer", lineHeight: 1.5 }}>
                          <input
                            type="checkbox"
                            checked={privacyAccepted}
                            onChange={(e) => {
                              setPrivacyAccepted(e.target.checked);
                              if (errors.privacy) setErrors({ ...errors, privacy: "" });
                            }}
                            style={{ marginTop: "3px", width: "16px", height: "16px", flexShrink: 0 }}
                            disabled={isSubmitting}
                          />
                          <span>
                            I agree to Neoriz Solutions processing my enquiry details in accordance with the{" "}
                            <a href="/privacy-policy" style={{ color: "var(--nr-blue)", textDecoration: "underline" }}>Privacy Policy</a>. *
                          </span>
                        </label>
                        {errors.privacy && <span style={{ fontSize: "0.75rem", color: "#FF3333", marginTop: "6px", display: "block" }}>{errors.privacy}</span>}
                      </div>

                      {submitError && (
                        <div aria-live="polite" style={{ padding: "16px", background: "#FFEBEB", border: "1px solid #FF3333", borderRadius: "8px", color: "#D10000", fontSize: "0.875rem", lineHeight: 1.5 }}>
                          {submitError}
                        </div>
                      )}

                      <div style={{ marginTop: "16px" }}>
                        <MagneticButton disabled={isSubmitting}>
                          <button 
                            type="submit" 
                            disabled={isSubmitting}
                            style={{ 
                              width: "100%", 
                              background: isSubmitting ? "var(--nr-text-muted, var(--nr-medium-gray))" : "var(--nr-blue)", 
                              color: "var(--nr-white)", 
                              padding: "12px 28px", 
                              borderRadius: "var(--nr-radius-full)", 
                              fontWeight: 600, 
                              fontSize: "0.875rem",
                              letterSpacing: "0.02em",
                              border: "none",
                              cursor: isSubmitting ? "not-allowed" : "pointer",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)"
                            }}
                          >
                            {isSubmitting ? (
                              <>
                                <svg className="spinner" viewBox="0 0 50 50" style={{ width: "20px", height: "20px", animation: "rotate 2s linear infinite" }}>
                                  <circle cx="25" cy="25" r="20" fill="none" strokeWidth="4" stroke="#ffffff" strokeLinecap="round" strokeDasharray="90, 150" style={{ animation: "dash 1.5s ease-in-out infinite" }}></circle>
                                </svg>
                                Sending...
                              </>
                            ) : (
                              "Submit Inquiry"
                            )}
                          </button>
                        </MagneticButton>
                      </div>

                    </form>
                  </motion.div>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6 }}
                    style={{ textAlign: "center", padding: "60px 0" }}
                  >
                    <div aria-live="polite">
                      <div style={{ width: "80px", height: "80px", background: "var(--nr-blue)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 32px" }}>
                        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                      </div>
                      <h2 style={{ fontSize: "2rem", fontWeight: 700, color: "var(--nr-heading-color, var(--nr-deep-navy))", marginBottom: "16px", letterSpacing: "-0.02em" }}>
                        MESSAGE RECEIVED.
                      </h2>
                      <p style={{ color: "var(--nr-text-muted, var(--nr-medium-gray))", fontSize: "1.125rem", lineHeight: 1.6, marginBottom: "40px" }}>
                        Thank you &mdash; your inquiry has been sent successfully. We will review your message and get back to you as soon as possible.
                      </p>
                    </div>
                    <MagneticButton>
                      <button 
                        onClick={() => {
                          setIsSubmitted(false);
                          setFormData({ name: "", email: "", company: "", projectType: "", budget: "", timeline: "", message: "" });
                        }}
                        style={{ background: "transparent", border: "1px solid var(--nr-border-strong, var(--nr-deep-navy))", color: "var(--nr-heading-color, var(--nr-deep-navy))", padding: "12px 28px", borderRadius: "var(--nr-radius-full)", fontWeight: 600, cursor: "pointer", fontSize: "0.875rem", letterSpacing: "0.02em" }}
                      >
                        Send Another Inquiry
                      </button>
                    </MagneticButton>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>

          {/* Services Explanation Section */}
          <section
            aria-label="Services Explanation"
            style={{
              marginTop: "96px",
              paddingTop: "64px",
              borderTop: "1px solid var(--nr-border-color, var(--nr-light-gray))"
            }}
          >
            <div style={{ maxWidth: "680px", marginBottom: "40px" }}>
              <div style={{ color: "var(--nr-blue)", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: "12px", fontSize: "0.78rem" }}>
                What We Deliver
              </div>
              <h2 style={{ fontFamily: "var(--nr-font-display)", fontSize: "clamp(1.75rem, 3vw, 2.5rem)", fontWeight: 700, color: "var(--nr-heading-color, var(--nr-deep-navy))", letterSpacing: "-0.025em", margin: "0 0 12px 0" }}>
                Service Explanations
              </h2>
              <p style={{ margin: 0, fontSize: "1.02rem", lineHeight: 1.65, color: "var(--nr-text-muted, var(--nr-medium-gray))" }}>
                Not sure which option to pick? Review what each service includes or select one directly to prefill your inquiry.
              </p>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))", gap: "20px" }}>
              {servicesData.map((service) => {
                const isSelected = formData.projectType === service.name;
                return (
                  <div
                    key={service.id}
                    style={{
                      background: "var(--nr-surface-elevated, var(--nr-white))",
                      border: isSelected
                        ? "1.5px solid var(--nr-blue)"
                        : "1px solid var(--nr-border-color, var(--nr-light-gray))",
                      borderRadius: "16px",
                      padding: "26px",
                      display: "flex",
                      flexDirection: "column",
                      gap: "10px"
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "10px" }}>
                      <h3 style={{ margin: 0, fontFamily: "var(--nr-font-display)", fontSize: "1.12rem", fontWeight: 700, color: "var(--nr-heading-color, var(--nr-deep-navy))" }}>
                        {service.name}
                      </h3>
                      <span style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--nr-text-muted, var(--nr-medium-gray))" }}>
                        {service.id}
                      </span>
                    </div>
                    <p style={{ margin: 0, fontSize: "0.9rem", lineHeight: 1.6, color: "var(--nr-text-muted, var(--nr-medium-gray))" }}>
                      {service.description}
                    </p>
                    <div style={{ fontSize: "0.82rem", lineHeight: 1.5, color: "var(--nr-text-muted, var(--nr-medium-gray))" }}>
                      <strong style={{ color: "var(--nr-heading-color, var(--nr-deep-navy))" }}>Benefits:</strong> {service.benefits}
                    </div>
                    <div style={{ fontSize: "0.82rem", lineHeight: 1.5, color: "var(--nr-text-muted, var(--nr-medium-gray))" }}>
                      <strong style={{ color: "var(--nr-heading-color, var(--nr-deep-navy))" }}>Suitable for:</strong> {service.suitableFor}
                    </div>
                    <div style={{ marginTop: "auto", paddingTop: "8px" }}>
                      <button
                        type="button"
                        onClick={() => {
                          setFormData((prev) => ({ ...prev, projectType: service.name }));
                          setIsSubmitted(false);
                          const formEl = document.getElementById("contact-form-card");
                          if (formEl) formEl.scrollIntoView({ behavior: "smooth" });
                        }}
                        style={{
                          padding: "8px 14px",
                          borderRadius: "9999px",
                          border: isSelected ? "1px solid var(--nr-blue)" : "1px solid var(--nr-border-color, var(--nr-light-gray))",
                          background: isSelected ? "var(--nr-blue)" : "transparent",
                          color: isSelected ? "#FFFFFF" : "var(--nr-heading-color, var(--nr-deep-navy))",
                          fontSize: "0.8rem",
                          fontWeight: 600,
                          cursor: "pointer"
                        }}
                      >
                        {isSelected ? "Selected for Inquiry" : "Select This Service ↑"}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </motion.div>
      
      {/* Inline styles for spinner animation */}
      <style>{`
        @keyframes rotate {
          100% { transform: rotate(360deg); }
        }
        @keyframes dash {
          0% { stroke-dasharray: 1, 150; stroke-dashoffset: 0; }
          50% { stroke-dasharray: 90, 150; stroke-dashoffset: -35; }
          100% { stroke-dasharray: 90, 150; stroke-dashoffset: -124; }
        }
      `}</style>
    </>
  );
}
