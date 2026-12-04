// src3d/minggu.js — props for the week-of-content batch (Dec 2026): mi instan, kata OK, lagu ulang tahun, Indonesia Raya,
// plastik gelembung, emas Monas, bawang, kantong jeans, pisang radioaktif. Every prop stands on y = 0 and faces +z.
// Personified props take googly eyes via userData.set({ look, brow, eyes }). Spawn with W.prop(key, (L) => L.MG.xxx(), …).
import * as THREE from 'three';
import { MAT, box, cyl, tint } from './kit.js';

const G = () => new THREE.Group();
const mesh = (geo, mat) => { const m = new THREE.Mesh(geo, mat); m.castShadow = true; m.receiveShadow = true; return m; };
const h1 = (n) => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
const ctex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
const std = (o) => new THREE.MeshStandardMaterial({ roughness: 0.6, ...o });
const lines = (c, txt, x, y, lh) => String(txt).split('|').forEach((s, i) => c.fillText(s, x, y + i * lh));

/** googly eyes + brows on a prop: pos [x, y, z] of the eye pair centre, r eye radius, gap between eyes */
function eyes(g, [x, y, z], r = 0.12, gap = 0.34) {
  const wm = MAT.color('#ffffff', 0.3), bm = MAT.color('#141418', 0.3), parts = [];
  for (const s of [-1, 1]) {
    const e = mesh(new THREE.SphereGeometry(r, 18, 12), wm); e.scale.z = 0.5; e.position.set(x + s * gap / 2, y, z); g.add(e);
    const p = mesh(new THREE.SphereGeometry(r * 0.5, 14, 10), bm); p.scale.z = 0.4; p.position.set(x + s * gap / 2, y, z + r * 0.45); g.add(p);
    const lid = mesh(new THREE.SphereGeometry(r * 1.04, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2), MAT.color('#2a2020', 0.6)); lid.scale.z = 0.55; lid.position.set(x + s * gap / 2, y, z); lid.scale.y = 0.001; g.add(lid);
    const br = box(r * 1.6, r * 0.28, r * 0.3, bm, 0, 0, 0); br.position.set(x + s * gap / 2, y + r * 1.35, z + r * 0.3); g.add(br);
    parts.push({ s, p, lid, br });
  }
  return ({ look = 0, brow = 0, eyes: shut = 0, up = 0 } = {}) => { for (const { s, p, lid, br } of parts) {
    p.position.x = x + s * gap / 2 + look * r * 0.4; p.position.y = y + up * r * 0.35; lid.scale.y = Math.max(0.001, shut);
    br.rotation.z = -s * brow * 0.45; br.position.y = y + r * (1.35 + Math.max(0, brow) * 0.3); } };
}

