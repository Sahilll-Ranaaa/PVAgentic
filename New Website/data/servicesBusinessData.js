/**
 * Merged content for Services (from pvadvisory.in) and Business tiers
 * (from existing PVAdvisory specifications) in the New Website theme.
 */

export const ddimMethodology = [
  {
    step: "01",
    title: "Diagnosis",
    description:
      "To be able to provide an effective solution, it is imperative to diagnose the problem, understand where we are and where we want to be.",
  },
  {
    step: "02",
    title: "Design",
    description:
      "We collaborate with your key personnel and teams to design the implementation plan aligned to your goals. Involvement of your teams is crucial to this process as it leads to greater buy-in from the people who will eventually drive this change.",
  },
  {
    step: "03",
    title: "Implement",
    description:
      "This phase is equally critical as the design phase. Once the design and timelines are agreed, we partner in the execution of the plan.",
  },
  {
    step: "04",
    title: "Measure",
    description:
      "We constantly monitor the effectiveness of the change initiative and report the deviations and causes to the management.",
  },
];

export const servicesPagesData = {
  consulting: {
    slug: "/consulting",
    eyebrow: "What We Do · Advisory",
    heroTitleLead: "Strategic Consulting built for",
    heroTitleAccent: "measurable execution.",
    heroSubtitle:
      "Strategic and advisory solutions aimed at optimizing financial processes, managing risk, enhancing operational efficiency, and driving sustainable business transformation.",
    primaryCta: { label: "Discuss a Consulting Engagement", href: "/contact" },
    secondaryCta: { label: "Explore Key Services", href: "#offerings" },
    heroHighlights: [
      {
        label: "65+ Years Expertise",
        detail: "Founded by ex-EY senior professionals across diverse verticals",
      },
      {
        label: "Implementation Focus",
        detail: "Hands-on execution beyond strategy decks to close market gaps",
      },
      {
        label: "DDIM Framework",
        detail: "Structured Diagnosis, Design, Implement & Measure lifecycle",
      },
    ],
    overviewTitle: "Bridging Strategy and Finance Execution",
    overviewImage: "/services/consulting.webp",
    overviewImageAlt: "PV Advisory strategic consulting partnership",
    overviewParagraphs: [
      "In today's dynamic business landscape, it has become increasingly crucial for companies to equip themselves with the necessary tools and resources to adapt to the ever-changing market demands.",
      "Consulting services are essential for businesses seeking to navigate the complex world of finance while pursuing organizational growth and change. These services encompass a range of strategic and advisory solutions aimed at optimizing financial processes, enhancing operational efficiency, and driving sustainable transformation. We bring expertise to help clients make informed decisions, manage risk, improve financial performance, and adapt to evolving market dynamics.",
      "Through a combination of financial analysis, technology integration, and strategic planning, our services enable companies to stay competitive, resilient, and agile in an ever-changing business landscape.",
      "There is a huge gap in the market between demand and supply of implementation services and we have the right mix of passion, expertise and self-belief that we can tremendously contribute to our customers' businesses. Our goal is to help organizations streamline their finance functions and enhance their overall efficiency and effectiveness.",
    ],
    offeringsEyebrow: "Key Services",
    offeringsHeading: "Four core advisory pillars for modern finance.",
    offeringsIntro:
      "From redesigning finance functions and fractional CFO leadership to internal controls and statutory compliance.",
    offerings: [
      {
        title: "Finance Transformation",
        icon: "Workflow",
        items: [
          "Finance Function Effectiveness",
          "Designing of Finance processes",
          "Performance Improvements",
          "Power Apps Automations",
        ],
      },
      {
        title: "Strategic CFO",
        icon: "Compass",
        items: [
          "Oversight of finance function",
          "Business partnering with CEOs",
          "Culture building",
          "Finance Function Effectiveness",
          "Assistance in Fund Raising",
          "Preparation of Pitch deck & Information Memorandum",
          "Business plan creation",
        ],
      },
      {
        title: "Managed Services",
        icon: "Briefcase",
        items: [
          "Corporate Secretarial Compliances",
          "Bookkeeping and Accounting Services",
          "Financial Planning & Analysis",
          "Indirect Tax Advisory and Compliances",
          "Business Intelligence and Data Visualization and Analysis",
        ],
      },
      {
        title: "Financial Risk Advisory",
        icon: "ShieldCheck",
        items: [
          "Due Diligence Review",
          "Internal Audit",
          "Internal Controls and SOP Implementation",
        ],
      },
    ],
    relatedHeading: "Platforms That Accelerate Consulting Delivery",
    relatedLinks: [
      { name: "Pay-Ally", tagline: "AI-Powered P2P Assurance", href: "/pay-ally" },
      { name: "Comp-Ally", tagline: "Cloud Compliance Tracking", href: "/comp-ally" },
      { name: "Fam-Ally", tagline: "Fixed Asset Management", href: "/fam-ally" },
      { name: "Case Studies", tagline: "View Real Transformation Results", href: "/case-studies" },
    ],
  },

  "startup-solutions": {
    slug: "/startup-solutions",
    eyebrow: "What We Do · Growth",
    heroTitleLead: "Startup Solutions built so founders focus on",
    heroTitleAccent: "their core business.",
    heroSubtitle:
      "A holistic outsourced finance, HR, and compliance ecosystem designed to support startups and SMEs from initial incorporation through investor readiness.",
    primaryCta: { label: "Partner With Our Startup Team", href: "/contact" },
    secondaryCta: { label: "Explore Key Services", href: "#offerings" },
    heroHighlights: [
      {
        label: "Company Setup to Scale",
        detail: "Complete operational backbone from incorporation to growth",
      },
      {
        label: "Virtual CFO & FP&A",
        detail: "Board-ready reporting, budgeting, and fundraising preparation",
      },
      {
        label: "Ongoing Compliance",
        detail: "Structured HR, finance, and regulatory execution handled for you",
      },
    ],
    overviewTitle: "A Trusted Partner for Startups & Growing SMEs",
    overviewImage: "/services/startup-solutions.webp",
    overviewImageAlt: "Startup founders collaborating with finance advisors",
    overviewParagraphs: [
      "Start-up solutions is an outsourced service that provides a holistic ecosystem to start-ups and small and medium enterprises.",
      "It provides specialised services from setting up of the businesses to managing their support functions like finance, human resources and ongoing compliances.",
      "For an entrepreneur, managing these non-core activities consumes a lot of time and effort which can be invested in their core business. Start-ups and SMEs need a trusted business partner who can manage all the non-core functions so that the business owner can focus on their core businesses.",
    ],
    offeringsEyebrow: "Key Services",
    offeringsHeading: "Eight building blocks for resilient early-stage scale.",
    offeringsIntro:
      "Pick the exact advisory, operational, and investor-readiness capabilities your team needs at its current stage.",
    offerings: [
      {
        title: "Managed Services",
        icon: "Briefcase",
        summary:
          "Day-to-day finance, accounting, and compliance operations managed reliably without building an internal back-office team from scratch.",
      },
      {
        title: "Virtual CFO",
        icon: "Compass",
        summary:
          "Experienced CFO oversight guiding cash runway, unit economics, capital allocation, and board-level financial decisions.",
      },
      {
        title: "Financial Planning and Analysis",
        icon: "BarChart3",
        summary:
          "Structured budgeting, rolling forecasts, and variance analysis to keep leadership informed before key growth inflection points.",
      },
      {
        title: "Facilitate Business Strategy",
        icon: "TrendingUp",
        summary:
          "Practical commercial alignment connecting financial projections, pricing models, and expansion plans with real market execution.",
      },
      {
        title: "Analytics",
        icon: "PieChart",
        summary:
          "Clean MIS metrics and operational visibility dashboards turning transaction data into clear management insights.",
      },
      {
        title: "Policies, Processes and Procedures",
        icon: "FileCheck2",
        summary:
          "Well-documented SOPs, approval workflows, and governance manuals built early so scale never breaks operational control.",
      },
      {
        title: "Due Diligence",
        icon: "ShieldCheck",
        summary:
          "Pre-investment and statutory diligence reviews ensuring financial records, tax filings, and contracts hold up under scrutiny.",
      },
      {
        title: "Investment Memorandum",
        icon: "FileText",
        summary:
          "Investor-ready pitch decks, financial models, and structured investment memorandums tailored for fundraising conversations.",
      },
    ],
    relatedHeading: "Ready-to-Deploy Tools for Growing Startups",
    relatedLinks: [
      { name: "AP Automation", tagline: "AI-Enabled Accounts Payable", href: "/ap-automation" },
      { name: "Expense", tagline: "Intelligent Expense Claims", href: "/expense" },
      { name: "Tasks", tagline: "Organise & Track Work", href: "/task" },
      { name: "CRM", tagline: "Connected Customer Interactions", href: "/crm" },
    ],
  },

  outsourcing: {
    slug: "/outsourcing",
    eyebrow: "What We Do · Managed Ops",
    heroTitleLead: "Global Outsourcing engineered for",
    heroTitleAccent: "cost-efficiency and scale.",
    heroSubtitle:
      "Delegate finance, assurance, data analytics, technology, and back-office operations to specialized teams in India without compromising on quality or control.",
    primaryCta: { label: "Discuss Managed Operations", href: "/contact" },
    secondaryCta: { label: "Explore Service Lines", href: "#offerings" },
    heroHighlights: [
      {
        label: "F&A & Treasury",
        detail: "Procure-to-Pay, Record-to-Report, reporting & daily transactions",
      },
      {
        label: "SOX & Assurance",
        detail: "Rigorous vouching, data organisation & compliance execution",
      },
      {
        label: "India Delivery Hub",
        detail: "Deep domain talent combining process rigor and modern SaaS",
      },
    ],
    overviewTitle: "Global Talent. Disciplined Execution.",
    overviewImage: "/services/outsourcing.webp",
    overviewImageAlt: "Global finance and technology outsourcing collaboration",
    overviewParagraphs: [
      "Outsourcing services is a business practice where a company delegates specific tasks or functions to external service providers. This strategic approach allows businesses to focus on their core competencies while benefiting from the expertise and cost-efficiency of specialized service providers. Outsourcing can help companies reduce operational costs, improve scalability, access global talent, and enhance overall efficiency, making it a valuable tool in today's competitive business landscape.",
      "We are a renowned global firm specializing in outsourcing services. With a strong presence across the world, we offer expert solutions in various domains. Our extensive experience and diverse team make us a top choice for businesses seeking outsourcing partnerships.",
      "We are primarily based in India which is a prime destination for outsourcing due to its blend of cost-effectiveness and high-quality services. Its vast talent pool, technological prowess, and English proficiency make it an ideal choice for global businesses looking to enhance efficiency and reduce operational costs without compromising on excellence.",
    ],
    offeringsEyebrow: "Key Services",
    offeringsHeading: "Five specialized outsourcing verticals.",
    offeringsIntro:
      "Flexible delivery models across core finance, audit assurance, analytics, custom engineering, and back-office teams.",
    offerings: [
      {
        title: "Finance & Accounts",
        icon: "Landmark",
        items: [
          "Procure to Pay",
          "Record to Report",
          "Treasury Management",
          "Reporting",
          "Transactions",
        ],
      },
      {
        title: "Assurance",
        icon: "ShieldCheck",
        items: [
          "Data Organising",
          "Vouching",
          "Number crunching",
          "SOX Compliances",
        ],
      },
      {
        title: "Data Analytics",
        icon: "BarChart3",
        items: [
          "Business Intelligence Dashboards",
          "Data Cleansing",
          "Data Migration",
          "Data analytics using Microsoft and other tools",
        ],
      },
      {
        title: "Technology",
        icon: "Code2",
        items: [
          "Customized Application Development",
          "Application Support Services",
          "Managed IT Services",
          "Software-as-a-Service (SaaS)",
        ],
      },
      {
        title: "Other Back-Office Services",
        icon: "Headphones",
        items: ["Report writing and preparations", "Customer support"],
      },
    ],
    relatedHeading: "Platforms Powering Our Managed Operations",
    relatedLinks: [
      { name: "Pay-Ally", tagline: "AI-Powered P2P Assurance", href: "/pay-ally" },
      { name: "Vendor Portal", tagline: "Seamless Vendor Collaboration", href: "/vendor-portal" },
      { name: "AP Automation", tagline: "AI-Enabled Accounts Payable", href: "/ap-automation" },
      { name: "AI & Automation", tagline: "Explore Enterprise Workflows", href: "/ai-automation" },
    ],
  },
};

