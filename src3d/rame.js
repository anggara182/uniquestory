// src3d/rame.js — "crowded" dressing for the reference look (busy foreground, scattered ground, diegetic signs, kites).
// Every factory returns a THREE.Group with its origin on the ground; animated ones expose .userData.tick(t).
//   clutter({ r, n, seed, kinds })   instanced straw / grains / leaves / pebbles scattered over a disc of radius r
//   mejaPenuh(seed)                  wooden table crowded with bottles, jars, books, a bowl, a candle
//   sangkar(col)                     bamboo bird cage (dome) with a small bird
//   keranjang(col)                   woven basket
//   papan(text, { w, h, bg, fg, posts })  sign board on two posts (posts: false = flat board for walls)
//   kite(col, col2, seed)            kite with tail + string to a ground anchor; tick(t) flies it
//   rakBotol(seed)                   wall shelf of jars/bottles
import * as THREE from 'three';
import { MAT, box, cyl } from './kit.js';
import * as P from './props.js';
import * as L5 from './lima.js';

const G = () => new THREE.Group();
const h1 = (n) => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };

export function clutter({ r = 3, n = 600, seed = 1, kinds = ['straw', 'grain', 'leaf', 'pebble'] } = {}) {
  const g = G(), d = new THREE.Object3D(), c = new THREE.Color();
  const geos = { straw: new THREE.CylinderGeometry(0.003, 0.003, 0.09, 3), grain: new THREE.SphereGeometry(0.008, 5, 4), leaf: new THREE.PlaneGeometry(0.045, 0.026), pebble: new THREE.DodecahedronGeometry(0.018, 0) };
  const cols = { straw: ['#d8b860', '#c8a048', '#e8cc78'], grain: ['#f4f0e4', '#e8dcc0', '#f8f4ec'], leaf: ['#5a8a34', '#8a6a34', '#a88a3a'], pebble: ['#8a8478', '#a09a8c', '#6a645a'] };
  kinds.forEach((k, ki) => { const m = n / kinds.length | 0, im = new THREE.InstancedMesh(geos[k], new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.9, side: k === 'leaf' ? THREE.DoubleSide : THREE.FrontSide }), m); im.receiveShadow = true;
    for (let i = 0; i < m; i++) { const a = h1(i * 3.1 + ki * 17 + seed) * Math.PI * 2, rr = Math.sqrt(h1(i * 7.7 + ki * 5 + seed)) * r; d.position.set(Math.cos(a) * rr, k === 'pebble' ? 0.01 : 0.008, Math.sin(a) * rr);
      d.rotation.set(k === 'straw' ? Math.PI / 2 : k === 'leaf' ? -Math.PI / 2 + (h1(i) - 0.5) * 0.4 : h1(i * 2), h1(i * 5 + ki) * 6.3, 0); const s = 0.7 + h1(i * 11) * 0.8; d.scale.setScalar(s); d.updateMatrix(); im.setMatrixAt(i, d.matrix); im.setColorAt(i, c.set(cols[k][i % 3])); }
    im.instanceMatrix.needsUpdate = true; im.instanceColor.needsUpdate = true; g.add(im); });
  return g;
}
export function mejaPenuh(seed = 1) {
  const g = G(), wd = MAT.wood('#7a4e2c', 1, 1, 4); box(1.4, 0.05, 0.75, wd, 0, 0.74, 0, g); for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) box(0.06, 0.74, 0.06, wd, x * 0.64, 0, z * 0.32, g);
  box(1.3, 0.03, 0.65, wd, 0, 0.18, 0, g);
  for (let i = 0; i < 7; i++) { const x = -0.55 + i * 0.17, z = (h1(i + seed) - 0.5) * 0.4, hh = 0.14 + h1(i * 3 + seed) * 0.16; const col = ['#8ac8e8', '#e8a0b8', '#a8e8a0', '#f2d28a', '#c8a8f0'][(i + seed) % 5];
    const b = cyl(0.035 + h1(i * 7) * 0.02, 0.04, hh, MAT.glass(col), x, 0.765, z, g, 10); const lq = cyl(0.03, 0.035, hh * 0.6, MAT.color(col, 0.2), x, 0.765, z, g, 10); cyl(0.015, 0.015, 0.04, MAT.color('#6a4a2a', 0.8), x, 0.765 + hh, z, g, 6); }
  for (let i = 0; i < 4; i++) { const bk = box(0.24, 0.05, 0.17, MAT.color(['#a83a3a', '#2a5a8a', '#3a7a4a', '#c8a03a'][i], 0.8), 0.45, 0.765 + i * 0.05, 0.18, g); bk.rotation.y = (h1(i + seed) - 0.5) * 0.5; }
  const bowl = new THREE.Mesh(new THREE.SphereGeometry(0.12, 14, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), MAT.color('#f2f0e8', 0.4)); bowl.position.set(-0.35, 0.89, 0.2); g.add(bowl);
  cyl(0.025, 0.025, 0.12, MAT.color('#f4f0e0', 0.6), 0.2, 0.765, -0.22, g, 8); const fl = new THREE.Mesh(new THREE.SphereGeometry(0.018, 6, 4), MAT.glow('#ffcc66', 3)); fl.position.set(0.2, 0.905, -0.22); g.add(fl);
  for (let i = 0; i < 3; i++) { const p = box(0.2, 0.004, 0.27, MAT.color('#f4f0e4', 0.9), -0.05 + i * 0.05, 0.768 + i * 0.004, -0.05, g); p.rotation.y = i * 0.25; }
  return g;
}
export function sangkar(col = '#c8a46a') {
  const g = G(), m = MAT.color(col, 0.7); cyl(0.2, 0.2, 0.03, m, 0, 0, 0, g, 16);
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; const bar = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.005, 3, 12, Math.PI), m); bar.rotation.set(0, a, 0); bar.position.y = 0.03; bar.scale.set(1, 1.6, 1); g.add(bar); }
  const hook = new THREE.Mesh(new THREE.TorusGeometry(0.04, 0.008, 4, 10), m); hook.position.y = 0.38; g.add(hook);
  const bird = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 6), MAT.color('#f2d24a', 0.6)); bird.scale.set(1.3, 1, 1); bird.position.set(0, 0.14, 0); g.add(bird);
  return g;
}
export function keranjang(col = '#b8925a') { const g = G(); const b = cyl(0.26, 0.2, 0.26, MAT.fabric(col, 'check', '#8a6a3a', 3, 1), 0, 0, 0, g, 16); for (let i = 0; i < 6; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), MAT.color(['#e8823a', '#e8c84a', '#6aa83a'][i % 3], 0.7)); s.position.set((h1(i) - 0.5) * 0.25, 0.27, (h1(i * 3) - 0.5) * 0.25); g.add(s); } return g; }
export function papan(text, { w = 1.6, h = 0.45, bg = '#f2ecd8', fg = '#2a2622', posts = true, font = 'bold 54px Georgia, serif' } = {}) {
  const g = G(), wd = MAT.wood('#5a3a22', 1, 1, 3);
  const bd = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.05), [wd, wd, wd, wd, new THREE.MeshStandardMaterial({ map: L5.board(text, { w: 512, h: Math.round(512 * h / w), bg, fg, font }), roughness: 0.7 }), wd]); bd.position.y = posts ? 1.6 : 0; bd.castShadow = true; g.add(bd);
  if (posts) for (const x of [-w / 2 + 0.08, w / 2 - 0.08]) box(0.06, 1.6 + h / 2, 0.06, wd, x, 0, -0.04, g);
  else { g.userData.sign = true; bd.castShadow = false; }   // floating story sign: the runtime keeps it inside the frame (signFit)
  return g;
}
export function kite(col = '#e83a3a', col2 = '#f2d24a', seed = 1) {
  const g = G(), k = P.layang(col, col2); g.add(k); if (k.userData.line) g.add(k.userData.line);
  g.userData.tick = (t) => { const a = new THREE.Vector3(0, 0, 0); k.userData.fly(t + seed * 3.7, a); k.position.y += 6 + seed % 3 * 3; };
  return g;
}
export function rakBotol(seed = 1) { const g = G(), wd = MAT.wood('#6a4428', 1, 1, 3); for (let r = 0; r < 3; r++) { box(1.6, 0.04, 0.3, wd, 0, r * 0.42, 0, g); for (let i = 0; i < 9; i++) { const col = ['#8ac8e8', '#e8a0b8', '#a8e8a0', '#f2d28a', '#c8a8f0', '#d8c8a8'][(i + r + seed) % 6]; cyl(0.04, 0.045, 0.16 + h1(i + r * 9) * 0.12, MAT.glass(col), -0.7 + i * 0.175, r * 0.42 + 0.04, 0, g, 8); } } return g; }
