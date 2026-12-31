# Neoriz Solutions — Digital Products, Websites & Platforms

[![React](https://img.shields.io/badge/React-19.2.6-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8.0.12-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![React Router](https://img.shields.io/badge/React_Router-7.17.0-CA4245?logo=react-router&logoColor=white)](https://reactrouter.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12.40.0-0055FF?logo=framer&logoColor=white)](https://www.framer.com/motion/)
[![GSAP](https://img.shields.io/badge/GSAP-3.15.0-88CE02?logo=greensock&logoColor=white)](https://greensock.com/gsap/)
[![License](https://img.shields.io/badge/License-Private-darkblue)](LICENSE)

The official web platform and digital portfolio for **Neoriz Solutions**, a software engineering and digital product studio headquartered in Kochi Infopark, Kerala, India.

Neoriz Solutions designs and engineers high-performance web applications, proprietary digital products, enterprise automation systems, and bespoke digital platforms for businesses seeking scalable, high-conversion technology.

---

## Table of Contents

- [Architectural Overview](#architectural-overview)
- [Key Features & Capabilities](#key-features--capabilities)
- [Tech Stack & Dependencies](#tech-stack--dependencies)
- [Project Structure](#project-structure)
- [Information Architecture & Routes](#information-architecture--routes)
- [Portfolio & Products Showcase](#portfolio--products-showcase)
- [Services Catalog](#services-catalog)
- [Design System & Motion Guidelines](#design-system--motion-guidelines)
- [SEO, Metadata & Performance](#seo-metadata--performance)
- [Backend & Serverless API](#backend--serverless-api)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Environment Variables](#environment-variables)
  - [Development & Build Scripts](#development--build-scripts)
- [Deployment](#deployment)
- [Company & Contact Information](#company--contact-information)

---

## Architectural Overview

Neoriz Solutions is built as a single-page application (SPA) with React 19 and Vite 8, engineered for optimal loading speed, fluid micro-interactions, and search engine visibility.

```
                      ┌──────────────────────────────────────┐
                      │          Neoriz Solutions            │
                      │         (React 19 + Vite 8)          │
                      └──────────────────┬───────────────────┘
                                         │
        ┌────────────────────────────────┼────────────────────────────────┐
        ▼                                ▼                                ▼
┌─────────────────┐             ┌─────────────────┐             ┌─────────────────┐
│ Client Routing  │             │ Motion & UI     │             │ Serverless API  │
│ (React Router 7)│             │ (Framer + GSAP) │             │ (Vercel/Resend) │
└───────┬─────────┘             └────────┬────────┘             └────────┬────────┘
        │                                │                               │
        ├─ Public Pages (Home, About)    ├─ Magnetic Button Physics      └─ /api/contact
        ├─ Portfolio & Case Studies      ├─ Custom Interactive Cursor       ├─ Honeypot spam filter
        ├─ Methodology & Process         ├─ Clipped Headline Reveals        ├─ Field validation
        └─ Legal & Policies              └─ Showcase Carousel / Sliders     └─ Email notification
```

---

## Key Features & Capabilities

- **Editorial Hero & Typography**: Clean typographic hierarchy featuring staggered reveal animations, responsive clamp sizing, and accessible reduced-motion support.
- **Interactive Project Showcase**: Dynamic portfolio slider and categorized filtering (`All`, `Products`, `Client Projects`) with fluid transition states.
- **Deep-Dive Case Study Engine**: Dynamic canonical routing (`/project/:slug`) detailing challenge, strategy, UX architecture, design systems, development workflows, and metrics.
- **Smooth Interaction Physics**: Custom magnetic button behaviors (`MagneticButton.jsx`), custom fluid inertia cursor (`CustomCursor.jsx`), and spotlight ambient gradients (`useSmoothSpotlight.js`).
- **Comprehensive Process Walkthrough**: 5-step operational framework illustrating the end-to-end journey from discovery to delivery.
- **Resilient Inquiry Pipeline**: Multi-field contact and discovery call booking form backed by a serverless function with automated honeypot spam detection and transactional email delivery.
- **Dynamic SEO Management**: Per-page title, canonical URL, Open Graph, Twitter Cards, and robots meta tag injection via a centralized `useSEO` hook.
- **Automated Sitemap & Robots Generation**: Custom prebuild script compiling dynamic case study slugs and static routes into compliant XML and robots directives.

---

## Tech Stack & Dependencies

### Core Framework & Libraries
| Technology | Version | Purpose |
| :--- | :--- | :--- |
| **React** | `^19.2.6` | Component-driven UI framework with concurrent rendering |
| **React DOM** | `^19.2.6` | DOM renderer for React |
| **Vite** | `^8.0.12` | Next-generation frontend tooling and rapid HMR bundler |
| **React Router DOM** | `^7.17.0` | Client-side routing, navigation guards, and slug matching |
| **Framer Motion** | `^12.40.0` | Production-ready motion and layout animations |
| **GSAP** | `^3.15.0` | High-performance timeline animations |

### Tooling & Build Optimization
- **`@vitejs/plugin-react`**: Official React Vite plugin with Fast Refresh and Oxc-based transform.
- **Rollup Manual Chunk Splitting**: Custom chunking strategy in `vite.config.js` isolating heavy dependencies into dedicated vendor bundles (`vendor-gsap`, `vendor-framer`, `vendor`) to minimize main thread blocking.
- **ESLint 10**: Modern flat config (`eslint.config.js`) enforcing code consistency and hook safety.

---

## Project Structure

```text
Neoriz_Solutions/
├── api/
│   └── contact.js                # Vercel serverless function (Resend email integration)
├── public/
│   ├── favicon.svg               # Vector brand mark
│   ├── robots.txt                # Search engine crawler directives (auto-generated)
│   ├── sitemap.xml               # Complete XML sitemap (auto-generated)
│   └── images/
│       ├── brand/                # Brand identity imagery
│       ├── hero/                 # Section hero mockups
│       └── portfolio/            # Product collages, workflows, and screenshots
├── scripts/
│   └── generate-sitemap.js       # Prebuild script generating sitemap.xml and robots.txt
├── src/
│   ├── assets/
│   │   └── brand/                # Official SVG logos (symbol, horizontal, primary)
│   ├── components/
│   │   ├── portfolio/
│   │   │   ├── FeaturedProject.jsx
│   │   │   ├── ProjectCard.jsx
│   │   │   ├── ProjectFilter.jsx
│   │   │   ├── ProjectNavigation.jsx
│   │   │   ├── ProjectShowcaseSlider.jsx
│   │   │   └── RelatedProjects.jsx
│   │   ├── works/
│   │   │   └── FeaturedShowcase.jsx
│   │   ├── CustomCursor.jsx      # Fluid custom mouse follower
│   │   ├── ErrorBoundary.jsx     # Global error catching boundary
│   │   ├── MagneticButton.jsx    # Magnetic mouse-attraction button
│   │   ├── MobileMenu.jsx        # Fullscreen responsive mobile drawer
│   │   ├── Navbar.jsx            # Sticky branded navigation header
│   │   └── ScrollingMarquee.jsx  # Continuous technology marquee
│   ├── data/
│   │   ├── portfolioData.js      # Single source of truth for projects & services
│   │   └── worksData.js          # Extended project metrics and showcases
│   ├── hooks/
│   │   ├── useSEO.js             # Dynamic head tags, OG/Twitter meta, and canonical links
│   │   └── useSmoothSpotlight.js # Ambient mouse spotlight calculations
│   ├── pages/
│   │   ├── AboutPage.jsx         # Agency philosophy, values, and narrative
│   │   ├── CaseStudy.jsx         # In-depth project case study template
│   │   ├── ContactPage.jsx       # Contact form & discovery call scheduler
│   │   ├── CookiePolicy.jsx      # Legal cookie disclosures
│   │   ├── Home.jsx              # Landing page orchestrator
│   │   ├── NotFound.jsx          # Custom 404 error experience
│   │   ├── PrivacyPolicy.jsx     # GDPR & privacy guidelines
│   │   ├── ProcessPage.jsx       # 5-step engineering methodology
│   │   ├── TermsOfUse.jsx        # Terms of service
│   │   └── WorkPage.jsx          # Complete portfolio gallery with filters
│   ├── sections/
│   │   ├── About.jsx             # About snapshot section
│   │   ├── Contact.jsx           # Bottom banner CTA
│   │   ├── FeaturedWork.jsx      # Selected work section on Home
│   │   ├── Footer.jsx            # 4-column master footer with links and legal
│   │   ├── Hero.jsx              # Hero section with headline reveal
│   │   ├── Industries.jsx        # Vertical coverage breakdown
│   │   ├── Process.jsx           # Process teaser section
│   │   ├── Services.jsx          # 6-card interactive capabilities grid
│   │   ├── VisionMission.jsx     # Agency vision and mission statements
│   │   └── WhyChooseUs.jsx       # Value propositions and differentiators
│   ├── App.css
│   ├── App.jsx                   # Route declarations and redirects
│   ├── index.css                 # Master design system and responsive styles
│   └── main.jsx                  # Application entry point
├── .env.example                  # Template for local environment secrets
├── eslint.config.js              # ESLint configuration
├── index.html                    # HTML root with structured JSON-LD schema
├── package.json                  # NPM dependencies and scripts
├── vercel.json                   # Vercel SPA routing rewrites
└── vite.config.js                # Vite configuration with chunk splitting
```

---

## Information Architecture & Routes

| Path | Component | Description |
| :--- | :--- | :--- |
| `/` | `Home.jsx` | Landing page featuring Hero, Services, Mission, Work, Marquee, Process, Why Neoriz, and Contact. |
| `/about` | `AboutPage.jsx` | Company identity, leadership perspective, and 5 foundational operating values. |
| `/services` | *Redirect* | Automatically redirects to `/#services`. |
| `/solutions` | *Redirect* | Automatically redirects to `/#services`. |
| `/work` | `WorkPage.jsx` | Comprehensive portfolio gallery with category filter and slider showcase. |
| `/project/:slug` | `CaseStudy.jsx` | Canonical case study page detailing engineering, UX, challenges, and live product URLs. |
| `/product/:slug` | *Redirect* | Backward-compatibility redirect seamlessly mapping to `/project/:slug`. |
| `/process` | `ProcessPage.jsx` | 5-phase methodology: Discover, Define, Design, Develop, and Deliver. |
| `/contact` | `ContactPage.jsx` | Interactive project consultation and discovery call inquiry form. |
| `/privacy-policy` | `PrivacyPolicy.jsx` | Official privacy statement and data handling disclosures. |
| `/terms-of-use` | `TermsOfUse.jsx` | Website terms of use and legal governance. |
| `/cookie-policy` | `CookiePolicy.jsx` | Cookie tracking disclosures and cookie classification. |
| `*` | `NotFound.jsx` | Branded 404 page with return paths to Home and Work. |

---

## Portfolio & Products Showcase

The website features **6 active, verified projects and proprietary products** curated in `src/data/portfolioData.js`:

1. **TABLO — Self-Ordering** *(Product / Hospitality & QSR)*
   - Customer-owned smartphone ordering and counter collection solution.
   - Features 5-minute inventory holds, online checkout, dedicated digital Order QR tokens, and optical counter validation.
2. **TABLO — Table QR** *(Product / Hospitality & Full-Service Dining)*
   - Digital ordering platform for dine-in venues with table association, multi-guest collaborative sessions, and direct kitchen print routing.
3. **NOX Fight Club** *(Client Project / Athletics & Martial Arts)*
   - Dynamic brand presence, training program showcase, and athlete class booking experience for a premier combat sports facility.
4. **Neoriz WhatsApp Automation** *(Product / Enterprise Automation & AI)*
   - Conversational AI workflows and automated messaging pipelines for customer onboarding, appointment scheduling, and lead qualification.
5. **Emblingo Learning App** *(Product / EdTech)*
   - Interactive learning and competitive examination preparation platform with gamified progress tracking and test-series simulation.
6. **Felora** *(Client Project / E-Commerce & Fashion Rental)*
   - Designer dress rental e-commerce platform featuring availability calendar scheduling, size selection, and multi-day booking checkout.

---

## Services Catalog

Neoriz Solutions delivers 6 core technology capabilities showcased across the site:

1. **Website Development**: High-performance, clean-coded business websites structured for search visibility, rapid loading, and clear user journeys.
2. **Mobile App Development**: Fast, intuitive native and cross-platform applications across iOS and Android.
3. **UI/UX Designing**: Research-grounded digital interfaces, interactive prototypes, and design systems focused on user retention and conversion.
4. **Software Development**: Bespoke internal systems, administrative portals, and automation tools engineered for business workflows.
5. **Ecommerce**: Conversion-tuned online retail platforms engineered for swift checkout, responsive catalog browsing, and inventory sync.
6. **Website Revamp**: Modernization of legacy websites with updated visual language, code optimization, SEO enhancements, and performance upgrades.

---

## Design System & Motion Guidelines

The visual language follows an **editorial, engineering-first aesthetic**:

### Color Palette
- **Deep Navy** (`--nr-deep-navy` / `#0A192F`): Primary typography, brand emphasis, and dark contrast elements.
- **Neoriz Blue** (`--nr-blue` / `#2858F0`): Primary accent, button states, and active highlights.
- **Teal Accent** (`--nr-teal` / `#08C8B0`): Secondary gradients and subtle futuristic accents.
- **Soft White / Pure White** (`--nr-soft-white` / `#F8FAFC`, `--nr-white` / `#FFFFFF`): Background canvassing and clean card elevations.
- **Muted Slate** (`#4B5563`, `#64748B`): Secondary descriptions, metadata, and supporting text.

### Typography
- **Display**: High-impact geometric display typography for punchy, uppercase headlines.
- **Primary Body**: Highly legible system-backed sans-serif typography calibrated with responsive `clamp()` line-heights and letter-spacing.

### Motion Principles
- **Hardware-Accelerated Reveals**: Clipped staggered reveals (`transform: translateY`, `opacity`) powered by Framer Motion.
- **Accessibility First**: Every motion variant respects the user's OS-level accessibility setting using `useReducedMotion()`, replacing heavy translates with instant or near-instant fades.
- **Physical Feel**: Magnetic CTA buttons attract to the mouse cursor on proximity, creating a tactile, premium web feel.

---

## SEO, Metadata & Performance

- **Structured Data**: Schema.org `Organization` JSON-LD embedded in `index.html` detailing corporate identity, logo, phone, and official contact endpoints.
- **Dynamic Head Updates (`useSEO.js`)**: Automatically sets `document.title`, `meta[name="description"]`, `meta[name="robots"]`, `link[rel="canonical"]`, Open Graph (`og:*`), and Twitter Cards (`twitter:*`) on every route change, cleaning up after component unmounts.
- **Sitemap Automation**: `scripts/generate-sitemap.js` compiles both static pages and all 6 project slugs into `public/sitemap.xml` automatically during `npm run prebuild`.
- **Search Engine Directives**: Automated `public/robots.txt` generation pointing crawlers to `https://neorizsolutions.com/sitemap.xml`.
- **Bundle Optimization**: Manual chunk splitting isolating GSAP and Framer Motion into separate bundles, keeping the primary entry bundle lightweight (~174 kB uncompressed).

---

## Backend & Serverless API

The repository includes a serverless endpoint located at `api/contact.js` compatible with Vercel Serverless Functions:

- **Method**: `POST /api/contact`
- **Spam Mitigation**: Honeypot field (`bot_field`) detection that silently returns `200 OK` without sending emails when bots populate hidden inputs.
- **Input Validation**: Enforces string length limits (up to 150 chars for names/company, 3000 chars for message) and strict email regex formatting.
- **Email Delivery**: Integrates with the [Resend API](https://resend.com) to deliver formatted notification emails containing inquiry details, project category, timeline, and budget.

---

## Getting Started

### Prerequisites

- **Node.js**: `v18.0.0` or higher (Node 20+ recommended)
- **Package Manager**: `npm` (v9+) or `pnpm`

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/neorizsolutions/neoriz-solutions.git
   cd Neoriz_Solutions
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

### Environment Variables

Copy `.env.example` to create a local `.env.local` file:

```bash
cp .env.example .env.local
```

Populate the required secrets:

```env
# Server-side Resend key for both /api/contact and /api/apply
RESEND_API_KEY=re_your_api_key_here

# Recipient address for project inquiries
CONTACT_EMAIL=hello@neorizsolutions.com

# Recipient address for job applications
CAREERS_EMAIL=hradmin@neorizsolutions.com

# Local test sender. Configure a verified sender for production.
EMAIL_FROM=NEORIZ Solutions <onboarding@resend.dev>
```

### Development & Build Scripts

| Command | Action |
| :--- | :--- |
| `npm run dev` | Starts Vite local development server with HMR at `http://localhost:5173` |
| `npm run prebuild` | Executes `scripts/generate-sitemap.js` to refresh `sitemap.xml` and `robots.txt` |
| `npm run build` | Runs `prebuild` then compiles the optimized production build into `dist/` |
| `npm run preview` | Starts a local web server to preview the built `dist/` files |
| `npm run lint` | Runs ESLint 10 across the codebase to check syntax and rules |

---

## Deployment

1. Use the project root for the Vercel deployment. Include `api/`, `vercel.json`, `public/`, `scripts/` and the Vite source. Uploading only `dist/` omits the contact and application handlers.
2. Run `npm ci`, `npm run lint` and `npm run build`. The build regenerates the sitemap and robots file. The output directory is `dist`.
3. Configure `RESEND_API_KEY`, `CONTACT_EMAIL`, `CAREERS_EMAIL` and a verified production `EMAIL_FROM` in the hosting environment. Keep these values server-side. Leave `VITE_HERO_VIDEO_URL` unset for the bundled desktop and mobile videos.
4. Use `npm run preview` for local frontend checks. Check the homepage, direct project URLs, service links and both forms. Production email delivery needs the hosted API handlers and configured sender.

---

## Company & Contact Information

**Neoriz Solutions**  
*Building digital experiences that move businesses forward.*

- **Headquarters**: Kochi Infopark, Kerala, India
- **Email**: [hello@neorizsolutions.com](mailto:hello@neorizsolutions.com)
- **Support**: [support@neorizsolutions.com](mailto:support@neorizsolutions.com)
- **Phone**: [+91 9447261739](tel:+919447261739) / [+91 7736361739](tel:+917736361739)
- **Website**: [neorizsolutions.com](https://neorizsolutions.com)
- **Hours**: Monday – Friday: 9:00 AM – 6:00 PM IST

---

&copy; 2026 Neoriz Solutions. All rights reserved.
