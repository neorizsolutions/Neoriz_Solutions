import { useState } from "react";
import { Link } from "react-router-dom";

const MAX_RESUME_BYTES = 5 * 1024 * 1024; // 5 MB
const ALLOWED_EXTENSIONS = [".pdf", ".docx"];
const ALLOWED_MIME_TYPES = [
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
];

export default function JobApplicationForm({ job }) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    cityState: "",
    relevantExperience: "",
    shortIntroduction: "",
    linkedinUrl: "",
    portfolioUrl: "",
    previousSalesExperience: "",
    bot_field: ""
  });

  const [screeningAnswers, setScreeningAnswers] = useState(() => {
    const init = {};
    (job.screeningQuestions || []).forEach((q) => {
      init[q.id] = "";
    });
    return init;
  });

  const [resumeFile, setResumeFile] = useState(null);
  const [resumeDataUrl, setResumeDataUrl] = useState("");
  const [commissionAck, setCommissionAck] = useState(false);
  const [privacyAck, setPrivacyAck] = useState(false);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitSuccess, setSubmitSuccess] = useState(null);

  const handleFieldChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
    if (submitError) setSubmitError("");
  };

  const handleScreeningChange = (id, value) => {
    setScreeningAnswers((prev) => ({ ...prev, [id]: value }));
    if (errors[`screening_${id}`]) {
      setErrors((prev) => ({ ...prev, [`screening_${id}`]: "" }));
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    setErrors((prev) => ({ ...prev, resume: "" }));
    setSubmitError("");

    if (!file) {
      setResumeFile(null);
      setResumeDataUrl("");
      return;
    }

    const lowerName = file.name.toLowerCase();
    const validExt = ALLOWED_EXTENSIONS.some((ext) => lowerName.endsWith(ext));
    const validMime = !file.type || ALLOWED_MIME_TYPES.includes(file.type);

    if (!validExt || !validMime) {
      setResumeFile(null);
      setResumeDataUrl("");
      setErrors((prev) => ({
        ...prev,
        resume: "Only PDF (.pdf) or Word (.docx) files are accepted."
      }));
      return;
    }

    if (file.size > MAX_RESUME_BYTES) {
      setResumeFile(null);
      setResumeDataUrl("");
      setErrors((prev) => ({
        ...prev,
        resume: "Résumé file exceeds the 5 MB size limit."
      }));
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setResumeFile(file);
      setResumeDataUrl(typeof reader.result === "string" ? reader.result : "");
    };
    reader.onerror = () => {
      setErrors((prev) => ({
        ...prev,
        resume: "Unable to read the selected file. Please try another file."
      }));
    };
    reader.readAsDataURL(file);
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.fullName.trim()) nextErrors.fullName = "Full name is required.";
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!formData.phone.trim() || formData.phone.replace(/\D/g, "").length < 7) {
      nextErrors.phone = "Please enter a valid phone number.";
    }
    if (!formData.cityState.trim()) {
      nextErrors.cityState = "Current city and state are required.";
    }
    if (!formData.relevantExperience.trim()) {
      nextErrors.relevantExperience = "Please describe your relevant experience (or 'Fresher').";
    }
    if (!resumeFile || !resumeDataUrl) {
      nextErrors.resume = "Please upload your résumé (PDF or DOCX, max 5 MB).";
    }
    if (!formData.shortIntroduction.trim() || formData.shortIntroduction.trim().length < 20) {
      nextErrors.shortIntroduction = "Please write a short introduction (at least 20 characters).";
    }

    (job.screeningQuestions || []).forEach((q) => {
      if (!screeningAnswers[q.id]) {
        nextErrors[`screening_${q.id}`] = "Please select Yes or No.";
      }
    });

    if (job.isCommissionOnly && !commissionAck) {
      nextErrors.commissionAck =
        "Please acknowledge the 100% commission-based compensation arrangement.";
    }
    if (!privacyAck) {
      nextErrors.privacyAck =
        "Please acknowledge the Applicant Privacy Notice to submit your application.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError("");

    if (!validate()) {
      setSubmitError("Please complete all required fields highlighted above before submitting.");
      requestAnimationFrame(() => {
        const firstError = document.querySelector("#apply .nr-field-error");
        if (firstError) {
          firstError.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      });
      return;
    }

    // Duplicate submission prevention (client-side guard for same email + role within 15 minutes)
    const dedupeKey = `nr_app_${job.slug}_${formData.email.trim().toLowerCase()}`;
    try {
      const lastSub = window.sessionStorage.getItem(dedupeKey);
      if (lastSub && Date.now() - Number(lastSub) < 15 * 60 * 1000) {
        setSubmitError(
          "An application for this role with this email was already submitted recently. Please wait before submitting again."
        );
        return;
      }
    } catch {
      // Ignore storage errors
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jobId: job.id,
          jobSlug: job.slug,
          jobTitle: job.title,
          fullName: formData.fullName.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          cityState: formData.cityState.trim(),
          relevantExperience: formData.relevantExperience.trim(),
          shortIntroduction: formData.shortIntroduction.trim(),
          linkedinUrl: formData.linkedinUrl.trim(),
          portfolioUrl: formData.portfolioUrl.trim(),
          previousSalesExperience: formData.previousSalesExperience.trim(),
          screeningAnswers,
          commissionAcknowledged: job.isCommissionOnly ? commissionAck : true,
          privacyAcknowledged: privacyAck,
          source: "Website Careers Portal",
          bot_field: formData.bot_field,
          resumeAttachment: {
            filename: resumeFile.name,
            mimeType: resumeFile.type,
            size: resumeFile.size,
            content: resumeDataUrl
          }
        })
      });

      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(
          data.message ||
            "We could not submit your application right now. Please try again or email hradmin@neorizsolutions.com."
        );
      }

      try {
        window.sessionStorage.setItem(dedupeKey, String(Date.now()));
      } catch {
        // Ignore storage errors
      }

      setSubmitSuccess({
        applicantEmail: formData.email.trim(),
        confirmationSent: Boolean(data.confirmationEmailSent)
      });
    } catch (err) {
      setSubmitError(
        err.message ||
          "Unable to submit application. Please try again or email hradmin@neorizsolutions.com."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitSuccess) {
    return (
      <div className="nr-app-form-card" id="apply" role="status" aria-live="polite">
        <div style={{ maxWidth: "620px" }}>
          <span className="nr-badge hiring" style={{ marginBottom: "14px" }}>
            Application Received
          </span>
          <h3 style={{ fontFamily: "var(--nr-font-display)", fontSize: "1.65rem", fontWeight: 700, margin: "0 0 10px" }}>
            Thank you for applying for {job.title}
          </h3>
          <p style={{ color: "var(--nr-text-muted)", lineHeight: 1.65, margin: "0 0 16px" }}>
            Your application and résumé have been securely received by our recruitment team.
            {submitSuccess.confirmationSent
              ? ` A confirmation email has been sent to ${submitSuccess.applicantEmail}.`
              : ""}
          </p>
          <Link to="/careers" className="nr-btn-secondary">
            &larr; Back to Careers
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="nr-app-form-card" id="apply">
      <span className="nr-job-dept">Apply on Website</span>
      <h2 style={{ fontFamily: "var(--nr-font-display)", fontSize: "clamp(1.5rem, 2.6vw, 2rem)", fontWeight: 800, margin: "0 0 12px" }}>
        Submit Your Application
      </h2>

      {job.isCommissionOnly && (
        <div className="nr-commission-callout" role="note">
          <strong>Compensation Notice:</strong> This is a <strong>100% commission-based</strong> role with{" "}
          <strong>no fixed monthly salary</strong>. Commission structure and payment terms are communicated in writing before engagement.
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
        {/* Honeypot anti-spam field */}
        <div style={{ position: "absolute", left: "-9999px", opacity: 0 }} aria-hidden="true">
          <label htmlFor="bot_field">Leave this field blank</label>
          <input
            id="bot_field"
            name="bot_field"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={formData.bot_field}
            onChange={handleFieldChange}
          />
        </div>

        <div className="nr-form-grid-2">
          <div className="nr-field-group">
            <label className="nr-field-label" htmlFor="fullName">
              Full Name *
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              className="nr-field-input"
              placeholder="Your full name"
              value={formData.fullName}
              onChange={handleFieldChange}
              required
            />
            {errors.fullName && <span className="nr-field-error">{errors.fullName}</span>}
          </div>

          <div className="nr-field-group">
            <label className="nr-field-label" htmlFor="email">
              Email Address *
            </label>
            <input
              id="email"
              name="email"
              type="email"
              className="nr-field-input"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleFieldChange}
              required
            />
            {errors.email && <span className="nr-field-error">{errors.email}</span>}
          </div>

          <div className="nr-field-group">
            <label className="nr-field-label" htmlFor="phone">
              Phone Number *
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              className="nr-field-input"
              placeholder="+91 98765 43210"
              value={formData.phone}
              onChange={handleFieldChange}
              required
            />
            {errors.phone && <span className="nr-field-error">{errors.phone}</span>}
          </div>

          <div className="nr-field-group">
            <label className="nr-field-label" htmlFor="cityState">
              Current City and State *
            </label>
            <input
              id="cityState"
              name="cityState"
              type="text"
              className="nr-field-input"
              placeholder="e.g., Kochi, Kerala"
              value={formData.cityState}
              onChange={handleFieldChange}
              required
            />
            {errors.cityState && <span className="nr-field-error">{errors.cityState}</span>}
          </div>

          <div className="nr-field-group">
            <label className="nr-field-label" htmlFor="relevantExperience">
              Relevant Experience *
            </label>
            <input
              id="relevantExperience"
              name="relevantExperience"
              type="text"
              className="nr-field-input"
              placeholder="e.g., Fresher, 1 year in IT sales, Freelance"
              value={formData.relevantExperience}
              onChange={handleFieldChange}
              required
            />
            {errors.relevantExperience && <span className="nr-field-error">{errors.relevantExperience}</span>}
          </div>

          <div className="nr-field-group">
            <label className="nr-field-label" htmlFor="resumeUpload">
              Resume Upload (PDF or DOCX, max 5 MB) *
            </label>
            <input
              id="resumeUpload"
              name="resumeUpload"
              type="file"
              accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
              className="nr-field-input"
              onChange={handleFileChange}
              required
            />
            {resumeFile && (
              <span style={{ fontSize: "0.8rem", color: "#0F766E", fontWeight: 600 }}>
                Selected: {resumeFile.name} ({(resumeFile.size / (1024 * 1024)).toFixed(2)} MB)
              </span>
            )}
            {errors.resume && <span className="nr-field-error">{errors.resume}</span>}
          </div>
        </div>

        <div className="nr-field-group">
          <label className="nr-field-label" htmlFor="shortIntroduction">
            Short Introduction *
          </label>
          <textarea
            id="shortIntroduction"
            name="shortIntroduction"
            rows={4}
            className="nr-field-textarea"
            placeholder="Tell us briefly about your background, skills, and why you are interested in this role."
            value={formData.shortIntroduction}
            onChange={handleFieldChange}
            required
          />
          {errors.shortIntroduction && <span className="nr-field-error">{errors.shortIntroduction}</span>}
        </div>

        {/* Optional Fields */}
        <div className="nr-form-grid-2">
          <div className="nr-field-group">
            <label className="nr-field-label" htmlFor="linkedinUrl">
              LinkedIn Profile (Optional)
            </label>
            <input
              id="linkedinUrl"
              name="linkedinUrl"
              type="url"
              className="nr-field-input"
              placeholder="https://linkedin.com/in/your-profile"
              value={formData.linkedinUrl}
              onChange={handleFieldChange}
            />
          </div>

          <div className="nr-field-group">
            <label className="nr-field-label" htmlFor="portfolioUrl">
              Portfolio / GitHub (Optional)
            </label>
            <input
              id="portfolioUrl"
              name="portfolioUrl"
              type="url"
              className="nr-field-input"
              placeholder="https://..."
              value={formData.portfolioUrl}
              onChange={handleFieldChange}
            />
          </div>
        </div>

        <div className="nr-field-group">
          <label className="nr-field-label" htmlFor="previousSalesExperience">
            Previous Sales Experience (Optional)
          </label>
          <input
            id="previousSalesExperience"
            name="previousSalesExperience"
            type="text"
            className="nr-field-input"
            placeholder="Describe any previous sales, client outreach, or business development experience"
            value={formData.previousSalesExperience}
            onChange={handleFieldChange}
          />
        </div>

        {/* Screening Questions */}
        {job.screeningQuestions && job.screeningQuestions.length > 0 && (
          <div className="nr-field-group">
            <span className="nr-field-label">Screening Questions *</span>
            <div className="nr-screening-box">
              {job.screeningQuestions.map((q, idx) => (
                <div key={q.id} className="nr-screening-row">
                  <div style={{ flex: "1 1 320px" }}>
                    <div style={{ fontSize: "0.93rem", fontWeight: 500 }}>
                      {idx + 1}. {q.question}
                    </div>
                    {errors[`screening_${q.id}`] && (
                      <span className="nr-field-error">{errors[`screening_${q.id}`]}</span>
                    )}
                  </div>
                  <div className="nr-screening-options" role="radiogroup" aria-label={q.question}>
                    {["Yes", "No"].map((opt) => (
                      <label key={opt} className="nr-radio-pill">
                        <input
                          type="radio"
                          name={`screening_${q.id}`}
                          value={opt}
                          checked={screeningAnswers[q.id] === opt}
                          onChange={() => handleScreeningChange(q.id, opt)}
                        />
                        <span>{opt}</span>
                      </label>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Acknowledgements */}
        {job.isCommissionOnly && (
          <div>
            <label className="nr-checkbox-row">
              <input
                type="checkbox"
                checked={commissionAck}
                onChange={(e) => {
                  setCommissionAck(e.target.checked);
                  if (errors.commissionAck) setErrors((prev) => ({ ...prev, commissionAck: "" }));
                }}
              />
              <span>
                I understand and acknowledge that this is a <strong>100% commission-based arrangement with no fixed monthly salary</strong>, and that commission terms will be communicated in writing prior to engagement. *
              </span>
            </label>
            {errors.commissionAck && <span className="nr-field-error">{errors.commissionAck}</span>}
          </div>
        )}

        <div>
          <label className="nr-checkbox-row">
            <input
              type="checkbox"
              checked={privacyAck}
              onChange={(e) => {
                setPrivacyAck(e.target.checked);
                if (errors.privacyAck) setErrors((prev) => ({ ...prev, privacyAck: "" }));
              }}
            />
            <span>
              I have read and acknowledge the{" "}
              <Link to="/applicant-privacy-notice" style={{ color: "var(--nr-blue)", textDecoration: "underline" }}>
                Applicant Privacy Notice
              </Link>{" "}
              regarding the processing and storage of my application and résumé. *
            </span>
          </label>
          {errors.privacyAck && <span className="nr-field-error">{errors.privacyAck}</span>}
        </div>

        {submitError && (
          <div
            role="alert"
            style={{
              padding: "14px 16px",
              borderRadius: "12px",
              background: "rgba(220, 38, 38, 0.1)",
              border: "1px solid rgba(220, 38, 38, 0.35)",
              color: "#DC2626",
              fontSize: "0.9rem"
            }}
          >
            {submitError}
          </div>
        )}

        <div>
          <button type="submit" className="nr-btn-primary" disabled={isSubmitting}>
            {isSubmitting ? "Submitting Application..." : "Submit Application"}
          </button>
        </div>
      </form>
    </div>
  );
}
