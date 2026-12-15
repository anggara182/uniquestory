// src3d/minggu3.js — props for week 3 (Dec 2026): jam 10:10, tutup pulpen, disket, wortel + radar, merinding, helium,
// gelitik. Every prop stands on y = 0 and faces +z. Personified props take googly eyes via userData.set({ look, brow, eyes }).
// Spawn with W.prop(key, (L) => L.M3.xxx(), …).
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

// ------------------------------------------------------------------ painted panels
const dialHands = (c, W, H, hh, mm, col = '#1a1a22') => { const cx = W / 2, cy = H / 2, r = Math.min(W, H) * 0.42; c.lineCap = 'round'; c.strokeStyle = col;
  const ha = ((hh % 12) + mm / 60) / 12 * Math.PI * 2, ma = mm / 60 * Math.PI * 2;
  c.lineWidth = r * 0.09; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.sin(ha) * r * 0.55, cy - Math.cos(ha) * r * 0.55); c.stroke();
  c.lineWidth = r * 0.06; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.sin(ma) * r * 0.85, cy - Math.cos(ma) * r * 0.85); c.stroke(); c.fillStyle = col; c.beginPath(); c.arc(cx, cy, r * 0.07, 0, 7); c.fill(); };
const dialFace = (c, W, H, brand = 'BRAND') => { const cx = W / 2, cy = H / 2, r = Math.min(W, H) * 0.46; c.fillStyle = '#f6f2e8'; c.beginPath(); c.arc(cx, cy, r, 0, 7); c.fill(); c.lineWidth = r * 0.06; c.strokeStyle = '#2a2a30'; c.stroke();
  c.fillStyle = '#1a1a22'; for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; c.fillRect(cx + Math.sin(a) * r * 0.82 - 4, cy - Math.cos(a) * r * 0.82 - 4, 8, 8); }
  c.font = `bold ${Math.round(r * 0.16)}px Georgia, serif`; c.textAlign = 'center'; c.fillText(brand, cx, cy - r * 0.38); };
