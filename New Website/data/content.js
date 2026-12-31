export const siteConfig = {
  name: "PVAdvisory",
  title: "PVAdvisory – Enterprise process automation",
  description:
    "Autonomous Enterprise AI. Six AI-powered platforms connect procurement, accounts payable, compliance, and fixed assets into one unified audit-ready layer.",
  contactEmail: "info@pvadvisory.in",
  careersEmail: "careers@pvadvisory.in",
};

export const statsData = [
  {
    prefix: "₹",
    number: 10,
    suffix: "M",
    label: "spend managed on our platforms (INR)",
  },
  {
    number: 10,
    suffix: "k+",
    label: "suppliers registered",
  },
  {
    number: 10,
    suffix: "+",
    label: "countries across Asia, the Middle East and Europe",
  },
  {
    number: 20,
    suffix: "+",
    label: "years of finance transformation experience",
  },
];

export const productsData = [
  // Group 1: Procure-to-pay
  {
    id: "pay-ally",
    name: "Pay-Ally",
    group: "Procure-to-pay",
    subtitle: "Procurement & spend control",
    badge: "Pay-Ally",
    title: "AI-powered, Real-time Assurance for Procure-to-Pay!",
    description:
      "Complete operational spend control, from purchase requisition and vendor ordering to receipt verification, invoice matching, and disbursement. Configurable approval matrices and automatic budget checks help enforce controls before money leaves.",
    chips: [
      "Approval workflows",
      "Budget threshold rules",
      "3-way invoice and PO match",
      "ERP integration",
      "Bank integration",
    ],
    ctaText: "Explore Pay-Ally",
    ctaLink: "/pay-ally",
    mockup: {
      collaborator: "Veronica · VP Finance",
      collaboratorRole: "blue",
      header: "PAY-ALLY · REQUISITION #PR-8490",
      rows: [
        { label: "Approval Workflows", value: "Matrix Configured", type: "tag-success" },
        { label: "Budget Thresholds", value: "Under Cap Validated", type: "tag-info" },
        { label: "3-Way Matching", value: "PO + GRN + Invoice Matched", type: "tag-success" },
        { label: "Disbursement Rail", value: "Direct Bank Rail Ready", type: "highlight-blue" },
      ],
      footerBadge: "SAP S/4HANA · Auto-Synced",
    },
  },
  {
    id: "vendor",
    name: "Vendor portal",
    group: "Procure-to-pay",
    subtitle: "Supplier onboarding & self-serve",
    badge: "Vendor portal",
    title: "Seamless Vendor Management, Smarter Collaboration!",
    description:
      "A single, secure interface for supplier onboarding, communication, and query resolution.",
    chips: [
      "Supplier onboarding",
      "Supplier communication",
      "PO Tracking & Digital Invoice Submission",
      "GSTIN & Bank Verification",
    ],
    ctaText: "Explore Vendor Portal",
    ctaLink: "/vendor-portal",
    mockup: {
      collaborator: "Apex Infra · Tier-1 Supplier",
      collaboratorRole: "dark",
      header: "VENDOR PORTAL · SELF-SERVE",
      rows: [
        { label: "Supplier Onboarding", value: "GSTIN & Bank Verified", type: "tag-success" },
        { label: "Communication", value: "Direct Query Resolution Active", type: "tag-info" },
        { label: "PO Tracking", value: "4 POs in Fulfillment", type: "text" },
        { label: "Digital Invoices", value: "Submitted & Acknowledged", type: "highlight-blue" },
      ],
      footerBadge: "Digital 2-Way Sync",
    },
  },
  {
    id: "ap",
    name: "AP automation",
    group: "Procure-to-pay",
    subtitle: "3-Way match & bank payouts",
    badge: "AP automation",
    title: "Effortless Accounts Payable, enabled with AI.",
    description:
      "A fast-deploying invoice processing module for finance teams that manage purchasing elsewhere. It reads invoice details automatically with OCR, runs a 3-way match and supports payment processing.",
    chips: [
      "Invoice processing",
      "OCR invoice reading",
      "3-way match",
      "Payment processing",
    ],
    ctaText: "Explore AP Automation",
    ctaLink: "/ap-automation",
    mockup: {
      collaborator: "Rohan · AP Specialist",
      collaboratorRole: "blue",
      header: "AP AUTOMATION · 3-WAY MATCH",
      rows: [
        { label: "Invoice Processing", value: "Direct Ingest from Email/Portal", type: "text" },
        { label: "OCR Invoice Reading", value: "18/18 Lines Read (100%)", type: "tag-success" },
        { label: "3-Way Match", value: "PO + GRN + Invoice Matched", type: "tag-info" },
        { label: "Payment Processing", value: "Queued for Settlement", type: "highlight-teal" },
      ],
      footerBadge: "OCR & 3-Way Verified",
    },
  },
  {
    id: "expense",
    name: "Expense",
    group: "Procure-to-pay",
    subtitle: "Automated policy & claims",
    badge: "Expense",
    title: "Intelligent Expense Claims. Maximum Efficiency.",
    description:
      "Digital reimbursement and corporate spend tracking with automated policy enforcement.",
    chips: [
      "AI Optical Receipt OCR",
      "Digital claims",
      "Corporate spend tracking",
      "Automated policy checks",
    ],
    ctaText: "Explore Expense",
    ctaLink: "/expense",
    mockup: {
      collaborator: "Neha · Expense Approver",
      collaboratorRole: "blue",
      header: "EXPENSE · CLAIM #EXP-5120",
      rows: [
        { label: "Digital Claims", value: "Corporate Travel & Expense", type: "text" },
        { label: "Receipt OCR", value: "3 Receipts Auto-Extracted", type: "tag-success" },
        { label: "Policy Checks", value: "Automated Policy Verified", type: "tag-info" },
        { label: "Reimbursement", value: "₹28,400 Approved", type: "highlight-blue" },
      ],
      footerBadge: "Digital Reimbursement Approved",
    },
  },

  // Group 2: Governance and control
  {
    id: "comp-ally",
    name: "Comp-Ally",
    group: "Governance and control",
    subtitle: "Statutory compliance & risk",
    badge: "Comp-Ally",
    title: "A Simple, Cloud-Based Tracking Software.",
    description:
      "Centralised portal to track internal deadlines with automated escalation paths. Keeps compliance documentation in one place, sends alerts and generates reports for leadership.",
    chips: [
      "Deadline tracking",
      "Automated escalation",
      "Compliance documentation",
      "Reports for leadership",
    ],
    ctaText: "Explore Comp-Ally",
    ctaLink: "/comp-ally",
    mockup: {
      collaborator: "Arjun · Compliance Officer",
      collaboratorRole: "yellow",
      header: "COMP-ALLY · STATUTORY TRACKING",
      rows: [
        { label: "Deadline Tracking", value: "T-3 Days to Filing Date", type: "text" },
        { label: "Automated Escalation", value: "Escalated to CFO", type: "tag-info" },
        { label: "Documentation", value: "Challans & Audit Evidence Attached", type: "tag-success" },
        { label: "Leadership Report", value: "Executive Summary Ready", type: "highlight-teal" },
      ],
      footerBadge: "Centralised Tracking Active",
    },
  },
  {
    id: "fam-ally",
    name: "Fam-Ally",
    group: "Governance and control",
    subtitle: "Fixed asset lifecycle & audit",
    badge: "Fam-Ally",
    title: "Fixed Asset Management, Simplified!",
    description:
      "For end-to-end asset lifecycle tracking and physical verification management.",
    chips: [
      "Asset lifecycle tracking",
      "Physical verification",
      "QR & RFID Mobile Scanning",
      "Automated WDV Depreciation",
    ],
    ctaText: "Explore Fam-Ally",
    ctaLink: "/fam-ally",
    mockup: {
      collaborator: "Gabe · Asset Manager",
      collaboratorRole: "teal",
      header: "FAM-ALLY · ASSET #AST-9021",
      rows: [
        { label: "Lifecycle Tracking", value: "Dell Blade Server R750", type: "text" },
        { label: "Physical Verification", value: "Mobile QR / RFID Scanned", type: "tag-success" },
        { label: "Depreciation", value: "Automated WDV Schedule", type: "tag-info" },
        { label: "Asset Register", value: "Active & Audit Verified", type: "highlight-blue" },
      ],
      footerBadge: "Physical Verification · Verified",
    },
  },

  // Group 3: Productivity and sales
  {
    id: "task",
    name: "Task",
    group: "Productivity and sales",
    subtitle: "Workflow & project execution",
    badge: "Task",
    title: "Organise Work. Keep Things Moving.",
    description:
      "Real-time visibility into activities, ownership and pending sign-offs.",
    chips: [
      "Activity tracking",
      "Clear ownership",
      "Pending sign-offs",
    ],
    ctaText: "Explore Task",
    ctaLink: "/task",
    mockup: {
      collaborator: "Priya · Operations Lead",
      collaboratorRole: "teal",
      header: "TASK · WORKFLOW TRACKER",
      rows: [
        { label: "Activity Tracking", value: "Month-End Operations Live", type: "text" },
        { label: "Clear Ownership", value: "Accountable Owners Assigned", type: "tag-success" },
        { label: "Pending Sign-offs", value: "2 Approvals Awaiting Review", type: "tag-info" },
        { label: "Timeline Status", value: "On Schedule · Zero Bottlenecks", type: "highlight-teal" },
      ],
      footerBadge: "Real-time Visibility · Synced",
    },
  },
  {
    id: "crm",
    name: "CRM",
    group: "Productivity and sales",
    subtitle: "Pipeline & account tracking",
    badge: "CRM",
    title: "Every Customer Interaction, Connected.",
    description:
      "A streamlined commercial CRM to track the sales pipeline and client lifecycle.",
    chips: [
      "Sales pipeline",
      "Client lifecycle",
      "Customer interactions",
    ],
    ctaText: "Explore CRM",
    ctaLink: "/crm",
    mockup: {
      collaborator: "Vikram · VP Client Solutions",
      collaboratorRole: "blue",
      header: "CRM · COMMERCIAL PIPELINE",
      rows: [
        { label: "Sales Pipeline", value: "Contract Negotiation (90%)", type: "tag-info" },
        { label: "Client Lifecycle", value: "Key Enterprise Account Active", type: "tag-success" },
        { label: "Customer Interactions", value: "All Meetings & Calls Connected", type: "text" },
        { label: "Forecast Volume", value: "₹4,800,000 Expected Value", type: "highlight-blue" },
      ],
      footerBadge: "Customer Interactions Synced",
    },
  },

  // Group 4: Reconciliation
  {
    id: "recon",
    name: "Recon",
    group: "Reconciliation",
    subtitle: "Payment reconciliation",
    badge: "Recon",
    title: "Automated Payment Reconciliation, Built for Accuracy.",
    description:
      "AI-powered matching of payment settlements against order, gateway, and bank transaction records—automatically identifying fee discrepancies, short payouts, and unresolved mismatches.",
    chips: [
      "Payment settlement matching",
      "Order & gateway reconciliation",
      "Discrepancy & short-payout alerts",
      "Audit-ready exception tracking",
    ],
    ctaText: "Explore Recon",
    ctaLink: "/ai-automation",
    mockup: {
      collaborator: "Ananya · Recon Controller",
      collaboratorRole: "blue",
      header: "RECON · PAYMENT RECONCILIATION",
      rows: [
        { label: "Order-to-Payout Match", value: "99.4% Auto-Reconciled", type: "tag-success" },
        { label: "Gateway & Bank Sync", value: "Settlements Verified", type: "tag-info" },
        { label: "Short Payouts Flagged", value: "12 Exceptions Queued", type: "text" },
        { label: "Settlement Audit", value: "Audit Trail Export Ready", type: "highlight-blue" },
      ],
      footerBadge: "Payment Reconciliation · Synced",
    },
  },
];

