# The PV Hub - Frontend

Production-grade frontend for The PV Hub built with **Next.js 14 (App Router)**, **JavaScript (ES Modules/JSX)**, and **Tailwind CSS**.

## Features & Sections
- **Header / Navigation**: Sticky responsive navigation with desktop menu and mobile drawer.
- **Hero Section**: High-impact dark theme hero with value proposition, bullet highlights, and interactive ecosystem graphic (`hero-tools-ecosystem.svg`).
- **Live Stats**: Key metrics counter with animated count-up numbers.
- **Enterprise Products Showcase**: Interactive product rail with 8 enterprise platforms grouped in 3 suites (Procure-to-pay, Governance and control, Productivity and sales) with simulated live UI mockups.
- **AI & Intelligent Automation**: 5 ready-made AI solutions (Ledger Reconciliation, E-Comm Payment Reconciliation, Fraud Detection, Budgeting & Forecasting, AI Chatbot).
- **Custom Technology Implementation**: Tailored applications, low-code/no-code, custom AI, Power Platform, and enterprise workflow engineering.
- **AI Architecture Cockpit**: Interactive semi-circle SVG dial with rotating laser beam, dynamic node hover/click interactions, and live engine panel switching.
- **Why Organisations Work With Us**: 4-stage methodology pipeline (Start with the process, Choose the right approach, Build for practical use, Focus on implementation).
- **Selected Work (Case Studies)**: Interactive blueprint stage showcasing 7 real-world engagements with sectors, result lines, metrics, and 3-step execution pipelines.
- **Implementation Timeline**: Four-step rollout methodology from first conversation to go-live (Prepare & configure, Validate, Enable, Embed & improve).
- **About Us**: Company background, executive pillars, and team visual (`about-team.png`).
- **FAQ Accordion**: Interactive accordion with smooth open/close transitions.
- **Contact Form**: Direct contact inquiry form with submission confirmation.
- **Footer**: Brand links, mail contacts, product and solution directories, and legal notice.

## Directory Structure
```text
New Website/
├── app/
│   ├── globals.css      # Design tokens, variables, keyframe animations & utilities
│   ├── layout.jsx       # Root layout, metadata, viewport & fonts
│   └── page.jsx         # Homepage assembling all sections
├── components/
│   ├── Navbar.jsx       # Header & navigation
│   ├── Footer.jsx       # Footer & legal links
│   └── sections/
│       ├── Hero.jsx
│       ├── Stats.jsx
│       ├── Products.jsx
│       ├── AiIntelligentAutomation.jsx
│       ├── CustomTechnology.jsx
│       ├── AiArchitecture.jsx
│       ├── WhyWorkWithUs.jsx
│       ├── SelectedWork.jsx
│       ├── Implementation.jsx
│       ├── About.jsx
│       ├── Faq.jsx
│       └── Contact.jsx
├── data/
│   └── content.js       # Centralized content and structured datasets
├── lib/
│   └── utils.js         # Tailwind class merge utility
├── public/              # Brand logos, icons, SVG graphics, and team images
├── jsconfig.json        # Path alias configuration (@/*)
├── next.config.mjs      # Next.js production & static export configuration
├── tailwind.config.js   # Tailwind custom theme, colors & keyframes
└── package.json         # Pure JavaScript dependencies (no payment service)
```

## Getting Started

### Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build & Static Export
```bash
npm run build
```
Generates production artifacts ready for deployment.

