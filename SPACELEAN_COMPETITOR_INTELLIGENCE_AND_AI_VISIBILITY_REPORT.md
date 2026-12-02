# SpaceLean – Competitor Intelligence & AI Visibility Improvement Report

**Target Domain:** `https://spacelean.ai`  
**Prepared:** December 2, 2026  
**Source Data:** `ai-visibility.csv` (`15` ChatGPT prompts, `136` citation URLs, `56` unique domains), official competitor websites, and direct SpaceLean codebase inspection (`/home/user/Documents/spacelearn`).  
**Scope Constraint:** Research and reporting deliverable only. No website source code, routes, components, or configuration files were modified while producing this report. Proposed tasks require review and approval before implementation.

---

## Evidentiary & Verification Framework

To prevent fabricated claims or unverified extrapolations, this report strictly separates findings into four labeled evidence tiers:
1. **[CSV Data]**: Quantitative and qualitative facts directly extracted from `/home/user/Downloads/ai-visibility.csv` (`15` completed records on `chatgpt` collected `2026-12-01T08:42:41Z`–`08:43:30Z`).
2. **[Competitor Research]**: Live official competitor positioning, URL architecture, documentation hubs, and resource structures observed via web search.
3. **[SpaceLean Repo Audit]**: Exact code, routes, schemas, copy metrics, markdown files, and asset configurations observed directly in `/home/user/Documents/spacelearn`.
4. **[Strategic Recommendation]**: Prioritised tasks, hypotheses, and expected impact areas proposed for approval. **No traffic, domain authority scores, revenue metrics, AI citation guarantees, or unverified customer testimonials are assumed or fabricated.**

---

## 1. Executive Summary

### Headline AI Visibility Scorecard (`ai-visibility.csv`)

| Metric | Observed Value | Share / Benchmark |
|---|---:|---:|
| **Tracked Prompts Analyzed** | `15` | `100%` (`engine: chatgpt`, `status: completed`) |
| **SpaceLean Brand Mentions** | `1` / `15` | **`6.7%`** (Prompt 10 only) |
| **SpaceLean Domain Citations** | `1` / `136` URLs | **`0.7%`** (`https://spacelean.ai/solutions/for-gcs`) |
| **Prompts Missing SpaceLean** | `14` / `15` | **`93.3%`** |
| **Total Competitor/Third-Party Citation URLs** | `136` | Across `56` unique domains |
| **Most Cited Brand Domain** | `alicetechnologies.com` | `16` citations (`11.8%` of all URLs) |
| **Most Mentioned Brands (In-Text)** | ALICE (`11`), Procore (`7`), Primavera (`7`), SYNCHRO/Autodesk/nPlan (`6` each) | Dominance across planning, 4D, GC & Owner clusters |

```mermaid
flowchart LR
    A["15 Tracked ChatGPT Prompts<br/>(Construction AI, BIM & Scheduling)"] --> B{"SpaceLean Mentioned?"}
    B -- "1 Prompt (6.7%)" --> C["Prompt 10: Auto-map IFC/BIM Dependencies<br/>Cited: spacelean.ai/solutions/for-gcs"]
    B -- "14 Prompts (93.3%)" --> D["Lost to Competitors & Aggregators"]
    D --> E["High-Frequency Brand Sites<br/>ALICE (16), Procore (9), Autodesk (9), nPlan (8)"]
    D --> F["Editorial Buyer Guides (19+ citations)<br/>Buildalytic, Means&MethodsLab, GetBuiltStack, ConstruBIM"]
    D --> G["Zero-Citation Parametric Answer<br/>Prompt 1 (0 URLs; GPTBot blocked in robots.txt)"]
```

### Why SpaceLean Is Losing 93.3% of Tracked AI Prompts

Across the codebase, **SpaceLean already built strong technical AI scaffolding** (`public/llms.txt`, `public/llms-full.txt`, `public/okf/*.md`, `public/features.md`, `public/spacelean-vs-competitors.md`, `/support`, and a granular `robots.txt` allowlist for `OAI-SearchBot`, `Claude-SearchBot`, and `PerplexityBot`). Yet ChatGPT still omits SpaceLean on **14 out of 15 prompts** for five concrete structural reasons confirmed in the repository and competitor ecosystem:

1. **Prompt 10 Proves Matching Intent Works — Only Where Copy Is Explicit [CSV Data + Repo Audit]**: On Prompt 10 (*"Which tools automatically map construction task dependencies from IFC or BIM models?"*), SpaceLean won a top-3 mention and direct citation to `/solutions/for-gcs` because that page explicitly states *"parses 3D BIM models to automatically map spatial relationships, structural dependencies, and sequencing logic."* Meanwhile, dedicated core capability pages (`/space-lean-core/*`) total only ~1,988 words across all 8 files in `components/space-lean-core/data.ts`, lack `FAQPage` schemas, and use abstract titles (`Construction Intelligence` on `/ai-sequencing`, `AI Planning` on `/task-management`, `PROJECT SCHEDULING` on `/gantt-chart-scheduling`).
2. **Severe Brand/Entity Dilution Toward Generic OKR & Startup SaaS [Repo Audit]**: Despite repositioning as an AI Construction Scheduling platform, `app/page.tsx` (`SoftwareApplication` `featureList`) still lists `"OKR Goal Management"`, `"Kanban Board Management"`, and `"AI Task Decomposition"`; `components/Footer.tsx` pushes sitewide footer links to `"OKR Management Guide"`, `"OKR Templates"`, `"Best OKR Software"`, `"Engineering Sprint Scheduling"`, and `"For Startups"`; and **only 1 of 38 articles** in `lib/blog-data.ts` (`construction-project-management-ai`) is purely dedicated to AI construction scheduling.
3. **Critical Comparison Gaps vs CSV Leaders [CSV Data + Repo Audit]**: Out of 9 existing pages in `lib/compare-data.ts`, 5 target horizontal SaaS (`asana`, `monday`, `notion`, `clickup`, `linear`). SpaceLean has **zero** dedicated comparison pages for **Oracle Primavera P6 / Cloud**, **Bentley SYNCHRO 4D**, **nPlan**, **Planera**, **Outbuild**, **SmartPM**, **Buildots**, **Autodesk Navisworks TimeLiner**, **Procore**, **Trimble Connect Scheduling**, **Fuzor**, **BEXEL Manager**, or **Qonic**.
4. **Absence from High-Citation Third-Party Editorial Buyer Guides [CSV Data]**: On multi-tool comparison prompts (Prompts 3, 4, 5, 11, 13), ChatGPT heavily cites specialized construction-tech directories and review blogs (`buildalytic.com`, `meansandmethodslab.com`, `getbuiltstack.com`, `stack.cretect.com`, `thedigitalprojectmanager.com`, `construbim.com`, `workyard.com`). Competitors appear across these third-party lists; SpaceLean does not.
5. **E-E-A-T & Technical Credibility Gaps [Repo Audit]**:
   - `components/HeroSection.tsx` line 276 contains a placeholder Rickroll YouTube embed (`https://www.youtube.com/embed/dQw4w9WgXcQ`) in the homepage *"How it works"* modal.
   - `app/page.tsx` embeds hardcoded `aggregateRating` (`4.8` / `127` reviews) without visible, verifiable third-party review profiles or named customer case studies.
   - `app/features/page.tsx` renders zero JSON-LD schemas (`schemas=[]`), and `/sitemap-page` remains unlinked in `components/Footer.tsx`.
   - Prompt 1 returned **0 citation URLs** (a pure parametric model response); because `public/robots.txt` disallows `GPTBot` and `anthropic-ai`, SpaceLean receives zero pretraining reinforcement unless compensated via external PR, academic/docs references, or search-triggered queries.

---

## 2. AI Visibility Tracking Analysis (`ai-visibility.csv`)

### Dataset Scope & Methodology Note [CSV Data]
- **Total Records:** `15` prompts (`run_id` / `observation_id` pairs).
- **Engine & Status:** `15 / 15` (`100%`) executed on `chatgpt` with `status = completed` (`2026-12-01T08:42:41Z` – `08:43:30Z`).
- **Critical Tracker Limitation Identified:** The automated `brand_mentions` column in `ai-visibility.csv` **underreports actual competitor mentions** because it tracks a fixed subset of entities:
  - Rows **1, 6, and 9** have an **empty** `brand_mentions` field, even though ChatGPT's full `answer` text explicitly recommends **Primavera P6**, **Navisworks TimeLiner**, **SYNCHRO 4D**, **Touchplan**, **Autodesk Construction Cloud**, and **Revit/Dynamo**.
  - High-frequency AI competitors such as **nPlan** (6 answers), **SmartPM** (4 answers), **Buildots** (4 answers), **Planera** (4 answers), **Bentley SYNCHRO 4D** (4–5 answers), and **BEXEL Manager** (3 answers) appear repeatedly inside ChatGPT's prose answers without appearing in the `brand_mentions` CSV column.

### A. Competitor Brand Mention Analysis (CSV Tag vs Full Answer Text) [CSV Data]

