// src3d/lima.js — 1950s Indonesian town props. Front of every building/vehicle = local +x.
//   bank(name)        colonial bank: white body, portico of columns, pediment, steps, name board, flag
//   villa()           Indies villa: plaster body, hip genteng roof, flat art-deco teras slab on columns, shutters, garden + fence
//   mesinJahit()      treadle sewing machine on its wooden table (Singer-style, black + gold)
//   radio()           wooden valve radio; meja() small wooden table; kursiRotan()
//   podium(label)     lectern with a name board + microphone stand
//   kios(col, seed)   market stall: posts, sloped tarp roof, counter piled with produce, sacks
//   sepeda(col)       bicycle (.userData.spin(t))
import * as THREE from 'three';
import { MAT, box, cyl, mbox } from './kit.js';
import * as P from './props.js';
import * as Q from './props2.js';

const G = () => new THREE.Group();
const h1 = (n) => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
const ctex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
// board texture: the text always FITS inside the frame with padding — '|' breaks lines; a line that would need to shrink
// below ~70 % is wrapped onto two lines at the best space; then the font shrinks until every line fits (never clipped).
export const fitText = (c, txt, font, W, H, padX, padY) => {
  const px = +((font.match(/(\d+(?:\.\d+)?)px/) || [0, 54])[1]), fs = (n) => font.replace(/\d+(?:\.\d+)?px/, n.toFixed(1) + 'px');
  const measure = (lines, n) => { c.font = fs(n); return Math.max(...lines.map((l) => c.measureText(l).width)); };
  const fit = (lines) => { const k = Math.min(1, (W - 2 * padX) / Math.max(1, measure(lines, px)), (H - 2 * padY) / (lines.length * px * 1.12)); return k; };
  let lines = String(txt).split('|'), k = fit(lines);
  if (k < 0.7 && lines.length === 1 && lines[0].includes(' ')) {   // try every two-line split, keep the one that allows the biggest font
    const ws = lines[0].split(' '); let best = null;
    for (let i = 1; i < ws.length; i++) { const L = [ws.slice(0, i).join(' '), ws.slice(i).join(' ')], k2 = fit(L); if (!best || k2 > best[1]) best = [L, k2]; }
    if (best[1] > k * 1.08) [lines, k] = best;
  }
  return { lines, font: fs(px * k), lh: px * k * 1.12 };
};
export const board = (txt, { w = 512, h = 96, bg = '#f2ecd8', fg = '#2a2a30', font = 'bold 54px Georgia, serif', border = true } = {}) => ctex(w, h, (c, W, H) => { c.fillStyle = bg; c.fillRect(0, 0, W, H); if (border) { c.strokeStyle = fg; c.lineWidth = 5; c.strokeRect(6, 6, W - 12, H - 12); } c.fillStyle = fg; c.textAlign = 'center'; c.textBaseline = 'middle';
  const f = fitText(c, txt, font, W, H, Math.max(18, W * 0.05), Math.max(10, H * 0.1)); c.font = f.font; f.lines.forEach((l, i) => c.fillText(l, W / 2, H / 2 + 3 + (i - (f.lines.length - 1) / 2) * f.lh)); });
const plane = (w, h, mat) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
const facing = (m, x, y, z) => { m.rotation.y = Math.PI / 2; m.position.set(x, y, z); return m; };   // plane facing +x

