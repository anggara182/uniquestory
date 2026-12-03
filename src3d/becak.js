// src3d/becak.js — Jakarta pedicabs and friends. Front of every vehicle = local +x.
//   becak(col, seed)          detailed becak: passenger box with painted panels, folding hood, 2 front wheels, rear wheel, saddle
//                             .userData.driver = [x,y,z] (saddle), .userData.seat = [x,y,z] (passenger), .userData.spin(t)
//   bajaj(col)                orange 3-wheeler
//   pile({ n, w, d, h, seed, rust }) instanced heap of simplified becaks (depot, truck bed, barge, reef)
//   wreck(seed)               a rusty becak on the seabed overgrown with coral
import * as THREE from 'three';
import { MAT, box, cyl } from './kit.js';

const G = () => new THREE.Group();
const h1 = (n) => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
const ctex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
const panels = new Map();
/** side panel painting: mountain + rice field / flowers, the classic becak art */
const panelTex = (col, seed) => { const key = col + seed % 4; if (panels.has(key)) return panels.get(key); const t = ctex(256, 160, (c, W, H) => {
  c.fillStyle = col; c.fillRect(0, 0, W, H); c.fillStyle = '#f4f0e0'; c.fillRect(14, 14, W - 28, H - 28);
  const s = seed % 4; const g = c.createLinearGradient(0, 14, 0, H - 14); g.addColorStop(0, ['#7ac8f0', '#f2a05a', '#9ad8f0', '#f8d890'][s]); g.addColorStop(1, '#f8f0d8'); c.fillStyle = g; c.fillRect(18, 18, W - 36, H - 36);
  if (s !== 2) { c.fillStyle = '#4a7a5a'; c.beginPath(); c.moveTo(18, 110); c.lineTo(90, 40); c.lineTo(150, 100); c.lineTo(190, 60); c.lineTo(W - 18, 110); c.closePath(); c.fill(); c.fillStyle = '#f8f8f0'; c.beginPath(); c.moveTo(80, 50); c.lineTo(90, 40); c.lineTo(100, 50); c.closePath(); c.fill(); c.fillStyle = '#6aa83a'; c.fillRect(18, 110, W - 36, H - 128); c.fillStyle = '#f2d24a'; c.beginPath(); c.arc(200, 48, 14, 0, 6.3); c.fill(); }
  else { for (let i = 0; i < 7; i++) { const x = 40 + i * 30, y = 80 + Math.sin(i) * 20; c.fillStyle = ['#e83a5a', '#f2d24a', '#e8823a'][i % 3]; for (let p = 0; p < 5; p++) { c.beginPath(); c.arc(x + Math.cos(p * 1.26) * 8, y + Math.sin(p * 1.26) * 8, 7, 0, 6.3); c.fill(); } c.fillStyle = '#3a8a3a'; c.fillRect(x - 1, y + 10, 3, 30); } }
  c.strokeStyle = '#2a2a30'; c.lineWidth = 3; c.strokeRect(18, 18, W - 36, H - 36); }); panels.set(key, t); return t; };

