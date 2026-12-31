/**
 * Resources, E-Books, and Thought Leadership content brought from pvadvisory.in
 * for the unified New Website theme.
 */

export const RESOURCE_CATEGORIES = [
  "All",
  "Business Life",
  "Assessment",
  "Compliance",
  "Reporting",
];

export const STATIC_RESOURCES = [
  {
    id: "template-1",
    title: "Finance Function Setup Guide",
    description:
      "For first-time founders. Build your finance function right from Day 1.",
    category: "Business Life",
    type: "Framework",
    downloadUrl:
      "https://bcetmtlzsnlflkwodpfl.supabase.co/storage/v1/object/public/pvadvisory-reports/pv_finance_function_setup_guide.pdf",
  },
  {
    id: "template-2",
    title: "Fundraising Readiness Guide",
    description:
      "What investors actually check before writing a cheque.",
    category: "Assessment",
    type: "Checklist",
    downloadUrl:
      "https://bcetmtlzsnlflkwodpfl.supabase.co/storage/v1/object/public/pvadvisory-reports/pv_fundraising_readiness_guide%201.pdf",
  },
  {
    id: "template-3",
    title: "GST Compliance Calendar",
    description:
      "Every deadline your business needs. India-specific. FY 2025-26.",
    category: "Compliance",
    type: "Calendar",
    downloadUrl:
      "https://bcetmtlzsnlflkwodpfl.supabase.co/storage/v1/object/public/pvadvisory-reports/pv_gst_compliance_calendar%201.pdf",
  },
  {
    id: "template-4",
    title: "Month-End Close Checklist",
    description:
      "Run this every month to close your books cleanly and on time.",
    category: "Reporting",
    type: "Checklist",
    downloadUrl:
      "https://bcetmtlzsnlflkwodpfl.supabase.co/storage/v1/object/public/pvadvisory-reports/pv_month_end_close_checklist.pdf",
  },
];

export const EBOOKS_DATA = [
  {
    id: "eb-1",
    title: "Mastering Procurement ROI",
    description:
      "A comprehensive guide on identifying hidden savings and maximizing return on investment in your procurement function.",
    category: "Strategy",
    size: "1.2 MB",
  },
  {
    id: "eb-2",
    title: "The Future of CFO Strategy 2026",
    description:
      "Expert predictions and frameworks for the evolving role of the CFO in a post-AI financial landscape.",
    category: "Finance",
    size: "2.4 MB",
  },
  {
    id: "eb-3",
    title: "AI Integration in Finance",
    description:
      "Practical steps to implementing artificial intelligence in your daily finance and accounting workflows.",
    category: "Operations",
    size: "0.8 MB",
  },
  {
    id: "eb-4",
    title: "Statutory Compliance Handbook",
    description:
      "The definitive guide to navigating Indian statutory compliance for high-growth startups and enterprises.",
    category: "Compliance",
    size: "3.1 MB",
  },
  {
    id: "eb-5",
    title: "Global Spend Visibility Guide",
    description:
      "Learn how to achieve 100% spend visibility across global operations using modern data analytics.",
    category: "Reporting",
    size: "1.5 MB",
  },
  {
    id: "eb-6",
    title: "CFO Playbook: Scaling Fast",
    description:
      "A step-by-step roadmap for scaling finance operations from Seed to Series C and beyond.",
    category: "Business",
    size: "4.2 MB",
  },
  {
    id: "eb-7",
    title: "Vendor Risk Management",
    description:
      "Protect your supply chain with our proven framework for assessing and mitigating vendor-related risks.",
    category: "Strategy",
    size: "1.1 MB",
  },
  {
    id: "eb-8",
    title: "Automating P2P Lifecycle",
    description:
      "Reduce manual errors and processing time by 70% with our automated procurement-to-pay guide.",
    category: "Operations",
    size: "0.9 MB",
  },
  {
    id: "eb-9",
    title: "Digital Transformation Blueprint",
    description:
      "The complete guide to leading digital transformation within your finance organization.",
    category: "Strategy",
    size: "2.8 MB",
  },
];