export const aiIntelligentAutomationData = {
  eyebrow: "AI & Automation",
  heading: "AI and intelligent automation",
  intro:
    "Ready-made AI solutions that we customise to your data and processes.",
  solutions: [
    {
      id: "ledger-reconciliation",
      title: "Ledger Reconciliation",
      description:
        "AI-powered matching of vendor and customer ledger records to identify discrepancies, improve accuracy and give visibility into unresolved mismatches.",
      icon: "Scale",
      tag: "Ledger Matching",
    },
    {
      id: "ecomm-reconciliation",
      title: "E-Comm Payment Reconciliation",
      description:
        "Uses AI to automate the matching of e-commerce settlements against order, payment, and transaction records.",
      icon: "CreditCard",
      tag: "Settlement Audit",
    },
    {
      id: "fraud-detection",
      title: "Fraud Detection using AI",
      description:
        "Analyses expense patterns to flag unusual transactions, potential fraud or policy deviations.",
      icon: "ShieldAlert",
      tag: "Anomaly Detection",
    },
    {
      id: "budgeting-forecasting",
      title: "Budgeting & Forecasting",
      description:
        "Supports budgeting, forecasting and financial reporting through a centralised platform.",
      icon: "TrendingUp",
      tag: "Predictive Analytics",
    },
    {
      id: "ai-chatbot",
      title: "AI Chatbot",
      description:
        "Tailored AI chatbots that respond to common questions with relevant, contextual information.",
      icon: "Bot",
      tag: "Conversational Query",
    },
  ],
};

