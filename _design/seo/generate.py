#!/usr/bin/env python3
"""Relative Industries: static generator for the content pages (see BUILD.md).

Reads   _design/seo/pages.json          the briefs (final; this script never writes it)
        _design/seo/content/*.json      one file per page or hub (CONTENT-SCHEMA.md)
        assets/logos/*.svg              the mono brand marks, inlined
Writes  /<slug>/index.html              for every page and hub that has a valid content file
        /sitemap.xml, /robots.txt

No dependencies beyond the standard library. Idempotent: the same inputs give byte-identical
output and unchanged files are not rewritten. Missing or invalid content is reported and skipped.

    python3 _design/seo/generate.py            build
    python3 _design/seo/generate.py --check    report only, write nothing
"""
import argparse
import hashlib
import html
import json
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent
ORIGIN = 'https://relative.dev'
ORG = {'@id': ORIGIN + '/#org'}
REVIEWED = '2026-12-09'          # default "Last reviewed" date; a content file may carry its own "reviewed"
ASSET_V = '2'                    # cache-buster for pages.css / pages.js

SECTIONS = ['solutions', 'platforms', 'development', 'industries', 'teams', 'guides']
SECTION_LABEL = {'solutions': 'Solutions', 'platforms': 'Platforms', 'development': 'Development', 'industries': 'Industries', 'teams': 'Teams', 'guides': 'Guides'}
ALWAYS_OK = {'/', '/hire/', '/hire/#start', '/for/'}      # link targets that exist outside this programme

CTA_LABEL = {
    'free_plan': 'Get your free Time-Back Plan',
    'team_rollout': 'Plan your team rollout',
    'pilot': 'Talk to us about a pilot team',
    'project_quote': 'Tell us about your project',
}
CTA_HINT = {
    'free_plan': 'Free, no call needed. In your inbox within two business days.',
    'team_rollout': 'Tell us about your team. A person replies, not a sequence.',
    'pilot': 'Tell us about the team you have in mind. A person replies.',
    'project_quote': 'A short note is enough to start. A person replies.',
}
OG = {
    'hire': ('/images/og/hire.jpg', 'A week of hours drawn in diamond tiles, with the hours Claude returned shown in blue.'),
    'plan': ('/images/og/plan.jpg', 'An hourglass drawn in diamond tiles, its sand turned blue: time returned.'),
}
# No prices are published anywhere (STRATEGY "Pricing update"): the template never prints one and never emits an Offer.

BRANDS = [('cme', 'CME', 26), ('marvin', 'Marvin Windows', 24), ('hyatt', 'Hyatt', 26), ('pg', 'P&G', 30)]
BRANDS_HEADING = "Brands we've worked with"
BRANDS_CAPTION = 'Selected work by Adam and Dom, in agency and in-house roles.'

# The AI row is typeset names only: no AI-company logos anywhere (STRATEGY "Naming other companies' AI products").
AI_HEADING = 'AI we build with'
AI_CAPTION = 'Claude-first, chosen by the job. Relative is an independent studio, with no affiliation with these companies.'
AI_NAMES = [('Claude', '/platforms/claude-implementation/'), ('ChatGPT', '/platforms/chatgpt-enterprise-rollout/'),
            ('Grok', '/platforms/grok-implementation/'), ('Gemini', '/platforms/gemini-for-google-workspace-rollout/'),
            ('Microsoft 365 Copilot', '/platforms/microsoft-365-copilot-rollout/'), ('open-weight models', '/platforms/open-weight-model-deployment/')]

LIMITS = {'title': 60, 'meta_description': 155}
WORDS = {'page': (900, 1400), 'hub': (600, 900), 'guide': (900, 1800)}
COUNTS = {'workflows': (3, 5), 'steps': (3, 6), 'faq': (4, 6)}
NEVER = ['trusted by', 'our clients include', 'clients include', 'case study', 'case studies']   # brands rule (STRATEGY 0.2)

ACRONYM = {'ai': 'AI', 'hr': 'HR', 'it': 'IT', 'cpa': 'CPA', 'crm': 'CRM', 'rfp': 'RFP', 'rfps': 'RFPs', 'sop': 'SOP', 'nda': 'NDA',
           'mvp': 'MVP', 'dtc': 'DTC', 'sows': 'SOWs', 'gpts': 'GPTs', 'chatgpt': 'ChatGPT', 'claude': 'Claude', 'shopify': 'Shopify',
           'ecommerce': 'e-commerce', 'openai': 'OpenAI', 'api': 'API', 'grok': 'Grok', 'gemini': 'Gemini', 'google': 'Google',
           'workspace': 'Workspace', 'microsoft': 'Microsoft', 'copilot': 'Copilot'}

