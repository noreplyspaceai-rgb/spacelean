export interface SupportResourceCard {
  id: string;
  title: string;
  description: string;
  ctaLabel: string;
  href?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  iconName:
    | "BookOpen"
    | "Rocket"
    | "PlayCircle"
    | "HelpCircle"
    | "Wrench"
    | "Sparkles";
  status: "available" | "proposed";
  badgeText?: string;
}

export interface ProductSupportArea {
  id: string;
  title: string;
  category: string;
  description: string;
  href: string;
  linkLabel: string;
  relatedHref?: string;
  relatedLabel?: string;
}

export interface SupportFaq {
  id: string;
  question: string;
  answer: string;
  tag: string;
}

export interface SupportLearningResource {
  title: string;
  type: string;
  description: string;
  href: string;
  ctaLabel: string;
}

export interface SupportSearchItem {
  id: string;
  title: string;
  description: string;
  category: "Core Capability" | "Free Tool" | "Video" | "Guide" | "FAQ" | "Resource";
  href: string;
  keywords: string;
}

export const SUPPORT_RESOURCE_CARDS: SupportResourceCard[] = [
  {
    id: "documentation",
    title: "Product Documentation",
    description:
      "Explore product documentation and step-by-step instructions to understand SpaceLean features and workflows.",
    ctaLabel: "Explore Documentation",
    href: "/space-lean-core",
    secondaryHref: "/technology",
    secondaryLabel: "VeritasGraph Architecture",
    iconName: "BookOpen",
    status: "available",
  },
  {
    id: "getting-started",
    title: "Getting Started",
    description:
      "Learn how to get started with SpaceLean, navigate the platform and understand its key capabilities.",
    ctaLabel: "Get Started",
    href: "/features",
    secondaryHref: "/tool",
    secondaryLabel: "Try Free AI Task Generator",
    iconName: "Rocket",
    status: "available",
  },
  {
    id: "video-tutorials",
    title: "Video Tutorials",
    description:
      "Learn through practical demonstrations and visual walkthroughs of SpaceLean features.",
    ctaLabel: "Watch Tutorials",
    href: "/videos",
    iconName: "PlayCircle",
    status: "available",
  },
  {
    id: "faqs",
    title: "FAQs",
    description:
      "Find answers to common questions about SpaceLean, its features and platform usage.",
    ctaLabel: "Browse FAQs",
    href: "#support-faq",
    iconName: "HelpCircle",
    status: "available",
  },
  {
    id: "troubleshooting",
    title: "Troubleshooting",
    description:
      "Find guidance for resolving common platform issues and understanding error messages.",
    ctaLabel: "Submit an Issue",
    href: "#contact-support",
    iconName: "Wrench",
    status: "proposed",
    badgeText: "Proposed Future Resource",
  },
  {
    id: "product-updates",
    title: "Product Updates",
    description:
      "Stay informed about new features, improvements and updates to the SpaceLean platform.",
    ctaLabel: "Explore Updates",
    href: "/blogs",
    iconName: "Sparkles",
    status: "available",
  },
];

export const PRODUCT_SUPPORT_AREAS: ProductSupportArea[] = [
  {
    id: "bim-model-visualisation",
    title: "BIM Model Visualisation",
    category: "BIM Intelligence",
    description:
      "Learn how to inspect 3D IFC building models, review architectural and structural element properties, check model quantities, and connect components to 4D timelines.",
    href: "/space-lean-core/bim-selection",
    linkLabel: "BIM Visualisation Guide",
  },
  {
    id: "gantt-chart-scheduling",
    title: "Gantt Chart Scheduling",
    category: "Project Scheduling",
    description:
      "Track activity durations, inspect dependency lines, switch between Day, Week, Month, and Quarter timeline views, and spot highlighted critical path schedule bars.",
    href: "/space-lean-core/gantt-chart-scheduling",
    linkLabel: "Gantt Chart Guide",
  },
  {
    id: "safety-checklist",
    title: "Construction Safety Checklist",
    category: "Site Safety Tool",
    description:
      "Run structured construction site safety inspections covering PPE, scaffolding, electrical, fire safety, housekeeping, working at height, and PDF reporting.",
    href: "/tools/safety-inspection-checklist",
    linkLabel: "Open Safety Checklist",
  },
  {
    id: "project-management",
    title: "Project Management & Kanban",
    category: "Task Coordination",
    description:
      "Organize construction phases using Kanban swim-lanes, configure Work-in-Progress (WIP) limits, and generate structured tasks with natural language AI prompts.",
    href: "/space-lean-core/kanban",
    linkLabel: "Kanban Board System",
    relatedHref: "/space-lean-core/task-management",
    relatedLabel: "Task Management",
  },
  {
    id: "construction-workflows",
    title: "Construction Workflows & Sequencing",
    category: "AI Sequencing",
    description:
      "Convert BIM geometry into logic-linked build strategies, resolve trade-stacking constraints across site zones, and adapt schedules dynamically when site delays occur.",
    href: "/space-lean-core/ai-sequencing",
    linkLabel: "AI Sequencing Engine",
    relatedHref: "/space-lean-core/resequencing",
    relatedLabel: "Real-Time Resequencing",
  },
  {
    id: "risk-and-cpm",
    title: "Risk Analysis & Monte Carlo CPM",
    category: "Predictive Controls",
    description:
      "Review probabilistic Monte Carlo schedule simulations, monitor weather and supply chain risk overlays, or compute Critical Path Method (CPM) float using our free calculator.",
    href: "/space-lean-core/monte-carlo",
    linkLabel: "Monte Carlo Critical Path",
    relatedHref: "/tools/critical-path-calculator",
    relatedLabel: "Free CPM Calculator",
  },
];

