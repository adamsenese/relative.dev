/* Relative Industries: page wiring for / and /hire (DIRECTION.md 6.4).
   One module, shared by both pages. The Hour Field is loaded lazily and every
   call into it is guarded, so the pages are whole without it. */

const html = document.documentElement;
const qs = new URLSearchParams(location.search);
const REDUCED = html.classList.contains('reduced') || qs.get('motion') === 'reduce' ||
    matchMedia('(prefers-reduced-motion: reduce)').matches;
const FIELD_OFF = qs.get('field') === 'off';
const HOME = html.dataset.page === 'home';
const $ = (id) => document.getElementById(id);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const TIPS = ['Replied to 6 inquiries', 'Drafted a proposal', 'Sent quote follow-ups', 'Summarized intake forms',
    'Wrote the weekly report', 'Answered a policy question', 'Scheduled 4 callbacks', 'Updated the CRM'];

html.classList.add('js');
if (REDUCED) html.classList.add('reduced');

let field = null;       // the Hour Field, once it exists
let started = false;    // chapters are being shown (after the intro's T = 0 on the homepage)
let active = null;      // active chapter record
let tone = html.dataset.tone || 'paper';

/* ------------------------------------------------------------------ *
 * 1. The word reveal: "settling" (4.5)
 * ------------------------------------------------------------------ */
function splitSay(el) {
    const sentence = el.textContent.replace(/\s+/g, ' ').trim();
    const wrap = document.createElement('span');
    wrap.setAttribute('aria-hidden', 'true');
    let i = 0, pause = 0, last = 0;
    const walk = (node, into) => {
        [...node.childNodes].forEach((n) => {
            if (n.nodeType === 3) {
                n.textContent.split(/(\s+)/).forEach((part) => {
                    if (!part) return;
                    if (/^\s+$/.test(part)) { into.appendChild(document.createTextNode(' ')); return; }
                    const w = document.createElement('span');
                    w.className = 'w';
                    last = i * 55 + pause;
                    w.style.setProperty('--i', i);
                    w.style.setProperty('--d', last + 'ms');
                    w.textContent = part;
                    into.appendChild(w);
                    i++;
                    if (/[.:]$/.test(part)) pause += 260;   // sentences land as separate beats
                });
            } else if (n.nodeType === 1) {
                const c = n.cloneNode(false);
                into.appendChild(c);
                walk(n, c);
            }
        });
    };
    walk(el, wrap);
    const sr = document.createElement('span');
    sr.className = 'sr';
    sr.textContent = sentence;
    el.textContent = '';
    el.setAttribute('aria-label', sentence);
    el.append(sr, wrap);
    el.dataset.split = '';
    el._settle = last + 900;
}

function say(el) {
    if (!el || el.classList.contains('said')) return;
    el.classList.add('said');
    if (!REDUCED) setTimeout(() => el.classList.add('rested'), (el._settle || 900) + 120);
}

function initReveal() {
    const says = [...document.querySelectorAll('[data-say]')];
    says.forEach(splitSay);
    const ens = [...document.querySelectorAll('.en')];
    if (!('IntersectionObserver' in window)) {
        says.forEach(say);
        ens.forEach((e) => e.classList.add('in'));
        return;
    }
    const io = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
            if (!en.isIntersecting || en.intersectionRatio < 0.55) return;
            const el = en.target;
            // "We turn it over." waits for the glass, not for the slide
            if (el.dataset.say === 'turn' && !html.classList.contains('no-field') && !REDUCED) return;
            say(el);
            io.unobserve(el);
        });
    }, { threshold: [0.55, 0.9] });
    says.forEach((el) => io.observe(el));

    const eo = new IntersectionObserver((entries) => {
        let k = 0;
        entries.forEach((en) => {
            if (!en.isIntersecting) return;
            en.target.style.setProperty('--k', Math.min(k++ * 70, 350) + 'ms');
            en.target.classList.add('in');
            eo.unobserve(en.target);
        });
    }, { threshold: 0.15 });
    ens.forEach((el) => eo.observe(el));
}

/* ------------------------------------------------------------------ *
 * 2. Edge labels: relative time, live (4.7)
 * ------------------------------------------------------------------ */
