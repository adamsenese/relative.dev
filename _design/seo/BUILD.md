# Building the content pages

`generate.py` turns the briefs in `pages.json` and the writers' files in `content/` into static pages.
There is no runtime build: run it, look at the report, commit the output.

```
python3 _design/seo/generate.py --check     # report only, writes nothing
python3 _design/seo/generate.py             # build into the site root
```

Python 3.8+, standard library only. Run it from anywhere.

## What it reads and writes

| Reads | |
|---|---|
| `_design/seo/pages.json` | The briefs. Treated as final; never written. Do not rerun `_build/build.py`. |
| `_design/seo/content/*.json` | One file per page or hub, in the shape described in `CONTENT-SCHEMA.md`. Sub-folders (such as `_samples/`) are ignored. Slugs must sit in one of the six sections: solutions, platforms, development, industries, teams, guides. |
| `assets/logos/*.svg` | The four mono marks, inlined into every page. |

| Writes | |
|---|---|
| `/<slug>/index.html` | One per page or hub that has a valid content file. |
| `/sitemap.xml` | `/`, `/hire/` and every generated page, with `lastmod`. |
| `/robots.txt` | Allows everything except `/_design/` and `/for/`, and points to the sitemap. |

It is idempotent: the same inputs give byte-identical output, and files that would not change are not rewritten.
It never deletes anything. If a page is dropped from `content/`, remove its folder by hand.

Shared assets, written once and cached: `assets/pages.css` (styles) and `assets/pages.js` (optional behaviour).
Bump `ASSET_V` at the top of `generate.py` when either changes.

## Options

| Flag | Effect |
|---|---|
| `--check` | Run every check and print the report. Nothing is written. Exit code 1 if there are errors. |
| `--content DIR` | Read content from another folder. |
| `--out DIR` | Write somewhere other than the site root (used for previews). |
| `--date YYYY-MM-DD` | The "Last reviewed" date for files without their own `"reviewed"` field. Default is `REVIEWED` in the script. |
| `--no-field` | Leave the Hour Field canvas out of the pages entirely (see "The field"). |
| `--quiet` | Print errors and the summary line only. |

## Previewing with the samples

Three sample files (a hub, a packages page, a scoped pilot page) and two deliberately broken ones live in `content/_samples/`.
They are never picked up by a normal build.

```
python3 _design/seo/generate.py --content _design/seo/content/_samples --out _design/seo/_preview
# then open http://localhost:8765/_design/seo/_preview/solutions/
rm -r _design/seo/_preview
```

The same `--out` trick previews the real content without touching the site root.

## The report

**Errors** (the file is skipped, or the build should not ship):

- A content file that is not valid JSON, has a slug that is not in `pages.json`, has the wrong file name, or is missing a required field. The file is skipped and the rest of the build carries on.
- Duplicate titles or meta descriptions.
- External links, and internal links to a slug that does not exist in `pages.json`.
- Any dollar figure in a content file (`$` followed by a number). No prices are published, ours or anyone else's.

**Warnings** (the page is built; a person should look):

- Title over 60 characters, meta description over 155.
- Word count outside the range for its kind (pages 900 to 1,400; hubs 600 to 900; guides up to 1,800).
- Too few or too many workflows (3 to 5), steps (3 to 6) or questions (4 to 6).
- A page without a worked example, or a worked-example note that does not say "Illustrative".
- A link, related page or hub that has no page yet. Such links are rendered as plain text and related entries are left out, so a partial launch never ships a 404. They become links on the next run once the target exists.
- Raw HTML, image or table markdown in a text field.
- A number that reads as a price without a dollar sign (9,000, 12,000, 1,188, "dollars", "USD").
- Phrases the brands rule forbids ("trusted by", "our clients include" and similar).
- The twenty most similar pairs of pages, if they share 20% or more of their five-word phrases.

**Notes:** how many briefs still have no content file, and where an H1 differs from the brief.

## The template

Order on every page: bar, breadcrumb, eyebrow / H1 / lede with the primary button, the writer's sections, (hubs: the list of child pages), workflows as before and after, the worked example with its note, "Is this a fit?" by size, the engagement-shapes block, steps, questions, related pages, the brands row, the AI row, the closing call to action, footer.

- **One H1**; every block is an H2; workflows, sizes, steps and questions are H3s.
- **Buttons** come from `cta` in the brief: `free_plan` "Get your free Time-Back Plan", `team_rollout` "Plan your team rollout", `pilot` "Talk to us about a pilot team", `project_quote` "Tell us about your project". All go to the brief's `cta_href`.
- **No prices, anywhere.** The template never prints a dollar figure and never emits an `Offer`. A block titled "How an engagement is shaped" describes Foundations (about 6 weeks), Full Studio (about 10 weeks, including a website) and the Care Plan (ongoing), and ends "Every engagement is quoted to your size and scope, agreed before work starts." It appears on pages for small and mid-sized readers whose button is the free plan or a team rollout (`size` smb, mid or all, and `cta` free_plan or team_rollout), straight after the writer's own cost section if there is one, otherwise after the fit section. Pilot pages for large organisations and development-project pages do not carry it.
- **Brands row**: heading, four inline mono marks, and the caption, exactly as in the strategy. The same block is on `/hire/` (under the two portraits) and `/for/` (above its footer). It is not on the homepage.
- **AI row**: directly under the brands row, the heading "AI we build with", six typeset names (Claude, ChatGPT, Grok, Gemini, Microsoft 365 Copilot, open-weight models) and the independence caption. Text only: no AI-company logos, per the strategy's naming rules. Each name links to its `/platforms/` page when that page exists. The same row is on `/hire/`; it is not on the homepage or `/for/`.
- **Breadcrumb and related links** come from `hub` and `related` in the brief. Labels are made from the slug.
- **Structured data**: one `@graph` with `BreadcrumbList`, `FAQPage`, and `Service`, `Article` or `CollectionPage` (with an `ItemList` of children) by `schema_type`. Provider and publisher point to `https://relative.dev/#org`. No `Offer` or price is ever emitted.
- **Open Graph image**: `plan.jpg` (the hourglass) on `free_plan` pages, `hire.jpg` (the week) on the rest.
- **Each page carries its own small week of forty tiles** beside the H1, drawn from its slug, and a dusk panel for the closing call to action. Both are inline SVG.

## The field

The pages are plain HTML and CSS and read fully with JavaScript off. A still lattice of tiles sits in the page margins.

`pages.js` (under 3KB) does two optional things:

1. Remembers `utm_*` and `ref` from the landing URL for the visit and adds the `utm_*` values to every link to `/hire/`, so the campaign reaches the form. `relative.js` also falls back to the remembered values at submit, and the notification email now has `Ref` and `Medium` rows.
2. On screens at least 1280px wide with a fine pointer, after the page has loaded and the browser is idle, it loads the Hour Field and shows `tide` in the margins only. It does nothing on phones, with reduced motion, with data saver, on low-memory devices or with `?field=off`.

The strategy (4.6) asks for no WebGL on these pages; the project brief asks for the field as progressive enhancement. This is the middle: nothing is preloaded and no phone ever downloads three.js. To drop it completely, build with `--no-field`.

## Weight

A typical page is about 55KB of HTML (20KB gzipped), of which the four inline logos are about 33KB. Shared CSS is 17KB. Fonts are Geist and Geist Mono with `display=swap`. There are no images, so nothing shifts as the page loads.
