import { notFound } from "next/navigation";
import {
  getSolutionBySlug,
  getAllSolutionSlugs,
  solutions,
} from "@/lib/solutions-data";
import { SolutionDetailClient } from "@/components/SolutionsClient";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllSolutionSlugs().map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const solution = getSolutionBySlug(slug);

  if (!solution) {
    return {
      title: "Solution Not Found | SpaceLean",
    };
  }

  return {
    title: solution.seoTitle || `${solution.title} | SpaceLean`,
    description: solution.metaDescription,
    keywords: solution.keywords,
    alternates: {
      canonical: `https://spacelean.ai/solutions/${slug}`,
      languages: {
        "en-US": `https://spacelean.ai/solutions/${slug}`,
        "en-GB": `https://spacelean.ai/solutions/${slug}`,
        "en-IN": `https://spacelean.ai/solutions/${slug}`,
        "x-default": `https://spacelean.ai/solutions/${slug}`,
      },
    },
    openGraph: {
      title: solution.title,
      description: solution.metaDescription,
      type: "website",
      images: [solution.heroImage],
    },
    twitter: {
      card: "summary_large_image",
      title: solution.title,
      description: solution.metaDescription,
    },
  };
}

export default async function SolutionPage({ params }: Props) {
  const { slug } = await params;
  const solution = getSolutionBySlug(slug);

  if (!solution) {
    notFound();
  }

  // Get other solutions for cross-linking
  const otherSolutions = solutions.filter((s) => s.slug !== slug).slice(0, 3);

  // Map solutions to relevant blog posts for internal linking
  const relatedResources: Record<string, { label: string; href: string }[]> = {
    "for-gcs": [
      { label: "Lean Project Management Software Guide", href: "/blogs/lean-project-management-software" },
      { label: "How to Stop Missing Deadlines", href: "/blogs/stop-missing-deadlines-intelligent-scheduling" },
    ],
    "for-owners": [
      { label: "OKR Management: The Complete Guide", href: "/blogs/okr-management-complete-guide" },
      { label: "Decision-Making Frameworks for Leaders", href: "/blogs/decision-making-frameworks-leaders" },
    ],
    "for-consultants": [
      { label: "Remote Team Collaboration Tools", href: "/blogs/remote-team-collaboration-tools-2026" },
      { label: "Productivity Hacks for Busy Professionals", href: "/blogs/productivity-hacks-busy-professionals" },
    ],
    "industrial": [
      { label: "Lean Project Management Software Guide", href: "/blogs/lean-project-management-software" },
      { label: "Kanban Board Best Practices", href: "/blogs/kanban-board-best-practices-teams" },
    ],
    "infrastructure": [
      { label: "Lean Project Management Software Guide", href: "/blogs/lean-project-management-software" },
      { label: "Strategic Goal Prioritization with OKRs", href: "/blogs/strategic-goal-prioritization-okrs" },
    ],
    "commercial": [
      { label: "How to Stop Missing Deadlines", href: "/blogs/stop-missing-deadlines-intelligent-scheduling" },
      { label: "AI Task Management: The Future", href: "/blogs/ai-task-management-future-productivity" },
    ],
    "ideal-projects": [
      { label: "Agile Methodology: A Beginner's Guide", href: "/blogs/agile-methodology-beginners-guide" },
      { label: "SpaceLean vs Excel & Trello", href: "/blogs/spacelean-vs-excel-trello-intelligent-planning" },
    ],
    "engineering-teams": [
      { label: "Sprint Planning for Engineering Teams", href: "/blogs/sprint-planning-engineering-teams" },
      { label: "SpaceLean vs Linear", href: "/compare/spacelean-vs-linear" },
      { label: "SpaceLean vs Asana", href: "/compare/spacelean-vs-asana" },
      { label: "OKR Management: The Complete Guide", href: "/blogs/okr-management-complete-guide" },
    ],
    "remote-teams": [
      { label: "Remote Team Collaboration Tools 2026", href: "/blogs/remote-team-collaboration-tools-2026" },
      { label: "Team Communication: Async vs Sync", href: "/blogs/team-communication-async-sync" },
      { label: "SpaceLean vs Asana", href: "/compare/spacelean-vs-asana" },
      { label: "OKR Management: The Complete Guide", href: "/blogs/okr-management-complete-guide" },
    ],
    "startups": [
      { label: "OKR Management: The Complete Guide", href: "/blogs/okr-management-complete-guide" },
      { label: "AI Task Management: The Future of Productivity", href: "/blogs/ai-task-management-future-productivity" },
      { label: "SpaceLean vs Notion", href: "/compare/spacelean-vs-notion" },
      { label: "Goal Setting with OKRs for Teams", href: "/blogs/goal-setting-okrs-teams" },
    ],
    "product-teams": [
      { label: "Sprint Planning for Engineering Teams", href: "/blogs/sprint-planning-engineering-teams" },
      { label: "Agile Methodology: A Complete Beginner's Guide", href: "/blogs/agile-methodology-beginners-guide" },
      { label: "SpaceLean vs ClickUp", href: "/compare/spacelean-vs-clickup" },
      { label: "Strategic Goal Prioritization with OKRs", href: "/blogs/strategic-goal-prioritization-okrs" },
    ],
  };

  const resources = relatedResources[slug] || [];

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://spacelean.ai",
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Solutions",
        "item": "https://spacelean.ai/solutions",
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": solution.title,
        "item": `https://spacelean.ai/solutions/${slug}`,
      },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": solution.faqs && solution.faqs.length > 0
      ? solution.faqs.map((faq) => ({
          "@type": "Question",
          "name": faq.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": faq.answer,
          },
        }))
      : [
          {
            "@type": "Question",
            "name": `What is ${solution.title}?`,
            "acceptedAnswer": {
              "@type": "Answer",
              "text": solution.description,
            },
          },
          ...solution.features.map((feature) => ({
            "@type": "Question",
            "name": `How does ${feature.title} work in ${solution.title}?`,
            "acceptedAnswer": {
              "@type": "Answer",
              "text": feature.description,
            },
          })),
          {
            "@type": "Question",
            "name": `What are the key benefits of ${solution.title}?`,
            "acceptedAnswer": {
              "@type": "Answer",
              "text": solution.benefits
                .map((b) => `${b.title}: ${b.description}${b.stat ? ` (${b.stat} improvement)` : ""}`)
                .join(" "),
            },
          },
        ],
  };

  // Dynamic audience mapping tailored to each solution target segment
  const audienceMap: Record<string, string> = {
    "for-gcs": "General Contractors, Construction Project Directors, Field Operations",
    "for-owners": "Project Owners, Real Estate Developers, Capital Project Directors",
    "for-consultants": "VDC Consultants, Construction Planners, Project Controls Advisors",
    "industrial": "Industrial EPC Contractors, Plant Engineers, Energy Project Managers",
    "infrastructure": "Civil Infrastructure Contractors, Transportation Authorities, Public Works Engineers",
    "commercial": "Commercial General Contractors, High-Rise Builders, Commercial Developers",
    "ideal-projects": "Enterprise Construction Teams, Lean Construction Champions",
    "engineering-teams": "Engineering Managers, VDC Teams, BIM Technical Directors",
    "partners-program": "AEC Technology Partners, System Integrators, BIM Consultants",
    "remote-teams": "Distributed Construction Teams, Remote Project Controls Specialists",
    "startups": "ConTech Startups, Fast-Growth Construction Teams",
    "product-teams": "Construction Product Managers, Digital Delivery Teams",
  };

  const audienceType = audienceMap[slug] || "General Contractors, Project Owners, VDC Managers";

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `https://spacelean.ai/solutions/${slug}#service`,
    "name": solution.title,
    "serviceType": "Construction Project Management Software Service",
    "description": solution.metaDescription || solution.description,
    "url": `https://spacelean.ai/solutions/${slug}`,
    "provider": {
      "@type": "Organization",
      "@id": "https://spacelean.ai/#organization",
      "name": "SpaceLean",
      "url": "https://spacelean.ai",
      "logo": "https://spacelean.ai/icononly_transparent_nobuffer.png",
    },
    "areaServed": "Global",
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": `${solution.title} Capabilities`,
      "itemListElement": solution.features.map((feature) => ({
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": feature.title,
          "description": feature.description,
        },
      })),
    },
    "termsOfService": "https://spacelean.ai/terms",
    "audience": {
      "@type": "Audience",
      "audienceType": audienceType,
    },
  };

  const solutionSchema = {
    "@context": "https://schema.org",
    "@type": "ItemPage",
    "name": solution.title,
    "description": solution.metaDescription,
    "url": `https://spacelean.ai/solutions/${slug}`,
    "datePublished": "2026-01-01T00:00:00Z",
    "dateModified": "2026-03-01T00:00:00Z",
    "publisher": {
      "@type": "Organization",
      "name": "SpaceLean",
      "url": "https://spacelean.ai",
    },
    "mainEntity": {
      "@id": `https://spacelean.ai/solutions/${slug}#service`,
    },
  };

  return (
    <main className="min-h-screen bg-[#fafafa] text-primary-text pt-32 pb-20 overflow-hidden relative">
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(solutionSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

      {/* HTML Breadcrumbs for visual nav & search crawlability */}
      <nav aria-label="Breadcrumb" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-2 text-xs font-mono text-neutral-500">
        <ol className="flex items-center space-x-2">
          <li><a href="/" className="hover:text-cyan-600 transition-colors">Home</a></li>
          <li><span>/</span></li>
          <li><a href="/solutions" className="hover:text-cyan-600 transition-colors">Solutions</a></li>
          <li><span>/</span></li>
          <li className="text-neutral-900 font-semibold" aria-current="page">{solution.title}</li>
        </ol>
      </nav>

      <SolutionDetailClient solution={solution} otherSolutions={otherSolutions} />

      {/* Server-rendered internal links for SEO */}
      <div className="sr-only" aria-hidden="true">
        <nav aria-label="Related resources">
          <h2>Related Resources</h2>
          <ul>
            <li><a href="/features">Explore SpaceLean Features</a></li>
            <li><a href="/pricing">View Pricing Plans</a></li>
            <li><a href="/tool">Try the Free AI Task Generator</a></li>
            <li><a href="/compare">Compare SpaceLean to Alternatives</a></li>
            {resources.map((r) => (
              <li key={r.href}><a href={r.href}>{r.label}</a></li>
            ))}
          </ul>
        </nav>
      </div>
    </main>
  );
}