function initEdges() {
    const l = $('edgeTime'), r = $('edgeEvening');
    if (!l || !r) return;
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const two = (a, b) => '<span>' + a + '</span> <span>' + b + '</span>';
    const tick = () => {
        const now = new Date(), h = now.getHours(), m = now.getMinutes(), d = now.getDay();
        l.innerHTML = two(days[d], ((h + 11) % 12 + 1) + ':' + String(m).padStart(2, '0') + ' ' + (h < 12 ? 'am' : 'pm'));
        const left = 17 * 60 + 30 - (h * 60 + m);
        if (d === 0 || d === 6) r.innerHTML = two("It's the", 'weekend.');
        else if (left <= 0) r.innerHTML = two("It's", 'evening.');
        else r.innerHTML = two('Evening in', left >= 60 ? Math.floor(left / 60) + ' h ' + (left % 60) + ' min' : left + ' min');
        setTimeout(tick, (60 - now.getSeconds()) * 1000 + 50);
    };
    tick();
}

/* ------------------------------------------------------------------ *
 * 3. Stand-ins: small static tile drawings for when there is no field (5.7)
 * ------------------------------------------------------------------ */
const n1 = (v) => Math.round(v * 10) / 10;
const dia = (x, y, r, ry = r) => `M${n1(x)} ${n1(y - ry)}l${n1(r)} ${n1(ry)}-${n1(r)} ${n1(ry)}-${n1(r)}-${n1(ry)}z`;
const MARK_ORDER = [[2, 0], [3, 1], [3, 2], [2, 3], [1, 3], [0, 2], [0, 1], [1, 0], [2, 1], [2, 2], [1, 2], [1, 1]];

function adminCells(admin = 26, total = 40) {   // the same deterministic spread as Relative.week
    let seed = 7;
    const order = [];
    for (let i = 0; i < total; i++) order.push(i);
    order.sort((a, b) => { seed = (seed * 9301 + 49297) % 233280; return ((a * 37 + seed) % 11) - ((b * 37 + seed) % 11); });
    return new Set(order.slice(0, admin));
}