| Brand / Platform | `brand_mentions` Column Count | Full Answer Text Appearances (15 Prompts) | Primary Associated Prompt Categories |
|---|---:|---:|---|
| **ALICE Technologies** | `11` | `11` (`73.3%`) | Owners, risk planning, schedule speed, BIM-to-schedule, multi-trade, crew optimization, delay recovery |
| **Procore** | `7` | `7` (`46.7%`) | Capital owners, risk PM, unified scheduling/tasking, multi-trade, GCs, delay propagation |
| **Oracle Primavera (P6 / Cloud / Unifier)** | `5` | `8` (`53.3%`) | Sequencing (P1), Owners (P2), Combined AI+risk (P5), 4D workflows (P6/P7/P15 baseline), Crew/CPM (P12), Delays (P14) |
| **Autodesk (Forma / ACC / Navisworks / Revit)** | `3` *(Forma only)* | `8` (`53.3%`) | Owners (`Forma`), Risk (`Forma`), Sequencing (`ACC`), 4D (`Navisworks TimeLiner`, `Revit+Dynamo`), BIM planning |
| **nPlan** | `0` *(omitted by tracker)* | `6` (`40.0%`) | Capital owners, AI project planning/risk, schedule creation (`Schedule Studio`), multi-trade, GC AI scheduling |
| **Bentley SYNCHRO 4D** | `0` *(omitted by tracker)* | `6` (`40.0%`) | Sequencing (P1), Owners (P2 baseline Bentley), 4D BIM (P6), Revit-to-schedule (P7), BIM comparison (P8), Trade clashes (P9), 4D plans (P15) |
| **Planera** | `0` *(omitted by tracker)* | `5` (`33.3%`) | Schedule speed (P4), Combined AI+risk (P5), Multi-trade (P11), Crew/critical-path (P12), GCs (P13) |
| **Buildots** | `0` *(omitted by tracker)* | `5` (`33.3%`) | Capital owners (P2), Planning/risk (P3), Schedule speed (P4), GCs (P13), Automated delay updates (P14) |
| **SmartPM** | `0` *(omitted by tracker)* | `5` (`33.3%`) | Capital owners (P2), Planning/risk (P3), Schedule speed (P4), Multi-trade (P11), Critical-path risks (P12) |
| **Outbuild** | `3` | `3` (`20.0%`) | Reduce schedule time (P4), Multi-trade (P11), GCs (P13) |
| **BEXEL Manager** | `0` | `3` (`20.0%`) | Revit-to-schedule (P7), Auto-map IFC/BIM dependencies (P10), BIM 4D plans (P15) |
| **Fuzor (Kalloc Studios)** | `0` | `2` (`13.3%`) | Revit-to-schedule (P7), BIM 4D plans (P15) |
| **Trimble (Connect / Scheduling)** | `0` | `2` (`13.3%`) | BIM comparison (`Trimble Connect`, P8), Auto-update on delays (`Trimble Connect Scheduling`, P14) |
| **SpaceLean** | **`1`** | **`1` (`6.7%`)** | **Auto-map IFC/BIM dependencies (P10 only)** |
| **Other Niche/Point Tools** (`Qonic`, `Prokuris`, `Touchplan`, `Assignar`, `InEight`, `Kahua`, `OpenSpace`, `Document Crunch`, `Asta Powerproject`, `4DIFC`, `IFC-Lite`) | `0` | `1`–`2` each | Specialized workflows (computer vision, contract risk, Lean pull-planning, openBIM) |

### B. Top Cited Domains Across All 136 Citation URLs [CSV Data]

| Domain Category | Domain | Citations | % of 136 URLs | Prompts Citing This Domain |
|---|---|---:|---:|---|
| **Vendor (Direct AI/4D)** | `alicetechnologies.com` | `16` | `11.8%` | P2, P3, P4, P5, P7, P8, P11, P12, P13, P14, P15 |
| **Vendor (PM Suite)** | `procore.com` | `9` | `6.6%` | P2, P3, P5, P8, P12, P13, P14 |
| **Vendor (Design/BIM/ACC)** | `autodesk.com` + `construction.autodesk.com` | `9` (`5` + `4`) | `6.6%` | P2, P3, P5, P6, P7, P8, P9, P15 |
| **Vendor (AI Forecasting)** | `nplan.io` | `8` | `5.9%` | P2, P3, P4, P5, P11, P13 |
| **Vendor (Enterprise CPM)** | `oracle.com` + `docs.oracle.com` | `6` (`5` + `1`) | `4.4%` | P2, P5, P12, P14 |
| **Vendor (Collaborative CPM)** | `planera.io` | `5` | `3.7%` | P4, P5, P11, P12, P13 |
| **Vendor (4D BIM)** | `bentley.com` + `bentleysystems.service-now.com` | `5` (`4` + `1`) | `3.7%` | P7, P8, P9, P15 |
| **Editorial / Buyer Guide** | `buildalytic.com` | `5` | `3.7%` | P4, P5, P11, P13 |
| **Vendor (Progress AI)** | `buildots.com` | `4` | `2.9%` | P3, P4, P13, P14 |
| **Vendor (Schedule Analytics)** | `smartpm.com` | `4` | `2.9%` | P3, P4, P11, P12 |
| **Editorial / Buyer Guide** | `meansandmethodslab.com` | `4` | `2.9%` | P4, P5, P11, P13 |
| **BIM Technical Guide** | `construbim.com` | `4` | `2.9%` | P7, P15 |
| **Vendor (Field Scheduling)** | `outbuild.com` | `3` | `2.2%` | P4, P11, P13 |
| **Editorial / Comparison** | `getbuiltstack.com` | `3` | `2.2%` | P3, P5, P11 |
| **Editorial / Directory** | `stack.cretect.com` | `3` | `2.2%` | P4, P13 |
| **Editorial / Buyer Guide** | `thedigitalprojectmanager.com` | `3` | `2.2%` | P3, P5, P13 |
| **Target Client Domain** | **`spacelean.ai`** | **`1`** | **`0.7%`** | **P10 only** (`spacelean.ai/solutions/for-gcs`) |

---

## 3. Complete Prompt-by-Prompt Analysis Table (All 15 Prompts) [CSV Data]

