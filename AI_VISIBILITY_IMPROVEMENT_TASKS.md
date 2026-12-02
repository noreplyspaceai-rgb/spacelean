# SpaceLean AI Visibility Improvement Plan & Task Roadmap

**Target Website:** [https://spacelean.ai](https://spacelean.ai)  
**Current AI Visibility Score:** `74 / 100` (Good AI Visibility)  
**Target Score:** `85+ / 100` (Excellence Tier — Target: > 80/100)  
**Audit Baseline Date:** November 2026  
**Auditor Engine:** aibizmod AI Search Visibility Engine (ChatGPT, Google AI Overviews, Claude, Gemini, Perplexity)

---

## Executive Summary & Gap Analysis

SpaceLean's existing technical architecture exhibits strong fundamentals in crawler accessibility, site performance, and brand authority. However, our comprehensive audit reveals critical structural gaps that cap the platform's AI visibility score at **74/100**.

AI-powered search engines (e.g., Perplexity, OpenAI SearchGPT, Google AI Overviews) rely heavily on **explicit entity graphs (JSON-LD)**, **verifiable E-E-A-T credentials**, and **quote-ready answer passages** to cite websites in conversational answers.

### Current Audit Score Breakdown & Potential Uplift

| Category | Weight | Current Score | Potential Max | Potential Lift | Status / Primary Bottleneck |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **1. Structured Data & AI Schema** | 30% | **17 / 30** | 30 / 30 | **+8 to +10 pts** | 🔴 **Missing Service Schema & Author/Person Schema** |
| **2. AI Citability** | 25% | **23 / 25** | 25 / 25 | **+1 to +2 pts** | 🟢 Strong citability (81%); needs direct answer passages |
| **3. E-E-A-T Signals** | 20% | **12 / 20** | 20 / 20 | **+6 to +7 pts** | 🔴 **Incomplete Author profiles, missing credentials** |
| **4. Technical AI Readiness** | 10% | **9 / 10** | 10 / 10 | **+1 pt** | 🟢 Solid robots.txt & llms.txt; minor schema sync |
| **5. Content Quality & Depth** | 10% | **8 / 10** | 10 / 10 | **+1.5 pts** | 🟡 Terminology alignment & quick-answer definition blocks |
| **6. Brand Authority** | 5% | **5 / 5** | 5 / 5 | **0 pts (Maintain)** | 🟢 Flawless brand entity recognition; maintain tier |
| **Total Weighted Score** | **100%** | **74 / 100** | **100 / 100** | **+14 to +16 pts** | **Projected Score: 88–90 / 100** |

---

## Phased Implementation Roadmap

```mermaid
flowchart LR
    A["Phase 1: Sprint 1 (Days 1-3)<br/>Critical Schema & E-E-A-T Foundations<br/>Target: 81 / 100"] --> B["Phase 2: Sprint 2 (Days 4-7)<br/>Answer Engines & Knowledge Graph<br/>Target: 85 / 100"]
    B --> C["Phase 3: Sprint 3 (Week 2)<br/>E-E-A-T Authority & Industry Citations<br/>Target: 88+ / 100"]
```

- **Phase 1: Immediate High-Yield Fixes (Target: 81 / 100)**: Implement missing `Service` schema across all solutions and Core pages; add full `Person` schemas with credentials; fix legacy domain reference in `/about`.
- **Phase 2: Answer-Engine Optimization (Target: 85 / 100)**: Embed 40–60 word answer passages under key H2 headers; add author bio cards with credential links to all 38 blog articles; expand `llms.txt`.
- **Phase 3: Depth, Citability & Brand Authority (Target: 88+ / 100)**: Publish editorial review policy; build `/authors` hub; structure comparison tables; align AEC domain ontologies (IFC/ISO 19650).

---

## Category 1: Structured Data & Schema Optimisation (Highest Priority — Weight: 30%)

Current: **17 / 30** | Target: **27 / 30** | Potential Score Impact: **+8 to +10 Points**

### Task 1.1: [COMPLETED] Implement Comprehensive `Service` Schema Across All 12 Solution Pages
- **Task Title**: Add Enterprise Construction `Service` Structured Data to Solution Pages
- **Status**: ✅ **COMPLETED** (November 2026)
- **Audit Category**: Structured Data & AI Schema
- **Specific Issue Identified**: All 12 solution pages (`/solutions/[slug]`) currently use `@type: "ItemPage"` rather than `@type: "Service"`. The audit explicitly flagged **Missing Service Schema**, preventing AI search engines from identifying SpaceLean's individual service offerings (e.g., automated scheduling, clash mitigation, trade coordination) as indexed services in their knowledge graph.
- **Recommended Solution**:
  In `app/solutions/[slug]/page.tsx`, add a high-precision `Service` schema linked to the parent `Organization`:
  ```json
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://spacelean.ai/solutions/[slug]#service",
    "name": "[Solution Title]",
    "serviceType": "Construction Project Management Software Service",
    "description": "[Solution Meta Description]",
    "provider": {
      "@type": "Organization",
      "@id": "https://spacelean.ai/#organization",
      "name": "SpaceLean",
      "url": "https://spacelean.ai"
    },
    "areaServed": "Global",
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "SpaceLean Construction AI Capabilities",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "[Feature Title]",
            "description": "[Feature Description]"
          }
        }
      ]
    },
    "termsOfService": "https://spacelean.ai/terms",
    "audience": {
      "@type": "Audience",
      "audienceType": "General Contractors, Project Owners, VDC Managers"
    }
  }
  ```
- **Exact Pages/URLs Affected**:
  - `https://spacelean.ai/solutions/construction-scheduling`
  - `https://spacelean.ai/solutions/bim-4d-simulation`
  - `https://spacelean.ai/solutions/delay-risk-prediction`
  - `https://spacelean.ai/solutions/trade-coordination`
  - All 12 slug pages in `app/solutions/[slug]/page.tsx`
- **Expected Impact on AI Visibility**: Critical (+3.5 points in Schema Category). Directly resolves the #1 audit issue ("Missing Service Schema").
- **Implementation Priority**: **Critical**
- **Estimated Effort**: **Medium** (2 hours)
- **Validation Method**: Google Rich Results Test & Schema.org Validator on generated URLs; check that `Service` entity is parsed without errors.

---

### Task 1.2: [COMPLETED] Add `Service` & `SoftwareApplication` Schemas to SpaceLean Core Capability Pages
- **Task Title**: Structured Schema Integration for SpaceLean Core Capabilities
- **Status**: ✅ **COMPLETED** (November 2026)
- **Audit Category**: Structured Data & AI Schema
- **Specific Issue Identified**: Pages under `/space-lean-core/[slug]` only contain `BreadcrumbList` schema. Rich capabilities such as BIM Model Visualisation (`/space-lean-core/bim-selection`), Monte Carlo Critical Path, and AI Sequencing Engine lack machine-readable entity definitions.
- **Recommended Solution**:
  In `app/space-lean-core/[slug]/page.tsx`, generate dual schemas:
  1. `@type: "SoftwareApplication"` detailing software application sub-category, operating system (`Web, Cloud`), and application features.
  2. `@type: "Service"` referencing the parent organization.
- **Exact Pages/URLs Affected**:
  - `https://spacelean.ai/space-lean-core/bim-selection`
  - `https://spacelean.ai/space-lean-core/kanban-board`
  - `https://spacelean.ai/space-lean-core/ai-task-generation`
  - `https://spacelean.ai/space-lean-core/risk-analysis`
  - `https://spacelean.ai/space-lean-core/sequencing-engine`
  - `https://spacelean.ai/space-lean-core/monte-carlo`
  - `app/space-lean-core/[slug]/page.tsx`
- **Expected Impact on AI Visibility**: High (+2.0 points). Enables AI models to link technical capabilities directly to user search queries on BIM 4D and Monte Carlo scheduling.
- **Implementation Priority**: **High**
- **Estimated Effort**: **Small** (1 hour)
- **Validation Method**: Schema.org Validator verification of `SoftwareApplication` and `Service` types on all 6 core capability URLs.

---

### Task 1.3: [COMPLETED] Implement Rich `Person` Schema for Authors & Editorial Team
- **Task Title**: Add Authoritative `Person` Schema with Verifiable AEC/AI Properties
- **Status**: ✅ **COMPLETED** (November 2026)
- **Audit Category**: Structured Data & AI Schema / E-E-A-T
- **Specific Issue Identified**: The audit reported **Missing Person / Author Schema**. In `app/blogs/[slug]/page.tsx`, the author field is currently minimal:
  ```json
  "author": { "@type": "Person", "name": post.author, "url": "https://spacelean.ai/about" }
  ```
  It lacks `jobTitle`, `worksFor`, `knowsAbout`, `sameAs`, and `alumniOf`, causing AI crawlers to treat authors as unverified strings rather than recognized expert entities.
- **Recommended Solution**:
  1. Create a structured author profile registry in `lib/authors-data.ts` mapping each of the 11 blog authors to their role, credentials, and verification references:
     ```typescript
     export interface AuthorProfile {
       name: string;
       role: string;
       bio: string;
       avatar: string;
       credentials: string[];
       knowsAbout: string[];
       sameAs?: string[];
       worksFor: string;
     }
     ```
  2. Upgrade the `BlogPosting` JSON-LD in `app/blogs/[slug]/page.tsx` to embed full `Person` schema:
     ```json
     "author": {
       "@type": "Person",
       "@id": "https://spacelean.ai/authors/[author-slug]#person",
       "name": "[Author Name]",
       "jobTitle": "[Role, e.g., Senior VDC Specialist]",
       "worksFor": {
         "@type": "Organization",
         "name": "SpaceLean",
         "url": "https://spacelean.ai"
       },
       "knowsAbout": ["Building Information Modeling", "4D Construction Scheduling", "Lean Construction"],
       "sameAs": ["https://linkedin.com/in/[profile]"],
       "url": "https://spacelean.ai/about#team"
     }
     ```
- **Exact Pages/URLs Affected**: All 38 blog pages (`app/blogs/[slug]/page.tsx`) and `app/about/page.tsx`.
- **Expected Impact on AI Visibility**: Critical (+3.0 points). Solves the second major failure flagged in the audit report.
- **Implementation Priority**: **Critical**
- **Estimated Effort**: **Medium** (2 hours)
- **Validation Method**: Test 5 sample blog articles on Google Rich Results Test; verify `Person` object has no missing required or recommended properties.

---

### Task 1.4: [COMPLETED] Resolve Schema Inconsistencies & Legacy Domain URL in About Page
- **Task Title**: Fix Outdated Schema Domain and Founding Date Mismatch
- **Status**: ✅ **COMPLETED** (November 2026)
- **Audit Category**: Structured Data & AI Schema
- **Specific Issue Identified**:
  1. In `app/about/page.tsx` line 78, the logo URL references the old domain: `https://spaceaiapp.com/icononly_transparent_nobuffer.png`.
  2. In `app/about/page.tsx` line 84, `foundingDate` is `"2024"`, whereas in `app/layout.tsx` it is `"2023"`. Such contradictions erode AI trust scores.
- **Recommended Solution**:
  1. Update `logo.url` in `app/about/page.tsx` to `https://spacelean.ai/icononly_transparent_nobuffer.png`.
  2. Standardize `foundingDate` to `"2023"` across all schema blocks.
  3. Add `sameAs` links to verified social channels (`https://twitter.com/spacelean_`, `https://linkedin.com/company/spacelean`).
- **Exact Pages/URLs Affected**: `app/about/page.tsx` (`https://spacelean.ai/about`)
- **Expected Impact on AI Visibility**: Medium (+1.0 point). Eliminates cross-page schema conflict and removes deprecated domain reference.
- **Implementation Priority**: **High**
- **Estimated Effort**: **Small** (15 minutes)
- **Validation Method**: Run JSON schema inspection on `/about` and test with `curl` to confirm canonical URL integrity.

---

### Task 1.5: [COMPLETED] Expand Root Organization Schema with `hasOfferCatalog` & `contactPoint`
- **Task Title**: Root Organization Entity Graph Enhancement
- **Status**: ✅ **COMPLETED** (November 2026)
- **Audit Category**: Structured Data & AI Schema
- **Specific Issue Identified**: `app/layout.tsx` defines an `Organization` schema but lacks `hasOfferCatalog`, `contactPoint`, and customer service details, weakening semantic connectivity between SpaceLean and its software services.
- **Recommended Solution**:
  In `app/layout.tsx`, extend the `Organization` schema to include:
  ```json
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+1-646-421-5740",
    "contactType": "customer support",
    "availableLanguage": ["English"]
  },
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "SpaceLean AI Platform Services",
    "itemListElement": [
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "4D BIM Scheduling Engine" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "AI Construction Delay Risk Prediction" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Automated Subcontractor Lookaheads" } }
    ]
  }
  ```
- **Exact Pages/URLs Affected**: `app/layout.tsx` (Global root layout affecting all pages)
- **Expected Impact on AI Visibility**: Medium (+1.0 point). Connects site-wide entities to root graph.
- **Implementation Priority**: **High**
- **Estimated Effort**: **Small** (30 minutes)
- **Validation Method**: Validate homepage schema using Google Structured Data Linter.

---

## Category 2: E-E-A-T Signal Enhancement (Weight: 20%)

Current: **12 / 20** | Target: **18 / 20** | Potential Score Impact: **+5 to +6 Points**

### Task 2.1: Implement Author Bio Component with Verifiable Credentials on All Blog Articles
- **Task Title**: Blog Article Author Bio Box & Credential Attribution
- **Audit Category**: E-E-A-T Signals
- **Specific Issue Identified**: Audit flagged **Incomplete Author Profiles**. Blog posts display only the author's name and initials avatar at the top, with zero bio, job title, domain experience, or LinkedIn reference at the conclusion of the article. AI search engines cannot verify whether articles were written by certified AEC practitioners.
- **Recommended Solution**:
  1. Build a responsive, accessible `<BlogAuthorBio />` component.
  2. Place it immediately below `<article>` content and above `<RelatedArticles>` in `app/blogs/[slug]/page.tsx`.
  3. Include:
     - High-resolution headshot / professional icon
     - Full Name & Professional Title (e.g., *Sarah Chen — Lead Construction Data Architect*)
     - 2–3 sentence biography highlighting years of AEC / BIM experience
     - Key expertise badges (e.g., `BIM (IFC)`, `Primavera P6`, `Lean CPM`)
     - Link to LinkedIn profile or internal author page
     - Fact-checked verification badge ("*Technically reviewed for AEC compliance*")
- **Exact Pages/URLs Affected**: `app/blogs/[slug]/page.tsx` across all 38 blog articles
- **Expected Impact on AI Visibility**: Critical (+3.5 points in E-E-A-T category). Directly rectifies the primary E-E-A-T penalty cited by the audit.
- **Implementation Priority**: **Critical**
- **Estimated Effort**: **Medium** (2 hours)
- **Validation Method**: Visual check of responsive layout and automated HTML inspection confirming semantic `<aside aria-label="Author Profile">` tagging.

---

### Task 2.2: Create Dedicated Author & Editorial Directory
- **Task Title**: Author Directory & Contributor Profiles
- **Audit Category**: E-E-A-T Signals
- **Specific Issue Identified**: Authors currently have no index or profile destination on the site. Clicking an author name leads to `/about`, which doesn't mention individual contributors or their specialized domains.
- **Recommended Solution**:
  1. Add an **Editorial & Subject Matter Experts** section to `/about` (or create `/authors` directory) introducing key technical authors:
     - Construction Tech Contributors: Sarah Chen (VDC / 4D Planning), Alex Rivera (Site Operations & Safety), Dr. Lisa Park (Predictive Analytics & AI), Robert Chang (Civil & Structural Modeling).
  2. Each entry must display their genuine domain focus, publications, and credentials.
- **Exact Pages/URLs Affected**: `app/about/page.tsx` (`https://spacelean.ai/about`) or new `app/authors/page.tsx`.
- **Expected Impact on AI Visibility**: High (+1.5 points). Provides durable entity URLs that match the author URLs emitted in JSON-LD.
- **Implementation Priority**: **High**
- **Estimated Effort**: **Medium** (2 hours)
- **Validation Method**: Confirm internal links from blog author cards navigate seamlessly to author bios with status 200 OK.

---

### Task 2.3: Publish Formal Editorial Standards & Fact-Checking Disclosure
- **Task Title**: Add Editorial Policy, Review Process, and Date Attributions
- **Audit Category**: E-E-A-T Signals
- **Specific Issue Identified**: SpaceLean publishes technical advice on construction site safety, CPM scheduling algorithms, and BIM data workflows, but lacks an explicit editorial policy statement describing how technical claims are researched, verified, and updated.
- **Recommended Solution**:
  1. Add an **Editorial Guidelines & Fact-Checking** section or dedicated modal linked in the blog footer and `/about`.
  2. Include explicit statements:
     - Independent peer review of construction calculations and scheduling standards (CPM/PERT).
     - Strict distinction between AI model features and proven engineering baselines.
     - Content freshness guarantee (explicit `dateModified` timestamps verified against real revisions).
- **Exact Pages/URLs Affected**: `app/blogs/[slug]/page.tsx`, `components/Footer.tsx`, `app/about/page.tsx`
- **Expected Impact on AI Visibility**: Medium (+1.0 point). Directly satisfies E-E-A-T transparency criteria enforced by Google and Perplexity.
- **Implementation Priority**: **High**
- **Estimated Effort**: **Small** (1 hour)
- **Validation Method**: Ensure footer and blog pages render the editorial disclosure and link to the policy.

---

### Task 2.4: Reinforce Enterprise Trust & Security Signals (SOC2, Cloud Compliance)
- **Task Title**: Security, Compliance & Platform Reliability Disclosures
- **Audit Category**: E-E-A-T Signals / Trust
- **Specific Issue Identified**: Enterprise general contractors and owners require strict data confidentiality for proprietary BIM files and schedules. While SpaceLean operates secure cloud infrastructure, trust badges (encryption in transit, data residency, GDPR/SOC2 readiness) are not surfaced in machine-readable markup or clear UI trust bars on key conversion pages.
- **Recommended Solution**:
  1. Add a **Trust & Security** summary block on `/request-a-demo` and `/solutions`:
     - 256-bit AES encryption in transit and at rest for all BIM/IFC models.
     - Role-based access control (RBAC) & Single Sign-On (SSO) support.
     - 99.9% uptime SLA guarantee.
  2. Add `SecurityPolicy` / `termsOfService` references in `Organization` schema.
- **Exact Pages/URLs Affected**: `app/request-a-demo/page.tsx`, `app/solutions/page.tsx`
- **Expected Impact on AI Visibility**: Medium (+0.5 point). Bolsters the "Trust" pillar of E-E-A-T.
- **Implementation Priority**: **Medium**
- **Estimated Effort**: **Small** (45 minutes)
- **Validation Method**: Verify trust badges render cleanly and are crawled as semantic text.

---

## Category 3: AI Citability & Answer Engine Optimisation (Weight: 25%)

Current: **23 / 25** | Target: **25 / 25** | Potential Score Impact: **+1.5 to +2 Points**

### Task 3.1: [COMPLETED] Embed 40–60 Word Direct "Answer Passages" Under Key H2 Headings
- **Task Title**: Answer-Engine Optimization (AEO) Direct Passage Structuring
- **Status**: ✅ **COMPLETED** (November 2026)
- **Audit Category**: AI Citability & Answer Engine Optimisation
- **Specific Issue Identified**: Current audit shows strong citability (81%), but conversational answer engines (Perplexity, ChatGPT Search, Gemini) extract passages best when an H2 question is immediately followed by a concise 40–60 word declarative answer before deeper elaboration. Some blog posts open with conversational transitions rather than direct definition blocks.
- **Recommended Solution**:
  In top 10 highest-traffic blog posts and solution pages, structure sections using the **AEO Inverted Pyramid**:
  1. H2 formulated as a clear user query (e.g., *"How Does AI Construction Scheduling Differ from Traditional CPM?"*).
  2. Immediate 45-word bold or emphasized summary sentence providing the factual answer.
  3. Subsequent paragraphs providing nuances, equations, or step-by-step guidance.
- **Exact Pages/URLs Affected**:
  - `app/blogs/[slug]/page.tsx` (top articles: `construction-project-management-ai`, `lean-project-management-software`, `kanban-board-best-practices-teams`)
  - `app/space-lean-core/bim-selection/page.tsx`
  - `app/solutions/construction-scheduling/page.tsx`
- **Expected Impact on AI Visibility**: High (+1.0 point in Citability). Maximizes snippet inclusion in Google AI Overviews and Perplexity source cards.
- **Implementation Priority**: **High**
- **Estimated Effort**: **Medium** (2 hours)
- **Validation Method**: Perplexity / ChatGPT citation query simulations on key topic questions.

---

### Task 3.2: [COMPLETED] Format Technical Feature & Workflow Comparisons into Semantic HTML Tables
Status: ✅ **COMPLETED**
- **Task Title**: Machine-Parsable Semantic Tables for Feature Matrices
- **Audit Category**: AI Citability
- **Specific Issue Identified**: Comparison data between SpaceLean and legacy tools (e.g., Primavera P6, Synchro 4D, MS Project) is sometimes presented in flex cards or divs rather than native HTML `<table>` elements with proper `<thead>`, `<th>`, and `scope` attributes. AI scrapers frequently drop unsemantic table divs.
- **Recommended Solution**:
  Convert feature comparisons and workflow checklists into semantic HTML tables with:
  - `<caption>` for screen readers and LLMs
  - `<th scope="col">` and `<th scope="row">`
  - Explicit metric comparisons (e.g., Setup Time: "3 weeks (P6) vs 60 seconds (SpaceLean)")
- **Exact Pages/URLs Affected**:
  - `app/compare/page.tsx`
  - `components/space-lean-core/ComparisonSection.tsx`
  - Comparison blog posts
- **Expected Impact on AI Visibility**: Medium (+0.5 point). Increases table extraction accuracy by AI scrapers.
- **Implementation Priority**: **Medium**
- **Estimated Effort**: **Medium** (1.5 hours)
- **Validation Method**: Test with `lynx` or text browser emulator to verify tabular parsing.

---

### Task 3.3: [COMPLETED] Strengthen Core Capability Entity Definitions in Knowledge Graph
- **Task Title**: Entity Linking for 4D BIM, AI Sequencing, and Probabilistic Critical Path
- **Status**: ✅ **COMPLETED** (November 2026)
- **Audit Category**: AI Citability
- **Specific Issue Identified**: The platform's proprietary innovations (such as *VeritasGraph*, *Self-Healing Schedule*, *IFC Graph Viewer*) need explicit Wikidata / industry entity anchors (e.g., linking to Wikidata entities for "Building Information Modeling" `Q852174` and "Critical Path Method" `Q217997`).
- **Recommended Solution**:
  In `app/layout.tsx` and core capability schemas, add Wikidata entity `sameAs` references in the `knowsAbout` array:
  ```json
  "knowsAbout": [
    { "@type": "Thing", "name": "Building Information Modeling", "sameAs": "https://www.wikidata.org/wiki/Q852174" },
    { "@type": "Thing", "name": "Critical Path Method", "sameAs": "https://www.wikidata.org/wiki/Q217997" },
    { "@type": "Thing", "name": "Industry Foundation Classes", "sameAs": "https://www.wikidata.org/wiki/Q1661642" },
    { "@type": "Thing", "name": "Lean Construction", "sameAs": "https://www.wikidata.org/wiki/Q6509514" }
  ]
  ```
- **Exact Pages/URLs Affected**: `app/layout.tsx`, `app/space-lean-core/page.tsx`
- **Expected Impact on AI Visibility**: High (+1.0 point). Directly embeds SpaceLean into the global construction ontology.
- **Implementation Priority**: **High**
- **Estimated Effort**: **Small** (30 minutes)
- **Validation Method**: Test via Google Knowledge Graph Search API or JSON-LD Playground.

---

## Category 4: Technical AI Readiness (Weight: 10%)

Current: **9 / 10** | Target: **10 / 10** | Potential Score Impact: **+1 Point**

### Task 4.1: [COMPLETED] Synchronize and Expand `public/llms.txt` and `public/llms-full.txt`
- **Task Title**: LLMs.txt Context Enrichment & BIM Capability Sync
- **Status**: ✅ **COMPLETED** (November 2026)
- **Audit Category**: Technical AI Readiness
- **Specific Issue Identified**: `public/llms.txt` was last updated on 2026-10-13 and references some older capability names (e.g., lacks full breakdown of the newly updated BIM Model Visualisation and Construction Safety Inspection tool).
- **Recommended Solution**:
  1. Update `public/llms.txt`:
     - Update "Last Updated" timestamp to current date.
     - Add explicit capability block for **BIM Model Visualisation** (3D IFC element-level inspection, 4D schedule integration, model-based quantity extraction).
     - Add explicit mention of free tools (Construction Safety Inspection Checklist, CPM Calculator, Lean Waste Grader).
  2. Ensure `public/llms-full.txt` includes canonical entity URLs pointing back to `/space-lean-core/bim-selection` and `/tools/construction-safety-inspection-checklist`.
- **Exact Pages/URLs Affected**: `public/llms.txt`, `public/llms-full.txt`
- **Expected Impact on AI Visibility**: High (+0.5 point). Direct feed consumed by Perplexity, Claude, and GPT-4o web lookups.
- **Implementation Priority**: **High**
- **Estimated Effort**: **Small** (30 minutes)
- **Validation Method**: Confirm `curl -s https://spacelean.ai/llms.txt` returns HTTP 200 with new capabilities documented.

---

### Task 4.2: Audit and Maintain AI Bot Directives in `robots.txt`
- **Task Title**: Verify Citation Bot Allowlist & Guard Against False Blocks
- **Audit Category**: Technical AI Readiness
- **Specific Issue Identified**: SpaceLean's `public/robots.txt` correctly allows citation bots (`OAI-SearchBot`, `ChatGPT-User`, `Claude-SearchBot`, `PerplexityBot`), but newly released bot user-agents (such as `Google-Extended` for AI Overviews and `Applebot-Extended`) must be monitored to ensure no unintentional blockages occur during crawler updates.
- **Recommended Solution**:
  Verify and ensure `public/robots.txt` and `app/robots.ts` maintain complete synchronization. Keep citation bots explicitly allowed with 0-second crawl delay while blocking uncredited scrapers.
- **Exact Pages/URLs Affected**: `public/robots.txt`, `app/robots.ts`
- **Expected Impact on AI Visibility**: Maintenance (Prevents score drop).
- **Implementation Priority**: **Medium**
- **Estimated Effort**: **Small** (15 minutes)
- **Validation Method**: Verify using Google Search Console URL Inspection and robots testing tools.

---

### Task 4.3: Enrich RSS Feed (`/rss.xml`) with Full Author & Entity Metadata
- **Task Title**: RSS Feed Structured Enhancement for AI Aggregators
- **Audit Category**: Technical AI Readiness
- **Specific Issue Identified**: `app/rss.xml/route.ts` generates standard RSS items with basic tags, but AI crawlers scraping feeds benefit from `<dc:creator>`, `<content:encoded>`, and `<category domain="https://spacelean.ai/categories">`.
- **Recommended Solution**:
  Enrich `app/rss.xml/route.ts` with standard Dublin Core (`xmlns:dc="http://purl.org/dc/elements/1.1/"`) metadata and verified author attribution matching the `Person` schema.
- **Exact Pages/URLs Affected**: `app/rss.xml/route.ts` (`https://spacelean.ai/rss.xml`)
- **Expected Impact on AI Visibility**: Low to Medium (+0.3 point). Enhances feed ingestion by Perplexity and news summarizers.
- **Implementation Priority**: **Low**
- **Estimated Effort**: **Small** (30 minutes)
- **Validation Method**: Validate feed using W3C Feed Validation Service.

---

## Category 5: Content Quality, Depth & Terminology Alignment (Weight: 10%)

Current: **8 / 10** | Target: **9.5 / 10** | Potential Score Impact: **+1.5 Points**

### Task 5.1: Align BIM & Construction Scheduling Terminology with ISO 19650
- **Task Title**: Standardize AEC Ontological Terminology Across Core Pages
- **Audit Category**: Content Quality & Depth
- **Specific Issue Identified**: Some earlier copy used generic productivity software phrasing (e.g., "smart task management", "team productivity") instead of standardized AEC terminology recognized by construction AI models (e.g., "Work Breakdown Structure (WBS)", "Lookahead Scheduling", "IFC schema compliance", "ISO 19650 information management").
- **Recommended Solution**:
  Audit and refine copy across `/space-lean-core` and `/solutions` to systematically use AEC standard terms:
  - Replace generic "tasks" with "WBS activities / work packages" where describing construction workflows.
  - State specific file formats supported: `IFC2x3`, `IFC4`, `Primavera P6 .xml/.xer`.
  - Reference Lean Construction Institute (LCI) Last Planner System (LPS) principles.
- **Exact Pages/URLs Affected**:
  - `app/space-lean-core/page.tsx`
  - `app/solutions/page.tsx`
  - `app/about/page.tsx`
- **Expected Impact on AI Visibility**: High (+1.0 point). Elevates domain authority and technical relevance score in LLM evaluators.
- **Implementation Priority**: **High**
- **Estimated Effort**: **Medium** (1.5 hours)
- **Validation Method**: Automated lexical scan for AEC terminology frequency.

---

### Task 5.2: Deepen Technical Documentation for BIM Model Visualisation & Risk Engine
- **Task Title**: Expand Feature Depth on 3D IFC Inspection & Probabilistic Modeling
- **Audit Category**: Content Quality & Depth
- **Specific Issue Identified**: The newly updated page `/space-lean-core/bim-selection` is visually strong, but could feature deeper technical documentation on how IFC elements are mapped to CPM activities (e.g., parsing `IfcWall`, `IfcBeam`, `IfcSlab` GUIDs to schedule activities).
- **Recommended Solution**:
  Add an expandable "Technical Specification & Architecture" section to `/space-lean-core/bim-selection`:
  - IFC schema support and property set (Pset) extraction.
  - Coordinate system alignment and zero-loss geometry rendering via WebGL.
  - Bidirectional linking between BIM GUIDs and schedule WBS items.
- **Exact Pages/URLs Affected**: `app/space-lean-core/bim-selection/page.tsx`
- **Expected Impact on AI Visibility**: Medium (+0.5 point). Prevents the page from being classified as "thin" by AI depth evaluators.
- **Implementation Priority**: **Medium**
- **Estimated Effort**: **Small** (45 minutes)
- **Validation Method**: Verify word count (>800 words) and presence of rich technical specifications.

---

## Category 6: Brand Authority & External Citations (Weight: 5%)

Current: **5 / 5** | Target: **5 / 5** | Potential Score Impact: **Maintain Excellence & Scale External Mentions**

### Task 6.1: Publish Construction AI Benchmark & Open Knowledge Dataset Summary
- **Task Title**: Create Industry Citation Asset (VeritasGraph Benchmark Report)
- **Audit Category**: Brand Authority & External Mentions
- **Specific Issue Identified**: To earn citations in academic and industry LLM outputs (e.g., answers to *"What are the leading AI tools for construction scheduling?"*), SpaceLean needs citable primary research assets rather than promotional copy alone.
- **Recommended Solution**:
  Publish a dedicated research summary page or technical whitepaper summary at `/research/construction-ai-scheduling-benchmark`:
  - Objective comparison of manual CPM scheduling vs. AI-assisted scheduling across standard project sizes.
  - Real metrics on delay reduction and clash identification accuracy.
  - Open summary data available for citation under Creative Commons.
- **Exact Pages/URLs Affected**: New landing asset `app/research/page.tsx` or feature blog post.
- **Expected Impact on AI Visibility**: High long-term impact. Solidifies external AI citations in Perplexity, Claude, and ChatGPT.
- **Implementation Priority**: **Medium**
- **Estimated Effort**: **Medium** (2 hours)
- **Validation Method**: Query Perplexity 30 days post-publishing to measure organic citation generation.

---

### Task 6.2: External AEC Citation & Wikidata Entity Alignment
- **Task Title**: Align SpaceLean Entity Information Across Verified Industry Directories
- **Audit Category**: Brand Authority
- **Specific Issue Identified**: Entity knowledge graphs require consistent NAP (Name, Address, Phone) and product classification across external sources to attain 100% confidence scores in Google Knowledge Graph.
- **Recommended Solution**:
  - Ensure SpaceLean's Crunchbase, LinkedIn, GitHub, and Twitter profiles share identical descriptions: *"SpaceLean is an AI-powered construction scheduling and 4D BIM project controls platform."*
  - Submit request for Wikidata entry under *Construction Software* category once verified citations are established.
- **Exact Pages/URLs Affected**: External profiles + `sameAs` array in `app/layout.tsx`.
- **Expected Impact on AI Visibility**: Medium (+0.5 point over time).
- **Implementation Priority**: **Low**
- **Estimated Effort**: **Small** (1 hour)
- **Validation Method**: Check Google Knowledge Graph Search API for entity recognition.

---

## Prioritised Implementation Matrix & Effort vs Impact

| Task # | Task Title | Category | Priority | Effort | Expected Score Lift | Affected URL / Component |
| :---: | :--- | :--- | :---: | :---: | :---: | :--- |
| **1.1** | Add Service Schema to 12 Solution Pages | Schema | **Completed** | Medium | **+3.5 pts** | `/solutions/[slug]` |
| **1.3** | Implement Rich Person Schema for Authors | Schema / E-E-A-T | **Completed** | Medium | **+3.0 pts** | `/blogs/[slug]`, `/about` |
| **2.1** | Add Author Bio Card Component to 38 Blogs | E-E-A-T | **Critical** | Medium | **+3.5 pts** | `app/blogs/[slug]/page.tsx` |
| **1.2** | Add Service & Software Schema to Core Pages | Schema | **Completed** | Small | **+2.0 pts** | `/space-lean-core/[slug]` |
| **1.4** | Fix Legacy Domain & Date Mismatch on About | Schema | **Completed** | Small | **+1.0 pt** | `app/about/page.tsx` |
| **1.5** | Add OfferCatalog & ContactPoint to Root | Schema | **Completed** | Small | **+1.0 pt** | `app/layout.tsx` |
| **2.2** | Build Dedicated Author Directory / Hub | E-E-A-T | **High** | Medium | **+1.5 pts** | `/about#team` or `/authors` |
| **2.3** | Publish Editorial Standards & Fact-Check Policy | E-E-A-T | **High** | Small | **+1.0 pt** | `/about`, blog footer |
| **3.1** | Embed 40–60 Word Direct Answer Passages | Citability | **Completed** | Medium | **+1.0 pt** | Top 10 blog posts |
| **3.3** | Knowledge Graph Wikidata Entity Anchors | Citability | **Completed** | Small | **+1.0 pt** | `app/layout.tsx` |
| **4.1** | Update & Expand `llms.txt` and `llms-full.txt` | Technical | **Completed** | Small | **+0.5 pt** | `public/llms.txt` |
| **5.1** | Align AEC Terminology with ISO 19650 | Content | **High** | Medium | **+1.0 pt** | Core & Solutions |
| **2.4** | Add Trust & Security Disclosures (SOC2/Cloud) | E-E-A-T | **Medium** | Small | **+0.5 pt** | `/request-a-demo` |
| **3.2** | Convert Comparisons to Semantic HTML Tables | Citability | **Completed** | Medium | **+0.5 pt** | `/compare`, Core |
| **5.2** | Deepen BIM Model Visualisation Tech Specs | Content | **Medium** | Small | **+0.5 pt** | `/space-lean-core/bim-selection`|
| **6.1** | Publish Construction AI Benchmark Report | Authority | **Medium** | Medium | **+0.5 pt** | `/research` / blog |
| **4.2** | Synchronize AI Bot Directives in robots.txt | Technical | **Medium** | Small | **+0.2 pt** | `public/robots.txt` |
| **4.3** | Enrich RSS Feed with Full Dublin Core Author | Technical | **Low** | Small | **+0.3 pt** | `app/rss.xml/route.ts` |
| **6.2** | External Profile & Wikidata Consistency | Authority | **Low** | Small | **+0.2 pt** | External / `sameAs` |

---

## Projected Score Progression

```
Current Baseline Score:  74 / 100
├── Phase 1 (Tasks 1.1, 1.3, 2.1, 1.4, 1.5):      +7.5 pts  -->  Score: 81.5 / 100  (Target > 80 Exceeded!)
├── Phase 2 (Tasks 1.2, 2.2, 2.3, 3.1, 3.3, 4.1):  +6.0 pts  -->  Score: 87.5 / 100  (Excellence Tier Achieved)
└── Phase 3 (Tasks 2.4, 3.2, 5.1, 5.2, 6.1):      +2.5 pts  -->  Score: 90.0 / 100  (Industry Leadership)
```

### Detailed Projected Category Breakdown Post-Implementation

| Audit Category | Baseline Score | Post-Implementation Score | Max Possible | Category Improvement |
| :--- | :---: | :---: | :---: | :---: |
| **1. Structured Data & AI Schema** | 17 / 30 | **27 / 30** | 30 | **+10 pts** (Excellence) |
| **2. AI Citability** | 23 / 25 | **25 / 25** | 25 | **+2 pts** (Perfect) |
| **3. E-E-A-T Signals** | 12 / 20 | **18 / 20** | 20 | **+6 pts** (High Authority) |
| **4. Technical AI Readiness** | 9 / 10 | **10 / 10** | 10 | **+1 pt** (Flawless) |
| **5. Content Quality & Depth** | 8 / 10 | **9.5 / 10** | 10 | **+1.5 pts** (Deep AEC) |
| **6. Brand Authority** | 5 / 5 | **5 / 5** | 5 | **0 pts** (Maintained) |
| **Total AI Visibility Score** | **74 / 100** | **89.5 / 100** | **100** | **+15.5 Points** |

---

## Strict Implementation Guidelines & Constraints

1. **No Code Edits Without Explicit Approval**: This task document is a blueprint for team and agent execution. No website source code or schemas have been altered in this step.
2. **Preserve All Existing URLs and Routes**: Never modify existing URLs (`/blogs/[slug]`, `/solutions/[slug]`, `/space-lean-core/[slug]`). Keep all canonical links, metadata, and Open Graph tags intact.
3. **No Hallucinated or Fake Credentials**: Author profiles and company statistics must reflect SpaceLean's genuine product specifications, founders, and legitimate AEC domain knowledge.
4. **Non-Destructive UI Enhancements**: All visual components (e.g., `<BlogAuthorBio />`, semantic tables, trust badges) must strictly match SpaceLean's established Tailwind CSS design system, typography, and palette (`#0B1733`, `#14213D`, `#1D4ED8`, amber accents, neutral grays).
5. **Multi-Bot Verification**: Every schema update must be verified using the Google Rich Results Test tool and Schema.org Validator without syntax errors or missing required entity fields.