export const customTechData = {
  eyebrow: "Custom Engineering",
  heading: "Custom technology implementation and automation",
  intro:
    "Tailored systems and automated workflows engineered around the way your enterprise actually works.",
  bullets: [
    {
      title: "Tailored application development",
      description:
        "Custom-built web and business applications engineered to fit specific enterprise workflows and compliance requirements.",
      icon: "Code2",
    },
    {
      title: "Low-code/no-code automation",
      description:
        "Rapid operational automation pipelines that eliminate manual handoffs, reduce human errors, and accelerate throughput.",
      icon: "Workflow",
    },
    {
      title: "Custom-built AI solutions",
      description:
        "Proprietary machine learning models and intelligent pipelines aligned with your unique business data and processes.",
      icon: "Cpu",
    },
    {
      title: "Microsoft Power Platform solutions",
      description:
        "Enterprise-grade solutions using Power Apps, Power Automate, and Power BI integrated seamlessly with existing systems.",
      icon: "Layers",
    },
    {
      title: "Workflow automation and enterprise technology implementation",
      description:
        "End-to-end implementation and system integration ensuring new technology operates smoothly alongside existing IT investments.",
      icon: "GitBranch",
    },
  ],
};

export const aiEnginesData = [
  {
    id: "ocr",
    name: "Neural AI OCR",
    tagline: "99%+ Precision",
    cx: "154",
    cy: "84",
    metric: "99.2% Line-Item Accuracy",
    title: "Neural OCR that reads complex invoices in sub-seconds.",
    description:
      "Eliminates manual keying. Deep learning document models parse PDFs, mobile scans, and skewed receipts — extracting line items, GSTIN, PAN, and IFSC with zero errors.",
    checklist: [
      "Multi-page PDF, photo & mobile receipt parsing",
      "Multi-slab GST (CGST/SGST/IGST) & TDS auto-check",
      "Automatic skew and low-resolution noise correction",
    ],
  },
  {
    id: "match",
    name: "3-Way Auto Match",
    tagline: "Zero Discrepancies",
    cx: "207",
    cy: "161",
    metric: "Sub-Second Triangulation",
    title: "Automated 3-way match before POs turn into payouts.",
    description:
      "Continuous algorithmic correlation across POs, Goods Receipts (GRN), and Invoices. Identifies rate creep, quantity variances, and automatically deducts unsettled advance payments.",
    checklist: [
      "Line-by-line rate, quantity & tax code reconciliation",
      "Automated deduction of supplier advances with audit log",
      "Exception routing only when tolerances are breached",
    ],
  },
  {
    id: "risk",
    name: "Risk & Fraud Guard",
    tagline: "Dynamic Anomaly Scoring",
    cx: "207",
    cy: "259",
    metric: "Proactive Fraud Guard",
    metricType: "danger",
    title: "Dynamic vendor risk scoring that catches fraud pre-audit.",
    description:
      "Continuous background surveillance across your vendor master. Flags duplicate invoices, shared bank accounts between entities, and unverified MSME claims before payment leaves.",
    checklist: [
      "Duplicate invoice & reference number cross-check",
      "Cross-entity bank account match & conflict alert",
      "Live MSME Udyam status & statutory 45-day tracking",
    ],
  },
  {
    id: "copilot",
    name: "AI Co-Pilot",
    tagline: "Natural Language Queries",
    cx: "154",
    cy: "336",
    metric: "Instant Operational Intelligence",
    title: "Natural-language enterprise intelligence for finance teams.",
    description:
      "Ask complex finance questions in plain English. Get instant audit-ready answers, invoice status lookups, and cashflow projections directly from your transactional data.",
    checklist: [
      "Plain English queries over ERP, banking & invoices",
      "Granular role-based data permissions and encryption",
      "Direct deep links to verified source documents",
    ],
  },
];

