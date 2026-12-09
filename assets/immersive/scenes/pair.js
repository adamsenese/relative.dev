// pair · Two. Two bodies on one orbit, always in relation to each other. One quad, analytic spheres.
import * as THREE from '/assets/vendor/three.module.min.js';
import { RAD, damp, ease, quadScene } from '../util.js';

const FRAG = /* glsl */`
precision highp float;
varying vec2 vUv;
uniform vec2 uView; uniform vec4 uStage; uniform float uTime;
uniform vec3 uA, uB; uniform vec2 uDim;
const vec3 L = vec3(-0.557, 0.650, 0.517);
vec4 body(vec2 q, vec3 c, float r){                      // xyz normal, w depth (or -99)
  vec2 d = q - c.xy; float h = r * r - dot(d, d);
  if (h < 0.0) return vec4(0.0, 0.0, 0.0, -99.0);
  float z = sqrt(h); return vec4(vec3(d, z) / r, c.z + z);
}
void main(){
  vec2 px = vec2(vUv.x, 1.0 - vUv.y) * uView;
  float unit = min(uStage.z / 4.4, uStage.w / 2.7);
  vec2 q = (px - (uStage.xy + 0.5 * uStage.zw)) / unit; q.y = -q.y;
  vec4 a = body(q, uA, 0.62), b = body(q, uB, 0.56);
  if (a.w < -90.0 && b.w < -90.0) { gl_FragColor = vec4(0.0); return; }
  bool isA = a.w > b.w; vec4 s = isA ? a : b;
  float lam = max(dot(s.xyz, L), 0.0);
  float dens = mix(0.22, 1.0, smoothstep(0.02, 0.6, lam));
  float band = smoothstep(0.06, 0.12, lam) * smoothstep(0.34, 0.26, lam);
  dens = max(dens, 0.8 * band);
  if (a.w > -90.0 && b.w > -90.0) { dens = 1.0; band = 0.0; }   // the crossing
  dens *= isA ? uDim.x : uDim.y;
  float near = clamp(0.78 + 0.3 * s.w, 0.5, 1.0);
  gl_FragColor = vec4(dens, isA ? band : 0.0, isA ? 0.0 : band, near);
}`;

export default function pair() {
  const Q = quadScene(FRAG, { uA: { value: new THREE.Vector3() }, uB: { value: new THREE.Vector3() }, uDim: { value: new THREE.Vector2(1, 1) } });
  const TAU = Math.PI * 2, tilt = 62 * RAD;
  let phase = Math.PI, lead = null, from = 0, to = 0, lt = 1, dimA = 1, dimB = 1;
  const self = {
    stops: [0], tauDown: 0.7,
    enter(params) { phase = Math.PI * 0.8; lead = null; lt = 1; self.set(params); },
    set(params) {
      if (!('lead' in params)) return;
      const l = params.lead === 'a' || params.lead === 'b' ? params.lead : null;
      if (l === lead) return; lead = l;
      // hold just before the nearest point, so the other body stays in view
      if (l) { const target = (l === 'a' ? Math.PI / 2 : Math.PI * 1.5) - 0.72; from = phase; to = from + ((target - from) % TAU + TAU + Math.PI) % TAU - Math.PI; lt = 0; }
    },
    draw(renderer, f) {
      if (f.still) phase = Math.PI;
      else if (lead) { lt = Math.min(1, lt + f.dt / 0.6); phase = from + (to - from) * ease.settle(lt); }
      else phase += f.dt * TAU / 16;
      const x = 1.5 * Math.cos(phase), d = 0.9 * Math.sin(phase), y = -d * Math.cos(tilt), z = d * Math.sin(tilt);
      dimA = damp(dimA, lead === 'b' ? 0.55 : 1, 0.15, f.dt); dimB = damp(dimB, lead === 'a' ? 0.55 : 1, 0.15, f.dt);
      Q.sync(f); Q.u.uA.value.set(x, y, z); Q.u.uB.value.set(-x, -y, -z); Q.u.uDim.value.set(dimA, dimB);
      renderer.render(Q.scene, Q.cam);
    },
    dispose() { Q.dispose(); },
  };
  return self;
}