export function bank(name = 'DE JAVASCHE BANK') {
  const g = G(), white = MAT.plaster('#efe9da', 2, 2), trim = MAT.plaster('#d8d0bc', 1, 1), dark = MAT.color('#2a2c30', 0.6);
  const body = mbox(10, 8.6, 13, white, 2); body.position.set(-5, 4.3, 0); g.add(body);
  box(10.6, 0.5, 13.6, trim, -5, 8.6, 0, g); box(9.6, 1.2, 12.4, white, -5.2, 9.1, 0, g);
  for (let i = 0; i < 4; i++) box(0.6 - i * 0.02, 0.32, 9.6 - i * 0.6, MAT.plaster('#e2dccb', 1, 1), 2.1 + i * 0.6, i * 0.32, 0, g);   // steps
  const deck = box(2.4, 0.2, 9.8, trim, 0.9, 1.1, 0, g); deck.position.y = 1.18;
  for (let i = 0; i < 6; i++) { const z = -4.2 + i * 1.68; cyl(0.34, 0.38, 6.2, white, 1.6, 1.28, z, g, 16); box(0.9, 0.3, 0.9, trim, 1.6, 1.28, z, g); box(0.9, 0.3, 0.9, trim, 1.6, 7.2, z, g); }
  box(1.8, 0.9, 10.6, trim, 1.4, 7.5, 0, g);
  { const sh = new THREE.Shape(); sh.moveTo(-5.3, 0); sh.lineTo(5.3, 0); sh.lineTo(0, 1.7); sh.closePath(); const pg = new THREE.ExtrudeGeometry(sh, { depth: 1.6, bevelEnabled: false }); const pd = new THREE.Mesh(pg, white); pd.rotation.y = Math.PI / 2; pd.position.set(0.6, 8.4, 0); pd.castShadow = true; g.add(pd); }
  const sign = plane(7.2, 0.7, new THREE.MeshStandardMaterial({ map: board(name, { w: 768, h: 80, bg: '#e8e0c8', fg: '#2a2622', font: 'bold 52px Georgia, serif' }), roughness: 0.7 })); facing(sign, 2.32, 7.95, 0); g.add(sign);
  for (const z of [-3.4, 3.4, -5.6, 5.6]) { const w = plane(1.1, 2.6, dark); facing(w, 0.02, 3.4, z); g.add(w); const w2 = plane(1.1, 1.6, dark); facing(w2, 0.02, 6.2, z); g.add(w2); }
  { const d = plane(1.8, 3.2, MAT.color('#4a3422', 0.6)); facing(d, 0.03, 2.9, 0); g.add(d); const tr = plane(2.3, 0.3, trim); facing(tr, 0.04, 4.6, 0); g.add(tr); }
  for (const z of [-1.7, 1.7]) { const w = plane(0.9, 2.2, dark); facing(w, 0.02, 2.6, z); g.add(w); }
  const fl = Q.bendera(5.5); fl.position.set(-2, 9.7, 0); g.add(fl);
  return g;
}

