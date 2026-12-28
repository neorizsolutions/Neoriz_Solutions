const MAX_RESUME_BYTES = 5 * 1024 * 1024; // 5 MB
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;

const ipRateLimitMap = new Map();
const recentSubmissionMap = new Map();

function escapeHtml(str) {
  if (typeof str !== "string") return "";
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getClientIp(req) {
  const forwarded = req.headers?.["x-forwarded-for"];
  if (typeof forwarded === "string" && forwarded.length > 0) {
    return forwarded.split(",")[0].trim();
  }
  return req.socket?.remoteAddress || "unknown";
}

function isRateLimited(ip) {
  const now = Date.now();
  const entry = ipRateLimitMap.get(ip);
  if (!entry || now - entry.windowStart > RATE_LIMIT_WINDOW_MS) {
    ipRateLimitMap.set(ip, { windowStart: now, count: 1 });
    return false;
  }
  if (entry.count >= RATE_LIMIT_MAX_REQUESTS) {
    return true;
  }
  entry.count += 1;
  return false;
}

function isDuplicateSubmission(email, jobSlug) {
  const key = `${email.toLowerCase()}::${jobSlug}`;
  const now = Date.now();
  const prev = recentSubmissionMap.get(key);
  if (prev && now - prev < RATE_LIMIT_WINDOW_MS) {
    return true;
  }
  return false;
}

function recordSubmission(email, jobSlug) {
  const key = `${email.toLowerCase()}::${jobSlug}`;
  recentSubmissionMap.set(key, Date.now());
}

function validateResumeAttachment(resumeAttachment) {
  if (!resumeAttachment || !resumeAttachment.filename || !resumeAttachment.content) {
    return { valid: false, message: "Résumé file (PDF or DOCX) is required." };
  }

  const filename = String(resumeAttachment.filename).trim();
  const lower = filename.toLowerCase();
  const isPdf = lower.endsWith(".pdf");
  const isDocx = lower.endsWith(".docx");

  if (!isPdf && !isDocx) {
    return { valid: false, message: "Invalid résumé format. Only PDF and DOCX files are allowed." };
  }

  let base64Content = String(resumeAttachment.content);
  if (base64Content.includes(",")) {
    base64Content = base64Content.split(",")[1];
  }

  const buffer = Buffer.from(base64Content, "base64");
  if (!buffer.length) {
    return { valid: false, message: "Uploaded résumé file is empty or corrupted." };
  }

  if (buffer.length > MAX_RESUME_BYTES) {
    return { valid: false, message: "Résumé file exceeds the 5 MB maximum limit." };
  }

  // Magic-byte signature check
  if (isPdf) {
    const header = buffer.subarray(0, 4).toString("ascii");
    if (header !== "%PDF") {
      return { valid: false, message: "The uploaded file does not appear to be a valid PDF document." };
    }
  } else if (isDocx) {
    const isZip = buffer[0] === 0x50 && buffer[1] === 0x4b; // "PK"
    if (!isZip) {
      return { valid: false, message: "The uploaded file does not appear to be a valid DOCX document." };
    }
  }

  return {
    valid: true,
    filename,
    base64Content,
    sizeBytes: buffer.length
  };
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ success: false, message: "Method Not Allowed" });
  }

  const body = req.body || {};
  const {
    jobId,
    jobSlug,
    jobTitle,
    fullName,
    email,
    phone,
    cityState,
    relevantExperience,
    shortIntroduction,
    linkedinUrl,
    portfolioUrl,
    previousSalesExperience,
    screeningAnswers,
    commissionAcknowledged,
    privacyAcknowledged,
    source,
    bot_field,
    resumeAttachment
  } = body;

  // Honeypot spam trap
  if (bot_field) {
    return res.status(200).json({ success: true, message: "Application received." });
  }

  // Rate limiting
  const clientIp = getClientIp(req);
  if (isRateLimited(clientIp)) {
    return res.status(429).json({
      success: false,
      message: "Too many submission attempts. Please wait a few minutes and try again."
    });
  }

  // Required field validation
  if (
    !fullName ||
    !email ||
    !phone ||
    !cityState ||
    !relevantExperience ||
    !shortIntroduction ||
    !jobTitle
  ) {
    return res.status(400).json({
      success: false,
      message: "Please complete all required application fields."
    });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(String(email).trim())) {
    return res.status(400).json({ success: false, message: "Please provide a valid email address." });
  }

  if (String(fullName).length > 150 || String(email).length > 150 || String(shortIntroduction).length > 4000) {
    return res.status(400).json({ success: false, message: "One or more fields exceed the allowed character limit." });
  }

  if (!privacyAcknowledged) {
    return res.status(400).json({
      success: false,
      message: "Acknowledgement of the Applicant Privacy Notice is required."
    });
  }

  if (jobSlug === "business-development-executive-it-sales" && !commissionAcknowledged) {
    return res.status(400).json({
      success: false,
      message: "Acknowledgement of the 100% commission-based arrangement is required."
    });
  }

  if (isDuplicateSubmission(String(email).trim(), String(jobSlug || jobTitle))) {
    return res.status(409).json({
      success: false,
      message: "An application for this role from your email was already received recently."
    });
  }

  // Validate resume PDF/DOCX + 5 MB limit
  const resumeCheck = validateResumeAttachment(resumeAttachment);
  if (!resumeCheck.valid) {
    return res.status(400).json({ success: false, message: resumeCheck.message });
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const contactEmail = process.env.CONTACT_EMAIL;
  const careersEmail = process.env.CAREERS_EMAIL || contactEmail || "hradmin@neorizsolutions.com";
  const fromEmail = process.env.EMAIL_FROM || "Neoriz Solutions <onboarding@resend.dev>";

  if (!resendApiKey) {
    console.error("CRITICAL ERROR: RESEND_API_KEY is not configured.");
    return res.status(500).json({
      success: false,
      message: "Application service is not configured on this server. Please email hradmin@neorizsolutions.com directly."
    });
  }

  const submittedAt = new Date().toISOString();
  const screeningRows = screeningAnswers && typeof screeningAnswers === "object"
    ? Object.entries(screeningAnswers)
        .map(([k, v]) => `<li><strong>${escapeHtml(k)}:</strong> ${escapeHtml(String(v))}</li>`)
        .join("")
    : "";

  const teamHtml = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #0F172A; max-width: 660px; margin: 0 auto; border: 1px solid #E2E8F0; border-radius: 12px; overflow: hidden;">
      <div style="background: #0A192F; color: #FFFFFF; padding: 22px 26px;">
        <div style="font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; color: #08C8B0; font-weight: 700;">Neoriz Solutions Recruitment</div>
        <h2 style="margin: 6px 0 0; font-size: 20px;">New Application: ${escapeHtml(jobTitle)}</h2>
      </div>
      <div style="padding: 24px 26px; font-size: 14px; line-height: 1.6;">
        <p><strong>Applicant:</strong> ${escapeHtml(fullName)}</p>
        <p><strong>Email:</strong> <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></p>
        <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
        <p><strong>City &amp; State:</strong> ${escapeHtml(cityState)}</p>
        <p><strong>Relevant Experience:</strong> ${escapeHtml(relevantExperience)}</p>
        <p><strong>Previous Sales Experience:</strong> ${escapeHtml(previousSalesExperience || "Not provided")}</p>
        <p><strong>LinkedIn:</strong> ${escapeHtml(linkedinUrl || "Not provided")}</p>
        <p><strong>Portfolio / GitHub:</strong> ${escapeHtml(portfolioUrl || "Not provided")}</p>
        <p><strong>Application Source:</strong> ${escapeHtml(source || "Website Careers Portal")}</p>
        <p><strong>Commission Arrangement Acknowledged:</strong> ${commissionAcknowledged ? "Yes" : "N/A"}</p>
        <p><strong>Applicant Privacy Notice Acknowledged:</strong> Yes</p>
        <p><strong>Attached Résumé:</strong> ${escapeHtml(resumeCheck.filename)} (${(resumeCheck.sizeBytes / 1024).toFixed(1)} KB)</p>
        ${screeningRows ? `<h3>Screening Responses</h3><ul>${screeningRows}</ul>` : ""}
        <h3>Short Introduction</h3>
        <div style="background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 8px; padding: 14px; white-space: pre-wrap;">${escapeHtml(shortIntroduction)}</div>
        <p style="font-size: 12px; color: #64748B; margin-top: 20px;">Submitted at ${submittedAt} (Job ID: ${escapeHtml(jobId || jobSlug || "")})</p>
      </div>
    </div>
  `;

  try {
    // 1. Send notification + resume attachment to recruitment team
    let teamResp = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${resendApiKey}`
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [careersEmail],
        reply_to: String(email).trim(),
        subject: `Job Application: ${jobTitle} — ${fullName}`,
        html: teamHtml,
        attachments: [
          {
            filename: resumeCheck.filename,
            content: resumeCheck.base64Content
          }
        ]
      })
    });

    let teamData = await teamResp.json();
    if (!teamResp.ok && contactEmail && careersEmail !== contactEmail) {
      teamResp = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${resendApiKey}`
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [contactEmail],
          reply_to: String(email).trim(),
          subject: `Job Application: ${jobTitle} — ${fullName}`,
          html: teamHtml,
          attachments: [
            {
              filename: resumeCheck.filename,
              content: resumeCheck.base64Content
            }
          ]
        })
      });
      teamData = await teamResp.json();
    }

    if (!teamResp.ok) {
      console.error("Resend recruitment notification failed:", teamData);
      return res.status(teamResp.status || 500).json({
        success: false,
        message: teamData?.message || "Failed to deliver application to recruitment team."
      });
    }

    recordSubmission(String(email).trim(), String(jobSlug || jobTitle));

    // 2. Send applicant confirmation email (non-fatal if domain is in Resend test mode)
    let confirmationEmailSent = false;
    try {
      const confirmResp = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${resendApiKey}`
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [String(email).trim()],
          subject: `Application Received: ${jobTitle} — Neoriz Solutions`,
          html: `
            <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #0F172A; max-width: 600px; margin: 0 auto; line-height: 1.6;">
              <h2 style="color: #0A192F;">Thank you for applying, ${escapeHtml(fullName)}</h2>
              <p>We have received your application for <strong>${escapeHtml(jobTitle)}</strong> at Neoriz Solutions.</p>
              <p>Our recruitment team will review your profile and résumé and reach out if your background aligns with our current needs.</p>
              <p style="font-size: 13px; color: #64748B; margin-top: 24px;">
                If you have questions or wish to update or delete your application data, contact us at <a href="mailto:hradmin@neorizsolutions.com">hradmin@neorizsolutions.com</a>.
              </p>
            </div>
          `
        })
      });
      confirmationEmailSent = confirmResp.ok;
      if (!confirmResp.ok) {
        console.warn("Applicant confirmation email was not sent (likely Resend unverified domain restriction).");
      }
    } catch (confirmErr) {
      console.warn("Applicant confirmation email error:", confirmErr);
    }

    return res.status(200).json({
      success: true,
      message: "Application submitted successfully.",
      confirmationEmailSent
    });
  } catch (err) {
    console.error("Unexpected error in /api/apply:", err);
    return res.status(500).json({
      success: false,
      message: "An unexpected error occurred while submitting your application."
    });
  }
}