const ART = {
  save(c, W, H) { c.fillStyle = '#2a5ad8'; c.beginPath(); c.roundRect(W * 0.08, H * 0.08, W * 0.84, H * 0.84, W * 0.06); c.fill(); c.fillStyle = '#e8eef8'; c.fillRect(W * 0.28, H * 0.08, W * 0.44, H * 0.3); c.fillStyle = '#2a5ad8'; c.fillRect(W * 0.56, H * 0.12, W * 0.1, H * 0.22);
    c.fillStyle = '#ffffff'; c.fillRect(W * 0.2, H * 0.52, W * 0.6, H * 0.4); c.fillStyle = '#9aa8c8'; for (let i = 0; i < 3; i++) c.fillRect(W * 0.27, H * (0.6 + i * 0.1), W * 0.46, H * 0.03); },
  jam1010(c, W, H) { dialFace(c, W, H, 'BRAND'); dialHands(c, W, H, 10, 9.5); },
  jam820(c, W, H) { dialFace(c, W, H, 'BRAND'); dialHands(c, W, H, 8, 20); },
  numpuk(c, W, H) { dialFace(c, W, H, 'BR█ND'); dialHands(c, W, H, 12, 1); },
  iphone(c, W, H) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2a3a8a'); g.addColorStop(1, '#c84a8a'); c.fillStyle = '#111'; c.beginPath(); c.roundRect(4, 4, W - 8, H - 8, W * 0.14); c.fill(); c.fillStyle = g; c.beginPath(); c.roundRect(16, 16, W - 32, H - 32, W * 0.11); c.fill();
    c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = `bold ${Math.round(W * 0.26)}px Arial`; c.fillText('9:41', W / 2, H * 0.3); c.font = `600 ${Math.round(W * 0.06)}px Arial`; c.fillText('Selasa, 9 Januari', W / 2, H * 0.14);
    c.fillStyle = 'rgba(255,255,255,.25)'; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { c.beginPath(); c.roundRect(W * (0.12 + i * 0.2), H * (0.46 + j * 0.12), W * 0.14, W * 0.14, 14); c.fill(); } },
  iso(c, W, H) { c.fillStyle = '#f6f0dc'; c.fillRect(0, 0, W, H); c.strokeStyle = '#b8902a'; c.lineWidth = 16; c.strokeRect(16, 16, W - 32, H - 32); c.fillStyle = '#2a2622'; c.textAlign = 'center';
    c.font = `bold ${Math.round(H * 0.12)}px Georgia, serif`; c.fillText('SERTIFIKAT', W / 2, H * 0.24); c.font = `bold ${Math.round(H * 0.17)}px Arial`; c.fillText('ISO 11540', W / 2, H * 0.48); c.font = `${Math.round(H * 0.08)}px Georgia, serif`; c.fillText('Tutup pulpen yang aman', W / 2, H * 0.64);
    c.fillStyle = '#c8242a'; c.beginPath(); c.arc(W * 0.8, H * 0.8, H * 0.11, 0, 7); c.fill(); },
  radar(c, W, H) { c.fillStyle = '#0a1a10'; c.fillRect(0, 0, W, H); c.strokeStyle = '#3aff6a'; c.lineWidth = 4; for (let i = 1; i <= 4; i++) { c.beginPath(); c.arc(W / 2, H / 2, i * W * 0.11, 0, 7); c.stroke(); }
    c.beginPath(); c.moveTo(W / 2, H * 0.04); c.lineTo(W / 2, H * 0.96); c.moveTo(W * 0.04, H / 2); c.lineTo(W * 0.96, H / 2); c.stroke(); c.fillStyle = '#aaffaa'; for (const [x, y] of [[0.68, 0.32], [0.3, 0.62], [0.62, 0.7]]) { c.beginPath(); c.arc(W * x, H * y, 12, 0, 7); c.fill(); } },
  rahasia(c, W, H) { c.fillStyle = '#e8dcb8'; c.fillRect(0, 0, W, H); c.strokeStyle = '#c8242a'; c.lineWidth = 14; c.save(); c.translate(W / 2, H / 2); c.rotate(-0.18); c.strokeRect(-W * 0.4, -H * 0.18, W * 0.8, H * 0.36); c.fillStyle = '#c8242a'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `900 ${Math.round(H * 0.2)}px Arial`; c.fillText('RAHASIA', 0, 4); c.restore(); },
  karoten(c, W, H) { c.fillStyle = '#fff4e0'; c.fillRect(0, 0, W, H); c.textAlign = 'center'; c.fillStyle = '#e86a1a'; c.font = `bold ${Math.round(H * 0.16)}px Arial`; c.fillText('BETA KAROTEN', W / 2, H * 0.32); c.fillStyle = '#2a2622'; c.font = `bold ${Math.round(H * 0.2)}px Arial`; c.fillText('↓', W / 2, H * 0.56); c.fillStyle = '#1a8a3a'; c.font = `bold ${Math.round(H * 0.16)}px Arial`; c.fillText('VITAMIN A', W / 2, H * 0.84); },
  gelombang(c, W, H) { c.fillStyle = '#10162a'; c.fillRect(0, 0, W, H); c.lineWidth = 8; for (const [col, f, y] of [['#5ec8ff', 3, 0.3], ['#ffd166', 9, 0.72]]) { c.strokeStyle = col; c.beginPath(); for (let x = 0; x <= W; x += 4) { const yy = H * y + Math.sin(x / W * Math.PI * 2 * f) * H * 0.12; x ? c.lineTo(x, yy) : c.moveTo(x, yy); } c.stroke(); }
    c.fillStyle = '#fff'; c.font = `bold ${Math.round(H * 0.09)}px Arial`; c.textAlign = 'left'; c.fillText('UDARA', 16, H * 0.12); c.fillText('HELIUM', 16, H * 0.54); },
};
/** flat painted panel (art key from ART), optional legs and googly eyes on top */
export function panel(kind = 'save', { w = 1.2, h = 1.2, legs = 0, face = false, frame = '#2a2622', round = false } = {}) {
  const g = G(), t = ctex(512, Math.round(512 * h / w), ART[kind]), y0 = legs, fm = MAT.color(frame, 0.5);
  if (round) { const rim = mesh(new THREE.CylinderGeometry(w / 2 + 0.05, w / 2 + 0.05, 0.06, 40), fm); rim.rotation.x = Math.PI / 2; rim.position.set(0, y0 + h / 2, -0.03); g.add(rim); }
  else box(w + 0.08, h + 0.08, 0.05, fm, 0, y0 - 0.04, -0.03, g);
  const p = mesh(round ? new THREE.CircleGeometry(w / 2, 40) : new THREE.PlaneGeometry(w, h), std({ map: t, roughness: 0.5, emissive: '#ffffff', emissiveMap: t, emissiveIntensity: 0.12 })); p.position.set(0, y0 + h / 2, 0.003); g.add(p);
  if (legs > 0) for (const s of [-1, 1]) box(0.05, legs, 0.05, fm, s * w * 0.35, 0, -0.03, g);
  if (face) g.userData.set = eyes(g, [0, y0 + h + 0.12, 0.03], Math.min(0.16, w * 0.1), Math.min(0.44, w * 0.28));
  return g;
}

// ------------------------------------------------------------------ jam 10:10
/** giant wristwatch standing on its strap (dial Ø ≈ 1.5 m, centre at 1.25 m), brand under 12, real hands.
 *  userData.set({ h, m, look, brow, smile }) — h/m set the hands; smile 0…1 draws a mouth under the pin */
