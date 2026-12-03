// src3d/tempe.js — home tempe industry props: brick stove with a steaming drum, soaking barrels, bamboo trays of beans,
// racks of wrapped tempe, "U.S. SOYBEANS" sacks, wrapping table with banana leaves, a tempe block, an open shed,
// a gorengan cart with a wok of frying tempe, a pickup loaded with sacks.
import * as THREE from 'three';
import { MAT, box, cyl, rng } from './kit.js';
import * as Q from './props2.js';

const G = () => new THREE.Group();
const ctex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
const h1 = (n) => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
let _beans = null, _tempe = null, _sack = null, _leaf = null;
const beansTex = () => _beans || (_beans = ctex(256, 256, (c, W, H) => { c.fillStyle = '#c89a4a'; c.fillRect(0, 0, W, H); for (let i = 0; i < 700; i++) { const x = h1(i) * W, y = h1(i * 3.7) * H, r = 6 + h1(i * 9.1) * 3; const g = c.createRadialGradient(x - 2, y - 2, 1, x, y, r); g.addColorStop(0, '#f8e2a8'); g.addColorStop(0.7, '#e2bc6e'); g.addColorStop(1, '#a87a34'); c.fillStyle = g; c.beginPath(); c.ellipse(x, y, r, r * 0.82, h1(i * 5) * 3, 0, Math.PI * 2); c.fill(); } }));
const tempeTex = () => _tempe || (_tempe = ctex(256, 256, (c, W, H) => { c.fillStyle = '#f4f0e4'; c.fillRect(0, 0, W, H); for (let i = 0; i < 160; i++) { const x = h1(i * 1.3) * W, y = h1(i * 4.1) * H, r = 7 + h1(i * 2.2) * 4; c.fillStyle = `rgba(${200 + h1(i) * 30 | 0},${160 + h1(i * 2) * 30 | 0},90,.75)`; c.beginPath(); c.ellipse(x, y, r, r * 0.8, h1(i) * 3, 0, Math.PI * 2); c.fill(); } c.fillStyle = 'rgba(255,255,255,.55)'; for (let i = 0; i < 2600; i++) c.fillRect(h1(i * 7.7) * W, h1(i * 3.3) * H, 2, 1); }));
const sackTex = () => _sack || (_sack = ctex(256, 256, (c, W, H) => { c.fillStyle = '#ece4d0'; c.fillRect(0, 0, W, H); c.strokeStyle = 'rgba(120,100,70,.18)'; for (let y = 0; y < H; y += 4) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
  c.fillStyle = '#1e3a7a'; c.font = 'bold 40px Arial'; c.textAlign = 'center'; c.fillText('U.S.', W / 2, 92); c.fillText('SOYBEANS', W / 2, 138); c.fillStyle = '#c8202a'; c.fillRect(40, 156, W - 80, 10); c.fillStyle = '#1e3a7a'; c.font = 'bold 22px Arial'; c.fillText('50 KG · GRADE 1', W / 2, 196); }));
const leafTex = () => _leaf || (_leaf = ctex(128, 256, (c, W, H) => { c.fillStyle = '#3f8a34'; c.fillRect(0, 0, W, H); c.strokeStyle = '#7ab85a'; c.lineWidth = 4; c.beginPath(); c.moveTo(W / 2, 0); c.lineTo(W / 2, H); c.stroke(); c.lineWidth = 1.5; for (let y = 0; y < H; y += 9) { c.beginPath(); c.moveTo(W / 2, y); c.lineTo(0, y + 18); c.moveTo(W / 2, y); c.lineTo(W, y + 18); c.stroke(); } }));
export const MATS = { beans: () => new THREE.MeshStandardMaterial({ map: beansTex(), roughness: 0.6 }), tempe: () => new THREE.MeshStandardMaterial({ map: tempeTex(), roughness: 0.9 }) };

