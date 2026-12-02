"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  FileUp,
  HelpCircle,
  Info,
  LifeBuoy,
  MessageSquare,
  PlayCircle,
  Rocket,
  Search,
  Sparkles,
  Wrench,
  X,
} from "lucide-react";
import {
  ISSUE_CATEGORIES,
  LEARNING_RESOURCES,
  PRODUCT_MODULES,
  PRODUCT_SUPPORT_AREAS,
  SUPPORT_FAQS,
  SUPPORT_RESOURCE_CARDS,
  type SupportResourceCard,
  type SupportSearchItem,
} from "@/lib/support-data";

interface SupportClientProps {
  searchItems: SupportSearchItem[];
}

const CARD_ICONS: Record<SupportResourceCard["iconName"], React.ElementType> = {
  BookOpen,
  Rocket,
  PlayCircle,
  HelpCircle,
  Wrench,
  Sparkles,
};

const SEARCH_CATEGORIES = [
  "All",
  "Core Capability",
  "Free Tool",
  "Video",
  "Guide",
  "FAQ",
] as const;

const MAX_ATTACHMENT_BYTES = 10 * 1024 * 1024;
const ALLOWED_EXTENSIONS = [
  ".pdf",
  ".png",
  ".jpg",
  ".jpeg",
  ".webp",
  ".txt",
  ".csv",
  ".ifc",
  ".xer",
  ".xml",
];