export function jamTangan({ brand = 'BRAND', col = '#c8ccd2', strap = '#3a2a22' } = {}) {
  const g = G(), metal = std({ color: col, roughness: 0.28, metalness: 0.85 }), sm = std({ color: strap, roughness: 0.8 }), r = 0.75, cy = 1.25;
  box(0.7, 2.5, 0.12, sm, 0, 0, -0.12, g);
  const cs = mesh(new THREE.CylinderGeometry(r, r, 0.26, 48), metal); cs.rotation.x = Math.PI / 2; cs.position.set(0, cy, 0); g.add(cs);
  const crown = cyl(0.1, 0.1, 0.14, metal, 0, 0, 0, null, 14); crown.rotation.z = Math.PI / 2; crown.position.set(r + 0.06, cy, 0); g.add(crown);
  const t = ctex(512, 512, (c, W, H) => dialFace(c, W, H, brand)); const dial = mesh(new THREE.CircleGeometry(r * 0.92, 48), std({ map: t, roughness: 0.5, emissive: '#ffffff', emissiveMap: t, emissiveIntensity: 0.1 })); dial.position.set(0, cy, 0.135); g.add(dial);
  const hm = MAT.color('#1a1a2a', 0.4), mk = (len, wd, z) => { const p = G(), m = mesh(new THREE.BoxGeometry(wd, len, 0.02), hm); m.position.y = len * 0.45; p.add(m); p.position.set(0, cy, z); g.add(p); return p; };
  const H = mk(r * 0.5, 0.08, 0.15), M = mk(r * 0.78, 0.055, 0.16);
  const mouth = mesh(new THREE.TorusGeometry(0.2, 0.03, 8, 24, Math.PI), MAT.color('#c8242a', 0.5)); mouth.rotation.z = Math.PI; mouth.position.set(0, cy - 0.32, 0.15); g.add(mouth);
  const fe = eyes(g, [0, cy + r + 0.12, 0.05], 0.14, 0.42);
  g.userData.set = ({ h = 10, m = 10, smile = 0, ...o } = {}) => { H.rotation.z = -(((h % 12) + m / 60) / 12) * Math.PI * 2; M.rotation.z = -(m / 60) * Math.PI * 2;
    mouth.visible = Math.abs(smile) > 0.05; mouth.scale.set(1, Math.max(0.05, Math.abs(smile)), 1); mouth.rotation.z = smile >= 0 ? Math.PI : 0; mouth.position.y = cy - 0.32 + (smile < 0 ? -0.12 : 0); fe(o); };
  g.userData.set({}); return g;
}
/** giant phone showing 9:41 (stands on its edge, 1.0 × 2.0 m) */
export function hp941() { const g = G(); box(1.04, 2.04, 0.1, MAT.color('#16161c', 0.3, 0.5), 0, 0, -0.06, g); const p = panel('iphone', { w: 1.0, h: 2.0, frame: '#16161c' }); g.add(p); g.userData.set = eyes(g, [0, 2.2, 0.03], 0.13, 0.4); return g; }

// ------------------------------------------------------------------ pulpen
/** giant ballpoint pen standing tip-down (≈ 3 m), clear hex barrel with ink tube, side hole, cap with a hole on top.
 *  userData.set({ cap: 0 on … 1 lifted off, hole: 0…1 pulses the side hole, look, brow }) */
