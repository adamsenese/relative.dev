# Edit log: Editor-in-Chief pass, 9 December 2026

Scope: all 148 content files (112 pages, 36 hubs, the 13 Platforms files included). Nothing committed. `pages.json` and `generate.py` were not touched.

Builder check after the pass: **0 errors, 92 warnings.** All 92 are word counts over the cap (see "Not finished").

## What changed

**Accuracy and naming**
- `guides__claude-team-vs-enterprise`: corrected against Anthropic's live pricing page. The guide said single sign-on pointed to Enterprise and that Enterprise is priced only through sales. Anthropic now lists single sign-on on both plans and sells Enterprise self-serve as well as through sales. The guide now says what was listed on the date we read it, and still tells readers to confirm. No Anthropic prices or seat counts are quoted.
- Data-training wording: every "not used for model training" statement (about 78 across the corpus) now reads "by default", which is the wording Anthropic uses. The guide and its FAQ cite the Commercial Terms and tell readers to confirm the current version.
- `industries__law-firms__ai-automation-agency`: the ABA reference now names Formal Opinion 512 (July 2024).
- `platforms__claude-implementation`: removed an unverified claim that the assistant, Claude Code and the API sit under separate terms. It now tells readers to check which terms cover each.
- `platforms__gemini-for-google-workspace-rollout`: "Claude for Teams rollout" became "Claude Team rollout".
- `teams`: "HR partner" became "a named HR person".
- `solutions`: "Gemini" became "Google's Gemini".
- `teams__sales__proposals-and-rfps`: removed "60%" and "70%" from the worked example so nothing reads as a statistic.
- `development__internal-tools`: "case studies" reworded to clear the brands-rule warning. The sentence said we do not publish them, so the meaning is unchanged.
- Worked-example notes: about 50 files carried a second sentence ("The numbers are scenario props"). All now read "Illustrative example, not a client result."

**Duplication**
- Ran exact-sentence and 8-word shingle checks across all 148. Outside the allowed blocks, overlap was mostly hub-and-child pairs and a few cross-writer stock phrases. About 55 repeated sentences were rewritten on one side of each pair.
- Worked-example openers: about 50 began "Here is how this would run, for example, at…". All are now varied.
- Meta descriptions: 19 industry hubs and 7 team hubs shared one template. Each now has its own, 155 characters or fewer.
- Hub FAQs: the questions "Does it work with the software we already use?", "How long before we see hours back?", "What controls should stay in place?" and two others repeated across up to 16 hubs. Each hub now asks its own version (naming the TMS, EHR, HRIS and so on).
- Six hubs shared an identical cost answer and first step. Both are now varied.

**Pages strengthened with concrete detail**
`solutions__claude-consultant`, `solutions__ai-automation-agency-small-business`, `solutions__claude-implementation-services`, `solutions__small-business`, `solutions`, `guides__claude-team-vs-enterprise`, `industries__professional-services`, `industries__architecture-engineering`, `industries__marketing-agencies`, `industries__logistics`, `industries__manufacturing`, `teams__hr`.

**Trims**
- Eight Solutions pages cut to length by hand. 22 pages had the long package restatement shortened, since the template prints the full package block directly below. Team hubs had the posture block tightened.

## Fact verifications

| Claim | Source | Outcome |
|---|---|---|
| Business plans do not train on customer data by default | anthropic.com/legal/commercial-terms (effective 17 June 2025): "Anthropic may not train models on Customer Content from Services." anthropic.com/pricing: Team and Enterprise show model training "None by default"; consumer plans show "Opt-out". Enterprise page: "not used to train our models by default." | **Verified.** Wording aligned to "by default". |
| Claude plan descriptions (Team, Enterprise, Claude Code, API) | anthropic.com/pricing and the Enterprise page, read 9 December 2026 | **Verified as written**, apart from the two corrections above. Team: shared Projects, central billing, single sign-on. Enterprise adds provisioning (SCIM), role-based access, audit logs, custom retention. Claude Code is listed on both. |
| ABA formal opinion on generative AI | americanbar.org is blocked from this environment | **Not verified against the source.** Named as Formal Opinion 512 (July 2024) from my own knowledge, as the brief allowed. |

## For the founders to confirm