export const implementationData = {
  eyebrow: "Implementation",
  heading: "From first conversation to go-live",
  description:
    "Implementation often decides whether a rollout works. We run it ourselves, so the process that goes live is the one we agreed with your team. Product rollouts typically take two weeks. Custom work is scoped individually.",
  steps: [
    {
      num: "01",
      phase: "Days 1–4",
      title: "Prepare & configure",
      subtitle: "Start with your business, not a blank system.",
      description:
        "We understand your existing processes, data and approval requirements, then configure the platform around the way your teams actually work.",
      deliverables: [
        "Map current processes and approval matrices",
        "Set up business, vendor, and master data",
        "Configure validation rules and ERP / bank connections",
      ],
    },
    {
      num: "02",
      phase: "Days 5–8",
      title: "Validate",
      subtitle: "Make sure it works before you go live.",
      description:
        "Your team tests real workflows and transactions, giving you the opportunity to identify gaps and refine the setup before moving to production.",
      deliverables: [
        "Test key transactions in a controlled sandbox",
        "Validate approval hierarchies and threshold rules",
        "Incorporate team feedback and lock the setup",
      ],
    },
    {
      num: "03",
      phase: "Days 9–12",
      title: "Enable",
      subtitle: "Get your people ready for the change.",
      description:
        "Role-based training helps users understand how the system fits into their day-to-day work, making the transition easier across teams.",
      deliverables: [
        "Role-specific walkthroughs for finance, procurement and ops",
        "Hands-on practice on real business scenarios",
        "Go-live readiness sign-off across all stakeholders",
      ],
    },
    {
      num: "04",
      phase: "From Day 13",
      title: "Embed & improve",
      subtitle: "Keep the momentum after launch.",
      description:
        "Once live, our team stays through the first cycles, clearing early issues and tuning the setup as transaction volumes settle.",
      deliverables: [
        "Dedicated hypercare and live transaction monitoring",
        "Fast resolution of early user queries and edge cases",
        "Ongoing guidance and tuning to maximize adoption",
      ],
    },
  ],
};