| # | Tracked Prompt (`chatgpt`, `2026-12-01`) | SpaceLean Mentioned? | Brands Mentioned (`brand_mentions` + In-Text Answer) | Cited Websites (Verified URLs) | Strategic Opportunity for SpaceLean |
|---:|---|---|---|---|---|
| **1** | How can AI improve construction sequencing, resource planning, and delay recovery? | **No** | *(`brand_mentions`: empty)* **In-Text:** Primavera P6, Microsoft Project, Autodesk Construction Cloud, Synchro 4D *(plus Power BI, Python)* | *(0 citations — pure parametric answer)* | Publish an authoritative technical cornerstone guide on AI construction sequencing, crew leveling, and automated delay recovery; strengthen external co-citations since `GPTBot` is disallowed. |
| **2** | What AI construction platforms are suitable for owners managing complex capital projects? | **No** | **`brand_mentions`:** ALICE, Autodesk Forma, Oracle Primavera, Procore<br>**In-Text add:** InEight, nPlan, Kahua, Bentley Systems, OpenSpace, Buildots, SmartPM | `oracle.com` (x2), `procore.com` (x2), `construction.autodesk.com/solutions/owners/`, `ineight.com` (x2), `alicetechnologies.com` (x2: `/` & `/solutions/for-owners`), `nplan.io` (x2: `/` & `/our-ai`), `kahua.com` (x2) | Upgrade `/solutions/for-owners` & `/okf/solutions-owners.md` with capital-portfolio risk forecasting, multi-project P50/P80 Monte Carlo governance, and owner oversight workflows; target owner comparison hubs. |
| **3** | What is the best AI software for construction project planning and risk management? | **No** | **`brand_mentions`:** ALICE, Autodesk Forma, Procore<br>**In-Text add:** nPlan, Buildots, Document Crunch, OpenSpace, SmartPM | `procore.com`, `alicetechnologies.com`, `construction.autodesk.com`, `nplan.io`, `buildots.com`, `documentcrunch.com`, `openspace.ai`, `smartpm.com`, `serpastra.com`, `thedigitalprojectmanager.com`, `irecruit.co`, `getbuiltstack.com` | Expand `/space-lean-core/risk-analysis` and `/space-lean-core/monte-carlo` with technical methodology & worked examples; get SpaceLean added to `getbuiltstack.com`, `thedigitalprojectmanager.com`, and `serpastra.com` lists. |
| **4** | Which AI construction tools help contractors reduce schedule creation time? | **No** | **`brand_mentions`:** ALICE, Outbuild<br>**In-Text add:** nPlan Schedule Studio, Planera, SmartPM, Buildots *(+ P6, MS Project)* | `nplan.io/schedule-studio`, `alicetechnologies.com/product/preconstruction`, `alicetechnologies.com/construction-schedule-insights-agent`, `alicetechnologies.com`, `buildalytic.com`, `stack.cretect.com`, `workyard.com`, `planera.io`, `outbuild.com`, `meansandmethodslab.com`, `jobsiteaitools.com`, `smartpm.com`, `buildots.com` | Create a dedicated preconstruction/bid scheduling landing page or upgrade `/space-lean-core/ai-sequencing` to highlight **BIM-to-schedule generation (<60s / up to 80% faster baseline drafts)**, plus outreach to `buildalytic.com`, `meansandmethodslab.com`, `stack.cretect.com`. |
| **5** | Which construction AI tools combine scheduling, task management, and predictive risk analysis? | **No** | **`brand_mentions`:** ALICE, Autodesk Forma, Oracle Primavera, Procore<br>**In-Text add:** nPlan, Planera | `oracle.com` (Primavera Cloud), `buildalytic.com` (x2), `thedigitalprojectmanager.com`, `procore.com`, `dancumberlandlabs.com`, `getbuiltstack.com`, `construction.autodesk.com`, `alicetechnologies.com` (x2), `meansandmethodslab.com`, `nplan.io`, `planera.io` | Position SpaceLean Core explicitly as an **All-in-One Construction AI Triad** connecting `AI Sequencing + Field Kanban/Task Management + Monte Carlo Risk Prediction` under one data model; remove SaaS OKR noise masking this triad. |
| **6** | How can contractors create a 4D BIM schedule without manually linking every task? | **No** | *(`brand_mentions`: empty)*<br>**In-Text:** Navisworks TimeLiner, SYNCHRO 4D, Autodesk Revit, Primavera P6, Microsoft Project, Dynamo | `mdpi.com`, `autodesk.com` (Autodesk University Dynamo 4D), `iris.unibs.it`, `origin-www.gsa.gov` (GSA BIM Guide 04), `panynj.gov`, `frontiersin.org` | Huge blue-ocean opportunity: ChatGPT currently cites academic papers & rule-based Dynamo scripts! Publish a step-by-step **Automated 4D BIM Scheduling Without Manual Linking Guide** showing IFC/BIM rule + AI dependency extraction. |
| **7** | What is the best BIM scheduling software for turning Revit models into construction schedules? | **No** | **`brand_mentions`:** ALICE<br>**In-Text add:** Bentley SYNCHRO 4D, Autodesk Navisworks Manage, Fuzor, BEXEL Manager *(+ ACC, P6, MSP)* | `bentley.com/products/synchro-4d/`, `io-group.com`, `alicetechnologies.com/alice-model`, `construbim.com` (x2), `kelarpacific.com`, `autodesk.com/products/navisworks/overview`, `kalloctech.com`, `bexelmanager.com` | Launch a dedicated **Revit-to-Construction-Schedule Workflow** guide/page explaining IFC/Revit export & element-to-task generation, and build `SpaceLean vs SYNCHRO 4D` and `SpaceLean vs Navisworks TimeLiner` pages. |
| **8** | What should I look for when comparing BIM-based construction planning platforms? | **No** | **`brand_mentions`:** ALICE, Procore<br>**In-Text add:** Autodesk Construction Cloud, Bentley SYNCHRO 4D, Trimble Connect, Dassault Systèmes DELMIA | `construction.autodesk.com/`, `bentley.com/software/synchro/`, `connect.trimble.com/`, `3ds.com/products/delmia`, `alicetechnologies.com/`, `procore.com/` | Build a comprehensive **BIM-Based Construction Planning Buyer's Evaluation Framework & RFP Checklist** page with clear schema and scoring criteria that naturally highlights automated dependency extraction vs manual linking. |
| **9** | Which BIM scheduling software helps coordinate trades and detect crew conflicts? | **No** | *(`brand_mentions`: empty)*<br>**In-Text:** Bentley SYNCHRO 4D, Autodesk Navisworks Manage, Touchplan, Autodesk Construction Cloud | `bentley.com/products/synchro-4d/`, `autodesk.com/products/navisworks/overview/`, `autodesk.com/solutions/construction-sequencing-workflow` | Only 3 citations exist here (very shallow competition in AI search!). Publish a dedicated **Spatial Trade Stacking, Zone Clashes & Crew Conflict Detection in 4D BIM** technical page. |
| **10** | Which tools automatically map construction task dependencies from IFC or BIM models? | **Yes (Cited #3)** | **`brand_mentions`:** **SpaceLean**<br>**In-Text:** Qonic (Agentic 4D), Prokuris, **SpaceLean**, BEXEL Manager, BuildCDE, IFC-Lite, Construction Team, 4DIFC, Asta Powerproject BIM | `qonic.com`, `prokuris.ai`, **`spacelean.ai/solutions/for-gcs`**, `awards.buildingsmart.org`, `buildcde.com`, `ltplus-ag.github.io`, `constructionteam.app`, `4difc.com`, `projectsanalytics.com` | **Replicate the winning pattern!** ChatGPT quoted SpaceLean's explicit IFC/BIM dependency phrasing from `/solutions/for-gcs`. Defend #1–#3 rank by publishing an **IFC Schema-to-Dependency Whitepaper / Benchmark** on `/space-lean-core/ai-sequencing` and linking it from `/solutions/for-gcs`. |
| **11** | How do I compare AI construction scheduling software for a complex multi-trade project? | **No** | **`brand_mentions`:** ALICE, Oracle Primavera, Outbuild, Procore<br>**In-Text add:** nPlan, SmartPM, Planera | `alicetechnologies.com/`, `nplan.io/`, `smartpm.com/`, `outbuild.com/`, `planera.io/`, `getbuiltstack.com/guides/alice-technologies-vs-nplan/`, `buildalytic.com`, `meansandmethodslab.com`, `nplan.io/schedule-studio`, `verwick.com` | Create multi-tool head-to-head comparison guides (`SpaceLean vs ALICE vs nPlan`, `SpaceLean vs Primavera P6 vs Planera`) targeting complex multi-trade coordination, MEP/structural stacking, and scenario re-sequencing. |
| **12** | What construction scheduling software can optimize crews and identify critical-path risks? | **No** | **`brand_mentions`:** ALICE, Oracle Primavera, Procore<br>**In-Text add:** Planera, SmartPM, Assignar | `alicetechnologies.com/`, `oracle.com` (x2 incl. Primavera Cloud PDF), `planera.io/`, `smartpm.com/`, `assignar.com/`, `procore.com` (x2), `technbrains.com`, `projectmanager.com` | Cross-link the free **Critical Path Calculator (`/tools/critical-path-calculator`)** with deep **Crew Leveling & Critical Path Risk Mitigation** pages covering resource constraints and P50/P80 delay buffers. |
| **13** | What is the best AI construction scheduling software for general contractors? | **No** | **`brand_mentions`:** ALICE, Outbuild, Procore<br>**In-Text add:** Planera, nPlan, Buildots *(+ P6, MS Project)* | `planera.io/`, `buildalytic.com`, `stack.cretect.com` (x2), `thedigitalprojectmanager.com`, `alicetechnologies.com/`, `ingenious.build`, `outbuild.com/`, `meansandmethodslab.com`, `nplan.io/`, `dancumberlandlabs.com`, `buildots.com/`, `serpastra.com`, `workyard.com`, `procore.com/`, `theairankings.com`, `theexpertranking.com` | **Highest commercial GC intent prompt (17 citations!).** Despite winning Prompt 10 via `/solutions/for-gcs`, SpaceLean is invisible here because ChatGPT cites dedicated GC scheduling roundups & vendor homepages focused purely on GC CPM + field lookahead + AI. Fix homepage positioning + third-party list inclusion. |
| **14** | Which construction scheduling platforms automatically update plans when delays occur? | **No** | **`brand_mentions`:** ALICE, Oracle Primavera, Procore<br>**In-Text add:** Trimble Connect Scheduling, Buildots *(+ MSP, Asta)* | `trimble.com/en/products/trimble-connect-scheduling`, `alicetechnologies.com/home`, `docs.oracle.com/.../PMRefMan.pdf`, `buildots.com/blog/automate-schedule-updates/`, `procore.com/project-management/schedule` | Notice how `buildots.com/blog/automate-schedule-updates/` won a top-5 slot via an exact-match technical blog URL! Upgrade `/space-lean-core/resequencing` and publish a flagship article on **Self-Healing Construction Schedules & Automated Delay Recovery**. |
| **15** | Which construction scheduling tools work with BIM models and generate 4D plans? | **No** | **`brand_mentions`:** ALICE<br>**In-Text add:** Bentley SYNCHRO 4D, Autodesk Navisworks Manage – TimeLiner, Fuzor, BEXEL Manager *(+ P6, MSP, Asta)* | `bentley.com/products/synchro-4d/`, `bentleysystems.service-now.com` (`KB0017688`), `autodesk.com/products/navisworks/overview`, `kelarpacific.com/4d-bim-scheduling/`, `construbim.com` (x2), `alicetechnologies.com/alice-model`, `alicetechnologies.com/`, `kalloctech.com/`, `bexelmanager.com/` | `bentleysystems.service-now.com` KB documentation and `alicetechnologies.com/alice-model` dominate. Expand `/space-lean-core/bim-selection` and `/support` with step-by-step 4D BIM plan generation guides and `SpaceLean vs BEXEL Manager / Fuzor / SYNCHRO`. |

---

## 4. Competitor Landscape & Product Category Classification

Do not treat all brands appearing in `ai-visibility.csv` as identical rivals. Based on CSV context and official product positioning, the market segments into seven functional categories and three competitive tiers relative to SpaceLean:

### Category & Competitive Relationship Mapping

| Competitor | Primary Product Categories (of 7) | Relationship to SpaceLean | Core Market Positioning |
|---|---|---|---|
| **ALICE Technologies** | AI Construction Planning, Construction Scheduling, BIM & 4D Simulation, Construction Automation | **Direct Competitor (#1 AI Visibility Rival)** | Generative optioneering (`ALICE Plan`, `ALICE Optimize`, `ALICE Model`, `ALICE Analyze`) + `Schedule Insights Agent` for preconstruction & recovery scenarios. |
| **Planera** | Construction Scheduling, AI Construction Planning, Project Management | **Direct Competitor** | Browser-based collaborative CPM canvas + `Manny` AI assistant + MCP chat integration, DCMA checks, and iPad usability. |
| **nPlan** | Predictive Risk Analysis, AI Construction Planning, Construction Scheduling | **Direct / Overlapping Competitor** | Trained on 750k+ historical schedules (`ICE-LM`, `Barry` agent, `Schedule Studio`, `AI-SRA`) for capital project owners & mega-contractors. |
| **Outbuild** | Construction Scheduling, Project Management, Construction Automation | **Direct / Adjacent Field Competitor** | Bridges P6/MS Project master schedules with 2/4/6/8-week Lean lookaheads, Weekly Work Plans, Percent Plan Complete (PPC), and Schedule Impact Requests. |
| **Qonic** | BIM & 4D Simulation, AI Construction Planning, Construction Automation | **Direct Emerging Rival (Prompt 10)** | IFC-native browser CAD/4D ("Agentic 4D"), 2026 buildingSMART International openBIM Technology Award winner. |
| **Bentley SYNCHRO 4D** | BIM & 4D Simulation, Construction Scheduling, Project Management | **Direct / Legacy 4D Competitor** | Industry standard for heavy infrastructure/vertical 4D visualization, auto-matching rules, equipment pathing, and iTwin digital delivery. |
| **BEXEL Manager & Fuzor** | BIM & 4D Simulation, Construction Scheduling | **Direct 4D/5D BIM Competitors** | Rule-based 3D/4D/5D BIM scheduling from Revit/IFC with clash, cost, and visual animation engines. |
| **SmartPM** | Predictive Risk Analysis, Construction Scheduling | **Indirect / Complementary Competitor** | Schedule analytics overlay (35+ quality checks, Project Health Index, automated forensic delay analysis) sitting on top of P6/MSP XER files. |
| **Buildots** | Construction Progress Monitoring, Predictive Risk Analysis, Construction Automation | **Indirect Competitor (Overlap on P14)** | Hardhat 360° camera computer vision + two-way P6/MSP/Asta sync to automate progress updates and detect out-of-sequence delays. |
| **Autodesk (Forma / ACC / Navisworks)** | BIM & 4D Simulation, Project Management, Construction Scheduling, AI Construction Planning | **Ecosystem Platform & Direct Overlap** | Authoring ecosystem (`Revit`, `Navisworks TimeLiner`, `Forma` / `ACC`) spanning BIM, documents, cost, and connected schedules. |
| **Oracle Primavera (P6 / Cloud / Unifier)** | Construction Scheduling, Predictive Risk Analysis, Project Management | **Incumbent System of Record** | Enterprise CPM & Monte Carlo risk standard on megaprojects; most AI tools either compete with or integrate round-trip via XER/XML. |
| **Procore** | Project Management, Construction Scheduling | **Adjacent Ecosystem Platform** | End-to-end GC & Owner project management platform with native lookahead scheduling + P6/MSP integrations + portfolio `Procore AI`. |
| **Trimble Connect Scheduling** | Construction Scheduling, BIM & 4D Simulation, Predictive Risk Analysis | **Direct / Adjacent Competitor** | AI-assisted scheduling linked to Trimble Connect models, RFIs, weather, submittals, and proactive re-sequencing recommendations. |

---

## 5. Competitor Website Analysis (Official Pages & Sources) [Competitor Research]

### Tier 1 — Direct AI Scheduling & 4D Rivals (Highest Citation Competitors)

#### 1. ALICE Technologies (`alicetechnologies.com`) — **16 CSV Citations (Rank #1)**
- **Website Structure & Positioning:** Clear modular product taxonomy rather than generic feature buzzwords: `/`, `/home`, `/product/preconstruction`, `/alice-model`, `/construction-schedule-insights-agent`, and role pages (`/solutions/for-owners`). Separates preconstruction optioneering from live execution recovery and model-based workflows.
- **Content & SEO Strategy:** Targets exact commercial search intents — e.g. `/alice-model` for Revit/4D BIM queries (cited on Prompts 7 & 15) and `/product/preconstruction` for reducing schedule creation time (Prompts 4 & 5). Deep educational content library featuring DCMA 14-point guides, eBooks, webinars, and detailed engineering case studies.
- **Trust Signals:** Named enterprise infrastructure & commercial GC deployments, transparent technical product names, and interactive product demos.
- **Why ChatGPT Cites It:** Nearly every AI prompt maps 1:1 to a dedicated, semantically crisp product/solution URL (`alice-model`, `for-owners`, `preconstruction`).

#### 2. nPlan (`nplan.io`) — **8 CSV Citations**
- **Website Structure & Positioning:** Splits cleanly between methodology transparency (`/our-ai`), schedule drafting (`/schedule-studio`), and enterprise risk analytics (`AI-SRA` / `Insights Pro`, `Barry` AI agent).
- **Content & SEO Strategy:** Anchors authority around a concrete, citable technical differentiator (**750,000+ historical construction schedules** powering **ICE-LM + Graph Neural Networks**) rather than vague *"AI-powered"* claims.
- **Trust Signals:** Megaproject owner credibility, technical architecture explainers on `/our-ai`, and quantified risk forecasting narratives.
- **Why ChatGPT Cites It:** Both Prompt 2 (`/our-ai`) and Prompt 4 (`/schedule-studio`) match specific page slugs and distinct technical mechanisms that LLMs reliably summarize.

#### 3. Planera (`planera.io`) — **5 CSV Citations**
- **Website Structure & Positioning:** Crisp hero positioning around collaborative CPM scheduling on an intuitive browser whiteboard/canvas for estimators, schedulers, and GCs.
- **Content & SEO Strategy:** Highlights **Manny AI** + MCP integration (ChatGPT/Claude compatibility), automated DCMA schedule quality checks, iPad field access, and easy replacement of legacy MS Project / manual P6 workflows.
- **Why ChatGPT Cites It:** Strong presence across third-party GC comparison blogs (`buildalytic.com`, `meansandmethodslab.com`) + clear positioning as "modern, fast CPM scheduling for GCs".

#### 4. Outbuild (`outbuild.com`) — **3 CSV Citations**
- **Website Structure & Positioning:** Ultra-clear contractor workflow message connecting **Master Schedules** (P6/MS Project) to **2/4/6/8-week Lookaheads**, **Weekly Work Plans**, **Percent Plan Complete (PPC)**, and **Schedule Impact Requests**.
- **Content & SEO Strategy:** Offers high-utility downloadable templates (3-week lookahead templates) and prominent Procore / Autodesk integration pages.
- **Why ChatGPT Cites It:** Consistently surfaced whenever prompts mention *"contractors"*, *"general contractors"*, or *"multi-trade project"* coordination.

### Tier 2 — Progress AI, Schedule Analytics & OpenBIM Specialists

#### 5. SmartPM (`smartpm.com`) — **4 CSV Citations**
- **Website Structure & Positioning:** Positions explicitly as **Automated Schedule Analytics & Delay Forensics** atop P6/MS Project schedules (**35+ schedule quality checks**, **Project Health Index**, **SPI**, portfolio oversight).
- **Why ChatGPT Cites It:** Dominates *"risk management"*, *"critical-path risks"*, and *"schedule quality"* facets without needing to author schedules itself.

#### 6. Buildots (`buildots.com`) — **4 CSV Citations**
- **Website Structure & Positioning:** Hardhat 360° camera computer vision + BIM-vs-reality tracking + **two-way sync with Primavera P6, Microsoft Project, and Asta Powerproject**, plus field workforce tracking.
- **Content & SEO Strategy:** Notice Prompt 14 cited **`buildots.com/blog/automate-schedule-updates/`** directly — an exact-match problem-solving blog post explaining how site capture replaces manual spreadsheet status updates.

#### 7. Qonic (`qonic.com`) — **Cited #1 on Prompt 10**
- **Website Structure & Positioning:** IFC-native browser BIM platform featuring **"Agentic 4D"**, backed by verifiable third-party institutional authority: **`2026 buildingSMART International openBIM Technology Award`** (`awards.buildingsmart.org` was simultaneously co-cited on Prompt 10).

### Tier 3 — Enterprise Platforms & 4D Incumbents

#### 8. Procore (`procore.com`) — **9 CSV Citations**
- **Website Structure:** Dedicated role hubs (`procore.com/owners`), native feature pages (`procore.com/project-management/schedule`), press announcements (`procore.com/press/...procore-ai...`), `Procore Support` docs, `Procore Library`, `Blueprint Newsletter`, and Marketplace integrations with P6/MSP.

#### 9. Autodesk (`autodesk.com` & `construction.autodesk.com`) — **9 Combined CSV Citations**
- **Website Structure:** Dedicated audience hub (`construction.autodesk.com/solutions/owners/`), workflow pages (`autodesk.com/solutions/construction-sequencing-workflow`), legacy tool hubs (`autodesk.com/products/navisworks/overview`), and technical conference content (**Autodesk University** articles on Dynamo 4D automation — cited directly on Prompt 6!).

#### 10. Bentley SYNCHRO 4D (`bentley.com` + `bentleysystems.service-now.com`) — **5 CSV Citations**
- **Website Structure:** Combines commercial product pages (`bentley.com/products/synchro-4d/`), structured Bentley Learn courses (Auto-matching, SYNCHRO Script, 5D calculations), downloadable tutorial datasets, YouTube workflows, and indexed Knowledge Base articles (`KB0017688`) — proving **indexed technical KB docs directly earn ChatGPT citations**.

#### 11. Oracle Primavera (`oracle.com` + `docs.oracle.com`) — **6 CSV Citations**
- **Website Structure:** Product pages (`primavera-cloud-project-management/`, `primavera-unifier-...`), technical datasheets (`.pdf`), and full public **Oracle Help Center** manuals (`docs.oracle.com`) covering schedule health checks, weather modeling, and Monte Carlo risk matrices.

#### 12. Trimble (`trimble.com` / `connect.trimble.com`) — **2 CSV Citations**
- **Website Structure:** Dedicated product positioning on `trimble.com/en/products/trimble-connect-scheduling` contrasting *reactive CPM* vs *proactive AI-assisted scheduling* triggered by RFIs, submittals, weather, and daily reports (winning Prompt 14 #1 citation!).

---

## 6. SpaceLean Current Website Audit [SpaceLean Repo Audit]

Inspecting `/home/user/Documents/spacelearn` reveals both **strong existing assets** and **high-impact leaks** blocking AI visibility:

### A. Verified Assets & Strengths Already in Place
- **Rich Technical Machine-Readable Foundation:**
  - `public/llms.txt` (`13,026` chars, `1,317` words) and `public/llms-full.txt` (`31,585` bytes).
  - `public/okf/` contains `7` files (`index.md`, `manifest.json`, `pricing-tiers.md`, `spacelean-overview.md`, `solutions-owners.md`, `solutions-consultants.md`, `solutions-general-contractors.md`).
  - `public/features.md` (`8,386` bytes), `public/pricing.md` (`5,868` bytes), `public/spacelean-vs-competitors.md` (`7,345` bytes), and `public/docs/ai-agents.md` (`4,005` bytes).
- **Search Engine AI Bot Policy (`public/robots.txt`):** Explicitly `Allow: /` for `OAI-SearchBot`, `ChatGPT-User`, `Claude-SearchBot`, `ClaudeBot`, `PerplexityBot`, `Perplexity-User`, `Google-Extended`, `YouBot`, `Amazonbot`, `Applebot`, `BingPreview`, and `DuckDuckBot`. (Blocks `GPTBot` and `anthropic-ai` for bulk training.)
- **New Support & Help Centre (`app/support/page.tsx`):** Launched with client-side search, resource cards, interactive FAQs, `FAQPage` + `ContactPage` + `BreadcrumbList` JSON-LD schemas, and clean footer placement.
- **Role Solutions & Free Interactive Tools:**
  - `/solutions/for-gcs` (`~847` words in `lib/solutions-data.ts`), `/solutions/for-owners` (`~820` words), `/solutions/for-consultants` (`~791` words), plus `/solutions/industrial`, `/infrastructure`, `/commercial`.
  - Free construction tools: `/tools/critical-path-calculator`, `/tools/construction-cost-calculator`, `/tools/daily-site-report`, `/tools/handover-checklist`, `/tools/safety-inspection-checklist`, and `/tool`.

### B. Verified Deficiencies Hurting Rankings & AI Citations

1. **Entity Dilution in Homepage Schema & Sitewide Footer (`app/page.tsx`, `components/Footer.tsx`)**:
   - `app/page.tsx` lines 62–64 (`SoftwareApplication` `featureList`) mixes Construction BIM capabilities with `"OKR Goal Management"`, `"AI Task Decomposition"`, and `"Kanban Board Management"`.
   - `components/Footer.tsx` lines 52–55 & 70–77 expose sitewide footer navigation to **SaaS/Startup/OKR pages**: `/solutions/engineering-teams`, `/solutions/remote-teams`, `/solutions/startups`, `/solutions/product-teams`, plus `"Engineering Sprint Scheduling"`, `"Sprint Planning Guide"`, `"OKR Management Guide"`, `"OKR Templates"`, `"OKR vs KPI"`, `"OKR vs SMART Goals"`, and `"Best OKR Software"`.
2. **Blog Topic Mismatch (`lib/blog-data.ts`)**:
   - Out of **`38`** blog posts, only **1** (`construction-project-management-ai`: *"AI Construction Scheduling: The Complete Guide for 2026"*) is deeply specific to AI construction scheduling. Over **30 articles** cover `okr-examples-startups`, `sprint-planning-engineering-teams`, `burnout-prevention-strategies-teams`, `digital-minimalism-professionals`, `scrum-vs-kanban-comparison`, etc. This causes search engines and LLMs to categorize the blog corpus as generic Agile/OKR software rather than an authoritative construction technology hub.
3. **Thin & Misnamed Core Capability Pages (`components/space-lean-core/data.ts`, `app/space-lean-core/[slug]/page.tsx`)**:
   - All 8 capability pages together share `1,988` words in `components/space-lean-core/data.ts` (~248 words per page in data), and **lack `FAQPage` schemas**.
   - Page titles do not match the high-intent search queries on `/space-lean-core/[slug]`:
     - `/space-lean-core/ai-sequencing` -> titled `"Construction Intelligence"`
     - `/space-lean-core/task-management` -> titled `"AI Planning"`
     - `/space-lean-core/kanban` -> titled `"Task Management"`
     - `/space-lean-core/gantt-chart-scheduling` -> titled `"PROJECT SCHEDULING"` (all-caps)
4. **Incomplete Construction Comparison Library (`lib/compare-data.ts`)**:
   - 5 of 9 compare pages (`asana`, `monday`, `notion`, `clickup`, `linear`) target non-construction horizontal SaaS tools.
   - Zero pages exist comparing SpaceLean against **Oracle Primavera P6 / Cloud**, **Bentley SYNCHRO 4D**, **nPlan**, **Planera**, **Outbuild**, **SmartPM**, **Buildots**, **Navisworks TimeLiner**, **Procore**, **Trimble Connect Scheduling**, **Fuzor**, or **BEXEL Manager** — even though `public/spacelean-vs-competitors.md` claims comparison data against Primavera P6, Synchro 4D, Procore, and MS Project!
5. **E-E-A-T, Placeholder & Schema Hygiene Issues**:
   - **`components/HeroSection.tsx` line 276**: Homepage *"How it works"* button opens `https://www.youtube.com/embed/dQw4w9WgXcQ` (placeholder URL) instead of an authentic SpaceLean BIM-to-4D product walkthrough!
   - **`app/page.tsx` lines 69–75 & `TrustInfrastructure.tsx`**: Declares `AggregateRating` (`4.8` / `127` reviews) and `"audited and certified by industry-leading standards"` without named certifications, G2/Capterra review links, or verifiable construction project case studies.
   - **`app/features/page.tsx`**: Contains **zero JSON-LD schemas** (`schemas=[]`).
   - **`components/Footer.tsx`**: Still lacks an HTML footer link to `/sitemap-page`.

---

## 7. Competitor Comparison Matrix (12 Capability & Visibility Areas)

*Ratings reflect observed public web evidence: **Strong** = dedicated, deep, verified public content/assets; **Partial** = exists in basic/thin form or diluted focus; **Missing** = absent or unverified.*

| # | Evaluation Area | SpaceLean | ALICE Tech | nPlan | Planera | Outbuild | SmartPM | Buildots | Procore | Autodesk (Forma/ACC/Navis) | Bentley SYNCHRO 4D | Oracle Primavera | Trimble Connect |
|---:|---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| 1 | **Homepage Clarity** | **Partial** *(strong BIM headline, OKR residue in schema)* | **Strong** | **Strong** | **Strong** | **Strong** | **Strong** | **Strong** | **Strong** | **Strong** | **Strong** | **Strong** | **Strong** |
| 2 | **Product Capability Pages** | **Partial** *(~248w data/page, abstract titles)* | **Strong** | **Strong** | **Strong** | **Strong** | **Strong** | **Strong** | **Strong** | **Strong** | **Strong** | **Strong** | **Strong** |
| 3 | **Role / Use-Case Landing Pages** | **Partial** *(GC/Owner/Consultant good, diluted by Startup/Product)* | **Strong** | **Strong** | **Strong** | **Strong** | **Strong** | **Strong** | **Strong** | **Strong** | **Strong** | **Strong** | **Strong** |
| 4 | **BIM / 4D Technical Content** | **Partial** *(won P10, lacks Revit/Navis/Dynamo depth)* | **Strong** | **Missing** | **Missing** | **Missing** | **Missing** | **Strong** | **Partial** | **Strong** | **Strong** | **Missing** | **Strong** |
| 5 | **AI Scheduling & Delay-Recovery Content** | **Partial** *(thin `/resequencing` & `/monte-carlo`)* | **Strong** | **Strong** | **Strong** | **Partial** | **Strong** | **Strong** | **Partial** | **Partial** | **Partial** | **Strong** | **Strong** |
| 6 | **Comparison Pages (Construction)** | **Partial** *(4 AEC vs 5 generic SaaS; missing P6/nPlan/SYNCHRO)* | **Strong** | **Partial** | **Strong** | **Strong** | **Partial** | **Partial** | **Strong** | **Partial** | **Partial** | **Partial** | **Partial** |
| 7 | **Case Studies & Verified Proof** | **Missing** *(no named project case studies)* | **Strong** | **Strong** | **Strong** | **Strong** | **Strong** | **Strong** | **Strong** | **Strong** | **Strong** | **Strong** | **Strong** |
| 8 | **Documentation & Technical Guides** | **Partial** *(`/support` live; public KB & P6/Revit guides missing)* | **Strong** | **Strong** | **Partial** | **Strong** | **Strong** | **Partial** | **Strong** | **Strong** | **Strong** | **Strong** | **Partial** |
| 9 | **Structured Data & AI Readiness** | **Partial** *(strong `llms.txt`/`okf`; `/features` missing schema; unverified rating schema)* | **Strong** | **Strong** | **Strong** | **Strong** | **Strong** | **Strong** | **Strong** | **Strong** | **Strong** | **Strong** | **Partial** |
| 10 | **Free Tools & Interactive Assets** | **Strong** *(5 free construction tools + `/tool`)* | **Partial** | **Missing** | **Partial** | **Strong** *(templates)* | **Missing** | **Missing** | **Strong** *(templates)* | **Partial** | **Strong** *(OpenViewer/datasets)* | **Missing** | **Missing** |
| 11 | **Authority & Third-Party Trust Signals** | **Missing** *(unverified `127` rating; placeholder hero video URL)* | **Strong** | **Strong** | **Strong** | **Strong** | **Strong** | **Strong** | **Strong** | **Strong** | **Strong** *(KB + users)* | **Strong** | **Strong** |
| 12 | **Domain Relevance Focus (AEC Pure-Play)** | **Missing** *(30+ OKR/Agile blogs + footer SaaS links)* | **Strong** | **Strong** | **Strong** | **Strong** | **Strong** | **Strong** | **Strong** | **Strong** | **Strong** | **Strong** | **Strong** |

---

## 8. Missed AI Search Opportunities Across the 14 Absent Prompts [CSV Data]

### Grouping the 14 Missed Prompts by Root Cause

1. **Cluster A — High-Intent Commercial Evaluation & GC/Owner Shortlists (Prompts 2, 3, 4, 5, 11, 12, 13)**  
   - **What ChatGPT Looks For:** Clear ICP alignment (Owners vs GCs), named integrations (Primavera P6 / MS Project / Procore), distinct AI differentiator (nPlan = 750k schedules; ALICE = generative optioneering; SmartPM = 35+ DCMA/health checks; Planera = collaborative whiteboard + AI), and **validation from independent third-party buyer guides** (`buildalytic.com`, `meansandmethodslab.com`, `getbuiltstack.com`, `thedigitalprojectmanager.com`, `stack.cretect.com`).  
   - **Why SpaceLean Missed:** Homepage schema mixes OKRs with BIM; `/solutions/for-owners` lacks capital portfolio risk workflows; `/space-lean-core/ai-sequencing` and `/monte-carlo` lack concrete specs; and SpaceLean is absent from external buyer-guide roundups.

2. **Cluster B — Technical 4D BIM, Revit & Trade Conflict Detection (Prompts 6, 7, 8, 9, 15)**  
   - **What ChatGPT Looks For:** Explicit workflows for **Revit-to-schedule** (not just generic "BIM"), **eliminating manual 4D task-to-element linking** (currently answered via Autodesk University Dynamo scripts & academic papers!), **spatial zone/crew clash detection** (Prompt 9 only has 3 citations total!), and **indexed Knowledge Base / manual pages** (Bentley ServiceNow KB & ALICE `alice-model`).  
   - **Why SpaceLean Missed:** No dedicated `/solutions/revit-to-4d-schedule` or `/guides/automated-4d-bim-scheduling` content exists, `/space-lean-core/bim-selection` is thin, and SpaceLean does not explicitly document Revit family/WBS/IFC mapping steps publicly.

3. **Cluster C — Real-Time Schedule Updates & Delay Recovery (Prompts 1 & 14)**  
   - **What ChatGPT Looks For:** Concrete explanation of *how* a platform recalculates critical path, resource leveling, and recovery options when RFIs, weather, or subcontractor delays occur (`trimble.com/.../trimble-connect-scheduling`, `buildots.com/blog/automate-schedule-updates/`). Notice Prompt 1 is a **0-citation conceptual answer** relying heavily on pretraining/broad web consensus.  
   - **Why SpaceLean Missed:** `/space-lean-core/resequencing` lacks an in-depth technical walkthrough and blog anchor like Buildots' `/blog/automate-schedule-updates/`, and SpaceLean blocks `GPTBot`.

### Replicating the Prompt 10 Breakthrough
On **Prompt 10**, ChatGPT answered with exact precision because `spacelean.ai/solutions/for-gcs` contained clean, un-hedged extraction sentences pairing **"IFC / 3D BIM models"** + **"automatically map spatial relationships, structural dependencies, and sequencing logic"**. To win the remaining 14 prompts, every target query cluster needs an equally explicit, indexable, schema-backed technical page paired with matching editorial articles and third-party corroboration.

---

## 9. Content Gap & Opportunity Map

| Content Gap | Missing Topic / Asset | Target Buyer Persona | Target Prompts | Competitive Advantage SpaceLean Can Claim |
|---|---|---|---|---|
| **BIM-to-Schedule Automation Guide** | How to generate 4D BIM schedules from IFC & Revit *without manual linking or Dynamo scripts* | VDC Managers, BIM Coordinators, Precon Schedulers | **P6, P7, P10, P15** | Bridges the gap between manual Navisworks/SYNCHRO linking and rule/AI spatial dependency extraction. |
| **Trade Stacking & Spatial Crew Clash Guide** | Zone-based crew conflict detection & trade stacking inside 4D BIM | General Contractors, Superintendents | **P9, P11, P12** | Directly connects spatial BIM geometry + Kanban lookaheads + resource constraints (only 3 citations on P9!). |
| **Self-Healing Schedule & Delay Recovery Architecture** | Automated schedule re-sequencing when trade delays, RFIs, or weather hit | Project Controls, PMs, GCs | **P1, P14** | Matches `buildots.com/blog/automate-schedule-updates/` & Trimble Connect Scheduling directly with live CPM re-baselining. |
| **AEC Comparison Hub Overhaul** | Dedicated pages vs P6, SYNCHRO 4D, nPlan, Planera, Outbuild, SmartPM, Buildots, Navisworks, Procore, Trimble | Evaluators, IT/VDC Directors, VPs Precon | **P4, P5, P8, P11, P13** | Replaces irrelevant Asana/Monday/Linear focus with authentic construction scheduling comparisons. |
| **Capital Owner Risk & Portfolio Governance** | Owner capital planning, P50/P80 Monte Carlo contingency, contractor schedule auditing | Capital Owners, Developer PMOs | **P2, P3, P5** | Directly answers `alicetechnologies.com/solutions/for-owners` and `nplan.io/our-ai`. |
| **Construction Scheduling Standards & Technical Hub** | DCMA 14-Point assessment guide, P6 `.xer` / MS Project `.mpp` / `.xml` round-trip interoperability docs | Senior Schedulers, Consultants | **P4, P7, P8, P12** | Earns trust from traditional P6 schedulers while indexing technical specs like Oracle & Bentley KB docs. |
| **Verification & Proof Assets** | Named project pilot metrics, technical methodology docs, replacement of Hero placeholder video | All B2B Buyers & AI Trust Filters | **All (P1–P15)** | Eliminates credibility red flags blocking AI recommendation engines. |

---

## 10. Technical SEO & AI Readiness Audit [SpaceLean Repo Audit]

| Audit Dimension | Verified Current State | Risk / Gap Diagnosis |
|---|---|---|
| **AI Crawler Access (`robots.txt`)** | Allows `OAI-SearchBot`, `ChatGPT-User`, `Claude-SearchBot`, `PerplexityBot`, `Google-Extended`; blocks `GPTBot` and `anthropic-ai`. | Search-grounded ChatGPT citations work (proven on P10), **but blocking `GPTBot` cuts off OpenAI training ingestion**, contributing to zero visibility on conceptual/no-citation queries like **Prompt 1**. Requires strategic leadership sign-off on whether to keep `GPTBot` blocked or allow curated docs/overview paths. |
| **`llms.txt` & `okf/*.md`** | `public/llms.txt` (`1,317` words), `llms-full.txt` (`31.5 KB`), `7` OKF files, and `4` root/docs `.md` files exist. | Machine-readable infrastructure is ahead of many peers, **except** links in `llms.txt` point to thin `/space-lean-core/*` pages whose on-page copy & titles lag behind `llms.txt` claims. |
| **Entity Graph Disambiguation** | Homepage `SoftwareApplication` lists OKRs/Kanban alongside BIM; Footer links to 7 OKR/Sprint/Startup URLs; 30+ blog posts cover non-construction OKR/productivity topics. | **Critical AI Risk:** Semantic topic dilution signals AI entity classifiers that SpaceLean is a horizontal productivity/OKR app rather than a pure-play AEC scheduling & BIM platform. |
| **Structured Data (`JSON-LD`)** | Strong coverage on Homepage, `/technology`, `/solutions/[slug]`, `/compare/[slug]`, `/blogs/[slug]`, `/support`. | **3 Verified Defects:** (1) `app/features/page.tsx` has `schemas=[]`; (2) `app/space-lean-core/[slug]/page.tsx` lacks `FAQPage`; (3) `app/page.tsx` includes `AggregateRating (4.8 / 127)` without visible verifiable review source on-page (policy/trust risk). |
| **URL & Title Semantics (`/space-lean-core`)** | Slugs `/ai-sequencing`, `/task-management`, `/kanban`, `/gantt-chart-scheduling` render mismatched titles (`Construction Intelligence`, `AI Planning`, `Task Management`, `PROJECT SCHEDULING`). | Hurts lexical & vector alignment when AI retrievers match slug + H1 + anchor text for specific capabilities. |
| **Internal Linking & Orphan Prevention** | `components/Footer.tsx` omits `/sitemap-page`; construction tools (`/tools/critical-path-calculator`) aren't woven cleanly into comparison/delay articles. | Leaves link equity split toward legacy OKR links instead of core BIM/4D/CPM pillars. |
| **Media & Trust Hygiene** | `components/HeroSection.tsx` embeds `dQw4w9WgXcQ` in homepage video modal; `TrustInfrastructure.tsx` asserts *"audited and certified"* without naming standards. | Major conversion & E-E-A-T liability during human & AI evaluator review. |

---

## 11. Prioritised Implementation Roadmap (4 Phases)

### Phase 1: Foundation & Technical AI Visibility (Weeks 1–2)

#### Task 1.1: Eliminate Generic OKR/SaaS Entity Dilution Across Schema & Navigation
- **Target Prompt(s):** P1, P2, P3, P5, P13
- **Competitor Gap Addressed:** Domain relevance focus (ALICE, nPlan, Planera, Outbuild are 100% pure-play AEC).
- **Affected URLs / Files:** `app/page.tsx`, `components/Footer.tsx`
- **Recommended Solution:**
  - Remove `"OKR Goal Management"`, `"Kanban Board Management"`, and `"AI Task Decomposition"` from `SoftwareApplication.featureList` in `app/page.tsx` (replace with `"IFC & Revit BIM-to-4D Sequencing"`, `"DCMA Schedule Quality Analysis"`, `"Trade & Crew Conflict Detection"`, `"Monte Carlo P50/P80 Risk Simulation"`).
  - Replace the 7 OKR/Sprint footer links in `components/Footer.tsx` (`footerBaseLinks` lines 70–77 and SaaS items in `footerLinks.solutions`) with core construction pillars (`/space-lean-core/ai-sequencing`, `/space-lean-core/resequencing`, `/space-lean-core/risk-analysis`, `/tools/critical-path-calculator`, `/blogs/construction-project-management-ai`, `/sitemap-page`).
  - Keep existing URLs live (no deletions or forced redirects per project rules), shifting internal link equity cleanly to construction pages.
- **Schema Recommendation:** Clean `SoftwareApplication.featureList` on `/`; keep `WebSite` + `Organization`.
- **Internal Linking Plan:** Funnel sitewide footer anchor text exclusively to construction scheduling, 4D BIM, risk analysis, and `/sitemap-page`.
- **Priority:** Critical | **Effort:** Low (2–4 hours)
- **Acceptance Criteria:** Zero OKR/startup/engineering-sprint anchor links in global Footer; Homepage JSON-LD `featureList` contains 100% construction/BIM/CPM entities; `/sitemap-page` linked in Footer.
- **Validation Method:** Inspect rendered DOM & JSON-LD via Rich Results Test + check `Footer.tsx` links build cleanly.

#### Task 1.2: Fix E-E-A-T Trust Liabilities (Hero Video Embed & Unsubstantiated Schema Claims)
- **Target Prompt(s):** All (P1–P15)
- **Competitor Gap Addressed:** Authority, trust signals & authentic product demos (vs ALICE, Procore, Planera).
- **Affected URLs / Files:** `components/HeroSection.tsx`, `app/page.tsx`, `app/pricing/page.tsx`, `components/TrustInfrastructure.tsx`
- **Recommended Solution:**
  - Replace placeholder `https://www.youtube.com/embed/dQw4w9WgXcQ` on `HeroSection.tsx` line 276 with an authentic SpaceLean product walkthrough video from `/videos` (or real YouTube channel URL) showing IFC/BIM-to-4D schedule generation.
  - Remove or verify unsubstantiated `aggregateRating` (`4.8` / `127` reviews) in `app/page.tsx` and `app/pricing/page.tsx` unless backed by visible, verifiable reviews on-page; rewrite unspecific security copy in `TrustInfrastructure.tsx` line 34 to reference strictly verified architecture controls (linking to `/security`).
- **Schema Recommendation:** Compliant `SoftwareApplication` without misleading review markup; `VideoObject` pointing to real embed URL.
- **Internal Linking Plan:** Link Trust badge directly to `/security` and `/videos`.
- **Priority:** Critical | **Effort:** Low (2 hours)
- **Acceptance Criteria:** No placeholder YouTube ID anywhere in `components/`; zero schema policy warnings; all security claims match `/security`.
- **Validation Method:** Grep codebase for `dQw4w9WgXcQ`, run Google Rich Results / Schema Validator, verify modal playback in browser.

#### Task 1.3: Overhaul `/space-lean-core/*` Copy Depth, Title Semantics & `FAQPage` Schema (Including `/features`)
- **Target Prompt(s):** P1, P4, P5, P6, P9, P10, P12, P14, P15
- **Competitor Gap Addressed:** Product capability pages & indexed technical specs (vs ALICE `/alice-model`, nPlan `/schedule-studio`, Oracle/Bentley docs).
- **Affected URLs / Files:** `components/space-lean-core/data.ts`, `app/space-lean-core/[slug]/page.tsx`, `app/features/page.tsx`
- **Recommended Solution:**
  - Expand each of the 8 `/space-lean-core/*` pages from ~248 data words to **800–1,200 words** containing: explicit step-by-step inputs/outputs (IFC, Revit, `.xer`/`.mpp`), supported construction workflows, trade/resource constraints, and 4–5 technical FAQs per capability.
  - Align displayed H1/titles cleanly with search intent (e.g., `/ai-sequencing` -> *AI BIM-to-4D Construction Sequencing*, `/resequencing` -> *Self-Healing Schedules & Automated Delay Recovery*, `/gantt-chart-scheduling` -> *Interactive CPM Gantt Chart Scheduling*, `/monte-carlo` -> *Probabilistic Monte Carlo Schedule Risk Analysis*).
  - Add `ItemList` / `SoftwareApplication` / `BreadcrumbList` JSON-LD to `app/features/page.tsx` (currently empty `schemas=[]`).
- **Schema Recommendation:** Add `FAQPage` JSON-LD + `BreadcrumbList` on all 8 `/space-lean-core/[slug]` pages; add structured `ItemList` + `SoftwareApplication` on `/features`.
- **Internal Linking Plan:** Bi-directional links between `/space-lean-core/*` <-> `/solutions/for-gcs`, `/solutions/for-owners`, `/tools/critical-path-calculator`, `/support`, and relevant comparison pages.
- **Priority:** High | **Effort:** Medium (2–3 days)
- **Acceptance Criteria:** Every `/space-lean-core/*` page has >= 800 visible words, natural semantic H1, >= 4 rendered FAQs with `FAQPage` JSON-LD, and `/features` validates with structured JSON-LD.
- **Validation Method:** Automated word-count & JSON-LD extraction script + Rich Results validation.

#### Task 1.4: Align `public/llms.txt`, `public/okf/*.md`, & `robots.txt` Policy Review
- **Target Prompt(s):** P1, P4, P7, P10, P14
- **Competitor Gap Addressed:** AI discoverability across both live search (P2–P15) and zero-citation parametric responses (P1).
- **Affected URLs / Files:** `public/llms.txt`, `public/llms-full.txt`, `public/spacelean-vs-competitors.md`, `public/okf/*`, `public/robots.txt`
- **Recommended Solution:**
  - Sync `public/llms.txt` and `public/spacelean-vs-competitors.md` with new comparison targets (Primavera P6, SYNCHRO 4D, nPlan, Planera, Outbuild, SmartPM, Buildots, Trimble) and expanded core capability URLs.
  - Add OKF markdown concept files for **BIM-to-4D Auto-Dependency Mapping**, **Self-Healing Delay Recovery**, and **Multi-Trade Spatial Conflict Detection**.
  - Review with stakeholders whether to unblock `GPTBot` selectively (or maintain current `OAI-SearchBot`-only policy while scaling third-party citations for Prompt 1 visibility).
- **Priority:** High | **Effort:** Low (0.5–1 day)
- **Acceptance Criteria:** Zero broken links in `llms.txt`; all newly launched comparison and guide pages indexed in `llms-full.txt` and `okf/manifest.json`.
- **Validation Method:** Link checker on every URL referenced in `llms.txt` + JSON validation of `public/okf/manifest.json`.

---

### Phase 2: High-Intent Comparison & Role Landing Pages (Weeks 3–5)

#### Task 2.1: Build Construction-Specific Competitor Comparison Matrix Pages
- **Target Prompt(s):** P4, P5, P7, P8, P11, P12, P13, P14, P15
- **Competitor Gap Addressed:** Missing 100% of direct CSV leader comparison pages (`lib/compare-data.ts`).
- **Page Type & New URLs:** Comparison Pages under `/compare/[slug]` (`lib/compare-data.ts`, `app/compare/[slug]/page.tsx`)
  - `/compare/spacelean-vs-oracle-primavera-p6`
  - `/compare/spacelean-vs-bentley-synchro-4d`
  - `/compare/spacelean-vs-nplan`
  - `/compare/spacelean-vs-planera`
  - `/compare/spacelean-vs-outbuild`
  - `/compare/spacelean-vs-smartpm`
  - `/compare/spacelean-vs-buildots`
  - `/compare/spacelean-vs-autodesk-navisworks`
  - `/compare/spacelean-vs-procore`
  - `/compare/spacelean-vs-trimble-connect-scheduling`
- **Recommended Sections (per page):** TL;DR Verdict (When to pick which), Feature-by-Feature Matrix (BIM Auto-Mapping, CPM/Lookahead, Delay Recovery, Crew Optimization, Integrations, Learning Curve), Workflow Deep-Dive, Co-Existence vs Replacement Guide (e.g., SpaceLean + P6 XER or SpaceLean + Procore), 5 Comparison FAQs.
- **Schema Recommendation:** `FAQPage` + `BreadcrumbList` + objective `Table` / `WebPage` (no fabricated aggregate ratings).
- **Internal Linking Plan:** Link from `/compare`, footer `Compare` column (prioritizing AEC rivals ahead of Asana/Notion), `/spacelean-vs-competitors.md`, and `/solutions/*`.
- **Priority:** Critical | **Effort:** High (5–7 days total; batch top 5 first: Primavera P6, SYNCHRO 4D, nPlan, Planera, Buildots)
- **Acceptance Criteria:** All top 10 CSV competitors have factual, non-disparaging comparison pages (`>= 1,200` words each) with `FAQPage` schema.
- **Validation Method:** Inspect rendered tables, verify `sitemap.ts` auto-includes new slugs, check no fabricated competitor claims.

#### Task 2.2: Upgrade `/solutions/for-owners` & `/solutions/for-gcs` + Add Preconstruction & Revit Pages
- **Target Prompt(s):** P2, P4, P7, P10, P13, P15
- **Competitor Gap Addressed:** `alicetechnologies.com/solutions/for-owners`, `procore.com/owners`, `construction.autodesk.com/solutions/owners/`, `alicetechnologies.com/product/preconstruction`, `alicetechnologies.com/alice-model`.
- **Page Type & Target URLs:** Role & Workflow Solution Pages (`lib/solutions-data.ts`)
  - Upgrade `/solutions/for-owners` (add Capital Program Oversight, Contractor Baseline Auditing, Monte Carlo Contingency Governance, Portfolio Risk).
  - Defend & expand `/solutions/for-gcs` (add GC Bid-to-Execution Speed, Trade Stacking, Lookahead-to-CPM Sync, P6/Procore Interoperability).
  - Add `/solutions/revit-to-4d-schedule` (explicitly targeting Revit -> IFC -> Auto-Dependency -> 4D plan workflows).
  - Add `/solutions/preconstruction-bidding` (targeting contractor schedule creation time reduction & optioneering).
- **Schema Recommendation:** `Service` + `Audience` + `FAQPage` + `BreadcrumbList`.
- **Internal Linking Plan:** Cross-link Header/Footer Solutions menu -> new solution pages -> `/space-lean-core/*` & `/compare/*`.
- **Priority:** High | **Effort:** Medium (3–4 days)
- **Acceptance Criteria:** `/solutions/for-owners` and `/solutions/for-gcs` reach `1,400+` words; `/solutions/revit-to-4d-schedule` & `/solutions/preconstruction-bidding` live with `FAQPage` schemas.
- **Validation Method:** Build check + schema validator + verify `sitemap.ts` includes new solution slugs automatically.

---

### Phase 3: Top-of-Funnel Technical Guides & BIM/AI Content Hub (Weeks 6–9)

#### Task 3.1: Publish 8 High-Intent Construction AI, 4D BIM & Delay Recovery Cornerstone Guides
- **Target Prompt(s):** P1, P4, P6, P7, P8, P9, P10, P12, P14, P15
- **Competitor Gap Addressed:** Beats academic PDFs (Prompt 6), Buildots' `/blog/automate-schedule-updates/` (Prompt 14), and shallow Prompt 9 results (only 3 citations!).
- **Recommended Dedicated Articles (`lib/blog-data.ts` -> `/blogs/[slug]`):**
  1. `how-ai-improves-construction-sequencing-resource-planning-delay-recovery` *(Targets P1 directly)*
  2. `create-4d-bim-schedule-without-manual-linking` *(Targets P6 & P15)*
  3. `convert-revit-models-to-construction-schedules` *(Targets P7 & P15)*
  4. `detect-trade-stacking-crew-conflicts-4d-bim` *(Targets P9 & P12)*
  5. `how-to-compare-bim-construction-planning-platforms` *(Targets P8 — buyer evaluation rubric + downloadable RFP checklist)*
  6. `automate-construction-schedule-updates-when-delays-occur` *(Targets P14 directly)*
  7. `compare-ai-construction-scheduling-multi-trade-projects` *(Targets P11 & P13)*
  8. `automatically-map-ifc-bim-task-dependencies` *(Targets P10 whitepaper anchor)*
- **Recommended Sections per Guide:** Executive Summary (40–60 word direct answer block for AI extraction), Problem with Manual CPM/4D, Step-by-Step Technical Architecture/Workflow, Comparison Table / Decision Criteria, Interactive Calculator Embed/CTA (`/tools/critical-path-calculator`), Author Byline + Date + 5 FAQs.
- **Schema Recommendation:** `Article` + `HowTo` + `FAQPage` + `Person` (technical author) + `BreadcrumbList`.
- **Internal Linking Plan:** Each blog post links to >= 2 `/space-lean-core/*` pages, 1 `/solutions/*` page, 1 `/compare/*` page, and `/tools/critical-path-calculator`. Move SaaS/OKR blog links off primary `/blogs` featured slots without breaking URLs.
- **Priority:** High | **Effort:** High (1–2 weeks)
- **Acceptance Criteria:** All 8 articles published at `1,800–2,500` words each with technical diagrams, verified SpaceLean screenshots (from `public/screenshots` / `gantt-chart-scheduling.png`), and valid `Article` + `FAQPage` schemas.
- **Validation Method:** Rich Results check + manual LLM extraction clarity review (first 2 paragraphs cleanly answer the target question).

#### Task 3.2: Build Public Technical Documentation Hub Under `/support` & Interoperability Guides
- **Target Prompt(s):** P6, P7, P10, P14, P15
- **Competitor Gap Addressed:** Bentley ServiceNow KB (`KB0017688`) and Oracle `docs.oracle.com` directly win ChatGPT citations.
- **Affected URLs / Files:** `app/support/page.tsx`, `lib/support-data.ts` (plus dedicated doc/KB subroutes if added, e.g., `/support/docs/[slug]` or `/support/troubleshooting`)
- **Recommended Solution:** Build out real, indexable HTML documentation guides inside the existing Support hub covering: **IFC 2x3 / IFC4 Schema Requirements**, **Revit Export Best Practices for Auto-Scheduling**, **Oracle Primavera P6 `.xer` / `.xml` & MS Project `.mpp` Import/Export**, **Schedule Delay Impact Recovery Workflow**, and **Troubleshooting BIM Parse Errors**.
- **Schema Recommendation:** `TechArticle` / `HowTo` + `FAQPage` + `BreadcrumbList`.
- **Priority:** Medium | **Effort:** Medium (3–5 days)
- **Acceptance Criteria:** Searchable documentation articles live in HTML, indexed in `sitemap.ts`, and cross-linked from `/support` resource cards.
- **Validation Method:** Test `/support` client search returns new technical guides + verify crawlable server-rendered HTML.

---

### Phase 4: Authority, Proof & Third-Party Citation Growth (Weeks 10–12+)

#### Task 4.1: Third-Party Aggregator, Directory & Industry Roundup Outreach (Off-Site AI Visibility)
- **Target Prompt(s):** P3, P4, P5, P11, P13 (highest aggregator citation density!)
- **Competitor Gap Addressed:** `buildalytic.com`, `meansandmethodslab.com`, `getbuiltstack.com`, `stack.cretect.com`, `thedigitalprojectmanager.com`, `construbim.com`, `workyard.com`, `serpastra.com`, `dancumberlandlabs.com` drive **25+ citations** across CSV prompts where vendors cannot rank through their own homepage alone.
- **Recommended Action Plan:**
  - Submit verified product profiles, technical briefings, and demo sandboxes to top cited construction AI directories & publications (`BuiltStack`, `Cretect AI Stack`, `Buildalytic`, `Means and Methods Lab`, `ConstruBIM`, `JobsiteAITools`, `Workyard`, `The Digital Project Manager`, `G2`, `Capterra`).
  - Pitch vendor-neutral technical guest analyses on *Automated IFC Dependency Extraction* and *Self-Healing Multi-Trade Scheduling*.
- **Priority:** High | **Effort:** Medium (Ongoing PR & Partner Marketing)
- **Acceptance Criteria:** SpaceLean profiled or reviewed in >= 5 of the 9 third-party publications cited in `ai-visibility.csv`.
- **Validation Method:** Re-run `ai-visibility.csv` 15-prompt benchmark 30–60 days after third-party inclusions publish.

#### Task 4.2: Publish Verifiable Case Studies, Pilot Metrics & Standards Alignment (buildingSMART / OpenBIM)
- **Target Prompt(s):** P1, P2, P7, P10, P13
- **Competitor Gap Addressed:** `qonic.com` (`buildingSMART` award co-citation on P10), ALICE/nPlan/Buildots enterprise case studies.
- **Recommended Assets:** Publish >= 3 real, verifiable project pilot case studies (even anonymized with real technical scope metrics — e.g., IFC element count, trade count, baseline generation time, P6 export fidelity — only using approved client facts, never fabricated logos/quotes) + document openBIM/IFC compliance cleanly.
- **Priority:** Medium | **Effort:** Medium (3–5 days once customer engineering data is supplied)
- **Acceptance Criteria:** Dedicated `/case-studies` or `/solutions` proof blocks backed by authentic project data and authentic walkthrough videos on `/videos`.
- **Validation Method:** Editorial & legal review confirming 100% factual accuracy.

---

## 12. Summary of Recommended New Pages, Articles & Free Tool Enhancements

| Asset Category | Proposed Slug / Target | Primary Prompt(s) |
|---|---|---|
| **New Comparison Pages (`/compare/*`)** | `spacelean-vs-oracle-primavera-p6`, `spacelean-vs-bentley-synchro-4d`, `spacelean-vs-nplan`, `spacelean-vs-planera`, `spacelean-vs-outbuild`, `spacelean-vs-smartpm`, `spacelean-vs-buildots`, `spacelean-vs-autodesk-navisworks`, `spacelean-vs-procore`, `spacelean-vs-trimble-connect-scheduling` | P4, P5, P7, P8, P11–P15 |
| **New / Upgraded Solution Pages (`/solutions/*`)** | Upgrade `for-owners`, `for-gcs`; add `revit-to-4d-schedule`, `preconstruction-bidding` | P2, P4, P7, P10, P13, P15 |
| **Upgraded Core Pages (`/space-lean-core/*`)** | All 8 pages (`ai-sequencing`, `resequencing`, `risk-analysis`, `monte-carlo`, `bim-selection`, `gantt-chart-scheduling`, `task-management`, `kanban`) | P1, P3–P6, P9, P10, P12, P14, P15 |
| **New Technical Blog Guides (`/blogs/*`)** | 8 deep construction AI & 4D BIM guides listed in Task 3.1 | P1, P6–P11, P13–P15 |
| **Free Tool Enhancements (`/tools/*`)** | Cross-link `/tools/critical-path-calculator` with new *4D BIM Task-to-Element Readiness Checker* & *Schedule Quality Check (DCMA Readiness)* presets | P4, P6, P12 |

---

## 13. Measurement & Validation Plan

1. **Pre-Implementation Baseline Snapshot (Already Captured):**
   - `1 / 15` (`6.7%`) prompt mention rate in `ai-visibility.csv` (`2026-12-01`).
   - `1 / 136` (`0.7%`) total citation URL share (`spacelean.ai/solutions/for-gcs` only).
2. **Post-Phase Technical Gates (Verify Before Proceeding to Next Phase):**
   - **Schema & DOM Validation:** Google Rich Results Test + Schema.org validator passes on `/`, `/features`, `/space-lean-core/*`, `/solutions/*`, `/compare/*`, `/blogs/*`, and `/support` with zero `AggregateRating` or missing-schema warnings.
   - **Crawl & Indexation Verification:** Check `OAI-SearchBot`, `Bingbot`, and `Googlebot` indexation of all new `/compare/*`, `/blogs/*`, and `/solutions/*` URLs via Google Search Console & Bing Webmaster Tools (`ChatGPT` relies heavily on Bing/search indexation via `OAI-SearchBot`).
   - **Entity Purity Audit:** Inspect sitewide footer/schema anchors to confirm zero SaaS OKR/sprint leakage on core conversion/product pages.
3. **AI Visibility Re-Testing Cadence (Monthly & Post-Release):**
   - Re-run the exact **15 prompts** from `ai-visibility.csv` across **ChatGPT**, **Perplexity**, **Claude**, and **Google AI Overviews** at **Day 30**, **Day 60**, and **Day 90**.
   - **Track Both Full-Answer Mentions AND Citation URLs:** Do not rely solely on automated brand tags (which missed `nPlan`, `Planera`, `Buildots`, and `SmartPM` in the baseline CSV); inspect full response text and cited domains for every prompt.
   - **Target Progression (Hypotheses Requiring Empirical Tracking — Not Guarantees):**
     - **Phase 1–2 Completion (Day 30–45):** Expand citations on **Prompts 4, 7, 9, 10, 14, 15** via upgraded `/space-lean-core/*`, `/solutions/*`, and P6/SYNCHRO/nPlan/Buildots comparisons.
     - **Phase 3–4 Completion (Day 60–90):** Capture shortlists on **Prompts 2, 3, 5, 6, 8, 11, 12, 13** as technical guides index and third-party construction AI aggregators update their roundups.

---

### Next Step for Review
Please review the findings and proposed 4-phase task roadmap in this report. Let me know which phases or specific tasks (starting with **Phase 1: Entity Purity, Trust Hygiene, Core Page Expansion & AI Manifest Sync**) you approve for implementation.
