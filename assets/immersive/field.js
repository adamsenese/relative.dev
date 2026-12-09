// The Hour Field: public API. This is the only file a page imports.
import * as THREE from '/assets/vendor/three.module.min.js';
import { createLattice } from './lattice.js';
import { clamp, lerp, ease, spring, damp } from './util.js';
import mark from './scenes/mark.js';
import hourglass from './scenes/hourglass.js';
import week from './scenes/week.js';
import dusk from './scenes/dusk.js';
import pair from './scenes/pair.js';
import sort from './scenes/sort.js';

export const VERSION = '1.0.0';
export const SCENES = ['tide', 'mark', 'hourglass', 'week', 'dusk', 'pair', 'sort'];
const FACTORY = { mark, hourglass, week, dusk, pair, sort };

const hex = (h) => [(h >> 16 & 255) / 255, (h >> 8 & 255) / 255, (h & 255) / 255];
const TONES = {
  paper: { ink: hex(0x161412), clay: hex(0xB04F2F), blue: hex(0x2F5BFF) },
  dusk: { ink: hex(0xEFE9DF), clay: hex(0xE08A61), blue: hex(0x8FA6FF) },
};
const OUT = 0.52, IN_AT = 0.28, IN = 0.72;

export function supported() {
  try {
    const c = document.createElement('canvas');
    const gl = c.getContext('webgl2') || c.getContext('webgl');
    if (!gl) return false;
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return true;
  } catch (e) { return false; }
}

export function createField(canvas, options = {}) {
  if (!canvas || typeof canvas.getContext !== 'function' || !supported()) return null;
  try { return make(canvas, options || {}); } catch (e) { console.info('[hourfield] unavailable:', e && e.message); return null; }
}

