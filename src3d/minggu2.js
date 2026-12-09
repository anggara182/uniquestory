// src3d/minggu2.js — props for week 2 (Dec 2026): barcode, tombol palsu, Bluetooth, emoji senyum, permen karet Singapura,
// Wi-Fi, telur putih/cokelat. Every prop stands on y = 0 and faces +z. Personified props take googly eyes via
// userData.set({ look, brow, eyes }). Spawn with W.prop(key, (L) => L.M2.xxx(), …).
import * as THREE from 'three';
import { MAT, box, cyl, tint } from './kit.js';

const G = () => new THREE.Group();
const mesh = (geo, mat) => { const m = new THREE.Mesh(geo, mat); m.castShadow = true; m.receiveShadow = true; return m; };
const h1 = (n) => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
const ctex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
const std = (o) => new THREE.MeshStandardMaterial({ roughness: 0.6, ...o });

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

// ------------------------------------------------------------------ painted art (barcode, bull's eye, logos, smileys)
const ART = {
  barcode(c, W, H) { c.fillStyle = '#ffffff'; c.fillRect(0, 0, W, H); c.fillStyle = '#111'; let x = 30;
    for (let i = 0; x < W - 40; i++) { const w = [4, 8, 12, 4, 6][Math.floor(h1(i * 3.1) * 5)]; if (i % 2 === 0) c.fillRect(x, 20, w, H - 80); x += w + 3; }
    c.font = 'bold 44px monospace'; c.textAlign = 'center'; c.fillText('8 99 1974 06 26', W / 2, H - 18); },
  bullseye(c, W, H) { c.fillStyle = '#ffffff'; c.fillRect(0, 0, W, H); const r = Math.min(W, H) / 2 - 10; for (let i = 0; i < 9; i++) { c.beginPath(); c.arc(W / 2, H / 2, r * (1 - i / 9), 0, 7); c.fillStyle = i % 2 ? '#ffffff' : '#111'; c.fill(); } },
  morse(c, W, H) { c.fillStyle = '#f4ecd8'; c.fillRect(0, 0, W, H); c.fillStyle = '#111'; const s = '·−·  −·−  ·−−  ·'; c.font = 'bold 120px Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s, W / 2, H / 2); },
  bluetooth(c, W, H) { c.fillStyle = '#1a5ad8'; c.beginPath(); c.roundRect(10, 10, W - 20, H - 20, W * 0.3); c.fill(); c.strokeStyle = '#ffffff'; c.lineWidth = W * 0.07; c.lineJoin = 'round'; c.lineCap = 'round';
    const x = W / 2, t = H * 0.18, b = H * 0.82, m = H / 2, d = W * 0.17; c.beginPath(); c.moveTo(x - d, m - (m - t) * 0.5); c.lineTo(x + d, m + (b - m) * 0.5); c.lineTo(x, b); c.lineTo(x, t); c.lineTo(x + d, m - (m - t) * 0.5); c.lineTo(x - d, m + (b - m) * 0.5); c.stroke(); },
  runes(c, W, H) { c.fillStyle = '#c8b48a'; c.fillRect(0, 0, W, H); c.strokeStyle = '#3a2a1a'; c.lineWidth = 22; c.lineCap = 'round';
    const L = (x0, y0, x1, y1) => { c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
    L(W * 0.18, H * 0.2, W * 0.18, H * 0.8); L(W * 0.38, H * 0.2, W * 0.38, H * 0.8); L(W * 0.18, H * 0.38, W * 0.38, H * 0.6);   // ᚼ-ish H (hagall)
    L(W * 0.64, H * 0.2, W * 0.64, H * 0.8); c.beginPath(); c.moveTo(W * 0.64, H * 0.2); c.lineTo(W * 0.84, H * 0.35); c.lineTo(W * 0.64, H * 0.5); c.lineTo(W * 0.84, H * 0.65); c.lineTo(W * 0.64, H * 0.8); c.stroke();
    c.fillStyle = '#3a2a1a'; c.font = 'bold 60px Georgia'; c.textAlign = 'center'; c.fillText('+', W * 0.51, H * 0.56); },
  smiley(c, W, H) { c.fillStyle = '#101418'; c.fillRect(0, 0, W, H); c.fillStyle = '#5aff7a'; c.font = 'bold 220px monospace'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(':-)', W / 2, H / 2); },
  sad(c, W, H) { c.fillStyle = '#101418'; c.fillRect(0, 0, W, H); c.fillStyle = '#5aff7a'; c.font = 'bold 220px monospace'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(':-(', W / 2, H / 2); },
  emoji(c, W, H) { const r = W / 2 - 8; c.fillStyle = '#ffd23a'; c.beginPath(); c.arc(W / 2, H / 2, r, 0, 7); c.fill(); c.lineWidth = 10; c.strokeStyle = '#c88a1a'; c.stroke(); c.fillStyle = '#3a2412';
    c.beginPath(); c.ellipse(W * 0.36, H * 0.4, r * 0.09, r * 0.15, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(W * 0.64, H * 0.4, r * 0.09, r * 0.15, 0, 0, 7); c.fill();
    c.lineWidth = r * 0.09; c.lineCap = 'round'; c.strokeStyle = '#3a2412'; c.beginPath(); c.arc(W / 2, H * 0.52, r * 0.5, 0.2 * Math.PI, 0.8 * Math.PI); c.stroke(); },
  gigi(c, W, H) { c.fillStyle = 'rgba(0,0,0,0)'; c.clearRect(0, 0, W, H); c.fillStyle = '#9ec8ff'; c.strokeStyle = '#1a3a7a'; c.lineWidth = 14; c.beginPath();
    c.moveTo(W * 0.18, H * 0.25); c.bezierCurveTo(W * 0.18, H * 0.05, W * 0.45, H * 0.08, W * 0.5, H * 0.16); c.bezierCurveTo(W * 0.55, H * 0.08, W * 0.82, H * 0.05, W * 0.82, H * 0.25);
    c.bezierCurveTo(W * 0.84, H * 0.5, W * 0.72, H * 0.6, W * 0.7, H * 0.92); c.bezierCurveTo(W * 0.62, H * 0.95, W * 0.58, H * 0.6, W * 0.5, H * 0.6); c.bezierCurveTo(W * 0.42, H * 0.6, W * 0.38, H * 0.95, W * 0.3, H * 0.92);
    c.bezierCurveTo(W * 0.28, H * 0.6, W * 0.16, H * 0.5, W * 0.18, H * 0.25); c.fill(); c.stroke(); c.fillStyle = 'rgba(255,255,255,0.6)'; c.beginPath(); c.ellipse(W * 0.34, H * 0.24, W * 0.06, H * 0.05, -0.5, 0, 7); c.fill(); },
  wifi(c, W, H) { c.fillStyle = '#1a2a4a'; c.beginPath(); c.roundRect(8, 8, W - 16, H - 16, 40); c.fill(); c.strokeStyle = '#ffffff'; c.lineCap = 'round'; c.lineWidth = W * 0.07;
    for (let i = 1; i <= 3; i++) { c.beginPath(); c.arc(W / 2, H * 0.78, W * 0.13 * i, -Math.PI * 0.78, -Math.PI * 0.22); c.stroke(); } c.fillStyle = '#fff'; c.beginPath(); c.arc(W / 2, H * 0.78, W * 0.05, 0, 7); c.fill(); },
  walk(c, W, H) { c.fillStyle = '#1a1a1e'; c.fillRect(0, 0, W, H); c.fillStyle = '#3aff6a'; c.beginPath(); c.arc(W / 2, H * 0.22, W * 0.09, 0, 7); c.fill(); c.strokeStyle = '#3aff6a'; c.lineWidth = W * 0.08; c.lineCap = 'round';
    c.beginPath(); c.moveTo(W / 2, H * 0.32); c.lineTo(W / 2, H * 0.6); c.lineTo(W * 0.36, H * 0.86); c.moveTo(W / 2, H * 0.6); c.lineTo(W * 0.64, H * 0.86); c.moveTo(W * 0.32, H * 0.48); c.lineTo(W / 2, H * 0.4); c.lineTo(W * 0.68, H * 0.5); c.stroke(); },
};
/** flat painted panel (art key from ART), standing on two thin legs if legs > 0, optional googly eyes on top */
export function art(kind = 'barcode', { w = 1.6, h = 1.0, legs = 0, face = false, frame = '#2a2622' } = {}) {
  const g = G(), t = ctex(512, Math.round(512 * h / w), ART[kind]), y0 = legs;
  const cut = kind === 'gigi', fm = MAT.color(frame, 0.5); if (!cut) box(w + 0.08, h + 0.08, 0.05, fm, 0, y0 - 0.04, -0.03, g);
  const p = mesh(new THREE.PlaneGeometry(w, h), std({ map: t, roughness: 0.5, emissive: '#ffffff', emissiveMap: t, emissiveIntensity: 0.12, ...(cut ? { alphaTest: 0.5, side: THREE.DoubleSide } : {}) })); p.position.set(0, y0 + h / 2, 0.001); g.add(p);
  if (legs > 0) for (const s of [-1, 1]) box(0.05, legs, 0.05, fm, s * w * 0.35, 0, -0.03, g);
  if (face) g.userData.set = eyes(g, [0, y0 + h + 0.12, 0.03], Math.min(0.16, w * 0.1), Math.min(0.44, w * 0.28));
  return g;
}

// ------------------------------------------------------------------ barcode story
/** supermarket checkout: counter with belt, scanner window and a red laser fan (userData.set({ laser: 0…1 })) */
export function kasir() {
  const g = G(), body = MAT.color('#e8e4da', 0.5), dark = MAT.color('#2a2a30', 0.5), belt = MAT.color('#1a1a1e', 0.8);
  box(2.2, 0.9, 0.7, body, 0, 0, 0, g); box(1.5, 0.04, 0.5, belt, -0.3, 0.9, 0, g); box(0.5, 0.04, 0.5, MAT.glass('#88ccaa'), 0.75, 0.9, 0, g);
  box(2.22, 0.16, 0.72, MAT.color('#d8202a', 0.5), 0, 0.55, 0, g); box(2.22, 0.06, 0.72, MAT.color('#f2c21a', 0.5), 0, 0.45, 0, g);
  box(0.5, 0.35, 0.08, dark, 0.75, 0.94, -0.24, g); box(0.42, 0.26, 0.4, dark, 1.35, 0.9, 0, g);                  // scanner hood + register
  const scr = ctex(128, 96, (c, W, H) => { c.fillStyle = '#0a2a1a'; c.fillRect(0, 0, W, H); c.fillStyle = '#6aff9a'; c.font = 'bold 30px monospace'; c.fillText('Rp 0', 10, 58); });
  const s = mesh(new THREE.PlaneGeometry(0.36, 0.22), std({ map: scr, emissive: '#ffffff', emissiveMap: scr, emissiveIntensity: 0.8 })); s.position.set(1.35, 1.3, 0.21); g.add(s);
  const lm = new THREE.MeshBasicMaterial({ color: '#ff2a2a', transparent: true, opacity: 0.7, side: THREE.DoubleSide, depthWrite: false });
  const fan = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.5, 3, 1, true), lm); fan.position.set(0.75, 1.15, 0); fan.rotation.x = Math.PI; g.add(fan);
  g.userData.set = ({ laser = 1 } = {}) => { fan.visible = laser > 0.02; lm.opacity = 0.7 * laser; };
  return g;
}
/** lines drawn in the sand: n strokes of different widths (Morse dots → thin, dashes → thick), k = how many are drawn (0…1) */
export function garisPasir(n = 9) {
  const g = G(), m = MAT.color('#8a7048', 1), bars = [];
  for (let i = 0; i < n; i++) { const w = h1(i * 2.3) > 0.5 ? 0.16 : 0.06, b = box(w, 0.012, 1.4, m, -n * 0.11 + i * 0.22, 0.004, 0, g); b.material = m; bars.push(b); }
  g.userData.set = ({ k = 1 } = {}) => bars.forEach((b, i) => { const q = Math.max(0, Math.min(1, k * n - i)); b.visible = q > 0.01; b.scale.z = Math.max(0.01, q); b.position.z = -0.7 + 0.7 * q; });
  return g;
}

// ------------------------------------------------------------------ tombol palsu
/** crosswalk push-button pole: yellow box with a big round button (userData.set({ press: 0…1, glow })) */
export function tiangTombol({ text = 'TEKAN|TOMBOL' } = {}) {
  const g = G(); cyl(0.05, 0.05, 1.6, MAT.color('#5a5e66', 0.4, 0.6), 0, 0, 0, g);
  const tx = ctex(128, 192, (c, W, H) => { c.fillStyle = '#f2c21a'; c.fillRect(0, 0, W, H); c.fillStyle = '#1a1a1e'; c.font = 'bold 22px Arial'; c.textAlign = 'center'; String(text).split('|').forEach((s, i) => c.fillText(s, W / 2, 34 + i * 24)); });
  const bx = mesh(new THREE.BoxGeometry(0.2, 0.32, 0.12), [MAT.color('#e2b21a', 0.5), MAT.color('#e2b21a', 0.5), MAT.color('#e2b21a', 0.5), MAT.color('#e2b21a', 0.5), std({ map: tx }), MAT.color('#e2b21a', 0.5)]);
  bx.position.set(0, 1.15, 0.08); g.add(bx);
  const bm = std({ color: '#c8c8cc', metalness: 0.5, roughness: 0.3, emissive: '#3aff6a', emissiveIntensity: 0 });
  const bt = mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.04, 20), bm); bt.rotation.x = Math.PI / 2; bt.position.set(0, 1.08, 0.15); g.add(bt);
  g.userData.set = ({ press = 0, glow = 0 } = {}) => { bt.position.z = 0.15 - press * 0.02; bm.emissiveIntensity = glow; };
  return g;
}
/** lift front: steel frame, two sliding doors (userData.set({ open: 0…1 })) and a button panel; label above */
export function lift({ label = 'LIFT', col = '#b8bcc4', w = 1.6, h = 2.3 } = {}) {
  const g = G(), fr = MAT.color('#4a4e56', 0.4, 0.5), dm = std({ color: col, metalness: 0.7, roughness: 0.25 });
  box(w + 0.5, h + 0.4, 0.2, MAT.color('#e8e4dc', 0.7), 0, 0, -0.12, g); box(w + 0.12, h + 0.06, 0.1, fr, 0, 0, -0.02, g);
  box(w, h, 0.02, MAT.color('#3a3530', 0.6), 0, 0, 0.02, g);
  const dL = box(w / 2, h, 0.05, dm, -w / 4, 0, 0.06, g), dR = box(w / 2, h, 0.05, dm, w / 4, 0, 0.06, g);
  const pt = ctex(128, 256, (c, W, H) => { c.fillStyle = '#2a2a30'; c.fillRect(0, 0, W, H); c.fillStyle = '#e8e8e8'; c.font = 'bold 44px Arial'; c.textAlign = 'center';
    [['◀▶', 70], ['▶◀', 150]].forEach(([s, y]) => { c.beginPath(); c.arc(W / 2, y - 14, 34, 0, 7); c.fillStyle = '#c8c8cc'; c.fill(); c.fillStyle = '#1a1a1e'; c.font = 'bold 30px Arial'; c.fillText(s, W / 2, y - 4); }); c.fillStyle = '#ff6a3a'; c.font = 'bold 40px monospace'; c.fillText('13', W / 2, 230); });
  const pn = mesh(new THREE.PlaneGeometry(0.22, 0.44), std({ map: pt, emissive: '#ffffff', emissiveMap: pt, emissiveIntensity: 0.3 })); pn.position.set(w / 2 + 0.25, 1.1, 0.0); g.add(pn);
  const lt = ctex(256, 64, (c, W, H) => { c.fillStyle = '#1a1a1e'; c.fillRect(0, 0, W, H); c.fillStyle = '#ffb04a'; c.font = 'bold 40px Arial'; c.textAlign = 'center'; c.fillText(label, W / 2, 46); });
  const lb = mesh(new THREE.PlaneGeometry(0.9, 0.22), std({ map: lt, emissive: '#ffffff', emissiveMap: lt, emissiveIntensity: 0.6 })); lb.position.set(0, h + 0.1, 0.0); g.add(lb);
  g.userData.set = ({ open = 0 } = {}) => { dL.position.x = -w / 4 - open * w * 0.48; dR.position.x = w / 4 + open * w * 0.48; };
  return g;
}