export function pulpen({ col = '#2a5ad8' } = {}) {
  const g = G(), clear = std({ color: '#cfe2ec', roughness: 0.15, transparent: true, opacity: 0.72, depthWrite: false }), ink = std({ color: col, roughness: 0.4 }), capM = std({ color: col, roughness: 0.35 });
  const tip = mesh(new THREE.ConeGeometry(0.26, 0.42, 6), std({ color: '#d8dce2', metalness: 0.7, roughness: 0.3 })); tip.rotation.x = Math.PI; tip.position.y = 0.21; g.add(tip);
  const bar = mesh(new THREE.CylinderGeometry(0.3, 0.3, 2.3, 6), clear); bar.position.y = 1.57; bar.castShadow = false; g.add(bar);
  cyl(0.07, 0.07, 2.3, ink, 0, 0.42, 0, g, 10); const plug = cyl(0.31, 0.31, 0.18, capM, 0, 2.69, 0, g, 6); void plug;
  const holeM = std({ color: '#141418', roughness: 0.6 }); holeM.emissive = new THREE.Color('#ffd23a'); holeM.emissiveIntensity = 0;
  const hole = mesh(new THREE.CircleGeometry(0.05, 16), holeM); hole.position.set(0, 1.9, 0.27); g.add(hole);
  const cap = G(); g.add(cap); const cb = cyl(0.34, 0.32, 1.0, capM, 0, 0, 0, cap, 16); void cb;
  const top = mesh(new THREE.SphereGeometry(0.34, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), capM); top.scale.y = 0.5; top.position.y = 1.0; cap.add(top);
  const th = mesh(new THREE.CircleGeometry(0.1, 16), MAT.color('#0a0a0e', 0.6)); th.rotation.x = -Math.PI / 2; th.position.y = 1.172; cap.add(th);
  box(0.1, 0.9, 0.06, capM, 0, 0.1, 0.37, cap); box(0.12, 0.12, 0.1, capM, 0, 0.92, 0.35, cap);
  const fe = eyes(g, [0, 1.25, 0.3], 0.13, 0.34);
  g.userData.set = ({ cap: c = 0, hole: hp = 0, ...o } = {}) => { cap.position.y = 2.0 + c * 1.6; cap.rotation.z = c * 0.5; cap.visible = c < 0.999;
    holeM.emissiveIntensity = hp * 1.2; hole.scale.setScalar(1 + hp * 0.6); fe(o); };
  g.userData.set({}); return g;
}
/** a lone pen cap, big, standing on its open end, hole on top, optional eyes: userData.set({ dent, look, brow }) */
export function tutup({ col = '#2a5ad8', face = true } = {}) {
  const g = G(), m = std({ color: col, roughness: 0.35 }); const b = cyl(0.3, 0.28, 1.1, m, 0, 0, 0, g, 18); void b;
  const top = mesh(new THREE.SphereGeometry(0.3, 18, 8, 0, Math.PI * 2, 0, Math.PI / 2), m); top.scale.y = 0.45; top.position.y = 1.1; g.add(top);
  const th = mesh(new THREE.CircleGeometry(0.11, 16), MAT.color('#0a0a0e', 0.6)); th.rotation.x = -Math.PI / 2; th.position.y = 1.237; g.add(th);
  box(0.09, 0.85, 0.07, m, 0, 0.3, 0.33, g); box(0.12, 0.14, 0.1, m, 0, 1.06, 0.31, g);
  const bites = []; for (let i = 0; i < 5; i++) { const d = mesh(new THREE.SphereGeometry(0.06, 8, 6), MAT.color(tint(col, -0.35), 0.5)); d.scale.set(1.4, 0.5, 0.4); d.position.set(Math.cos(i * 1.3) * 0.29, 0.15 + (i % 2) * 0.12, Math.sin(i * 1.3) * 0.29); d.lookAt(0, d.position.y, 0); g.add(d); bites.push(d); }
  const fe = face ? eyes(g, [0, 0.8, 0.3], 0.1, 0.3) : null;
  g.userData.set = ({ dent = 0, ...o } = {}) => { bites.forEach((d) => { d.visible = dent > 0.05; }); if (fe) fe(o); };
  g.userData.set({}); return g;
}

// ------------------------------------------------------------------ disket
/** 3.5" floppy disk standing upright (≈ 1.2 m), metal shutter (shutter 0…1 slides), label, googly eyes */
export function disket({ col = '#2a2a30', label = 'DATA PENTING', face = true } = {}) {
  const g = G(), body = std({ color: col, roughness: 0.45 }), s = 1.2;
  const b = mesh(new THREE.BoxGeometry(s, s, 0.08), body); b.position.y = s / 2; g.add(b);
  const met = std({ color: '#c8ccd2', metalness: 0.8, roughness: 0.3 }), sh = box(0.55, 0.42, 0.09, met, -0.02, s - 0.42, 0, g);
  const slot = box(0.12, 0.3, 0.095, MAT.color('#4a4a52', 0.5), 0.1, s - 0.36, 0, g);
  const lt = ctex(512, 360, (c, W, H) => { c.fillStyle = '#f6f2e8'; c.fillRect(0, 0, W, H); c.fillStyle = '#c8d0e8'; for (let i = 0; i < 5; i++) c.fillRect(20, 120 + i * 48, W - 40, 4); c.fillStyle = '#c8242a'; c.font = 'bold 48px "Comic Sans MS", Arial'; c.textAlign = 'center'; c.fillText(label, W / 2, 80); c.fillStyle = '#1a1a20'; c.font = 'bold 40px Arial'; c.fillText('1.44 MB', W / 2, H - 30); });
  const lb = mesh(new THREE.PlaneGeometry(0.86, 0.6), std({ map: lt })); lb.position.set(0, 0.42, 0.042); g.add(lb);
  box(0.08, 0.08, 0.09, MAT.color('#0a0a0e', 0.5), -s / 2 + 0.1, 0.1, 0, g);
  const fe = face ? eyes(g, [0, s + 0.14, 0.02], 0.13, 0.4) : null;
  g.userData.set = ({ shutter = 0, ...o } = {}) => { sh.position.x = -0.02 + shutter * 0.3; slot.visible = shutter > 0.3; if (fe) fe(o); };
  g.userData.set({}); return g;
}
/** cardboard box overflowing with floppies (labelled), for the "satu kardus" gag */
export function kardusDisket(n = 14) {
  const g = G(), cm = std({ color: '#c8965a', roughness: 0.9 }); box(1.2, 0.7, 0.8, cm, 0, 0, 0, g);
  const lt = ctex(512, 160, (c, W, H) => { c.fillStyle = '#c8965a'; c.fillRect(0, 0, W, H); c.fillStyle = '#2a1a10'; c.font = 'bold 56px Arial'; c.textAlign = 'center'; c.fillText('VIDEO LIBURAN', W / 2, 70); c.font = 'bold 38px Arial'; c.fillText('(1 DARI 3.000)', W / 2, 130); });
  const p = mesh(new THREE.PlaneGeometry(1.1, 0.34), std({ map: lt })); p.position.set(0, 0.4, 0.401); g.add(p);
  const cols = ['#2a2a30', '#2a5ad8', '#c8242a', '#1a8a3a', '#e8b82a'];
  for (let i = 0; i < n; i++) { const d = box(0.3, 0.3, 0.02, std({ color: cols[i % 5], roughness: 0.4 }), (h1(i) - 0.5) * 0.9, 0.62 + h1(i * 3) * 0.3, (h1(i * 7) - 0.5) * 0.5, g); d.rotation.set((h1(i * 2) - 0.5) * 1.2, h1(i * 5) * 3, (h1(i * 9) - 0.5) * 1.2); }
  return g;
}