export default function SupportClient({ searchItems }: SupportClientProps) {
  // ── Search State ──────────────────────────────────────────────────────────
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof SEARCH_CATEGORIES)[number]>("All");
  const searchInputRef = useRef<HTMLInputElement>(null);

  const normalizedQuery = query.trim().toLowerCase();

  const filteredResults = useMemo(() => {
    const terms = normalizedQuery.split(/\s+/).filter(Boolean);
    return searchItems
      .filter((item) => {
        if (selectedCategory !== "All" && item.category !== selectedCategory) {
          return false;
        }
        if (terms.length === 0) return false;
        const haystack =
          `${item.title} ${item.description} ${item.category} ${item.keywords}`.toLowerCase();
        return terms.every((t) => haystack.includes(t));
      })
      .slice(0, 8);
  }, [normalizedQuery, searchItems, selectedCategory]);

  // ── FAQ Accordion State ───────────────────────────────────────────────────
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    SUPPORT_FAQS[0]?.id ?? null
  );

  // ── Support Form State ────────────────────────────────────────────────────
  const mountTimeRef = useRef<number>(Date.now());
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [formState, setFormState] = useState({
    fullName: "",
    workEmail: "",
    companyName: "",
    subject: "",
    productModule: PRODUCT_MODULES[0] as string,
    issueCategory: ISSUE_CATEGORIES[0] as string,
    description: "",
    honeypot: "",
  });
  const [attachment, setAttachment] = useState<File | null>(null);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: "idle" | "error" | "success";
    message: string;
  }>({ type: "idle", message: "" });

  const handleFieldChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
    if (submitStatus.type !== "idle") {
      setSubmitStatus({ type: "idle", message: "" });
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    if (!file) {
      setAttachment(null);
      return;
    }

    const lowerName = file.name.toLowerCase();
    const hasAllowedExt = ALLOWED_EXTENSIONS.some((ext) =>
      lowerName.endsWith(ext)
    );
    if (!hasAllowedExt) {
      setFormErrors((prev) => ({
        ...prev,
        attachment: `Unsupported file format. Allowed: ${ALLOWED_EXTENSIONS.join(", ")}`,
      }));
      e.target.value = "";
      return;
    }

    if (file.size > MAX_ATTACHMENT_BYTES) {
      setFormErrors((prev) => ({
        ...prev,
        attachment: "Attachment must be 10 MB or smaller.",
      }));
      e.target.value = "";
      return;
    }

    setFormErrors((prev) => {
      const next = { ...prev };
      delete next.attachment;
      return next;
    });
    setAttachment(file);
  };

  const validateSupportForm = () => {
    const nextErrors: Record<string, string> = {};

    if (!formState.fullName.trim() || formState.fullName.trim().length < 2) {
      nextErrors.fullName = "Please enter your full name.";
    }

    if (!formState.workEmail.trim()) {
      nextErrors.workEmail = "Work email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.workEmail.trim())) {
      nextErrors.workEmail = "Please enter a valid work email address.";
    }

    if (!formState.subject.trim() || formState.subject.trim().length < 4) {
      nextErrors.subject = "Please enter a brief subject (at least 4 characters).";
    }

    if (
      !formState.description.trim() ||
      formState.description.trim().length < 20
    ) {
      nextErrors.description =
        "Please describe the issue or question in at least 20 characters.";
    }

    setFormErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSupportSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Anti-spam: honeypot or instant bot submit guard
    if (formState.honeypot.trim() !== "") {
      setSubmitStatus({
        type: "error",
        message: "Submission blocked by spam validation.",
      });
      return;
    }

    if (Date.now() - mountTimeRef.current < 2000) {
      setSubmitStatus({
        type: "error",
        message:
          "Please take a moment to review your details before submitting.",
      });
      return;
    }

    if (!validateSupportForm()) {
      return;
    }

    const endpoint = process.env.NEXT_PUBLIC_SUPPORT_API_URL;
    if (!endpoint) {
      setSubmitStatus({
        type: "error",
        message:
          "Support ticket submission backend is not configured yet (missing NEXT_PUBLIC_SUPPORT_API_URL / dedicated support ticket API endpoint). Your form input has been validated locally, and no fake confirmation was sent. Please submit a demo/contact request at /request-a-demo or call a regional office number below for immediate assistance.",
      });
      return;
    }

    setSubmitting(true);
    setSubmitStatus({ type: "idle", message: "" });

    try {
      const payload = new FormData();
      payload.append("fullName", formState.fullName.trim());
      payload.append("workEmail", formState.workEmail.trim());
      payload.append("companyName", formState.companyName.trim());
      payload.append("subject", formState.subject.trim());
      payload.append("productModule", formState.productModule);
      payload.append("issueCategory", formState.issueCategory);
      payload.append("description", formState.description.trim());
      if (attachment) {
        payload.append("attachment", attachment);
      }

      const response = await fetch(endpoint, {
        method: "POST",
        body: payload,
      });

      if (!response.ok) {
        throw new Error(
          `Support endpoint returned status ${response.status}.`
        );
      }

      setSubmitStatus({
        type: "success",
        message:
          "Your support request has been submitted successfully to the SpaceLean support team.",
      });
      setFormState({
        fullName: "",
        workEmail: "",
        companyName: "",
        subject: "",
        productModule: PRODUCT_MODULES[0],
        issueCategory: ISSUE_CATEGORIES[0],
        description: "",
        honeypot: "",
      });
      setAttachment(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    } catch (err) {
      console.error("Support submission error:", err);
      setSubmitStatus({
        type: "error",
        message:
          "Unable to send your support request right now due to a network or server error. Please try again or reach us via /request-a-demo.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleSearchItemSelect = (item: SupportSearchItem) => {
    if (item.category === "FAQ" && item.href.startsWith("#")) {
      const targetId = item.href.slice(1);
      setOpenFaqId(targetId);
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
  };

  return (
    <div className="relative overflow-x-hidden">
      {/* Subtle radial glow accents matching SpaceLean UI */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden -z-10">
        <div className="absolute -top-56 -left-56 w-[560px] h-[560px] bg-purple-100/45 rounded-full blur-3xl" />
        <div className="absolute top-1/3 -right-56 w-[520px] h-[520px] bg-blue-100/45 rounded-full blur-3xl" />
      </div>

      {/* ── 1. Hero Section ── */}
      <section className="relative pt-8 pb-16 sm:pb-24 border-b border-black/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 text-xs font-medium text-neutral-700 bg-black/5 border border-black/10 rounded-full px-3 py-1 mb-5 tracking-wide">
              <LifeBuoy className="w-3.5 h-3.5 text-purple-600" />
              Support &amp; Help Centre
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight text-neutral-900 mb-6">
              How Can We{" "}
              <span className="bg-gradient-to-r from-purple-700 via-indigo-600 to-blue-600 bg-clip-text text-transparent">
                Help You?
              </span>
            </h1>

            <p className="border-l-4 border-purple-500 pl-4 text-base sm:text-lg font-mono text-neutral-600 leading-relaxed max-w-2xl mb-8">
              Find answers, explore product resources and get the assistance you
              need to make the most of SpaceLean.
            </p>
          </div>

          {/* Search Bar + Category Filter + Secondary CTA */}
          <div className="max-w-3xl">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search
                  className="w-5 h-5 text-neutral-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  ref={searchInputRef}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Escape") {
                      setQuery("");
                    }
                  }}
                  aria-label="Search documentation, guides and FAQs"
                  placeholder="Search documentation, guides and FAQs..."
                  className="w-full rounded-full border border-gray-300/90 bg-white pl-12 pr-11 py-3.5 text-sm sm:text-base text-neutral-900 placeholder:text-neutral-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-500/40 focus:border-purple-500 transition-all"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => {
                      setQuery("");
                      searchInputRef.current?.focus();
                    }}
                    aria-label="Clear search query"
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full hover:bg-gray-100 flex items-center justify-center text-neutral-500"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <a
                href="#contact-support"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-purple-700 to-blue-600 px-7 py-3.5 text-sm font-semibold text-white shadow-md hover:opacity-95 transition-opacity whitespace-nowrap"
              >
                Contact Support
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Category filter chips */}
            <div className="flex flex-wrap items-center gap-2 mt-4">
              <span className="text-xs font-mono text-neutral-500 mr-1">
                Filter:
              </span>
              {SEARCH_CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`text-xs font-medium rounded-full px-3 py-1 border transition-colors ${
                      active
                        ? "bg-purple-600 text-white border-purple-600"
                        : "bg-white text-neutral-600 border-gray-200 hover:border-purple-300 hover:text-purple-700"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Live Search Results Panel */}
            {normalizedQuery.length > 0 && (
              <div
                className="mt-4 rounded-2xl border border-gray-200 bg-white shadow-xl overflow-hidden"
                aria-live="polite"
              >
                <div className="px-5 py-3 bg-gray-50 border-b border-gray-100 flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                    {filteredResults.length}{" "}
                    {filteredResults.length === 1 ? "result" : "results"} for
                    &ldquo;{query.trim()}&rdquo;
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    className="text-xs text-purple-600 hover:underline font-medium"
                  >
                    Close results
                  </button>
                </div>

                {filteredResults.length > 0 ? (
                  <ul className="divide-y divide-gray-100">
                    {filteredResults.map((item) => (
                      <li key={item.id}>
                        <Link
                          href={item.href}
                          onClick={() => handleSearchItemSelect(item)}
                          className="flex items-start justify-between gap-4 px-5 py-4 hover:bg-purple-50/50 transition-colors group"
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-purple-50 text-purple-700 border border-purple-200/70">
                                {item.category}
                              </span>
                              <p className="text-sm font-semibold text-neutral-900 group-hover:text-purple-700 truncate">
                                {item.title}
                              </p>
                            </div>
                            <p className="text-xs text-neutral-500 line-clamp-2 leading-relaxed">
                              {item.description}
                            </p>
                          </div>
                          <ArrowRight className="w-4 h-4 text-neutral-400 group-hover:text-purple-600 shrink-0 mt-1" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="px-5 py-8 text-center">
                    <p className="text-sm font-medium text-neutral-700 mb-2">
                      No matching documentation, guides, or FAQs found.
                    </p>
                    <p className="text-xs text-neutral-500 mb-4">
                      Try another keyword (such as &ldquo;BIM&rdquo;,
                      &ldquo;Gantt&rdquo;, &ldquo;safety&rdquo;, or
                      &ldquo;CPM&rdquo;) or send a question to our team.
                    </p>
                    <a
                      href="#contact-support"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-purple-700 hover:underline"
                    >
                      Ask a question in the support form
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── 2. Explore Support Resources (6 Cards) ── */}
      <section className="py-16 sm:py-24 border-b border-black/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <span className="inline-flex items-center gap-2 text-xs font-medium text-neutral-700 bg-black/5 border border-black/10 rounded-full px-3 py-1 mb-4 tracking-wide">
              <Sparkles className="w-3.5 h-3.5 text-purple-600" />
              Help Categories
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900">
              Explore Support{" "}
              <span className="bg-gradient-to-r from-purple-700 to-blue-600 bg-clip-text text-transparent">
                Resources
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SUPPORT_RESOURCE_CARDS.map((card) => {
              const Icon = CARD_ICONS[card.iconName];
              const isProposed = card.status === "proposed";

              return (
                <article
                  key={card.id}
                  className="group flex flex-col rounded-2xl border border-gray-200 bg-white p-7 shadow-[0_2px_20px_rgba(0,0,0,0.03)] hover:border-purple-300/80 hover:shadow-[0_8px_30px_rgba(94,92,230,0.08)] transition-all duration-300"
                >
                  <div className="flex items-start justify-between gap-3 mb-5">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-purple-50 to-blue-50 border border-purple-200/60 flex items-center justify-center group-hover:from-purple-600 group-hover:to-blue-600 transition-colors duration-300">
                      <Icon className="w-5 h-5 text-purple-600 group-hover:text-white transition-colors duration-300" />
                    </div>
                    {isProposed && card.badgeText && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-amber-800 bg-amber-50 border border-amber-200 rounded-full px-2.5 py-1">
                        <Info className="w-3 h-3" />
                        {card.badgeText}
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg font-bold text-neutral-900 mb-2.5 tracking-tight">
                    {card.title}
                  </h3>

                  <p className="text-sm text-neutral-600 leading-relaxed mb-6 flex-1">
                    {card.description}
                    {isProposed && (
                      <span className="block mt-2 text-xs text-neutral-500">
                        Dedicated troubleshooting articles are planned; use our
                        support form below to report an error in the meantime.
                      </span>
                    )}
                  </p>

                  <div className="pt-4 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3">
                    {card.href && (
                      <Link
                        href={card.href}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-purple-700 hover:text-blue-600 transition-colors"
                      >
                        {card.ctaLabel}
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                      </Link>
                    )}

                    {card.secondaryHref && card.secondaryLabel && (
                      <Link
                        href={card.secondaryHref}
                        className="text-xs font-medium text-neutral-500 hover:text-neutral-900 underline underline-offset-4"
                      >
                        {card.secondaryLabel}
                      </Link>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 3. SpaceLean Product Support ── */}
      <section className="py-16 sm:py-24 bg-[#fafafa] border-b border-black/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="inline-flex items-center gap-2 text-xs font-medium text-neutral-700 bg-black/5 border border-black/10 rounded-full px-3 py-1 mb-4 tracking-wide">
              <Sparkles className="w-3.5 h-3.5 text-blue-600" />
              Module-Specific Assistance
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900 mb-4">
              SpaceLean{" "}
              <span className="bg-gradient-to-r from-purple-700 to-blue-600 bg-clip-text text-transparent">
                Product Support
              </span>
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
              Direct guidance and capability references across SpaceLean&apos;s
              scheduling engines, 3D BIM viewer, and free construction planning
              tools.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {PRODUCT_SUPPORT_AREAS.map((area) => (
              <div
                key={area.id}
                className="rounded-2xl border border-black/[0.07] bg-white p-6 flex flex-col justify-between shadow-[0_2px_16px_rgba(0,0,0,0.025)] hover:border-blue-400/60 transition-colors"
              >
                <div>
                  <span className="inline-block text-[10px] font-semibold uppercase tracking-widest text-blue-700 bg-blue-50 border border-blue-200/60 rounded-full px-2.5 py-0.5 mb-3">
                    {area.category}
                  </span>
                  <h3 className="text-base font-bold text-neutral-900 mb-2">
                    {area.title}
                  </h3>
                  <p className="text-sm text-neutral-600 leading-relaxed mb-5">
                    {area.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-3 border-t border-gray-100">
                  <Link
                    href={area.href}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-purple-700 hover:text-blue-600 transition-colors"
                  >
                    {area.linkLabel}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  {area.relatedHref && area.relatedLabel && (
                    <Link
                      href={area.relatedHref}
                      className="text-xs font-medium text-neutral-500 hover:text-neutral-900 transition-colors"
                    >
                      {area.relatedLabel} →
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. Need Personal Assistance / Contact Support Form ── */}
      <section
        id="contact-support"
        className="py-16 sm:py-24 border-b border-black/[0.06] scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            {/* Left guidance column */}
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-2 text-xs font-medium text-neutral-700 bg-black/5 border border-black/10 rounded-full px-3 py-1 mb-4 tracking-wide">
                <MessageSquare className="w-3.5 h-3.5 text-purple-600" />
                Direct Assistance
              </span>

              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900 mb-4">
                Need Personal{" "}
                <span className="bg-gradient-to-r from-purple-700 to-blue-600 bg-clip-text text-transparent">
                  Assistance?
                </span>
              </h2>

              <p className="border-l-4 border-purple-500 pl-4 text-sm sm:text-base font-mono text-neutral-600 leading-relaxed mb-8">
                Can&apos;t find what you&apos;re looking for? Get in touch with
                the SpaceLean support team for assistance.
              </p>

              <div className="space-y-4">
                <div className="rounded-2xl border border-gray-200 bg-[#fafafa] p-5">
                  <h3 className="text-sm font-bold text-neutral-900 mb-1.5">
                    Helpful Details to Include
                  </h3>
                  <ul className="text-xs text-neutral-600 space-y-1.5 leading-relaxed list-disc pl-4">
                    <li>The SpaceLean module or calculator you are using</li>
                    <li>
                      For BIM or scheduling questions, file format used (such as
                      IFC, XER, or CSV)
                    </li>
                    <li>
                      Clear steps describing what occurred and any error text
                    </li>
                  </ul>
                </div>

                <div className="rounded-2xl border border-purple-200/70 bg-purple-50/40 p-5">
                  <h3 className="text-sm font-bold text-neutral-900 mb-1.5">
                    Looking for a Live Walkthrough?
                  </h3>
                  <p className="text-xs text-neutral-600 leading-relaxed mb-3">
                    If you want to evaluate SpaceLean for an upcoming project,
                    you can book a dedicated session directly.
                  </p>
                  <Link
                    href="/request-a-demo"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-purple-700 hover:underline"
                  >
                    Go to Request a Demo
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Support Form */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-black/[0.08] bg-white p-6 sm:p-10 shadow-[0_8px_40px_rgba(0,0,0,0.04)]">
                {submitStatus.type === "success" ? (
                  <div className="py-12 text-center" role="status">
                    <div className="mx-auto mb-6 w-16 h-16 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center">
                      <CheckCircle2 className="w-8 h-8 text-emerald-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-neutral-900 mb-2">
                      Support Request Submitted
                    </h3>
                    <p className="text-sm text-neutral-600 max-w-md mx-auto mb-6">
                      {submitStatus.message}
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        setSubmitStatus({ type: "idle", message: "" })
                      }
                      className="rounded-full bg-neutral-900 px-6 py-2.5 text-xs font-semibold text-white hover:bg-neutral-700 transition-colors"
                    >
                      Submit Another Request
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSupportSubmit}
                    noValidate
                    className="space-y-5"
                  >
                    {/* Honeypot anti-spam field */}
                    <div className="hidden" aria-hidden="true">
                      <label htmlFor="companyWebsite">
                        Leave this field empty
                      </label>
                      <input
                        type="text"
                        id="companyWebsite"
                        name="honeypot"
                        tabIndex={-1}
                        autoComplete="off"
                        value={formState.honeypot}
                        onChange={handleFieldChange}
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="fullName"
                          className="block text-xs font-semibold uppercase tracking-wider text-neutral-600 mb-1.5"
                        >
                          Full Name <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="fullName"
                          name="fullName"
                          type="text"
                          required
                          autoComplete="name"
                          value={formState.fullName}
                          onChange={handleFieldChange}
                          aria-invalid={Boolean(formErrors.fullName)}
                          aria-describedby={
                            formErrors.fullName ? "fullName-error" : undefined
                          }
                          placeholder="Your full name"
                          className={`w-full rounded-xl border ${
                            formErrors.fullName
                              ? "border-red-500"
                              : "border-gray-200"
                          } bg-gray-50 px-4 py-3 text-sm text-neutral-900 focus:bg-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20`}
                        />
                        {formErrors.fullName && (
                          <p
                            id="fullName-error"
                            role="alert"
                            className="mt-1 text-xs font-medium text-red-600"
                          >
                            {formErrors.fullName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="workEmail"
                          className="block text-xs font-semibold uppercase tracking-wider text-neutral-600 mb-1.5"
                        >
                          Work Email <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="workEmail"
                          name="workEmail"
                          type="email"
                          required
                          autoComplete="email"
                          value={formState.workEmail}
                          onChange={handleFieldChange}
                          aria-invalid={Boolean(formErrors.workEmail)}
                          aria-describedby={
                            formErrors.workEmail ? "workEmail-error" : undefined
                          }
                          placeholder="name@company.com"
                          className={`w-full rounded-xl border ${
                            formErrors.workEmail
                              ? "border-red-500"
                              : "border-gray-200"
                          } bg-gray-50 px-4 py-3 text-sm text-neutral-900 focus:bg-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20`}
                        />
                        {formErrors.workEmail && (
                          <p
                            id="workEmail-error"
                            role="alert"
                            className="mt-1 text-xs font-medium text-red-600"
                          >
                            {formErrors.workEmail}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="companyName"
                          className="block text-xs font-semibold uppercase tracking-wider text-neutral-600 mb-1.5"
                        >
                          Company Name{" "}
                          <span className="text-neutral-400 font-normal normal-case">
                            (Optional)
                          </span>
                        </label>
                        <input
                          id="companyName"
                          name="companyName"
                          type="text"
                          autoComplete="organization"
                          value={formState.companyName}
                          onChange={handleFieldChange}
                          placeholder="Company or organization"
                          className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-neutral-900 focus:bg-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="subject"
                          className="block text-xs font-semibold uppercase tracking-wider text-neutral-600 mb-1.5"
                        >
                          Subject <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="subject"
                          name="subject"
                          type="text"
                          required
                          value={formState.subject}
                          onChange={handleFieldChange}
                          aria-invalid={Boolean(formErrors.subject)}
                          aria-describedby={
                            formErrors.subject ? "subject-error" : undefined
                          }
                          placeholder="Brief summary of your question"
                          className={`w-full rounded-xl border ${
                            formErrors.subject
                              ? "border-red-500"
                              : "border-gray-200"
                          } bg-gray-50 px-4 py-3 text-sm text-neutral-900 focus:bg-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20`}
                        />
                        {formErrors.subject && (
                          <p
                            id="subject-error"
                            role="alert"
                            className="mt-1 text-xs font-medium text-red-600"
                          >
                            {formErrors.subject}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="productModule"
                          className="block text-xs font-semibold uppercase tracking-wider text-neutral-600 mb-1.5"
                        >
                          Product or Module
                        </label>
                        <select
                          id="productModule"
                          name="productModule"
                          value={formState.productModule}
                          onChange={handleFieldChange}
                          className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-neutral-900 focus:bg-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                        >
                          {PRODUCT_MODULES.map((mod) => (
                            <option key={mod} value={mod}>
                              {mod}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="issueCategory"
                          className="block text-xs font-semibold uppercase tracking-wider text-neutral-600 mb-1.5"
                        >
                          Issue Category
                        </label>
                        <select
                          id="issueCategory"
                          name="issueCategory"
                          value={formState.issueCategory}
                          onChange={handleFieldChange}
                          className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-neutral-900 focus:bg-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                        >
                          {ISSUE_CATEGORIES.map((cat) => (
                            <option key={cat} value={cat}>
                              {cat}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <label
                          htmlFor="description"
                          className="block text-xs font-semibold uppercase tracking-wider text-neutral-600"
                        >
                          Description of the Issue{" "}
                          <span className="text-red-600">*</span>
                        </label>
                        <span className="text-[11px] font-mono text-neutral-400">
                          {formState.description.length} chars
                        </span>
                      </div>
                      <textarea
                        id="description"
                        name="description"
                        rows={4}
                        required
                        value={formState.description}
                        onChange={handleFieldChange}
                        aria-invalid={Boolean(formErrors.description)}
                        aria-describedby={
                          formErrors.description
                            ? "description-error"
                            : undefined
                        }
                        placeholder="Describe what you were trying to do, what happened, and any relevant details..."
                        className={`w-full rounded-xl border ${
                          formErrors.description
                            ? "border-red-500"
                            : "border-gray-200"
                        } bg-gray-50 px-4 py-3 text-sm text-neutral-900 focus:bg-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20`}
                      />
                      {formErrors.description && (
                        <p
                          id="description-error"
                          role="alert"
                          className="mt-1 text-xs font-medium text-red-600"
                        >
                          {formErrors.description}
                        </p>
                      )}
                    </div>

                    {/* Optional Attachment */}
                    <div>
                      <label
                        htmlFor="attachment"
                        className="block text-xs font-semibold uppercase tracking-wider text-neutral-600 mb-1.5"
                      >
                        Attachment{" "}
                        <span className="text-neutral-400 font-normal normal-case">
                          (Optional — PDF, screenshot, IFC, XER, CSV up to 10
                          MB)
                        </span>
                      </label>
                      <div className="flex flex-wrap items-center gap-3">
                        <label
                          htmlFor="attachment"
                          className="inline-flex items-center gap-2 rounded-xl border border-dashed border-gray-300 bg-gray-50 px-4 py-2.5 text-xs font-medium text-neutral-700 hover:border-purple-400 hover:bg-purple-50/40 cursor-pointer transition-colors"
                        >
                          <FileUp className="w-4 h-4 text-purple-600" />
                          {attachment ? "Change file" : "Choose file"}
                        </label>
                        <input
                          ref={fileInputRef}
                          id="attachment"
                          name="attachment"
                          type="file"
                          accept={ALLOWED_EXTENSIONS.join(",")}
                          onChange={handleFileChange}
                          className="sr-only"
                        />
                        {attachment && (
                          <span className="inline-flex items-center gap-2 rounded-full bg-purple-50 border border-purple-200 px-3 py-1 text-xs text-purple-800">
                            {attachment.name}
                            <button
                              type="button"
                              onClick={() => {
                                setAttachment(null);
                                if (fileInputRef.current) {
                                  fileInputRef.current.value = "";
                                }
                              }}
                              aria-label="Remove attachment"
                              className="hover:text-purple-950"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </span>
                        )}
                      </div>
                      {formErrors.attachment && (
                        <p
                          role="alert"
                          className="mt-1 text-xs font-medium text-red-600"
                        >
                          {formErrors.attachment}
                        </p>
                      )}
                    </div>

                    {submitStatus.type === "error" && (
                      <div
                        role="alert"
                        className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-xs sm:text-sm text-amber-950 leading-relaxed"
                      >
                        {submitStatus.message}
                      </div>
                    )}

                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-purple-700 to-blue-600 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-purple-900/15 hover:opacity-95 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                      >
                        {submitting ? "Submitting..." : "Submit Support Request"}
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. Frequently Asked Questions ── */}
      <section
        id="support-faq"
        className="py-16 sm:py-24 border-b border-black/[0.06] scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-medium text-neutral-700 bg-black/5 border border-black/10 rounded-full px-3 py-1 mb-4 tracking-wide">
                <Sparkles className="w-3.5 h-3.5 text-purple-600" />
                Answers
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900">
                Frequently Asked{" "}
                <span className="bg-gradient-to-r from-purple-700 to-blue-600 bg-clip-text text-transparent">
                  Questions
                </span>
              </h2>
            </div>

            <p className="border-l-4 border-cyan-400 pl-4 max-w-sm text-sm font-mono text-neutral-500 leading-relaxed">
              Verified product answers for SpaceLean Core, BIM Model
              Visualisation, Gantt Chart Scheduling, and platform support.
            </p>
          </div>

          <div className="border-b border-black/10 divide-y divide-black/10">
            {SUPPORT_FAQS.map((faq, idx) => {
              const isOpen = openFaqId === faq.id;
              const panelId = `${faq.id}-panel`;
              const buttonId = `${faq.id}-button`;

              return (
                <div
                  key={faq.id}
                  id={faq.id}
                  className={`transition-colors duration-200 ${
                    isOpen ? "bg-purple-50/40" : "bg-transparent hover:bg-gray-50/70"
                  }`}
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      className="w-full py-5 px-3 sm:px-4 grid grid-cols-[36px_1fr_auto] md:grid-cols-[56px_1fr_130px_32px] items-center gap-3 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
                    >
                      <span className="text-xs font-mono text-neutral-400">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="text-sm sm:text-base font-semibold text-neutral-900">
                        {faq.question}
                      </span>
                      <span className="hidden md:inline-block text-right text-[11px] font-mono uppercase tracking-wider text-purple-700">
                        {faq.tag}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-neutral-500 transition-transform duration-200 justify-self-end ${
                          isOpen ? "rotate-180 text-purple-700" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    hidden={!isOpen}
                    className="px-3 sm:px-4 pb-6 pl-12 md:pl-[72px]"
                  >
                    <p className="text-sm text-neutral-600 leading-relaxed max-w-3xl">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 6. Training and Learning ── */}
      <section className="py-16 sm:py-24 bg-[#fafafa] border-b border-black/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="inline-flex items-center gap-2 text-xs font-medium text-neutral-700 bg-black/5 border border-black/10 rounded-full px-3 py-1 mb-4 tracking-wide">
              <BookOpen className="w-3.5 h-3.5 text-purple-600" />
              Training &amp; Guides
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900 mb-3">
              Learn More About{" "}
              <span className="bg-gradient-to-r from-purple-700 to-blue-600 bg-clip-text text-transparent">
                SpaceLean
              </span>
            </h2>
            <p className="text-sm sm:text-base text-neutral-600">
              Explore existing SpaceLean walkthroughs, video demonstrations,
              architecture documentation, and construction planning guides.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {LEARNING_RESOURCES.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group rounded-2xl border border-gray-200 bg-white p-6 flex flex-col justify-between hover:border-purple-300 hover:shadow-[0_8px_30px_rgba(94,92,230,0.08)] transition-all duration-300"
              >
                <div>
                  <span className="inline-block text-[10px] font-semibold uppercase tracking-widest text-purple-700 bg-purple-50 border border-purple-200/70 rounded-full px-2.5 py-0.5 mb-3">
                    {item.type}
                  </span>
                  <h3 className="text-base font-bold text-neutral-900 group-hover:text-purple-700 mb-2 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-neutral-600 leading-relaxed mb-5">
                    {item.description}
                  </p>
                </div>

                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-purple-700 group-hover:text-blue-600">
                  {item.ctaLabel}
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── 7. Final CTA ── */}
      <section className="py-20 sm:py-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-neutral-900 mb-5">
            We&apos;re Here{" "}
            <span className="bg-gradient-to-r from-purple-700 to-blue-600 bg-clip-text text-transparent">
              to Help
            </span>
          </h2>
          <p className="text-base sm:text-lg text-neutral-600 leading-relaxed max-w-2xl mx-auto mb-9">
            Whether you&apos;re exploring SpaceLean for the first time or need
            assistance with an existing workflow, we&apos;re here to help you
            move forward.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#contact-support"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-purple-700 to-blue-600 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-purple-900/15 hover:opacity-95 transition-opacity"
            >
              Contact Support
              <ArrowRight className="w-4 h-4" />
            </a>
            <Link
              href="/request-a-demo"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-neutral-900 px-8 py-3.5 text-sm font-semibold text-white hover:bg-neutral-700 transition-colors"
            >
              Request a Demo
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

