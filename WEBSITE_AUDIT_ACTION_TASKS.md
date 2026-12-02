# SpaceLean Website Audit & SEO Optimization Action Plan

> **Source**: Generated from site crawl audit (`audit-issues.csv`) on `https://spacelean.ai`.  
> **Target Status**: Complete resolution of 93 detected audit issues across SEO, semantic structure, SERP snippet rendering, and page performance.

---

## Executive Summary & Issue Scorecard

| Category | Severity | Total Issues | Primary Impact | Status |
| :--- | :---: | :---: | :--- | :---: |
| **Crawl Coverage & Limits** | Warning | 1 | Crawler stopped at 50 pages; 39 URLs unindexed by audit | `Pending` |
| **H1 Heading Structure** | Warning | 3 | 1 missing H1, 2 duplicate H1s hurting semantic relevance | `Pending` |
| **Heading Level Hierarchy** | Info / A11y | 10 | Headings skip levels (e.g., H1 → H3), breaking accessibility | `Pending` |
| **Page Titles Too Long** | Info / SEO | 33 | Titles exceed 60 characters and get truncated in Google SERPs | `Pending` |
| **Meta Descriptions Too Long** | Info / SEO | 29 | Descriptions exceed 160 characters, resulting in ellipsis cuts | `Pending` |
| **Indexing Directives** | Info / SEO | 1 | `/privacy` marked `noindex, nofollow` | `Pending` |
| **Server Response Time (TTFB)** | Info / Perf | 16 | Slow initial response (1.5s – 3.5s) on dynamic/cold routes | `Pending` |
| **Total Issues** | — | **93** | Comprehensive site quality, CTR, and indexing | `0 / 93 Done` |

---

## Prioritized Task Execution Roadmap

```mermaid
flowchart TD
    A["Audit Issues Analysis (93 items)"] --> B["Phase 1: Structural & Heading Hierarchy (13 items)"]
    A --> C["Phase 2: SERP Snippets — Titles & Descriptions (62 items)"]
    A --> D["Phase 3: Indexing & Crawl Budget (2 items)"]
    A --> E["Phase 4: TTFB & Performance Optimization (16 items)"]

    B --> F["Passes W3C/A11y and Semantic SEO standards"]
    C --> G["Eliminates Google SERP truncation & boosts CTR"]
    D --> H["Ensures 100% crawl coverage across all 89+ pages"]
    E --> I["Sub-800ms TTFB and Core Web Vitals compliance"]
```

---

## Phase 1: Semantic Structure & Heading Hierarchy (13 Issues)