const draw = {
    mark(w, h) {
        const u = Math.min(w, h) * 0.8 / 4, ox = w / 2 - 2 * u, oy = h / 2 - 2 * u;
        const clay = new Date().getHours() % 12;
        return MARK_ORDER.map(([c, r], k) =>
            `<path class="${k === clay ? 'k-clay' : 'k-ink'}" style="--i:${(k - clay + 12) % 12}" d="${dia(ox + (c + 0.5) * u, oy + (r + 0.5) * u, u / 2)}"/>`).join('');
    },
    hourglass(w, h, stop) {
        const r = Math.min(h / 14.6, w / 11.5), cx = w / 2, cy = h / 2;
        const tint = stop >= 1 ? 'k-blue' : 'k-clay';
        let out = `<path class="k-ink" d="${dia(cx, cy - 6.6 * r, 5.6 * r, 0.5 * r)}${dia(cx, cy + 6.6 * r, 5.6 * r, 0.5 * r)}"/>`;
        for (let j = 0; j < 5; j++) {
            const n = 5 - j;
            for (let k = 0; k < n; k++) {
                const x = cx + (k - (n - 1) / 2) * 2 * r, mid = Math.abs(k - (n - 1) / 2);
                const top = stop === 0.5 ? false : (stop === 0 ? j >= 1 : j >= 2 || (j === 1 && mid < 1));
                const bot = stop === 0.5 ? (j <= 1 || (j === 2 && mid < 1)) : (stop >= 1 ? j === 0 && mid < 2 : false);
                out += `<path class="${top ? tint : 'k-glass'}" d="${dia(x, cy - (5 - j) * r, r)}"/>`;
                out += `<path class="${bot ? tint : 'k-glass'}" d="${dia(x, cy + (5 - j) * r, r)}"/>`;
            }
        }
        return out;
    },
    week(w, h, back = 0) {
        const r = Math.min(w / 10.5, h / 16.5), cx = w / 2, cy = h / 2, admin = adminCells();
        let out = '', seen = 0;
        for (let i = 0; i < 40; i++) {
            const c = i % 5, row = (i / 5) | 0, isA = admin.has(i);
            const cls = isA ? (seen++ < back ? 'k-blue' : 'k-clay') : 'k-glass';
            out += `<path class="${cls}" d="${dia(cx + (c - 2) * 2 * r, cy + (row - 3.5) * 2 * r, r)}"/>`;
        }
        return out;
    },
    dusk(w, h, stop) {
        const hz = Math.round(h * 0.58) + 0.5, r = Math.min(h * 0.2, w * 0.3), cx = w / 2;
        const cy = hz - (stop >= 1 ? -0.06 : 0.22) * h, id = 'clip' + Math.random().toString(36).slice(2, 7);
        let glit = '';
        for (let k = 1; k <= (w < 600 ? 2 : 3); k++) {
            const y = hz + 2 + k * 9, half = r * (0.3 + k * 0.2), n = 2 + k * 2;
            for (let j = 0; j < n; j++) {
                const t = (j / (n - 1)) * 2 - 1, jit = Math.sin(k * 12.9 + j * 78.2) * 5;
                glit += dia(cx + t * half + jit, y, 1.4 + k * 0.5);
            }
        }
        return `<clipPath id="${id}"><rect x="0" y="0" width="${n1(w)}" height="${hz}"/></clipPath>` +
            `<path class="k-clay" clip-path="url(#${id})" d="${dia(cx, cy, r)}"/>` +
            `<path class="k-rule" d="M0 ${hz}H${n1(w)}"/>` +
            `<path class="${stop >= 1 ? 'k-clay' : 'k-soft'}" d="${glit}"/>`;
    },
    pair(w, h) {
        const r = Math.min(w, h) * 0.13, cx = w / 2, cy = h / 2;
        return `<path class="k-ink" d="${dia(cx - r, cy, r)}"/><path class="k-soft" d="${dia(cx + r * 0.9, cy, r * 0.9)}"/>`;
    },
    sort(w, h) {
        const tall = h > w, L = tall ? h : w, S = tall ? w : h;
        const pt = (a, b) => (tall ? [b, a] : [a, b]);   // a runs along the flow
        let mess = '', gate = '', lanes = '';
        for (let i = 0; i < 46; i++) {
            const a = L * (0.04 + 0.38 * ((Math.sin(i * 91.7) + 1) / 2)), b = S * (0.12 + 0.76 * ((Math.sin(i * 37.3 + 2) + 1) / 2));
            mess += dia(...pt(a, b), 2.2 + ((i * 7) % 5));
        }
        for (let b = S * 0.08; b < S * 0.93; b += 10) gate += dia(...pt(L * 0.5, b), 1.6);
        for (let k = 0; k < 5; k++) for (let a = L * 0.56; a < L * 0.98; a += 22) lanes += dia(...pt(a, S * (0.18 + k * 0.16)), 5);
        return `<path class="k-clay" opacity="0.8" d="${mess}"/><path class="k-soft" d="${gate}"/><path class="k-ink" d="${lanes}"/>`;
    },
};

function standin(ch, state) {
    const st = ch.stage;
    if (!st || !draw[ch.scene] || st.querySelector('#heroWeek') || ch.anchors) return;   // anchored pair: the portraits are the two tiles
    if (!html.classList.contains('no-field') && !html.classList.contains('field-wait')) return;
    const w = st.clientWidth, h = st.clientHeight;
    if (!w || !h) return;
    const key = ch.scene + '|' + w + '|' + h + '|' + state;
    if (st._key === key) return;
    st._key = key;
    let svg = st.querySelector('svg.standin');
    if (!svg) {
        svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('class', 'standin standin-' + ch.scene);
        svg.setAttribute('focusable', 'false');
        st.appendChild(svg);
    }
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    svg.innerHTML = draw[ch.scene](w, h, state);
}

function standinState(ch, p) {
    if (ch.scene === 'hourglass') return ch.mode.startsWith('fixed') ? 1 : (p < 0.25 ? 0 : p < 0.65 ? 0.5 : 1);
    if (ch.scene === 'dusk') return ch.mode === 'enter' ? 1 : (p < 0.6 ? 0 : 1);
    if (ch.scene === 'week') return weekBack;
    return 0;
}

/* without the field, the homepage week still counts its sixteen hours back */
let weekBack = 0, weekPlayed = false;
function setCount(n) {
    const a = $('homeCount'), b = $('heroCount');
    if (a) a.textContent = n;
    if (b) b.textContent = n;
}
function playWeekFallback(ch) {
    if (weekPlayed || !HOME) return;
    weekPlayed = true;
    const step = (n) => { weekBack = n; setCount(n); standin(ch, n); };
    if (REDUCED) { step(16); return; }
    for (let n = 1; n <= 16; n++) setTimeout(() => step(n), 500 + n * 220);
}