// --------------------------------------------------------------------------------------------- mi instan
/** instant-noodle packet (portrait), label with '|' line breaks */
export function bungkusMi(label = 'CHICKEN|RAMEN', { col = '#e8a02a', ink = '#a81a1a', w = 0.5, h = 0.66, face = false } = {}) {
  const g = G(), t = ctex(256, 340, (c, W, H) => { const gr = c.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, tint(col, 0.25)); gr.addColorStop(1, col); c.fillStyle = gr; c.fillRect(0, 0, W, H);
    c.fillStyle = '#fff6e0'; c.beginPath(); c.ellipse(W / 2, H * 0.66, 92, 62, 0, 0, 7); c.fill(); c.fillStyle = '#f2c85a'; for (let i = 0; i < 16; i++) { c.strokeStyle = '#d8a83a'; c.lineWidth = 5; c.beginPath(); c.arc(W / 2 - 60 + (i % 8) * 17, H * 0.64 + (i > 7 ? 14 : 0), 10, 0, 3.2); c.stroke(); }
    c.fillStyle = ink; c.font = 'bold 44px Arial'; c.textAlign = 'center'; lines(c, label, W / 2, 62, 46); c.fillStyle = '#ffffff'; c.font = 'bold 22px Arial'; c.fillText('INSTAN', W / 2, H - 22); });
  const mt = std({ map: t, roughness: 0.35, metalness: 0.1 }), side = MAT.color(tint(col, -0.1), 0.4);
  const b = mesh(new THREE.BoxGeometry(w, h, 0.07), [side, side, side, side, mt, mt]); b.position.y = h / 2; g.add(b);
  for (const y of [0.012, h - 0.012]) box(w * 1.02, 0.025, 0.05, MAT.color(tint(col, -0.2), 0.5), 0, y - 0.012, 0, g);
  if (face) g.userData.set = eyes(g, [0, h * 0.42, 0.06], 0.07, 0.2);
  return g;
}
/** bowl of noodles with an egg (steam: story fx) */
export function mangkok({ col = '#e84a3a' } = {}) {
  const g = G(), pts = []; for (let i = 0; i <= 10; i++) { const a = i / 10; pts.push(new THREE.Vector2(0.06 + Math.sin(a * 1.45) * 0.24, a * 0.2)); }
  const bowl = mesh(new THREE.LatheGeometry(pts, 28), std({ color: '#f4f2ea', side: THREE.DoubleSide, roughness: 0.25 })); g.add(bowl);
  const band = mesh(new THREE.CylinderGeometry(0.297, 0.29, 0.03, 28, 1, true), std({ color: col, side: THREE.DoubleSide })); band.position.y = 0.17; g.add(band);
  const soup = mesh(new THREE.CircleGeometry(0.27, 28), std({ color: '#d89a4a', roughness: 0.15 })); soup.rotation.x = -Math.PI / 2; soup.position.y = 0.165; g.add(soup);
  const nm = std({ color: '#f2d27a', roughness: 0.5 }); for (let i = 0; i < 14; i++) { const n = mesh(new THREE.TorusGeometry(0.05 + h1(i) * 0.05, 0.012, 6, 14, 4), nm); n.rotation.set(-Math.PI / 2, 0, h1(i * 3) * 6); n.position.set((h1(i * 5) - 0.5) * 0.3, 0.175, (h1(i * 7) - 0.5) * 0.3); g.add(n); }
  const egg = mesh(new THREE.SphereGeometry(0.06, 14, 8), std({ color: '#ffffff' })); egg.scale.y = 0.4; egg.position.set(0.07, 0.18, 0.05); g.add(egg);
  const yolk = mesh(new THREE.SphereGeometry(0.03, 12, 8), std({ color: '#f2a81a' })); yolk.scale.y = 0.5; yolk.position.set(0.07, 0.195, 0.05); g.add(yolk);
  for (let i = 0; i < 2; i++) { const s = cyl(0.006, 0.006, 0.42, MAT.color('#8a5a34', 0.5), 0, 0, 0, g, 6); s.rotation.z = 0.5; s.position.set(-0.12 + i * 0.03, 0.3, -0.05); }
  return g;
}
/** cup noodle (label band) */
export function cupMi(label = 'CUP|NOODLE', { col = '#f4f2ea', band = '#c8202a' } = {}) {
  const g = G(), t = ctex(512, 256, (c, W, H) => { c.fillStyle = col; c.fillRect(0, 0, W, H); c.fillStyle = band; c.fillRect(0, H * 0.28, W, H * 0.44); c.fillStyle = '#ffffff'; c.font = 'bold 54px Arial'; c.textAlign = 'center'; lines(c, label, W / 4, H * 0.47, 50); lines(c, label, W * 3 / 4, H * 0.47, 50); });
  const m = mesh(new THREE.CylinderGeometry(0.2, 0.15, 0.32, 28), [std({ map: t }), std({ color: '#f4f2ea' }), std({ color: '#f4f2ea' })]); m.position.y = 0.16; g.add(m);
  const lid = mesh(new THREE.CylinderGeometry(0.205, 0.205, 0.01, 28), std({ color: '#d8d8dc', metalness: 0.7, roughness: 0.3 })); lid.position.y = 0.325; g.add(lid);
  return g;
}
/** wok on a kerosene stove with hot oil (glint) */
export function wajan() {
  const g = G(), st = MAT.color('#2a6ab8', 0.5); box(0.5, 0.25, 0.5, st, 0, 0, 0, g); cyl(0.2, 0.2, 0.04, MAT.color('#2a2a2e', 0.4, 0.6), 0, 0.25, 0, g, 16);
  const pts = []; for (let i = 0; i <= 10; i++) { const a = i / 10; pts.push(new THREE.Vector2(Math.sin(a * 1.4) * 0.36, (1 - Math.cos(a * 1.4)) * 0.16)); }
  const w = mesh(new THREE.LatheGeometry(pts, 28), std({ color: '#2a2a2e', metalness: 0.6, roughness: 0.35, side: THREE.DoubleSide })); w.position.y = 0.29; g.add(w);
  const oil = mesh(new THREE.CircleGeometry(0.27, 24), std({ color: '#e8b42a', roughness: 0.05, metalness: 0.2, emissive: '#6a3a00', emissiveIntensity: 0.3 })); oil.rotation.x = -Math.PI / 2; oil.position.y = 0.38; g.add(oil);
  for (const s of [-1, 1]) { const hd = cyl(0.02, 0.02, 0.18, MAT.color('#3a2a1a', 0.6), 0, 0, 0, g, 6); hd.rotation.z = Math.PI / 2; hd.position.set(s * 0.45, 0.47, 0); }
  return g;
}
/** backyard wooden shed lab, open front (+z): workbench, shelves of tins, a noodle press, bare bulb */
export function gudang(text = 'LAB ANDO') {
  const g = G(), wd = MAT.wood('#7a5434', 2, 1.4, 8), dk = MAT.wood('#5a3a22', 1, 1, 6);
  box(3.4, 0.08, 2.6, dk, 0, 0, 0, g); box(3.4, 2.5, 0.08, wd, 0, 0.08, -1.3, g); box(0.08, 2.5, 2.6, wd, -1.7, 0.08, 0, g); box(0.08, 2.5, 2.6, wd, 1.7, 0.08, 0, g);
  const roof = box(3.8, 0.08, 3.0, MAT.color('#5a5a5e', 0.6, 0.4), 0, 2.58, 0, g); roof.rotation.x = 0.08;
  box(2.2, 0.06, 0.7, dk, -0.4, 0.86, -0.85, g); for (const x of [-1.4, 0.6]) box(0.06, 0.86, 0.6, dk, x, 0, -0.85, g);
  for (let r = 0; r < 2; r++) { box(1.2, 0.04, 0.26, dk, 1.0, 1.4 + r * 0.45, -1.12, g); for (let i = 0; i < 5; i++) cyl(0.07, 0.07, 0.16, MAT.color(['#c8a03a', '#a8a8ac', '#c83a2a'][(i + r) % 3], 0.4, 0.5), 0.55 + i * 0.22, 1.44 + r * 0.45, -1.12, g, 10); }
  const press = G(); box(0.4, 0.5, 0.3, MAT.color('#4a4a52', 0.4, 0.6), 0, 0, 0, press); const wh = mesh(new THREE.TorusGeometry(0.16, 0.025, 6, 16), MAT.color('#2a2a2e', 0.4, 0.6)); wh.position.set(0.25, 0.3, 0); wh.rotation.y = Math.PI / 2; press.add(wh); press.position.set(-1.0, 0.92, -0.85); g.add(press);
  const bulb = mesh(new THREE.SphereGeometry(0.07, 10, 8), MAT.glow('#ffe7a8', 3)); bulb.position.set(0, 2.2, -0.2); g.add(bulb); cyl(0.005, 0.005, 0.35, MAT.color('#1a1a1a'), 0, 2.27, -0.2, g, 4);
  const sg = ctex(512, 128, (c, W, H) => { c.fillStyle = '#efe4c8'; c.fillRect(0, 0, W, H); c.fillStyle = '#2a2018'; c.font = 'bold 66px Arial'; c.textAlign = 'center'; c.fillText(text, W / 2, H * 0.7); });
  const s = mesh(new THREE.PlaneGeometry(1.6, 0.4), std({ map: sg })); s.position.set(0, 2.3, 1.32); g.add(s);
  return g;
}
// --------------------------------------------------------------------------------------------- koran / kertas
/** broadsheet newspaper standing on its foot edge: masthead + headline + columns */
export function koran(mast = 'BOSTON MORNING POST', head = 'O.K.', { w = 1.0, h = 1.35, date = '' } = {}) {
  const g = G(), t = ctex(512, 690, (c, W, H) => { c.fillStyle = '#efe8d6'; c.fillRect(0, 0, W, H); c.fillStyle = '#1a1a1a'; c.textAlign = 'center';
    c.font = 'bold 40px Georgia, serif'; c.fillText(mast, W / 2, 62); c.fillRect(24, 80, W - 48, 4); c.font = '18px Georgia, serif'; c.fillText(date, W / 2, 106); c.fillRect(24, 116, W - 48, 2);
    c.font = `bold ${head.length > 8 ? 70 : 150}px Georgia, serif`; lines(c, head, W / 2, head.length > 8 ? 210 : 270, 78);
    c.fillStyle = '#6a665e'; for (let col = 0; col < 3; col++) for (let l = 0; l < 22; l++) c.fillRect(30 + col * 156, 330 + l * 15, 130 - (l % 5 === 4 ? 50 : h1(l + col) * 18), 6); });
  const m = mesh(new THREE.PlaneGeometry(w, h), std({ map: t, side: THREE.DoubleSide, roughness: 0.9 })); m.position.y = h / 2; g.add(m);
  return g;
}
// --------------------------------------------------------------------------------------------- ulang tahun
/** two-tier birthday cake with n candles (flames glow) */
export function kue(n = 5, { col = '#f6d8e2', icing = '#e8508a' } = {}) {
  const g = G(); cyl(0.5, 0.5, 0.04, MAT.color('#f4f4f4', 0.3), 0, 0, 0, g, 28);
  cyl(0.42, 0.42, 0.32, MAT.color(col, 0.6), 0, 0.04, 0, g, 28); cyl(0.43, 0.43, 0.05, MAT.color(icing, 0.4), 0, 0.33, 0, g, 28);
  cyl(0.28, 0.28, 0.26, MAT.color(col, 0.6), 0, 0.38, 0, g, 24); cyl(0.29, 0.29, 0.04, MAT.color(icing, 0.4), 0, 0.62, 0, g, 24);
  for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283, b = mesh(new THREE.SphereGeometry(0.04, 8, 6), MAT.color(['#ffffff', '#e83a5a', '#f2d24a'][i % 3], 0.4)); b.position.set(Math.cos(a) * 0.42, 0.38, Math.sin(a) * 0.42); g.add(b); }
  const fl = []; for (let i = 0; i < n; i++) { const a = i / n * 6.283 + 0.3, x = Math.cos(a) * 0.17, z = Math.sin(a) * 0.17; cyl(0.015, 0.015, 0.16, MAT.color(['#5ec8ff', '#ff8fc8', '#ffd166', '#7ae582'][i % 4], 0.4), x, 0.66, z, g, 8);
    const f = mesh(new THREE.SphereGeometry(0.025, 8, 6), MAT.glow('#ffb43a', 4)); f.scale.y = 1.8; f.position.set(x, 0.86, z); g.add(f); fl.push(f); }
  g.userData.set = ({ lit = 1 } = {}) => fl.forEach((f) => { f.visible = lit > 0; });
  return g;
}
/** an invoice / bill board with a big amount (both faces) */
export function tagihan(title = 'TAGIHAN', amount = '$$$', { w = 0.9, h = 1.2 } = {}) {
  const g = G(), t = ctex(384, 512, (c, W, H) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, W, H); c.fillStyle = '#c8202a'; c.fillRect(0, 0, W, 90); c.fillStyle = '#ffffff'; c.font = 'bold 54px Arial'; c.textAlign = 'center'; c.fillText(title, W / 2, 64);
    c.fillStyle = '#9a9a9a'; for (let l = 0; l < 7; l++) c.fillRect(36, 130 + l * 34, W - 72 - (l % 3) * 60, 10); c.fillStyle = '#1a1a1a'; c.font = 'bold 70px Arial'; lines(c, amount, W / 2, 430, 70);
    c.strokeStyle = '#1a1a1a'; c.setLineDash([10, 8]); c.lineWidth = 3; c.beginPath(); c.moveTo(20, H - 20); c.lineTo(W - 20, H - 20); c.stroke(); });
  const m = mesh(new THREE.PlaneGeometry(w, h), std({ map: t, side: THREE.DoubleSide })); m.position.y = h / 2; g.add(m); return g;
}
// --------------------------------------------------------------------------------------------- biola
/** violin standing upright on its end button (scale 1 ≈ 0.6 m); bow alongside */
export function biola() {
  const g = G(), wm = std({ color: '#a8521a', roughness: 0.35 }), dk = std({ color: '#1a1210', roughness: 0.4 });
  const sh = new THREE.Shape(); const pts = []; for (let i = 0; i <= 40; i++) { const t = i / 40, y = t * 0.36, x = 0.105 * (0.95 - 0.35 * Math.sin(Math.PI * Math.min(1, Math.max(0, (t - 0.32) / 0.36))) ) * (t < 0.32 ? 1.08 : 0.92) * Math.sin(Math.min(1, t * 6, (1 - t) * 6) * Math.PI / 2); pts.push([x, y]); }
  sh.moveTo(0, 0); for (const [x, y] of pts) sh.lineTo(x, y); for (let i = pts.length - 1; i >= 0; i--) sh.lineTo(-pts[i][0], pts[i][1]);
  const body = mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.06, bevelEnabled: true, bevelThickness: 0.01, bevelSize: 0.008, bevelSegments: 2 }), wm); body.position.set(0, 0.02, -0.03); g.add(body);
  box(0.035, 0.26, 0.025, dk, 0, 0.36, 0.03, g); box(0.028, 0.08, 0.04, wm, 0, 0.6, 0.01, g); const scr = mesh(new THREE.TorusGeometry(0.02, 0.01, 6, 12), wm); scr.position.set(0, 0.7, 0.02); scr.rotation.y = Math.PI / 2; g.add(scr);
  box(0.06, 0.02, 0.03, std({ color: '#e8d8b8' }), 0, 0.12, 0.05, g); box(0.05, 0.08, 0.02, dk, 0, 0.04, 0.04, g);
  for (let i = 0; i < 4; i++) { const s = cyl(0.0015, 0.0015, 0.5, std({ color: '#e8e0c8', metalness: 0.8 }), -0.012 + i * 0.008, 0.08, 0.055, g, 4); void s; }
  const bow = G(); cyl(0.004, 0.004, 0.72, std({ color: '#3a2216' }), 0, 0, 0, bow, 5); cyl(0.0025, 0.0025, 0.7, std({ color: '#f2ecdc' }), 0.018, 0.01, 0, bow, 4); bow.position.set(0.17, 0, 0); bow.rotation.z = -0.12; g.add(bow);
  return g;
}
// --------------------------------------------------------------------------------------------- plastik gelembung
/** a sheet of bubble wrap w × h (upright, facing +z). userData.set({ pop: 0..1 }) flattens that share of bubbles */
export function gelembung(w = 1.6, h = 1.1, { step = 0.09, upright = true } = {}) {
  const g = G(), film = mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshPhysicalMaterial({ color: '#dff2ff', transparent: true, opacity: 0.35, roughness: 0.1, side: THREE.DoubleSide, depthWrite: false })); g.add(film);
  const nx = Math.floor(w / step), ny = Math.floor(h / (step * 0.87)), n = nx * ny;
  const im = new THREE.InstancedMesh(new THREE.SphereGeometry(step * 0.42, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshPhysicalMaterial({ color: '#eaf8ff', transparent: true, opacity: 0.55, roughness: 0.05, clearcoat: 1, depthWrite: false }), n);
  const d = new THREE.Object3D(), seeds = []; let k = 0;
  const place = (pop = 0) => { k = 0; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++, k++) { const x = -w / 2 + step * (i + 0.5 + (j % 2) * 0.5), y = -h / 2 + step * 0.87 * (j + 0.5); if (x > w / 2) { d.scale.setScalar(0.0001); } else { const flat = seeds[k] < pop; d.position.set(x, y, 0.002); d.rotation.set(Math.PI / 2, 0, 0); d.scale.set(1, flat ? 0.08 : 1, 1); } d.updateMatrix(); im.setMatrixAt(k, d.matrix); } im.instanceMatrix.needsUpdate = true; };
  for (let i = 0; i < n; i++) seeds.push(h1(i * 1.37));
  place(0); g.add(im);
  if (upright) g.children.forEach((c) => { c.position.y += h / 2; }); else { g.rotation.x = -Math.PI / 2; }
  g.userData.set = ({ pop = 0 } = {}) => place(pop);
  return g;
}
/** shower curtain on a rod (wavy, patterned) */
export function tirai({ col = '#5ec8ff', col2 = '#ffffff', w = 1.6, h = 1.9 } = {}) {
  const g = G(), t = ctex(256, 256, (c, W, H) => { c.fillStyle = col; c.fillRect(0, 0, W, H); c.fillStyle = col2; for (let i = 0; i < 24; i++) { c.beginPath(); c.arc((i % 6) * 44 + 20 + (Math.floor(i / 6) % 2) * 22, Math.floor(i / 6) * 64 + 30, 12, 0, 7); c.fill(); } });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 4);
  const geo = new THREE.PlaneGeometry(w, h, 40, 1), p = geo.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 14) * 0.05); geo.computeVertexNormals();
  const m = mesh(geo, std({ map: t, side: THREE.DoubleSide, roughness: 0.4 })); m.position.y = h / 2 + 0.1; g.add(m);
  const rod = cyl(0.015, 0.015, w + 0.2, MAT.color('#d8d8dc', 0.3, 0.8), 0, 0, 0, g, 8); rod.rotation.z = Math.PI / 2; rod.position.set(0, h + 0.12, 0);
  return g;
}
/** IBM 1401-style computer: blue-grey cabinets, tape drives with reels, console lights */
export function komputer({ label = 'IBM 1401' } = {}) {
  const g = G(), body = MAT.color('#7a8a9a', 0.5, 0.2), dark = MAT.color('#2a3038', 0.5), white = MAT.color('#e8e8e4', 0.5);
  box(1.6, 1.4, 0.8, body, -1.3, 0, 0, g); box(1.6, 0.06, 0.82, dark, -1.3, 1.4, 0, g);
  const lt = ctex(256, 128, (c, W, H) => { c.fillStyle = '#1a1e24'; c.fillRect(0, 0, W, H); for (let i = 0; i < 48; i++) { c.fillStyle = h1(i) > 0.5 ? '#ff5a3a' : h1(i * 3) > 0.5 ? '#ffd166' : '#5a4a3a'; c.beginPath(); c.arc(16 + (i % 12) * 20, 18 + Math.floor(i / 12) * 26, 6, 0, 7); c.fill(); } });
  const pan = mesh(new THREE.PlaneGeometry(1.2, 0.6), std({ map: lt, emissive: '#ffffff', emissiveMap: lt, emissiveIntensity: 0.6 })); pan.position.set(-1.3, 1.0, 0.41); g.add(pan);
  for (let k = 0; k < 2; k++) { const x = 0.3 + k * 1.0; box(0.85, 1.8, 0.75, body, x, 0, 0, g); box(0.6, 0.9, 0.02, MAT.glass('#bcd4e8'), x, 0.75, 0.38, g);
    for (const y of [1.36, 0.92]) { const r = mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.03, 24), white); r.rotation.x = Math.PI / 2; r.position.set(x, y, 0.36); g.add(r); const hb = mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.04, 12), dark); hb.rotation.x = Math.PI / 2; hb.position.set(x, y, 0.37); g.add(hb); } }
  const lb = ctex(512, 96, (c, W, H) => { c.fillStyle = '#2a3038'; c.fillRect(0, 0, W, H); c.fillStyle = '#ffffff'; c.font = 'bold 64px Arial'; c.textAlign = 'center'; c.fillText(label, W / 2, 70); });
  const l = mesh(new THREE.PlaneGeometry(1.2, 0.22), std({ map: lb })); l.position.set(-1.3, 0.55, 0.41); g.add(l);
  return g;
}
// --------------------------------------------------------------------------------------------- Monas
/** Monumen Nasional (real scale: 132 m): square cup platform (cawan) on a stepped base, tapering obelisk, a bronze flame
 *  covered in gold (14 m). userData.set({ glow }) brightens the gold. */