export function becak(col = '#2a6ab8', seed = 1, { hood = 0.75 } = {}) {
  const g = G(), body = MAT.color(col, 0.35, 0.1), frame = MAT.color('#2a2a30', 0.4, 0.6), chrome = MAT.color('#c8ccd2', 0.25, 0.9), tyre = MAT.color('#1a1a1e', 0.8), seat = MAT.color(['#c8323a', '#2a2a30', '#3a6a3a', '#7a3a2a'][seed % 4], 0.6);
  // passenger box (front)
  box(0.85, 0.12, 1.0, body, 0.35, 0.42, 0, g);                          // floor
  box(0.55, 0.14, 0.92, seat, 0.32, 0.62, 0, g);                         // cushion
  box(0.1, 0.55, 0.96, body, 0.0, 0.62, 0, g);                           // backrest
  box(0.12, 0.08, 1.0, chrome, 0.78, 0.45, 0, g);                        // front bumper/footrest
  const pm = new THREE.MeshStandardMaterial({ map: panelTex(col, seed), roughness: 0.5 });
  for (const sz of [-0.5, 0.5]) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.42, 0.03), pm); p.position.set(0.38, 0.72, sz); p.castShadow = true; g.add(p); box(0.06, 0.32, 0.06, chrome, 0.72, 0.62, sz * 0.94, g); }   // painted side panels + armrest posts
  // folding hood (half cylinder, rear-hinged)
  const hm = new THREE.MeshStandardMaterial({ color: ['#2a6a3a', '#c8323a', '#2a3a7a', '#e8823a'][(seed + 1) % 4], roughness: 0.8, side: THREE.DoubleSide });
  const hd = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 1.02, 14, 1, true, 0, Math.PI * hood), hm); hd.rotation.x = Math.PI / 2; hd.rotation.z = Math.PI / 2; hd.position.set(0.05, 1.05, 0); hd.castShadow = true; g.add(hd);
  const valance = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.12), MAT.color('#f2d24a', 0.6)); valance.material.side = THREE.DoubleSide; valance.rotation.y = Math.PI / 2; valance.position.set(0.05 + Math.cos(Math.PI * hood) * -0.5 * -1, 1.05 + Math.sin(Math.PI * hood) * 0.5, 0); g.add(valance);
  // wheels: two at the front sides, one at the rear under the saddle
  const wheels = []; const wheel = (x, z, r) => { const w = new THREE.Group(); const t = new THREE.Mesh(new THREE.TorusGeometry(r, 0.03, 6, 22), tyre); w.add(t); for (let k = 0; k < 8; k++) { const sp = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, r * 2, 4), chrome); sp.rotation.z = k * Math.PI / 8; w.add(sp); } cyl(0.04, 0.04, 0.06, chrome, 0, -0.03, 0, w, 8).rotation.x = Math.PI / 2; w.position.set(x, r, z); g.add(w); wheels.push(w); return w; };
  wheel(0.4, -0.58, 0.33); wheel(0.4, 0.58, 0.33); wheel(-1.0, 0, 0.33);
  cyl(0.02, 0.02, 1.2, chrome, 0.4, 0.33, -0.6, g, 6).rotation.x = Math.PI / 2;                       // front axle
  // frame from the box to the rear fork, saddle, handlebar (on the backrest)
  const bar = (a, b) => { const v = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), L = v.length(); const m = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, L, 6), frame); m.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), v.normalize()); m.castShadow = true; g.add(m); };
  bar([-0.05, 0.45, 0], [-1.0, 0.33, 0]); bar([-0.05, 0.85, 0], [-0.85, 0.95, 0]); bar([-0.85, 0.95, 0], [-1.0, 0.33, 0]); bar([-0.6, 0.5, 0], [-0.78, 0.92, 0]);
  box(0.26, 0.06, 0.16, MAT.color('#2a2a30', 0.6), -0.85, 0.98, 0, g);                              // saddle
  bar([-0.05, 1.1, -0.3], [-0.05, 1.1, 0.3]);                                                          // push bar behind the hood
  for (const sz of [-1, 1]) { const pd = box(0.12, 0.03, 0.06, frame, -0.62, 0.28 + sz * 0.08, sz * 0.12, g); }   // pedals
  g.userData.driver = [-0.85, 1.0, 0]; g.userData.seat = [0.32, 0.66, 0];
  g.userData.spin = (t) => { for (const w of wheels) w.rotation.z = -t * 3; };
  return g;
}

export function bajaj(col = '#e8603a') {
  const g = G(), m = MAT.color(col, 0.35, 0.1), dk = MAT.color('#1a1a1e', 0.8), gl = MAT.color('#2a3a4a', 0.1, 0.4);
  box(1.9, 0.7, 1.15, m, 0, 0.3, 0, g); const cab = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 1.12, 14, 1, false, 0, Math.PI), m); cab.rotation.x = Math.PI / 2; cab.rotation.z = -Math.PI / 2; cab.scale.set(1, 1, 1.4); cab.position.set(0.2, 1.0, 0); cab.castShadow = true; g.add(cab);
  box(0.04, 0.42, 0.9, gl, 0.98, 0.95, 0, g); box(0.5, 0.1, 1.17, MAT.color('#2a2a30', 0.6), -0.7, 1.55, 0, g);
  for (const [x, z] of [[0.75, 0], [-0.6, -0.5], [-0.6, 0.5]]) { const w = cyl(0.22, 0.22, 0.14, dk, 0, 0, 0, g, 12); w.rotation.x = Math.PI / 2; w.position.set(x, 0.22, z); }
  box(0.1, 0.1, 0.1, MAT.glow('#fff2c0', 0.6), 1.0, 0.55, 0, g);
  return g;
}