MARK = '<svg viewBox="0 0 256 256" aria-hidden="true" focusable="false">' + ''.join(
    f'<path d="M{x} {y}l32 32-32 32-32-32z"/>' for x, y in
    [(96, 0), (160, 0), (32, 64), (96, 64), (160, 64), (224, 64), (32, 128), (96, 128), (160, 128), (224, 128), (96, 192), (160, 192)]) + '</svg>'

esc = lambda s: html.escape(str(s), quote=True)


# --------------------------------------------------------------------------- markdown (the subset in CONTENT-SCHEMA.md)

LINK_RE = re.compile(r'\[([^\]]+)\]\(([^)\s]+)\)')


def inline(text, ctx):
    """Escape, then bold, italic and internal links. Links to pages that are not being generated become plain text."""
    out, pos = [], 0
    for m in LINK_RE.finditer(text):
        out.append(emph(esc(text[pos:m.start()])))
        label, href = m.group(1), m.group(2)
        ctx['links'].append(href)
        out.append(f'<a href="{esc(href)}">{emph(esc(label))}</a>' if ctx['ok'](href) else emph(esc(label)))
        pos = m.end()
    out.append(emph(esc(text[pos:])))
    return ''.join(out)


def emph(s):
    s = re.sub(r'\*\*(.+?)\*\*', r'<strong>\1</strong>', s)
    return re.sub(r'(?<![\*\w])\*(?!\s)(.+?)(?<!\s)\*(?![\*\w])', r'<em>\1</em>', s)


def markdown(src, ctx):
    blocks, para, items, kind = [], [], [], None

    def flush():
        nonlocal para, items, kind
        if para:
            blocks.append('<p>' + inline(' '.join(para), ctx) + '</p>')
            para = []
        if items:
            blocks.append(f'<{kind}>' + ''.join('<li>' + inline(i, ctx) + '</li>' for i in items) + f'</{kind}>')
            items, kind = [], None

    for raw in str(src or '').replace('\r\n', '\n').split('\n'):
        line = raw.strip()
        if not line:
            flush()
            continue
        h = re.match(r'^#{2,4}\s+(.*)$', line)
        ul = re.match(r'^[-*]\s+(.*)$', line)
        ol = re.match(r'^\d+[.)]\s+(.*)$', line)
        if h:
            flush()
            blocks.append('<h3>' + inline(h.group(1), ctx) + '</h3>')
        elif ul or ol:
            k = 'ul' if ul else 'ol'
            if para or (items and kind != k):
                flush()
            kind = k
            items.append((ul or ol).group(1))
        elif items and raw.startswith((' ', '\t')):
            items[-1] += ' ' + line            # a wrapped list item
        else:
            if items:
                flush()
            para.append(line)
    flush()
    return '\n'.join(blocks)


def words(*texts):
    n = 0
    for t in texts:
        t = LINK_RE.sub(r'\1', str(t or ''))
        n += len(re.findall(r"[A-Za-z0-9$%][A-Za-z0-9$%'’.,/-]*", t))
    return n


# --------------------------------------------------------------------------- loading and validating

def slug_file(slug):
    return slug.strip('/').replace('/', '__') + '.json'


def label_for(slug):
    seg = slug.strip('/').split('/')[-1]
    if slug.strip('/') in SECTION_LABEL:
        return SECTION_LABEL[slug.strip('/')]
    ws = [ACRONYM.get(w, w) for w in seg.split('-')]
    s = ' '.join(ws)
    return s[:1].upper() + s[1:]


def kind_of(page):
    if page['type'] == 'hub':
        return 'hub'
    return 'guide' if page['schema_type'] == 'Article' else 'page'


class Report:
    def __init__(self):
        self.errors, self.warnings, self.notes = [], [], []

    def err(self, where, msg): self.errors.append(f'{where}: {msg}')
    def warn(self, where, msg): self.warnings.append(f'{where}: {msg}')
    def note(self, msg): self.notes.append(msg)


def load(content_dir, rep):
    pages = json.loads((HERE / 'pages.json').read_text(encoding='utf-8'))
    by_slug = {p['slug']: p for p in pages}
    content, seen = {}, set()
    for f in sorted(content_dir.glob('*.json')):
        seen.add(f.name)
        try:
            c = json.loads(f.read_text(encoding='utf-8'))
        except Exception as e:
            rep.err(f.name, f'not valid JSON ({e}); skipped')
            continue
        problems = validate(f.name, c, by_slug)
        if problems:
            for p in problems:
                rep.err(f.name, p)
            rep.err(f.name, 'skipped')
            continue
        content[c['slug']] = c
    missing = [p['slug'] for p in pages if slug_file(p['slug']) not in seen]
    return pages, by_slug, content, missing


