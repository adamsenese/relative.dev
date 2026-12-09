// mark · The Twelve. The logo, extruded: twelve slabs; one is clay, the current hour.
import * as THREE from '/assets/vendor/three.module.min.js';
import { MARK, RAD, clamp, lerp, seg, smooth, damp, ease, slabMaterial, slabs, stageCamera } from '../util.js';

const S2 = Math.SQRT2, FOV = 24;

export default function mark() {
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(FOV, 1, 1, 60);
  const mat = slabMaterial(0.47); mat.uniforms.uPoint.value = 1; mat.uniforms.uGain.value = 1.75; mat.uniforms.uAtt.value = 0.09; mat.uniforms.uSide.value = 0.36;
  const set = slabs(12, 0.4, mat), group = new THREE.Group();
  group.add(set.mesh); scene.add(group);
  const home = MARK.map(([c, r]) => [(c - 1.5) * S2, (1.5 - r) * S2]);
  // clock rank: order of each slab by angle, clockwise from the top; dial positions follow the same order
  const ang = home.map(([x, y]) => (Math.atan2(x, y) + 2 * Math.PI) % (2 * Math.PI));
  const byAngle = ang.map((a, i) => i).sort((a, b) => ang[a] - ang[b]);
  const rank = []; byAngle.forEach((i, k) => { rank[i] = k; });
  const dial = rank.map((k) => { const a = (15 + 30 * k) * RAD; return [2.6 * Math.sin(a), 2.6 * Math.cos(a)]; });
  const M = new THREE.Matrix4(), T = new THREE.Matrix4(), RX = new THREE.Matrix4(), RZ = new THREE.Matrix4().makeRotationZ(45 * RAD), SC = new THREE.Matrix4();
  let clay = 0, short = false, tiltX = 0, tiltY = 0;

  const self = {
    stops: [0.5], selfEnter: true,
    enter(params, o) {
      clay = new Date().getHours() % 12;
      short = params.intro === 'short' || !o.first;
      self.selfEnter = !short;
    },
    set() {},
    draw(renderer, f) {
      const t = f.t, time = f.time;
      const e = ease.turn(seg(f.p, 0.5, 0.85)), gone = 1 - seg(f.p, 0.85, 1);
      tiltY = damp(tiltY, f.pointer.nx * 8 * RAD, 0.4, f.dt); tiltX = damp(tiltX, f.pointer.ny * 5 * RAD, 0.4, f.dt);
      // sway +-22 deg over 14s, eased in after the assembly and crossing centre at 4s so it is visibly turning early
      const sway = f.still ? 15 : 22 * Math.sin((t - 4) * 2 * Math.PI / 14) * smooth(0.4, 2.6, t);
      group.rotation.set((-27 * (1 - e)) * RAD + tiltX, sway * RAD * (1 - e) + tiltY, 0);
      const H = 5.657 / 0.88 / Math.min(1, f.stage.w / f.stage.h), D = H / (2 * Math.tan(FOV * RAD / 2)) * (1 + 0.2 * e);
      cam.position.set(0, 0, D); cam.lookAt(0, 0, 0); stageCamera(cam, f); cam.updateProjectionMatrix();
      mat.uniforms.uNear.value.set(D - 3, D + 9);
      const la = ang[clay] + time * 2 * Math.PI / 24;                      // the light is the clock hand
      mat.uniforms.uLight.value.set(3.1 * Math.sin(la), 3.1 * Math.cos(la), 2.3);
      for (let i = 0; i < 12; i++) {
        let x = home[i][0], y = home[i][1], flip = 0, sc = 1, fade = 1;
        if (short) { const k = ease.settle(clamp(t / 0.7)); flip = (1 - k) * Math.PI; fade = k; }
        else if (i === clay) { sc = ease.settle(clamp(t / 0.6)); const k = ease.turn(seg(t, 0.6, 1.1)); x *= k; y *= k; }
        else {
          const j = (rank[i] - rank[clay] + 12) % 12,       // arrive clockwise after the clay one
             k = ease.settle(seg(t, 0.6 + (j - 1) * 0.09, 1.3 + (j - 1) * 0.09));
          flip = (1 - k) * Math.PI; fade = k;
        }
        x = lerp(x, dial[i][0], e); y = lerp(y, dial[i][1], e);
        const z = f.still ? 0 : 0.03 * Math.sin(time * 0.9 + i * 1.7);
        M.copy(T.makeTranslation(x, y, z)).multiply(RX.makeRotationX(flip)).multiply(RZ).multiply(SC.makeScale(sc, sc, sc));
        set.mesh.setMatrixAt(i, M);
        set.tint.setXYZW(i, 1, i === clay ? 1 : 0, 0, fade * gone);
      }
      set.mesh.instanceMatrix.needsUpdate = true; set.tint.needsUpdate = true;
      renderer.render(scene, cam);
    },
    dispose() { set.dispose(); mat.dispose(); },
  };
  return self;
}