/** brick stove with a steel drum on top; .userData.fire / .steam = local points for particles */
export function tungku(withDrum = true) {
  const g = G(), br = MAT.color('#9a4a2e', 0.9), dk = MAT.color('#2a1a14', 1);
  box(1.3, 0.75, 1.3, br, 0, 0, 0, g); box(0.5, 0.36, 0.06, dk, 0, 0.08, 0.64, g);
  const fire = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.28), MAT.glow('#ff8a2a', 2.5)); fire.position.set(0, 0.24, 0.672); g.add(fire);
  for (let i = 0; i < 4; i++) { const l = cyl(0.04, 0.04, 0.7, MAT.wood('#6a4428', 1, 1, 2), -0.2 + i * 0.13, 0.12, 0.95, g, 6); l.rotation.x = Math.PI / 2; }
  if (withDrum) { const st = MAT.color('#9aa0a8', 0.35, 0.8); cyl(0.44, 0.44, 0.9, st, 0, 0.75, 0, g, 20); cyl(0.46, 0.46, 0.04, MAT.color('#7a8088', 0.3, 0.8), 0, 1.65, 0, g, 20); const lid = cyl(0.47, 0.47, 0.03, MAT.color('#b8bec6', 0.3, 0.8), 0.12, 1.68, 0.05, g, 20); lid.rotation.z = 0.08; }
  else { const pot = new THREE.Mesh(new THREE.SphereGeometry(0.5, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.62), MAT.color('#8a4a2a', 0.85)); pot.rotation.x = Math.PI; pot.position.y = 1.15; pot.castShadow = true; g.add(pot); }
  g.userData.fire = [0, 0.3, 0.75]; g.userData.steam = [0, 1.75, 0];
  return g;
}
/** soaking barrel (blue plastic) with soybeans in water */
export function tong(col = '#2a6ac8') { const g = G(); cyl(0.32, 0.29, 0.85, MAT.color(col, 0.4), 0, 0, 0, g, 18); for (const y of [0.25, 0.6]) cyl(0.335, 0.335, 0.04, MAT.color(col, 0.35), 0, y, 0, g, 18);
  const top = new THREE.Mesh(new THREE.CircleGeometry(0.3, 18), MATS.beans()); top.rotation.x = -Math.PI / 2; top.position.y = 0.8; g.add(top);
  const w = new THREE.Mesh(new THREE.CircleGeometry(0.3, 18), new THREE.MeshStandardMaterial({ color: '#c8d8c8', transparent: true, opacity: 0.35, roughness: 0.05 })); w.rotation.x = -Math.PI / 2; w.position.y = 0.82; g.add(w); return g; }
/** round bamboo tray (tampah) with beans spread on it */
export function tampah(r = 0.45, beans = true) { const g = G(); const t = cyl(r, r * 0.96, 0.05, MAT.color('#c9a462', 0.8), 0, 0, 0, g, 22); const rim = new THREE.Mesh(new THREE.TorusGeometry(r, 0.025, 6, 24), MAT.color('#a8823a', 0.8)); rim.rotation.x = Math.PI / 2; rim.position.y = 0.05; g.add(rim);
  if (beans) { const b = new THREE.Mesh(new THREE.CircleGeometry(r * 0.92, 22), MATS.beans()); b.rotation.x = -Math.PI / 2; b.position.y = 0.056; g.add(b); } return g; }
/** shelving rack of wrapped tempe (leaf-green and plastic-white packs), instanced */
export function rak(w = 1.8, h = 2.0, d = 0.55, seed = 1) {
  const g = G(), wm = MAT.wood('#8a6a44', 1, 1, 3); for (const x of [-w / 2, w / 2]) for (const z of [-d / 2, d / 2]) box(0.05, h, 0.05, wm, x, 0, z, g);
  const n = 5, packs = []; for (let s = 0; s < n; s++) { const y = 0.2 + s * (h - 0.3) / (n - 1); const sl = box(w, 0.025, d, MAT.color('#b89a6a', 0.9), 0, y, 0, g); for (let i = 0; i < 8; i++) for (let j = 0; j < 2; j++) packs.push([-w / 2 + 0.13 + i * (w - 0.2) / 7.6, y + 0.04, -d / 4 + j * d / 2, (s + i + j + seed) % 3]); }
  const geo = new THREE.BoxGeometry(0.19, 0.06, 0.13); const mats = [new THREE.MeshStandardMaterial({ map: leafTex(), roughness: 0.7 }), new THREE.MeshStandardMaterial({ color: '#eef0f0', roughness: 0.2, transparent: true, opacity: 0.92 }), new THREE.MeshStandardMaterial({ map: leafTex(), color: '#c8d890', roughness: 0.7 })];
  for (let m = 0; m < 3; m++) { const list = packs.filter((p) => p[3] === m); const im = new THREE.InstancedMesh(geo, mats[m], list.length); const o = new THREE.Object3D(); list.forEach((p, i) => { o.position.set(p[0], p[1] + 0.03, p[2]); o.rotation.y = (h1(i + m * 50) - 0.5) * 0.3; o.updateMatrix(); im.setMatrixAt(i, o.matrix); }); im.castShadow = true; g.add(im); }
  return g;
}
/** stack of sacks with the U.S. SOYBEANS print */
export function karung(n = 8, seed = 1) { const g = G(), m = new THREE.MeshStandardMaterial({ map: sackTex(), roughness: 0.95 }); let i = 0;
  for (let l = 0; l < 3; l++) for (let c = 0; c < Math.max(1, Math.ceil(n / 3) - l); c++) { if (i++ >= n) break; const s = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.28, 0.9, 1, 1, 1), m); s.position.set(-0.35 * (Math.ceil(n / 3) - l - 1) + c * 0.7, 0.15 + l * 0.27, (h1(i + seed) - 0.5) * 0.08); s.rotation.y = (h1(i * 3 + seed) - 0.5) * 0.18; s.castShadow = true; g.add(s); }
  return g; }