export function villa({ wall = '#f2ead8', shutter = '#3a6a4a', seed = 1 } = {}) {
  const g = G(), wm = MAT.plaster(wall, 2, 2), trim = MAT.plaster('#e2d8c4', 1, 1);
  const body = mbox(8, 3.8, 10, wm, 2); body.position.set(-4, 1.9 + 0.35, 0); g.add(body);
  box(8.4, 0.35, 10.4, MAT.plaster('#b8ae98', 1, 1), -4, 0, 0, g);
  { const rf = new THREE.Mesh(new THREE.ConeGeometry(1, 1, 4, 1), MAT.genteng(4, 3)); rf.rotation.y = Math.PI / 4; rf.scale.set(6.6, 2.6, 8.0); rf.position.set(-4, 4.15 + 1.3, 0); rf.castShadow = true; g.add(rf); }
  box(2.8, 0.3, 7.6, trim, 1.3, 0, 0, g);   // teras floor
  for (const z of [-3.4, -1.2, 1.2, 3.4]) { cyl(0.16, 0.16, 3.0, MAT.plaster('#f4f0e6', 1, 1), 2.4, 0.3, z, g, 12); }
  box(3.2, 0.24, 8.2, trim, 1.2, 3.3, 0, g); box(3.3, 0.1, 8.3, MAT.color('#c8bca4', 0.8), 1.2, 3.54, 0, g);
  const dark = MAT.color('#2e3034', 0.5), sh = MAT.wood(shutter, 1, 1, 5);
  { const d = plane(1.1, 2.3, MAT.wood('#6a4a2e', 1, 1, 3)); facing(d, 0.02, 1.5, 0); g.add(d); }
  for (const z of [-2.6, 2.6]) { const w = plane(1.1, 1.4, dark); facing(w, 0.02, 2.0, z); g.add(w); for (const s of [-1, 1]) { const p = plane(0.55, 1.45, sh); facing(p, 0.06, 2.0, z + s * 0.85); g.add(p); } }
  for (const z of [-4.4, 4.4]) { const w = plane(0.9, 1.3, dark); facing(w, 0.02, 2.0, z); g.add(w); }
  // garden: lawn, fence with gate gap, trees, pots
  const lawn = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 11), MAT.color('#6a8a3a', 1)); lawn.rotation.x = -Math.PI / 2; lawn.position.set(4.9, 0.01, 0); lawn.receiveShadow = true; g.add(lawn);
  const path = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 1.3), MAT.paving(2, 1)); path.rotation.x = -Math.PI / 2; path.position.set(4.9, 0.02, 0); g.add(path);
  for (const s of [-1, 1]) { const f = P.pagar(4.4, '#f0ece2'); f.rotation.y = Math.PI / 2; f.position.set(7.3, 0, s * 3.0); g.add(f); }
  for (const [x, z, sc, sd] of [[5.6, -4.3, 0.85, seed], [4.6, 4.4, 0.75, seed + 2]]) { const t = P.pohon(sc, sd, '#5f8a34'); t.position.set(x, 0, z); g.add(t); }
  for (const [x, z, sd] of [[2.6, -3.4, 1], [2.6, 3.4, 2], [6.8, -1.2, 3], [6.8, 1.2, 4], [3.3, -2.0, 5]]) { const p = P.pot(sd + seed, 0.9); p.position.set(x, 0.3 * (x < 3 ? 1 : 0), z); g.add(p); }
  for (const z of [-4.6, -3.6, 3.8, 4.8]) { const b = P.semak(0.7, z * 3 + seed); b.position.set(6.2, 0, z); g.add(b); }
  return g;
}