// ------------------------------------------------------------------ wortel + radar
/** big carrot standing tip-down (≈ 1.6 m incl. leaves), colour by variety, googly eyes, optional pilot goggles */
export function wortel({ col = '#f07a1a', goggles = false, face = true } = {}) {
  const g = G(), m = std({ color: col, roughness: 0.65 }), b = mesh(new THREE.ConeGeometry(0.32, 1.25, 20), m); b.rotation.x = Math.PI; b.position.y = 0.62; g.add(b);
  const rg = std({ color: tint(col, -0.25), roughness: 0.7 }); for (let i = 0; i < 6; i++) { const r = mesh(new THREE.TorusGeometry(0.3 - i * 0.045, 0.012, 4, 20), rg); r.rotation.x = Math.PI / 2; r.position.y = 1.1 - i * 0.17; g.add(r); }
  const lm = std({ color: '#3a9a3a', roughness: 0.7 }); for (let i = 0; i < 7; i++) { const l = mesh(new THREE.ConeGeometry(0.06, 0.6, 6), lm); const a = i / 7 * Math.PI * 2; l.position.set(Math.cos(a) * 0.08, 1.48, Math.sin(a) * 0.08); l.rotation.set(Math.sin(a) * 0.5, 0, -Math.cos(a) * 0.5); g.add(l); }
  const fe = face ? eyes(g, [0, 1.0, 0.27], 0.09, 0.26) : null;
  const gog = G(); g.add(gog); for (const s of [-1, 1]) { const r = mesh(new THREE.TorusGeometry(0.1, 0.03, 8, 20), MAT.color('#5a3a1a', 0.5)); r.position.set(s * 0.13, 1.0, 0.3); gog.add(r); } box(0.62, 0.05, 0.04, MAT.color('#5a3a1a', 0.5), 0, 0.98, 0.28, gog);
  gog.visible = goggles;
  g.userData.set = ({ goggles: gg = goggles, ...o } = {}) => { gog.visible = !!gg; if (fe) fe(o); };
  return g;
}
/** WWII night fighter (twin-engine silhouette, ≈ 4 m span), RAF roundels, spinning props; faces +x. userData.tick spins props */
export function pesawat({ col = '#2a2a2e' } = {}) {
  const g = G(), m = std({ color: col, roughness: 0.6 }), f = mesh(new THREE.CylinderGeometry(0.22, 0.12, 3.0, 12), m); f.rotation.z = Math.PI / 2; f.position.y = 1.2; g.add(f);
  const nose = mesh(new THREE.SphereGeometry(0.22, 12, 8), m); nose.position.set(1.5, 1.2, 0); g.add(nose);
  box(0.7, 0.06, 4.2, m, 0.3, 1.18, 0, g); box(0.4, 0.05, 1.4, m, -1.35, 1.25, 0, g); box(0.4, 0.6, 0.05, m, -1.4, 1.5, 0, g);
  const cock = mesh(new THREE.SphereGeometry(0.2, 12, 8), MAT.glass('#88aacc')); cock.scale.set(1.6, 0.8, 0.8); cock.position.set(0.7, 1.42, 0); g.add(cock);
  const rt = ctex(128, 128, (c, W) => { for (const [r, cc] of [[0.48, '#f2d24a'], [0.42, '#2a3a8a'], [0.28, '#f4f4f0'], [0.14, '#c8242a']]) { c.fillStyle = cc; c.beginPath(); c.arc(W / 2, W / 2, W * r, 0, 7); c.fill(); } });
  for (const z of [-1.4, 1.4]) { const rd = mesh(new THREE.CircleGeometry(0.22, 24), std({ map: rt })); rd.rotation.x = -Math.PI / 2; rd.position.set(0.3, 1.215, z); g.add(rd); }
  const rds = mesh(new THREE.CircleGeometry(0.18, 24), std({ map: rt })); rds.position.set(-0.6, 1.2, 0.2); g.add(rds);
  const props = []; for (const z of [-0.8, 0.8]) { const e = cyl(0.14, 0.12, 0.8, m, 0, 0, 0, null, 10); e.rotation.z = Math.PI / 2; e.position.set(0.55, 1.12, z); g.add(e);
    const p = G(); p.position.set(0.98, 1.12, z); g.add(p); for (let k = 0; k < 3; k++) { const bl = box(0.03, 0.7, 0.08, MAT.color('#1a1a1e', 0.5), 0, 0, 0, p); bl.rotation.x = k / 3 * Math.PI * 2; bl.geometry.translate(0, 0.0, 0); } props.push(p); }
  const ant = box(0.02, 0.3, 0.02, MAT.color('#d8d8dc', 0.5), 1.6, 1.35, 0, g); void ant;
  g.userData.tick = (t) => props.forEach((p) => { p.rotation.x = t * 40; });
  return g;
}
/** radar console: green scope with a rotating sweep (userData.tick), on a desk */
export function layarRadar() {
  const g = G(); box(1.4, 0.9, 0.7, MAT.color('#4a5a4a', 0.6), 0, 0, 0, g); box(1.2, 1.1, 0.5, MAT.color('#3a4a3a', 0.6), 0, 0.9, -0.1, g);
  const p = panel('radar', { w: 0.9, h: 0.9, round: true, frame: '#1a2a1a' }); p.position.set(0, 0.8, 0.16); g.add(p);
  const sw = mesh(new THREE.PlaneGeometry(0.03, 0.44), new THREE.MeshBasicMaterial({ color: '#aaffaa', transparent: true, opacity: 0.9 })); sw.geometry.translate(0, 0.22, 0); sw.position.set(0, 1.25, 0.2); g.add(sw);
  g.userData.tick = (t) => { sw.rotation.z = -t * 2.5; };
  return g;
}

