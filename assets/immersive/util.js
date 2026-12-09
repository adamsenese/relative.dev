// The Hour Field: shared maths, easing, GLSL chunks and the slab material.
import * as THREE from '/assets/vendor/three.module.min.js';

export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const seg = (x, a, b) => clamp((x - a) / (b - a));           // linear 0..1 over [a,b]
export const damp = (cur, target, tau, dt) => target + (cur - target) * Math.exp(-dt / tau);
export const RAD = Math.PI / 180;

// cubic-bezier(x1,y1,x2,y2) as a function, identical to the CSS curves in the direction (5.1).
function bezier(x1, y1, x2, y2) {
  const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx;
  const cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
  return (x) => {
    if (x <= 0) return 0; if (x >= 1) return 1;
    let t = x;
    for (let i = 0; i < 6; i++) {
      const f = ((ax * t + bx) * t + cx) * t - x, d = (3 * ax * t + 2 * bx) * t + cx;
      if (Math.abs(f) < 1e-5 || Math.abs(d) < 1e-6) break;
      t = clamp(t - f / d);
    }
    return ((ay * t + by) * t + cy) * t;
  };
}
export const ease = {
  settle: bezier(0.16, 1, 0.3, 1),
  turn: bezier(0.77, 0, 0.175, 1),
  sand: bezier(0.5, 0, 0.2, 1),
};

// Critically damped spring (tau seconds). Used for scroll progress: snap feels like a camera move.
export function spring(tau = 0.18) {
  const s = { x: 0, v: 0, target: 0,
    jump(x) { s.x = s.target = x; s.v = 0; },
    step(dt) {
      if (dt > 1) { s.x = s.target; s.v = 0; return s.x; }
      const w = 2 / tau, d = s.x - s.target, e = Math.exp(-w * dt), c = s.v + w * d;
      s.x = s.target + (d + c * dt) * e; s.v = (s.v - w * c * dt) * e;
      return s.x;
    } };
  return s;
}

// The 12 tiles of the mark on a 4x4 grid (col,row; row 0 at the top), in clock order:
// outer eight clockwise from the top-right tile of the upper pair, then the inner four.
export const MARK = [[2, 0], [3, 1], [3, 2], [2, 3], [1, 3], [0, 2], [0, 1], [1, 0], [2, 1], [2, 2], [1, 2], [1, 1]];

export const GLSL_HASH = /* glsl */`
float hash21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float hash11(float n){ return fract(sin(n * 127.1) * 43758.5453); }
`;
// Ashima / McEwan 2D simplex noise, -1..1
export const GLSL_NOISE = /* glsl */`
vec3 _pm(vec3 x){ return mod(((x * 34.0) + 1.0) * x, 289.0); }
float snoise(vec2 v){
  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  vec2 i = floor(v + dot(v, C.yy)), x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz; x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = _pm(_pm(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
  m = m * m; m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0, h = abs(x) - 0.5, ox = floor(x + 0.5), a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g; g.x = a0.x * x0.x + h.x * x0.y; g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}
`;

// One shared full-buffer triangle for quad scenes and passes.
export function quadGeometry() {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
  return g;
}
export const QUAD_VERT = /* glsl */`
varying vec2 vUv;
void main(){ vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }
`;
// A quad-scene material. The fragment shader gets `px` helpers: uView (CSS px), uStage (x,y,w,h CSS px, y down).
export function quadMaterial(frag, uniforms = {}) {
  return new THREE.ShaderMaterial({
    vertexShader: QUAD_VERT, fragmentShader: frag, depthTest: false, depthWrite: false,
    uniforms: { uView: { value: new THREE.Vector2(1, 1) }, uStage: { value: new THREE.Vector4(0, 0, 1, 1) }, uTime: { value: 0 }, ...uniforms },
  });
}
export function quadScene(frag, uniforms) {
  const scene = new THREE.Scene(), cam = new THREE.Camera(), mat = quadMaterial(frag, uniforms);
  const mesh = new THREE.Mesh(quadGeometry(), mat); mesh.frustumCulled = false; scene.add(mesh);
  return { scene, cam, mat, u: mat.uniforms,
    sync(f) { mat.uniforms.uView.value.set(f.view.w, f.view.h); mat.uniforms.uStage.value.set(f.stage.x, f.stage.y, f.stage.w, f.stage.h); mat.uniforms.uTime.value = f.time; },
    dispose() { mesh.geometry.dispose(); mat.dispose(); } };
}