/* ------------------------------------------------------------------ *
 * 4. Chapters, progress and tone (6.4.2 to 6.4.5)
 * ------------------------------------------------------------------ */
// chrome that sits over the field on every screen: always kept quiet
const chromeQuiet = ['#edgeTime', '#edgeEvening', '.bar .brand', '.bar nav'].map((q) => document.querySelector(q)).filter(Boolean);
const chapters = [...document.querySelectorAll('.chapter')].map((el) => {
    let params = {};
    try { params = JSON.parse(el.dataset.params || '{}'); } catch (e) { /* keep {} */ }
    return {
        el, id: el.id, params,
        scene: el.dataset.scene || 'tide',
        mode: el.dataset.progress || 'pass',
        tone: el.dataset.tone || 'paper',
        stage: el.querySelector('[data-stage]'),
        quiet: [...el.querySelectorAll('[data-quiet]')],
        slides: [...el.querySelectorAll('[data-slide]')],
        anchors: (() => {
            const a = el.querySelector('[data-lead="a"] .face'), b = el.querySelector('[data-lead="b"] .face');
            return a && b ? { a, b } : null;
        })(),
    };
});
const markCh = chapters.find((c) => c.id === 'ch-mark');
const turnSay = document.querySelector('[data-say="turn"]');
const bar = document.querySelector('.bar');
const themeMeta = document.querySelector('meta[name="theme-color"]');

function progressOf(ch, r, vh) {
    const m = ch.mode;
    if (m.startsWith('fixed:')) return clamp(parseFloat(m.slice(6)) || 0, 0, 1);
    if (m === 'through') return clamp(-r.top / Math.max(1, r.height - vh), 0, 1);
    if (m === 'enter') return clamp((vh - r.top) / Math.max(1, Math.min(r.height, vh)), 0, 1);
    return clamp((vh - r.top) / (vh + r.height), 0, 1);
}

function calcFill() {
    const el = $('rHours');
    return el ? clamp((parseFloat(el.textContent) || 0) / 40, 0.12, 1) : 0.78;
}

// Quiet zones: every [data-quiet] element on screen, whichever chapter it belongs to (two or three chapters
// are often in view at once). The active chapter's come first, then its neighbours', then the chrome.
const QUIET_MAX = 16;
let quietKey = '';
function quietList(act) {
    const vh = window.innerHeight, out = [];
    const add = (ch) => ch.quiet.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom > -60 && r.top < vh + 60 && r.width > 0) out.push(el);
    });
    if (act) add(act);
    chapters.forEach((ch) => { if (ch !== act) add(ch); });
    const room = Math.max(0, QUIET_MAX - chromeQuiet.length);
    return out.slice(0, room).concat(chromeQuiet).slice(0, QUIET_MAX);
}
function syncQuiet(act) {
    const list = quietList(act);
    const key = list.map((el) => el._q || (el._q = ++syncQuiet.n)).join(',');
    if (key === quietKey) return;
    quietKey = key;
    if (field) field.setQuiet(list);
}
syncQuiet.n = 0;

function showChapter(ch, p, extra) {
    const params = Object.assign({}, ch.params, extra);
    if (ch.id === 'calc') params.fill = calcFill();
    if (ch.anchors && !REDUCED) params.anchors = ch.anchors;   // pair: each body sits on its portrait (elements are re-measured by the field every frame; a reduced-motion still is not, so it stays free)
    const quiet = quietList(ch);
    quietKey = quiet.map((el) => el._q || (el._q = ++syncQuiet.n)).join(',');
    if (field) field.show(ch.scene, { stage: ch.stage || null, progress: p, params, quiet });
    standin(ch, standinState(ch, p));
    if (ch.scene === 'week' && field && REDUCED) setCount(ch.params.back || 16);   // the still frame shows them all returned
    if (ch.scene === 'week' && !field && html.classList.contains('no-field')) playWeekFallback(ch);
}

function setTone(next) {
    if (next === tone) return;
    tone = next;
    html.dataset.tone = next;
    if (field) field.setTone(next, REDUCED ? { immediate: true } : undefined);
    if (themeMeta) themeMeta.setAttribute('content', next === 'dusk' ? '#12100E' : '#F4F0E8');
}