def validate(name, c, by_slug):
    """Structural problems that make a file unrenderable. Anything softer is a --check warning."""
    bad = []
    if not isinstance(c, dict):
        return ['top level must be an object']
    slug = c.get('slug')
    if slug not in by_slug:
        return [f'slug {slug!r} is not in pages.json']
    if name != slug_file(slug):
        bad.append(f'file name should be {slug_file(slug)} for slug {slug}')
    hub = by_slug[slug]['type'] == 'hub'
    for k in ('title', 'meta_description', 'h1', 'eyebrow', 'lede'):
        if not isinstance(c.get(k), str) or not c[k].strip():
            bad.append(f'"{k}" is missing or empty')
    shapes = {'sections': ('h2', 'body'), 'workflows': ('name', 'before', 'after', 'how'), 'steps': ('name', 'detail'), 'faq': ('q', 'a')}
    for k, fields in shapes.items():
        v = c.get(k)
        if v is None and hub and k in ('workflows', 'steps'):
            continue                                   # tolerated on hubs; reported by --check
        if not isinstance(v, list) or not v:
            bad.append(f'"{k}" must be a non-empty list')
            continue
        for i, item in enumerate(v):
            if not isinstance(item, dict) or any(not isinstance(item.get(f), str) or not item[f].strip() for f in fields):
                bad.append(f'"{k}"[{i}] needs {", ".join(fields)}')
    we = c.get('worked_example')
    if we is not None and (not isinstance(we, dict) or any(not isinstance(we.get(f), str) or not we[f].strip() for f in ('title', 'body', 'note'))):
        bad.append('"worked_example" needs title, body and note')
    fit = c.get('fit')
    if not isinstance(fit, dict) or any(not isinstance(fit.get(f), str) or not fit[f].strip() for f in ('smb', 'mid', 'large')):
        bad.append('"fit" needs smb, mid and large')
    cta = c.get('cta')
    if not isinstance(cta, dict) or any(not isinstance(cta.get(f), str) or not cta[f].strip() for f in ('heading', 'body')):
        bad.append('"cta" needs heading and body')
    return bad


# --------------------------------------------------------------------------- pieces of the page

def motif(slug):
    """A small week of forty hours, different for every page, drawn in the logo's tile."""
    h = hashlib.sha256(slug.encode()).digest()
    order = sorted(range(40), key=lambda i: h[i % 32] ^ (i * 37 % 251))
    spent, back = set(order[:15]), set(sorted(order[:15])[:7])
    out = []
    for i in range(40):
        c, r = i % 5, i // 5
        cls = 'b' if i in back else 'c' if i in spent else 'g'
        out.append(f'<path class="{cls}" d="M{10 + c * 20} {r * 20}l10 10-10 10-10-10z"/>')
    return '<svg class="motif" viewBox="0 0 100 160" width="190" height="304" aria-hidden="true" focusable="false">' + ''.join(out) + '</svg>'


SUN = ('<svg class="sun" viewBox="0 0 200 150" width="200" height="150" aria-hidden="true" focusable="false">'
       '<clipPath id="hz"><rect width="200" height="100"/></clipPath>'
       '<path class="s" clip-path="url(#hz)" d="M100 44l62 62-62 62-62-62z"/>'
       '<path class="h" d="M0 100.5H200"/>'
       '<path class="w" d="M84 110l2 2-2 2-2-2zM116 110l2 2-2 2-2-2zM100 112l2 2-2 2-2-2zM70 122l3 3-3 3-3-3zM100 124l3 3-3 3-3-3zM130 122l3 3-3 3-3-3z'
       'M56 138l4 4-4 4-4-4zM86 140l4 4-4 4-4-4zM116 140l4 4-4 4-4-4zM146 138l4 4-4 4-4-4z"/></svg>')


def logos():
    out = []
    for key, name, height in BRANDS:
        src = (ROOT / 'assets' / 'logos' / f'{key}.svg').read_text(encoding='utf-8')
        box = re.search(r'viewBox="([^"]+)"', src).group(1)
        x, y, w, h = [float(v) for v in box.split()]
        inner = re.sub(r'^.*?<svg[^>]*>', '', src, flags=re.S)
        inner = re.sub(r'<title>.*?</title>', '', inner, flags=re.S)
        inner = re.sub(r'</svg>\s*$', '', inner.strip())
        inner = re.sub(r'\s*\n\s*', ' ', inner)
        width = round(height * w / h)
        out.append(f'<li><svg viewBox="{box}" width="{width}" height="{height}" style="--h:{height}px" role="img" aria-label="{esc(name)}" '
                   f'fill="currentColor" focusable="false">{inner}</svg></li>')
    return ''.join(out)


def brands_block(logo_html, tag='section', cls='block brands'):
    return (f'<{tag} class="{cls}" aria-labelledby="brands-h">\n<h2 id="brands-h">{esc(BRANDS_HEADING)}</h2>\n'
            f'<ul>{logo_html}</ul>\n<p>{esc(BRANDS_CAPTION)}</p>\n</{tag}>')