// ------------------------------------------------------------------ merinding
/** a magnified slab of skin with hairs (≈ 2 m wide). userData.set({ up: 0 flat … 1 hairs standing + bumps, cold }) */
export function kulit({ col = '#e8b48a', n = 7 } = {}) {
  const g = G(), sk = std({ color: col, roughness: 0.7 }); box(2.4, 0.4, 1.4, sk, 0, 0, 0, g);
  const hm = std({ color: '#3a2a20', roughness: 0.6 }), mm = std({ color: '#d8605a', roughness: 0.5 }), hairs = [];
  for (let i = 0; i < n; i++) { const x = -0.95 + i * (1.9 / (n - 1)), z = (h1(i) - 0.5) * 0.5;
    const bump = mesh(new THREE.SphereGeometry(0.13, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), sk); bump.position.set(x, 0.4, z); g.add(bump);
    const hp = G(); hp.position.set(x, 0.4, z); g.add(hp); const hr = mesh(new THREE.CylinderGeometry(0.012, 0.022, 0.9, 6), hm); hr.position.y = 0.45; hp.add(hr);
    const mus = mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.3, 6), mm); mus.rotation.z = 0.9; mus.position.set(x + 0.14, 0.32, z + 0.2); g.add(mus);
    hairs.push({ hp, bump, mus }); }
  g.userData.set = ({ up = 0 } = {}) => hairs.forEach(({ hp, bump, mus }, i) => { hp.rotation.z = (1 - up) * (1.25 + h1(i) * 0.2); bump.scale.set(1, 0.15 + up * 0.9, 1); mus.scale.y = 1 - up * 0.4; });
  g.userData.set({}); return g;
}
/** cartoon cat (≈ 0.9 m) whose fur puffs up: userData.set({ puff 0…1, look, brow }) — spikes grow, body swells */
export function kucing({ col = '#e8963a' } = {}) {
  const g = G(), m = std({ color: col, roughness: 0.85 }), body = mesh(new THREE.SphereGeometry(0.35, 20, 14), m); body.scale.set(1.3, 0.9, 0.8); body.position.y = 0.4; g.add(body);
  const head = mesh(new THREE.SphereGeometry(0.24, 18, 12), m); head.position.set(0.42, 0.68, 0.05); g.add(head);
  for (const s of [-1, 1]) { const e = mesh(new THREE.ConeGeometry(0.08, 0.18, 4), m); e.position.set(0.42 + s * 0.12, 0.92, 0.05); g.add(e); }
  const tail = mesh(new THREE.CylinderGeometry(0.05, 0.07, 0.6, 8), m); tail.position.set(-0.5, 0.75, 0); tail.rotation.z = 0.5; g.add(tail);
  for (const x of [-0.25, 0.25]) for (const z of [-0.12, 0.12]) cyl(0.05, 0.05, 0.25, m, x, 0, z, g, 6);
  const spikes = []; for (let i = 0; i < 40; i++) { const a = h1(i) * Math.PI * 2, b = h1(i * 3) * Math.PI * 0.9, sp = mesh(new THREE.ConeGeometry(0.05, 0.22, 5), m);
    const v = new THREE.Vector3(Math.cos(a) * Math.sin(b), Math.cos(b), Math.sin(a) * Math.sin(b)); sp.position.set(v.x * 0.42, 0.4 + v.y * 0.3, v.z * 0.3); sp.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), v); g.add(sp); spikes.push(sp); }
  const fe = eyes(g, [0.47, 0.72, 0.24], 0.06, 0.16);
  g.userData.set = ({ puff = 0, ...o } = {}) => { body.scale.set(1.3 + puff * 0.35, 0.9 + puff * 0.35, 0.8 + puff * 0.3); spikes.forEach((s) => { s.scale.setScalar(0.05 + puff); s.visible = puff > 0.03; }); tail.scale.set(1 + puff * 1.5, 1, 1 + puff * 1.5); fe(o); };
  g.userData.set({}); return g;
}