export function monas() {
  const g = G(), wm = std({ color: '#f2f0ea', roughness: 0.5 }), sh = std({ color: '#d8d4c8', roughness: 0.6 });
  box(46, 1.5, 46, sh, 0, 0, 0, g); box(40, 1.5, 40, wm, 0, 1.5, 0, g);
  const cup = mesh(new THREE.CylinderGeometry(22, 8, 14, 4, 1), wm); cup.rotation.y = Math.PI / 4; cup.position.y = 3 + 7; g.add(cup);
  box(44, 1.2, 44, wm, 0, 16.8, 0, g); for (let i = 0; i < 4; i++) { const r = box(44, 0.8, 0.6, sh, 0, 18, 0, g); r.rotation.y = i * Math.PI / 2; r.position.x = Math.sin(i * Math.PI / 2) * 21.7; r.position.z = Math.cos(i * Math.PI / 2) * 21.7; }
  const shaft = mesh(new THREE.CylinderGeometry(3.2, 5.6, 96, 4, 1), wm); shaft.rotation.y = Math.PI / 4; shaft.position.y = 18 + 48; g.add(shaft);
  const top = mesh(new THREE.CylinderGeometry(4.6, 3.2, 3, 4, 1), sh); top.rotation.y = Math.PI / 4; top.position.y = 114 + 1.5; g.add(top);
  const gold = new THREE.MeshStandardMaterial({ color: '#ffc83a', metalness: 1, roughness: 0.22, emissive: '#6a4400', emissiveIntensity: 0.25 });
  const fl = G(); const base = mesh(new THREE.CylinderGeometry(1.6, 3.0, 2.4, 16), gold); base.position.y = 1.2; fl.add(base);
  for (let i = 0; i < 7; i++) { const a = i / 7 * 6.283, c = mesh(new THREE.ConeGeometry(1.6 - (i % 3) * 0.3, 9 + h1(i) * 3, 10), gold); c.position.set(Math.cos(a) * 0.9, 6.5 + h1(i * 3), Math.sin(a) * 0.9); c.rotation.set(Math.sin(a) * 0.2, 0, -Math.cos(a) * 0.2); fl.add(c); }
  const tip = mesh(new THREE.ConeGeometry(2.0, 13, 12), gold); tip.position.y = 7.5; fl.add(tip); fl.position.y = 117; g.add(fl);
  g.userData.set = ({ glow = 0.25 } = {}) => { gold.emissiveIntensity = glow; };
  g.userData.flameY = 124;
  return g;
}
/** a gold bar (stack n): label "EMAS" */
export function emas(n = 1) {
  const g = G(), gold = new THREE.MeshStandardMaterial({ color: '#ffc83a', metalness: 1, roughness: 0.25, emissive: '#5a3a00', emissiveIntensity: 0.25 });
  for (let i = 0; i < n; i++) { const b = mesh(new THREE.CylinderGeometry(0.1, 0.13, 0.08, 4, 1), gold); b.rotation.y = Math.PI / 4; b.scale.set(1.8, 1, 0.8); b.position.set((i % 3 - 1) * 0.36 + (Math.floor(i / 3) % 2) * 0.18, 0.04 + Math.floor(i / 3) * 0.08, 0); g.add(b); }
  return g;
}
// --------------------------------------------------------------------------------------------- bawang
/** onion (scale 1 ≈ 0.5 m tall), optional googly face; half: true shows the cut rings */
export function bawang({ col = '#c8742a', face = true, half = false } = {}) {
  const g = G(), t = ctex(256, 256, (c, W, H) => { c.fillStyle = col; c.fillRect(0, 0, W, H); for (let i = 0; i < 18; i++) { c.strokeStyle = i % 2 ? tint(col, -0.2) : tint(col, 0.2); c.lineWidth = 3; c.beginPath(); c.moveTo(i * 15, 0); c.bezierCurveTo(i * 15 + 10, H / 3, i * 15 - 10, H * 2 / 3, i * 15, H); c.stroke(); } });
  const pts = []; for (let i = 0; i <= 20; i++) { const a = i / 20; pts.push(new THREE.Vector2(Math.max(0.001, Math.sin(a * Math.PI) * 0.22 * (a > 0.7 ? 1 - (a - 0.7) * 1.6 : 1)), a * 0.5)); }
  const ph = half ? Math.PI : Math.PI * 2, b = mesh(new THREE.LatheGeometry(pts, 32, 0, ph), std({ map: t, roughness: 0.45, side: THREE.DoubleSide })); g.add(b);
  if (half) { for (let r = 0; r < 6; r++) { const ring = mesh(new THREE.TorusGeometry(0.2 - r * 0.033, 0.006, 6, 24, Math.PI), std({ color: '#f2ecd0' })); ring.rotation.set(0, 0, Math.PI / 2); ring.rotation.y = Math.PI / 2; ring.position.y = 0.23; ring.scale.y = 1.15; g.add(ring); }
    const cut = mesh(new THREE.CircleGeometry(0.215, 32, 0, Math.PI), std({ color: '#f6f2e0', side: THREE.DoubleSide })); cut.rotation.set(0, 0, -Math.PI / 2); cut.position.y = 0.24; cut.scale.x = 1.12; g.add(cut); }
  const tip = mesh(new THREE.ConeGeometry(0.03, 0.12, 8), std({ color: tint(col, -0.3) })); tip.position.y = 0.55; g.add(tip);
  for (let i = 0; i < 6; i++) { const r = cyl(0.003, 0.001, 0.07, std({ color: '#d8c8a0' }), 0, 0, 0, g, 3); r.position.set((h1(i) - 0.5) * 0.08, -0.04, (h1(i * 2) - 0.5) * 0.08); r.rotation.z = (h1(i * 3) - 0.5) * 1.2; }
  if (face && !half) g.userData.set = eyes(g, [0, 0.28, 0.2], 0.045, 0.12);
  return g;
}
/** kitchen knife lying flat-ish (blade along +x) */
export function pisau() {
  const g = G(); const bl = box(0.3, 0.004, 0.06, std({ color: '#d8dce2', metalness: 0.9, roughness: 0.2 }), 0.15, 0, 0, g); void bl; box(0.13, 0.02, 0.03, std({ color: '#2a1a12' }), -0.06, 0, 0, g); return g;
}
/** chopping board with onion slices */
export function talenan() {
  const g = G(); box(0.5, 0.03, 0.32, MAT.wood('#c8a06a', 1, 1, 3), 0, 0, 0, g);
  for (let i = 0; i < 6; i++) { const r = mesh(new THREE.TorusGeometry(0.03 + (i % 3) * 0.02, 0.006, 5, 16), std({ color: '#f2e8c8' })); r.rotation.x = -Math.PI / 2; r.position.set(-0.12 + i * 0.05, 0.035, (h1(i) - 0.5) * 0.15); g.add(r); }
  return g;
}
// --------------------------------------------------------------------------------------------- jeans
const denim = () => ctex(256, 256, (c, W, H) => { c.fillStyle = '#2c4a7a'; c.fillRect(0, 0, W, H); for (let i = 0; i < 900; i++) { c.fillStyle = h1(i) > 0.5 ? 'rgba(180,200,230,0.18)' : 'rgba(10,20,40,0.25)'; c.fillRect(h1(i * 3) * W, h1(i * 7) * H, 6, 1.5); } });
/** giant jeans (scale 1 ≈ 1.1 m tall) hanging/standing, the tiny watch pocket + copper rivets on the front right.
 *  userData.set({ watch: 0..1 }) pokes a pocket watch out of the little pocket */