export const SUPPORT_FAQS: SupportFaq[] = [
  {
    id: "faq-get-started",
    question: "How do I get started with SpaceLean?",
    answer:
      "You can explore SpaceLean right away by reviewing the Platform Features overview (/features) or launching the Free AI Task Generator (/tool) with no account required. For guided team onboarding, you can book a session via Request a Demo (/request-a-demo).",
    tag: "Getting Started",
  },
  {
    id: "faq-space-lean-core",
    question: "How can I access SpaceLean Core?",
    answer:
      "You can explore every SpaceLean Core module — including BIM Model Visualisation, Gantt Chart Scheduling, AI Sequencing Engine, Monte Carlo Critical Path, Real-Time Resequencing, Kanban Boards, Risk Analysis, and Task Management — directly from the SpaceLean Core hub (/space-lean-core).",
    tag: "SpaceLean Core",
  },
  {
    id: "faq-documentation",
    question: "Where can I find product documentation?",
    answer:
      "Detailed capability overviews are available across each SpaceLean Core page (/space-lean-core), our VeritasGraph architecture documentation (/technology), and our Security Standards documentation (/security). Machine-readable technical summaries are also published at /features.md and /llms.txt.",
    tag: "Documentation",
  },
  {
    id: "faq-technical-issue",
    question: "How can I report a technical issue?",
    answer:
      "Use the Support Request Form in the 'Need Personal Assistance?' section on this page. Select 'Technical Issue' or 'Bug Report' as the Issue Category, specify the affected SpaceLean product module, and include steps to reproduce the behavior.",
    tag: "Troubleshooting",
  },
  {
    id: "faq-request-demo",
    question: "How do I request a product demonstration?",
    answer:
      "Visit the Request a Demo page (/request-a-demo) to submit your project details and company information so the SpaceLean team can schedule a walkthrough tailored to your construction workflows.",
    tag: "Demos",
  },
  {
    id: "faq-bim-visualisation",
    question: "How can I get help with BIM Model Visualisation?",
    answer:
      "Visit the BIM Model Visualisation capability page (/space-lean-core/bim-selection) to learn about 3D IFC model inspection, element-level properties, quantity extraction, and 4D schedule linking. You can also watch the Interactive 3D BIM Viewer walkthrough on our Videos page (/videos).",
    tag: "BIM",
  },
  {
    id: "faq-gantt-chart",
    question: "Where can I learn about Gantt Chart Scheduling?",
    answer:
      "Dedicated guidance on interactive Gantt charts, highlighted critical path bars, dependency connecting lines, Day/Week/Month/Quarter timeline views, and zoom controls is available on the Gantt Chart Scheduling page (/space-lean-core/gantt-chart-scheduling).",
    tag: "Scheduling",
  },
  {
    id: "faq-contact-team",
    question: "How can I contact the SpaceLean support team?",
    answer:
      "You can reach out using the Support Request Form on this page (#contact-support), call the regional office numbers listed in the website header and footer, or submit a demo inquiry via /request-a-demo.",
    tag: "Contact",
  },
];

export const LEARNING_RESOURCES: SupportLearningResource[] = [
  {
    title: "Video Walkthroughs & Feature Demos",
    type: "Videos",
    description:
      "Watch interactive 3D BIM viewer demonstrations, automatic schedule generation walkthroughs, and AI risk analysis overviews.",
    href: "/videos",
    ctaLabel: "Watch Videos",
  },
  {
    title: "AI Construction Scheduling: Complete Guide",
    type: "Technical Guide",
    description:
      "Learn how BIM-to-schedule automation, Monte Carlo simulations, and real-time rescheduling improve delivery predictability.",
    href: "/blogs/construction-project-management-ai",
    ctaLabel: "Read Guide",
  },
  {
    title: "Lean Project Management Software Guide",
    type: "Methodology",
    description:
      "Explore how lean construction principles combine with AI scheduling tools to eliminate workflow waste and trade congestion.",
    href: "/blogs/lean-project-management-software",
    ctaLabel: "Read Article",
  },
  {
    title: "VeritasGraph & Verifiable AI Architecture",
    type: "Technology",
    description:
      "Understand how SpaceLean grounds scheduling recommendations and AI responses using GraphRAG knowledge graphs.",
    href: "/technology",
    ctaLabel: "Explore Technology",
  },
  {
    title: "Free Construction Engineering Tools",
    type: "Interactive Tools",
    description:
      "Practice with SpaceLean's browser-based CPM Calculator, Cost Estimator, Daily Site Report, and Safety Inspection Checklist.",
    href: "/tools",
    ctaLabel: "Browse Tools",
  },
  {
    title: "Solutions by Construction Role",
    type: "Role Workflows",
    description:
      "See dedicated implementation patterns for General Contractors, Project Owners, Consultants, and Industrial or Commercial builds.",
    href: "/solutions",
    ctaLabel: "View Solutions",
  },
];

export const ISSUE_CATEGORIES = [
  "Technical Issue",
  "Account and Login",
  "Product Usage",
  "Feature Request",
  "Bug Report",
  "Other",
] as const;

export const PRODUCT_MODULES = [
  "SpaceLean Core (General)",
  "BIM Model Visualisation",
  "Gantt Chart Scheduling",
  "AI Sequencing Engine",
  "Monte Carlo Critical Path",
  "Real-Time Resequencing",
  "Kanban Board System",
  "Risk Analysis",
  "Task Adding & Management",
  "Construction Safety Checklist",
  "Critical Path Calculator",
  "Other",
] as const;
