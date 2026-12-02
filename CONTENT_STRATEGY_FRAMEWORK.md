# Website Content Strategy Framework

A reusable method for planning site architecture, page structure, copy volume, and copywriting for any website. It works by benchmarking a strong reference site, extracting its patterns, and adapting them to your own product and audience.

> Use patterns, never copy text. The reference site teaches structure and proportion, not wording.

---

## How to use this framework

| Phase | Output | Section |
|---|---|---|
| 0. Intake | Filled-in brief | [Phase 0](#phase-0--intake) |
| 1. Benchmark | Measured reference data | [Phase 1](#phase-1--benchmark-a-reference-site) |
| 2. Architecture | Section map, URL rules, navigation | [Phase 2](#phase-2--site-architecture) |
| 3. Page templates | One template per page type | [Phase 3](#phase-3--page-type-templates) |
| 4. Copy rules | Writing standards | [Phase 4](#phase-4--copywriting-rules) |
| 5. Volume targets | Word and section targets | [Phase 5](#phase-5--copy-volume-targets) |
| 6. Linking | Internal linking rules | [Phase 6](#phase-6--internal-linking) |
| 7. AI visibility | Machine-readable layer | [Phase 7](#phase-7--ai-visibility-layer) |
| 8. Audit | Gap table for your own site | [Phase 8](#phase-8--audit-your-own-site) |
| 9. Execution | Ordered rollout and QA | [Phase 9](#phase-9--execution-order-and-qa) |

Run the phases in order. Do not write templates (Phase 3) before the architecture (Phase 2) is settled, or you will rewrite pages that later get merged.

---

## Phase 0 — Intake

Fill this in before any analysis. Every later decision depends on it.

### 0.1 Site brief

| Field | Answer |
|---|---|
| Site name and URL | |
| What it sells (one sentence) | |
| Primary reader (role, seniority) | |
| Reader's top problem (one sentence) | |
| Reader's buying stage mix (aware / comparing / ready) | |
| Primary conversion (demo, trial, purchase, download) | |
| Secondary conversion | |
| Products or services (list) | |
| Industries or segments served | |
| Competitors (3 to 5) | |
| Reference site(s) to benchmark (1 to 3) | |
| Geography and languages | |

### 0.2 Constraints

| Constraint | Effect on the plan |
|---|---|
| No customer proof (new product) | Replace proof with worked examples, specific product facts, demos, and tools. See [4.6](#46-writing-without-customer-proof). |
| Small team | Fewer page types, stronger templates, less content. |
| Regulated claims | Add a claims-review step to QA. |
| Existing site | Run the [audit](#phase-8--audit-your-own-site) before any restructuring. |
| New site | Design architecture first, then build templates. |

### 0.3 Choosing a reference site

A good reference site:
- Sells a similar kind of product (B2B software, B2C, services, marketplace).
- Is mature, with a large and consistent content base.
- Has a public sitemap.

Different products can still teach structure, but tone and depth must be re-tuned. For example, a tool sold to analysts can be more technical than one sold to site supervisors.

---

## Phase 1 — Benchmark a reference site

### 1.1 Collect the URL inventory

1. Read `/robots.txt` and note disallowed paths. Do not crawl them.
2. Read `/sitemap.xml`. If it is an index, read every child sitemap.
3. Deduplicate URLs and exclude sitemap files themselves.
4. Note that a sitemap URL count is not a page count. It can include files, redirects, and aliases.

Respect the site's terms and crawl rules. Use a low request rate. If a plain HTTP request is blocked (for example 403), use a normal browser session rather than trying to bypass the protection.

### 1.2 Classify URLs

Count URLs by first path segment, then by first two segments, then by depth.

| Metric | Why it matters |
|---|---|
| Share of URLs per section | Shows where the site invests content. |
| Maximum and typical depth | Shows how flat the architecture is. |
| Single-segment pages | Usually the money pages (industries, products). |
| Query-string filters in links | Shows how lists are handled without creating thin pages. |

### 1.3 Sample pages by type

Pick pages evenly spaced through each type's URL list, not just the top ones.

| Type | Sample size |
|---|---|
| Homepage | 1 |
| Each commercial page type (industry, product, feature) | 4 to 6 |
| Educational hub or explainer | 2 to 4 |
| Proof page (case study, customer, testimonial) | 4 to 6 |
| Blog or article, recent and old | 4 each |

Small samples give ranges, not exact averages. Report ranges.

### 1.4 What to record per page

| Field | How |
|---|---|
| Visible word count | Count text after removing header, footer, nav, cookie banner, and sidebar. |
| H1 count | Should be 1. |
| H2 and H3 counts | Structure depth. |
| H2 text, in order | Section order, the most useful signal. |
| FAQ present | Yes or no. |
| CTA link count and labels | Conversion pattern. |
| Image count | Visual density. |
| Opening block | Definition, problem, or promise. |
| Closing block | Related content, CTA, or FAQ. |

See [Appendix A](#appendix-a--measurement-script) for a script.

### 1.5 Measurement pitfalls

- **Sidebar and related-post inflation.** Tag lists and related blocks can add 150 to 300 words. Strip them or note them.
- **Boilerplate pages.** If several pages return the same word count to the word, the template is doing the work. Exclude them from averages.
- **Aliased URLs.** Two URLs can return the same page. Count once.
- **Client-side rendering.** Wait for content to load before counting. Pages that render sections on the client can undercount.
- **Cookie banners.** Remove them from text counts.
- **Footer and nav false positives.** A footer link to "FAQ" makes a naive `/faq/` text test pass on every page. Test for FAQ headings, and count CTAs, only inside the page body after removing header, footer, nav and aside.
- **Compare like with like.** Measure your site and the reference site with the same script. CTA and link counts are not comparable if one run includes header and footer links and the other does not.
- **Image counts.** Lazy-loaded, background and SVG images may not appear as `img` elements. Treat zero as "none detected".
- **Large automation output.** Return one compact line per page (pipe-separated) instead of nested objects, so results stay inline and are not overwritten by page snapshots.

---

## Phase 2 — Site architecture

### 2.1 Principles

1. **Few top-level sections.** Aim for 4 to 6 navigation items.
2. **Shallow depth.** No page deeper than 3 URL levels.
3. **One owner page per intent.** If two pages answer the same search or buyer question, merge them or differentiate them clearly.
4. **Separate content by job.** Teaching, selling, and proof live in different sections.
5. **Filters, not pages.** Use query-string or on-page filters for tag and category lists to avoid hundreds of thin pages.
6. **Short, predictable URLs.** Money pages sit at or near the root.

### 2.2 Section model

| Section | Job | Typical page types | URL pattern |
|---|---|---|---|
| Industries or Solutions | Sell to a segment | Industry page | `/{industry}/` |
| Product | Sell the product | Product, feature, integration | `/features/{feature}/` or `/{product}/` |
| Learn | Teach and build authority | Explainer hub, method page, glossary, guide | `/learn/{topic}/` |
| Resources | Support evaluation | Case study, template, tool, report | `/resources/{type}/{slug}/` |
| Blog | Timely and long-tail content | Post | `/blog/{slug}/` |
| Compare | Capture comparison intent | Comparison, alternatives | `/compare/{competitor}/` |
| Company | Trust | About, careers, contact, security | `/company/{page}/` |
| Conversion | Capture action | Pricing, demo, trial, download | `/pricing/`, `/demo/` |

Not every site needs every section. Drop what you cannot maintain.

### 2.3 Hub-and-spoke model

```mermaid
flowchart TD
  Home --> Industries
  Home --> Product
  Home --> Learn
  Home --> Resources
  Home --> Compare
  Industries --> IndustryPage[Industry page]
  Product --> FeaturePage[Feature page]
  Learn --> Hub[Explainer hub]
  Hub --> Method[Method or concept pages]
  Resources --> Proof[Case studies and examples]
  IndustryPage -.links to.-> FeaturePage
  IndustryPage -.links to.-> Proof
  FeaturePage -.links to.-> IndustryPage
  Hub -.links to.-> FeaturePage
  Proof -.links to.-> Proof
```

Rules:
- Every industry page links to the features it relies on and to its proof.
- Every feature page links to the industries that use it.
- Every hub links to the product page that solves the problem it explains.
- Every proof or blog page ends with related items.

### 2.4 Navigation

- 4 to 6 top-level items plus one primary CTA button.
- Mega-menus only if a section has more than 6 children.
- Footer carries the long tail: every section's main pages, legal, and company links.
- An HTML sitemap page gives crawlers and users a full map.

### 2.5 Intent ownership map

Create a table. One row per search or buyer intent, exactly one owner URL.

| Intent / keyword group | Owner URL | Supporting URLs | Action if duplicate |
|---|---|---|---|
| | | | Merge, redirect, or differentiate |

When two pages compete, choose one:
- **Merge** and 301 redirect if the content overlaps by more than about 60 percent.
- **Differentiate** if audiences differ. Give each a unique H1, value proposition, FAQ, and comparison data.
- **Noindex** low-value variants until the site has authority.

### 2.6 URL rules

- Lowercase, hyphen-separated, no dates in evergreen URLs.
- Descriptive slugs, 3 to 6 words.
- One canonical URL per page, self-referencing absolute canonicals.
- Redirect retired URLs with a 301.

---

## Phase 3 — Page type templates

Every page type gets a fixed section order. Consistency lets a team scale content without quality drift.

Each template below lists: purpose, section order, word target, and required elements. Word targets are starting points derived from the benchmark in [Appendix B](#appendix-b--reference-benchmark-data). Tune them to your reader.

### 3.1 Homepage

**Purpose:** orient, qualify, route.
**Target:** 1,500 to 2,700 words.

| # | Section | Content |
|---|---|---|
| 1 | Hero | H1 with the reader's problem or outcome, one-sentence promise, primary CTA, secondary CTA |
| 2 | Who it is for | Segments or industries, each linking to its page |
| 3 | Why the category matters | 4 to 6 short benefits (problem-first) |
| 4 | Product differentiators | 5 to 7 items, each linking to a feature page |
| 5 | How it works | 3 to 5 steps |
| 6 | Trust section | Credentials, security, methodology (see [4.6](#46-writing-without-customer-proof)) |
| 7 | FAQ | 4 to 6 questions |
| 8 | Closing CTA | One action |

### 3.2 Industry or segment page

**Purpose:** convince one segment that the product fits their work.
**Target:** 1,000 to 1,700 words.

| # | Section | Content |
|---|---|---|
| 1 | Hero | Segment-specific H1, one-sentence value, CTA |
| 2 | Segment problems | 3 to 5 pains in the segment's language |
| 3 | How the product solves each | One short block per pain |
| 4 | Example workflow or model | A concrete walk-through |
| 5 | Features used | Links to feature pages |
| 6 | Evidence | Case studies, sample outputs, or demos |
| 7 | FAQ | 4 to 6 segment-specific questions |
| 8 | CTA | One action |

All industry pages share one template and differ in content, not layout.

### 3.3 Product or feature page

**Purpose:** explain one capability and move to trial or demo.
**Target:** 850 to 1,400 words.

| # | Section | Content |
|---|---|---|
| 1 | Hero | Outcome-led H1, one-sentence description, CTA |
| 2 | Section nav | Anchor links to the sections below |
| 3 | Pain | What goes wrong without this |
| 4 | Capability walk-through | 4 to 7 sub-sections, each: H3, 40 to 80 words, one visual |
| 5 | Where it is used | Links to industry pages |
| 6 | Plans or availability | If relevant |
| 7 | Learn more | Docs, guides, related posts |
| 8 | Trial or demo CTA | One action |
| 9 | FAQ | 4 to 6 questions |
| 10 | Related content | 3 links |

### 3.4 Explainer hub ("Why X" or "What is X")

**Purpose:** teach the category, build authority, route to the product.
**Target:** 1,100 to 1,500 words.

| # | Section | Content |
|---|---|---|
| 1 | Definition | 40 to 60 word self-contained answer |
| 2 | Benefits | 5 to 6 short benefit blocks |
| 3 | Worked example | One real-feeling scenario with steps and numbers you can support |
| 4 | Types or methods | Links to concept pages |
| 5 | FAQ | 5 to 7 questions |
| 6 | Next step | Link to the product page that solves the problem |

### 3.5 Concept or method page

**Purpose:** go deep on one concept under a hub.
**Target:** 550 to 900 words.

| # | Section | Content |
|---|---|---|
| 1 | Definition | One paragraph |
| 2 | When to use it | 3 to 5 bullets |
| 3 | How it works | 3 to 5 steps |
| 4 | How the product supports it | Link to feature page |
| 5 | Next step | CTA or related concept |

### 3.6 Proof page (case study or worked example)

**Purpose:** show the product working.
**Target:** 1,200 to 1,800 words.

| # | Section | Content |
|---|---|---|
| 1 | Overview | Who, what, headline result |
| 2 | Problem | The situation and constraints |
| 3 | Solution | What was built or done, with visuals |
| 4 | Results | Measured outcomes |
| 5 | Similar examples | 2 to 3 links |
| 6 | Download or CTA | One action |

Without real customers, publish **worked examples** with this same structure and label them clearly as illustrative.

### 3.7 Blog post

**Purpose:** capture long-tail and educate.
**Target:** 1,300 to 2,500 words for substantive posts.

| # | Section | Content |
|---|---|---|
| 1 | Title | Question or outcome-led |
| 2 | Opening | Direct answer in the first 60 words |
| 3 | Body | 5 to 9 H2s, question or topic style |
| 4 | FAQ | 3 to 5 questions |
| 5 | Closing CTA | Link to a product or hub page |
| 6 | Related posts | 3 links |

Avoid older-style posts with no H2s. They are hard to scan and weak for search.

### 3.8 Comparison page

**Purpose:** capture "X vs Y" and "alternative to X" intent.
**Target:** 1,200 to 1,800 words.

| # | Section | Content |
|---|---|---|
| 1 | Summary verdict | Who should pick which, in 3 to 4 sentences |
| 2 | Comparison table | Same rows on every comparison page |
| 3 | Differences that matter | 3 to 5 short sections |
| 4 | Pricing and fit | Only facts you can verify |
| 5 | FAQ | 4 to 6 questions |
| 6 | CTA | One action |

Be factual and fair. Verify every claim about a competitor.

### 3.9 Glossary term

**Purpose:** capture definitional queries and feed AI answers.
**Target:** 150 to 400 words.

Definition (40 to 60 words), why it matters, example, related terms (3), related product page (1).

### 3.10 Tool or calculator page

**Purpose:** earn links and qualify leads.
**Target:** 300 to 600 words around the tool.

Tool, how to use it, how results are calculated, FAQ (3), CTA.

### 3.11 Pricing page

**Purpose:** remove purchase friction.
**Target:** 400 to 900 words.

Plans, feature table, who each plan fits, FAQ (5 to 8, including billing and security), CTA. Add a machine-readable version (see [Phase 7](#phase-7--ai-visibility-layer)).

### 3.12 Template governance

- Build each template as one shared component or layout.
- Store page-specific content in data files, not in the layout.
- Add a lint or review step that checks section order and word range.

---

## Phase 4 — Copywriting rules

### 4.1 Headings

- One H1 per page, containing the primary topic.
- H2s should read as a standalone outline of the page.
- Prefer benefit or question headings ("Why X matters", "How does X work?") over labels ("Overview").
- Keep headings under 70 characters.

### 4.2 Block size

- One idea per block, 40 to 80 words.
- Open each section with the answer, then explain.
- Aim for sentences of 15 to 22 words, with plain words over jargon.

### 4.3 Page opening

Pick one:
- **Definition**: for educational pages.
- **Problem**: for commercial pages. Name the reader's pain first.
- **Outcome**: for feature pages.

### 4.4 CTAs

- One primary action per page, one secondary.
- Use specific labels ("Request a demo", "Download the checklist") over generic ones ("Learn more").
- Repeat the primary CTA at the top and bottom. Avoid more than two competing actions.

### 4.5 Evidence and claims

- Every number needs a source or a method you can state.
- Avoid unsupported superlatives ("best", "leading", "#1").
- Mark illustrative examples as illustrative.
- Prefer exact figures over vague ones.

### 4.6 Writing without customer proof

When you have no clients or case studies yet:

| Instead of | Use |
|---|---|
| Customer logos | Technical credentials, standards, security practices |
| Testimonials | Worked examples with step-by-step detail |
| Case study results | Product facts: number of defect types, supported formats, accuracy method |
| "Trusted by" | "How it works", open methodology, sample outputs |
| Social proof | Live demos, free tools, downloadable samples |

Never fabricate clients, quotes, or results.

### 4.7 Tone

Define three tone sliders for your brand and write them down:

| Slider | Options |
|---|---|
| Formality | Casual ... Formal |
| Technical depth | Plain ... Expert |
| Voice | Directive ... Collaborative |

Keep reader language: use the words your reader uses in their own searches.

### 4.8 Style checklist

- Active voice.
- No filler ("very", "really", "in order to").
- Consistent terminology. Keep a glossary of approved terms and product names.
- Spell out acronyms once.

---

## Phase 5 — Copy volume targets

Set a word range per page type. These ranges come from the reference benchmark and should be adjusted to your reader and topic.

| Page type | Target words | H2 count | FAQ | CTA links |
|---|---|---|---|---|
| Homepage | 1,500 to 2,700 | 8 to 14 | Yes (4 to 6) | 8 to 20 |
| Industry or segment | 1,000 to 1,700 | 4 to 6 | Yes | 5 to 12 |
| Product or feature | 850 to 1,400 | 6 to 12 | Yes | 6 to 15 |
| Explainer hub | 1,100 to 1,500 | 6 to 9 | Yes | 3 to 8 |
| Concept page | 550 to 900 | 3 to 5 | Optional | 3 to 6 |
| Proof page | 1,200 to 1,800 | 4 to 6 | No | 2 to 4 |
| Blog post (substantive) | 1,300 to 2,500 | 5 to 9 | Where useful | 2 to 4 |
| Comparison | 1,200 to 1,800 | 5 to 8 | Yes | 3 to 6 |
| Glossary term | 150 to 400 | 1 to 3 | No | 1 to 2 |
| Tool page | 300 to 600 | 2 to 4 | Yes (3) | 2 to 3 |
| Pricing | 400 to 900 | 3 to 6 | Yes | 3 to 6 |

### Guidance

- Volume should match intent. A glossary entry that pads to 1,000 words is worse than a tight 250.
- Within a page, give more depth to the sections that answer the reader's decision questions.
- Do not pad to hit a number. Cut where a block has no new information.

---

## Phase 6 — Internal linking

### 6.1 Required link blocks

| Page type | Must link to |
|---|---|
| Homepage | Every top-level section and primary conversion page |
| Industry | 3 to 5 features, 2 to 3 proof pages, pricing or demo |
| Feature | 2 to 4 industries, 2 to 3 related features, 1 hub |
| Hub | 3 to 6 concept pages, 1 to 2 product pages |
| Concept | Parent hub, 1 product page, 2 related concepts |
| Proof | 2 to 3 similar proof pages, 1 feature page |
| Blog | 3 related posts, 1 product or hub page |
| Glossary | 3 related terms, 1 product page |

### 6.2 Link rules

- Use descriptive anchor text, not "click here".
- Every page reachable within 3 clicks of the homepage.
- No orphan pages. Every page must have at least one inbound link from a relevant page.
- Link from high-authority pages (homepage, hubs) to pages you want indexed.

### 6.3 Related content block

End every page with a related block. It keeps readers moving and spreads authority.

---

## Phase 7 — AI visibility layer

AI systems summarize and cite pages that are easy to parse. Add:

| Element | Purpose |
|---|---|
| 40 to 60 word definition near the top | A self-contained answer to quote |
| FAQ sections with matching `FAQPage` schema | Question-and-answer pairs |
| Comparison tables | Structured, extractable facts |
| Named authors and "last updated" dates | Trust signals |
| Descriptive, outline-style H2s | Lets a model skim the page |
| `llms.txt` | Short index of key pages and what the product does |
| `llms-full.txt` | Longer description with FAQ and key links |
| Machine-readable pricing file (for example `pricing.md`) | Lets agents read plans |
| `robots.txt` rules for AI crawlers | Decide which AI bots may crawl |
| Schema: `Organization`, `SoftwareApplication` or `Product`, `Article`, `BreadcrumbList`, `FAQPage` | Structured meaning |

Notes:
- Allowing AI crawlers does not guarantee citations. Measure instead of assuming.
- Keep `llms.txt` in sync with architecture changes.
- Track citations by asking a fixed list of questions across AI tools on a schedule and recording whether your site is cited.

---

## Phase 8 — Audit your own site

Run before restructuring. The output is a gap table.

### 8.1 Inventory

List every public page with: URL, page type, word count, H1, H2 count, FAQ yes/no, CTA count, inbound internal links, indexed yes/no.

### 8.2 Gap table

| Page type | Your pages | Your avg words | Target | Gap | Missing FAQ | Missing sections | Notes |
|---|---|---|---|---|---|---|---|

### 8.3 Architecture audit

| Check | Pass condition |
|---|---|
| Top-level nav items | 4 to 6 |
| Maximum URL depth | 3 |
| Duplicate-intent pages | 0, or documented differentiation |
| Orphan pages | 0 |
| Pages with more than one H1 | 0 |
| Pages without a unique title and description | 0 |
| Pages without a canonical | 0 |
| Thin pages (below the range minimum) | Listed and scheduled |

### 8.4 Priority scoring

Score each gap:

$$
\text{Priority} = \frac{\text{Business value} \times \text{Traffic or intent potential}}{\text{Effort}}
$$

Rate each factor 1 to 5. Fix the highest scores first.

---

## Phase 9 — Execution order and QA

### 9.1 Order of work

1. Intake and benchmark (Phases 0 and 1).
2. Architecture and intent map (Phase 2). Resolve duplicates here.
3. Templates and component build (Phase 3).
4. Copy rules and tone sheet (Phase 4).
5. Rewrite or write money pages: homepage, industry, product.
6. Hubs and concept pages.
7. Proof or worked-example pages.
8. Blog and glossary on a recurring calendar.
9. AI visibility layer and schema.
10. Measure, refresh, repeat.

### 9.2 Page brief template

Use one per page before writing.

```
URL:
Page type:
Owner intent (primary query / buyer question):
Reader and stage:
Primary CTA:
Secondary CTA:
H1:
Opening block type (definition / problem / outcome):
Section outline (H2s in order):
FAQ questions:
Evidence available (facts, examples, data):
Internal links in:
Internal links out:
Schema types:
Word target:
Owner / reviewer:
```

### 9.3 Pre-publish QA checklist

- [ ] One H1, outline-style H2s
- [ ] Word count within the page-type range
- [ ] Opening block matches the page type
- [ ] Primary CTA present at top and bottom
- [ ] FAQ present where the template requires it, with schema
- [ ] Every number sourced or marked illustrative
- [ ] No unsupported superlatives
- [ ] Unique title tag (under about 60 characters) and meta description (under about 160)
- [ ] Self-referencing canonical
- [ ] Required internal links present
- [ ] Related block at the end
- [ ] Alt text on images
- [ ] Reviewed for terminology and tone

### 9.4 Maintenance rhythm

| Cadence | Task |
|---|---|
| Monthly | Publish per the content calendar, check indexation, check AI citation list |
| Quarterly | Refresh top pages, merge or prune thin pages, review the intent map |
| Annually | Re-benchmark the reference site, revisit templates and word ranges |

### 9.5 Local-repository implementation protocol (AI/operator)

Use this protocol when a site-specific plan is placed in or opened alongside the website's local repository. A plan based on a public sample is a hypothesis; it is not permission to skip the local audit. The implementing agent should continue from inventory through implementation and verification rather than returning only recommendations.

#### A. Establish the local project and constraints

1. Confirm the repository root, working-tree changes, package/runtime, framework, route mechanism, CMS/data sources, shared templates, and available lint/type/test/build commands. Do not overwrite or stage unrelated user changes.
2. Read the site-specific plan, this framework, repository instructions, and any project content/brand/legal guidance.
3. Keep the product/site scope from the plan. Ask only when a necessary decision is not inferable (for example, permission to remove content, change URLs, publish claims, or choose between materially different product facts).
4. Preserve existing URLs and substantive content by default. Do not delete, redirect, noindex, merge, or rewrite existing material as a routine content-depth task. Propose such changes separately and obtain approval. Add depth and distinctions without creating unsupported claims.

#### B. Build a complete page inventory

1. Gather routes from all applicable sources: XML sitemap(s) and sitemap indexes; robots.txt sitemap references; framework route files (static, dynamic, localized); CMS/content data; navigation and internal links; and generated/static route configuration. Check redirects and aliases without treating them as unique canonical pages.
2. Reconcile sources into one inventory. Record URL/route, source, route type, canonical/indexability when determinable, page template, language/locale, and whether it is public content or an app/API/admin/error route.
3. Include every in-scope public, indexable product, feature, solution, role, industry, resource, comparison, pricing, trust, and company page. Do not silently substitute a small sample. Exclude private/authenticated, API, utility, and error routes from marketing-copy measurement, but record exclusion reasons.
4. Report totals and exclusions. If dynamic routes cannot be exhaustively enumerated from code/data, identify that limitation and use the public sitemap/CMS export as the route source; do not claim full coverage without evidence.

#### C. Audit every in-scope page before editing

For every URL, collect and retain at least: HTTP/render status; canonical; title and description; H1 count/text; H2/H3 outline; visible main-body word count after removing header/footer/navigation/sidebars/cookie UI; content type/intent; FAQ and matching visible content/schema; primary CTA; internal links in/out; and notable claims requiring verification. Record the measurement method and failures.

1. Prefer local rendered pages for client-rendered content. If the project cannot run, use source/template/data analysis and label that result as source-derived, not rendered. Do not silently report missing or failed pages as zero words.
2. Use one consistent body-extraction method for the whole site. Exclude repeated chrome and duplicated related-content blocks consistently; keep an audit log of skipped or inaccessible routes.
3. Group pages by type and intent, then compute page-level and per-type counts (count, median, mean, range). Separate unlike page types; do not let an overall average mask short pages or let a few long pages imply healthy coverage.
4. Detect potential duplicate intent from title/H1/outline/content and internal links. Flag for review only: do not automatically merge or delete pages. Distinguish shared-template copy from genuinely unique page content.
5. Prioritize using plan fit, user/buyer value, evidence readiness, risk, search/conversion data when available, and effort. Do not invent traffic, rankings, customer outcomes, or product facts.

#### D. Implement the site-specific plan

1. Map every in-scope URL to a plan page group or mark it “out of scope / needs owner decision.” Maintain a tracker with URL, finding, planned action, evidence/reviewer, status, and changed files.
2. Compare the full local audit with the plan’s sampled baseline and recommendations. Update priorities when the live code contradicts the plan; current verified product facts and owner instructions take precedence over preliminary public observations.
3. Implement concrete plan-aligned, evidence-ready changes in manageable batches, starting with highest-value pages. Work across all relevant pages, not only the sample URLs. Update shared templates/data models where that safely benefits a page group, but retain page-specific facts and wording. Do not pause for approval on routine additive work already called for by the plan; pause or flag when facts are uncertain or a destructive/scope-changing decision is required.
4. Add content only when it answers a distinct reader question: workflow, inputs/outputs, roles, limitations, implementation, examples, plan boundaries, FAQs, or useful links. Do not pad to hit a word count. Mark hypothetical examples as illustrative.
5. Verify all numeric, customer, performance, security, certification, legal, pricing, compatibility, and competitor claims against current first-party/product-owner sources. If not verifiable, do not introduce them; flag them for review. Regulated guidance needs a qualified reviewer and authoritative sources.
6. Preserve local changes. Do not stage, commit, push, publish, or modify live services unless explicitly requested.

#### E. Verify coverage and completion

1. Re-run the same audit on all modified pages and the full inventory where practical. Show which routes were inspected, changed, unchanged, blocked, or excluded; report per-type measures before/after without presenting the sample as a site-wide result.
2. Run the project’s relevant lint, type-check, tests, and production build. Check broken internal links/canonicals, duplicate/missing metadata, heading structure, rendered content, schema parity, and responsive/accessibility issues where tools are available.
3. Update the implementation tracker and site-specific plan with completed work, remaining work, blockers, test outcomes, and date. “Complete” means all in-scope routes were accounted for, all approved actions were implemented, and verification passed—or the remaining exceptions are explicitly listed.
4. Never claim “all pages analyzed” unless the inventory and tracker demonstrate route coverage. If a batch cannot be completed in one session, persist progress in the plan/tracker and resume from the first unprocessed URL.

### 9.6 Success metrics

| Metric | Source |
|---|---|
| Indexed pages vs. submitted | Search console |
| Impressions and clicks per page type | Search console |
| Conversion events per page type | Analytics |
| Share of pages meeting template spec | Audit script |
| AI citations on a fixed question list | Manual tracking |

---

## Appendix A — Measurement script

Run in a Playwright session on a page. It returns word count (body content only), heading counts, FAQ presence, CTA count, table count, internal links, schema types and title/meta lengths. All counts use the cleaned body clone `c`, so header, footer and nav links do not inflate them.

```js
await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
await page.waitForTimeout(1200);
return await page.evaluate(() => {
  const c = document.body.cloneNode(true);
  c.querySelectorAll(
    'header,footer,nav,aside,script,style,noscript,[class*="cookie"],[id*="cookie"]'
  ).forEach(e => e.remove());
  const text = c.innerText.replace(/\s+/g, ' ').trim();
  const ld = [...document.querySelectorAll('script[type="application/ld+json"]')]
    .map(s => s.textContent).join(' ');
  const meta = document.querySelector('meta[name=description]')?.content || '';
  return [
    text ? text.split(' ').length : 0,                       // words
    c.querySelectorAll('h2').length,                          // h2
    c.querySelectorAll('h3').length,                          // h3
    c.querySelectorAll('img').length,                         // images
    [...c.querySelectorAll('h1,h2,h3,h4,summary')]
      .some(e => /faq|frequently asked/i.test(e.innerText)) ? 1 : 0,  // FAQ heading
    /FAQPage/.test(ld) ? 1 : 0,                               // FAQ schema
    [...c.querySelectorAll('a,button')].filter(a =>
      /try|download|contact|demo|get started|learn more|read more|buy|purchase|request|book|start/i
        .test(a.innerText)).length,                           // CTAs in body
    c.querySelectorAll('table').length,                       // tables
    c.querySelectorAll('a[href^="/"]').length,                // internal links
    document.title.length,                                    // title length
    meta.length,                                              // meta length
  ].join('|');
});
```

Loop over a URL list with a delay between requests, collect one line per page, and retry once on network errors.

URL-pattern analysis from a saved URL list:

```bash
# URLs per first path segment
sed -E 's#https://[^/]+/?##' urls.txt | awk -F/ '{print ($1==""?"(root)":$1)}' | sort | uniq -c | sort -rn
# URLs per first two segments
sed -E 's#https://[^/]+/?##' urls.txt | awk -F/ 'NF>1{print $1"/"$2}' | sort | uniq -c | sort -rn
# Depth distribution
sed -E 's#https://[^/]+/?##; s#/$##' urls.txt | awk -F/ '{print NF}' | sort -n | uniq -c
```

## Appendix B — Reference benchmark data

Measured from a B2B simulation-software site (AnyLogic) on 2026-11-28 across about 65 unique pages in three browser runs. Samples are still small for some types, so treat these as indicative ranges.

### B.1 Copy volume (visible words, header, footer, nav and sidebar excluded)

| Page type | Pages measured | Average | Range |
|---|---|---|---|
| Homepage | 1 | about 2,700 | n/a |
| Industry page | 14 | about 1,250 | 914 to 1,740 |
| Feature page | 5 | about 1,100 | 840 to 1,350 |
| Feature hub (index) | 1 | about 1,740 | n/a |
| Library or product-module page | 5 | about 1,460 | 1,430 to 1,500 |
| AI sub-feature page | 2 | about 740 | 706 to 778 |
| Method page | 4 | about 655 | 590 to 750 |
| "Why X" hub | 1 | about 1,230 | n/a |
| Getting-started or download page | 3 | about 1,210 | 1,060 to 1,370 |
| Case study | 6 | about 1,550 | 1,300 to 1,775 |
| Recent blog post | 5 | about 2,100 | 1,300 to 3,200 |
| Older blog post or article | 6 | about 750 | 720 to 1,100 (sidebar-inflated) |
| Company and support pages | 7 | about 590 | 220 to 1,080 |

Caveats:
- Sidebar blocks inflate blog and article counts. Three client pages returned identical counts (template boilerplate) and were excluded.
- Two library-type groups (industry and library pages) have near-identical structure, so their narrow ranges reflect a shared template, not independent writing.
- A timeline page measured 6,689 words and is an outlier, excluded from averages.
- Four URLs failed in the third run: two navigation errors or timeouts, and two root-level paths that returned HTTP 500 while their `/features/` versions loaded. They are not counted.

### B.2 Architecture (1,925 sitemap URLs)

| Section | URLs | Share |
|---|---|---|
| `/resources/` (articles, case studies, events, videos, books) | 1,041 | 54% |
| `/blog/` | 575 | 30% |
| `/company/` (clients, partnerships) | 244 | 13% |
| `/features/` | 24 | 1% |
| Root-level industry pages | about 30 | 2% |
| `/use-of-simulation/` | 5 | under 1% |

- Maximum depth: 3 levels. 1,288 URLs at depth 3, 604 at depth 2, 32 at depth 1.
- Primary navigation: Industries, Product, Purchase, Resources, Company, plus a free-trial button.
- Lists use query-string filters (`?industry=`, `?tag=`, `?type=`).

### B.3 Observed H2 order by page type

| Page type | H2 order |
|---|---|
| Industry | Case studies, example models, trust logos, closing process copy (5 H2s and 10 to 12 H3s on all 14 industry pages measured) |
| Library or module | 12 H2s, 31 H3s, an FAQ, 24 to 25 CTAs and about 79 images on all 5 pages measured |
| Feature | Workflow, capabilities, industries, plans, learn more, try CTA, FAQ, blog |
| Hub | Six benefits, worked example, FAQ, white-paper CTA |
| Case study | Overview or About, Problem, Solution, Results, Similar, brochure CTA |
| Recent blog | Topic or question H2s, FAQ near the end, closing CTA, related posts |

### B.4 Observed weaknesses to avoid

- Older posts and research articles have a single H2 ("Related posts"), so they are hard to scan.
- Client pages use identical boilerplate.

## Appendix C — Adapting to a new site: quick start

1. Fill [0.1](#01-site-brief) and [0.2](#02-constraints).
2. Choose 1 to 3 reference sites ([0.3](#03-choosing-a-reference-site)).
3. Build a URL inventory and measure a sample ([Phase 1](#phase-1--benchmark-a-reference-site)).
4. Draft the section map and intent ownership table ([Phase 2](#phase-2--site-architecture)).
5. Pick the page types you will actually build, and keep their templates ([Phase 3](#phase-3--page-type-templates)).
6. Set word ranges ([Phase 5](#phase-5--copy-volume-targets)) and write the tone sheet ([4.7](#47-tone)).
7. Audit your current site ([Phase 8](#phase-8--audit-your-own-site)).
8. Execute in the order in [9.1](#91-order-of-work).