export const whyWorkWithUsData = {
  eyebrow: "Our Approach",
  heading: "Why organisations work with us",
  intro:
    "A technology solution is only as useful as its fit with the business. Our approach brings process understanding and technology capability together, helping translate operational requirements into solutions that can be put to work.",
  points: [
    {
      num: "01",
      step: "01 / PROCESS",
      title: "Start with the process",
      tag: "People & Workflows",
      description:
        "Understand the people, workflows, and requirements behind the challenge.",
      details: [
        "Map day-to-day operational realities and edge cases",
        "Engage stakeholders across finance, procurement, and ops",
        "Isolate manual bottlenecks and compliance pain-points",
      ],
      icon: "Users",
    },
    {
      num: "02",
      step: "02 / APPROACH",
      title: "Choose the right approach",
      tag: "Fit & Architecture",
      description:
        "Assess whether an existing product, custom application, AI solution or automation is the best fit.",
      details: [
        "Objective fit-gap analysis against existing platforms",
        "Evaluate ready-made software vs. custom engineering",
        "Design for interoperability with current ERP and banking tools",
      ],
      icon: "Compass",
    },
    {
      num: "03",
      step: "03 / PRACTICAL USE",
      title: "Build for practical use",
      tag: "Real-World Utility",
      description:
        "Develop solutions around real workflows and the information teams need.",
      details: [
        "Tailor interfaces to match real operating habits",
        "Automate routine validations while keeping controls visible",
        "Equip managers with reliable, audit-ready data feeds",
      ],
      icon: "Layers",
    },
    {
      num: "04",
      step: "04 / IMPLEMENTATION",
      title: "Focus on implementation",
      tag: "Execution & Adoption",
      description:
        "Help move the solution from concept into the working environment.",
      details: [
        "Directly managed deployment led by our senior team",
        "Hands-on user onboarding, training, and cutover support",
        "Hypercare through initial cycles as transaction volumes settle",
      ],
      icon: "CheckCircle2",
    },
  ],
};