export function mesinJahit() {
  const g = G(), wd = MAT.wood('#7a4e2c', 1, 1, 3), iron = MAT.color('#1e1e22', 0.5, 0.6), black = MAT.color('#141418', 0.3, 0.3), gold = MAT.color('#d8b048', 0.3, 0.7);
  box(0.95, 0.04, 0.5, wd, 0, 0.74, 0, g); for (const x of [-0.42, 0.42]) { box(0.04, 0.74, 0.44, iron, x, 0, 0, g); } box(0.5, 0.03, 0.32, iron, 0, 0.1, 0, g);
  const w = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.025, 6, 18), iron); w.position.set(0.3, 0.32, 0); w.rotation.y = Math.PI / 2; g.add(w);
  box(0.46, 0.06, 0.2, black, 0, 0.78, 0, g); box(0.1, 0.26, 0.12, black, 0.17, 0.84, 0, g); box(0.42, 0.1, 0.12, black, 0, 1.08, 0, g); box(0.08, 0.16, 0.1, black, -0.2, 0.94, 0, g);
  box(0.3, 0.012, 0.125, gold, 0.02, 1.12, 0.005, g);
  const wh = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.03, 14), MAT.color('#a8a8b0', 0.3, 0.8)); wh.rotation.x = Math.PI / 2; wh.position.set(0.24, 1.1, 0.09); g.add(wh);
  const cloth = box(0.4, 0.01, 0.3, MAT.color('#c84a5a', 0.9), -0.15, 0.785, 0.02, g); cloth.rotation.y = 0.3;
  return g;
}
export function radio() {
  const g = G(); box(0.48, 0.32, 0.24, MAT.wood('#8a5a32', 1, 1, 2), 0, 0, 0, g);
  const gr = new THREE.Mesh(new THREE.CircleGeometry(0.1, 16), MAT.fabric('#c8b48a', 'plain', '#a89468')); gr.rotation.y = Math.PI / 2; gr.position.set(0.121, 0.17, -0.08); g.add(gr);
  for (const z of [0.07, 0.15]) { const k = cyl(0.025, 0.025, 0.02, MAT.color('#2a2020', 0.5), 0.13, 0.08, z, g, 10); k.rotation.z = Math.PI / 2; }
  const dial = plane(0.1, 0.05, MAT.glow('#f2d8a0', 0.6)); facing(dial, 0.122, 0.22, 0.11); g.add(dial);
  return g;
}
export function meja(w = 0.9, d = 0.6, h = 0.72, col = '#7a4e2c') { const g = G(), m = MAT.wood(col, 1, 1, 3); box(w, 0.04, d, m, 0, h - 0.04, 0, g); for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) box(0.05, h - 0.04, 0.05, m, x * (w / 2 - 0.05), 0, z * (d / 2 - 0.05), g); return g; }
export function kursiRotan() { const g = G(), m = MAT.color('#b8925a', 0.8); box(0.5, 0.05, 0.5, m, 0, 0.42, 0, g); box(0.05, 0.45, 0.5, m, -0.24, 0.45, 0, g); for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) box(0.04, 0.42, 0.04, m, x * 0.22, 0, z * 0.22, g); return g; }
export function podium(label = 'RRI') {
  const g = G(), wd = MAT.wood('#5a3a22', 1, 1, 3); box(0.6, 1.1, 0.7, wd, 0, 0, 0, g); box(0.7, 0.06, 0.8, wd, 0, 1.1, 0, g);
  const b = plane(0.5, 0.3, new THREE.MeshStandardMaterial({ map: board(label, { w: 256, h: 150, bg: '#c8202a', fg: '#ffffff', font: 'bold 80px Arial' }) })); facing(b, 0.31, 0.7, 0); g.add(b);
  const st = cyl(0.012, 0.012, 0.42, MAT.color('#8a8a90', 0.3, 0.8), 0.12, 1.16, 0, g, 6); st.rotation.z = -0.35; const mic = new THREE.Mesh(new THREE.CapsuleGeometry(0.04, 0.06, 4, 8), MAT.color('#2a2a30', 0.4, 0.6)); mic.position.set(0.24, 1.56, 0); mic.rotation.z = -0.9; g.add(mic);
  return g;
}
export function kios(col = '#c8a86a', seed = 1) {
  const g = G(), wd = MAT.wood('#7a5a3a', 1, 1, 3);
  for (const [x, z, h] of [[0.9, -1.2, 2.2], [0.9, 1.2, 2.2], [-0.9, -1.2, 2.6], [-0.9, 1.2, 2.6]]) box(0.08, h, 0.08, wd, x, 0, z, g);
  const roof = box(2.2, 0.05, 2.8, MAT.fabric(col, 'stripe', '#f2ecd8', 2, 2), 0, 2.38, 0, g); roof.rotation.z = -0.2;
  box(1.0, 0.8, 2.4, wd, 0.55, 0, 0, g);
  const cols = ['#e8823a', '#e8c84a', '#6aa83a', '#c83a3a', '#8a5a32', '#f2ecd8'];
  for (let i = 0; i < 6; i++) { const t = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.24, 0.05, 14), MAT.color('#c8a46a', 0.9)); t.position.set(0.55 + (i % 2 ? 0.2 : -0.2), 0.83, -0.95 + Math.floor(i / 2) * 0.95); g.add(t);
    const c = cols[(i + seed) % cols.length]; for (let k = 0; k < 7; k++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.06 + h1(i * 9 + k) * 0.03, 8, 6), MAT.color(c, 0.7)); s.position.set(t.position.x + (h1(k * 3 + i) - 0.5) * 0.3, 0.9 + (k > 4 ? 0.07 : 0), t.position.z + (h1(k * 7 + i) - 0.5) * 0.3); g.add(s); } }
  const kr = Q.karung(3, seed); kr.position.set(-0.4, 0, 0.6); kr.scale.setScalar(0.7); g.add(kr);
  return g;
}
export function sepeda(col = '#2a2a30') {
  const g = G(), fm = MAT.color(col, 0.5, 0.4), tm = MAT.color('#1a1a1e', 0.7), wh = [];
  for (const x of [-0.55, 0.55]) { const w = new THREE.Mesh(new THREE.TorusGeometry(0.33, 0.025, 6, 20), tm); w.position.set(x, 0.35, 0); g.add(w); wh.push(w); const sp = new THREE.Mesh(new THREE.CylinderGeometry(0.31, 0.31, 0.01, 8, 1, true), MAT.color('#b8b8c0', 0.3, 0.8)); sp.rotation.x = Math.PI / 2; sp.position.copy(w.position); g.add(sp); }
  const bar = (x0, y0, x1, y1) => { const L = Math.hypot(x1 - x0, y1 - y0), m = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, L, 6), fm); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, 0); m.rotation.z = Math.atan2(x0 - x1, y1 - y0); g.add(m); };
  bar(-0.55, 0.35, -0.05, 0.4); bar(-0.05, 0.4, -0.15, 0.85); bar(-0.15, 0.85, 0.45, 0.85); bar(-0.05, 0.4, 0.45, 0.85); bar(0.45, 0.85, 0.55, 0.35); bar(-0.55, 0.35, -0.15, 0.85); bar(0.45, 0.85, 0.42, 1.02);
  box(0.22, 0.05, 0.12, MAT.color('#3a2a22', 0.7), -0.15, 0.88, 0, g); const hb = box(0.03, 0.03, 0.5, fm, 0.42, 1.02, 0, g);
  g.userData.spin = (t) => wh.forEach((w) => { w.rotation.z = -t * 3; });
  return g;
}