### Task 1.1: Add Missing H1 Heading on About Page
* **Issue**: The `/about` page has zero `<h1>` tags, leaving the document without a designated primary heading.
* **Target File**: [`components/about/AboutHero.tsx`](file:///home/user/Documents/spacelearn/components/about/AboutHero.tsx#L107-L117)
* **Root Cause**: The hero headline uses `<motion.h2>` instead of `<motion.h1>`.
* **Fix**:
  - Replace `<motion.h2 className="text-3xl sm:text-5xl ...">` with `<motion.h1 className="text-3xl sm:text-5xl ...">`.
  - Ensure title: *"The first truly AI-native construction platform."* serves as the designated `H1`.
- [ ] **Task 1.1 Status**: Open

---

### Task 1.2: Remove Duplicate H1 Headings on Features Page
* **Issue**: `https://spacelean.ai/features` contains two `<h1>` tags (`h1Count: 2`).
* **Target Files**:
  1. [`app/features/page.tsx:148`](file:///home/user/Documents/spacelearn/app/features/page.tsx#L148): `<h1 className="sr-only">SpaceLean Features — AI Task Management & Lean Scheduling Tools</h1>`
  2. [`components/FeaturesClient.tsx:63`](file:///home/user/Documents/spacelearn/components/FeaturesClient.tsx#L63): `<h1 className="text-5xl sm:text-7xl ...">FEATURES</h1>`
* **Fix**:
  - Retain the semantic descriptive H1 in `app/features/page.tsx` or promote the visible hero title in `components/FeaturesClient.tsx` to `<h1>` and change the hidden one to `<h2 className="sr-only">`.
- [ ] **Task 1.2 Status**: Open

---

### Task 1.3: Remove Duplicate H1 Headings on Solutions Page
* **Issue**: `https://spacelean.ai/solutions` contains two `<h1>` tags (`h1Count: 2`).
* **Target Files**:
  1. [`app/solutions/page.tsx:132`](file:///home/user/Documents/spacelearn/app/solutions/page.tsx#L132): `<h1 className="sr-only">SpaceLean Solutions — AI Scheduling for Every Team</h1>`
  2. [`components/solutions/SolutionsIndexClient.tsx:251`](file:///home/user/Documents/spacelearn/components/solutions/SolutionsIndexClient.tsx#L251): `<h1 className="text-3xl sm:text-4xl ...">Built for your team's exact workflow.</h1>`
* **Fix**:
  - Demote `components/solutions/SolutionsIndexClient.tsx:251` from `<h1 ...>` to `<h2 ...>`, keeping `app/solutions/page.tsx` as the single authoritative `H1`.
- [ ] **Task 1.3 Status**: Open

---

### Task 1.4: Fix Heading Level Skips (10 Pages)
* **Issue**: Content headings skip hierarchical levels (e.g., jumping from `H1` directly to `H3` without an intermediate `H2`, or `H2` directly to `H4`). This violates accessibility (WCAG 2.1) and confuses search engine document outlines.

| # | URL | File Location | Problem | Recommended Fix |
|---|---|---|---|---|
| 1 | `/technology` | [`app/technology/page.tsx:160`](file:///home/user/Documents/spacelearn/app/technology/page.tsx#L160) | Skips from `H1` (L117) to `H3` (L160) | Change L160, L170, L180 from `<h3>` to `<h2>` or add section `<h2>`. Change L203, L213 from `<h4>` to `<h3>`. |
| 2 | `/request-a-demo` | [`components/DemoRequest.tsx:205`](file:///home/user/Documents/spacelearn/components/DemoRequest.tsx#L205) | Skips from `H1` (L182) to `H3` (L205) | Wrap feature highlights under an `<h2>` or change benefit titles to `<h2>`. |
| 3 | `/videos` | `app/videos/page.tsx` & `components/videos/VideosClient.tsx` | Skips from `H1` to `H3` on video cards | Add `<h2>` section headings ("Featured Demos", "All Walkthroughs"). |
| 4 | `/blogs/agile-methodology-beginners-guide` | `lib/blog-data.ts` (slug: `agile-methodology-beginners-guide`) | Markdown contains `###` directly after `#` or H1 | Ensure markdown begins with `##` before any sub-nested `###`. |
| 5 | `/blogs/goal-setting-okrs-teams` | `lib/blog-data.ts` (slug: `goal-setting-okrs-teams`) | Markdown skips `##` level | Change orphaned `###` headings to `##`. |
| 6 | `/blogs/lean-project-management-software` | `lib/blog-data.ts` (slug: `lean-project-management-software`) | Markdown skips `##` level | Reorder heading levels sequentially. |
| 7 | `/blogs/okr-management-complete-guide` | `lib/blog-data.ts` (slug: `okr-management-complete-guide`) | Markdown skips `##` level | Adjust `###` section blocks to `##`. |
| 8 | `/blogs/okr-vs-smart-goals` | `lib/blog-data.ts` (slug: `okr-vs-smart-goals`) | Markdown skips `##` level | Normalize markdown heading hierarchy. |
| 9 | `/blogs/spacelean-vs-notion-intelligent-workspace` | `lib/blog-data.ts` (slug: `spacelean-vs-notion-intelligent-workspace`) | Markdown skips `##` level | Normalize markdown heading hierarchy. |
| 10 | `/blogs/strategic-goal-prioritization-okrs` | `lib/blog-data.ts` (slug: `strategic-goal-prioritization-okrs`) | Markdown skips `##` level | Normalize markdown heading hierarchy. |

- [ ] **Task 1.4 Status**: Open

---

## Phase 2: SERP Snippets — Page Titles & Meta Descriptions (62 Issues)

### Task 2.1: Optimize Core Page Titles (Target: 50–60 Characters)
* **Goal**: Prevent truncation in Google SERP results (Google displays max ~580–600px / 60 characters). Front-load primary keywords.

| Page URL | Current Length | Current Title | Recommended Title (<= 60 chars) |
|---|:---:|---|---|
| `https://spacelean.ai/` | 81 | `SpaceLean \| AI-Powered Lean Project Management & Construction Scheduling Software` | `SpaceLean — AI Construction Project Management & Scheduling` *(59 chars)* |
| `https://spacelean.ai/features` | 73 | `Features \| SpaceLean — AI Task Management, Kanban & Lean Scheduling Tools` | `Features — AI Construction Scheduling & CPM Tools \| SpaceLean` *(59 chars)* |
| `https://spacelean.ai/pricing` | 77 | `Construction Scheduling Software Pricing \| SpaceLean — Free, Pro & Enterprise` | `Pricing — AI Construction Scheduling Software \| SpaceLean` *(56 chars)* |
| `https://spacelean.ai/solutions` | 68 | `Solutions \| SpaceLean — Construction Intelligence Across Every Stage` | `Construction Management Solutions by Team \| SpaceLean` *(52 chars)* |
| `https://spacelean.ai/technology` | 72 | `Powered by VeritasGraph — Verifiable AI & Source Attribution \| SpaceLean` | `Technology & VeritasGraph AI Knowledge Engine \| SpaceLean` *(56 chars)* |
| `https://spacelean.ai/tool` | 65 | `Free AI Task Generator — Break Any Project into Steps \| SpaceLean` | `Free AI Task Generator for Construction \| SpaceLean` *(50 chars)* |
| `https://spacelean.ai/videos` | 66 | `SpaceLean Videos \| Product Demos, BIM & AI Construction Management` | `Product Demos & BIM Video Walkthroughs \| SpaceLean` *(50 chars)* |
| `https://spacelean.ai/blogs` | 69 | `Blog \| SpaceLean — AI Construction Scheduling & Productivity Insights` | `Construction Scheduling & AI Insights Blog \| SpaceLean` *(54 chars)* |

- [ ] **Task 2.1 Status**: Open

---

### Task 2.2: Optimize Solution Page Titles & Descriptions
* **Target File**: [`lib/solutions-data.ts`](file:///home/user/Documents/spacelearn/lib/solutions-data.ts)
* **Standard**: Titles $\le 60$ chars; Meta Descriptions: 140–160 chars.

| Solution Slug | Current Title (Len) | Target Title (<= 60 chars) | Current Desc Len | Target Meta Description (140–160 chars) |
|---|:---:|---|:---:|---|
| `commercial` | OK | OK | 201 | `SpaceLean for Commercial Construction: AI-powered 4D scheduling, automated trade sequencing, and zone-based conflict detection to prevent delays.` *(147 chars)* |
| `engineering-teams` | 85 | `Engineering Teams — AI Sprint Scheduling \| SpaceLean` *(52)* | 167 | `SpaceLean for engineering teams: AI sprint scheduling, automated task breakdown, and agile Gantt workflows that keep technical teams delivering fast.` *(152 chars)* |
| `for-consultants` | OK | OK | 185 | `SpaceLean for Consultants: AI construction schedule analysis, contractor submission reviews, and critical-path delay risk forecasting for clients.` *(148 chars)* |
| `for-gcs` | OK | OK | 177 | `SpaceLean for General Contractors: AI-powered 4D scheduling, automated trade sequencing, and crew density optimization to eliminate delay claims.` *(147 chars)* |
| `for-owners` | OK | OK | 172 | `SpaceLean for Owners: real-time construction schedule visibility, predictive delivery forecasting, and independent milestone verification.` *(139 chars)* |
| `ideal-projects` | OK | OK | 198 | `Discover the ideal project types for SpaceLean: complex BIM-driven builds, multi-trade fit-outs, and mission-critical infrastructure projects.` *(143 chars)* |
| `industrial` | OK | OK | 212 | `SpaceLean for Industrial Construction: AI-powered sequencing for complex facilities, procurement alignment, and shutdown schedule optimization.` *(145 chars)* |
| `infrastructure` | OK | OK | 199 | `SpaceLean for Infrastructure: AI linear scheduling, multi-contractor coordination, and phased delivery controls for highways, transit, and rail.` *(146 chars)* |
| `partners-program` | OK | OK | 191 | `Join the SpaceLean Partners Program: technology integrations, consulting partnerships, and reseller opportunities in construction AI software.` *(144 chars)* |
| `product-teams` | 70 | `Product Teams — AI Roadmap Execution \| SpaceLean` *(48)* | 167 | `SpaceLean for product teams: connect OKR strategy to sprint execution with AI. Auto-generate backlogs, predict milestones, and eliminate waste.` *(145 chars)* |
| `remote-teams` | 80 | `Remote Teams — AI Project Management \| SpaceLean` *(47)* | 182 | `SpaceLean for remote teams: AI project management that keeps distributed crews aligned with automated check-ins and asynchronous Gantt schedules.` *(147 chars)* |
| `startups` | 74 | `Startups — Agile AI Project Management \| SpaceLean` *(50)* | 161 | `SpaceLean for startups: lightweight AI project management with OKR tracking, automated task breakdown, and fast sprint planning built for speed.` *(146 chars)* |

- [ ] **Task 2.2 Status**: Open

---

### Task 2.3: Optimize Blog Titles & Descriptions (21 Posts)
* **Target Files**: [`lib/blog-data.ts`](file:///home/user/Documents/spacelearn/lib/blog-data.ts) and [`app/blogs/[slug]/page.tsx`](file:///home/user/Documents/spacelearn/app/blogs/[slug]/page.tsx)
* **Note**: In `app/blogs/[slug]/page.tsx`, `title: \`\${post.title} | SPACE LEAN Blog\`` appends 18 characters. We will adjust both `post.title` and the template suffix (e.g. `| SpaceLean`) so the total rendered title is under 60 characters.

| Slug | Current Title Length | Target Full Title (<= 60 chars) | Current Desc Len | Target Meta Description (140–160 chars) |
|---|:---:|---|:---:|---|
| `ai-task-management-future-productivity` | 81 | `AI Task Management: Future of Work (2026) \| SpaceLean` *(53)* | 174 | `Discover how AI task management revolutionizes team productivity. Learn about smart prioritization, automated workflows, and predictive scheduling.` *(150 chars)* |
| `agile-methodology-beginners-guide` | 73 | `Agile Methodology: Beginner's Guide (2026) \| SpaceLean` *(53)* | OK | OK |
| `burnout-prevention-strategies-teams` | 70 | `Burnout Prevention Strategies for Teams \| SpaceLean` *(50)* | OK | OK |
| `decision-making-frameworks-leaders` | 90 | `10 Leadership Decision Frameworks (2026) \| SpaceLean` *(51)* | 176 | `Master top decision-making frameworks used by Google, Amazon, and SpaceX leaders. Includes matrix templates, mental models, and practical examples.` *(149 chars)* |
| `focus-deep-work-strategies` | 78 | `Mastering Focus & Deep Work Strategies \| SpaceLean` *(49)* | OK | OK |
| `goal-setting-okrs-teams` | 80 | `Guide to Team Goal-Setting with OKRs \| SpaceLean` *(47)* | 227 | `Learn how to set, track, and achieve team goals with OKRs. Complete guide with cycle frameworks, scoring templates, and alignment strategies for 2026.` *(152 chars)* |
| `kanban-board-best-practices-teams` | 71 | `Kanban Board Best Practices for Teams \| SpaceLean` *(48)* | OK | OK |
| `lean-project-management-software` | 91 | `Lean Project Management Software Guide \| SpaceLean` *(49)* | 198 | `Discover the best lean project management software for eliminating waste. Learn how lean scheduling and Kanban accelerate construction delivery.` *(146 chars)* |
| `okr-management-complete-guide` | 95 | `Complete Guide to OKR Management (2026) \| SpaceLean` *(50)* | 190 | `Master OKR management from planning to scoring. Learn cycle cadences, alignment matrices, and tracking frameworks used by high-velocity teams.` *(144 chars)* |
| `okr-templates-every-team` | 85 | `40+ Free Ready-to-Use OKR Templates \| SpaceLean` *(46)* | 173 | `Copy-paste OKR templates for engineering, marketing, sales, product, and leadership teams. Drive strategic focus and measurable results in 2026.` *(146 chars)* |
| `okr-vs-kpi` | 68 | `OKR vs KPI: Complete 2026 Comparison \| SpaceLean` *(47)* | OK | OK |
| `okr-vs-smart-goals` | 68 | `OKR vs SMART Goals: Which Drives Results? \| SpaceLean` *(53)* | 176 | `OKRs vs SMART goals: compare the two leading goal frameworks. Discover key differences, scoring models, and how to choose the right system.` *(142 chars)* |
| `productivity-hacks-busy-professionals` | 95 | `15 Science-Backed Productivity Hacks \| SpaceLean` *(48)* | 214 | `Work smarter with 15 science-backed productivity hacks tested by top executives. Reclaim 10+ hours weekly with intelligent scheduling and focus.` *(146 chars)* |
| `remote-team-collaboration-tools-2026` | 68 | `Top Remote Collaboration Tools for 2026 \| SpaceLean` *(50)* | 162 | `Discover the best remote collaboration tools of 2026. Compare async messaging, virtual whiteboards, and AI project scheduling platforms.` *(141 chars)* |
| `smart-calendar-scheduling-tips` | 73 | `10 Smart Calendar Scheduling Tips \| SpaceLean` *(44)* | OK | OK |
| `spacelean-vs-excel-trello-intelligent-planning` | 96 | `SpaceLean vs Excel & Trello for Planning \| SpaceLean` *(51)* | 174 | `Compare SpaceLean with Excel and Trello for project planning. Learn why automated dependencies and predictive CPM outperform static spreadsheets.` *(147 chars)* |
| `spacelean-vs-notion-intelligent-workspace` | 90 | `SpaceLean vs Notion: PM Comparison \| SpaceLean` *(45)* | 176 | `Compare SpaceLean and Notion for project management. Learn why dedicated CPM scheduling and dependency graphs surpass flexible database wikis.` *(145 chars)* |
| `sprint-planning-engineering-teams` | 84 | `Sprint Planning for Engineering Teams \| SpaceLean` *(49)* | 190 | `Master sprint planning for engineering teams. Step-by-step guide to velocity estimation, dependency tracking, and AI-assisted sprint schedules.` *(146 chars)* |
| `stop-missing-deadlines-intelligent-scheduling` | 75 | `How to Stop Missing Project Deadlines \| SpaceLean` *(48)* | 173 | `Struggling with missed project milestones? Discover how intelligent CPM scheduling automatically detects trade stacking and critical path delays.` *(148 chars)* |
| `strategic-goal-prioritization-okrs` | 89 | `Strategic Goal Prioritization with OKRs \| SpaceLean` *(50)* | 181 | `Learn how to prioritize strategic goals and align cross-functional teams using OKRs. Frameworks, scoring criteria, and executive alignment tips.` *(147 chars)* |
| `team-communication-async-sync` | 73 | `Team Communication: Async vs Sync Guide \| SpaceLean` *(50)* | OK | OK |

- [ ] **Task 2.3 Status**: Open

---

### Task 2.4: Optimize Pricing & Technology Descriptions
1. **Pricing Page** ([`app/pricing/page.tsx`](file:///home/user/Documents/spacelearn/app/pricing/page.tsx)):
   * *Current (206 chars)*: `"Explore SpaceLean pricing for AI-powered construction scheduling. Free plan includes BIM viewer and basic scheduling. Pro and Enterprise plans unlock full 4D automation, trade stacking alerts, and API access."`
   * *Recommended (155 chars)*: `"Explore SpaceLean pricing: Free BIM viewer, Pro 4D sequencing, and Enterprise multi-site controls. Predict risks and automate construction schedules."`
2. **Technology Page** ([`app/technology/page.tsx`](file:///home/user/Documents/spacelearn/app/technology/page.tsx)):
   * *Current (185 chars)*: `"Learn how SpaceLean uses VeritasGraph, an open-source GraphRAG knowledge-graph framework, to ground construction AI in your actual project documents and models with verifiable attribution."`
   * *Recommended (151 chars)*: `"Learn how SpaceLean uses VeritasGraph GraphRAG to ground construction AI in real BIM models and contract documents with verifiable source attribution."`

- [ ] **Task 2.4 Status**: Open

---

## Phase 3: Crawl Budget & Indexing Configuration (2 Issues)

### Task 3.1: Configure Robots.txt for Comprehensive Audit Crawling
* **Issue**: Audit crawler stopped after 50 pages (`pagesCrawled: 50, urlsNotCrawled: 39`) due to crawler page limits.
* **Target File**: [`app/robots.ts`](file:///home/user/Documents/spacelearn/app/robots.ts) or [`public/robots.txt`](file:///home/user/Documents/spacelearn/public/robots.txt)
* **Action**:
  - Add specific crawler directives for OpenSEO / audit user-agents to prioritize indexing high-value pages over parameter filters.
  - Verify sitemap reference `Sitemap: https://spacelean.ai/sitemap.xml`.
- [ ] **Task 3.1 Status**: Open

### Task 3.2: Verify Privacy Policy Indexing Policy
* **Issue**: Audit flagged `/privacy` as `noindex, nofollow` (`robotsMeta: noindex, nofollow`).
* **Target File**: [`app/privacy/page.tsx`](file:///home/user/Documents/spacelearn/app/privacy/page.tsx)
* **Action**:
  - Evaluate whether SpaceLean wants `/privacy` indexed in Google search. Standard SaaS best practice is to allow indexing (`index: true, follow: true`) to signal trust and transparency to search engines, or confirm intentional exclusion.
- [ ] **Task 3.2 Status**: Open

---

## Phase 4: Server Response Time (TTFB) & Performance Optimization (16 Routes)

* **Issue**: Audit recorded initial server response times between **1,509ms and 3,479ms** on 16 live pages:
  - `/blogs` (1,715ms)
  - `/blogs/agile-methodology-beginners-guide` (1,597ms)
  - `/blogs/goal-setting-okrs-teams` (3,075ms)
  - `/blogs/lean-project-management-software` (1,796ms)
  - `/blogs/spacelean-vs-excel-trello-intelligent-planning` (1,722ms)
  - `/blogs/sprint-planning-engineering-teams` (3,349ms)
  - `/features` (2,702ms)
  - `/privacy` (1,560ms)
  - `/solutions/for-consultants` (1,541ms)
  - `/solutions/industrial` (1,511ms)
  - `/solutions/infrastructure` (1,514ms)
  - `/solutions/partners-program` (1,545ms)
  - `/solutions/product-teams` (1,592ms)
  - `/solutions/startups` (1,673ms)
  - `/technology` (1,509ms)
  - `/terms` (3,479ms)

### Root Causes & Optimization Actions
1. **Static Site Generation (SSG)**:
   - Ensure all blog and solution routes use `generateStaticParams()` to pre-render static HTML at build time instead of computing dynamically at runtime on incoming requests.
2. **Cold Start & Edge Caching Headers**:
   - Add Cache-Control headers (`s-maxage=86400, stale-while-revalidate=59`) in `next.config.ts` or edge middleware for static marketing assets.
3. **Heavy Client Bundle Deferral**:
   - Dynamic import (`next/dynamic` with `ssr: false`) for heavy 3D canvases, world maps (`components/ui/world-map.tsx`), and animations that delay Time to First Byte and First Contentful Paint.
4. **Font Preloading**:
   - Ensure the custom font `Verity` declared in `globals.css` uses `font-display: swap` without blocking the main document render.

- [ ] **Task 4.1 Status**: Open

---

## Action Items Checklist & Tracking Matrix

Use this checklist during execution to mark off resolved issues:

### Structural Fixes
- [ ] **[H1-01]** Convert About page headline to `<motion.h1>` in `components/about/AboutHero.tsx`.
- [ ] **[H1-02]** Remove duplicate H1 on `/features` (keep primary, demote secondary to H2).
- [ ] **[H1-03]** Remove duplicate H1 on `/solutions` in `components/solutions/SolutionsIndexClient.tsx`.
- [ ] **[H-SKIP]** Fix heading skips in `app/technology/page.tsx`, `components/DemoRequest.tsx`, `app/videos/page.tsx`, and 7 blog posts in `lib/blog-data.ts`.

### Title & Meta Description Trimming
- [ ] **[META-CORE]** Shorten page titles for Homepage, Features, Pricing, Solutions, Technology, Tool, and Videos to $\le 60$ characters.
- [ ] **[META-SOL]** Shorten 12 solution page titles ($\le 60$ chars) and descriptions (140–160 chars) in `lib/solutions-data.ts`.
- [ ] **[META-BLOG]** Shorten 21 blog post titles ($\le 60$ chars) and descriptions (140–160 chars) in `lib/blog-data.ts`.
- [ ] **[META-SPEC]** Shorten Pricing and Technology meta descriptions in `app/pricing/page.tsx` and `app/technology/page.tsx`.

### Indexing & Performance
- [ ] **[ROBOTS]** Add OpenSEO user-agent crawl guidelines in `app/robots.ts` / `public/robots.txt`.
- [ ] **[INDEX]** Verify `/privacy` indexing policy in `app/privacy/page.tsx`.
- [ ] **[PERF-SSG]** Verify static pre-rendering on 16 flagged slow routes to bring TTFB below 800ms.
- [ ] **[BUILD-TEST]** Run `npm run build` to confirm zero static generation errors and re-audit.

---
*Created on 2026-11-17 for SpaceLean engineering & SEO team.*

