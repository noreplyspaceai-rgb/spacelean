import type { Metadata } from "next";
import Link from "next/link";
import SupportClient from "@/components/support/SupportClient";
import { FEATURES } from "@/components/space-lean-core/data";
import { blogPosts } from "@/lib/blog-data";
import { videos } from "@/lib/videos-data";
import {
  SUPPORT_FAQS,
  type SupportSearchItem,
} from "@/lib/support-data";

export const metadata: Metadata = {
  title: "SpaceLean Support | Help Centre & Product Resources",
  description:
    "Get help with SpaceLean. Explore product documentation, tutorials, FAQs and troubleshooting resources or contact our support team.",
  keywords: [
    "SpaceLean support",
    "SpaceLean help centre",
    "construction scheduling documentation",
    "BIM visualisation support",
    "Gantt chart scheduling help",
    "SpaceLean FAQs",
  ],
  alternates: {
    canonical: "https://spacelean.ai/support",
    languages: {
      "en-US": "https://spacelean.ai/support",
      "en-GB": "https://spacelean.ai/support",
      "en-IN": "https://spacelean.ai/support",
      "x-default": "https://spacelean.ai/support",
    },
  },
  openGraph: {
    title: "SpaceLean Support | Help Centre & Product Resources",
    description:
      "Get help with SpaceLean. Explore product documentation, tutorials, FAQs and troubleshooting resources or contact our support team.",
    type: "website",
    url: "https://spacelean.ai/support",
  },
  twitter: {
    card: "summary_large_image",
    title: "SpaceLean Support | Help Centre & Product Resources",
    description:
      "Get help with SpaceLean. Explore product documentation, tutorials, FAQs and troubleshooting resources or contact our support team.",
  },
};

