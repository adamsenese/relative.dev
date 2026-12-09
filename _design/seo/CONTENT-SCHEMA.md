# Content files for the SEO pages

Write in American English (see STRATEGY.md, "Language").


Writers produce one JSON file per page or hub in `_design/seo/content/`.
The builder renders them into `/<slug>/index.html`. Writers never write HTML;
the builder never writes copy.

**File name:** the slug with slashes turned into double underscores, no leading or trailing
underscores. `/industries/accounting/tax-season-intake/` → `industries__accounting__tax-season-intake.json`.
Section indexes such as `/solutions/` → `solutions.json`.

```json
{
  "slug": "/industries/accounting/tax-season-intake/",
  "title": "≤ 60 chars, from pages.json (may be tightened, must stay unique)",
  "meta_description": "≤ 155 chars, from pages.json (may be tightened)",
  "h1": "from pages.json",
  "eyebrow": "2–5 word label above the H1, e.g. 'Accounting firms · Small teams'",
  "lede": "2–3 sentences. Plain text. Names the reader and the problem precisely.",
  "sections": [
    { "h2": "Section heading", "body": "Markdown body (see below)" }
  ],
  "workflows": [
    { "name": "Intake triage", "before": "1–2 sentences", "after": "1–2 sentences", "how": "1–3 sentences on how it is built with Claude" }
  ],
  "worked_example": {
    "title": "A short heading",
    "body": "Markdown. A walk-through of one realistic scenario.",
    "note": "Illustrative example, not a client result."
  },
  "fit": {
    "smb": "1–3 sentences: is this a fit for a small business, and with what offer",
    "mid": "1–3 sentences for mid-sized companies",
    "large": "1–3 sentences for large organisations (scoped engagement, pilot team, no price)"
  },
  "steps": [ { "name": "Week 1: Listen", "detail": "1–2 sentences" } ],
  "faq": [ { "q": "Question?", "a": "Plain-text answer, 2–5 sentences." } ],
  "cta": { "heading": "Short heading", "body": "1–2 sentences" }
}
```

- `workflows`: 3–5 items.
- `steps`: 3–6 items.
- `faq`: 4–6 items, taken from `faq_questions` and refined.
- Every field is required except `worked_example`, which hubs and guides may omit.
- **Hubs:** the same file shape, but `sections` should introduce the topic and point readers to the right child page. The builder adds the child-page list automatically.
- **Related links and the CTA button:** the builder adds them from `pages.json` (`related`, `cta`, `cta_href`). Don't put them in the file.

## Markdown allowed in `body` fields

- Paragraphs, `### h3`, `- bullet` lists, `1. numbered` lists, `**bold**`, `*italic*`.
- Internal links in the form `[text](/path/)`. Only link to slugs that exist in `pages.json`, `/hire/`, `/hire/#start` or `/for/`. No external links.
- No raw HTML, no images and no tables.

## Length

- Pages: 900–1,400 words across all fields.
- Hubs: 600–900 words.
- Guides: up to 1,800 words.