def nice_date(iso):
    m = re.match(r'^(\d{4})-(\d{2})-(\d{2})$', iso or '')
    if not m:
        return iso
    months = 'January February March April May June July August September October November December'.split()
    return f'{months[int(m.group(2)) - 1]} {int(m.group(3))}, {m.group(1)}'


def ai_block(live=lambda slug: False, here=None, tag='section', cls='block ai', hid='ai-h'):
    """The typeset row of AI names. A name links to its /platforms/ page when that page exists (and is not this page)."""
    items = []
    for name, slug in AI_NAMES:
        items.append(f'<li><a href="{esc(slug)}">{esc(name)}</a></li>' if live(slug) and slug != here else f'<li>{esc(name)}</li>')
    return (f'<{tag} class="{cls}" aria-labelledby="{hid}">\n<h2 id="{hid}">{esc(AI_HEADING)}</h2>\n'
            f'<ul>{"".join(items)}</ul>\n<p>{esc(AI_CAPTION)}</p>\n</{tag}>')


def crumbs_for(page, by_slug):
    chain, cur, guard = [], page, 0
    while cur and guard < 6:
        chain.append(cur['slug'])
        cur = by_slug.get(cur.get('hub'))
        guard += 1
    return list(reversed(chain))


def cta_button(page, extra=''):
    return (f'<a class="cta" href="{esc(page["cta_href"])}"{extra}><i class="dm" aria-hidden="true"></i>'
            f'{esc(CTA_LABEL[page["cta"]])} <span class="arr" aria-hidden="true">→</span></a>')


def link_list(slugs, by_slug, content):
    rows = []
    for s in slugs:
        p, c = by_slug[s], content[s]
        rows.append(f'<li><a href="{esc(s)}"><span class="t">{esc(c["h1"])}</span><span class="arr" aria-hidden="true">→</span>'
                    f'<span class="d">{esc(c["meta_description"])}</span></a></li>')
    return '<ul class="links">' + ''.join(rows) + '</ul>'


def jsonld(page, c, trail, children, reviewed, og_image):
    url = ORIGIN + page['slug']
    graph = [{
        '@type': 'BreadcrumbList', '@id': url + '#breadcrumb',
        'itemListElement': [{'@type': 'ListItem', 'position': 1, 'name': 'Relative Industries', 'item': ORIGIN + '/'}] + [
            {'@type': 'ListItem', 'position': i + 2, 'name': name, 'item': ORIGIN + slug} for i, (slug, name, _) in enumerate(trail)],
    }]
    st = page['schema_type']
    if st == 'Article':
        graph.append({'@type': 'Article', '@id': url + '#article', 'headline': c['h1'], 'description': c['meta_description'],
                      'mainEntityOfPage': url, 'url': url, 'image': ORIGIN + og_image, 'inLanguage': 'en',
                      'datePublished': reviewed, 'dateModified': reviewed, 'author': ORG, 'publisher': ORG})
    elif st == 'CollectionPage':
        node = {'@type': 'CollectionPage', '@id': url + '#page', 'name': c['h1'], 'description': c['meta_description'], 'url': url,
                'inLanguage': 'en', 'publisher': ORG}
        if children:
            node['mainEntity'] = {'@type': 'ItemList', 'itemListElement': [
                {'@type': 'ListItem', 'position': i + 1, 'name': name, 'url': ORIGIN + slug} for i, (slug, name) in enumerate(children)]}
        graph.append(node)
    else:
        node = {'@type': 'Service', '@id': url + '#service', 'name': c['h1'], 'description': c['meta_description'],
                'serviceType': page['primary_keyword'], 'url': url, 'provider': ORG}
        graph.append(node)
    if c.get('faq'):
        graph.append({'@type': 'FAQPage', '@id': url + '#faq', 'mainEntity': [
            {'@type': 'Question', 'name': f['q'].strip(), 'acceptedAnswer': {'@type': 'Answer', 'text': f['a'].strip()}} for f in c['faq']]})
    data = json.dumps({'@context': 'https://schema.org', '@graph': graph}, ensure_ascii=False, separators=(',', ':'))
    return data.replace('</', '<\\/')


SHAPES = '''<section class="block" aria-labelledby="shape-h">
<p class="lab">Typical shapes, adjusted to you</p>
<h2 id="shape-h">How an engagement is shaped</h2>
<div class="cols">
<div><h3>Foundations</h3><p class="lab">About 6 weeks</p><p>A workflow audit of your real week, your AI assistant set up for the whole team, the first workflows built with you, training, review sessions and follow-up support.</p></div>
<div><h3>Full Studio</h3><p class="lab">About 10 weeks</p><p>Everything in Foundations, plus your website redesigned and built, wired into the same workflows.</p></div>
<div><h3>Care Plan</h3><p class="lab">Ongoing</p><p>Hosting, updates and support after the build. Optional, with either shape.</p></div>
</div>
<p class="care">Every engagement is quoted to your size and scope, agreed before work starts.</p>
</section>'''


