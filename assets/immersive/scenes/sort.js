// sort · Sorted. Tangled clay tiles pass one line and leave as five orderly blue lanes. One instanced draw + the gate.
import * as THREE from '/assets/vendor/three.module.min.js';
import { clamp, damp, GLSL_HASH } from '../util.js';

const N = 900;
const COMMON = /* glsl */`
uniform vec2 uView; uniform vec4 uStage; uniform float uPitch;
vec4 place(vec2 ab, vec2 off, float snap){                            // ab: along/across the flow in -1..1; off: CSS px
  bool wide = uStage.z > uStage.w;
  vec2 s = wide ? ab : vec2(ab.y, ab.x);
  vec2 px = uStage.xy + 0.5 * uStage.zw + s * 0.5 * uStage.zw;
  vec2 sn = (floor(px / uPitch) + 0.5) * uPitch;
  if (wide) px.y = mix(px.y, sn.y, snap); else px.x = mix(px.x, sn.x, snap);
  px += wide ? off : off.yx;
  return vec4(px.x / uView.x * 2.0 - 1.0, 1.0 - px.y / uView.y * 2.0, 0.0, 1.0);
}`;
const VERT = /* glsl */`
attribute vec4 aSeed; attribute float aIdx;
uniform float uTime, uP, uLane, uLaneK;
varying vec4 vOut;
${COMMON}
void main(){
  float lane = mod(aIdx, 5.0);
  bool sorted = aSeed.z >= 0.3 * (1.0 - clamp(uP / 0.6, 0.0, 1.0));
  float u0 = fract(aSeed.x + uTime / 9.0), a0 = -1.15 + 2.3 * u0;
  float g = sorted ? smoothstep(-0.34, 0.0, a0) : 0.0;
  // near the gate particles fall into step: phases quantise into evenly spaced slots
  float uq = mix(aSeed.x, (floor(aSeed.x * 26.0) + 0.5) / 26.0, g);
  float a = -1.15 + 2.3 * fract(uq + uTime / 9.0);
  float bt = (aSeed.y * 2.0 - 1.0) * 0.78 + 0.2 * sin(a * 5.0 + aSeed.w * 6.283 + uTime * 0.5) + 0.11 * sin(a * 11.0 - uTime * 0.7 + aSeed.x * 40.0);
  float at = a + 0.05 * sin(uTime * 0.9 + aSeed.w * 30.0) * (1.0 - g);
  float b = mix(bt, (lane - 2.0) * 0.36, g);
  // tumble: a square turning in space, seen flat; sorted tiles snap flat-on, as diamonds
  float tum = 1.0 - smoothstep(-0.1, 0.0, a0) * (sorted ? 1.0 : 0.0);
  float rx = (uTime * (0.6 + aSeed.w) + aSeed.x * 20.0) * tum, rz = 0.7854 + (uTime * (0.4 + aSeed.y) + aSeed.z * 20.0) * tum;
  vec2 c = position.xy * uPitch * mix(1.25, 1.35, tum);
  c = vec2(c.x * cos(rz) - c.y * sin(rz), (c.x * sin(rz) + c.y * cos(rz)) * mix(1.0, abs(cos(rx)) * 0.8 + 0.2, tum));
  gl_Position = place(vec2(at, b), c, g);
  float past = sorted ? smoothstep(-0.03, 0.03, a) : 0.0;
  float edge = smoothstep(1.15, 0.98, abs(a));
  float pick = uLane < -0.5 ? 0.0 : uLaneK;
  float mine = abs(lane - uLane) < 0.5 ? 1.0 : 0.0;
  float thin = fract(aIdx * 0.618) < 0.27 ? smoothstep(0.0, 0.3, uP) : 1.0;       // a calmer tangle at the start
  float dIn = mix(0.55, 0.88, aSeed.w) * thin, dOut = mix(1.0, mix(0.38, 1.0, mine), pick);
  float cool = mix(0.8 * (1.0 - smoothstep(0.45, 1.0, a)), mine, pick);
  vOut = vec4(mix(dIn, dOut, past) * edge, 0.7 * (1.0 - past), cool * past, mix(0.35 + 0.65 * aSeed.z, 1.0, past));
}`;
const FRAG = /* glsl */`varying vec4 vOut; void main(){ gl_FragColor = vOut; }`;
const GATE_VERT = /* glsl */`
${COMMON}
void main(){ gl_Position = place(vec2(0.0, position.y * 1.84), vec2(position.x * uPitch * 0.5, 0.0), 0.0); }`;
const GATE_FRAG = /* glsl */`void main(){ gl_FragColor = vec4(0.22, 0.0, 0.0, 0.9); }`;

export default function sort() {
  const scene = new THREE.Scene(), cam = new THREE.Camera();
  const geo = new THREE.InstancedBufferGeometry(), plane = new THREE.PlaneGeometry(1, 1);
  geo.index = plane.index; geo.setAttribute('position', plane.getAttribute('position')); geo.instanceCount = N;
  const seed = new Float32Array(N * 4), idx = new Float32Array(N);
  let s = 11; const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  for (let i = 0; i < N; i++) { idx[i] = i; for (let k = 0; k < 4; k++) seed[i * 4 + k] = rnd(); }
  geo.setAttribute('aSeed', new THREE.InstancedBufferAttribute(seed, 4)); geo.setAttribute('aIdx', new THREE.InstancedBufferAttribute(idx, 1));
  const shared = { uView: { value: new THREE.Vector2(1, 1) }, uStage: { value: new THREE.Vector4(0, 0, 1, 1) }, uPitch: { value: 10 } };
  const blend = { side: THREE.DoubleSide, depthTest: false, depthWrite: false, transparent: true, blending: THREE.CustomBlending, blendEquation: THREE.MaxEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendEquationAlpha: THREE.MaxEquation, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneFactor };
  const mat = new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms: { ...shared, uTime: { value: 0 }, uP: { value: 0 }, uLane: { value: -1 }, uLaneK: { value: 0 } }, ...blend });
  const gmat = new THREE.ShaderMaterial({ vertexShader: GATE_VERT, fragmentShader: GATE_FRAG, uniforms: shared, ...blend });
  const mesh = new THREE.Mesh(geo, mat), gate = new THREE.Mesh(plane, gmat);
  mesh.frustumCulled = gate.frustumCulled = false; scene.add(gate, mesh);
  let lane = null, laneK = 0;
  return {
    stops: [1],
    enter(params) { lane = null; laneK = 0; this.set(params); },
    set(params) { if ('lane' in params) lane = params.lane == null ? null : clamp(Math.round(+params.lane) || 0, 0, 4); },
    draw(renderer, f) {
      laneK = damp(laneK, lane == null ? 0 : 1, 0.12, f.dt);
      if (lane != null) mat.uniforms.uLane.value = lane; else if (laneK < 0.01) mat.uniforms.uLane.value = -1;
      shared.uView.value.set(f.view.w, f.view.h); shared.uStage.value.set(f.stage.x, f.stage.y, f.stage.w, f.stage.h); shared.uPitch.value = f.pitch;
      mat.uniforms.uTime.value = f.time; mat.uniforms.uP.value = f.p; mat.uniforms.uLaneK.value = laneK;
      renderer.render(scene, cam);
    },
    dispose() { geo.dispose(); plane.dispose(); mat.dispose(); gmat.dispose(); },
  };
}