function make(canvas, opt) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, powerPreference: 'high-performance' });
  renderer.autoClear = false;
  const lattice = createLattice(renderer);
  const mq = (q) => { try { return window.matchMedia(q).matches; } catch (e) { return false; } };
  const reduced = opt.reducedMotion ?? mq('(prefers-reduced-motion: reduce)');
  const finePointer = mq('(pointer: fine)');
  const dprCap = opt.dprCap ?? 2;
  const handlers = {}, scenes = {}, warned = {};
  const view = { w: 1, h: 1 };
  let dpr = 1, pitch = 10, qStage = 0, pitchBoost = 0;
  let alive = true, raf = 0, last = 0, time = 0, userPaused = false, offscreen = false, lost = false, isReady = false, skip = false, carry = 0;
  let tone = opt.tone === 'dusk' ? 1 : 0, toneFrom = tone, toneTo = tone, toneT = 1;
  let level = 0.5, levelFrom = 0.5, levelTo = 0.5, levelT = 1;
  let cur = slot('tide'), prev = null, trans = null, waiting = [];
  const ptr = { x: 0, y: 0, has: false, energy: 0, over: null };
  const pulses = [];
  const frames = { n: 0, sum: 0 };
  const colors = { ink: [0, 0, 0], clay: [0, 0, 0], blue: [0, 0, 0] };

  function slot(name) { return { name, scene: null, stage: null, quiet: [], sp: spring(0.18), t: 0, entered: false, k: 1, rect: null, from: null, fromT: 1, stop: -1 }; }
  function emit(type, detail = {}) { (handlers[type] || []).slice().forEach((h) => { try { h(detail); } catch (e) { console.error(e); } }); }
  function getScene(name) {
    if (name === 'tide') return null;
    if (!scenes[name]) scenes[name] = FACTORY[name]({ emit, renderer });
    return scenes[name];
  }
  const guard = (fn, ret) => (...a) => { try { return fn(...a); } catch (e) { console.info('[hourfield]', e && e.message); return typeof ret === 'function' ? ret() : ret; } };

  // ---- measuring -------------------------------------------------------------------------
  function measure() {
    const w = Math.max(1, canvas.clientWidth || window.innerWidth), h = Math.max(1, canvas.clientHeight || window.innerHeight);
    const vw = window.innerWidth || w;
    let p = (opt.pitch || (vw >= 1200 ? 10 : vw > 600 ? 9 : 7)) + pitchBoost;
    while (Math.ceil(w / p) > 320 || Math.ceil(h / p) > 220) p++;
    const d = qStage > 0 ? 1 : Math.min(window.devicePixelRatio || 1, dprCap);
    if (w === view.w && h === view.h && p === pitch && d === dpr) return;
    view.w = w; view.h = h; pitch = p; dpr = d;
    renderer.setPixelRatio(dpr); renderer.setSize(w, h, false);
    lattice.resize(w, h, pitch, dpr);
    if (reduced && isReady) still();
  }
  function rectOf(el) {
    if (!el) return { x: 0, y: 0, w: view.w, h: view.h };
    const r = el.getBoundingClientRect();
    return { x: r.left, y: r.top, w: Math.max(r.width, 1), h: Math.max(r.height, 1) };
  }
  function readRects(s, dt) {
    const r = rectOf(s.stage);
    if (s.from && s.fromT < 1) {
      s.fromT = Math.min(1, s.fromT + dt / 0.9); const e = 1 - ease.settle(s.fromT);
      r.x += s.from.x * e; r.y += s.from.y * e; r.w += s.from.w * e; r.h += s.from.h * e;
    }
    s.rect = r;
  }

  // ---- frame ----------------------------------------------------------------------------
  function info(s, dt, isStill) {
    const r = s.rect, nx = ptr.has ? clamp((ptr.x - (r.x + r.w / 2)) / (view.w / 2), -1, 1) : 0, ny = ptr.has ? clamp((ptr.y - (r.y + r.h / 2)) / (view.h / 2), -1, 1) : 0;
    return { time: isStill ? 20 : time, t: isStill ? 1e3 : s.t, dt: isStill ? 1e3 : dt, p: s.sp.x, stage: r, view, pitch, still: isStill,
      pointer: { x: ptr.x, y: ptr.y, nx: isStill ? 0 : nx, ny: isStill ? 0 : ny, on: ptr.has && !isStill }, tone, dusk: toneTo > 0.5 };
  }
  function snap(s) { const st = (s.scene && s.scene.stops) || [0]; let b = 0; st.forEach((v, i) => { if (Math.abs(v - s.sp.target) < Math.abs(st[b] - s.sp.target)) b = i; }); const ch = b !== s.stop; s.stop = b; s.sp.jump(st[b]); return ch; }
  function enter(s) { s.entered = true; s.t = 0; if (reduced) snap(s); if (s.scene) s.scene.enter(s.params || {}, { first: !s.scene._seen, still: reduced }); if (s.scene) s.scene._seen = true; }

  function frame(dt, isStill) {
    time += isStill ? 0 : dt;
    // transition clock
    if (trans) {
      trans.t += dt;
      if (!cur.entered && trans.t >= trans.inAt) { enter(cur); emit('scene', { name: cur.name, phase: 'in' }); }
      if (cur.entered) cur.k = cur.scene && cur.scene.selfEnter ? 1 : ease.settle(clamp((trans.t - trans.inAt) / IN));
      if (trans.t >= trans.inAt + IN) { const n = cur.name; trans = null; cur.k = 1; emit('scene', { name: n, phase: 'shown' }); flush(); }
    }
    if (prev) { prev.outT += dt; prev.kOut = ease.sand(clamp(prev.outT / OUT)); if (prev.outT >= OUT) prev = null; }
    // one batch of layout reads
    const was = cur.rect;
    readRects(cur, dt); if (prev) readRects(prev, dt);
    // an instant jump (anchor link, scroll restore) snaps the field instead of leaving a trail across the page
    let moved = was && cur.scene ? Math.hypot(cur.rect.x - was.x, cur.rect.y - was.y) : 0;
    let jump = cur.fromT >= 1 && moved > 0.12 * view.h;
    // up to 16 quiet rects; those wholly outside the viewport (plus the 48px feather) are dropped before upload
    const quiet = cur.quiet.slice(0, 16).map(rectOf).filter((r) => r.x < view.w + 48 && r.x + r.w > -48 && r.y < view.h + 48 && r.y + r.h > -48);
    // tweens
    if (toneT < 1) { toneT = Math.min(1, toneT + dt / 0.9); tone = lerp(toneFrom, toneTo, ease.turn(toneT)); }
    if (levelT < 1) { levelT = Math.min(1, levelT + dt / 0.9); level = lerp(levelFrom, levelTo, ease.settle(levelT)); }
    for (const k of ['ink', 'clay', 'blue']) for (let i = 0; i < 3; i++) colors[k][i] = lerp(TONES.paper[k][i], TONES.dusk[k][i], tone);
    // scene pass
    const u = lattice.compose;
    let hasA = false, hasB = false, tauDown = 0.26;
    if (prev && prev.scene && prev.entered) {
      prev.t += dt; prev.sp.step(dt); renderer.setRenderTarget(lattice.begin(0));
      prev.scene.draw(renderer, info(prev, dt, isStill)); hasA = true; u.uKOut.value = prev.kOut; u.uKOutHi.value = prev.k >= 1 ? 2 : prev.k;
    }
    if (cur.scene && cur.entered) {
      cur.t += dt; cur.sp.step(dt); renderer.setRenderTarget(lattice.begin(1));
      cur.scene.draw(renderer, info(cur, dt, isStill)); hasB = true; u.uKIn.value = cur.k; tauDown = cur.scene.tauDown || tauDown;
      if (cur.scene.moved) { moved = Math.max(moved, cur.scene.moved); if (cur.scene.moved > 0.12 * view.h) jump = true; cur.scene.moved = 0; }
      if (moved > 1.5) tauDown = Math.min(tauDown, 0.26);          // a long trail is for the orbit, not for scrolling
    }
    // persistence + compose
    u.uTime.value = time; u.uLevel.value = lerp(0.12, 0.38, level);
    const snapNow = isStill || jump;
    u.uRate.value.set(snapNow ? 1 : 1 - Math.exp(-dt / 0.09), snapNow ? 1 : 1 - Math.exp(-dt / tauDown));
    u.uQuietN.value = quiet.length; quiet.forEach((r, i) => u.uQuiet.value[i].set(r.x, r.y, r.w, r.h));
    ptr.energy = damp(ptr.energy, 0, 0.5, dt);
    u.uPtr.value.set(ptr.x, ptr.y, ptr.has && !isStill ? 0.25 + 0.75 * ptr.energy : 0);
    for (let i = 0; i < 4; i++) {
      const p = pulses[i];
      const L = lattice.pulse;                                // full strength, fading only in the last third
      if (p) { p.t += dt; L.uPulse.value[i].set(p.x, p.y, 900 * p.t, clamp(p.t / 0.08) * clamp((1.6 - p.t) / 0.53)); L.uPulseTint.value[i].set(p.tint === 'clay' ? 1 : 0, p.tint === 'blue' ? 1 : 0); }
      else L.uPulse.value[i].set(0, 0, 0, 0);
    }
    for (let i = pulses.length - 1; i >= 0; i--) if (pulses[i].t > 1.6) pulses.splice(i, 1);
    lattice.persist(hasA, hasB);
    lattice.present(colors);
    if (!isReady) { isReady = true; emit('ready', {}); }
  }
  function still() { if (!alive || lost) return; if (!cur.entered) enter(cur); cur.k = 1; prev = null; frame(1e3, true); }

  function tick(now) {
    raf = 0; if (!alive) return;
    raf = requestAnimationFrame(tick);
    const raw = (now - last) / 1000; last = now;
    quality(raw);
    // the tide alone runs at 30fps
    const quietFrame = !trans && !cur.scene && !pulses.length && toneT >= 1 && ptr.energy < 0.02;
    if (quietFrame && !skip) { skip = true; carry = Math.min(raw, 0.1); return; }
    const dt = Math.min(raw, 0.1) + (skip ? carry : 0); skip = false;
    frame(Math.min(dt, 0.1), false);
  }
  function quality(raw) {
    if (opt.adaptive === false || qStage >= 2 || raw > 0.25) return;
    frames.n++; frames.sum += raw;
    if (frames.n < 60) return;
    const mean = frames.sum / frames.n; frames.n = frames.sum = 0;
    if (mean <= 0.022) return;
    qStage++; if (qStage === 2 || (window.devicePixelRatio || 1) <= 1) { qStage = 2; pitchBoost = 2; }
    measure(); emit('quality', { dpr, pitch });
  }
  function running() { return alive && !reduced && !userPaused && !offscreen && !lost && !document.hidden; }
  function sync() {
    if (running()) { if (!raf) { last = performance.now(); frames.n = frames.sum = 0; raf = requestAnimationFrame(tick); } }
    else if (raf) { cancelAnimationFrame(raf); raf = 0; }
  }
  function flush() { const w = waiting; waiting = []; w.forEach((r) => r()); }

  // ---- listeners (window, document and the canvas only) -----------------------------------
  const onMove = (e) => { if (ptr.over) return; const dx = e.clientX - ptr.x, dy = e.clientY - ptr.y; ptr.x = e.clientX; ptr.y = e.clientY; if (ptr.has) ptr.energy = Math.min(1, ptr.energy + Math.hypot(dx, dy) / 160); ptr.has = true; };
  const onLeave = () => { if (!ptr.over) ptr.has = false; };
  const onVis = () => sync();
  const onResize = () => measure();
  const onLost = (e) => { e.preventDefault(); lost = true; sync(); emit('contextlost', {}); };
  const onRestored = () => { lost = false; view.w = 0; measure(); emit('contextrestored', {}); if (reduced) still(); sync(); };
  document.addEventListener('visibilitychange', onVis);
  window.addEventListener('resize', onResize, { passive: true });
  if (finePointer && !reduced) { window.addEventListener('pointermove', onMove, { passive: true }); document.addEventListener('mouseleave', onLeave); }
  canvas.addEventListener('webglcontextlost', onLost); canvas.addEventListener('webglcontextrestored', onRestored);
  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(onResize) : null; ro && ro.observe(canvas);
  const io = typeof IntersectionObserver !== 'undefined' ? new IntersectionObserver((en) => { offscreen = !en[en.length - 1].isIntersecting; sync(); }) : null; io && io.observe(canvas);

  // ---- API ------------------------------------------------------------------------------------
  const api = {
    canvas, reduced,
    get scene() { return cur.name; },
    show: guard((name, o = {}) => {
      if (!alive) return Promise.resolve();
      let n = String(name);
      if (!FACTORY[n] && n !== 'tide') { if (!warned[n]) { warned[n] = 1; console.info(`[hourfield] scene "${n}" is not available; showing tide`); } n = 'tide'; }
      const stage = o.stage || null, lv = o.params && typeof o.params.level === 'number' ? clamp(o.params.level) : 0.5;
      if (lv !== levelTo) { levelFrom = level; levelTo = lv; levelT = reduced || o.immediate ? 1 : 0; if (levelT) level = lv; }
      if (n === cur.name) {
        // same scene: no scatter; stage, params and progress ease over 900ms
        if (stage !== cur.stage && cur.rect && cur.scene && !reduced && !o.immediate) {
          const a = cur.rect, b = rectOf(stage); cur.from = { x: a.x - b.x, y: a.y - b.y, w: a.w - b.w, h: a.h - b.h }; cur.fromT = 0;
        }
        cur.stage = stage; if (o.quiet) cur.quiet = Array.from(o.quiet);
        if (o.params) { cur.params = { ...cur.params, ...o.params }; cur.scene && cur.entered && cur.scene.set(o.params); }
        if (typeof o.progress === 'number') { cur.sp.target = clamp(o.progress); if (o.immediate || !cur.scene) cur.sp.jump(cur.sp.target); }
        if (reduced) { snap(cur); still(); return Promise.resolve(); }
        return trans ? new Promise((r) => waiting.push(r)) : Promise.resolve();
      }
      flush();
      const old = cur;
      cur = slot(n); cur.scene = getScene(n); cur.stage = stage; cur.quiet = o.quiet ? Array.from(o.quiet) : []; cur.params = o.params || {};
      cur.sp.jump(clamp(typeof o.progress === 'number' ? o.progress : 0));
      emit('scene', { name: old.name, phase: 'out' });
      if (reduced || o.immediate) {
        prev = null; trans = null; cur.k = 1; enter(cur);
        emit('scene', { name: n, phase: 'in' }); emit('scene', { name: n, phase: 'shown' });
        if (reduced) still();
        return Promise.resolve();
      }
      if (old.scene && old.entered) { prev = old; prev.kOut = 0; prev.outT = 0; }
      cur.k = 0; trans = { t: 0, inAt: prev ? IN_AT : 0 };
      return new Promise((r) => waiting.push(r));
    }, () => Promise.resolve()),
    setProgress: guard((p) => {
      if (typeof p !== 'number' || p !== p) return;
      cur.sp.target = clamp(p);
      if (reduced) {
        if (snap(cur)) still();
      }
    }),
    set: guard((params) => {
      if (!params) return;
      if (typeof params.level === 'number') { levelFrom = level; levelTo = clamp(params.level); levelT = reduced ? 1 : 0; if (reduced) level = levelTo; }
      cur.params = { ...cur.params, ...params };
      if (cur.scene && cur.entered) cur.scene.set(params);
      if (reduced) still();
    }),
    setTone: guard((t, o = {}) => {
      const to = t === 'dusk' ? 1 : 0; if (to === toneTo && toneT >= 1) return;
      toneFrom = tone; toneTo = to; toneT = reduced || o.immediate ? 1 : 0; if (toneT) tone = to;
      if (reduced) still();
    }),
    setQuiet: guard((els) => { cur.quiet = els ? Array.from(els).slice(0, 16) : []; if (reduced) still(); }),
    setPointer: guard((x, y) => {
      if (x == null) { ptr.over = null; ptr.has = false; return; }
      if (reduced) return;
      if (ptr.has) ptr.energy = Math.min(1, ptr.energy + Math.hypot(x - ptr.x, y - ptr.y) / 160);
      ptr.over = true; ptr.x = x; ptr.y = y || 0; ptr.has = true;
    }),
    pulse: guard((o) => { if (reduced || !o) return; if (pulses.length >= 4) pulses.shift(); pulses.push({ x: +o.x || 0, y: +o.y || 0, t: 0, tint: o.tint || 'blue' }); }),
    pause: guard(() => { userPaused = true; sync(); }),
    resume: guard(() => { userPaused = false; sync(); }),
    resize: guard(() => { measure(); if (reduced) still(); }),
    destroy: guard(() => {
      if (!alive) return; alive = false;
      if (raf) cancelAnimationFrame(raf); raf = 0;
      document.removeEventListener('visibilitychange', onVis); window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onMove); document.removeEventListener('mouseleave', onLeave);
      canvas.removeEventListener('webglcontextlost', onLost); canvas.removeEventListener('webglcontextrestored', onRestored);
      ro && ro.disconnect(); io && io.disconnect();
      Object.values(scenes).forEach((s) => s.dispose()); lattice.dispose();
      renderer.setRenderTarget(null); renderer.dispose(); renderer.forceContextLoss();
      flush(); for (const k in handlers) delete handlers[k];
    }),
    on: guard((type, handler) => {
      if (typeof handler !== 'function') return () => {};
      (handlers[type] = handlers[type] || []).push(handler);
      if (type === 'ready' && isReady) { try { handler({}); } catch (e) { console.error(e); } }
      return () => { const a = handlers[type] || [], i = a.indexOf(handler); if (i >= 0) a.splice(i, 1); };
    }, () => () => {}),
  };

  measure();
  cur.entered = true;
  if (reduced) still(); else { frame(0.016, false); sync(); }
  return api;
}
