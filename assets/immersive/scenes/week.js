// week · Forty Hours. 5 days by 8 hours of slabs; the admin hours lift, turn over, and come back blue.
import * as THREE from '/assets/vendor/three.module.min.js';
import { RAD, clamp, lerp, seg, damp, ease, slabMaterial, slabs, stageCamera } from '../util.js';

const S2 = Math.SQRT2, FOV = 20, N = 40, SIZE = 0.9, PITCH = 70;   // seen almost straight on: five columns, eight rows

// The same deterministic spread as Relative.week in assets/relative.js (same seed, same comparator).
function adminSet(admin, seed0) {
  let seed = seed0; const order = [];
  for (let i = 0; i < N; i++) order.push(i);
  order.sort((a, b) => { seed = (seed * 9301 + 49297) % 233280; return ((a * 37 + seed) % 11) - ((b * 37 + seed) % 11); });
  const set = {}; order.slice(0, admin).forEach((i) => { set[i] = true; });
  return set;
}

export default function week(ctx) {
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(FOV, 1, 1, 90);
  const mat = slabMaterial(0.55), smat = slabMaterial(1);
  mat.uniforms.uLight.value.set(-0.35, 1, 0.5).normalize(); mat.uniforms.uGain.value = 1 / mat.uniforms.uLight.value.y;
  const set = slabs(N, 0.16, mat), shadow = slabs(N, 0.002, smat), group = new THREE.Group();
  group.rotation.x = -90 * RAD; group.add(shadow.mesh, set.mesh); scene.add(group);       // local XY is the floor, local Z is up
  const SC = new THREE.Matrix4().makeScale(SIZE, SIZE, 1), M = new THREE.Matrix4(), T = new THREE.Matrix4(), RX = new THREE.Matrix4(), RZ = new THREE.Matrix4(), V = new THREE.Vector3();
  const pos = [], dropAt = [], hover = new Float32Array(N);
  for (let i = 0; i < N; i++) { const r = Math.floor(i / 5), c = i % 5; pos.push([(c - 2) * S2, (3.5 - r) * S2]); }
  [...Array(N).keys()].sort((a, b) => ((7 - Math.floor(a / 5)) + a % 5) - ((7 - Math.floor(b / 5)) + b % 5) || a - b).forEach((i, k) => { dropAt[i] = k * 0.018; });
  for (let i = 0; i < N; i++) { shadow.mesh.setMatrixAt(i, M.makeTranslation(pos[i][0], pos[i][1], 0.002).multiply(RZ.makeRotationZ(45 * RAD)).multiply(SC)); shadow.tint.setXYZW(i, 0.22, 0, 0, 1); }
  let P = { admin: 26, back: 16, seed: 7, cadence: 220 }, isAdmin = {}, queue = [], fired = 0, camYaw = 0, still = false;

  function plan() {
    const admin = clamp(P.admin | 0, 1, N - 6);
    isAdmin = adminSet(admin, P.seed);
    queue = []; for (let i = 0; i < N && queue.length < clamp(P.back | 0, 0, admin); i++) if (isAdmin[i]) queue.push(i);
  }
  function fire(upTo) { while (fired < upTo) { const index = queue[fired]; fired++; ctx.emit('hour', { index, count: fired, total: queue.length }); } }

  const self = {
    stops: [0.5],
    enter(params, o) {
      P = { admin: 26, back: 16, seed: 7, cadence: 220, ...params }; plan(); fired = 0; still = !!o.still;
      if (still) fire(queue.length);
    },
    set(params) { const b = P.back, a = P.admin, s = P.seed; Object.assign(P, params); if (P.back !== b || P.admin !== a || P.seed !== s) { plan(); fired = Math.min(fired, queue.length); } },
    draw(renderer, f) {
      const t = f.t, cad = Math.max(40, +P.cadence || 220) / 1000;
      const e = ease.turn(seg(f.p, 0.5, 1));
      camYaw = damp(camYaw, f.pointer.nx * 5 * RAD, 0.4, f.dt);
      const pitch = lerp(PITCH, 77, e) * RAD, yaw = camYaw, asp = f.stage.w / f.stage.h;
      // fill the stage: 8 rows set the height (a wide stage may overflow by a few percent), 5 columns the width
      const H = Math.max(asp > 1.3 ? 9.4 : 11.0, 7.5 / asp), D = H / (2 * Math.tan(FOV * RAD / 2));
      cam.position.set(Math.sin(yaw) * Math.cos(pitch) * D, Math.sin(pitch) * D, Math.cos(yaw) * Math.cos(pitch) * D);
      cam.lookAt(0, 0, 0); stageCamera(cam, f); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
      mat.uniforms.uNear.value.set(D + 20, D + 40); smat.uniforms.uNear.value.set(D - 14, D + 8);
      // which slab is under the pointer
      let pick = -1, best = 1e9;
      if (f.pointer.on) {
        const unit = f.stage.h / H * 0.7;
        for (let i = 0; i < N; i++) {
          V.set(pos[i][0], 0.1, -pos[i][1]).project(cam);
          const d = Math.hypot((V.x * 0.5 + 0.5) * f.view.w - f.pointer.x, (0.5 - V.y * 0.5) * f.view.h - f.pointer.y);
          if (d < unit && d < best) { best = d; pick = i; }
        }
      }
      let done = 0;
      for (let i = 0; i < N; i++) {
        const k = queue.indexOf(i), td = t - dropAt[i], drop = ease.settle(clamp(td / 0.6));
        let z = 0.08 + 0.6 * (1 - drop), flip = 0, fade = clamp(td / 0.22), yawZ = 0;
        let d = isAdmin[i] ? 0.88 : 0.55, warm = isAdmin[i] ? 0.9 : 0, cool = 0;
        hover[i] = damp(hover[i], i === pick ? 0.12 : 0, 0.14, f.dt); z += hover[i];
        if (k >= 0) {
          const tt = t - (0.5 + k * cad);
          if (tt > 0) {
            const turn = ease.turn(seg(tt, 0.12, 0.72)), low = ease.settle(seg(tt, 0.72, 1.22));
            z += lerp(1.3 * ease.settle(clamp(tt / 0.42)), 0.5, low) + (f.still ? 0 : low * 0.06 * Math.sin(f.time * 2 * Math.PI / 5 + i * 2.4));
            flip = turn * Math.PI;
            if (turn >= 0.5) { d = 1; warm = 0; cool = 1; done = Math.max(done, k + 1); }
            if (e > 0) {                                                // leaving: the blue hours rise like lanterns
              const ei = ease.sand(clamp(seg(f.p, 0.5, 1) * 1.7 - (k / Math.max(1, queue.length)) * 0.7));
              z += 5.5 * ei; yawZ = 0.7 * ei * (i % 2 ? 1 : -1); fade *= 1 - ei * ei;
            }
          }
        }
        M.copy(T.makeTranslation(pos[i][0], pos[i][1], z)).multiply(RZ.makeRotationZ(yawZ)).multiply(RX.makeRotationX(flip)).multiply(RZ.makeRotationZ(45 * RAD)).multiply(SC);
        set.mesh.setMatrixAt(i, M); set.tint.setXYZW(i, d, warm, cool, fade);
        shadow.tint.setW(i, fade);
      }
      if (!still) fire(done);
      set.mesh.instanceMatrix.needsUpdate = true; set.tint.needsUpdate = true; shadow.tint.needsUpdate = true; shadow.mesh.instanceMatrix.needsUpdate = true;
      renderer.render(scene, cam);
    },
    dispose() { set.dispose(); shadow.dispose(); mat.dispose(); smat.dispose(); },
  };
  return self;
}