function buildSupportSearchIndex(): SupportSearchItem[] {
  const coreItems: SupportSearchItem[] = FEATURES.map((feature) => ({
    id: `core-${feature.slug}`,
    title: feature.title,
    description: feature.description,
    category: "Core Capability",
    href: `/space-lean-core/${feature.slug}`,
    keywords: `${feature.subtitle} ${feature.keyPoints.join(" ")}`,
  }));

  const toolItems: SupportSearchItem[] = [
    {
      id: "tool-safety-checklist",
      title: "Construction Safety Inspection Checklist",
      description:
        "Audit PPE, scaffolding, electrical, fire safety, housekeeping, working at height, and equipment hazards with PDF reports.",
      category: "Free Tool",
      href: "/tools/safety-inspection-checklist",
      keywords: "safety inspection checklist OSHA site audit PDF",
    },
    {
      id: "tool-cpm-calculator",
      title: "Critical Path Calculator (CPM)",
      description:
        "Calculate Early Start, Early Finish, Late Start, Late Finish, Total Float, and Critical Path online.",
      category: "Free Tool",
      href: "/tools/critical-path-calculator",
      keywords: "CPM calculator float schedule dependencies xer",
    },
    {
      id: "tool-daily-site-report",
      title: "Daily Site Report Generator",
      description:
        "Create structured daily construction logs tracking manpower, work completed, materials, equipment, and site progress.",
      category: "Free Tool",
      href: "/tools/daily-site-report",
      keywords: "daily site report construction log field operations",
    },
    {
      id: "tool-cost-calculator",
      title: "Construction Cost Calculator",
      description:
        "Estimate building costs by project type, square footage, quality tier, and regional multipliers.",
      category: "Free Tool",
      href: "/tools/construction-cost-calculator",
      keywords: "cost estimator parametric budget square foot",
    },
    {
      id: "tool-handover-checklist",
      title: "Project Handover Checklist",
      description:
        "Systematic closeout checklist covering O&M manuals, punch lists, warranties, and commissioning sign-offs.",
      category: "Free Tool",
      href: "/tools/handover-checklist",
      keywords: "closeout commissioning punch list handover",
    },
    {
      id: "tool-ai-task-generator",
      title: "Free AI Task Generator",
      description:
        "Describe your project in plain language to generate a prioritized, dependency-mapped task list.",
      category: "Free Tool",
      href: "/tool",
      keywords: "AI task generator WBS breakdown getting started",
    },
  ];

  const videoItems: SupportSearchItem[] = videos.map((video) => ({
    id: `video-${video.id}`,
    title: video.title,
    description: video.description,
    category: "Video",
    href: "/videos",
    keywords: `${video.category} video tutorial demo walkthrough`,
  }));

  const resourceItems: SupportSearchItem[] = [
    {
      id: "resource-technology",
      title: "VeritasGraph & Verifiable AI Architecture",
      description:
        "Learn how SpaceLean grounds construction schedules and AI answers using GraphRAG knowledge graphs.",
      category: "Guide",
      href: "/technology",
      keywords: "VeritasGraph GraphRAG documentation source attribution",
    },
    {
      id: "resource-security",
      title: "Security Standards & Data Protection",
      description:
        "Review AES-256 encryption, TLS 1.3, privacy by design, and cloud infrastructure practices.",
      category: "Guide",
      href: "/security",
      keywords: "security SOC 2 encryption privacy AWS GCP",
    },
    {
      id: "resource-features",
      title: "SpaceLean Platform Features Overview",
      description:
        "Overview of AI task decomposition, real-time collaboration, and lean scheduling workflows.",
      category: "Guide",
      href: "/features",
      keywords: "getting started features overview platform",
    },
    {
      id: "resource-demo",
      title: "Request a Product Demonstration",
      description:
        "Book a personalized walkthrough of SpaceLean AI scheduling and 4D BIM workflows.",
      category: "Guide",
      href: "/request-a-demo",
      keywords: "demo walkthrough sales onboarding contact",
    },
  ];

  const blogItems: SupportSearchItem[] = blogPosts.map((post) => ({
    id: `blog-${post.slug}`,
    title: post.title,
    description: post.description,
    category: "Guide",
    href: `/blogs/${post.slug}`,
    keywords: `${post.category} ${post.tags.join(" ")}`,
  }));

  const faqItems: SupportSearchItem[] = SUPPORT_FAQS.map((faq) => ({
    id: `search-${faq.id}`,
    title: faq.question,
    description: faq.answer,
    category: "FAQ",
    href: `#${faq.id}`,
    keywords: `${faq.tag} faq help`,
  }));

  return [
    ...faqItems,
    ...coreItems,
    ...toolItems,
    ...videoItems,
    ...resourceItems,
    ...blogItems,
  ];
}

export default function SupportPage() {
  const searchItems = buildSupportSearchIndex();

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://spacelean.ai",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Support",
        item: "https://spacelean.ai/support",
      },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: SUPPORT_FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const contactPageSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "SpaceLean Support & Help Centre",
    description:
      "Get help with SpaceLean. Explore product documentation, tutorials, FAQs and troubleshooting resources or contact our support team.",
    url: "https://spacelean.ai/support",
    publisher: {
      "@type": "Organization",
      "@id": "https://spacelean.ai/#organization",
      name: "SpaceLean",
      url: "https://spacelean.ai",
    },
  };

  return (
    <main className="min-h-screen bg-white text-neutral-900 pt-28 pb-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageSchema) }}
      />

      {/* Breadcrumbs */}
      <nav
        aria-label="Breadcrumb"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-2 text-xs font-mono text-neutral-500"
      >
        <ol className="flex items-center space-x-2">
          <li>
            <Link href="/" className="hover:text-purple-700 transition-colors">
              Home
            </Link>
          </li>
          <li>
            <span>/</span>
          </li>
          <li className="text-neutral-900 font-semibold" aria-current="page">
            Support &amp; Help Centre
          </li>
        </ol>
      </nav>

      <SupportClient searchItems={searchItems} />
    </main>
  );
}