// ------------------------------------------------------------------ Wi-Fi, gum, eggs
/** wifi router: box with LEDs and 2 antennas; signal arcs pulse (userData.set({ t, on })), optional eyes */
export function router({ face = false } = {}) {
  const g = G(), b = MAT.color('#f4f4f0', 0.4); box(0.6, 0.12, 0.4, b, 0, 0, 0, g);
  for (const s of [-1, 1]) { const a = cyl(0.015, 0.02, 0.45, MAT.color('#2a2a30', 0.5), s * 0.24, 0.1, -0.15, g); a.rotation.z = s * 0.2; }
  const led = MAT.color('#3aff6a', 0.3); led.emissive = new THREE.Color('#3aff6a'); led.emissiveIntensity = 1; for (let i = 0; i < 4; i++) box(0.03, 0.015, 0.01, led, -0.12 + i * 0.08, 0.06, 0.2, g);
  const am = new THREE.MeshBasicMaterial({ color: '#7ad8ff', transparent: true, opacity: 0.8, side: THREE.DoubleSide, depthWrite: false }), arcs = [];
  for (let i = 1; i <= 3; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.16 * i, 0.018, 6, 24, Math.PI * 0.6), am.clone()); r.rotation.z = Math.PI * 0.2; r.position.set(0, 0.3, 0); g.add(r); arcs.push(r); }
  if (face) g.userData.set0 = eyes(g, [0, 0.08, 0.21], 0.035, 0.12);
  g.userData.set = ({ t = 0, on = 1, ...e } = {}) => { arcs.forEach((r, i) => { r.material.opacity = on * (0.25 + 0.75 * Math.max(0, Math.sin(t * 6 - i * 1.2))); r.visible = on > 0.02; }); if (g.userData.set0) g.userData.set0(e); };
  return g;
}
/** one big egg (shell colour), optional googly eyes and a 'jacket' (brown coat that slides on: jacket 0…1) */
export function telurBesar({ col = '#f4ecd8', face = true, jaket = '#b8784a' } = {}) {
  const g = G(), e = mesh(new THREE.SphereGeometry(0.5, 32, 24), std({ color: col, roughness: 0.55 })); e.scale.set(1, 1.3, 1); e.position.y = 0.65; g.add(e);
  const jm = std({ color: jaket, roughness: 0.6 }), jk = mesh(new THREE.SphereGeometry(0.515, 32, 24, 0, Math.PI * 2, Math.PI * 0.18, Math.PI * 0.82), jm); jk.scale.set(1, 1.3, 1); jk.position.y = 0.65; g.add(jk);
  const col2 = box(0.5, 0.08, 0.12, MAT.color(tint(jaket, -0.2), 0.6), 0, 1.05, 0.4, g);
  const fe = face ? eyes(g, [0, 0.9, 0.47], 0.09, 0.26) : null;
  g.userData.set = ({ jacket = 0, ...o } = {}) => { jk.visible = jacket > 0.02; col2.visible = jacket > 0.6; jk.scale.set(1, 1.3 * Math.max(0.05, jacket), 1); jk.position.y = 0.65 + (1 - jacket) * 0.6; if (fe) fe(o); };
  return g;
}
/** giant gum stick pack (10 sticks) with eyes */
export function permenKaret({ label = 'PERMEN KARET', n = '10', col = '#f2d24a' } = {}) {
  const g = G(), t = ctex(512, 160, (c, W, H) => { c.fillStyle = col; c.fillRect(0, 0, W, H); c.fillStyle = '#c8202a'; c.fillRect(0, H * 0.3, W, H * 0.4); c.fillStyle = '#fff'; c.font = 'bold 52px Arial'; c.textAlign = 'center'; c.fillText(label, W / 2, H * 0.62); c.fillStyle = '#1a1a1e'; c.font = 'bold 30px Arial'; c.fillText(n + ' BIJI', W * 0.85, H * 0.22); });
  const side = MAT.color(tint(col, -0.1), 0.5), m = std({ map: t, roughness: 0.4 });
  const b = mesh(new THREE.BoxGeometry(1.6, 0.5, 0.3), [side, side, side, side, m, m]); b.position.y = 0.25; g.add(b);
  g.userData.set = eyes(g, [0, 0.62, 0.1], 0.1, 0.36);
  return g;
}
/** blob of chewed gum (pink), stuck on something; s = size */
export function gumpal(col = '#ff8fc0') { const g = G(), m = mesh(new THREE.SphereGeometry(0.1, 14, 10), std({ color: col, roughness: 0.35 })); m.scale.set(1.3, 0.7, 1); g.add(m); return g; }
/** train door: steel car side with a sliding double door; userData.set({ open, jam }) — jam shows a pink gum blob on the sensor */
export function pintuKereta({ label = 'MRT' } = {}) {
  const g = G(), car = std({ color: '#e8eaee', metalness: 0.4, roughness: 0.35 }), stripe = MAT.color('#c8202a', 0.5);
  box(4.2, 2.8, 0.2, car, 0, 0.5, -0.1, g); box(4.2, 0.18, 0.21, stripe, 0, 1.2, -0.1, g); box(4.2, 0.6, 0.21, MAT.color('#2a2a30', 0.6), 0, 0, -0.1, g);
  const gl = MAT.glass('#9ab8d0'); box(0.9, 0.7, 0.22, gl, -1.55, 2.0, -0.1, g); box(0.9, 0.7, 0.22, gl, 1.55, 2.0, -0.1, g);
  const dm = std({ color: '#d8dce2', metalness: 0.5, roughness: 0.3 }), dL = box(0.7, 2.0, 0.06, dm, -0.35, 0.6, 0.02, g), dR = box(0.7, 2.0, 0.06, dm, 0.35, 0.6, 0.02, g);
  for (const d of [dL, dR]) box(0.4, 0.6, 0.065, gl, 0, 0.75, 0, d);
  const lt = ctex(256, 64, (c, W, H) => { c.fillStyle = '#c8202a'; c.fillRect(0, 0, W, H); c.fillStyle = '#fff'; c.font = 'bold 44px Arial'; c.textAlign = 'center'; c.fillText(label, W / 2, 48); });
  const lb = mesh(new THREE.PlaneGeometry(0.7, 0.18), std({ map: lt })); lb.position.set(1.4, 1.5, 0.02); g.add(lb);
  const gum = gumpal(); gum.position.set(0.0, 1.9, 0.08); gum.scale.setScalar(1.3); g.add(gum);
  g.userData.set = ({ open = 0, jam = 0 } = {}) => { dL.position.x = -0.35 - open * 0.68; dR.position.x = 0.35 + open * 0.68; gum.visible = jam > 0.02; gum.scale.setScalar(1.3 * Math.max(0.05, jam)); };
  return g;
}
/** big cartoon hen, side view along +x (head at +x), facing the camera on +z: comb, wattle, the EARLOBE patch
 *  (lobe: '#f4f4f0' white or '#d8302a' red) on the cheek, googly eye; userData.set({ peck, lobe, look, brow }) —
 *  lobe 0…1 makes the earlobe pulse (highlight) */