// Point a perspective camera so that its full frustum is the stage rect, while the buffer covers the viewport.
export function stageCamera(cam, f) {
  cam.aspect = f.stage.w / f.stage.h;
  cam.setViewOffset(f.stage.w, f.stage.h, -f.stage.x, -f.stage.y, f.view.w, f.view.h);
}

// Slab material (mark, week): writes the field encoding. Per instance: aTint = (density, warm, cool, fade).
// Top/bottom faces: density * mix(uLo, 1, lambert). Side faces: 0.25 lower. A = nearness from view depth.
export function slabMaterial(lo = 0.55) {
  return new THREE.ShaderMaterial({
    uniforms: { uLight: { value: new THREE.Vector3(0, 0, 1) }, uPoint: { value: 0 }, uLo: { value: lo }, uGain: { value: 1 }, uAtt: { value: 0.03 }, uSide: { value: 0.25 }, uNear: { value: new THREE.Vector2(8, 14) } },
    vertexShader: /* glsl */`
      attribute vec4 aTint; varying vec4 vTint; varying vec3 vN; varying vec3 vW; varying float vTop; varying float vZ;
      void main(){
        mat4 m = modelMatrix * instanceMatrix;
        vec4 w = m * vec4(position, 1.0); vW = w.xyz;
        vN = normalize(mat3(m) * normal); vTop = abs(normal.z); vTint = aTint;
        vec4 v = viewMatrix * w; vZ = -v.z; gl_Position = projectionMatrix * v;
      }`,
    fragmentShader: /* glsl */`
      uniform vec3 uLight; uniform float uPoint, uLo, uGain, uAtt, uSide; uniform vec2 uNear;
      varying vec4 vTint; varying vec3 vN; varying vec3 vW; varying float vTop; varying float vZ;
      void main(){
        vec3 n = normalize(vN);
        vec3 l = uPoint > 0.5 ? uLight - vW : uLight;
        float att = uPoint > 0.5 ? 1.0 / (1.0 + dot(l, l) * uAtt) : 1.0;
        float lam = clamp(abs(dot(n, normalize(l))) * att * uGain, 0.0, 1.0);
        float d = vTint.x * mix(uLo, 1.0, lam);
        if (vTop < 0.5) d = max(d - uSide, 0.14);
        // fading slabs thin out texel by texel, so a half-gone slab never hides the one behind it
        if (d < 0.01 || fract(sin(dot(floor(gl_FragCoord.xy), vec2(12.9898, 78.233))) * 43758.5453) > vTint.w * 1.02) discard;
        d *= 0.5 + 0.5 * vTint.w;
        float near = 1.0 - clamp((vZ - uNear.x) / (uNear.y - uNear.x), 0.0, 1.0);
        gl_FragColor = vec4(d, vTint.y, vTint.z, near);
      }`,
  });
}
// An instanced set of n slabs (unit square, given thickness, lying in XY with normal Z).
export function slabs(n, thick, mat) {
  const geo = new THREE.BoxGeometry(1, 1, thick);
  const mesh = new THREE.InstancedMesh(geo, mat, n);
  const tint = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4);
  tint.setUsage(THREE.DynamicDrawUsage); geo.setAttribute('aTint', tint);
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage); mesh.frustumCulled = false;
  return { mesh, tint, dispose() { geo.dispose(); mesh.dispose(); } };
}