1. **ABA Formal Opinion 512.** Please check the number and date against the ABA's site before publishing, or revert to the general wording.
2. **"Claude API" naming.** Anthropic's site navigation now calls the developer product "Claude Platform"; "Claude API" still appears once on the pricing page. STRATEGY.md specifies "Claude API", so I kept it. Your call.
3. **The dated statements in the Team vs Enterprise guide** ("when we last read Anthropic's pricing page, in December 2026…"). These will age. Re-check them whenever the page's review date changes.
4. **"Partner" in professional-services pages.** I kept it where it means a partner in a consulting firm, the same sense as law and accounting partners. Say if you want it limited strictly to those two.
5. **Sector details I added from general knowledge**, not from your brief: the SF 330 form for US federal architecture and engineering work; carrier onboarding packets and accessorials in freight. Both are standard, but please read them as practitioners.
6. **Hour figures on `solutions__small-business`** (about 3, 4, 2 and 3 hours a week). They match the "Typical time back" figures on `/hire/`, so they stay. If `/hire/` changes, this page must follow.

## Not finished

- **92 word-count warnings remain.** Most are 5 to 40 words over; the pages are dense and I stopped cutting where it would have meant removing specific content. The coordinator confirmed these may stay.
- **`guides__ai-consultant-cost` shows as about 240 words over.** It is a guide at roughly 1,640 words, inside the 1,800 guide limit, but its brief has `schema_type: "Service"`, so the builder applies the 1,400 page cap. That is a builder classification, not a content problem. Either the builder treats `/guides/` slugs as guides, or the guide loses 240 words.
- I did not read every one of the 148 files end to end. Solutions pages, all hubs, the Team vs Enterprise and cost guides were read in full or near full. The rest were checked by corpus-wide searches for prices, brands, certifications, naming, statistics and plan claims.

## Pricing removal (later the same day)

The founders retired all published prices. Every dollar figure for Relative's work is gone from the 148 content files, and no third-party price is quoted.

Checks: `grep -E '\$[0-9]|9,000|12,000|\$99|1,188' content/*.json` returns nothing. Builder check: **0 errors, 111 warnings**, all word counts.

**What changed**
- **Cost sections (about 90 pages).** The package price block is replaced by a short scoped statement: there is no list price, what drives the quote for that page's reader, that it is agreed up front before work starts, and the typical shapes (Foundations about 6 weeks, Full Studio about 10 with a website). Drivers are written per sector or function (door count for property managers, providers and sites for medical practices, reps and email volume for a freight desk, and so on), and per page for the Solutions pages.
- **Cost FAQs (about 45).** Same approach: it depends on the named drivers; one quote agreed up front; the free Time-Back Plan or a short call gets a number. Sentences about larger organisations were kept.
- **"Fixed price" language.** "Fixed-price package", "fixed package", "published package" and "at a fixed price" became "typical package" or "a clear quote agreed up front" (75 files). "No package price" became "no standard package". A scoped pilot's "fixed fee against a written scope" stays, since that is a quote agreed up front.
- **Headings.** 14 "What it costs: Foundations $9,000, Full Studio $12,000" headings reworded, in four variants.
- **Fit sections.** 13 small-business fit lines had prices removed and a driver added.
- **`guides__ai-consultant-cost`.** Rewritten around pricing models, cost drivers and the eight comparison questions. It describes the three shapes and how we quote, with no figures. The worked example now budgets "one figure, agreed before kickoff" plus licences and staff time.
- **`solutions__claude-care-plan`.** Title, meta, lede, cost section and the billing FAQ rewritten: ongoing hosting, updates and support, quoted to what was built.
- **`solutions__small-business`.** Title, H1, meta and lede moved from "fixed price" to "a clear quote agreed up front".
- **Example figures.** Three worked examples used incidental dollar amounts (a variance threshold, a repair bill). They are reworded without numbers so the zero-dollar check holds.
- **`pages.json`.** `title`, `meta_description` and one `h1` updated to match content for 8 entries: the small-business agency page, website redesign, Care Plan, cost guide, AI automation agency, small business, mid-sized companies and enterprise.

**For the founders and the builder**
1. **`pages.json` still carries old prices in `angle`, `proof_angle` and `outline`.** These are brief fields and are not rendered, so I left them. Someone should clean them if the briefs are reused.
2. **`generate.py` still prints the package block with $9,000, $12,000 and $99, and still emits price offers in structured data** for three pages. With every page now `scoped` the block should no longer render, but the builder should confirm and remove the code.
3. **Word counts went up, from 92 warnings to 111.** The scoped statement is often a little longer than the price block it replaced. Most pages are within 40 words of the cap.
4. **Sibling pages in one sector share a driver phrase** (for example the four home-services pages all name crew size and the price book). The sentence around it varies. Worth a read if you want each one distinct.
5. **Workflow and session counts remain** in places (3 workflows, 4 review sessions, 30 days of support). The pricing update keeps the shapes, so I left them. Say if you want those softened too.
6. **The Care Plan billing FAQ** now says the term and figure are agreed when the package ends. Please confirm that matches how you intend to sell it.