export const selectedWorkData = {
  eyebrow: "Proven Impact",
  heading: "Selected work",
  intro:
    "Representative engagements demonstrating how process depth and modern technology deliver measurable operational and financial results.",
  projects: [
    {
      id: "p2p",
      tab: "AI Procure-to-Pay",
      title: "AI-enabled procure-to-pay",
      sector: "Enterprise Retail & Multi-Entity Commerce",
      resultLine:
        "85% reduction in PO approval cycle time and zero duplicate payments across 12 legal entities.",
      description:
        "End-to-end procurement digitisation replacing fragmented email requests and spreadsheets with automated approval matrices, neural OCR 3-way matching, and direct host-to-host bank payouts.",
      stats: [
        { value: "85%", label: "Faster PO release" },
        { value: "0", label: "Duplicate payments" },
        { value: "100%", label: "Audit trail compliance" },
      ],
      pipeline: [
        {
          num: "01 / REQUISITION",
          title: "Smart Requisitioning",
          desc: "Self-serve departmental requisitions with automatic budget cap checks and dynamic approvals.",
          status: "Budget-checked",
        },
        {
          num: "02 / 3-WAY MATCH",
          title: "Neural Invoice Match",
          desc: "Algorithmic line-item triangulation across PO, Goods Receipt (GRN), and vendor invoices.",
          status: "Zero variance",
        },
        {
          num: "03 / DISBURSEMENT",
          title: "Direct Bank Payout",
          desc: "Scheduled settlements through integrated corporate banking rails with tamper-evident logs.",
          status: "Live bank sync",
        },
      ],
    },
    {
      id: "agent",
      tab: "Enterprise AI Agent",
      title: "Enterprise AI agent",
      sector: "Corporate Finance & Shared Services",
      resultLine:
        "< 3 second query resolution time and over 90% reduction in ad-hoc financial reporting requests.",
      description:
        "Conversational enterprise copilot trained on company chart of accounts, invoice records, and bank feeds, empowering finance leaders to query complex multi-entity financials in plain English.",
      stats: [
        { value: "< 3s", label: "Query response time" },
        { value: "-90%", label: "Ad-hoc reporting load" },
        { value: "100%", label: "Data encryption at rest" },
      ],
      pipeline: [
        {
          num: "01 / INGESTION",
          title: "Secure Enterprise Sync",
          desc: "Continuous vector indexing of ERP ledgers, banking statements, and scanned invoices.",
          status: "Sub-second sync",
        },
        {
          num: "02 / REASONING",
          title: "Financial LLM Engine",
          desc: "Trained on corporate accounting standards with strict role-based permission boundaries.",
          status: "Audited logic",
        },
        {
          num: "03 / VERIFICATION",
          title: "Sourced Audit Defense",
          desc: "Every response includes instant click-through links to underlying transaction vouchers.",
          status: "Evidence-backed",
        },
      ],
    },
    {
      id: "cash-app",
      tab: "Cash Application",
      title: "Cash application automation",
      sector: "Wholesale Distribution & B2B Services",
      resultLine:
        "94% straight-through cash matching and 4-day reduction in month-end accounts receivable closing.",
      description:
        "Intelligent ingestion of unstructured bank statements and remittance advices across email attachments and customer portals, matching payments against open AR invoices with machine learning.",
      stats: [
        { value: "94%", label: "Straight-through match" },
        { value: "-4 Days", label: "Faster AR close" },
        { value: "Zero", label: "Unallocated cash" },
      ],
      pipeline: [
        {
          num: "01 / EXTRACTION",
          title: "Multi-Source Ingestion",
          desc: "AI OCR reads PDF, Excel, and image remittance advice received from diverse payer portals.",
          status: "Auto-parsed",
        },
        {
          num: "02 / ALGORITHM",
          title: "Multi-Factor Reconciliation",
          desc: "ML models match partial payments, discount variances, and tax deductions to open invoices.",
          status: "Confidence scored",
        },
        {
          num: "03 / POSTING",
          title: "Automated Ledger Posting",
          desc: "Straight-through posting of cleared cash directly into ERP accounts receivable sub-ledgers.",
          status: "Sub-ledger updated",
        },
      ],
    },
    {
      id: "pricing",
      tab: "Pricing Insights",
      title: "AI competitor and pricing insights",
      sector: "Consumer Goods & E-Commerce",
      resultLine:
        "+14% gross margin expansion and automated alerts within 15 minutes of competitor repricing.",
      description:
        "Autonomous market surveillance system tracking competitor product catalogs, discount patterns, and inventory fluctuations to provide real-time margin-preserving repricing recommendations.",
      stats: [
        { value: "+14%", label: "Gross margin gain" },
        { value: "15 min", label: "Alert turnaround" },
        { value: "10k+", label: "Daily SKUs monitored" },
      ],
      pipeline: [
        {
          num: "01 / SURVEILLANCE",
          title: "Catalog Web Crawl",
          desc: "Continuous autonomous monitoring of competitor storefronts, promotions, and stock levels.",
          status: "Hourly scrape",
        },
        {
          num: "02 / ANALYTICS",
          title: "Elasticity Modeling",
          desc: "Machine learning models compute cross-elasticity and predict volume impact per price band.",
          status: "Predictive model",
        },
        {
          num: "03 / ACTION",
          title: "Dynamic Price Trigger",
          desc: "Actionable repricing alerts and automated ERP rate sync within pre-approved margin caps.",
          status: "Margin-locked",
        },
      ],
    },
    {
      id: "power-app",
      tab: "Power App Automation",
      title: "Power App workflow automation",
      sector: "Field Operations & Facility Logistics",
      resultLine:
        "Live in 4 weeks, delivering 70% faster incident resolution and 100% SLA compliance.",
      description:
        "Replacement of paper checklists and manual email chains with a responsive Microsoft Power App, automated approval flows via Power Automate, and executive dashboards in Power BI.",
      stats: [
        { value: "4 Weeks", label: "From brief to go-live" },
        { value: "70%", label: "Faster incident turnaround" },
        { value: "100%", label: "SLA compliance" },
      ],
      pipeline: [
        {
          num: "01 / CAPTURE",
          title: "Mobile Form Inception",
          desc: "Field engineers log equipment inspections, photo proofs, and GPS pins via Power Apps.",
          status: "Mobile-ready",
        },
        {
          num: "02 / ORCHESTRATION",
          title: "Power Automate Rules",
          desc: "Conditional triggers route high-severity exceptions immediately to engineers via Teams.",
          status: "Zero-delay routing",
        },
        {
          num: "03 / TELEMETRY",
          title: "Live Power BI Cockpit",
          desc: "Real-time management dashboard tracking SLA response times, backlog, and team throughput.",
          status: "Executive view",
        },
      ],
    },
    {
      id: "manufacturing",
      tab: "Manufacturing Tools",
      title: "Manufacturing process and profitability tools",
      sector: "Industrial Manufacturing & Process Plants",
      resultLine:
        "12% reduction in scrap material variance and transparent batch-level gross margin visibility.",
      description:
        "Custom shopfloor tracking application logging raw material consumption, machine operating hours, and labor times to calculate true landed batch profitability and identify scrap leaks.",
      stats: [
        { value: "-12%", label: "Scrap variance" },
        { value: "100%", label: "Batch traceability" },
        { value: "Real-time", label: "Landed cost accuracy" },
      ],
      pipeline: [
        {
          num: "01 / SHOPFLOOR",
          title: "Batch Terminal Logging",
          desc: "Ruggedized touchscreens capture operator runs, machine cycle times, and scrap rejects.",
          status: "Live terminal data",
        },
        {
          num: "02 / VARIANCE",
          title: "BOM Reconciliation",
          desc: "Automated engine flags discrepancies between standard BOM expectations and actual consumption.",
          status: "Variance detected",
        },
        {
          num: "03 / MARGIN",
          title: "Batch Margin Analytics",
          desc: "Instant visibility into true unit costs and SKU profitability before goods ship to clients.",
          status: "True margin visible",
        },
      ],
    },
    {
      id: "compliance",
      tab: "Compliance Tracking",
      title: "Compliance tracking",
      sector: "Statutory Governance & Regulatory Affairs",
      resultLine:
        "Zero missed statutory deadlines and 100% audit-ready documentation across 20+ entities.",
      description:
        "Multi-jurisdiction compliance tracker centralizing corporate statutory obligations, tax filings, and regulatory returns with dynamic escalation trees to prevent late penalties.",
      stats: [
        { value: "Zero", label: "Penalty exposure" },
        { value: "20+", label: "Legal entities mapped" },
        { value: "100%", label: "Digital evidence vault" },
      ],
      pipeline: [
        {
          num: "01 / CALENDAR",
          title: "Dynamic Obligation Radar",
          desc: "Automated calendar tracking filings across GST, TDS, PF, ROC, and environmental licenses.",
          status: "Auto-updated",
        },
        {
          num: "02 / EVIDENCE",
          title: "Challan & Proof Vault",
          desc: "Compliance officers upload payment challans and acknowledgments into a tamper-evident store.",
          status: "Tamper-evident",
        },
        {
          num: "03 / ESCALATION",
          title: "Proactive Escalation Ladder",
          desc: "Automated alerts escalate to department heads and leadership if a deadline nears without proof.",
          status: "Zero lapse risk",
        },
      ],
    },
  ],
};