def render(page, c, by_slug, content, logo_html, opts, rep):
    slug = page['slug']
    ok = lambda href: href in ALWAYS_OK or href.split('#')[0] in content or href.split('#')[0] in ALWAYS_OK
    ctx = {'links': [], 'ok': ok}
    hub = page['type'] == 'hub'
    reviewed = c.get('reviewed') or opts.date
    og_image, og_alt = OG['plan' if page['cta'] == 'free_plan' else 'hire']
    url = ORIGIN + slug
    title, desc = c['title'].strip(), c['meta_description'].strip()
    og_title = re.sub(r'\s*[|·–-]\s*Relative( Industries)?\s*$', '', title)

    # breadcrumb: Home / section / hub / this page. Ancestors without a page yet are shown as text.
    trail = [(s, label_for(s), s in content) for s in crumbs_for(page, by_slug)]
    crumb = ['<li><a href="/">Home</a></li>']
    for s, name, live in trail[:-1]:
        crumb.append(f'<li><a href="{esc(s)}">{esc(name)}</a></li>' if live else f'<li><span>{esc(name)}</span></li>')
    crumb.append(f'<li><span aria-current="page">{esc(trail[-1][1])}</span></li>')

    children = [p['slug'] for p in by_slug.values() if p.get('hub') == slug and p['slug'] in content] if hub else []
    related = [s for s in page.get('related', []) if s in content and s != slug]

    parts = []
    # the package block follows the writer's own cost section when there is one, otherwise the fit section
    cost_at = next((i for i, s in enumerate(c['sections']) if re.search(r'\b(costs?|pric(e|es|ing)|fees?|quoted?|scoped?)\b', s['h2'], re.I)), None)
    # shown to the readers these shapes are for: small and mid-sized teams starting with a plan or a team rollout
    # (not pilots for large organisations, and not development projects, which are scoped from scratch)
    show_packages = page['size'] in ('smb', 'mid', 'all') and page['cta'] in ('free_plan', 'team_rollout')
    for i, s in enumerate(c['sections']):
        parts.append(f'<section class="block split" aria-labelledby="s{i + 1}">\n<div class="hd"><h2 id="s{i + 1}">{inline(s["h2"].strip(), ctx)}</h2></div>\n'
                     f'<div class="prose">\n{markdown(s["body"], ctx)}\n</div>\n</section>')
        if show_packages and cost_at == i:
            parts.append(SHAPES)

    if hub and children:
        parts.append(f'<section class="block" aria-labelledby="kids-h">\n<p class="lab">{esc(label_for(slug))}</p>\n'
                     f'<h2 id="kids-h">In this section</h2>\n{link_list(children, by_slug, content)}\n</section>')

    if c.get('workflows'):
        rows = []
        for w in c['workflows']:
            rows.append(f'<article class="flow"><h3>{esc(w["name"].strip())}</h3><div class="ba">'
                        f'<div class="before"><p class="lab">Before</p><p>{inline(w["before"].strip(), ctx)}</p></div>'
                        f'<div class="after"><p class="lab">After</p><p>{inline(w["after"].strip(), ctx)}</p></div></div>'
                        f'<p class="how"><b>How it is built</b>{inline(w["how"].strip(), ctx)}</p></article>')
        parts.append('<section class="block" aria-labelledby="flows-h">\n<p class="lab">Before and after</p>\n'
                     '<h2 id="flows-h">The workflows</h2>\n<div class="flows">\n' + '\n'.join(rows) + '\n</div>\n</section>')

    we = c.get('worked_example')
    if we:
        parts.append('<section class="block" aria-labelledby="eg-h">\n<div class="example">\n'
                     f'<p class="lab note">{esc(we["note"].strip())}</p>\n<h2 id="eg-h">{inline(we["title"].strip(), ctx)}</h2>\n'
                     f'<div class="prose">\n{markdown(we["body"], ctx)}\n</div>\n</div>\n</section>')

    fit = c['fit']
    parts.append('<section class="block" aria-labelledby="fit-h">\n<p class="lab">By size</p>\n<h2 id="fit-h">Is this a fit?</h2>\n<div class="cols">\n'
                 f'<div><h3>Small business</h3><p>{inline(fit["smb"].strip(), ctx)}</p></div>\n'
                 f'<div><h3>Mid-sized company</h3><p>{inline(fit["mid"].strip(), ctx)}</p></div>\n'
                 f'<div><h3>Large organization</h3><p>{inline(fit["large"].strip(), ctx)}</p></div>\n</div>\n</section>')

    if show_packages and cost_at is None:
        parts.append(SHAPES)

    if c.get('steps'):
        lis = ''.join(f'<li><h3>{esc(s["name"].strip())}</h3><p>{inline(s["detail"].strip(), ctx)}</p></li>' for s in c['steps'])
        parts.append(f'<section class="block split" aria-labelledby="steps-h">\n<div class="hd"><p class="lab">Step by step</p>\n<h2 id="steps-h">How it goes</h2></div>\n<ol class="steps">{lis}</ol>\n</section>')

    qs = ''.join(f'<div><h3>{esc(f["q"].strip())}</h3><p>{esc(f["a"].strip())}</p></div>' for f in c['faq'])
    parts.append(f'<section class="block split" aria-labelledby="faq-h">\n<div class="hd"><p class="lab">Good questions</p>\n<h2 id="faq-h">Questions</h2></div>\n<div class="faq">{qs}</div>\n</section>')

    if related:
        parts.append(f'<section class="block" aria-labelledby="rel-h">\n<p class="lab">Keep reading</p>\n<h2 id="rel-h">Related</h2>\n{link_list(related, by_slug, content)}\n</section>')

    parts.append(brands_block(logo_html))
    parts.append(ai_block(lambda s: s in content, slug))

    foot_links = ''.join(f'<a href="/{s}/">{SECTION_LABEL[s]}</a>' for s in SECTIONS if f'/{s}/' in content)
    field_attr = '' if opts.field else ' data-field="off"'
    canvas = '<canvas id="hourfield" aria-hidden="true"></canvas>\n' if opts.field else ''
    og_type = 'article' if page['schema_type'] == 'Article' else 'website'

    doc = f'''<!DOCTYPE html>
<html lang="en" class="pg"{field_attr}>
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>{esc(title)}</title>
<meta name="description" content="{esc(desc)}">
<link rel="canonical" href="{esc(url)}">
<meta name="theme-color" content="#F4F0E8">
<meta property="og:title" content="{esc(og_title)}">
<meta property="og:description" content="{esc(desc)}">
<meta property="og:type" content="{og_type}">
<meta property="og:url" content="{esc(url)}">
<meta property="og:site_name" content="Relative Industries">
<meta property="og:image" content="{ORIGIN}{og_image}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="{esc(og_alt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{esc(og_title)}">
<meta name="twitter:description" content="{esc(desc)}">
<meta name="twitter:image" content="{ORIGIN}{og_image}">
<link rel="icon" type="image/x-icon" href="/images/favicon.ico?v=3">
<link rel="icon" type="image/png" sizes="32x32" href="/images/relativefavi.png?v=3">
<link rel="apple-touch-icon" href="/images/relativefavi.png?v=3">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Geist:wght@400..600&amp;family=Geist+Mono:wght@400&amp;display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/pages.css?v={ASSET_V}">
<script type="application/ld+json">{jsonld(page, c, trail, [(s, content[s]['h1']) for s in children], reviewed, og_image)}</script>
</head>
<body>
<a class="skip" href="#content">Skip to content</a>
{canvas}<header class="bar"><div class="wrap">
<a class="brand" href="/" aria-label="Relative Industries, home">{MARK}<span>Relative Industries</span></a>
<a class="link" href="{esc(page['cta_href'])}">Work with us</a>
</div></header>

<main id="content"><div class="wrap">
<nav class="crumbs" aria-label="Breadcrumb"><ol>{''.join(crumb)}</ol></nav>

<header class="hero">
<div>
<p class="lab">{esc(c['eyebrow'].strip())}</p>
<h1>{esc(c['h1'].strip())}</h1>
<p class="lede">{inline(c['lede'].strip(), ctx)}</p>
<div class="acts">{cta_button(page)}<p class="lab">{esc(CTA_HINT[page['cta']])}</p></div>
</div>
{motif(slug)}
</header>

{chr(10).join(parts)}

</div></main>

<section class="close" aria-labelledby="close-h"><div class="wrap">
<div>
<h2 id="close-h">{esc(c['cta']['heading'].strip())}</h2>
<p>{inline(c['cta']['body'].strip(), ctx)}</p>
{cta_button(page)}
</div>
{SUN}
</div></section>

<footer class="foot"><div class="wrap">
<nav aria-label="Sections"><a href="/">Home</a><a href="/hire/">Work with us</a>{foot_links}</nav>
<span>Last reviewed <time datetime="{esc(reviewed)}">{esc(nice_date(reviewed))}</time> · &copy; 2026 Relative Industries LLC · <a href="mailto:adam@relative.dev">adam@relative.dev</a></span>
</div></footer>
<script src="/assets/pages.js?v={ASSET_V}" defer></script>
</body>
</html>
'''
    return doc, ctx['links'], related, children