// ------------------------------------------------------------------ helium
/** helium tank (≈ 1.5 m) with valve, gauge and big label; col/label switch it to SF6 */
export function tabung({ col = '#c8ccd2', label = 'HELIUM', sub = 'He', face = true } = {}) {
  const g = G(), m = std({ color: col, roughness: 0.3, metalness: 0.6 }); cyl(0.32, 0.32, 1.2, m, 0, 0, 0, g, 24);
  const top = mesh(new THREE.SphereGeometry(0.32, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), m); top.position.y = 1.2; g.add(top);
  cyl(0.06, 0.06, 0.2, MAT.color('#3a3a40', 0.4), 0, 1.6, 0, g, 10); const gauge = cyl(0.09, 0.09, 0.04, MAT.color('#f4f4f0', 0.4), 0.12, 1.65, 0, g, 16); gauge.rotation.z = Math.PI / 2;
  const lt = ctex(512, 256, (c, W, H) => { c.fillStyle = '#f4f2ea'; c.fillRect(0, 0, W, H); c.fillStyle = '#1a1a20'; c.textAlign = 'center'; c.font = 'bold 96px Arial'; c.fillText(label, W / 2, 110); c.font = 'bold 70px Georgia'; c.fillStyle = '#c8242a'; c.fillText(sub, W / 2, 210); });
  const lb = mesh(new THREE.CylinderGeometry(0.325, 0.325, 0.5, 24, 1, true, -Math.PI / 2, Math.PI), std({ map: lt })); lb.position.y = 0.65; g.add(lb);
  const fe = face ? eyes(g, [0, 1.32, 0.27], 0.09, 0.26) : null; g.userData.set = (o = {}) => { if (fe) fe(o); };
  return g;
}
/** bunch of helium balloons on strings (≈ 2.4 m), gently bobbing (userData.tick) */
export function balon({ n = 6, cols = ['#ff6b6b', '#ffd166', '#5ec8ff', '#7ae582', '#ff8fc8', '#b28dff'] } = {}) {
  const g = G(), sm = new THREE.LineBasicMaterial({ color: '#e8e8e8' }), bs = [];
  for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, x = Math.cos(a) * 0.35, z = Math.sin(a) * 0.25, y = 1.9 + h1(i) * 0.4;
    const b = mesh(new THREE.SphereGeometry(0.26, 18, 14), std({ color: cols[i % cols.length], roughness: 0.25, metalness: 0.1 })); b.scale.y = 1.2; b.position.set(x, y, z); g.add(b);
    const gl = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0.05, 0), new THREE.Vector3(x, y - 0.3, z)]); const ln = new THREE.Line(gl, sm); g.add(ln); bs.push({ b, x, y, z, i }); }
  g.userData.tick = (t) => bs.forEach(({ b, x, y, z, i }) => b.position.set(x + Math.sin(t * 1.1 + i) * 0.04, y + Math.sin(t * 1.6 + i * 2) * 0.05, z));
  return g;
}