/** a tempe block (fermented), optionally sliced */
export function blok(w = 0.24, h = 0.05, d = 0.16) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), MATS.tempe()); m.castShadow = true; return m; }
/** wrapping table: leaf stack, bowl of beans, wrapped packs */
export function meja(seed = 1) {
  const g = G(), wm = MAT.wood('#9a7044', 1, 1, 3); box(1.8, 0.05, 0.8, wm, 0, 0.72, 0, g); for (const x of [-0.82, 0.82]) for (const z of [-0.34, 0.34]) box(0.05, 0.72, 0.05, wm, x, 0, z, g);
  const lm = new THREE.MeshStandardMaterial({ map: leafTex(), roughness: 0.7, side: THREE.DoubleSide }); for (let i = 0; i < 8; i++) { const l = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.5), lm); l.rotation.x = -Math.PI / 2; l.rotation.z = (h1(i + seed) - 0.5) * 0.6; l.position.set(-0.6, 0.755 + i * 0.006, 0.05); g.add(l); }
  const b = tampah(0.26); b.position.set(0, 0.75, 0); g.add(b);
  for (let i = 0; i < 9; i++) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.06, 0.13), lm); p.position.set(0.45 + (i % 3) * 0.2, 0.78 + Math.floor(i / 3) * 0.062, -0.15 + (i % 2) * 0.05); p.castShadow = true; g.add(p); }
  return g;
}
/** open shed: 4 posts + a sloped corrugated roof */
export function shed(w = 6, d = 8, h = 2.8, col = '#8a8e94') {
  const g = G(), pm = MAT.wood('#6a4a2e', 1, 1, 3); for (const x of [-w / 2, w / 2]) for (const z of [-d / 2, 0, d / 2]) cyl(0.07, 0.07, h + (x < 0 ? 0.5 : 0), pm, x, 0, z, g, 6);
  const tex = ctex(64, 256, (c, W, H) => { for (let x = 0; x < W; x += 8) { const gg = c.createLinearGradient(x, 0, x + 8, 0); gg.addColorStop(0, '#6a6e74'); gg.addColorStop(0.5, '#c8ccd2'); gg.addColorStop(1, '#6a6e74'); c.fillStyle = gg; c.fillRect(x, 0, 8, H); } c.fillStyle = 'rgba(150,70,30,.35)'; for (let i = 0; i < 40; i++) c.fillRect(h1(i) * W, h1(i * 3) * H, 6, 14); });
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(d * 2, 1);
  const roof = new THREE.Mesh(new THREE.BoxGeometry(w + 0.8, 0.04, d + 0.8), new THREE.MeshStandardMaterial({ map: tex, color: col, roughness: 0.5, metalness: 0.4 })); roof.position.y = h + 0.25; roof.rotation.z = Math.atan2(0.5, w); roof.castShadow = true; roof.receiveShadow = true; g.add(roof);
  return g;
}
/** gorengan cart with a wok of frying tempe; .userData.wok = local point (steam/oil particles) */
export function gorengan() { const g = Q.gerobak('#e8b83a', 'GORENGAN'); const wok = new THREE.Mesh(new THREE.SphereGeometry(0.34, 18, 8, 0, Math.PI * 2, Math.PI * 0.62, Math.PI * 0.38), MAT.color('#2a2a2e', 0.4, 0.6)); wok.position.set(0.35, 1.68, 0); g.add(wok);
  const oil = new THREE.Mesh(new THREE.CircleGeometry(0.27, 18), new THREE.MeshStandardMaterial({ color: '#c88a2a', roughness: 0.1, metalness: 0.2, emissive: '#5a2a00', emissiveIntensity: 0.3 })); oil.rotation.x = -Math.PI / 2; oil.position.set(0.35, 1.5, 0); g.add(oil);
  for (let i = 0; i < 5; i++) { const b = blok(0.14, 0.03, 0.09); b.material = new THREE.MeshStandardMaterial({ map: tempeTex(), color: '#e8a850', roughness: 0.6 }); b.position.set(0.25 + (i % 3) * 0.08, 1.52, -0.1 + Math.floor(i / 3) * 0.12); b.rotation.y = i; g.add(b); }
  const tray = box(0.5, 0.03, 0.34, MAT.color('#e8e8ea', 0.3, 0.6), -0.4, 1.4, 0, g); for (let i = 0; i < 8; i++) { const b = blok(0.13, 0.03, 0.09); b.material = new THREE.MeshStandardMaterial({ map: tempeTex(), color: '#d8963a', roughness: 0.6 }); b.position.set(-0.58 + (i % 4) * 0.12, 1.45 + Math.floor(i / 4) * 0.03, -0.07 + Math.floor(i / 4) * 0.12); b.rotation.y = (i % 2) * 0.3; g.add(b); }
  g.userData.wok = [0.35, 1.55, 0]; return g; }
/** pickup truck (small truck) loaded with soybean sacks */
export function pikap() { const g = Q.truk('#e8e8ea', 'kayu', 4); g.children.filter((c) => c.geometry && c.geometry.type === 'CylinderGeometry' && c.scale.z < 0.6).forEach((c) => { c.visible = false; }); const k = karung(9, 3); k.position.set(-1.6, 1.2, -0.4); g.add(k); const k2 = karung(6, 7); k2.position.set(-1.6, 1.2, 0.5); g.add(k2); return g; }