# --------------------------------------------------------------------------- checks

def all_text(c):
    t = [c.get('eyebrow'), c.get('h1'), c.get('lede')]
    for s in c.get('sections') or []:
        t += [s.get('h2'), s.get('body')]
    for w in c.get('workflows') or []:
        t += [w.get('name'), w.get('before'), w.get('after'), w.get('how')]
    we = c.get('worked_example') or {}
    t += [we.get('title'), we.get('body'), we.get('note')]
    t += list((c.get('fit') or {}).values())
    for s in c.get('steps') or []:
        t += [s.get('name'), s.get('detail')]
    for f in c.get('faq') or []:
        t += [f.get('q'), f.get('a')]
    t += list((c.get('cta') or {}).values())
    return [x for x in t if isinstance(x, str)]


def check(pages, by_slug, content, missing, links_by_slug, rep):
    seen_title, seen_desc = {}, {}
    for slug, c in content.items():
        page, kind = by_slug[slug], kind_of(by_slug[slug])
        for key, lim in LIMITS.items():
            n = len(c[key].strip())
            if n > lim:
                rep.warn(slug, f'{key} is {n} characters (limit {lim})')
        seen_title.setdefault(c['title'].strip().lower(), []).append(slug)
        seen_desc.setdefault(c['meta_description'].strip().lower(), []).append(slug)
        if c['h1'].strip() != page['h1'].strip():
            rep.note(f'{slug}: h1 differs from pages.json (allowed; check it still carries the keyword)')
        texts = all_text(c)
        n = words(*texts)
        lo, hi = WORDS[kind]
        if n < lo or n > hi:
            rep.warn(slug, f'{n} words; {kind}s should be {lo} to {hi}')
        for key, (lo, hi) in COUNTS.items():
            k = len(c.get(key) or [])
            if not (lo <= k <= hi) and not (kind == 'hub' and key in ('workflows', 'steps') and k == 0):
                rep.warn(slug, f'{k} {key}; expected {lo} to {hi}')
        if kind == 'page' and not c.get('worked_example'):
            rep.warn(slug, 'no worked_example (only hubs and guides may omit it)')
        we = c.get('worked_example')
        if we and 'illustrative' not in we['note'].lower():
            rep.warn(slug, 'worked_example.note does not say "Illustrative"')
        blob = ' '.join(texts)
        if re.search(r'<[a-zA-Z/][^>]*>', blob):
            rep.warn(slug, 'raw HTML in a text field (it will be shown escaped)')
        if re.search(r'!\[[^\]]*\]\(', blob) or re.search(r'^\s*\|.*\|\s*$', blob, re.M):
            rep.warn(slug, 'image or table markdown is not supported')
        low = blob.lower()
        for phrase in NEVER:
            if phrase in low:
                rep.warn(slug, f'contains "{phrase}" (brands rule: read it in context)')
        meta = ' '.join([c['title'], c['meta_description']])
        for m in sorted(set(re.findall(r'(?:US)?\$\s?\d[\d,.]*\s?(?:k|m|/mo|/month|/hr|/hour)?', blob + ' ' + meta, re.I))):
            rep.err(slug, f'dollar figure "{m.strip()}" (no prices are published anywhere)')
        if re.search(r'\b(9,000|12,000|1,188)\b|\b\d[\d,.]*\s?(dollars|USD)\b', blob + ' ' + meta, re.I):
            rep.warn(slug, 'a number that reads as a price (9,000, 12,000, 1,188, "dollars" or "USD"): read it in context')
        for href in links_by_slug.get(slug, []):
            base = href.split('#')[0]
            if re.match(r'^[a-z]+:', href) or href.startswith('//'):
                rep.err(slug, f'external link {href} (not allowed)')
            elif href in ALWAYS_OK or base in ALWAYS_OK:
                continue
            elif base not in by_slug:
                rep.err(slug, f'broken internal link {href} (no such slug in pages.json)')
            elif base not in content:
                rep.warn(slug, f'links to {base}, which has no page yet (rendered as plain text)')
        for s in page.get('related', []):
            if s not in content:
                rep.warn(slug, f'related page {s} has no page yet (left out)')
        hub = page.get('hub')
        if hub and hub in by_slug and hub not in content:
            rep.warn(slug, f'its hub {hub} has no page yet (breadcrumb shows it as text)')
    for label, seen in (('title', seen_title), ('meta_description', seen_desc)):
        for text, slugs in seen.items():
            if len(slugs) > 1:
                rep.err(', '.join(slugs), f'duplicate {label}')
    # near-duplicate bodies: 5-word shingles, top pairs for a human read
    sh = {}
    for slug, c in content.items():
        toks = re.findall(r"[a-z0-9$']+", ' '.join(all_text(c)).lower())
        sh[slug] = {' '.join(toks[i:i + 5]) for i in range(max(0, len(toks) - 4))}
    pairs, keys = [], sorted(sh)
    for i, a in enumerate(keys):
        for b in keys[i + 1:]:
            inter = len(sh[a] & sh[b])
            if inter:
                pairs.append((inter / max(1, min(len(sh[a]), len(sh[b]))), a, b))
    for score, a, b in sorted(pairs, reverse=True)[:20]:
        if score >= 0.2:
            rep.warn(f'{a} ~ {b}', f'{round(score * 100)}% shared 5-word phrases')
    if missing:
        rep.note(f'{len(missing)} of {len(pages)} briefs have no content file yet' + (': ' + ', '.join(missing) if len(missing) <= 12 else ''))


