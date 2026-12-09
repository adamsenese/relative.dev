// hourglass · The Turn. One raymarched quad: glass outline, two caps, sand level with world gravity, a stream.
import { RAD, clamp, lerp, seg, smooth, damp, ease, quadScene, GLSL_HASH, GLSL_NOISE } from '../util.js';

const FRAG = /* glsl */`
precision highp float;
varying vec2 vUv;
uniform vec2 uView; uniform vec4 uStage; uniform float uTime;
uniform float uTheta, uYaw, uZoom, uLevA, uLevB, uMix, uStream, uLen, uGrain, uSR, uPitch, uFlow;
${GLSL_HASH}${GLSL_NOISE}
const float PITCH = 0.2;
vec3 upL;
float prof(float y){ float u = clamp(abs(y) * 0.5, 0.0, 1.0); return 0.09 + 1.06 * pow(sin(1.9478 * pow(u, 0.75)), 1.5); }
float glass(vec3 p){ return max(length(p.xz) - prof(p.y), abs(p.y) - 2.0); }
float apexK(float lev){ return 0.31 * smoothstep(0.0, 0.12, lev); }
float sandH(vec3 p, float s, float lev){                 // height of p above the sand surface of chamber s
  float rad = length(p.xz), cb = clamp(-s * upL.y, 0.0, 1.0), ct = clamp(s * upL.y, 0.0, 1.0);
  float H = (lev - 0.5) * 2.0 + cb * cb * (apexK(lev) - 0.62 * rad) - 0.2 * ct * ct * uFlow * exp(-rad * rad / 0.08);
  return dot(p - vec3(0.0, s, 0.0), upL) - H;
}
float sand(vec3 p, float g){
  float a = uLevA > 0.002 ? max(sandH(p, 1.0, uLevA) * 0.7, -p.y) : 1e3;
  float b = uLevB > 0.002 ? max(sandH(p, -1.0, uLevB) * 0.7, p.y) : 1e3;
  return max(g * 0.55 + 0.045, min(a, b));
}
float caps(vec3 p){
  vec2 c = vec2(p.x + p.z, p.x - p.z) * 0.7071;
  vec3 q = abs(vec3(c.x, abs(p.y) - 2.07, c.y)) - vec3(0.95, 0.07, 0.95);
  return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0);
}
float stream(vec3 p){
  if (uLen <= 0.0) return 1e3;
  float h = clamp(dot(p, -upL), 0.0, uLen);
  return length(p + upL * h) - uSR;
}
void main(){
  vec2 px = vec2(vUv.x, 1.0 - vUv.y) * uView;
  float unit = min(uStage.w / 4.9, uStage.z / 3.6);
  vec2 ctr = uStage.xy + 0.5 * uStage.zw; ctr.x = (floor(ctr.x / uPitch) + 0.5) * uPitch;   // the stream owns one column of tiles
  vec2 q = (px - ctr) / unit; q.y = -q.y; q /= uZoom;
  if (dot(q, q) > 9.0) { gl_FragColor = vec4(0.0); return; }
  float cp = cos(PITCH), sp = sin(PITCH);
  vec3 fw = vec3(0.0, -sp, -cp), up = vec3(0.0, cp, -sp);
  vec3 ro = vec3(q.x, 0.0, 0.0) + up * q.y - fw * 8.0, rd = fw;
  // into the glass frame: undo the turn (about the view axis), then the yaw (about the glass axis)
  float ct = cos(uTheta), st = sin(uTheta), cy = cos(uYaw), sy = sin(uYaw);
  mat3 RZ = mat3(ct, -st, 0.0, st, ct, 0.0, 0.0, 0.0, 1.0);
  mat3 RY = mat3(cy, 0.0, sy, 0.0, 1.0, 0.0, -sy, 0.0, cy);
  mat3 R = RY * RZ;
  ro = R * ro; rd = R * rd; upL = R * vec3(0.0, 1.0, 0.0);
  float t = 4.6, minG = 1e3; int hit = 0; vec3 p = ro;
  for (int i = 0; i < 48; i++) {
    p = ro + rd * t;
    float g = glass(p); minG = min(minG, g);
    float dc = caps(p), ds = sand(p, g), dt = stream(p);
    float d = min(dc, min(ds, dt));
    if (d < 0.006) { hit = dc <= d ? 1 : (ds <= d ? 2 : 3); break; }
    t += min(d, max(abs(g) * 0.5, 0.035));
    if (t > 11.5) break;
  }
  vec2 cell = floor(px / uPitch);
  float dens = 0.0, warm = 0.0, cool = 0.0, near = 0.8;
  // glass: an outline where rays graze the bulb, plus one vertical streak
  dens = 0.72 * smoothstep(0.02, -0.03, minG) * smoothstep(-0.26, -0.1, minG);
  vec2 ql = vec2(ct * q.x + st * q.y, -st * q.x + ct * q.y);
  float pr = prof(ql.y);
  dens = max(dens, 0.5 * smoothstep(0.055, 0.02, abs(ql.x + 0.52 * pr)) * smoothstep(0.5, 0.8, abs(ql.y)) * smoothstep(1.75, 1.4, abs(ql.y)));
  // which sand is which colour: tiles turn over one at a time, blue rising through the clay
  float wy = dot(p, upL);
  float th = 0.55 * hash21(cell + 2.3) + 0.45 * clamp(0.5 + 0.22 * wy, 0.0, 1.0);
  float isCool = step(th, uMix * 1.02 - 0.01);
  if (hit == 1) { dens = abs(abs(p.y) - 2.07) > 0.064 ? 0.78 : 1.0; near = 1.0; }
  else if (hit == 2) {
    float top = min(abs(sandH(p, 1.0, uLevA)), abs(sandH(p, -1.0, uLevB)));
    dens = 0.95 + 0.09 * snoise(vec2(p.x * 4.0 + p.z * 3.0, dot(p, upL) * 4.0 + uTime * 0.7));
    if (top < 0.03) dens -= 0.14;
    warm = 1.0 - isCool; cool = isCool; near = 1.0;
  } else if (hit == 3) {
    float s = dot(p, -upL), id = floor(s * 7.0 - uTime * 9.0);
    float on = step(hash11(id), uStream) + step(abs(s - uGrain), 0.07);
    dens = max(dens, min(on, 1.0) * mix(0.62, 0.9, hash11(id + 7.7)));
    if (on > 0.5) { warm = 1.0 - isCool; cool = isCool; near = 1.0; }
  }
  // landing scatter: a few grains thrown up where the stream meets the heap
  if (uLen > 0.0 && hit != 1) {
    vec2 e = q - vec2(0.0, -uLen * cp); e.y -= 0.02;
    float w = smoothstep(0.5, 0.05, abs(e.x)) * smoothstep(0.34, 0.0, e.y) * step(-0.02, e.y - abs(e.x) * 0.1);
    float r = hash21(cell + floor(uTime * 9.0) * 13.7);
    if (r < 0.22 * w * uStream) { dens = max(dens, mix(0.55, 0.72, fract(r * 91.7))); warm = 1.0 - step(0.5, uMix); cool = step(0.5, uMix); near = 1.0; }
  }
  gl_FragColor = vec4(clamp(dens, 0.0, 1.0), warm, cool, near);
}`;

