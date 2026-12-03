// src3d/sets/kampung.js — a Javanese-style kampung gang (alley) on a sunny afternoon.
// The gang runs along z (camera end z ≈ +8, far end z ≈ −45). Houses face the gang from both sides.
import * as THREE from 'three';
import { rng, MAT, box, sky, daylight, tint, charBillboard } from '../kit.js';
import * as P from '../props.js';

export function build(scene, { W, H }) {
  const r = rng(11);
  sky(scene, { top: '#4f9be0', mid: '#9fd0f0', bot: '#f6e4c4' });
  scene.fog = new THREE.Fog('#e8dcc4', 22, 75);
  const sun = daylight(scene, { dir: [-9, 11, 4], k: 3.6, size: 22, target: [0, 0, -8], color: '#ffd9a6', hemi: ['#cfe6ff', '#8a6a48', 0.6] });

  // ground: dirt everywhere, paved gang strip, gutters on both sides
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(140, 140), MAT.ground(28, 28)); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);
  const gang = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 60), MAT.paving(3.2 / 1.6, 60 / 1.6)); gang.rotation.x = -Math.PI / 2; gang.position.set(0, 0.015, -18); gang.receiveShadow = true; scene.add(gang);
  for (const s of [-1, 1]) { const gt = P.got(60); gt.rotation.y = Math.PI / 2; gt.position.set(s * 1.85, 0.02, -18); scene.add(gt); }

  // houses: left side faces +x, right side faces −x
  const walls = ['#e7dcc0', '#cfe3d4', '#f0d9b8', '#d6e2ee', '#efe4d0', '#e8cfc8', '#dfe6c8'];
  const trims = ['#6a4428', '#2f5a6a', '#7a3a2a', '#3a5a3a', '#5a3a5a'];
  const curt = ['#c85a5a', '#d8a03a', '#4a8ac8', '#7a5aa8', '#4aa87a'];
  const houses = [];
  let i = 0;
  for (const side of [-1, 1]) for (let z = 4; z > -44; z -= 8.2 + (i % 3) * 0.6) {
    const w = 5.8 + (i % 3) * 0.5, td = 1.9 + (i % 2) * 0.3, d = 5.4;
    const h = P.rumah({ w, d, h: 2.85, td, teras: td, wall: walls[i % walls.length], trim: trims[i % trims.length], curtain: curt[i % curt.length], seed: i + 1, no: 3 + i * 2, rise: 1.6 + (i % 2) * 0.25 });
    h.rotation.y = -side * Math.PI / 2; h.position.set(side * (2.2 + d / 2 + td), 0, z); scene.add(h); houses.push(h);
    i++;
  }
  // teras life: bench, pots, sandals, broom, motor
  const near = (side, z, dx = 0) => [side * (2.6 + dx), 0.25, z];
  const L1 = P.lincak(1.5); L1.rotation.y = Math.PI / 2; L1.position.set(-3.4, 0.25, 4.6); scene.add(L1);
  for (const [x, z, sd] of [[-2.5, 6.4, 1], [-2.5, 2.3, 2], [2.5, 1.9, 3], [2.5, 6.1, 4], [-2.5, -2.4, 5], [2.5, -6.2, 6], [-2.5, -10.6, 7]]) { const p = P.pot(sd, 1.1 + (sd % 3) * 0.2); p.position.set(x, 0.25, z); scene.add(p); }
  const s1 = P.kecil.sandal(); s1.position.set(-2.6, 0.25, 3.3); s1.rotation.y = 0.3; scene.add(s1);
  const sp = P.kecil.sapu(); sp.position.set(-4.3, 0.25, 2.7); scene.add(sp);
  const ember = P.kecil.ember('#e84a6a'); ember.position.set(2.5, 0.02, 0.4); scene.add(ember);
  const m1 = P.motor('#c8323a'); m1.rotation.y = Math.PI * 0.08; m1.position.set(3.3, 0.25, -3.6); scene.add(m1);
  const m2 = P.motor('#2a5ab8'); m2.rotation.y = -Math.PI * 0.92; m2.position.set(-3.3, 0.25, -12.4); scene.add(m2);

  // warung at the far left corner of the first gap
  const wr = P.warung(); wr.rotation.y = Math.PI / 2; wr.position.set(-3.2, 0, -21.2); scene.add(wr);

  // greenery: banana plants in the gaps, palms + big trees behind the rows, bushes
  for (const [x, z, h, sd] of [[-2.9, 0.2, 3.2, 1], [3.0, -16.3, 3.6, 2], [-3.0, -16.0, 3.0, 3], [3.1, 8.2, 3.4, 4], [-3.1, -32.5, 3.3, 5], [3.0, -30.8, 3.0, 6]]) { const b = P.pisang(h, sd); b.position.set(x, 0, z); scene.add(b); }
  for (const [x, z, h, sd, ln] of [[-11, -4, 8.5, 1, 0.9], [12, -10, 9.5, 2, -1.1], [-12, -24, 9, 3, 0.7], [11, -30, 8, 4, -0.6], [-9, -40, 10, 5, 0.5], [7, 6, 7.5, 6, -0.8]]) { const k = P.kelapa(h, sd, ln); k.position.set(x, 0, z); scene.add(k); }
  for (const [x, z, s, sd] of [[-10.5, 4, 1.15, 1], [10.5, -2, 1.3, 2], [-10, -15, 1.25, 3], [10, -22, 1.1, 4], [-12, -33, 1.4, 5], [12, -41, 1.3, 6]]) { const t = P.pohon(s, sd, ['#5f8a34', '#4f7f2e', '#6a9a3a'][sd % 3]); t.position.set(x, 0, z); scene.add(t); }
  for (const [x, z, sd] of [[-2.6, -7.4, 1], [2.7, 3.6, 2], [-2.7, -25.0, 3], [2.7, -24.3, 4], [2.6, -38, 5]]) { const b = P.semak(0.9, sd); b.position.set(x, 0, z); scene.add(b); }

  // clothesline in a side yard between houses on the right
  const jm = P.jemuran(3.0); jm.rotation.y = Math.PI / 2; jm.position.set(5.6, 0, -11.9); scene.add(jm);

  // electric poles along the right gutter + sagging cables + a few cables crossing to the houses
  const poles = [];
  for (let z = 6; z > -46; z -= 12) { const p = P.tiang(7.5); p.position.set(2.15, 0, z); scene.add(p); poles.push(p); }
  for (let k = 0; k < poles.length - 1; k++) for (let j = 0; j < 4; j++) {
    const a = poles[k].userData.tops[j].clone().add(poles[k].position), b = poles[k + 1].userData.tops[j].clone().add(poles[k + 1].position);
    scene.add(P.kabel(a, b, 0.55 + j * 0.08));
  }
  for (const [k, side, dz] of [[0, -1, -1.5], [1, 1, 2], [1, -1, -3], [2, 1, -2.5], [3, -1, 1]]) { const a = poles[k].userData.tops[side < 0 ? 0 : 3].clone().add(poles[k].position), b = new THREE.Vector3(side * 4.8, 3.3, poles[k].position.z + dz); scene.add(P.kabel(a, b, 0.4, 0.008)); }

  // distant roofs closing the end of the gang + hills
  for (let k = 0; k < 9; k++) { const h = P.rumah({ w: 6 + (k % 3), d: 5, h: 2.8, teras: 0, wall: walls[(k + 3) % walls.length], seed: 30 + k }); h.position.set(-18 + k * 5.5, 0, -52 - (k % 2) * 4); h.rotation.y = (k % 3 - 1) * 0.2; scene.add(h); }
  for (const [x, sx, sy, c] of [[-30, 2.4, 0.16, '#a9bfc2'], [25, 1.8, 0.11, '#b8cac8']]) { // distant blue mountains (unfogged silhouettes)
    const hill = new THREE.Mesh(new THREE.SphereGeometry(40, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshBasicMaterial({ color: c, fog: false })); hill.scale.set(sx, sy, 0.3); hill.position.set(x, -1, -140); scene.add(hill); }

  // characters
  const pak = charBillboard(scene, { height: 1.62, pos: [-3.1, 0.25, 3.6], light: 0.45 });
  const anak = charBillboard(scene, { height: 1.45, pos: [0.3, 0.02, -1.5], light: 0.45 });

  const cams = {
    gang: [{ t: 0, pos: [0.4, 1.55, 9.5], look: [0, 1.4, -10], fov: 42 }, { t: 6, pos: [0.2, 1.5, 6.5], look: [-0.4, 1.3, -10], fov: 42 }],
    teras: [{ t: 0, pos: [1.2, 1.35, 6.4], look: [-3.0, 1.2, 3.6], fov: 34 }, { t: 6, pos: [0.6, 1.3, 5.6], look: [-3.0, 1.25, 3.6], fov: 32 }],
    atas: [{ t: 0, pos: [6, 12, 14], look: [0, 0, -6], fov: 40 }, { t: 6, pos: [3, 9, 10], look: [0, 0.5, -4], fov: 40 }],
    rumah: [{ t: 0, pos: [1.6, 1.7, -1.0], look: [-5.5, 2.2, 2.6], fov: 50 }, { t: 6, pos: [1.6, 1.7, -1.0], look: [-5.5, 2.2, 2.6], fov: 50 }],
    crane: [{ t: 0, pos: [-0.5, 7.5, 12], look: [0, 1, -10], fov: 40 }, { t: 5, pos: [0.6, 1.5, 4.2], look: [0.2, 1.2, -1.5], fov: 38 }],
  };
  return {
    cams, sun, post: { ao: 0, bloom: 0.3, grade: { warm: 0.06, vig: 0.3, sat: 1.08 } },
    update(t, cam) {
      pak.update(t, { robe: '#f0ece2', outfit: 'tee', hat: 'peci', hair: 'side', stubble: true, sarung: true, expr: Math.floor(t * 0.7) % 2 ? 'smile' : 'smug', talk: true, armR: 0.5 });
      const wz = -1.5 + Math.sin(t * 0.4) * 0.6;
      anak.place(0.3, 0.02, wz); anak.update(t, { robe: '#e8823a', outfit: 'tee', hair: 'tuft', expr: 'laugh', walk: true });
      pak.face(cam); anak.face(cam);
    },
  };
}