let lastP = -1, lastLeave = -1, queued = false;
function measure() {
    queued = false;
    const vh = window.innerHeight, mid = vh / 2;
    let act = null, rect = null, best = Infinity;
    for (const ch of chapters) {
        const r = ch.el.getBoundingClientRect();
        if (r.top <= mid && r.bottom > mid) { act = ch; rect = r; break; }
        const d = Math.min(Math.abs(r.top - mid), Math.abs(r.bottom - mid));
        if (d < best) { best = d; act = ch; rect = r; }
    }
    if (!act) return;
    const p = progressOf(act, rect, vh);

    if (started) {
        if (act !== active) { active = act; lastP = p; showChapter(act, p); }
        else if (p !== lastP) {
            lastP = p;
            if (field) field.setProgress(p);
            standin(act, standinState(act, p));
        }
        syncQuiet(act);
    }

    // tone: the slide under a line a quarter of the way down, else the chapter
    let next = act.tone;
    // a dusk chapter without slides (/hire's ending) waits until the chapter before it has left under the bar
    if (next === 'dusk' && !act.slides.length) {
        const i = chapters.indexOf(act);
        if (i > 0 && chapters[i - 1].el.getBoundingClientRect().bottom > (bar ? bar.offsetHeight : 64)) next = chapters[i - 1].tone;
    }
    const probe = vh * 0.25;
    for (const s of act.slides) {
        const sr = s.getBoundingClientRect();
        if (sr.top <= probe && sr.bottom > probe) { next = s.dataset.tone || act.tone; break; }
    }
    setTone(next);

    // "We turn it over." without a field (or if the event was missed)
    if (turnSay && act.id === 'ch-turn' && !turnSay.classList.contains('said')) {
        if ((!field && p >= 0.72) || p >= 0.985) say(turnSay);
    }

    // screen 1: the two words drift apart and blur as the slide leaves
    if (markCh) {
        const r = act === markCh ? rect : markCh.el.getBoundingClientRect();
        const leave = REDUCED ? 0 : clamp(-r.top / (vh * 0.62), 0, 1);
        if (leave !== lastLeave) { lastLeave = leave; markCh.el.style.setProperty('--leave', leave.toFixed(3)); }
    }
    if (bar && !HOME) bar.classList.toggle('scrolled', window.scrollY > 8);
    if (HOME && !introOver && window.scrollY > 6) endIntro(true);
}
function queue() { if (!queued) { queued = true; requestAnimationFrame(measure); } }

/* ------------------------------------------------------------------ *
 * 5. Homepage intro (5.3)
 * ------------------------------------------------------------------ */
let introOver = !HOME, introTimer = 0, t0Done = false;
function endIntro(skip) {
    if (introOver) return;
    introOver = true;
    clearTimeout(introTimer);
    if (skip) html.classList.add('intro-skip');
    html.classList.add('intro-go', 'intro-done');
}
function t0() {
    if (t0Done) return;
    t0Done = true;
    started = true;
    if (!field && !html.classList.contains('no-field')) html.classList.add('field-wait');
    if (!HOME) { active = null; measure(); return; }

    let short = false;
    try { short = sessionStorage.getItem('ri-intro') === '1'; sessionStorage.setItem('ri-intro', '1'); } catch (e) { /* private mode */ }
    const atTop = window.scrollY < 6;
    if (REDUCED || !atTop) {
        introOver = true;
        html.classList.add('intro-go', 'intro-done', 'intro-skip');
        active = null; measure();
        return;
    }
    if (short) html.classList.add('intro-short');
    html.classList.add('intro-go');
    active = markCh; lastP = 0.5;
    showChapter(markCh, 0.5, { intro: short ? 'short' : 'full' });
    introTimer = setTimeout(() => endIntro(false), short ? 900 : 3200);
    measure();
}

/* ------------------------------------------------------------------ *
 * 6. The field (6.3): lazy, guarded, optional
 * ------------------------------------------------------------------ */
