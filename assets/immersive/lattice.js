// The Hour Field: the three passes. Scene pass targets, persistence (with compose), and the diamond lattice.
import * as THREE from '/assets/vendor/three.module.min.js';
import { GLSL_HASH, GLSL_NOISE, QUAD_VERT, quadGeometry } from './util.js';

const COMPOSE = /* glsl */`
precision highp float;
uniform sampler2D tA, tB, tPrev;
uniform vec2 uCells, uView, uRate;
uniform float uPitch, uTime, uLevel, uKOut, uKOutHi, uKIn, uSeed;
uniform vec4 uQuiet[16]; uniform int uQuietN;
uniform vec3 uPtr;
${GLSL_HASH}${GLSL_NOISE}
// density -> continuous step index over s = {0,.22,.38,.55,.72,.88,1}, and back
float toIdx(float d){
  d = clamp(d, 0.0, 1.0);
  return d < 0.22 ? d / 0.22 : d < 0.38 ? 1.0 + (d - 0.22) / 0.16 : d < 0.55 ? 2.0 + (d - 0.38) / 0.17
       : d < 0.72 ? 3.0 + (d - 0.55) / 0.17 : d < 0.88 ? 4.0 + (d - 0.72) / 0.16 : 5.0 + (d - 0.88) / 0.12;
}
float fromIdx(float i){
  return i < 0.5 ? 0.0 : i < 1.5 ? 0.22 : i < 2.5 ? 0.38 : i < 3.5 ? 0.55 : i < 4.5 ? 0.72 : i < 5.5 ? 0.88 : 1.0;
}
vec4 tap(sampler2D t, vec2 px){
  vec2 o = vec2(0.25 * uPitch), s = vec2(1.0, -1.0);
  vec2 a = px / uView; a.y = 1.0 - a.y; vec2 d = o / uView;
  return 0.25 * (texture2D(t, a + d) + texture2D(t, a - d) + texture2D(t, a + d * s) + texture2D(t, a - d * s));
}
void main(){
  vec2 fc = floor(gl_FragCoord.xy);
  vec2 cell = vec2(fc.x, uCells.y - 1.0 - fc.y);           // CSS orientation, y down
  vec2 px = (cell + 0.5) * uPitch;
  float h = hash21(cell + uSeed);
  // scatter thresholds (5.4): 0 at lower left, 1 at upper right
  float m = 0.6 * hash21(cell * 1.7 + 3.1) + 0.4 * 0.5 * (cell.x / uCells.x + 1.0 - cell.y / uCells.y);
  vec4 a = tap(tA, px) * step(uKOut, m) * step(m, uKOutHi);
  vec4 b = tap(tB, px) * step(m, uKIn - 0.0001);
  vec4 s = a.r > b.r ? a : b;
  // quiet zones: tiles part around text
  float q = 1.0;
  for (int i = 0; i < 16; i++) {
    if (i >= uQuietN) break;
    vec4 r = uQuiet[i];
    vec2 dd = max(max(r.xy - px, px - (r.xy + r.zw)), 0.0);
    q *= smoothstep(0.0, 48.0, length(dd));
  }
  s.r *= q;
  // tide: two slow layers of simplex noise drifting along the lattice diagonal
  float n1 = snoise((px - uTime * vec2(8.49, -8.49)) / 340.0);
  float n2 = snoise((px - uTime * vec2(-3.54, 3.54)) / 150.0 + 9.7);
  float tide = uLevel * smoothstep(0.08, 0.85, 0.68 * n1 + 0.42 * n2) * q;        // no tide at all inside a quiet zone
  float d = max(s.r, tide);
  float warm = s.g, cool = s.b, near = s.a;
  // pointer wake
  float pw = uPtr.z * smoothstep(140.0, 24.0, distance(px, uPtr.xy)) * mix(0.35, 1.0, q);
  d += 0.18 * pw; cool = max(cool, 0.5 * pw); near = max(near, 0.6 * pw);
  // seven tile sizes, with a fixed per-cell offset so contours never band
  d = fromIdx(floor(toIdx(d) + h));
  // hide cells cut by the viewport edge
  d *= step((cell.x + 1.0) * uPitch, uView.x + 0.5) * step((cell.y + 1.0) * uPitch, uView.y + 0.5);
  vec4 tgt = vec4(d, clamp(warm, 0.0, 1.0), clamp(cool, 0.0, 1.0), clamp(near, 0.0, 1.0));
  vec4 prev = texture2D(tPrev, gl_FragCoord.xy / uCells);
  prev.r = min(prev.r, tgt.r + q * q);                        // quiet zones also clear the history: no ghost fades inside text
  if (tgt.r < 0.01) tgt.gba = prev.gba;                       // vanishing tiles keep their colour
  float k = tgt.r >= prev.r - 0.004 ? uRate.x : uRate.y;
  vec4 o = mix(prev, tgt, k);
  o = mix(o, tgt, step(abs(o - tgt), vec4(0.006)));         // snap the tail (8-bit safe)
  gl_FragColor = o;
}`;