# --------------------------------------------------------------------------- main

def write(path, text, changed):
    if path.exists() and path.read_text(encoding='utf-8') == text:
        return
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(text, encoding='utf-8')
    changed.append(path)


def main():
    ap = argparse.ArgumentParser(description='Build the Relative Industries content pages.')
    ap.add_argument('--check', action='store_true', help='report problems and write nothing')
    ap.add_argument('--content', default=str(HERE / 'content'), help='content directory (default: _design/seo/content)')
    ap.add_argument('--out', default=str(ROOT), help='output root (default: the site root)')
    ap.add_argument('--date', default=REVIEWED, help='"Last reviewed" date for files without their own "reviewed"')
    ap.add_argument('--no-field', dest='field', action='store_false', help='leave the Hour Field canvas out entirely')
    ap.add_argument('--quiet', action='store_true', help='print errors and the summary only')
    opts = ap.parse_args()

    rep = Report()
    content_dir, out = Path(opts.content).resolve(), Path(opts.out).resolve()
    if not content_dir.is_dir():
        print(f'No content directory at {content_dir}', file=sys.stderr)
        return 2
    pages, by_slug, content, missing = load(content_dir, rep)
    logo_html = logos()

    docs, links_by_slug = {}, {}
    for slug in [p['slug'] for p in pages if p['slug'] in content]:
        if slug.strip('/').split('/')[0] not in SECTIONS:
            rep.err(slug, 'outside the six sections; skipped')
            continue
        doc, links, _, _ = render(by_slug[slug], content[slug], by_slug, content, logo_html, opts, rep)
        docs[slug], links_by_slug[slug] = doc, links

    check(pages, by_slug, content, missing, links_by_slug, rep)

    changed = []
    if not opts.check:
        for slug, doc in docs.items():
            write(out / slug.strip('/') / 'index.html', doc, changed)
        dates = {s: content[s].get('reviewed') or opts.date for s in docs}
        urls = [('/', None), ('/hire/', None)] + [(s, dates[s]) for s in docs]
        sm = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
        for u, d in urls:
            sm.append(f'  <url><loc>{ORIGIN}{u}</loc>' + (f'<lastmod>{d}</lastmod>' if d else '') + '</url>')
        sm.append('</urlset>')
        write(out / 'sitemap.xml', '\n'.join(sm) + '\n', changed)
        # Hubs only, so Search Console can report on (and you can submit) the hub layer on its own.
        # Section indexes first, then the other hubs in plan order. Hubs also stay in sitemap.xml.
        hubs = [s for s in docs if by_slug[s].get('type') == 'hub']
        hubs = sorted(hubs, key=lambda s: s.count('/') > 2)  # stable: keeps plan order within each group
        hm = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
        for u in hubs:
            hm.append(f'  <url><loc>{ORIGIN}{u}</loc>' + (f'<lastmod>{dates[u]}</lastmod>' if dates[u] else '') + '</url>')
        hm.append('</urlset>')
        write(out / 'sitemap-hubs.xml', '\n'.join(hm) + '\n', changed)
        write(out / 'robots.txt', f'User-agent: *\nDisallow: /_design/\nDisallow: /for/\n\nSitemap: {ORIGIN}/sitemap.xml\nSitemap: {ORIGIN}/sitemap-hubs.xml\n', changed)

    if not opts.quiet:
        for n in rep.notes:
            print('note   ', n)
        for w in rep.warnings:
            print('warning', w)
    for e in rep.errors:
        print('ERROR  ', e)
    verb = 'would build' if opts.check else 'built'
    print(f'\n{verb} {len(docs)} of {len(pages)} pages ({sum(1 for s in docs if by_slug[s]["type"] == "hub")} hubs); '
          f'{len(missing)} without content; {len(rep.errors)} errors, {len(rep.warnings)} warnings'
          + ('' if opts.check else f'; {len(changed)} files written'))
    return 1 if rep.errors else 0


if __name__ == '__main__':
    sys.exit(main())
