# Relative Industries: SEO Strategy and Build Contract

**100 search-optimised pages plus 35 hubs.** Written by the SEO Strategist for five writers and one front-end builder working in parallel. The per-page briefs are in `pages.json` (same folder). This file is the rule set those briefs assume.

If a brief and this file disagree, this file wins. If a fact here is wrong, stop and ask; do not improvise facts.

---

## 0. The facts writers may use (and nothing else)

- **Who:** Relative Industries, a small studio run by Adam and Dom.
- **What:** they help organisations hand busywork to Claude (Anthropic's AI assistant), redesign websites, and build Shopify stores, web apps and mobile apps.
- **AI work types:** workflow audits; Claude set up for teams (accounts, Projects, the business's own docs and templates, guardrails); custom workflows (inbox and intake triage; proposals, quotes, letters and docs; scheduling and follow-ups; reporting and answers from the client's own spreadsheets and docs; searchable team playbooks); team training; weekly review sessions; website redesigns wired into those workflows.
- **Build work types:** Shopify development, web app development, mobile app development. **No published price.** Always scoped and quoted through the same `/hire` form.
- **Offer:** a free personalised Time-Back Plan: a homepage concept plus 10 ideas, the top 3 doable next week, delivered within 2 business days.
- **Packages (AI and website offer only):** Foundations $9,000 one-time, 6 weeks (audit, Claude setup, 3 workflows, training, 4 review sessions, 30 days of support). Full Studio $12,000 one-time, 10 weeks (everything in Foundations plus a website redesign, 5 workflows, 8 review sessions, 60 days of support). Care Plan $99/mo, billed annually.
- **Large organisations:** no price, ever. Always a scoped engagement, usually starting with a pilot team.
- **Data and safety posture:** a person reviews before anything goes out; business-grade Claude plans where data is not used for model training; sensitive records stay where they live; the team works within the client's compliance requirements.
- **Brands:** Adam and Dom have worked with brands including CME, Marvin Windows, Hyatt and P&G, in agency and in-house roles. See 5.3 for the strict rule on how this may be used.

### Writer rules (hard)

1. **Never invent** prices, case studies, client names, testimonials, statistics, survey figures, time-saved percentages, awards, partnerships or certifications. Do not claim HIPAA, SOC 2, ISO or any certification for Relative. Do not call Relative an "Anthropic partner" or "Shopify partner".
2. **Brands rule.** You may say that Adam and Dom have worked with brands including CME, Marvin Windows, Hyatt and P&G, in agency and in-house roles. You must **never** imply those brands are or were clients of Relative Industries, never describe what was done for them, never attach results, quotes or project details to them, and never use phrasing such as "trusted by", "our clients include", "we helped Hyatt...". One sentence at most per page, and only where the brief's `proof_angle` calls for it. The template's brands row does the rest.
3. **Worked examples are illustrative.** Every worked example must be labelled as an example ("Here is how this would run at a 12-person firm"), written in the conditional or present tense as a walkthrough, never as a past client story. The numbers in `worked_example` strings are scenario props, not results; do not present them as outcomes Relative achieved, and do not turn them into "saves X hours" claims. The only hour figures allowed as claims are ones already on `/hire`.
4. **Regulated topics.** In legal, medical, dental, financial, insurance, education and government pages, say what the reader must decide with their own counsel, compliance officer or regulator. Relative works within the client's requirements; it does not give legal, medical, tax or regulatory advice.
5. **Claude product facts.** Plan names, features, limits and prices change. Do not quote Anthropic prices or seat minimums. Before publishing any statement about a plan feature, check Anthropic's current documentation, and where the page says "confirm with Anthropic", keep that wording.
6. **Build-stack facts.** Do not name frameworks, languages, hosting providers or app-store specifics for the development pages unless the founders confirm them. Describe process and outcome, not stack.
7. **Pricing by page.** `pricing: "packages"` pages show the published prices. `pricing: "scoped"` pages (all large-organisation and all development pages) show no number and explain how a quote is built.
8. **Voice.** Follow `_design/DIRECTION.md`: quiet, exact, plain. Short sentences. No hype ("revolutionise", "supercharge", "10x"), no fear selling, no exclamation marks, no emoji. Use colons or full stops, not em dashes, in titles and headings. Claude drafts; people decide. Say that often.
9. **Spelling.** The site uses "organisation". Keep it in body copy. Keywords in `primary_keyword` may use the searcher's spelling where it differs.

---

## 1. Audience and intent model

Working definitions: **SMB** 1 to 49 people, **mid-sized** 50 to 499, **large organisation** 500 and up. Pages tagged `all` deliberately serve more than one and route the reader in the "is this a fit" section.

| | SMB | Mid-sized | Large organisation |
|---|---|---|---|
| **Who searches** | Owner, office manager, practice manager | Operations lead, department head, IT manager, firm administrator, COO | Sponsor in a business unit, transformation or digital lead, IT and knowledge management, legal ops, HR |
| **What they type** | Task plus trade: "AI estimates for contractors", "tax season client intake automation", "website redesign for accounting firms"; and "who do I hire": "AI automation agency for small business", "how much does an AI consultant cost" | Rollout and function terms: "Claude for Teams rollout", "Claude implementation partner", "AI policy template", "AI for accounts payable", "how to roll out Claude to a 200-person team" | Programme terms: "Claude Enterprise rollout plan", "AI pilot program", "enterprise AI rollout checklist", "AI governance", plus department-level problems: "internal tool development", "hospital policy and procedure search" |
| **Pain** | The owner is the bottleneck. Inbox, quotes, follow-ups and the website all wait on one or two people | Seats bought, usage patchy. Every department does it differently. No policy. No one owns it | Central AI programme is slow or absent. A department wants to move but needs cover from security, legal and procurement |
| **Buying committee** | One person, sometimes a spouse or partner | Sponsor, IT or MSP, a compliance or finance voice, two or three team leads | Sponsor, IT, security, privacy, legal, procurement, HR, the pilot team lead |
| **Objections** | "I don't have time for a project." "Will my team use it?" "Is my client data safe?" "What does it actually cost?" | "We already have licences." "IT will block it." "How do we keep people from pasting in the wrong thing?" "Does this scale past one team?" | "Why a two-person studio?" "Our security review takes months." "We need evidence, not a demo." "What happens after the pilot?" |
| **What wins them** | **Speed and fixed prices.** Free plan in 2 business days, $9,000 in 6 weeks, a person reviews everything | Both: a package as the first-team start, a planned rollout, a usable policy | **Enterprise-brand experience and a bounded pilot.** Brands row, a pilot charter, an approvals pack, an explicit stop rule |
| **Primary CTA** | Free Time-Back Plan | Free Time-Back Plan, or a call about a team rollout | Talk to us about a pilot team |
| **`cta` value** | `free_plan` | `team_rollout` | `pilot` |

A fourth CTA exists for build work at any size: **`project_quote`** ("Tell us about the project"). It was added after the founders extended the service list; the builder needs a fourth button label.

### CTA mechanics

Every CTA is a link to the existing form. Nothing new is built.

| `cta` | Button label | Secondary line under the button |
|---|---|---|
| `free_plan` | Get your free Time-Back Plan | A homepage concept and 10 ideas, in 2 business days. |
| `team_rollout` | Get a free Time-Back Plan | Rolling out to several teams? Say so in the form and we will set up a call. |
| `pilot` | Talk to us about a pilot team | Use the same short form. Tell us the team and the question the pilot should answer. |
| `project_quote` | Tell us about your project | Use the same short form. We reply with questions, then a scoped quote. |

All four go to the `cta_href` in the brief: `/hire/?ref=seo-<slug-with-hyphens>#start`. The form already captures `ref`. There is no calendar link and no second form.

### Size split, and why it is not 40/35/25

Actual split of the 100 pages: **37 SMB, 38 mid-sized, 20 large, 5 all-sizes.** The three size hubs and several industry hubs add coverage on top.

The brief suggested roughly 40/35/25. I shifted about five pages from large to mid-sized and all-sizes for three reasons:

1. Large-organisation buyers search far fewer distinct phrases, and those phrases ("enterprise AI consulting") are contested by firms with hundreds of pages and links. Twenty focused pages plus the `/solutions/enterprise/` hub cover the realistic set. More would be padding.
2. Large-organisation deals here are won by referral and by a sponsor checking the site after an introduction. Those readers land on `/solutions/enterprise/`, the pilot page and the checklist, and need them excellent, not numerous.
3. The mid-sized band is where a published package can start a relationship that grows into a scoped rollout, and where department-level search terms ("AI for accounts payable") are specific and less contested.

The founders' new build services (11 pages) took room from guides and function pages, not from the traction industries.

---

## 2. Information architecture

### 2.1 Sections

```
/                                   homepage (existing)
/hire/                              sales page (existing; all CTAs land here)
/solutions/                         hub: services and workflows index          21 pages
  /solutions/small-business/        size hub
  /solutions/mid-sized-companies/   size hub
  /solutions/enterprise/            size hub
  /solutions/<page>/
/development/                       hub: Shopify, web app, mobile app index     6 pages
  /development/<page>/
/industries/                        hub: industry index
  /industries/<industry>/           20 industry hubs (head-term pages)
  /industries/<industry>/<page>/                                               53 pages
/teams/                             hub: function index
  /teams/<function>/                7 function hubs
  /teams/<function>/<page>/                                                    14 pages
/guides/                            hub: guides index                           6 pages
  /guides/<page>/
/for/                               personal plan pages (existing, noindex; untouched)
```

**Do not** create anything under `/for/`; it is the noindex namespace for personal plans.

### 2.2 The hubs (35, in addition to the 100)

| Kind | Count | Slugs |
|---|---|---|
| Section indexes | 5 | `/solutions/`, `/development/`, `/industries/`, `/teams/`, `/guides/` |
| Size hubs | 3 | `/solutions/small-business/`, `/solutions/mid-sized-companies/`, `/solutions/enterprise/` |
| Industry hubs | 20 | accounting, law-firms, property-management, home-services, veterinary-clinics, dental-practices, medical-practices, healthcare-administration, insurance-agencies, real-estate, financial-advisors, nonprofits, higher-education, local-government, ecommerce, manufacturing, logistics, professional-services, marketing-agencies, architecture-engineering |
| Function hubs | 7 | operations, finance, hr, sales, customer-support, legal-ops, it-knowledge |

**Is 35 hubs lean?** It is the minimum that gives every page a real parent. Industry and function hubs are not link lists: each one targets the head term for its sector ("AI for accounting firms", "Claude for finance teams") and must stand alone at 700 to 1,000 words (see 3.4). Thirteen industry hubs and all function hubs currently have two children. That is deliberate: they are the slots for the next round of pages once Search Console shows which sectors pull impressions. Marketing as a function has no hub yet; marketing work is covered under marketing agencies and ecommerce, and `/teams/marketing/` is the first expansion slot.

If the builder must cut scope for a first release, ship the 5 indexes, 3 size hubs and the 7 traction-industry hubs (accounting, law-firms, property-management, home-services, dental-practices, medical-practices, veterinary-clinics) first. A page must never ship before its hub.

### 2.3 URL rules

- Lowercase letters, digits and hyphens only. No underscores, no file extensions, no dates, no stop-word padding.
- Always a trailing slash. Each page is a folder: `/industries/accounting/tax-season-intake/index.html`.
- Maximum three path segments.
- The slug in `pages.json` is final. A writer who wants a different slug asks first; slugs are also the `ref` values.
- Internal links are root-relative and include the trailing slash. Never link to `index.html`.
- **Existing inconsistency to fix:** `/hire/index.html` declares its canonical as `https://relative.dev/hire` (no slash) while GitHub Pages serves `/hire/`. Change the canonical and og:url to `https://relative.dev/hire/` so the whole site follows one rule.
- No redirects exist on GitHub Pages beyond the automatic slash redirect. Get the slug right the first time.

### 2.4 Breadcrumbs

Visible at the top of every page and hub, in `small` text, and mirrored in `BreadcrumbList` schema. The last item is the current page, not a link.

| Page location | Breadcrumb |
|---|---|
| `/solutions/<page>/` | Home › Solutions › Page |
| `/solutions/<size-hub>/` | Home › Solutions › Small business |
| `/development/<page>/` | Home › Development › Page |
| `/industries/<industry>/` | Home › Industries › Accounting |
| `/industries/<industry>/<page>/` | Home › Industries › Accounting › Page |
| `/teams/<function>/<page>/` | Home › Teams › Finance › Page |
| `/guides/<page>/` | Home › Guides › Page |

Breadcrumb labels are short names (2 to 4 words), not the H1.

### 2.5 Internal linking rules

Every one of the 100 pages carries, at minimum:

1. **Up:** the breadcrumb, plus one in-body sentence linking to its hub (`hub` in the brief) with descriptive anchor text.
2. **Sideways:** the 3 to 5 slugs in `related`, rendered as a "Related" block before the final CTA, each with the target's H1 and a one-line reason to click. At least two of them should also be linked naturally inside the body.
3. **To the offer:** at least two links to `cta_href`: one after the worked example, one in the closing section. Pages with `pricing: "packages"` may also link the pricing mention to `/hire/#pricing`.
4. **Size routing:** the "is this a fit" section links to the size hub that does not match the page's own size, so a large-organisation reader on an SMB page has a door (and the reverse).

Hubs carry:

5. **Down:** a link to every child, each with a 40 to 80 word summary written for that hub (not the child's meta description pasted in).
6. **Across:** industry hubs link to 2 or 3 neighbouring industry hubs; function hubs to neighbouring functions; all hubs link up to their section index.
7. **Section indexes** link to every hub beneath them and are linked from the site footer.

Site-level:

8. A compact footer on every SEO page and hub links to `/solutions/`, `/development/`, `/industries/`, `/teams/`, `/guides/`, the three size hubs and `/hire/`. Add the same five index links to the footer of `/` and `/hire/` so the new sections are reachable from the existing pages. Without this the new pages are orphans.
9. **Anchor text** is descriptive and varied ("tax season intake for CPA firms"), never "click here", and never the same exact-match phrase on every page.
10. **No page links to `/for/`.** No page is linked from fewer than three other pages. `pages.json` already satisfies this through `related` and hub links; the validation script checks it.
11. **Development and AI pages cross-link where honest:** a custom web app page may point to the Claude workflow page for the same process ("you may not need an app"), and the reverse. This is useful to the reader and is the studio's real differentiator.

---

## 3. Avoiding doorway and thin-content penalties

Google's spam policies target pages made to rank for similar queries that funnel to one destination with little unique value. A hundred pages that all end at one form are exactly what gets examined. The defence is that each page would be worth reading if the form did not exist.

### 3.1 The test every page must pass

> Could a reader in this exact role do something differently on Monday because of this page, without contacting us?

If the answer is no, the page is not finished.

### 3.2 Required unique elements (the 100 pages)

| Element | Requirement |
|---|---|
| **Length** | 900 to 1,400 words of body copy, excluding nav, breadcrumbs, FAQ schema and footer. Guides may run to 1,800. Do not pad to reach the floor |
| **Specific workflows with before and after** | The 3 to 5 workflows in the brief, each with: what triggers it, what Claude drafts, who checks it, what goes out. A before-and-after comparison for at least two of them, presented as a small table or paired paragraphs |
| **Worked example walkthrough** | One example from `worked_example`, 150 to 300 words, step by step, with realistic artefacts: the input, the draft, the check, the result. Labelled as an illustration (rule 3 above) |
| **Role-specific FAQ** | The 4 to 6 questions in the brief, answered in 40 to 90 words each, in the voice of someone who has heard the question before. Answers must be specific to this page's reader; an answer that could be pasted onto another page unchanged must be rewritten |
| **"Is this a fit" by size** | Three short paragraphs: small business, mid-sized team, large organisation. Each says honestly whether this page's topic suits them, what the starting point is, and includes at least one "this is not for you if..." |
| **Implementation steps** | Numbered steps with rough durations, including what the client must supply and decide |
| **Limits** | What stays with people, and the industry-specific constraint named in the outline. This is the section most competitors omit |
| **One reusable artefact** | A checklist, rubric, table, template outline or decision rule the reader can lift. Named in the brief's `angle` for most pages |

### 3.3 What is banned

- **No city or region pages.** No "AI consultant in Chicago". No location lists in footers. Relative works remotely; location pages would be doorways by definition.
- **No find-and-replace pages.** No page may be produced by copying a sibling and swapping the industry noun. The outlines in `pages.json` share a skeleton for consistency of layout; the content under each H2 must be written from the page's own workflows and example.
- **No shared paragraphs.** The only text allowed to repeat across pages is: the package description block, the data-and-safety block, the brands row and caption, and the CTA block. Keep each of those under 80 words so repeated text stays a small share of every page. Everything else is unique. The builder will run a similarity check (3.5).
- **No keyword variants as separate pages.** "Claude consultant" and "Claude AI consultant" are one page. The secondary keywords live inside the page.
- **No FAQ stuffing.** Six questions maximum. No questions nobody asks.
- **No fake freshness.** Show a real "Last reviewed" date and update it only when content changes.

### 3.4 Hubs

- Industry and function hubs: 700 to 1,000 words. Own content: where the week goes in this sector, the constraint that matters most, a summary of each child. 4 to 5 FAQs.
- Section indexes and size hubs: 400 to 800 words plus the link grid.
- A hub with two children must be especially strong as a standalone head-term page, since it cannot lean on depth.

### 3.5 Quality gates before publishing

1. Facts pass: every price, duration and inclusion matches section 0. No certification claims. Brands rule respected.
2. Uniqueness pass: no two pages share more than about 20% of their sentences outside the allowed blocks. A simple shingle comparison across the 100 rendered bodies is enough; flag the top 20 pairs for a human read.
3. Role pass: someone reads the page as the named reader and marks every sentence that is generic. Generic sentences are cut, not polished.
4. Example pass: the worked example is labelled illustrative and contains no named client or claimed result.

---

## 4. On-page SEO spec

### 4.1 Head

| Tag | Rule |
|---|---|
| `<title>` | From the brief. 60 characters or fewer, unique, primary keyword near the front. Brand suffix `| Relative` only where it fits |
| `<meta name="description">` | From the brief. 155 characters or fewer, unique, says what the reader gets. Not a keyword list |
| `<link rel="canonical">` | Absolute, self-referencing, with trailing slash: `https://relative.dev<slug>` |
| `<meta name="robots">` | Omit (default index, follow). Never copy the noindex from `/for/` |
| Open Graph | `og:title` (the title without the brand suffix), `og:description` (the meta description), `og:url` (canonical), `og:type` (`article` for guides, `website` otherwise), `og:site_name` "Relative Industries", `og:image` `https://relative.dev/images/og/hire.jpg` with `og:image:width`, `og:image:height` and `og:image:alt` |
| Twitter | `twitter:card` `summary_large_image`, same title, description and image |
| `lang` | `<html lang="en">` |

The builder may make per-section OG cards (five would do: solutions, development, industries, teams, guides). If so, they follow the Hour Field system and live in `/images/og/`. Until then, reuse `hire.jpg`.

### 4.2 Headings and body

- **One H1**, from the brief. It may differ from the title; it should contain the primary keyword or a close natural variant.
- **H2s** from `outline`, in order. Writers may tighten wording (the worked-example H2 in particular should be shortened to a readable heading), may merge two, and may not drop the worked example, the fit section, the limits section or the FAQ.
- **H3s** for each workflow, each implementation step group, each size in the fit section, and each FAQ question.
- The primary keyword appears in the title, the H1 or first H2, the first 100 words and the meta description. After that, write naturally. Secondary keywords appear where they fit, once each is enough. No bolded keywords.
- First paragraph answers the query in two or three sentences. No "In today's fast-paced world".
- Before-and-after comparisons and decision tables are real `<table>` elements with `<th scope>`.
- Internal links per section 2.5. External links only where they help: Anthropic's documentation for plan facts, a regulator's or professional body's own guidance. No links to competitors' sales pages.

### 4.3 Template order (builder)

1. Bar (small mark, "Relative Industries", link "Work with us" to the page's `cta_href`)
2. Breadcrumb
3. H1, one-paragraph answer, primary CTA button
4. Body sections from `outline`
5. FAQ
6. Related block (`related`)
7. **Brands row:** "Brands we've worked with" with the caption "Selected work by Adam and Dom, in agency and in-house roles." (see 4.5)
8. Closing CTA block
9. Footer with section links

### 4.4 Structured data (JSON-LD, one `<script>` per page with an `@graph`)

| Page kind | Types |
|---|---|
| `schema_type: "Service"` | `Service` + `FAQPage` + `BreadcrumbList` |
| `schema_type: "Article"` (guides and comparisons) | `Article` + `FAQPage` + `BreadcrumbList` |
| `schema_type: "CollectionPage"` (hubs) | `CollectionPage` with an `ItemList` of children + `BreadcrumbList` (+ `FAQPage` where the hub has FAQs) |

- `Service`: `name` (H1), `description` (meta description), `serviceType` (primary keyword), `provider` (an `Organization` node: name "Relative Industries", url `https://relative.dev/`, logo), `areaServed` omitted or a country, `audience` where useful. Add `offers` with a price **only** on pages whose subject is a published package (`/solutions/claude-care-plan/`, the small-business agency page, the website redesign page, the cost guide). Never on `pricing: "scoped"` pages.
- `Article`: `headline`, `description`, `author` (Organization, or the two founders as `Person` if they want bylines), `publisher`, `datePublished`, `dateModified`, `mainEntityOfPage`.
- `FAQPage`: exactly the questions and answers visible on the page, same wording.
- `BreadcrumbList`: matches the visible breadcrumb.
- No `Review`, `AggregateRating` or `LocalBusiness` markup. There are no reviews to mark up, and the studio is not a local business.
- Do not mark up the brands row as `client`, `sponsor`, `memberOf` or anything else. It is plain HTML.
- Expect little visible reward: Google now shows FAQ rich results only for a narrow set of sites. The markup is for understanding and for other engines, not for a rich result.

### 4.5 The brands row

- **Where:** on every page and hub in this programme, and on `/hire/`; not on the homepage. Position: after the Related block and before the closing CTA (4.3 step 7), so it reads as reassurance at the point of decision rather than as a headline claim. On `/solutions/enterprise/` and pages with `cta: "pilot"`, the builder may additionally repeat it once directly under the opening paragraph, because enterprise-brand experience is the lead proof for that reader.
- **Content:** the heading "Brands we've worked with", the four names (CME, Marvin Windows, Hyatt, P&G) as text or monochrome wordmarks in ink, and the caption verbatim: "Selected work by Adam and Dom, in agency and in-house roles."
- **Rules:** names are not links. No logos in colour. Alt text, if images are used, is the brand name only. The caption is never removed, shortened or separated from the names. Nothing near the row says "clients", "trusted by" or "case studies".

### 4.6 Images and alt text

- SEO pages are content-first. No WebGL field on these pages. A static, lightweight Hour Field motif (inline SVG diamonds) is the most the template carries.
- Informative images (a diagram of a workflow, a sample checklist): alt text describes what the image shows in one sentence, 125 characters or fewer, no "image of", keyword only if it is honestly what the image shows.
- Decorative images and motifs: `alt=""` and `aria-hidden="true"`.
- Prefer real HTML tables and lists to screenshots of tables. Text in images is invisible to search.
- Every `<img>` has `width` and `height`, `loading="lazy"` below the fold, and modern formats. No stock photography of robots, handshakes or glowing brains.

### 4.7 Performance and accessibility

- Target: Largest Contentful Paint under 2.0s on a mid-range phone, Cumulative Layout Shift under 0.05, total page weight under 300KB excluding fonts. No JavaScript required to read the page.
- One shared CSS file for all SEO pages, cached. Fonts per the design system with `font-display: swap`; preload at most one.
- Colour tokens, type and buttons per `_design/DIRECTION.md` section 4. Text contrast at least 4.5:1. Honour `prefers-reduced-motion`.
- Works at 320px wide with no horizontal scroll. Tables scroll inside their own container.

---

## 5. Positioning by size (the angle to carry through)

### 5.1 SMB pages
Lead with **speed and fixed prices**. The free plan arrives in 2 business days. Foundations is $9,000 and 6 weeks; Full Studio is $12,000 and 10 weeks. Say what the owner's own week looks like during the engagement. The brands row is supporting proof only; do not lead with it.

### 5.2 Mid-sized pages
Offer **two doors**: a published package as the start for one team, or a call about a rollout across several. Speak to the operations or IT lead who must explain the choice upward. Policy, seat phasing and review cadence are the content.

### 5.3 Large-organisation pages
Lead with **a bounded pilot and enterprise-brand experience**. The reader's first objection is "why a two-person studio?". The honest answer: the two people who scope the pilot are the two who do the work, and they have worked with brands including CME, Marvin Windows, Hyatt and P&G in agency and in-house roles. Say exactly that and no more (writer rule 2). No price anywhere. Explain how a scoped engagement is quoted and that it usually starts with one pilot team.

### 5.4 Development pages
No package price. Each page explains how a project is scoped and quoted, starts by helping the reader decide whether they need a build at all, and is candid when a spreadsheet, off-the-shelf software or a Claude workflow would do. For SMB readers stress a small first version; for large-organisation readers stress working with central IT, security review and handover.

Each brief carries a `proof_angle` line restating the right one for that page.

---

## 6. Keyword method (and its limits)

**There was no keyword-volume tool available for this plan.** Every `primary_keyword` and `secondary_keywords` entry was chosen by judgement: phrases a real buyer in that role would plausibly type, built from the pattern [task or service] + [industry, function or size]. No volume, difficulty or cost-per-click figure was consulted, and none should be quoted from this document.

Consequences and safeguards:

- Some chosen keywords will turn out to have negligible volume; some pages will rank for phrases not listed. That is expected. The pages are specified to be useful to the named reader regardless, so a miss on the exact phrase still leaves a page that converts from long-tail queries.
- Before writing starts, the founders should spend an hour sanity-checking the 16 `transactional` keywords and the top `commercial` ones in any tool they have (Google Ads Keyword Planner is free with an account; Search Console once the site has data; Google autocomplete and "People also ask" cost nothing). Swap a primary keyword if a clearly better phrasing appears; keep the slug unless the page has not been built.
- Head terms such as "Claude consultant" and "AI automation agency" are contested by larger sites. Expect long-tail and industry-specific pages to produce impressions first.
- Primary keywords are unique across all 135 entries to avoid two pages competing for one query. Where a hub and a child are close ("AI for financial advisors" on the child, "AI for wealth management firms" on the hub), the hub takes the broader or adjacent phrase and links to the child with the narrower one.

### Top commercial pages (build and review these first)

1. `/solutions/claude-consultant/`
2. `/solutions/ai-automation-agency/` and `/solutions/ai-automation-agency-small-business/`
3. `/solutions/claude-implementation-partner/`
4. `/solutions/claude-for-teams-rollout/`
5. `/solutions/claude-enterprise-rollout/` and `/solutions/ai-pilot-program/`
6. `/solutions/ai-workflow-audit/`
7. `/industries/law-firms/ai-automation-agency/`
8. `/industries/accounting/website-redesign/` (and the contractor and medical equivalents)
9. `/development/shopify-development/`, `/industries/ecommerce/shopify-development-dtc-brands/`
10. `/development/custom-web-app-development/`, `/development/mobile-app-development/`
11. `/guides/ai-consultant-cost/` (informational wrapper, commercial intent)

---

## 7. Measurement

### 7.1 Lead attribution

- Every CTA on every page uses the brief's `cta_href`: `/hire/?ref=seo-<slug>#start`, for example `/hire/?ref=seo-industries-accounting-tax-season-intake#start`. The `seo-` prefix separates this programme from other `ref` sources in the lead sheet.
- The `/hire` form already stores any `ref` or `utm_*` parameter with the lead. Confirm before launch that `ref` survives when the visitor scrolls or navigates within `/hire/` before submitting. If it is read only at submit time from the URL, it should be captured on load and held (a hidden field or `sessionStorage`).
- Brief the founders to add one column to the lead sheet: section (solutions, development, industries, teams, guides), derived from the `ref`. Monthly, count leads by section, by size tag and by `cta` type.
- A visitor who reads an SEO page and later returns directly to `/hire/` arrives without a `ref`. Treat `ref` counts as a floor.
- No analytics script is specified here. If the founders add one, it must be lightweight and cookie-free; Search Console plus `ref` is enough to run this programme.

### 7.2 Search Console: what to watch

Review monthly, per section, using the Performance report filtered by page path prefix.

| Watch | Filter | Why |
|---|---|---|
| Indexing progress | Pages report; URL prefix `/industries/` etc. | How many of the 135 are indexed; which sit in "Crawled, currently not indexed" (a quality signal: improve or merge those pages) |
| Vendor-plus-service queries | Query contains `claude` with `consultant`, `implementation`, `rollout`, `setup`, `training`, `projects`, `enterprise`, `team` | The core commercial set |
| Agency and cost queries | Query contains `ai automation agency`, `ai consultant`, `cost`, `pricing` | Buyers choosing a provider |
| Industry queries | Query contains each industry noun: `accounting`, `cpa`, `law firm`, `property management`, `contractor`, `hvac`, `dental`, `veterinary`, and so on | Which sectors earn impressions; where to add the next pages |
| Function queries | `accounts payable`, `collections`, `sop`, `rfp`, `onboarding`, `nda`, `knowledge base` | Mid-sized and large demand |
| Build queries | `shopify`, `web app`, `mobile app`, `internal tool`, `portal`, `mvp` | Whether the new service pages find an audience |
| Policy and rollout queries | `ai policy`, `rollout`, `checklist`, `pilot`, `governance` | Informational pages that feed mid-sized and large leads |
| Position 8 to 20 with impressions | Sort by impressions, filter average position | Pages one improvement away from page one: strengthen the content and add internal links |
| High impressions, low click-through | CTR under about 1% at position under 10 | Rewrite the title and meta description |
| Unexpected queries | Queries a page ranks for that are not in its brief | Fold into the page, or brief a new page for the two-child hubs |
| Cannibalisation | Two URLs alternating for one query | Differentiate, or merge and canonicalise |

Decision rule at 90 days after indexing: pages with impressions but no clicks get new titles; pages with no impressions get a keyword re-check and stronger internal links; pages still unindexed get rewritten or merged. Do not delete in bulk.

---

## 8. Search Console and indexing plan

### 8.1 Verification

The site is static on GitHub Pages with a custom domain (`CNAME` in the repo).

- **Preferred: Domain property via DNS TXT record.** Covers `http`, `https`, `www` and bare domain in one property. Needs access to the domain's DNS.
- **Fallback: URL-prefix property** for `https://relative.dev/`, verified either by the HTML file Google provides, committed to the repo root, or by a `google-site-verification` meta tag in the homepage `<head>`. Both work on GitHub Pages. Keep the file or tag in place permanently.
- Optionally add the site to Bing Webmaster Tools (it can import from Search Console). Bing supports IndexNow; Google does not.

### 8.2 Sitemap

- **One sitemap, `/sitemap.xml`.** 135 new URLs plus `/` and `/hire/` is far below the 50,000-URL limit; a sitemap index would add complexity for no benefit.
- Include only canonical, indexable URLs, absolute, with trailing slashes. **Exclude `/for/` and everything under it**, `legacy.html`, and anything in `_design/` or `_ops/`.
- Include `<lastmod>` with the real date of last content change. Omit `<priority>` and `<changefreq>`; Google ignores them.
- Generate the sitemap from `pages.json` at build time so it cannot drift from what is published. Only list a URL once its page exists.

### 8.3 robots.txt

There is no `robots.txt` in the repo today. Add at the root:

```
User-agent: *
Allow: /

Sitemap: https://relative.dev/sitemap.xml
```

- Do **not** disallow `/for/`. Those pages rely on a `noindex` meta tag, and a crawler blocked by robots.txt cannot see the tag. Leave them crawlable and noindexed.
- Folders beginning with an underscore (`_design/`, `_ops/`) are not published by GitHub Pages' default build, so they need no rule. Confirm this holds for this repo (a `.nojekyll` file would change it); if they are served, do not list them in the sitemap and add `noindex` handling or move them.
- No rules for AI crawlers are specified. That is a founders' decision; for a studio selling Claude work, being readable by assistants is probably desirable.

### 8.4 Submission

1. Publish hubs and pages together by section, hubs first or at the same time, never children before parents.
2. Submit `sitemap.xml` once in Search Console (Sitemaps report). Resubmission is not needed when it changes; Google refetches it.
3. Use URL Inspection and "Request indexing" for the roughly 15 most important URLs only: the five section indexes, three size hubs and the top commercial pages in section 6. The tool has a small daily quota and is not a bulk mechanism.
4. Make sure the new sections are linked from the footers of `/` and `/hire/` on the same day. Discovery through links matters more than the sitemap.

### 8.5 Publication waves

Each brief carries a `wave`. Publishing in waves keeps quality review honest and lets the first wave teach the later ones.

| Wave | What | Count |
|---|---|---|
| 1 | All 35 hubs, and writer group 1: `/solutions/` services and workflows | 35 hubs + 20 pages |
| 2 | Groups 2 and 5: traction industries; development, ecommerce and product-company industries | 40 pages |
| 3 | Groups 3 and 4: clinics, regulated and public-sector industries; function pages and guides | 40 pages |

If hubs for waves 2 and 3 ship in wave 1 before their children exist, they must not link to unpublished URLs. Either hold those hubs until their wave, or render child summaries without links until the child is live. Holding them is simpler.

### 8.6 Realistic expectations

- **Indexing takes weeks.** For a small site with few inbound links, expect the hubs and top pages to be indexed within days to two weeks, most of the rest within four to eight weeks, and a tail that takes longer or is skipped until it earns links or the content improves.
- **The Indexing API is not an option.** Google supports it only for pages with job posting or livestream structured data. Do not plan on it, and do not use third-party "instant indexing" services that misuse it.
- **Ranking takes longer than indexing.** Long-tail, industry-specific queries may show impressions in the first one to three months. Contested head terms may take six to twelve months and may need links from elsewhere; on-page work alone will not win them.
- **Not everything will be indexed.** If a tenth of the pages sit in "Crawled, currently not indexed" after two months, that is a normal result for a new section, and a prompt to improve those pages, not to resubmit them.
- **One hundred pages from a two-person studio's site will be read sceptically** by quality systems. The protections are the uniqueness rules in section 3, honest scope, no invented proof, and waves rather than a single dump.
- Anything that earns a real link helps the whole section: the founders sharing the AI policy template, the rollout checklist and the cost guide where their buyers already are is worth more than any on-page adjustment.

---

## 9. Working with `pages.json`

- 135 objects: 100 with `"type": "page"`, 35 with `"type": "hub"`.
- Fields: `slug`, `type`, `size`, `industry`, `function`, `primary_keyword`, `secondary_keywords`, `search_intent`, `title`, `meta_description`, `h1`, `angle`, `outline`, `faq_questions`, `workflows`, `cta`, `related`, `hub`, `writer_group`.
- Added fields: `worked_example` (the scenario for the walkthrough), `cta_href` (the exact link), `pricing` (`packages` or `scoped`), `proof_angle` (the size-aware emphasis), `schema_type`, `wave`.
- `cta` has four values: `free_plan`, `team_rollout`, `pilot`, and the added `project_quote` for development pages.
- Hubs have `writer_group: null` and `worked_example: null`; assign them to whoever writes the matching cluster, or to one hub writer. Their `workflows` field lists the children or themes to summarise.
- The files in `_build/` regenerate and validate `pages.json` (`python3 build.py && python3 validate.py`). Edit the data files there, not the JSON, if briefs change.

### Writer groups (20 pages each)

| Group | Cluster | Pages |
|---|---|---|
| 1 | Services and workflows | 20 under `/solutions/` |
| 2 | Traction industries | accounting 5, law firms 5, property management 4, home services 4, veterinary 2 |
| 3 | Clinics, regulated and public sector | dental 3, medical 3, healthcare administration 2, insurance 2, real estate 2, financial advisors 2, nonprofits 2, higher education 2, local government 2 |
| 4 | Functions and guides | 14 under `/teams/`, 6 under `/guides/` |
| 5 | Build services and product companies | development 6, `/solutions/ai-automation-agency/`, ecommerce 3, manufacturing 2, logistics 2, professional services 2, marketing agencies 2, architecture and engineering 2 |

### Validation performed

Checked by script: exactly 100 pages; unique slugs, titles, meta descriptions, H1s and primary keywords across all 135 entries; titles 60 characters or fewer; meta descriptions 155 or fewer; every `related` and `hub` slug exists; 3 to 5 related per entry; 20 pages per writer group; 6 to 10 H2s, 4 to 6 FAQs and 3 to 5 workflows per page; every page is the target of at least one other page's `related`.

## Positioning update from the founders: Claude-first, model-agnostic
Relative is **Claude-first, not Claude-only**. Claude (Anthropic) is the default and the core of most builds. The team also uses OpenAI models, Grok (xAI) and other AI agents and systems where they're the better fit for a client's task, existing stack or policy.

How to write it:
- **Lead with Claude.** Claude-specific pages (Claude consultant, Claude for Teams/Enterprise rollout, Claude Projects) stay Claude-centred, with one natural line noting you'll recommend another model when it's genuinely the better fit.
- **General pages are model-agnostic:** "AI automation", "AI workflow audit", "AI agency" and industry pages. Recommending the right model for each job is a selling point: you choose models by task, cost, data policy and the client's existing tools (e.g. a company already on Microsoft 365 / Copilot or ChatGPT Enterprise). Don't make it a vendor comparison.
- **Accuracy:** never invent features, benchmarks, pricing or certifications for any provider (Anthropic, OpenAI, xAI or others). Keep descriptions general and true.
- **No disparaging** other providers.

## Naming other companies' AI products (verified against their guidelines, Dec 2026)
Sources: Anthropic Trademark Guidelines (anthropic.com/legal/trademark-guidelines) and OpenAI Brand Guidelines (openai.com/brand). xAI's guidelines couldn't be retrieved, so the most conservative usage applies.

**No AI-company logos** anywhere on the site. Anthropic requires prior approval for any use of its marks, and both companies forbid altered logos. Name products in plain text only.

How to refer to them:
- **Claude, by Anthropic.** Use "Claude"; on first mention per page, "Claude (Anthropic's AI assistant)" or "Anthropic's Claude". Plans as Anthropic names them: Claude Team, Claude Enterprise; also Claude Code and the Claude API. No ™ or ® symbols with Anthropic marks.
- **OpenAI.** Use "OpenAI" for the company and "ChatGPT" for the assistant: ChatGPT Enterprise, the OpenAI API. Name a specific model only if precise and current; otherwise "OpenAI's models". Never use "GPT" in the name of anything of ours (no "GPT audit", no "Relative GPT"). Never write "GPTs" loosely to mean models: GPTs are custom versions of ChatGPT.
- **Grok, by xAI.** Use "Grok (from xAI)" on first mention. No product tiers or features unless verified.
- **Others,** where relevant: Google's Gemini (including Gemini for Google Workspace), Microsoft 365 Copilot, Meta's Llama, and Mistral AI's models. "Open-weight models" is the accurate generic term for models like Llama and Mistral's.

Never use any of these:
- "partner", "certified", "official", "authorized", "approved by" or "in partnership with", for any AI company. Relative has no such status.
- anything implying sponsorship, endorsement or affiliation
- a provider's name more prominent than Relative's own
- invented features, benchmarks, prices, context lengths, model versions, compliance attestations, or comparisons stated as fact

Allowed and encouraged: describing what Relative does with these tools, accurately, as an independent studio ("we set up and roll out Claude", "we implement ChatGPT Enterprise for teams", "we build on the OpenAI API, Anthropic's API, or open-weight models, depending on the job").

## Voice: flexible but opinionated
The founders use many models and pick by purpose. They are **Claude-first and opinionated about it**, but flexible. Pages should state a clear point of view: what we'd use by default, when we'd choose differently, and why (task, data policy, existing stack such as Microsoft 365 or Google Workspace, cost, latency, on-premise needs). Give real reasoning, not vendor hype and not a neutral comparison table.

## Pricing update from the founders: no published prices (supersedes every earlier pricing rule)
The founders have retired the $9,000 / $12,000 package prices and the $99/mo Care Plan price. **No dollar figures for Relative's work appear anywhere on the site.** Every engagement is scoped and quoted according to company size, number of teams and workflows, systems involved, website scope and support needs. Every page's `pricing` is now "scoped".

How to talk about cost:
- **Engagement shapes stay, without prices.**
  - Foundations: about 6 weeks; audit, setup, first workflows, training, review sessions, follow-up support.
  - Full Studio: about 10 weeks; everything in Foundations plus a website redesign.
  - Care Plan: ongoing hosting, updates and support.
  - Larger organisations start with a pilot team.
  - Describe these as "typical shapes", adjusted to the organisation.
- **Cost questions** are answered honestly: it depends on size and scope. Name the main drivers. Say the quote is agreed up front, before work starts, with no surprise invoices. Say the free Time-Back Plan or a short call is how to get a number.
- **"Fixed price"** claims become "a clear quote agreed up front". "One-time" is fine when describing the shape (not a retainer), but don't promise a price.
- **Third-party prices** (e.g. Anthropic seat costs) stay out as well. Say they're billed by the vendor on its current terms.
- **The cost guide** (`/guides/ai-consultant-cost/`) explains pricing models and the factors that drive cost, without quoting Relative's prices or market rates as fact.

## Language: American English (founders' rule)
Relative is an American company. Write in **US English**:
- Spelling: organization, prioritize, summarize, analyze, program, center, catalog, license (noun and verb), judgment, color, behavior, toward, inquiry.
- Vocabulary: two weeks, not fortnight; vacation, not holiday; check a box, not tick; ZIP code; schedule, not rota.
- Dates: "December 9, 2026".
- Keep "adviser" in "registered investment adviser", the US legal term.
