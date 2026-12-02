import type { Metadata } from "next";
import { Shield, Lock, Eye, Zap, Sparkles } from "lucide-react";
import DataProtectionSection from "@/components/DataProtectionSection";

export const metadata: Metadata = {
    title: "Security Standards | SpaceLean AI",
    description:
        "Explore the security protocols, encryption standards, SOC 2 compliance, and infrastructure powering SpaceLean AI's construction scheduling platform.",
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    alternates: {
        canonical: "https://spacelean.ai/security",
        languages: {
            "en-US": "https://spacelean.ai/security",
            "en-GB": "https://spacelean.ai/security",
            "en-IN": "https://spacelean.ai/security",
            "x-default": "https://spacelean.ai/security",
        },
    },
    openGraph: {
        title: "Security Standards | SpaceLean AI",
        description:
            "Enterprise-grade security: AES-256 encryption, SOC 2 compliance, and multi-region cloud infrastructure.",
        type: "website",
    },
};

export default function SecurityPage() {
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
                "name": "Security",
                "item": "https://spacelean.ai/security",
            },
        ],
    };

    const pillars = [
        {
            icon: <Lock className="w-6 h-6 text-cyan-500" strokeWidth={1.5} />,
            title: "Encryption",
            content: "All data is encrypted at rest using AES-256 and in transit via TLS 1.3. Your project sensitive data is isolated and protected by modern cryptographic standards.",
        },
        {
            icon: <Shield className="w-6 h-6 text-cyan-500" strokeWidth={1.5} />,
            title: "SOC 2 Compliance",
            content: "We follow SOC 2 Type II principles for security, availability, and confidentiality. Regular third-party audits ensure our infrastructure remains resilient.",
        },
        {
            icon: <Eye className="w-6 h-6 text-cyan-500" strokeWidth={1.5} />,
            title: "Privacy by Design",
            content: "We implement PII (Personally Identifiable Information) masking and data anonymization before training our internal task decomposition models.",
        },
        {
            icon: <Zap className="w-6 h-6 text-cyan-500" strokeWidth={1.5} />,
            title: "Infrastructure",
            content: "Hosted on AWS and Google Cloud with multi-region redundancy, real-time intrusion detection, and automated vulnerability scanning.",
        },
    ];

    return (
        <main className="min-h-screen bg-white pt-36 pb-24 overflow-x-hidden">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />

            {/* Subtle radial glow — same pattern as ProductCapabilities */}
            <div className="pointer-events-none fixed inset-0 overflow-hidden -z-10">
                <div className="absolute -top-60 -left-60 w-[600px] h-[600px] bg-cyan-50/40 rounded-full blur-3xl" />
                <div className="absolute top-1/2 -right-60 w-[500px] h-[500px] bg-cyan-50/30 rounded-full blur-3xl" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* ── Page hero section ── */}
                <section className="max-w-3xl mb-20">
                    {/* Badge pill — matches FeaturesGrid / FAQ */}
                    <span className="inline-flex items-center gap-2 text-xs font-medium text-neutral-700 bg-black/5 border border-black/10 rounded-full px-3 py-1 mb-6 tracking-wide">
                        <Sparkles className="w-3.5 h-3.5 text-cyan-500" />
                        Security &amp; Trust
                    </span>

                    <h1 className="text-4xl sm:text-6xl font-normal tracking-tight leading-tight mb-6">
                        Fortified <br />
                        <span className="font-bold text-cyan-500">Stability.</span>
                    </h1>

                    <p className="text-base sm:text-lg font-mono text-neutral-500 leading-relaxed border-l-4 border-cyan-400 pl-4 max-w-2xl">
                        Enterprise-grade security for construction teams using SpaceLean&apos;s
                        AI scheduling, BIM-to-schedule automation, and project management
                        platform. We protect your project data, BIM files, schedules, and
                        intellectual property with modern security architecture.
                    </p>
                </section>

                {/* ── Intro paragraph ── */}
                <section className="mb-16 max-w-3xl">
                    <h2 className="text-2xl font-bold tracking-tight text-neutral-800 mb-4">
                        Security for AI construction project data
                    </h2>
                    <p className="text-sm font-mono text-neutral-500 leading-relaxed">
                        SpaceLean is designed for general contractors, owners, consultants,
                        and project controls teams that need secure construction scheduling
                        software. Our platform protects sensitive model data, schedule logic,
                        task assignments, and risk forecasts while keeping teams aligned
                        across planning, execution, and reporting workflows.
                    </p>
                </section>

                {/* ── Security pillars grid ── */}
                <div className="grid md:grid-cols-2 gap-px bg-black/[0.07] border border-black/[0.07]">
                    {pillars.map((pillar, index) => (
                        <div
                            key={index}
                            className="group relative bg-white p-8 hover:bg-cyan-50/30 transition-colors duration-300 flex flex-col"
                        >
                            {/* Icon container — matches ProductCapabilities */}
                            <div className="w-10 h-10 rounded-xl bg-cyan-50 border border-cyan-100 flex items-center justify-center mb-6 group-hover:bg-cyan-500 group-hover:border-cyan-500 transition-colors duration-300">
                                <span className="group-hover:[&_svg]:text-white transition-colors duration-300">
                                    {pillar.icon}
                                </span>
                            </div>

                            <h2 className="text-xl font-bold tracking-tight text-neutral-800 mb-3">
                                {pillar.title}
                            </h2>
                            <p className="text-sm font-mono text-neutral-500 leading-relaxed">
                                {pillar.content}
                            </p>

                            {/* Animated bottom bar — matches FeaturesGrid */}
                            <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-cyan-500 transition-all duration-[450ms] group-hover:w-full" />
                        </div>
                    ))}
                </div>

                {/* ── Data Protection & Security section ── */}
                <DataProtectionSection />

                {/* ── Closing CTA ── */}
                <section className="mt-16 text-center">
                    <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full border border-black/10 bg-black/[0.03] mb-6">
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        <span className="text-xs font-bold uppercase tracking-widest text-neutral-700">Active Monitoring</span>
                    </div>
                    <p className="text-sm font-mono text-neutral-500 italic">
                        Found a vulnerability? Report it to security@spacelean.com
                    </p>
                </section>

            </div>
        </main>
    );
}
