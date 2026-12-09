// dusk · Evening. One quad: a clay sun lowering to a horizon, glitter on water, and the mark in the stars.
import * as THREE from '/assets/vendor/three.module.min.js';
import { MARK, clamp, ease, quadScene, GLSL_HASH } from '../util.js';

const FRAG = /* glsl */`
precision highp float;
varying vec2 vUv;
uniform vec2 uView; uniform vec4 uStage; uniform float uTime;
uniform float uP, uTone, uStar, uPitch, uStep, uSky;
uniform vec2 uMark; uniform float uOrder[16];
${GLSL_HASH}
void main(){
  vec2 px = vec2(vUv.x, 1.0 - vUv.y) * uView;
  vec2 cell = floor(px / uPitch), cpx = (cell + 0.5) * uPitch;
  float hy = uStage.y + 0.58 * uStage.w;                         // horizon
  float R = min(0.22 * uStage.w, 0.3 * uStage.z);
  vec2 sun = vec2(uStage.x + 0.5 * uStage.z, hy - R * mix(1.0, -0.27, uP));
  float sq = mix(1.0, 0.94, smoothstep(0.15, 0.6, uP));
  float dens = 0.0, warm = 0.0, near = 0.6;
  if (cpx.y < hy) {
    // sky: the sun, its sparse halo, then stars
    float dn = length((cpx - sun) / vec2(R, R * sq));
    if (dn < 1.0) { dens = mix(1.0, 0.55, dn * dn * dn); warm = 1.0; near = 1.0; }
    else if (dn < 1.6) {
      float fall = 1.0 - (dn - 1.0) / 0.6, r = hash21(cell + 5.0 + floor(uTime * 0.35 + hash21(cell) * 3.0));
      if (r < 0.42 * fall * fall) { dens = mix(0.2, 0.38, fall); warm = 1.0; near = 0.7; }
    }
    if (uStar > 0.0 && dens < 0.01) {
      vec2 rel = cell - uMark; vec2 g = floor(rel / uStep + 0.5);
      bool inBox = all(greaterThan(rel, vec2(-2.5))) && all(lessThan(rel, vec2(3.0 * uStep + 2.5)));
      if (inBox) {
        if (all(equal(rel, g * uStep)) && g.x >= 0.0 && g.x < 3.5 && g.y >= 0.0 && g.y < 3.5) {
          float o = uOrder[int(g.y) * 4 + int(g.x)];
          if (o >= 0.0 && uStar > 4.7 + o * 0.16) { dens = 0.7 + 0.05 * sin(uTime * 0.9 + o); near = 1.0; }
        }
      } else {
        float h = hash21(cell * 1.31 + 17.0);
        if (h < uSky && uStar > hash21(cell + 71.0) * 4.4) {
          float per = mix(3.0, 7.0, hash21(cell + 3.3));
          dens = mix(0.22, 0.5, 0.5 + 0.5 * sin(uTime * 6.2832 / per + h * 900.0)); near = 0.5;
        }
      }
    }
  } else {
    // water: bands compressed toward the horizon, strongest in the column under the sun
    float v = (cpx.y - hy) / max(uStage.y + uStage.w - hy, 1.0);
    float band = smoothstep(-0.25, 0.6, sin(5.2 / (v + 0.11) + uTime * 1.5708));
    // the reflection: widest just under the sun, narrowing and dimming toward the viewer
    float wid = R * mix(0.95, 0.3, smoothstep(0.0, 0.8, v)), dx = abs(cpx.x - sun.x);
    float col = smoothstep(wid, wid * 0.4, dx) * smoothstep(0.85, 0.12, v);
    float r = hash21(cell + floor(uTime / 0.48 + hash21(cell + 9.0) * 4.0) * 7.3);
    float inCol = col * band * step(0.12, r) * mix(0.42, 0.66 + 0.2 * smoothstep(0.6, 1.0, uP) * smoothstep(0.3, 0.0, v), r);
    float outCol = band * step(0.66 - 0.2 * (1.0 - v), r) * mix(0.22, 0.38, fract(r * 17.0)) * smoothstep(1.15, 0.2, v);
    dens = max(inCol, outCol * (1.0 - col));
    if (cpx.y - hy < uPitch) { dens = max(dens, hash21(cell + 31.0) < 0.9 ? 0.45 : 0.22); near = 0.7; }   // the horizon itself: one row of tiles
    warm = col * uTone * 0.95 * step(0.01, inCol);
    near = max(near * step(cpx.y - hy, uPitch), mix(0.3, 1.0, clamp(v * 1.2, 0.0, 1.0)));
  }
  gl_FragColor = vec4(dens, warm, 0.0, near);
}`;

export default function dusk() {
  const order = new Array(16).fill(-1); MARK.forEach(([c, r], i) => { order[r * 4 + c] = i; });
  const Q = quadScene(FRAG, { uP: { value: 0 }, uTone: { value: 0 }, uStar: { value: 0 }, uPitch: { value: 10 }, uStep: { value: 4 }, uSky: { value: 0.005 },
    uMark: { value: new THREE.Vector2() }, uOrder: { value: order } });
  let star = 0;
  return {
    stops: [0, 1],
    enter() { star = 0; },
    set() {},
    draw(renderer, f) {
      const u = Q.u, on = f.dusk && f.p > 0.6;
      star = f.still ? (on ? 100 : 0) : on ? star + f.dt : Math.max(0, Math.min(star, 3) - f.dt * 6);
      Q.sync(f);
      const step = Math.max(2, Math.round(0.1 * f.stage.w / 4 / f.pitch));
      const cx = Math.round((f.stage.x + 0.8 * f.stage.w) / f.pitch), cy = Math.round((f.stage.y + Math.max(0.19 * f.stage.h, 96)) / f.pitch);
      u.uMark.value.set(cx - Math.floor(1.5 * step), cy - Math.floor(1.5 * step)); u.uStep.value = step;
      u.uSky.value = 40 / Math.max(1, (f.stage.w / f.pitch) * (0.58 * f.stage.h / f.pitch));
      u.uP.value = ease.sand(clamp(f.p)); u.uTone.value = f.tone; u.uStar.value = star; u.uPitch.value = f.pitch;
      renderer.render(Q.scene, Q.cam);
    },
    dispose() { Q.dispose(); },
  };
}