export function ayam({ col = '#f4f0e6', lobe = '#f4f4f0', tail = null } = {}) {
  const g = G(), bm = std({ color: col, roughness: 0.8 }), red = MAT.color('#d8302a', 0.5), yel = MAT.color('#f2b12a', 0.5);
  const body = mesh(new THREE.SphereGeometry(0.42, 24, 18), bm); body.scale.set(1.25, 0.95, 0.85); body.position.set(0, 0.62, 0); g.add(body);
  const tl = G(); tl.position.set(-0.45, 0.8, 0); g.add(tl); const tm = std({ color: tail || tint(col, -0.25), roughness: 0.7 });
  for (let i = 0; i < 4; i++) { const f = mesh(new THREE.SphereGeometry(0.16, 12, 8), tm); f.scale.set(0.5, 1.4, 0.5); f.position.set(-0.04 * i, 0.12 + i * 0.03, 0); f.rotation.z = 0.5 + i * 0.22; tl.add(f); }
  for (const s of [-1, 1]) { const w = mesh(new THREE.SphereGeometry(0.22, 14, 10), std({ color: tint(col, -0.12), roughness: 0.8 })); w.scale.set(1.3, 0.8, 0.35); w.position.set(-0.04, 0.62, s * 0.33); g.add(w); }
  for (const z of [-0.12, 0.12]) { cyl(0.025, 0.025, 0.36, yel, 0.05, 0.05, z, g, 6); box(0.16, 0.03, 0.06, yel, 0.1, 0.03, z, g); }
  const hd = G(); hd.position.set(0.48, 0.98, 0); g.add(hd);
  const head = mesh(new THREE.SphereGeometry(0.2, 20, 14), bm); head.scale.set(1.0, 1.05, 0.9); hd.add(head);
  const neck = mesh(new THREE.CylinderGeometry(0.13, 0.2, 0.32, 14), bm); neck.position.set(-0.1, -0.18, 0); neck.rotation.z = 0.5; hd.add(neck);
  const beak = mesh(new THREE.ConeGeometry(0.06, 0.16, 10), yel); beak.rotation.z = -Math.PI / 2; beak.position.set(0.24, -0.02, 0); hd.add(beak);
  for (let i = 0; i < 3; i++) { const c = mesh(new THREE.SphereGeometry(0.06 + (i === 1 ? 0.015 : 0), 10, 8), red); c.position.set(-0.06 + i * 0.07, 0.2 + (i === 1 ? 0.03 : 0), 0); c.scale.z = 0.5; hd.add(c); }
  const wat = mesh(new THREE.SphereGeometry(0.05, 10, 8), red); wat.scale.set(0.8, 1.5, 0.5); wat.position.set(0.15, -0.14, 0); hd.add(wat);
  const lm = std({ color: lobe, roughness: 0.4 }); lm.emissive = new THREE.Color(lobe); lm.emissiveIntensity = 0;
  const lb = mesh(new THREE.SphereGeometry(0.075, 12, 8), lm); lb.scale.set(0.8, 1.1, 0.35); lb.position.set(-0.06, -0.06, 0.18); hd.add(lb);
  const wm = MAT.color('#ffffff', 0.3), pm = MAT.color('#141418', 0.3);
  const eye = mesh(new THREE.SphereGeometry(0.06, 14, 10), wm); eye.scale.z = 0.5; eye.position.set(0.07, 0.05, 0.17); hd.add(eye);
  const pup = mesh(new THREE.SphereGeometry(0.03, 10, 8), pm); pup.scale.z = 0.4; pup.position.set(0.08, 0.05, 0.2); hd.add(pup);
  const br = box(0.09, 0.016, 0.02, pm, 0.07, 0.12, 0.18, hd);
  g.userData.set = ({ peck = 0, lobe: lp = 0, look = 0, brow = 0 } = {}) => { hd.rotation.z = -peck * 0.9; hd.position.y = 0.98 - peck * 0.3; lm.emissiveIntensity = lp * 0.9; lb.scale.set(0.8 * (1 + lp * 0.5), 1.1 * (1 + lp * 0.5), 0.35);
    pup.position.x = 0.08 + look * 0.02; br.rotation.z = brow * 0.4; };
  return g;
}