export const faqsData = [
  {
    question: "Will it integrate with our ERP?",
    answer:
      "Pay-Ally connects to ERPs and banks. For our other products and for custom solutions, we look at integration at the start, based on your systems and what you need.",
  },
  {
    question: "How long does implementation take?",
    answer:
      "Most rollouts go live in two weeks, depending on how many business processes and legal entities are in scope.",
  },
  {
    question: "How is our data protected?",
    answer:
      "We are GDPR compliant and ISO certified. Access is role-based and every action is recorded in an audit trail.",
  },
  {
    question: "Do we have to replace our existing systems?",
    answer:
      "No. Our products work alongside your existing systems and automate the work around them.",
  },
  {
    question: "Who supports us after go-live?",
    answer:
      "The same team that implemented it. We stay through the initial cycles, clear early issues, and tune the setup as transaction volumes settle.",
  },
  {
    question: "Can we start with just one product?",
    answer:
      "Yes. Our products work on their own, so you can start with the process that matters most and add others as your needs grow.",
  },
  {
    question: "Do you offer ready-to-use software products as well as custom solutions?",
    answer:
      "Yes. We offer ready-to-use software products like Pay-Ally, Comp-Ally, and Fam-Ally, while also building custom applications, AI agents, and workflow automations tailored to unique enterprise requirements.",
  },
  {
    question: "Can you help us identify where AI or automation would add value?",
    answer:
      "Yes. We review your existing workflows and transaction points to identify where manual effort, bottlenecks, or error risks exist, then recommend whether ready-made software, custom AI, or low-code automation delivers the highest return.",
  },
  {
    question: "Can you build AI solutions for specific business processes?",
    answer:
      "Yes. We build custom-trained AI solutions—such as automated ledger reconciliations, invoice OCR extraction, anomaly detection, and conversational copilots—engineered around your proprietary data and business rules.",
  },
  {
    question: "What should we have ready before discussing a requirement?",
    answer:
      "A clear understanding of the operational pain point, the teams or entities involved, and an outline of your current tools or systems. We help map the detailed workflows and technical requirements during our initial conversation.",
  },
];

