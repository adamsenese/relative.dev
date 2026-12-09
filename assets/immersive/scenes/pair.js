// pair · Two. Two bodies on one orbit, always in relation to each other. One quad, analytic spheres.
import * as THREE from '/assets/vendor/three.module.min.js';
import { RAD, damp, lerp, ease, quadScene } from '../util.js';

const FRAG = /* glsl */`
precision highp float;
varying vec2 vUv;
uniform vec2 uView; uniform vec4 uStage; uniform float uTime;
uniform vec3 uA, uB; uniform vec2 uDim, uOrb, uCtr; uniform float uPhase, uPitch, uUnit, uAnch;
const vec3 L = vec3(-0.557, 0.650, 0.517);
vec4 body(vec2 q, vec3 c, float r){                      // xyz normal, w depth (or -99)
  vec2 d = q - c.xy; float h = r * r - dot(d, d);
  if (h < 0.0) return vec4(0.0, 0.0, 0.0, -99.0);
  float z = sqrt(h); return vec4(vec3(d, z) / r, c.z + z);
}
void main(){
  vec2 px = vec2(vUv.x, 1.0 - vUv.y) * uView;
  float unit = uUnit;
  vec2 q = (px - uCtr) / unit; q.y = -q.y;
  vec4 a = body(q, uA, 0.62), b = body(q, uB, mix(0.56, 0.62, uAnch));     // anchored: equal bodies
  if (a.w < -90.0 && b.w < -90.0) {
    // the orbit itself: a faint ring of single tiles, with a fading wake behind each body, so the two read as one system
    vec2 e = q / max(uOrb, vec2(0.001)); float ring = abs(length(e) - 1.0) * min(uOrb.x, uOrb.y);
    float on = smoothstep(0.75, 0.3, ring * unit / uPitch) * step(0.001, uOrb.x);
    float ph = atan(-e.y, e.x);
    float wa = mod(uPhase - ph, 6.2832), wb = mod(uPhase + 3.1416 - ph, 6.2832);
    float wake = max(smoothstep(1.9, 0.0, wa) * uDim.x, smoothstep(1.9, 0.0, wb) * uDim.y);
    gl_FragColor = vec4(on * mix(0.26, 0.66, wake), 0.0, 0.0, 0.7 + 0.3 * wake); return;
  }
  bool isA = a.w > b.w; vec4 s = isA ? a : b;
  // anchored: B is lit from the mirrored side, so both halos carry the same weight around their portraits
  float lam = max(dot(s.xyz, isA ? L : vec3(L.x * (1.0 - 2.0 * uAnch), L.yz)), 0.0);
  float dens = mix(0.22, 1.0, smoothstep(0.02, 0.6, lam));
  float band = smoothstep(0.06, 0.12, lam) * smoothstep(0.34, 0.26, lam);
  dens = max(dens, 0.8 * band);
  if (a.w > -90.0 && b.w > -90.0) { dens = 1.0; band = 0.0; }   // the crossing
  dens *= isA ? uDim.x : uDim.y;
  float near = clamp(0.78 + 0.3 * s.w, 0.5, 1.0);
  gl_FragColor = vec4(dens, isA ? band : 0.0, isA ? 0.0 : band, near);
}`;