/** instanced heap of simplified becaks (box + hood + 3 wheels). rust: 0..1 darkens and browns the colours */
export function pile({ n = 60, w = 8, d = 6, h = 3, seed = 1, rust = 0, cols = ['#2a6ab8', '#c8323a', '#2a8a4a', '#e8b83a', '#3a3a8a', '#e8823a'], flat = false } = {}) {
  const g = G(), o = new THREE.Object3D(), c = new THREE.Color(), rc = new THREE.Color('#6a4a2a');
  const parts = [new THREE.InstancedMesh(new THREE.BoxGeometry(0.9, 0.55, 1.0), MAT.color('#ffffff', 0.5, 0.1), n), new THREE.InstancedMesh(new THREE.CylinderGeometry(0.48, 0.48, 1.0, 10, 1, true, 0, Math.PI * 0.75), new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.8, side: THREE.DoubleSide }), n), new THREE.InstancedMesh(new THREE.TorusGeometry(0.32, 0.06, 6, 16), MAT.color('#ffffff', 0.7, 0.3), n * 3), new THREE.InstancedMesh(new THREE.BoxGeometry(1.0, 0.05, 0.05), MAT.color('#ffffff', 0.5, 0.5), n)];
  const M = new THREE.Matrix4(), L = new THREE.Matrix4();
  for (let i = 0; i < n; i++) {
    const layer = flat ? 0 : Math.floor(h1(i * 7.1 + seed) * h1(i * 1.3) * (h / 0.6)), cx = (h1(i * 3.3 + seed) - 0.5) * w * (1 - layer * 0.12), cz = (h1(i * 5.9 + seed) - 0.5) * d * (1 - layer * 0.12);
    o.position.set(cx, 0.45 + layer * 0.55, cz); o.rotation.set((h1(i * 2 + seed) - 0.5) * (flat ? 0.5 : 1.6), h1(i * 9 + seed) * 6.3, (h1(i * 4 + seed) - 0.5) * (flat ? 0.4 : 1.6)); o.scale.setScalar(1); o.updateMatrix(); M.copy(o.matrix);
    const base = c.set(cols[i % cols.length]).lerp(rc, rust * (0.6 + h1(i) * 0.4)).clone(); if (rust) base.multiplyScalar(1 - rust * 0.35);
    L.makeTranslation(0.2, 0.2, 0); parts[0].setMatrixAt(i, new THREE.Matrix4().multiplyMatrices(M, L)); parts[0].setColorAt(i, base);
    L.makeRotationFromEuler(new THREE.Euler(Math.PI / 2, 0, Math.PI / 2)).setPosition(0, 0.6, 0); parts[1].setMatrixAt(i, new THREE.Matrix4().multiplyMatrices(M, L)); parts[1].setColorAt(i, c.set(['#2a6a3a', '#c8323a', '#2a3a7a', '#e8823a'][(i + 1) % 4]).lerp(rc, rust * 0.8));
    [[0.35, -0.1, -0.58], [0.35, -0.1, 0.58], [-0.95, -0.1, 0]].forEach((p, k) => { L.makeTranslation(p[0], p[1], p[2]); parts[2].setMatrixAt(i * 3 + k, new THREE.Matrix4().multiplyMatrices(M, L)); parts[2].setColorAt(i * 3 + k, c.set('#1e1e22').lerp(rc, rust)); });
    L.makeTranslation(-0.6, 0.15, 0); parts[3].setMatrixAt(i, new THREE.Matrix4().multiplyMatrices(M, L)); parts[3].setColorAt(i, c.set('#2a2a30').lerp(rc, rust));
  }
  for (const p of parts) { p.instanceMatrix.needsUpdate = true; if (p.instanceColor) p.instanceColor.needsUpdate = true; p.castShadow = true; p.receiveShadow = true; g.add(p); }
  return g;
}

/** rusty becak on the seabed, overgrown with coral heads, sponges and sea fans */
export function wreck(seed = 1, { clean = false } = {}) {
  const g = G(), b = becak(['#2a6ab8', '#c8323a', '#2a8a4a', '#e8b83a'][seed % 4], seed, { hood: 0.45 });
  b.traverse((m) => { if (m.isMesh) { const mm = m.material.clone(); if (mm.color) mm.color.lerp(new THREE.Color('#5a4a32'), 0.55).multiplyScalar(0.8); if (mm.map) mm.color = new THREE.Color('#8a8a6a'); mm.roughness = 1; mm.metalness = 0; m.material = mm; } });
  b.rotation.set((h1(seed) - 0.5) * 0.5, 0, (h1(seed * 3) - 0.5) * 0.6); b.position.y = -0.1; g.add(b);
  const cols = ['#e86a5a', '#f2a03a', '#d84a8a', '#8a5ad8', '#4ac8a8', '#f2d24a', '#e8e0d0', '#5ab85a'];
  for (let i = 0; i < (clean ? 7 : 16); i++) { const s = (0.08 + h1(i + seed * 9) * 0.2) * (clean ? 0.6 : 1); const m = new THREE.Mesh(new THREE.IcosahedronGeometry(s, 1), MAT.color(cols[(i + seed) % 8], 0.8)); m.scale.y = 0.7; m.position.set(-1.0 + h1(i * 3 + seed) * 1.9, 0.3 + h1(i * 5 + seed) * 0.9, (h1(i * 7 + seed) - 0.5) * 1.0); g.add(m); }
  for (let i = 0; i < (clean ? 1 : 6); i++) { const f = new THREE.Mesh(new THREE.CircleGeometry(0.25 + h1(i + seed) * 0.2, 10), new THREE.MeshStandardMaterial({ color: cols[(i * 3 + seed) % 8], side: THREE.DoubleSide, roughness: 0.9 })); f.position.set(clean ? -1.15 : -0.8 + i * 0.3, 0.9 + h1(i) * 0.3, clean ? -0.3 : (h1(i * 2 + seed) - 0.5) * 0.9); f.rotation.y = h1(i * 11 + seed) * 3; g.add(f); }   // sea fans
  for (let i = 0; i < (clean ? 3 : 8); i++) { const s = cyl(0.05, 0.09, (0.3 + h1(i + seed) * 0.4) * (clean ? 0.6 : 1), MAT.color(cols[(i + 4) % 8], 0.8), -0.9 + h1(i * 13 + seed) * 1.8, 0.4, (h1(i * 17 + seed) - 0.5) * 1.0, g, 6); }   // tube sponges
  return g;
}