const LATTICE = /* glsl */`
precision highp float;
uniform sampler2D tState;
uniform vec2 uCells, uView;
uniform float uPitch, uDpr, uFade;
uniform vec3 uInk, uClay, uBlue;
uniform vec4 uPulse[4]; uniform vec2 uPulseTint[4];
float hash21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
void main(){
  vec2 px = vec2(gl_FragCoord.x, uView.y * uDpr - gl_FragCoord.y) / uDpr;   // CSS px, y down
  vec2 cell = floor(px / uPitch);
  vec4 s = texture2D(tState, vec2((cell.x + 0.5) / uCells.x, 1.0 - (cell.y + 0.5) / uCells.y));
  // pulses are drawn here, after persistence, so the ring stays crisp: 2-3 tiles wide, steps 5-6, empty centre
  vec2 cpx = (cell + 0.5) * uPitch;
  for (int i = 0; i < 4; i++) {
    vec4 p = uPulse[i];
    if (p.w <= 0.0) continue;
    float w = p.w * smoothstep(1.75 * uPitch, 0.85 * uPitch, abs(distance(cpx, p.xy) - p.z));
    float rd = w * (0.88 + 0.12 * step(0.5, hash21(cell)));
    if (rd > s.r) { s = vec4(rd, uPulseTint[i].x, uPulseTint[i].y, 1.0); }
  }
  s.r *= step((cell.x + 1.0) * uPitch, uView.x + 0.5) * step((cell.y + 1.0) * uPitch, uView.y + 0.5);
  vec2 dv = abs(px - cpx);
  float r = s.r * uPitch * 0.5;
  float cov = clamp((r - dv.x - dv.y) * uDpr * 0.7071 + 0.5, 0.0, 1.0) * smoothstep(0.02, 0.1, s.r);
  vec3 col = mix(mix(uInk, uClay, s.g), uBlue, s.b);
  float al = cov * mix(0.42, 1.0, s.a) * uFade;
  gl_FragColor = vec4(col * al, al);
}`;