export default function pair() {
  const Q = quadScene(FRAG, { uA: { value: new THREE.Vector3() }, uB: { value: new THREE.Vector3() }, uDim: { value: new THREE.Vector2(1, 1) }, uOrb: { value: new THREE.Vector2(1, 1) }, uPhase: { value: 0 }, uPitch: { value: 10 }, uCtr: { value: new THREE.Vector2() }, uUnit: { value: 100 }, uAnch: { value: 0 } });
  const TAU = Math.PI * 2, tilt = 62 * RAD;
  let phase = Math.PI, lead = null, from = 0, to = 0, lt = 1, dimA = 1, dimB = 1, anchors = null, ak = 0, lastA = null;
  // An anchor is an Element, a rect ({left, top, width, height} or {x, y, width, height}), a centre {x, y} or [x, y]. Viewport CSS px.
  const centre = (v) => {
    if (!v) return null;
    if (typeof v.getBoundingClientRect === 'function') v = v.getBoundingClientRect();
    if (Array.isArray(v)) v = { x: v[0], y: v[1] };
    const w = +v.width || 0, h = +v.height || 0, x = +(v.left ?? v.x), y = +(v.top ?? v.y);
    return x === x && y === y ? { x: x + w / 2, y: y + h / 2, s: Math.max(w, h) } : null;
  };
  const self = {
    stops: [0], tauDown: 0.7,
    enter(params) { phase = Math.PI * 0.8; lead = null; lt = 1; anchors = null; ak = 0; self.set(params); },
    set(params) {
      if ('anchors' in params) anchors = params.anchors && params.anchors.a && params.anchors.b ? { a: params.anchors.a, b: params.anchors.b } : null;
      if (!('lead' in params)) return;
      const l = params.lead === 'a' || params.lead === 'b' ? params.lead : null;
      if (l === lead) return; lead = l;
      // hold just before the nearest point, so the other body stays in view
      if (l) { const target = (l === 'a' ? Math.PI / 2 : Math.PI * 1.5) - 0.95; from = phase; to = from + ((target - from) % TAU + TAU + Math.PI) % TAU - Math.PI; lt = 0; }
    },
    draw(renderer, f) {
      if (f.still) phase = Math.PI;
      else if (lead) { lt = Math.min(1, lt + f.dt / 0.6); phase = from + (to - from) * ease.settle(lt); }
      else phase += f.dt * TAU / 16;
      const AX = 0.85, BX = 0.75, x = AX * Math.cos(phase), d = BX * Math.sin(phase), y = -d * Math.cos(tilt), z = d * Math.sin(tilt);
      dimA = damp(dimA, lead === 'b' ? 0.55 : 1, 0.15, f.dt); dimB = damp(dimB, lead === 'a' ? 0.55 : 1, 0.15, f.dt);
      // free: one orbit in the stage. anchored: each body circles its own anchor (a portrait), on the same orbit made small
      const ca = anchors && centre(anchors.a), cb = anchors && centre(anchors.b), on = !!(ca && cb);
      ak = f.still ? +on : damp(ak, +on, 0.2, f.dt);
      self.moved = on && lastA ? Math.hypot(ca.x - lastA.x, ca.y - lastA.y) : 0; lastA = on ? ca : null;   // the field snaps on a jump, shortens the trail on a scroll
      const s = f.stage, U0 = Math.min(s.w / 3.05, s.h / 2.25), C0x = s.x + s.w / 2, C0y = s.y + s.h / 2;
      let U = U0, cx = C0x, cy = C0y, hx = 0, hy = 0;
      if (on) {
        const sep = Math.hypot(cb.x - ca.x, cb.y - ca.y), size = Math.max(ca.s, cb.s) || sep;
        U = lerp(U0, Math.max(size * 0.88, 40), ak); cx = lerp(C0x, (ca.x + cb.x) / 2, ak); cy = lerp(C0y, (ca.y + cb.y) / 2, ak);
        hx = (cb.x - ca.x) / 2 / U * ak; hy = -(cb.y - ca.y) / 2 / U * ak;
      }
      const k = lerp(1, 0.22, ak);                                   // orbit size around each anchor
      Q.sync(f); Q.u.uA.value.set(x * k - hx, y * k - hy, z); Q.u.uB.value.set(-x * k + hx, -y * k + hy, -z); Q.u.uDim.value.set(dimA, dimB);
      Q.u.uCtr.value.set(cx, cy); Q.u.uUnit.value = U; Q.u.uAnch.value = on ? ak : 0;
      Q.u.uOrb.value.set(ak > 0.02 ? 0 : AX, BX * Math.cos(tilt)); Q.u.uPhase.value = phase; Q.u.uPitch.value = f.pitch;
      renderer.render(Q.scene, Q.cam);
    },
    dispose() { Q.dispose(); },
  };
  return self;
}