export const businessPagesData = {
  "small-business": {
    slug: "/small-business",
    eyebrow: "Business Solutions · Startups & Small",
    heroTitleLead: "Smart, affordable solutions for",
    heroTitleAccent: "small-sized businesses.",
    heroSubtitle:
      "Low-cost, easy-to-use solutions for small businesses and startups. Leverage our expertise to drive growth and success.",
    primaryCta: { label: "Start With Our Team", href: "/contact" },
    secondaryCta: { label: "See Key Benefits", href: "#offerings" },
    heroHighlights: [
      {
        label: "Zero Complexity",
        detail: "Straightforward setup built to minimize team learning curves",
      },
      {
        label: "Modular Adoption",
        detail: "Start with one process or product and expand when ready",
      },
      {
        label: "Built for ROI",
        detail: "Lean implementation tailored to growing budgets",
      },
    ],
    overviewTitle: "Right-Sized Foundations Without Enterprise Bloat",
    overviewParagraphs: [
      "Growing businesses and startups need financial visibility, clean expense tracking, and compliant workflows from day one—without spending months on heavy software deployments or building large internal back-office teams.",
      "With PVAdvisory's Startup Solutions, you combine fast-deploying applications like AP Automation, Expense, Tasks, and CRM with hands-on finance and compliance guidance tailored to your stage of growth.",
    ],
    offeringsEyebrow: "Why Small Businesses Choose Us",
    offeringsHeading: "Four advantages built for speed and clarity.",
    offeringsIntro:
      "Every engagement is structured to keep onboarding lightweight, affordable, and ready to grow alongside your revenue.",
    offerings: [
      {
        title: "Simplicity",
        icon: "SlidersHorizontal",
        summary:
          "Our solutions are designed to be straightforward to implement, minimizing the learning curve.",
      },
      {
        title: "Cost-Effectiveness",
        icon: "Wallet",
        summary:
          "We offer affordable solutions that deliver high value and significant ROI.",
      },
      {
        title: "Scalability",
        icon: "TrendingUp",
        summary:
          "Start with what you need now and scale up as your business grows.",
      },
      {
        title: "Rapid Deployment",
        icon: "Rocket",
        summary:
          "Quick and hassle-free implementation to get you up and running in no time.",
      },
    ],
    relatedHeading: "Recommended Services & Platforms for Small Businesses",
    relatedLinks: [
      { name: "Startup Solutions", tagline: "vCFO, Managed Ops & Compliance", href: "/startup-solutions" },
      { name: "AP Automation", tagline: "AI-Enabled Accounts Payable", href: "/ap-automation" },
      { name: "Expense", tagline: "Intelligent Expense Claims", href: "/expense" },
      { name: "Tasks & CRM", tagline: "Track Work & Client Pipelines", href: "/task" },
    ],
  },

  "medium-business": {
    slug: "/medium-business",
    eyebrow: "Business Solutions · Mid-Market",
    heroTitleLead: "Connected systems and control for",
    heroTitleAccent: "medium-sized businesses.",
    heroSubtitle:
      "Efficient solutions for mid-sized businesses with complex needs. Improve efficiency and productivity.",
    primaryCta: { label: "Plan Your Transformation", href: "/contact" },
    secondaryCta: { label: "Explore Capabilities", href: "#offerings" },
    heroHighlights: [
      {
        label: "ERP Connected",
        detail: "Effortless integration with your existing accounting & operational stack",
      },
      {
        label: "Approval Controls",
        detail: "3-way matching, statutory compliance & fixed asset governance",
      },
      {
        label: "Dedicated Support",
        detail: "Structured onboarding, training & advisory backing your finance team",
      },
    ],
    overviewTitle: "Control Operational Complexity as You Scale",
    overviewParagraphs: [
      "As transaction volumes, vendor ecosystems, and statutory filings expand across mid-market organizations, disconnected spreadsheets and manual sign-offs create bottlenecks and audit risk.",
      "We bridge your existing ERP with integrated spend control, vendor collaboration, compliance tracking, and finance transformation consulting—ensuring every workflow fits how your business actually operates.",
    ],
    offeringsEyebrow: "Why Mid-Market Teams Choose Us",
    offeringsHeading: "Four pillars built for mid-sized operational rigor.",
    offeringsIntro:
      "Configurable platforms paired with implementation consulting so your finance and operations teams move faster with stronger controls.",
    offerings: [
      {
        title: "Seamless Integration",
        icon: "PlugZap",
        summary:
          "Our products integrate effortlessly with your existing tools and systems.",
      },
      {
        title: "Customization",
        icon: "Settings",
        summary:
          "Highly customizable to meet your specific business needs and processes.",
      },
      {
        title: "Advanced Features",
        icon: "Layers",
        summary:
          "Benefit from advanced functionalities that address the complexities of mid-sized operations.",
      },
      {
        title: "Comprehensive Support",
        icon: "LifeBuoy",
        summary:
          "Enjoy robust support and training to ensure successful adoption and usage.",
      },
    ],
    relatedHeading: "Recommended Services & Platforms for Mid-Market Teams",
    relatedLinks: [
      { name: "Consulting", tagline: "Finance Transformation & Risk Advisory", href: "/consulting" },
      { name: "Pay-Ally", tagline: "AI-Powered P2P Assurance", href: "/pay-ally" },
      { name: "Vendor Portal", tagline: "Seamless Vendor Collaboration", href: "/vendor-portal" },
      { name: "Comp-Ally", tagline: "Cloud Compliance Tracking", href: "/comp-ally" },
    ],
  },

  "large-business": {
    slug: "/large-business",
    eyebrow: "Business Solutions · Enterprise",
    heroTitleLead: "Enterprise architecture designed for",
    heroTitleAccent: "large-sized businesses.",
    heroSubtitle:
      "Advanced solutions for large-scale businesses with complex requirements. Optimize operations and drive growth.",
    primaryCta: { label: "Speak With Enterprise Sales", href: "/contact" },
    secondaryCta: { label: "Explore Enterprise Capabilities", href: "#offerings" },
    heroHighlights: [
      {
        label: "Multi-Entity & Global",
        detail: "Multi-currency, multi-language operations across global standards",
      },
      {
        label: "Governance & Risk",
        detail: "SOX readiness, audit trails & statutory compliance at enterprise scale",
      },
      {
        label: "AI & Shared Services",
        detail: "Intelligent automation paired with scalable India delivery teams",
      },
    ],
    overviewTitle: "Standardization, Assurance, and AI at Global Scale",
    overviewParagraphs: [
      "Large enterprises face cross-border regulatory complexity, fragmented legacy ERPs, high invoice volumes, and distributed asset registers spanning regions and business units.",
      "Combining ex-Big 4 consulting leadership, custom AI engineering, dedicated F&A shared services, and the PVAdvisory enterprise suite, we deliver unified governance, automated controls, and real-time operational visibility.",
    ],
    offeringsEyebrow: "Why Enterprises Choose Us",
    offeringsHeading: "Four enterprise pillars built for global resilience.",
    offeringsIntro:
      "Adaptable technology, stringent compliance frameworks, and AI-enabled analytics built to perform across multi-entity environments.",
    offerings: [
      {
        title: "Adaptability",
        icon: "Puzzle",
        summary:
          "While our solutions are new to the market, they are designed to be robust and adaptable for large-scale operations.",
      },
      {
        title: "Global Reach",
        icon: "Globe",
        summary:
          "Supports multiple languages and currencies and complies with global standards.",
      },
      {
        title: "Security and Compliance",
        icon: "ShieldCheck",
        summary:
          "Advanced security features and compliance tools to meet stringent regulatory requirements.",
      },
      {
        title: "Innovation and Agility",
        icon: "Brain",
        summary:
          "Leverage AI, machine learning, and real-time analytics to stay ahead in a competitive market.",
      },
    ],
    relatedHeading: "Recommended Services & Platforms for Large Enterprises",
    relatedLinks: [
      { name: "Outsourcing", tagline: "F&A, Assurance, SOX & Global Delivery", href: "/outsourcing" },
      { name: "Fam-Ally", tagline: "Fixed Asset Management & FAR Reconciliation", href: "/fam-ally" },
      { name: "AI & Automation", tagline: "Custom Enterprise Workflows", href: "/ai-automation" },
      { name: "Case Studies", tagline: "Global Shared Services & GCC Delivery", href: "/case-studies" },
    ],
  },
};