export function createLattice(renderer) {
  const half = renderer.capabilities.isWebGL2 && (renderer.extensions.has('EXT_color_buffer_half_float') || renderer.extensions.has('EXT_color_buffer_float'));
  const geo = quadGeometry(), cam = new THREE.Camera(), scene = new THREE.Scene();
  const mesh = new THREE.Mesh(geo, null); mesh.frustumCulled = false; scene.add(mesh);
  const rt = (w, h, o) => new THREE.WebGLRenderTarget(w, h, { depthBuffer: false, stencilBuffer: false, generateMipmaps: false, ...o });
  const subj = [0, 1].map(() => rt(2, 2, { depthBuffer: true, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter }));
  const state = [0, 1].map(() => rt(2, 2, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, type: half ? THREE.HalfFloatType : THREE.UnsignedByteType }));
  const V2 = (x = 0, y = 0) => new THREE.Vector2(x, y), V4 = () => new THREE.Vector4(0, 0, 0, 0);
  const mk = (frag, uniforms) => new THREE.ShaderMaterial({ vertexShader: QUAD_VERT, fragmentShader: frag, uniforms, depthTest: false, depthWrite: false, blending: THREE.NoBlending });
  const compose = mk(COMPOSE, {
    tA: { value: null }, tB: { value: null }, tPrev: { value: null }, uCells: { value: V2(1, 1) }, uView: { value: V2(1, 1) }, uRate: { value: V2(1, 1) },
    uPitch: { value: 10 }, uTime: { value: 0 }, uLevel: { value: 0.25 }, uKOut: { value: 0 }, uKOutHi: { value: 2 }, uKIn: { value: 1 }, uSeed: { value: 0 },
    uQuiet: { value: Array.from({ length: 16 }, V4) }, uQuietN: { value: 0 }, uPtr: { value: new THREE.Vector3() },
  });
  const lattice = mk(LATTICE, {
    tState: { value: null }, uCells: { value: V2(1, 1) }, uView: { value: V2(1, 1) }, uPitch: { value: 10 }, uDpr: { value: 1 }, uFade: { value: 1 },
    uInk: { value: new THREE.Vector3() }, uClay: { value: new THREE.Vector3() }, uBlue: { value: new THREE.Vector3() },
    uPulse: { value: [0, 1, 2, 3].map(V4) }, uPulseTint: { value: [0, 1, 2, 3].map(() => V2()) },
  });
  let cur = 0, cols = 1, rows = 1;
  const black = new THREE.Color(0, 0, 0);

  return {
    compose: compose.uniforms, pulse: lattice.uniforms, subj, get cols() { return cols; }, get rows() { return rows; },
    resize(w, h, pitch, dpr) {
      cols = Math.ceil(w / pitch); rows = Math.ceil(h / pitch);
      subj.forEach((t) => t.setSize(Math.min(2 * cols, 320), Math.min(2 * rows, 220)));
      state.forEach((t) => { t.setSize(cols, rows); renderer.setRenderTarget(t); renderer.setClearColor(black, 0); renderer.clear(); });
      renderer.setRenderTarget(null);
      for (const u of [compose.uniforms, lattice.uniforms]) { u.uCells.value.set(cols, rows); u.uView.value.set(w, h); u.uPitch.value = pitch; }
      lattice.uniforms.uDpr.value = dpr;
    },
    // Clear a subject target and hand it to a scene.
    begin(i) { renderer.setRenderTarget(subj[i]); renderer.setClearColor(black, 0); renderer.clear(); return subj[i]; },
    // Pass 2: compose subjects + tide + quiet + pointer + pulses, then persist into the state.
    persist(hasA, hasB) {
      const u = compose.uniforms, next = state[1 - cur];
      u.tA.value = subj[0].texture; u.tB.value = subj[1].texture; u.tPrev.value = state[cur].texture;
      if (!hasA) u.uKOut.value = 2; if (!hasB) u.uKIn.value = -1;
      mesh.material = compose; renderer.setRenderTarget(next); renderer.render(scene, cam); cur = 1 - cur;
    },
    // Pass 3: draw the diamonds at device resolution, premultiplied over a transparent canvas.
    present(colors) {
      const u = lattice.uniforms;
      u.tState.value = state[cur].texture; u.uInk.value.fromArray(colors.ink); u.uClay.value.fromArray(colors.clay); u.uBlue.value.fromArray(colors.blue);
      mesh.material = lattice; renderer.setRenderTarget(null); renderer.setClearColor(black, 0); renderer.clear(); renderer.render(scene, cam);
    },
    dispose() { geo.dispose(); compose.dispose(); lattice.dispose(); subj.forEach((t) => t.dispose()); state.forEach((t) => t.dispose()); },
  };
}
