/* Relative Industries: the content pages. Small and optional: every page reads fully without it.
   1. Keeps the visitor's campaign (utm_*, ref) from the landing URL through to /hire's form.
   2. On roomy desktop screens only, lazily adds the Hour Field's tide to the page margins. */
(function () {
    var KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'ref'];

    // ---- 1. campaign: first touch wins for utm_*, and travels on every link to /hire ----
    var saved = {};
    try { saved = JSON.parse(sessionStorage.getItem('ri-track') || '{}') || {}; } catch (e) { saved = {}; }
    var here = new URLSearchParams(location.search), changed = false;
    KEYS.forEach(function (k) { var v = here.get(k); if (v && !saved[k]) { saved[k] = v.slice(0, 120); changed = true; } });
    if (changed) { try { sessionStorage.setItem('ri-track', JSON.stringify(saved)); } catch (e) { /* private mode */ } }

    document.querySelectorAll('a[href^="/hire/"]').forEach(function (a) {
        var url = new URL(a.getAttribute('href'), location.origin);
        KEYS.forEach(function (k) {
            if (k === 'ref') return;                       // the page's own ref (which page sent them) stays as written
            if (saved[k] && !url.searchParams.get(k)) url.searchParams.set(k, saved[k]);
        });
        a.setAttribute('href', url.pathname + url.search + url.hash);
    });

    // ---- 2. the field, as an enhancement ----
    var html = document.documentElement, canvas = document.getElementById('hourfield');
    if (!canvas || html.getAttribute('data-field') === 'off') return;
    var mm = function (q) { return window.matchMedia && matchMedia(q).matches; };
    var conn = navigator.connection || {};
    if (!mm('(min-width: 1280px)') || !mm('(pointer: fine)') || mm('(prefers-reduced-motion: reduce)')) return;
    if (conn.saveData || /(^|-)2g$/.test(conn.effectiveType || '') || (navigator.deviceMemory && navigator.deviceMemory < 4)) return;
    if (/[?&]field=off/.test(location.search)) return;

    var start = function () {
        import('/assets/immersive/field.js').then(function (mod) {
            var field = mod.createField(canvas, { tone: 'paper' });
            if (!field) return;
            var quiet = [].slice.call(document.querySelectorAll('.bar .wrap, main > .wrap, .close, .foot')).slice(0, 16);
            field.show('tide', { stage: null, params: { level: 0.3 }, quiet: quiet, immediate: true });
            field.on('ready', function () { html.classList.add('field-ready'); });
        }).catch(function () { /* the still lattice stays */ });
    };
    var idle = function () { (window.requestIdleCallback || function (f) { setTimeout(f, 1200); })(start, { timeout: 4000 }); };
    if (document.readyState === 'complete') idle(); else window.addEventListener('load', idle, { once: true });
})();