export const THOUGHT_LEADERSHIP_BLOGS = [
  {
    id: "1",
    title: "Transforming Finance with AI: The 2026 CFO Agenda",
    description:
      "Explore how artificial intelligence is moving from a buzzword to a core pillar of financial strategy, enabling predictive analytics and real-time decision support.",
    date: "April 28, 2026",
    author: "Sumit Kukreja",
    readTime: "6 min read",
    category: "Strategy",
    featured: true,
    image: "/blogs/finance_ai_blog_1777629102489.png",
    sections: [
      {
        body: 'The role of the CFO is undergoing a radical transformation. In 2026, the traditional back-office function of accounting is being replaced by a strategic powerhouse driven by Artificial Intelligence. At PV Advisory, we see this shift as a transition from "Descriptive" to "Predictive" finance.',
      },
      {
        heading: "1. Predictive Analytics: Beyond the P&L",
        body: "AI models can now ingest millions of data points—from macroeconomic trends to customer sentiment—to provide rolling forecasts that are 90% more accurate than traditional spreadsheet methods. This allows CFOs to anticipate cash shortfalls months before they occur.",
      },
      {
        heading: "2. The End of Manual Data Entry",
        body: "With LLMs and specialized OCR technology, invoicing and reconciliations are becoming zero-touch processes. This frees up your finance team to spend 80% of their time on analysis rather than data handling.",
      },
      {
        heading: "3. Real-time Strategic Guardrails",
        body: "Imagine a system that alerts you the moment a pricing decision impacts your 12-month margin target. That is the reality of AI-integrated finance. It provides the guardrails necessary for rapid growth without the risk of overextension.",
      },
      {
        body: "Transitioning to AI-driven finance isn't just about software; it's about shifting the mindset of the entire organization. PV Advisory helps you navigate this transition through our structured transformation roadmap.",
      },
    ],
  },
  {
    id: "2",
    title: "Mastering the P2P Lifecycle: Efficiency at Scale",
    description:
      "A deep dive into streamlining procurement-to-pay processes to unlock hidden capital and improve vendor relationships through automation.",
    date: "April 20, 2026",
    author: "PV Advisory Team",
    readTime: "8 min read",
    category: "Operations",
    featured: true,
    image: "/blogs/p2p_efficiency_blog_1777629119259.png",
    sections: [
      {
        body: "Efficiency in the Procurement-to-Pay (P2P) lifecycle is often the hidden difference between a scaling business and a struggling one. Manual P2P processes are not just slow; they are expensive and error-prone.",
      },
      {
        heading: "The Cost of Inefficiency",
        body: "Studies show that manual invoice processing can cost up to $15 per invoice when you factor in team hours and error corrections. At a scale of 500 invoices a month, that's a significant hidden burn rate.",
      },
      {
        heading: "Three Pillars of P2P Excellence",
        bullets: [
          "Digital Onboarding: Standardize how vendors enter your system to ensure compliance from day one.",
          "Automated 3-Way Matching: Sync POs, receipts, and invoices automatically to eliminate duplicate payments.",
          "Early Payment Optimization: Use your cash visibility to capture early payment discounts, effectively turning your finance function into a profit center.",
        ],
      },
      {
        body: "By implementing these three pillars, businesses can reduce their P2P cycle time by over 60%, providing the operational agility needed for expansion.",
      },
    ],
  },
  {
    id: "3",
    title: "The Rise of the Fractional CFO in Growth-Stage Businesses",
    description:
      "Why modern startups are moving away from full-time hires in favor of elite, on-demand financial leadership to navigate scaling challenges.",
    date: "April 12, 2026",
    author: "Sumit Kukreja",
    readTime: "5 min read",
    category: "Insights",
    featured: true,
    image: "/blogs/fractional_cfo_blog_1777629137150.png",
    sections: [
      {
        body: 'Founders often reach a point where their business is too complex for a bookkeeper but not yet ready for a $200k/year full-time CFO. This "finance gap" is where most scaling risks occur.',
      },
      {
        heading: "The Fractional Advantage",
        body: "A Fractional CFO provides the same high-level strategic guidance as a full-time executive but at a fraction of the cost. They bring experience from dozens of companies, providing a broader perspective on growth challenges.",
      },
      {
        heading: "When do you need one?",
        body: "If you are raising a Series A, expanding into new markets, or finding that your monthly MIS raises more questions than it answers, you are ready for fractional leadership.",
      },
      {
        body: "At PV Advisory, our Virtual CFO services provide you with ex-Big 4 expertise that scales with your business, providing the strategy you need exactly when you need it.",
      },
    ],
  },
  {
    id: "4",
    title: "Compliance Readiness: Navigating the 2026 Regulatory Landscape",
    description:
      "Key statutory updates and compliance strategies for businesses operating across India, Singapore, and SE Asia.",
    date: "March 30, 2026",
    author: "PV Advisory Team",
    readTime: "10 min read",
    category: "Compliance",
    featured: true,
    image: "/blogs/compliance_blog_1777629153245.png",
    sections: [
      {
        body: 'The regulatory landscape in SE Asia and India is tightening. In 2026, compliance is no longer a "year-end activity"—it must be a continuous process embedded in your operations.',
      },
      {
        heading: "Key Trends in 2026",
        body: "From digital tax reporting to stricter ESG requirements, the burden on finance teams is increasing. Businesses that fail to adapt are facing higher penalties and slower audit cycles.",
      },
      {
        heading: "Building a Compliance Calendar",
        body: 'We recommend a proactive compliance calendar that maps out all statutory obligations at the start of the fiscal year. Assigning ownership and setting early internal deadlines is the only way to avoid the "deadline rush."',
      },
      {
        body: "Our team at PV Advisory specializes in cross-border compliance, helping businesses stay ahead of the curve in every market they operate in.",
      },
    ],
  },
  {
    id: "5",
    title: "Managing Global Finance Teams in a Hybrid World",
    description:
      "Best practices for maintaining financial control and culture across distributed remote teams.",
    date: "March 15, 2026",
    author: "PV Advisory Team",
    readTime: "7 min read",
    category: "Operations",
    featured: false,
    image: "/blogs/remote_finance_blog_1777630127900.png",
    sections: [
      {
        body: "The shift to hybrid work has presented unique challenges for finance leaders who depend on high-integrity data and tight controls. Managing a distributed team requires more than just video calls; it requires a structural rethink of communication.",
      },
      {
        heading: "Building Digital Trust",
        body: "In a remote environment, trust is built through transparency. Real-time dashboards that provide a single source of truth ensure that everyone, regardless of their location, is working with the same data.",
      },
      {
        heading: "Security First",
        body: "Remote access to sensitive financial systems increases the risk surface. We advocate for Zero Trust architectures and robust MFA protocols to ensure that your financial data remains secure even outside the office walls.",
      },
      {
        body: "Our transformation team helps you build the digital infrastructure necessary to lead a high-performing finance team from anywhere in the world.",
      },
    ],
  },
  {
    id: "6",
    title: "Strategic Financial Planning: Beyond the Annual Budget",
    description:
      "Why the static annual budget is obsolete and how to move toward dynamic rolling forecasts.",
    date: "March 10, 2026",
    author: "Sumit Kukreja",
    readTime: "9 min read",
    category: "Strategy",
    featured: true,
    image: "/blogs/strategic_planning_blog_1777630144042.png",
    sections: [
      {
        body: "In today's volatile market, an annual budget set in January is often irrelevant by March. Leading organizations are moving toward dynamic, rolling forecasts that allow for rapid strategic pivots.",
      },
      {
        heading: "The Case for Rolling Forecasts",
        body: "Rolling forecasts allow you to project the next 12-18 months regardless of the fiscal year end. This provides a continuous look-ahead that adapts to real-world performance and market shifts.",
      },
      {
        heading: "Scenario Modeling",
        body: 'What if supply chain costs increase by 15%? What if a key market entry is delayed? Modern FP&A involves running dozens of these "what-if" scenarios to ensure your business remains resilient under any conditions.',
      },
      {
        body: "PV Advisory works with CFOs to implement the technology and processes needed to move from reactive budgeting to proactive strategic planning.",
      },
    ],
  },
  {
    id: "7",
    title: "Audit Readiness: 5 Steps to a Frictionless Year-End",
    description:
      "How to prepare your documentation and data throughout the year to ensure a smooth, penalty-free audit.",
    date: "February 25, 2026",
    author: "PV Advisory Team",
    readTime: "6 min read",
    category: "Compliance",
    featured: false,
    image: "/blogs/audit_readiness_blog_1777630165044.png",
    sections: [
      {
        body: 'Audit season doesn\'t have to be a period of stress and overtime. By staying "audit-ready" throughout the year, you can turn a mandated requirement into a streamlined operational task.',
      },
      {
        heading: "The Clean-Data Foundation",
        body: "The most common cause of audit delays is unreconciled accounts. Implementing monthly reconciliation discipline ensures that errors are caught early and fixed before the auditors arrive.",
      },
      {
        heading: "Digital Document Vaults",
        body: "Maintaining a digital vault for all key contracts, board minutes, and major invoices saves hundreds of hours during the fieldwork phase. If everything is tagged and searchable, your team can provide documentation in minutes, not days.",
      },
      {
        body: "Our audit support services help you build these disciplines into your daily operations, ensuring you pass every audit with flying colors.",
      },
    ],
  },
];