// ---------------------------------------------------------------- Muara Baru (Jakarta tenggelam)
/** a neighbourhood mosque: square hall, green dome, small minaret, arched dark windows; `ruin` = stained, roofless porch */
export function masjid({ ruin = false } = {}) {
  const g = G(), wallC = ruin ? '#c8c0a8' : '#f2ecd8', wm = MAT.plaster(wallC, 2, 2), trim = MAT.plaster(ruin ? '#9a9480' : '#e0d6bc', 1, 1), dark = MAT.color('#24262a', 0.6);
  const body = mbox(9, 4.6, 9, wm, 2); body.position.set(0, 2.3, 0); g.add(body);
  box(9.6, 0.4, 9.6, trim, 0, 4.6, 0, g);
  if (ruin) { for (let i = 0; i < 9; i++) { const st = new THREE.Mesh(new THREE.PlaneGeometry(0.6 + h1(i) * 1.4, 1.2 + h1(i * 3) * 2.4), MAT.color(['#6a6a52', '#7a7058', '#5a6a5a'][i % 3], 1)); const side = i % 4, a = side * Math.PI / 2; st.rotation.y = a; st.position.set(Math.sin(a) * 4.51 + Math.cos(a) * (h1(i * 5) - 0.5) * 6, 0.9 + h1(i * 7) * 1.4, Math.cos(a) * 4.51 - Math.sin(a) * (h1(i * 5) - 0.5) * 6); g.add(st); } }
  for (let s = 0; s < 4; s++) { const a = s * Math.PI / 2; for (const u of [-2.6, 0, 2.6]) { const w = new THREE.Mesh(new THREE.PlaneGeometry(u === 0 ? 1.6 : 1.1, u === 0 ? 2.8 : 2.2), dark); w.rotation.y = a; w.position.set(Math.sin(a) * 4.52 + Math.cos(a) * u, u === 0 ? 1.6 : 2.2, Math.cos(a) * 4.52 - Math.sin(a) * u); g.add(w); const ar = new THREE.Mesh(new THREE.CircleGeometry(u === 0 ? 0.8 : 0.55, 16, 0, Math.PI), dark); ar.rotation.y = a; ar.position.set(w.position.x, (u === 0 ? 1.6 + 1.4 : 2.2 + 1.1), w.position.z); g.add(ar); } }
  const dm = new THREE.Mesh(new THREE.SphereGeometry(3.0, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), MAT.color(ruin ? '#4a7a5a' : '#2a8a5a', 0.5, 0.2)); dm.position.y = 5.0; dm.castShadow = true; g.add(dm);
  cyl(3.1, 3.1, 0.5, trim, 0, 4.9, 0, g, 24); cyl(0.06, 0.06, 1.0, MAT.color('#d8b048', 0.3, 0.8), 0, 7.9, 0, g, 6);
  const cr = new THREE.Mesh(new THREE.TorusGeometry(0.25, 0.05, 6, 16, Math.PI * 1.5), MAT.color('#d8b048', 0.3, 0.8)); cr.position.set(0, 9.0, 0); cr.rotation.z = 0.8; g.add(cr);
  const mn = new THREE.Group(); cyl(0.7, 0.8, 9, wm, 0, 0, 0, mn, 12); cyl(1.0, 1.0, 0.4, trim, 0, 7.4, 0, mn, 12); const cap = new THREE.Mesh(new THREE.ConeGeometry(0.8, 1.6, 12), MAT.color(ruin ? '#4a7a5a' : '#2a8a5a', 0.5)); cap.position.y = 9.8; mn.add(cap); mn.position.set(-4.2, 0, -4.2); g.add(mn);
  return g;
}
/** a concrete sea wall segment (length L along x), top walkway + railing */
export function tanggul(L = 60, h = 4.2, w = 1.6) {
  const g = G(), cm = MAT.plaster('#a8a498', L / 2, h / 2);
  const wl = mbox(L, h, w, cm, 2); wl.position.y = h / 2; g.add(wl);
  box(L, 0.15, w + 0.6, MAT.plaster('#b8b4a8', L / 2, 1), 0, h, 0, g);
  for (let x = -L / 2; x <= L / 2; x += 2.5) cyl(0.04, 0.04, 1.0, MAT.color('#c8c8cc', 0.4, 0.6), x, h + 0.15, -w / 2 - 0.2, g, 6);
  const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, L, 6), MAT.color('#c8c8cc', 0.4, 0.6)); rail.rotation.z = Math.PI / 2; rail.position.set(0, h + 1.1, -w / 2 - 0.2); g.add(rail);
  const stain = new THREE.Mesh(new THREE.PlaneGeometry(L, 1.4), MAT.color('#6a6a5a', 1)); stain.position.set(0, 0.7, -w / 2 - 0.01); stain.rotation.y = Math.PI; g.add(stain);
  return g;
}
/** electric water pump (sumur bor) with a pipe down into the ground and an outlet over a tub */
export function pompa() {
  const g = G(); box(0.5, 0.06, 0.35, MAT.color('#5a5a62', 0.6), 0, 0, 0, g); const m = cyl(0.14, 0.14, 0.32, MAT.color('#2a6ac8', 0.4, 0.4), 0, 0.06, 0, g, 12); m.rotation.z = Math.PI / 2; m.position.set(-0.05, 0.22, 0);
  box(0.18, 0.2, 0.2, MAT.color('#2a6ac8', 0.4, 0.4), 0.16, 0.06, 0, g); const p1 = cyl(0.035, 0.035, 1.2, MAT.color('#e8e8e8', 0.5), 0.3, -0.9, 0, g, 8);
  const p2 = cyl(0.03, 0.03, 0.8, MAT.color('#e8e8e8', 0.5), 0.3, 0.3, 0, g, 8); const p3 = cyl(0.03, 0.03, 0.6, MAT.color('#e8e8e8', 0.5), 0.6, 1.08, 0, g, 8); p3.rotation.z = Math.PI / 2;
  const tub = cyl(0.42, 0.38, 0.55, MAT.color('#3aa8c8', 0.5), 0.95, 0, 0, g, 16); const wtr = new THREE.Mesh(new THREE.CircleGeometry(0.39, 16), MAT.color('#9ad8e8', 0.1)); wtr.rotation.x = -Math.PI / 2; wtr.position.set(0.95, 0.5, 0); g.add(wtr);
  g.userData.outlet = [0.9, 1.06, 0];
  return g;
}