// ------------------------------------------------------------------ gelitik
/** pink brain (≈ 1.3 m) with a darker cerebellum at the back-bottom; userData.set({ glow: 0…1 lights the cerebellum, look, brow }) */
export function otak({ col = '#f2a0b0' } = {}) {
  const g = G(), m = std({ color: col, roughness: 0.55 }), b = mesh(new THREE.SphereGeometry(0.55, 28, 20), m); b.scale.set(1.25, 0.9, 1.0); b.position.y = 0.75; g.add(b);
  const gm = std({ color: tint(col, -0.2), roughness: 0.5 }); for (let i = 0; i < 9; i++) { const t = mesh(new THREE.TorusGeometry(0.35 + (i % 3) * 0.1, 0.03, 6, 20, Math.PI * 1.2), gm); t.position.set(-0.45 + i * 0.11, 0.85 + Math.sin(i) * 0.05, 0); t.rotation.set(0, Math.PI / 2, 0.3 * Math.sin(i * 2)); g.add(t); }
  const cm = std({ color: '#c86a7a', roughness: 0.5 }); cm.emissive = new THREE.Color('#ffd23a'); cm.emissiveIntensity = 0;
  const cb = mesh(new THREE.SphereGeometry(0.28, 20, 14), cm); cb.scale.set(1.3, 0.7, 1.1); cb.position.set(-0.55, 0.38, 0.1); g.add(cb);
  cyl(0.1, 0.08, 0.4, m, -0.2, 0, 0, g, 10);
  const fe = eyes(g, [0.15, 0.95, 0.52], 0.12, 0.34);
  g.userData.set = ({ glow = 0, ...o } = {}) => { cm.emissiveIntensity = glow * 1.1; cb.scale.set(1.3 * (1 + glow * 0.15), 0.7 * (1 + glow * 0.15), 1.1); fe(o); };
  g.userData.set({}); return g;
}
/** big feather (≈ 1.2 m), tip wiggles (userData.tick) */
export function bulu({ col = '#f4f0e6' } = {}) {
  const g = G(), vane = mesh(new THREE.SphereGeometry(0.5, 16, 10), std({ color: col, roughness: 0.9, side: THREE.DoubleSide })); vane.scale.set(0.28, 1.0, 0.05); vane.position.y = 0.75; g.add(vane);
  const sh = cyl(0.015, 0.02, 1.3, MAT.color('#d8c8a8', 0.5), 0, 0, 0.02, g, 6); void sh;
  for (let i = 0; i < 8; i++) { const s = box(0.3, 0.012, 0.01, std({ color: tint(col, -0.08) }), 0, 0.4 + i * 0.09, 0.03, g); s.rotation.z = (i % 2 ? 0.5 : -0.5); }
  g.userData.tick = (t) => { vane.rotation.z = Math.sin(t * 8) * 0.12; };
  return g;
}
/** tickling robot (≈ 1.5 m): box body with a lever on a stand and a long arm ending in a feather.
 *  userData.set({ arm: 0…1 stroke position, lag: 0…1 shows a "DELAY" lamp, look, brow }) */
export function robot({ col = '#7a8a9a' } = {}) {
  const g = G(), m = std({ color: col, roughness: 0.4, metalness: 0.5 }); box(0.9, 0.9, 0.7, m, 0, 0, 0, g); box(0.6, 0.45, 0.5, m, 0, 0.92, 0, g);
  const scr = box(0.42, 0.22, 0.02, std({ color: '#0a1a10', emissive: '#3aff6a', emissiveIntensity: 0.4 }), 0, 1.15, 0.26, g); void scr;
  const lampM = std({ color: '#c8242a' }); lampM.emissive = new THREE.Color('#ff3a3a'); lampM.emissiveIntensity = 0; const lamp = mesh(new THREE.SphereGeometry(0.08, 12, 8), lampM); lamp.position.set(0, 1.45, 0); g.add(lamp);
  const arm = G(); arm.position.set(0.45, 0.7, 0); g.add(arm); box(0.9, 0.08, 0.08, m, 0.45, 0, 0, arm); const fb = bulu(); fb.scale.setScalar(0.45); fb.rotation.z = -Math.PI / 2; fb.position.set(0.9, 0, 0); arm.add(fb);
  const fe = eyes(g, [0, 1.15, 0.27], 0.07, 0.22); for (const [x, y] of [[-0.25, 0.3], [0.25, 0.3]]) cyl(0.06, 0.06, 0.04, MAT.color('#f2d24a', 0.4), x, y, 0.36, g, 12).rotation.x = Math.PI / 2;
  g.userData.set = ({ arm: a = 0, lag = 0, ...o } = {}) => { arm.rotation.z = -0.25 + a * 0.5; lampM.emissiveIntensity = lag * 2; fe(o); };
  g.userData.tick = (t) => fb.userData.tick(t);
  g.userData.set({}); return g;
}
