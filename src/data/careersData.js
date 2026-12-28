// Single source of truth for Careers & Open Positions at Neoriz Solutions

export const careersData = [
  {
    id: "business-development-executive-it-sales",
    slug: "business-development-executive-it-sales",
    title: "Business Development Executive – IT Sales",
    company: "Neoriz Solutions",
    department: "Sales & Business Development",
    location: "Remote – India",
    type: "Part-time, Flexible",
    arrangement: "Remote – India",
    compensation: "100% Commission-based – No fixed salary",
    isCommissionOnly: true,
    experience: "Freshers and experienced candidates welcome",
    engagement: "Independent contractor, subject to confirmation of the actual working arrangement.",
    status: "open", // "open" | "opening_soon" | "closed"
    postedDate: "2026-12-25",
    closingDate: null,

    // Prominent badges displayed on the job card
    badges: ["Remote", "Part-time", "Commission-based", "India", "Actively Hiring"],

    // Application destination configuration:
    // Set linkedInUrl to a verified published LinkedIn job URL to enable the "Apply via LinkedIn" button.
    // When empty, the LinkedIn button stays hidden.
    applyMode: "website",
    applyEmail: "hradmin@neorizsolutions.com",
    linkedInUrl: "",

    compensationNotice:
      "Important Compensation Notice: This is a 100% commission-based role with no fixed monthly salary. Commission is earned on successfully converted projects. Specific commission structure and payment terms will be communicated in writing before engagement.",

    companyDescription:
      "Neoriz Solutions is a technology and digital solutions company helping businesses grow through website development, mobile applications, custom software, digital marketing, branding, UI/UX design and business automation.",

    roleDescription:
      "We are looking for motivated and independent individuals to join Neoriz Solutions as Business Development Executives on a part-time, commission-based arrangement. The role involves identifying potential clients, generating business opportunities, building professional relationships and converting leads into successful projects.",

    responsibilities: [
      "Identify and approach potential clients.",
      "Generate qualified leads for IT and digital services.",
      "Understand client requirements.",
      "Present suitable technology solutions.",
      "Coordinate with technical and creative teams.",
      "Arrange client meetings and follow-ups.",
      "Convert opportunities into successful projects.",
      "Maintain long-term client relationships."
    ],

    qualifications: [
      "Strong communication and interpersonal skills.",
      "Good negotiation and relationship-building abilities.",
      "Basic understanding of IT and digital services.",
      "Ability to work independently.",
      "Previous sales experience is an advantage.",
      "Freshers, students, freelancers and experienced professionals are welcome."
    ],

    compensationAndArrangement: [
      "Fully remote across India.",
      "Flexible part-time working hours.",
      "Commission on successfully converted projects.",
      "No fixed monthly salary.",
      "Commission structure and payment terms will be communicated in writing before engagement.",
      "Engagement: Independent contractor, subject to confirmation of the actual working arrangement."
    ],

    screeningQuestions: [
      {
        id: "commissionComfort",
        question: "Are you comfortable with a 100% commission-based arrangement with no fixed monthly salary?"
      },
      {
        id: "remotePartTimeComfort",
        question: "Are you comfortable working remotely on a part-time basis?"
      },
      {
        id: "independentLeadGen",
        question: "Are you comfortable independently generating leads and approaching clients?"
      },
      {
        id: "previousSalesExp",
        question: "Do you have previous sales or business development experience?"
      },
      {
        id: "itUnderstanding",
        question: "Do you have a basic understanding of IT and digital services?"
      }
    ],

    howToApply:
      "Interested candidates can apply directly through the official Neoriz Solutions website or LinkedIn (when available).",

    applicationNote:
      "Please attach your résumé in PDF or DOCX format (max 5 MB). Share your relevant experience and a short introduction explaining your interest in IT sales and client acquisition."
  }
];

export const getJobBySlug = (slug) => {
  return careersData.find((job) => job.slug === slug) || null;
};

export const getActiveJobs = () => {
  return careersData.filter((job) => job.status === "open");
};