async function loadField() {
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));   // after first paint
    let f = null;
    if (!FIELD_OFF) {
        try {
            const mod = await import('/assets/immersive/field.js');
            f = mod.createField($('hourfield'), { tone, reducedMotion: REDUCED });
        } catch (e) { f = null; }
    }
    if (!f) {
        html.classList.remove('field-wait');
        html.classList.add('no-field');
        if (t0Done) { active = null; measure(); } else t0();
        return;
    }
    field = f;
    f.on('ready', () => {
        html.classList.add('field-ready');
        html.classList.remove('field-wait');
        if (!t0Done) { t0(); return; }
        // the field arrived after the page had already started: join in quietly
        const ch = active; active = null; lastP = -1;
        if (ch === markCh && HOME) { active = ch; showChapter(ch, 0.5, { intro: 'short' }); }
        measure();
    });
    f.on('turn', (d) => { if (d && d.side === 'returned') say(turnSay); });
    f.on('hour', (d) => { if (d) setCount(d.count); });
    f.on('contextlost', () => html.classList.add('field-wait'));
    f.on('contextrestored', () => html.classList.remove('field-wait'));
    if (tone !== 'paper') f.setTone(tone, { immediate: true });
}

/* ------------------------------------------------------------------ *
 * 7. /hire: scene params, ticker, form ripple, pausing (6.4.7, 6.4.8)
 * ------------------------------------------------------------------ */
function initHire() {
    const bind = (sel, key, read) => document.querySelectorAll(sel).forEach((el) => {
        const on = () => { if (field) field.set({ [key]: read(el) }); };
        const off = () => { if (field) field.set({ [key]: null }); };
        el.addEventListener('pointerenter', on);
        el.addEventListener('focusin', on);
        el.addEventListener('pointerleave', off);
        el.addEventListener('focusout', off);
    });
    bind('[data-lane]', 'lane', (el) => +el.dataset.lane);
    bind('[data-lead]', 'lead', (el) => el.dataset.lead);

    // the ticker follows the counter, whoever is driving it (field or DOM week)
    const count = $('heroCount'), tip = $('heroTip');
    if (count && tip && 'MutationObserver' in window) {
        new MutationObserver(() => {
            const n = parseInt(count.textContent, 10) || 0;
            if (n < 1) { tip.textContent = ''; return; }
            const s = document.createElement('span');
            s.textContent = TIPS[(n - 1) % TIPS.length];
            tip.replaceChildren(s);
        }).observe(count, { childList: true, characterData: true, subtree: true });
    }

    // calculator: more hours, more sand
    ['cTeam', 'cHours', 'cRate'].forEach((id) => {
        const el = $(id);
        if (el) el.addEventListener('input', () => { if (field && active && active.id === 'calc') field.set({ fill: calcFill() }); });
    });

    const form = $('leadForm'), done = $('done'), btn = $('submitBtn');
    if (form && done && btn) {
        // success: one blue ripple from where the button was
        let at = null;
        form.addEventListener('submit', () => { const r = btn.getBoundingClientRect(); at = { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
        new MutationObserver(() => {
            if (!done.classList.contains('on') || !at) return;
            // the form has gone, so the page is shorter: keep the thank-you in view
            const r = done.getBoundingClientRect();
            if (r.top < 96 || r.bottom > window.innerHeight) {
                window.scrollTo({ top: window.scrollY + r.top - Math.max(96, (window.innerHeight - r.height) / 2), behavior: REDUCED ? 'auto' : 'smooth' });
            }
            if (field) field.pulse({ x: at.x, y: Math.min(at.y, window.innerHeight * 0.7), tint: 'blue' });
            at = null;
        }).observe(done, { attributes: true, attributeFilter: ['class'] });

        // keep typing smooth on phones
        if (matchMedia('(pointer: coarse)').matches) {
            const isInput = (t) => t && t.matches && t.matches('input, select, textarea');
            form.addEventListener('focusin', (e) => { if (isInput(e.target) && field) field.pause(); });
            form.addEventListener('focusout', (e) => { if (isInput(e.target) && field) field.resume(); });
        }
    }
}

/* ------------------------------------------------------------------ *
 * 8. Boot
 * ------------------------------------------------------------------ */
initReveal();
initEdges();
if (!HOME) initHire();
window.addEventListener('scroll', queue, { passive: true });
window.addEventListener('resize', () => { lastP = -1; queue(); }, { passive: true });

if (HOME) {
    // T = 0 is the field's first frame, or 1200ms after DOMContentLoaded, whichever comes first
    setTimeout(t0, FIELD_OFF ? 60 : 1200);
} else {
    t0();
}
measure();
loadField();