export function jeans({ watch = true } = {}) {
  const g = G(), t = denim(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2, 2);
  const dm = std({ map: t, roughness: 0.9 }), st = std({ color: '#e8a03a', roughness: 0.7 }), cu = std({ color: '#c8783a', metalness: 0.9, roughness: 0.3 });
  box(0.62, 0.32, 0.22, dm, 0, 0.78, 0, g); box(0.64, 0.07, 0.23, dm, 0, 1.1, 0, g);
  for (const s of [-1, 1]) { const L = box(0.29, 0.86, 0.2, dm, s * 0.16, -0.06, 0, g); L.rotation.z = s * 0.04; }
  for (const s of [-1, 1]) { const p = mesh(new THREE.TorusGeometry(0.1, 0.008, 4, 16, Math.PI / 2), st); p.position.set(s * 0.31, 1.07, 0.115); p.rotation.z = s > 0 ? Math.PI / 2 : Math.PI; g.add(p); }
  box(0.1, 0.1, 0.01, dm, -0.18, 0.88, 0.116, g); const pr = mesh(new THREE.TorusGeometry(0.05, 0.006, 4, 4), st); pr.rotation.z = Math.PI / 4; pr.position.set(-0.18, 0.93, 0.122); g.add(pr);
  for (const [x, y] of [[-0.12, 1.06], [-0.29, 1.06], [0.12, 1.06], [0.29, 1.06], [-0.13, 0.95], [-0.23, 0.95]]) { const r = mesh(new THREE.SphereGeometry(0.012, 8, 6), cu); r.position.set(x, y, 0.118); g.add(r); }
  box(0.012, 0.3, 0.005, st, 0, 0.78, 0.116, g); const btn = mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.01, 12), cu); btn.rotation.x = Math.PI / 2; btn.position.set(0, 1.11, 0.12); g.add(btn);
  let w = null; if (watch) { w = G(); const c = mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.02, 20), std({ color: '#d8c070', metalness: 0.9, roughness: 0.25 })); c.rotation.x = Math.PI / 2; w.add(c);
    const f = mesh(new THREE.CircleGeometry(0.038, 20), std({ color: '#f6f0e0' })); f.position.z = 0.011; w.add(f); const ring = mesh(new THREE.TorusGeometry(0.016, 0.004, 6, 12), std({ color: '#d8c070', metalness: 0.9 })); ring.position.y = 0.06; w.add(ring); w.position.set(-0.18, 0.88, 0.12); g.add(w); }
  g.userData.set = ({ watch: k = 0 } = {}) => { if (w) { w.position.y = 0.86 + k * 0.1; w.visible = k > 0.02; } };
  return g;
}
/** a patent document on an easel: "PATENT No. 139,121" */
export function paten(text = 'PATENT|No. 139,121', sub = '20 MAY 1873') {
  const g = G(), t = ctex(384, 512, (c, W, H) => { c.fillStyle = '#f2e8cc'; c.fillRect(0, 0, W, H); c.strokeStyle = '#8a6a3a'; c.lineWidth = 8; c.strokeRect(14, 14, W - 28, H - 28); c.fillStyle = '#2a1a10'; c.textAlign = 'center'; c.font = 'bold 54px Georgia, serif'; lines(c, text, W / 2, 110, 64);
    c.font = 'italic 30px Georgia, serif'; c.fillText(sub, W / 2, 260); c.fillStyle = '#8a7a5a'; for (let l = 0; l < 6; l++) c.fillRect(50, 300 + l * 26, W - 100, 6); c.fillStyle = '#c8202a'; c.beginPath(); c.arc(W - 90, H - 80, 40, 0, 7); c.fill(); });
  const m = mesh(new THREE.PlaneGeometry(0.75, 1.0), std({ map: t, side: THREE.DoubleSide })); m.position.set(0, 1.05, 0.03); m.rotation.x = -0.12; g.add(m);
  const wd = MAT.wood('#6a4428'); for (const s of [-1, 1]) { const l = box(0.04, 1.6, 0.04, wd, s * 0.3, 0, 0, g); l.rotation.z = s * -0.08; } const bk = box(0.04, 1.5, 0.04, wd, 0, 0, -0.35, g); bk.rotation.x = 0.25;
  return g;
}
/** coins of money ($ sign) stack */
export function koin(n = 6) { const g = G(), m = std({ color: '#e8c04a', metalness: 0.9, roughness: 0.3 }); for (let i = 0; i < n; i++) { const c = cyl(0.12, 0.12, 0.03, m, (h1(i) - 0.5) * 0.02, i * 0.032, (h1(i * 3) - 0.5) * 0.02, g, 20); void c; } return g; }
// --------------------------------------------------------------------------------------------- pisang
/** a bunch (sisir) of n bananas (scale 1 ≈ 0.4 m), optional face on the middle banana */
export function pisangSisir(n = 5, { ripe = 1, face = false } = {}) {
  const g = G(), col = ripe > 0.5 ? '#f2d02a' : '#9ac83a', m = std({ color: col, roughness: 0.55 }), tipM = std({ color: '#4a3a1a' });
  const stem = cyl(0.03, 0.035, 0.1, std({ color: '#7a8a3a' }), 0, 0.34, -0.06, g, 8); stem.rotation.x = 0.6;
  for (let i = 0; i < n; i++) { const a = (i - (n - 1) / 2) * 0.28, curve = new THREE.QuadraticBezierCurve3(new THREE.Vector3(0, 0.36, -0.04), new THREE.Vector3(Math.sin(a) * 0.12, 0.08, 0.18), new THREE.Vector3(Math.sin(a) * 0.22, 0.12, 0.36));
    const tube = mesh(new THREE.TubeGeometry(curve, 16, 0.045, 7, false), m); g.add(tube); const tp = mesh(new THREE.SphereGeometry(0.02, 6, 5), tipM); tp.position.copy(curve.getPoint(1)); g.add(tp);
    if (face && i === Math.floor(n / 2)) { const p = curve.getPoint(0.55); g.userData.set = eyes(g, [p.x, p.y + 0.06, p.z + 0.04], 0.03, 0.08); } }
  return g;
}
/** Geiger counter: yellow box with a needle dial + probe. userData.set({ k: 0..1 }) swings the needle */
export function geiger() {
  const g = G(); box(0.32, 0.2, 0.16, std({ color: '#f2c81a' }), 0, 0, 0, g); box(0.08, 0.06, 0.04, std({ color: '#2a2a2e' }), -0.08, 0.2, 0, g);
  const t = ctex(256, 160, (c, W, H) => { c.fillStyle = '#f6f2e6'; c.fillRect(0, 0, W, H); c.strokeStyle = '#1a1a1a'; c.lineWidth = 4; c.beginPath(); c.arc(W / 2, H, 120, Math.PI * 1.15, Math.PI * 1.85); c.stroke(); c.fillStyle = '#c8202a'; c.fillRect(W * 0.72, 30, 40, 16); c.fillStyle = '#1a1a1a'; c.font = 'bold 24px Arial'; c.textAlign = 'center'; c.fillText('μSv', W / 2, H - 20); });
  const d = mesh(new THREE.PlaneGeometry(0.22, 0.14), std({ map: t })); d.position.set(0, 0.1, 0.081); g.add(d);
  const nd = G(); box(0.004, 0.1, 0.002, std({ color: '#c8202a' }), 0, 0, 0, nd); nd.position.set(0, 0.035, 0.085); g.add(nd);
  const pr = cyl(0.025, 0.025, 0.25, std({ color: '#3a3a42', metalness: 0.5 }), 0.25, 0.0, 0, g, 10); pr.rotation.z = -0.4;
  g.userData.set = ({ k = 0 } = {}) => { nd.rotation.z = 0.6 - k * 1.2; };
  return g;
}
/** a toilet (for the pipis gag) */
export function kloset() {
  const g = G(), wm = std({ color: '#f6f6f4', roughness: 0.2 }); const b = mesh(new THREE.CylinderGeometry(0.2, 0.15, 0.4, 20), wm); b.position.y = 0.2; b.scale.z = 1.3; g.add(b);
  const seat = mesh(new THREE.TorusGeometry(0.17, 0.035, 8, 24), wm); seat.rotation.x = Math.PI / 2; seat.position.y = 0.42; seat.scale.y = 1.3; g.add(seat); box(0.42, 0.42, 0.18, wm, 0, 0.3, -0.3, g); return g;
}