const apexK = (lev) => 0.31 * smooth(0, 0.12, lev);

export default function hourglass(ctx) {
  const Q = quadScene(FRAG, { uTheta: { value: 0 }, uYaw: { value: 0 }, uZoom: { value: 1 }, uLevA: { value: 0.78 }, uLevB: { value: 0 }, uMix: { value: 0 },
    uStream: { value: 1 }, uLen: { value: 1 }, uGrain: { value: -9 }, uSR: { value: 0.05 }, uPitch: { value: 10 }, uFlow: { value: 1 } });
  let fill = 0.78, fillTo = 0.78, side = 'auto', mix = 0, yaw = 0, lastP = null, rise = 0, first = true;

  const self = {
    stops: [0, 0.5, 1],
    enter(params) { fillTo = clamp(params.fill ?? 0.78, 0.12, 1); fill = fillTo; side = params.side || 'auto'; lastP = null; first = true; rise = 0; },
    set(params) { if (typeof params.fill === 'number') fillTo = clamp(params.fill, 0.12, 1); if (params.side) side = params.side; },
    draw(renderer, f) {
      const p = f.p, u = Q.u, dt = f.dt;
      // events
      if (lastP === null) { if (p >= 0.65) ctx.emit('turn', { side: 'returned' }); }
      else if (lastP < 0.65 && p >= 0.65) ctx.emit('turn', { side: 'returned' });
      else if (lastP >= 0.65 && p < 0.65) ctx.emit('turn', { side: 'spent' });
      lastP = p;
      // params ease over ~900ms
      const before = fill; fill = damp(fill, fillTo, 0.3, dt);
      rise = damp(rise, clamp((fill - before) / Math.max(dt, 1e-3) * 4), 0.2, dt);
      const k = fill / 0.78, tr = seg(p, 0.5, 0.8);
      let A, B, strm, grain = -9;
      if (p < 0.5) {
        A = (p < 0.4 ? lerp(0.78, 0.10, ease.sand(p / 0.4)) : lerp(0.10, 0, seg(p, 0.4, 0.48))) * k; A = Math.min(A, 0.84);   // keep a gap under the top cap
        B = fill - A + 0.03;
        strm = p < 0.4 ? 1 : 1 - seg(p, 0.4, 0.48);
      } else {
        const rest = seg(p, 0.9, 1) * (f.still ? 0 : 1);
        B = p < 0.8 ? fill : (lerp(0.78, 0.66, seg(p, 0.8, 1)) + rest * 0.04 * Math.sin(f.time * 2 * Math.PI / 20)) * k; if (p >= 0.8) B = Math.min(B, 0.84);
        A = Math.max(0, fill - B) + 0.03 * seg(p, 0.78, 0.84);
        strm = seg(p, 0.8, 0.86);
      }
      const theta = Math.PI * ease.turn(tr);
      yaw = damp(yaw, f.pointer.nx * 8 * RAD, 0.4, dt);
      const upright = Math.abs(Math.cos(theta)) > 0.995, lower = Math.cos(theta) > 0 ? B : A;
      const len = 2 - 2 * lower - apexK(lower);
      if (Math.abs(p - 0.5) < 0.03 && !f.still) { const g = (f.time % 2.4) / 0.55; if (g < 1) grain = g * g * len; }   // one grain every 2.4s
      const target = side === 'spent' ? 0 : side === 'returned' ? 1 : seg(p, 0.58, 0.78);
      mix = first || side === 'auto' ? target : damp(mix, target, 0.25, dt); first = false;
      const unit = Math.min(f.stage.h / 4.9, f.stage.w / 3.6);
      Q.sync(f);
      u.uTheta.value = theta; u.uYaw.value = 25 * RAD * Math.sin(Math.PI * tr) + yaw; u.uZoom.value = lerp(1, Math.min(1.06, (f.view.w / 2 - 4) / (2.62 * unit)), Math.sin(Math.PI * tr));   // never clip on a narrow screen
      u.uLevA.value = A; u.uLevB.value = B; u.uMix.value = mix; u.uStream.value = strm * (0.72 + 0.28 * Math.min(1, rise));
      u.uLen.value = upright && (strm > 0 || grain > -1) ? Math.max(0.05, len) : 0; u.uGrain.value = grain; u.uFlow.value = strm;
      u.uSR.value = (0.5 + Math.min(1, rise) * 0.9) * f.pitch / unit * 1.3; u.uPitch.value = f.pitch;
      renderer.render(Q.scene, Q.cam);
    },
    dispose() { Q.dispose(); },
  };
  return self;
}
