// src3d/simpang.js — props for "Lampu Merah" (the first traffic signal, Westminster 1868) and the set `simpang`.
// Victorian London street pieces, Knight's gas signal, railway semaphore + steam train, a modern Jakarta traffic light,
// an early electric signal (Cleveland 1914), gag props. Every prop faces +z unless noted; vehicles drive along +x.
// Animated props expose userData.set(...) / userData.tick(t). Spawn in stories with W.prop(key, (L) => L.S.sinyal(), …).
import * as THREE from 'three';
import { MAT, box, cyl, mbox, tint } from './kit.js';
import * as H from './hidup.js';
import * as L5 from './lima.js';

const G = () => new THREE.Group();
const mesh = (geo, mat) => { const m = new THREE.Mesh(geo, mat); m.castShadow = true; m.receiveShadow = true; return m; };
const h1 = (n) => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
const ctex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
const glowMat = (col, k = 0) => new THREE.MeshStandardMaterial({ color: tint(col, -0.35), emissive: col, emissiveIntensity: k, roughness: 0.3 });
export const board = (txt, o = {}) => L5.board(txt, o);
export function sign(text, { w = 1.6, h = 0.45, bg = '#f2ecd8', fg = '#2a2622', font = 'bold 54px Georgia, serif', both = true } = {}) {
  const g = G(), mat = new THREE.MeshStandardMaterial({ map: L5.board(text, { w: 512, h: Math.max(64, Math.round(512 * h / w)), bg, fg, font }), roughness: 0.7 });
  const edge = MAT.color(tint(bg, -0.3), 0.7);
  const b = mesh(new THREE.BoxGeometry(w, h, 0.05), [edge, edge, edge, edge, mat, both ? mat : edge]); g.add(b); return g;
}

// ------------------------------------------------------------------ Knight's signal (Westminster, Dec 1868)
// ~6 m cast-iron pillar on a stone plinth, two red semaphore arms (day), a lantern with red + green gas lamps (night),
// a lever at the foot for the constable. userData.set({ arm: 0 lowered (go) → 1 raised (stop), red, green, burn, gone })
export function sinyal() {
  const g = G(), iron = MAT.color('#2c3a34', 0.45, 0.5), gold = MAT.color('#c9a54a', 0.35, 0.7), stone = MAT.plaster('#cfc6b0', 1, 1);
  const base = G(); g.add(base);
  box(1.5, 0.35, 1.5, stone, 0, 0, 0, base); box(1.15, 0.35, 1.15, stone, 0, 0.35, 0, base);
  const plinth = cyl(0.42, 0.5, 1.3, iron, 0, 0.7, 0, base, 8);
  for (const y of [0.72, 1.95]) cyl(0.54, 0.54, 0.1, gold, 0, y, 0, base, 8);
  const col = cyl(0.16, 0.24, 3.6, iron, 0, 2.0, 0, base, 10);
  for (const y of [2.6, 3.6, 4.6]) cyl(0.27, 0.27, 0.08, gold, 0, y, 0, base, 10);
  const cap = cyl(0.34, 0.2, 0.3, iron, 0, 5.6, 0, base, 10);
  // lantern
  const lan = G(); lan.position.y = 5.9; base.add(lan);
  box(0.62, 0.62, 0.62, MAT.color('#1e2622', 0.5, 0.4), 0, 0, 0, lan);
  const red = glowMat('#ff3020'), green = glowMat('#38ff70');
  for (const [mat, ang] of [[red, 0], [green, Math.PI / 2], [red, Math.PI], [green, -Math.PI / 2]]) { const l = mesh(new THREE.CircleGeometry(0.2, 16), mat); l.position.set(Math.sin(ang) * 0.315, 0.31, Math.cos(ang) * 0.315); l.rotation.y = ang; lan.add(l); }
  const roof = mesh(new THREE.ConeGeometry(0.5, 0.5, 4), iron); roof.rotation.y = Math.PI / 4; roof.position.y = 0.87; lan.add(roof);
  const fin = mesh(new THREE.SphereGeometry(0.09, 8, 6), gold); fin.position.y = 1.2; lan.add(fin);
  const lampL = new THREE.PointLight('#ff4a30', 0, 14, 1.6); lampL.position.y = 0.3; lan.add(lampL);
  // semaphore arms (pivot at the column top, both sides)
  const arms = []; for (const s of [-1, 1]) { const piv = G(); piv.position.set(s * 0.2, 5.35, 0); base.add(piv);
    const a = mesh(new THREE.BoxGeometry(1.5, 0.22, 0.06), MAT.color('#c8242a', 0.6)); a.position.x = s * 0.78; piv.add(a);
    const st = mesh(new THREE.BoxGeometry(0.16, 0.23, 0.065), MAT.color('#f4f0e6', 0.6)); st.position.x = s * 1.2; piv.add(st); piv.userData.s = s; arms.push(piv); }
  // lever + hand wheel at the foot (constable side, +z)
  const lev = G(); lev.position.set(0.35, 0.75, 0.55); base.add(lev); const rod = mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.9, 6), iron); rod.position.y = 0.45; lev.add(rod); const kn = mesh(new THREE.SphereGeometry(0.06, 6, 5), gold); kn.position.y = 0.92; lev.add(kn);
  const sign1 = sign('STOP', { w: 0.9, h: 0.26, bg: '#f2ecd8', fg: '#a01818', font: 'bold 70px Georgia, serif' }); sign1.position.set(0, 4.15, 0.27); base.add(sign1);
  const sign2 = sign('CAUTION', { w: 0.9, h: 0.22, bg: '#f2ecd8', fg: '#1a1a20', font: 'bold 56px Georgia, serif' }); sign2.position.set(0, 3.85, 0.27); base.add(sign2);
  // charred stump (after the blast)
  const stump = G(); stump.visible = false; g.add(stump); box(1.5, 0.35, 1.5, MAT.color('#3a3632', 0.9), 0, 0, 0, stump); const sb = cyl(0.42, 0.52, 1.2, MAT.color('#1a1816', 0.9), 0, 0.35, 0, stump, 8); sb.rotation.z = 0.06;
  for (let i = 0; i < 7; i++) { const sh = mesh(new THREE.BoxGeometry(0.1 + h1(i) * 0.2, 0.04, 0.2 + h1(i * 3) * 0.3), MAT.color('#2a2622', 0.9)); sh.position.set((h1(i * 5) - 0.5) * 3, 0.04, (h1(i * 7) - 0.5) * 3); sh.rotation.y = i; stump.add(sh); }
  g.userData.set = ({ arm = 0, red: r = 0, green: gr = 0, gone = false, burn = 0 } = {}) => {
    base.visible = !gone; stump.visible = gone;
    arms.forEach((p) => { p.rotation.z = p.userData.s * (-1.25 + 1.25 * arm); });
    lev.rotation.x = -0.5 + arm * 0.9;
    red.emissiveIntensity = r * 6; green.emissiveIntensity = gr * 6; lampL.intensity = Math.max(r, gr) * 14; lampL.color.set(r >= gr ? '#ff4a30' : '#40ff70');
    iron.color.set(burn > 0 ? tint('#2c3a34', -0.6 * burn) : '#2c3a34');
  };
  g.userData.set({ arm: 0 }); g.userData.top = 6.9; return g;
}

// ------------------------------------------------------------------ Victorian street pieces
export function lampuGas(h = 3.6) {
  const g = G(), iron = MAT.color('#1e2422', 0.5, 0.5);
  cyl(0.11, 0.14, 0.5, iron, 0, 0, 0, g, 8); cyl(0.05, 0.07, h - 0.5, iron, 0, 0.5, 0, g, 8); box(0.5, 0.04, 0.04, iron, 0, h - 0.65, 0, g);
  const glass = mesh(new THREE.CylinderGeometry(0.2, 0.13, 0.45, 4, 1, true), MAT.glow('#ffd590', 0.4)); glass.material = glass.material.clone(); glass.position.y = h + 0.2; glass.rotation.y = Math.PI / 4; g.add(glass);
  const cap = mesh(new THREE.ConeGeometry(0.26, 0.25, 4), iron); cap.rotation.y = Math.PI / 4; cap.position.y = h + 0.55; g.add(cap);
  g.userData.glass = glass; g.userData.noBakeGlass = true; glass.userData.noBake = true; return g;
}
export function hansom(col = '#1e1e24', seed = 1) { // horse + two-wheel hansom cab (cabby sits up behind) — faces +x
  const g = G(), k = H.kuda(['#6a4428', '#2a2220', '#8a5a34', '#c8b8a0'][seed % 4]); k.position.x = 1.7; g.add(k);
  const body = G(); g.add(body); const bm = MAT.color(col, 0.35, 0.2), trim = MAT.color('#c9a54a', 0.4, 0.6);
  const cab = mesh(new THREE.BoxGeometry(1.2, 1.3, 1.3), bm); cab.position.set(-0.5, 1.55, 0); body.add(cab);
  const roof = mesh(new THREE.BoxGeometry(1.35, 0.1, 1.4), bm); roof.position.set(-0.5, 2.25, 0); body.add(roof);
  for (const z of [-0.66, 0.66]) { const w = mesh(new THREE.PlaneGeometry(0.5, 0.45), MAT.color('#3a4650', 0.15, 0.4)); w.position.set(-0.45, 1.75, z * 1.001); w.rotation.y = z > 0 ? 0 : Math.PI; body.add(w); }
  box(1.25, 0.06, 1.35, trim, -0.5, 0.9, 0, body);
  const seat = mesh(new THREE.BoxGeometry(0.5, 0.12, 0.6), bm); seat.position.set(-1.2, 2.4, 0); body.add(seat);
  for (const z of [-0.2, 0.2]) { const sh = mesh(new THREE.CylinderGeometry(0.03, 0.03, 2.2, 5), MAT.wood('#5a3a22')); sh.rotation.z = Math.PI / 2 - 0.08; sh.position.set(0.9, 1.25, z); body.add(sh); }
  const wheels = []; for (const z of [-0.78, 0.78]) { const w = G(); w.position.set(-0.5, 0.85, z); body.add(w); const rim = mesh(new THREE.TorusGeometry(0.82, 0.045, 6, 22), MAT.color('#1a1a1e', 0.6)); w.add(rim); for (let i = 0; i < 6; i++) { const s = mesh(new THREE.BoxGeometry(0.03, 1.6, 0.03), MAT.color('#7a2a1a', 0.6)); s.rotation.z = i * Math.PI / 6; w.add(s); } wheels.push(w); }
  g.userData.tick = (t, moving = true) => { k.userData.tick && k.userData.tick(t, moving); wheels.forEach((w) => { w.rotation.z = moving ? -t * 3 : 0; }); };
  g.userData.seat = [-1.2, 2.45]; return g;
}
export function omnibus(col = '#2a6a3a', ad = 'PEARS SOAP', seed = 2) { // two-horse knifeboard omnibus — faces +x
  const g = G(); for (const z of [-0.45, 0.45]) { const k = H.kuda(['#6a4428', '#2a2220', '#8a5a34'][(seed + (z > 0)) % 3]); k.position.set(2.6, 0, z); k.scale.setScalar(0.92); g.add(k); }
  const bm = MAT.color(col, 0.5), cream = MAT.color('#efe4c8', 0.6), dark = MAT.color('#2a2622', 0.6);
  const body = mbox(3.6, 1.6, 1.8, bm, 2); body.position.set(-0.3, 1.55, 0); g.add(body);
  box(3.7, 0.1, 1.9, cream, -0.3, 2.35, 0, g); box(3.4, 0.5, 0.25, dark, -0.3, 2.45, 0, g);
  for (const z of [-0.91, 0.91]) { const w = mesh(new THREE.PlaneGeometry(3.2, 0.5), MAT.color('#3a4650', 0.15, 0.4)); w.position.set(-0.3, 1.85, z); w.rotation.y = z > 0 ? 0 : Math.PI; g.add(w);
    const ads = mesh(new THREE.PlaneGeometry(3.4, 0.42), new THREE.MeshStandardMaterial({ map: board(ad, { w: 512, h: 64, bg: '#f2d24a', fg: '#7a1a12', font: 'bold 44px Georgia, serif' }), roughness: 0.7 })); ads.position.set(-0.3, 2.9, z * 0.15); ads.rotation.y = z > 0 ? 0 : Math.PI; g.add(ads);
    const lo = mesh(new THREE.PlaneGeometry(3.2, 0.3), new THREE.MeshStandardMaterial({ map: board('BANK · CHARING CROSS', { w: 512, h: 48, bg: '#efe4c8', fg: '#2a2622', font: 'bold 30px Georgia, serif', border: false }), roughness: 0.7 })); lo.position.set(-0.3, 1.2, z * 1.002); lo.rotation.y = z > 0 ? 0 : Math.PI; g.add(lo); }
  const wheels = []; for (const [x, r] of [[-1.5, 0.62], [0.9, 0.5]]) for (const z of [-0.98, 0.98]) { const w = G(); w.position.set(x, r, z); g.add(w); w.add(mesh(new THREE.TorusGeometry(r, 0.045, 6, 20), MAT.color('#1a1a1e', 0.6))); for (let i = 0; i < 5; i++) { const s = mesh(new THREE.BoxGeometry(0.03, r * 2, 0.03), MAT.color('#c8a43a', 0.6)); s.rotation.z = i * Math.PI / 5; w.add(s); } wheels.push([w, r]); }
  g.userData.tick = (t, moving = true) => { g.children.forEach((c) => c.userData.tick && c.userData.tick(t, moving)); wheels.forEach(([w, r]) => { w.rotation.z = moving ? -t * 2.2 / r : 0; }); };
  g.userData.seats = [[-1.2, 2.75, 0], [0.4, 2.75, 0]]; g.userData.driver = [1.5, 2.6, 0]; return g;
}
export function gerobakBunga(seed = 1) { // flower barrow
  const g = G(), wd = MAT.wood('#7a5232', 1, 1, 4); box(1.6, 0.3, 0.9, wd, 0, 0.55, 0, g);
  for (const z of [-0.5, 0.5]) { const w = mesh(new THREE.TorusGeometry(0.32, 0.04, 6, 14), MAT.color('#2a2622')); w.position.set(0.5, 0.32, z); g.add(w); }
  for (const x of [-0.75]) for (const z of [-0.35, 0.35]) box(0.05, 0.55, 0.05, wd, x, 0, z, g);
  for (let i = 0; i < 26; i++) { const f = mesh(new THREE.SphereGeometry(0.09 + h1(i + seed) * 0.05, 6, 5), MAT.color(['#e83a5a', '#f2d24a', '#f4f0e6', '#c84ad0', '#ff8a3a'][i % 5], 0.7)); f.position.set(-0.65 + (i % 7) * 0.22, 0.92 + h1(i * 3) * 0.15, -0.3 + Math.floor(i / 7) * 0.2); g.add(f); }
  return g;
}
export function kiosKoran() { // newspaper stand with placards
  const g = G(), wd = MAT.wood('#3a4a3a', 1, 1, 4); box(1.2, 1.1, 0.6, wd, 0, 0, 0, g); box(1.3, 0.08, 0.7, MAT.color('#1e1e22'), 0, 1.1, 0, g);
  for (let i = 0; i < 6; i++) { const p = mesh(new THREE.BoxGeometry(0.34, 0.03, 0.45), MAT.color(['#f2ecd8', '#e8e0c8'][i % 2], 0.8)); p.position.set(-0.4 + (i % 3) * 0.4, 1.17 + Math.floor(i / 3) * 0.04, 0); p.rotation.y = (h1(i) - 0.5) * 0.3; g.add(p); }
  const pl = sign('THE TIMES · 1d', { w: 1.1, h: 0.38, bg: '#f4f0e6', fg: '#1a1a20', font: 'bold 52px Georgia, serif' }); pl.position.set(0, 0.6, 0.33); g.add(pl); return g;
}
export function tong(n = 3, seed = 1) { const g = G(); for (let i = 0; i < n; i++) { const b = cyl(0.3, 0.3, 0.8, MAT.wood('#7a5232', 1, 1, 8), (i % 2) * 0.62 - 0.3, 0, Math.floor(i / 2) * 0.62, g, 10); for (const y of [0.15, 0.65]) cyl(0.31, 0.31, 0.05, MAT.color('#2a2622', 0.5, 0.5), b.position.x, y, b.position.z, g, 10); } return g; }
export function bakAir() { const g = G(); box(2.0, 0.7, 0.7, MAT.plaster('#b8b0a0', 1, 1), 0, 0, 0, g); const w = mesh(new THREE.PlaneGeometry(1.85, 0.55), MAT.color('#4a6a7a', 0.1, 0.3)); w.rotation.x = -Math.PI / 2; w.position.y = 0.66; g.add(w); return g; }   // horse trough
export function keretaBayi() { // pram with a zebra-striped blanket ("zebra cross: coming soon")
  const g = G(), bm = MAT.color('#2a2a3a', 0.4); const bd = mesh(new THREE.SphereGeometry(0.42, 14, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), bm); bd.scale.set(1.3, 0.8, 0.8); bd.position.y = 0.85; g.add(bd);
  const hood = mesh(new THREE.SphereGeometry(0.42, 14, 10, Math.PI, Math.PI, 0, Math.PI / 2), bm); hood.position.set(-0.3, 0.86, 0); hood.rotation.z = 0.3; hood.scale.set(0.8, 0.9, 0.8); g.add(hood);
  const st = ctex(128, 128, (c, W, Hh) => { for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#111' : '#f4f4f0'; c.fillRect(i * 16, 0, 16, Hh); } });
  const bl = mesh(new THREE.BoxGeometry(0.7, 0.06, 0.62), new THREE.MeshStandardMaterial({ map: st, roughness: 0.9 })); bl.position.set(0.1, 0.88, 0); g.add(bl);
  for (const x of [-0.35, 0.35]) for (const z of [-0.3, 0.3]) { const w = mesh(new THREE.TorusGeometry(0.2, 0.025, 6, 14), MAT.color('#1a1a1e')); w.position.set(x, 0.2, z); g.add(w); }
  const hd = mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.7, 5), MAT.color('#c9a54a', 0.3, 0.7)); hd.position.set(0.7, 1.05, 0); hd.rotation.z = 0.7; g.add(hd); return g;
}
export function nisanTanggal(text = '1951') { const g = sign(text, { w: 1.4, h: 0.5, bg: '#f2d24a', fg: '#1a1a20', font: 'bold 64px Arial' }); return g; }

// facade texture: brick + sash windows (map) and a matching emissive map (warm lit windows) for night
const FAC = {};
function facadeMats(col, seed) {
  const key = col + seed; if (FAC[key]) return FAC[key];
  const W = 256, Hh = 512, win = [];
  const map = ctex(W, Hh, (c) => { c.fillStyle = col; c.fillRect(0, 0, W, Hh);
    for (let y = 0; y < Hh; y += 8) for (let x = (y / 8) % 2 ? 0 : 8; x < W; x += 16) { c.fillStyle = `rgba(0,0,0,${0.05 + h1(x * 3 + y + seed) * 0.08})`; c.fillRect(x, y, 15, 7); c.fillStyle = 'rgba(255,255,255,.08)'; c.fillRect(x, y + 7, 16, 1); }
    for (let row = 0; row < 3; row++) for (let k = 0; k < 3; k++) { const x = 22 + k * 80, y = 30 + row * 140, w = 52, h = 96; win.push([x, y, w, h]);
      c.fillStyle = '#e8e0cc'; c.fillRect(x - 8, y - 14, w + 16, 12); c.fillRect(x - 6, y + h, w + 12, 8);
      c.fillStyle = '#1e2a34'; c.fillRect(x, y, w, h); c.fillStyle = 'rgba(150,180,200,.35)'; c.fillRect(x + 4, y + 4, w / 2 - 6, h / 2 - 6);
      c.strokeStyle = '#f4f0e6'; c.lineWidth = 4; c.strokeRect(x, y, w, h); c.beginPath(); c.moveTo(x, y + h / 2); c.lineTo(x + w, y + h / 2); c.moveTo(x + w / 2, y); c.lineTo(x + w / 2, y + h); c.stroke(); } });
  const em = ctex(W, Hh, (c) => { c.fillStyle = '#000'; c.fillRect(0, 0, W, Hh); win.forEach(([x, y, w, h], i) => { if (h1(i * 7 + seed) < 0.62) { c.fillStyle = ['#ffb860', '#ffd590', '#ff9a40'][i % 3]; c.fillRect(x + 3, y + 3, w - 6, h - 6); } }); });
  const m = new THREE.MeshStandardMaterial({ map, emissiveMap: em, emissive: '#ffffff', emissiveIntensity: 0, roughness: 0.9 });
  return (FAC[key] = m);
}
export const facadeAll = () => Object.values(FAC);
const SHOPS = ['TOBACCONIST', 'THE RED LION', 'CHEMIST', 'TEA ROOMS', 'HATTER', 'BOOKSELLER', 'IRONMONGER', 'BAKER', 'TAILOR', 'POST OFFICE', 'OYSTERS', 'COFFEE HOUSE'];
const SHOPCOL = ['#2a4a3a', '#7a1a1a', '#1a2a4a', '#4a2a1a', '#2a2a2a', '#3a1a3a'];
/** a 3–4 storey terrace house, front face on +z at z = 0, width w, depth d, ground-floor shopfront with a sign + awning */
export function fasad({ w = 7, h = 12, d = 8, col = '#8a4a3a', seed = 1, shop = true } = {}) {
  const g = G(), fm = facadeMats(col, seed % 4), side = MAT.color(tint(col, -0.15), 0.9), stone = MAT.plaster('#d8ccb0', 1, 1);
  const body = mesh(new THREE.BoxGeometry(w, h - 3.2, d), [side, side, side, side, fm, side]); body.position.set(0, 3.2 + (h - 3.2) / 2, -d / 2); g.add(body);
  fm.map.repeat.set(Math.max(1, Math.round(w / 6)), 1); fm.emissiveMap.repeat.copy(fm.map.repeat); fm.map.wrapS = fm.emissiveMap.wrapS = THREE.RepeatWrapping;
  box(w + 0.3, 0.35, d + 0.3, stone, 0, h, -d / 2, g); box(w + 0.1, 0.25, 0.3, stone, 0, 3.15, 0.05, g);
  for (let i = 0; i < Math.max(1, Math.round(w / 3.5)); i++) { const x = -w / 2 + 1 + i * 3.5; box(0.7, 1.4, 0.6, MAT.brick(1, 1), x, h + 0.35, -d / 2, g); for (const k of [-0.15, 0.15]) cyl(0.08, 0.08, 0.4, MAT.color('#a85a3a', 0.8), x + k, h + 1.75, -d / 2, g, 6); }
  // ground floor: shopfront
  const sc = SHOPCOL[seed % SHOPCOL.length], sm = MAT.color(sc, 0.5), gl = mesh(new THREE.PlaneGeometry(w - 1.6, 2.0), new THREE.MeshStandardMaterial({ color: '#2a3a44', emissive: '#ffb060', emissiveIntensity: 0, roughness: 0.15, metalness: 0.3 }));
  box(w, 3.2, d, MAT.color(tint(col, -0.1), 0.9), 0, 0, -d / 2 - 0.02, g);
  box(w, 3.2, 0.12, sm, 0, 0, 0.06, g); gl.position.set(-0.4, 1.3, 0.13); g.add(gl); g.userData.shopGlass = gl;
  const door = mesh(new THREE.PlaneGeometry(1.0, 2.3), MAT.wood(tint(sc, -0.2), 1, 1, 3)); door.position.set(w / 2 - 0.8, 1.15, 0.13); g.add(door);
  if (shop) { const t = SHOPS[seed % SHOPS.length]; const sg = mesh(new THREE.PlaneGeometry(w - 0.4, 0.55), new THREE.MeshStandardMaterial({ map: board(t, { w: 512, h: 64, bg: sc, fg: '#e8c86a', font: 'bold 40px Georgia, serif', border: false }), roughness: 0.6 })); sg.position.set(0, 2.8, 0.14); g.add(sg);
    const aw = mesh(new THREE.PlaneGeometry(w - 0.6, 1.2), MAT.fabric(['#c8323a', '#2a5a3a', '#e8c86a', '#2a3a6a'][seed % 4], 'stripe', '#f4f0e6', 1, 1)); aw.material.side = THREE.DoubleSide; aw.rotation.x = -1.0; aw.position.set(0, 2.35, 0.55); g.add(aw); }
  g.userData.w = w; g.userData.d = d; return g;
}
/** Palace of Westminster stand-in: long gothic river front + clock tower (faces +z). Tower ≈ 60 m (scaled for the frame) */
export function parlemen() {
  const g = G(), sand = MAT.plaster('#d6c08a', 3, 3), dk = MAT.color('#8a7a52', 0.8), roofm = MAT.color('#4a5a5a', 0.6, 0.2);
  const tex = ctex(256, 256, (c, W, Hh) => { c.fillStyle = '#d6c08a'; c.fillRect(0, 0, W, Hh); for (let x = 0; x < W; x += 32) { c.fillStyle = '#b8a272'; c.fillRect(x, 0, 6, Hh); for (let y = 20; y < Hh; y += 64) { c.fillStyle = '#3a3a3e'; c.beginPath(); c.moveTo(x + 10, y + 44); c.lineTo(x + 10, y + 12); c.lineTo(x + 19, y); c.lineTo(x + 28, y + 12); c.lineTo(x + 28, y + 44); c.fill(); } } });
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(8, 2);
  const fm = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9 });
  const body = mesh(new THREE.BoxGeometry(90, 20, 14), [sand, sand, sand, sand, fm, sand]); body.position.set(0, 10, -7); g.add(body);
  const rf = mesh(new THREE.BoxGeometry(90, 3, 10), roofm); rf.position.set(0, 21.5, -7); g.add(rf);
  for (let x = -44; x <= 44; x += 4) { const p = mesh(new THREE.ConeGeometry(0.45, 3.2, 4), dk); p.position.set(x, 21.6, 0.2); g.add(p); }
  for (const x of [-30, 0, 30]) { const t = mesh(new THREE.BoxGeometry(6, 30, 6), sand); t.position.set(x, 15, -4); g.add(t); for (const sx of [-2.7, 2.7]) { const p = mesh(new THREE.ConeGeometry(0.6, 4, 4), dk); p.position.set(x + sx, 32, -1.2); g.add(p); } }
  // clock tower at the left end
  const T = G(); T.position.set(-52, 0, -6); g.add(T);
  const shaft = mesh(new THREE.BoxGeometry(9, 50, 9), fm); shaft.position.y = 25; T.add(shaft);
  const head = mesh(new THREE.BoxGeometry(11, 10, 11), sand); head.position.y = 55; T.add(head);
  const face = new THREE.MeshStandardMaterial({ map: ctex(128, 128, (c) => { c.fillStyle = '#f4efe0'; c.beginPath(); c.arc(64, 64, 60, 0, 7); c.fill(); c.strokeStyle = '#1a1a1a'; c.lineWidth = 4; c.stroke(); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; c.fillRect(64 + Math.cos(a) * 50 - 2, 64 + Math.sin(a) * 50 - 2, 5, 5); } c.lineWidth = 6; c.beginPath(); c.moveTo(64, 64); c.lineTo(64, 26); c.moveTo(64, 64); c.lineTo(90, 70); c.stroke(); }), emissive: '#fff0c0', emissiveIntensity: 0, roughness: 0.5 });
  for (const [x, z, ry] of [[0, 5.51, 0], [5.51, 0, Math.PI / 2], [-5.51, 0, -Math.PI / 2]]) { const f = mesh(new THREE.CircleGeometry(3.8, 24), face); f.position.set(x, 55, z); f.rotation.y = ry; T.add(f); }
  const belf = mesh(new THREE.BoxGeometry(9, 6, 9), dk); belf.position.y = 63; T.add(belf);
  const sp = mesh(new THREE.ConeGeometry(6.6, 16, 4), roofm); sp.rotation.y = Math.PI / 4; sp.position.y = 74; T.add(sp);
  for (const [x, z] of [[-4.6, -4.6], [4.6, -4.6], [-4.6, 4.6], [4.6, 4.6]]) { const p = mesh(new THREE.ConeGeometry(0.7, 6, 4), dk); p.position.set(x, 64, z); T.add(p); }
  g.userData.clock = face; return g;
}

// ------------------------------------------------------------------ railway
export function rel(L = 120) {
  const g = G(); const bal = mesh(new THREE.BoxGeometry(L, 0.25, 3.4), MAT.color('#8a8274', 1)); bal.position.y = 0.12; g.add(bal);
  const sl = new THREE.InstancedMesh(new THREE.BoxGeometry(0.25, 0.12, 2.6), MAT.wood('#4a3424', 1, 1, 2), Math.floor(L / 0.7)), d = new THREE.Object3D();
  for (let i = 0; i < sl.count; i++) { d.position.set(-L / 2 + i * 0.7, 0.3, 0); d.updateMatrix(); sl.setMatrixAt(i, d.matrix); } sl.receiveShadow = true; g.add(sl);
  for (const z of [-0.72, 0.72]) box(L, 0.12, 0.08, MAT.color('#7a7a80', 0.35, 0.8), 0, 0.36, z, g);
  return g;
}
export function sinyalKA() { // railway semaphore (arm points +x) with a lamp whose colour can change; set({ arm, col, k })
  const g = G(), wd = MAT.color('#e8e4da', 0.7), dk = MAT.color('#1e1e22', 0.6);
  cyl(0.09, 0.13, 6.2, wd, 0, 0, 0, g, 8); const piv = G(); piv.position.set(0.15, 5.6, 0); g.add(piv);
  const arm = mesh(new THREE.BoxGeometry(1.4, 0.24, 0.06), MAT.color('#c8242a', 0.6)); arm.position.x = 0.7; piv.add(arm); const st = mesh(new THREE.BoxGeometry(0.16, 0.25, 0.07), MAT.color('#f4f0e6')); st.position.x = 1.0; piv.add(st);
  const lamp = G(); lamp.position.set(0.15, 4.9, 0.12); g.add(lamp); box(0.36, 0.42, 0.3, dk, 0, -0.21, 0, lamp);
  const lens = glowMat('#ffffff'); const l = mesh(new THREE.CircleGeometry(0.2, 16), lens); l.position.set(0, 0, 0.16); lamp.add(l);
  const pl = new THREE.PointLight('#ffffff', 0, 16, 1.4); pl.position.set(0, 0, 0.5); lamp.add(pl); const halo = mesh(new THREE.SphereGeometry(0.32, 12, 8), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0, depthWrite: false })); halo.position.set(0, 0, 0.2); lamp.add(halo);
  const ladder = G(); g.add(ladder); for (let y = 0.4; y < 5.4; y += 0.35) box(0.4, 0.03, 0.03, dk, 0, y, 0.15, ladder);
  g.userData.set = ({ arm: a = 0, col = '#ffffff', k = 0 } = {}) => { piv.rotation.z = -0.8 * a; lens.emissive.set(col); lens.color.set(tint(col, -0.3)); lens.emissiveIntensity = k * 7; pl.color.set(col); pl.intensity = k * 16; halo.material.color.set(col); halo.material.opacity = k * 0.35; };
  g.userData.set({}); return g;
}
export function loko(col = '#2a5a3a') { // small tank engine + 2 carriages, faces +x; userData.tick(t) chimney puff handled by the set
  const g = G(), bm = MAT.color(col, 0.4, 0.3), blk = MAT.color('#1a1a1e', 0.5, 0.4), brass = MAT.color('#c9a54a', 0.3, 0.8), red = MAT.color('#a82a22', 0.6);
  const boiler = mesh(new THREE.CylinderGeometry(0.75, 0.75, 3.4, 18), bm); boiler.rotation.z = Math.PI / 2; boiler.position.set(1.0, 1.75, 0); g.add(boiler);
  const smk = cyl(0.22, 0.3, 1.1, blk, 2.3, 2.4, 0, g, 12); const dome = mesh(new THREE.SphereGeometry(0.32, 12, 8), brass); dome.position.set(0.9, 2.5, 0); g.add(dome);
  const cab = mbox(1.6, 2.1, 1.9, bm, 2); cab.position.set(-1.4, 2.1, 0); g.add(cab); box(1.9, 0.12, 2.1, blk, -1.4, 3.15, 0, g);
  box(5.6, 0.35, 2.0, red, -0.2, 0.75, 0, g); box(0.2, 0.5, 2.0, red, 2.75, 0.55, 0, g);
  const front = mesh(new THREE.CircleGeometry(0.72, 18), blk); front.rotation.y = Math.PI / 2; front.position.set(2.71, 1.75, 0); g.add(front);
  const hl = mesh(new THREE.SphereGeometry(0.14, 8, 6), MAT.glow('#fff4d0', 2)); hl.position.set(2.8, 2.65, 0); g.add(hl);
  const wheels = []; for (const x of [-1.2, 0.3, 1.7]) for (const z of [-0.85, 0.85]) { const w = mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.12, 16), red); w.rotation.x = Math.PI / 2; w.position.set(x, 0.6, z); g.add(w); wheels.push(w); }
  for (let c = 0; c < 2; c++) { const cx = -5.6 - c * 6.2, car = mbox(5.6, 2.2, 2.2, MAT.color(['#7a2a2a', '#3a2a5a'][c], 0.6), 2); car.position.set(cx, 2.0, 0); g.add(car); box(5.8, 0.15, 2.4, blk, cx, 3.1, 0, g);
    for (let i = 0; i < 4; i++) for (const z of [-1.11, 1.11]) { const wv = mesh(new THREE.PlaneGeometry(0.8, 0.7), MAT.glow('#ffd590', 0.15)); wv.position.set(cx - 2 + i * 1.3, 2.3, z); wv.rotation.y = z > 0 ? 0 : Math.PI; g.add(wv); }
    for (const x of [-1.8, 1.8]) for (const z of [-0.85, 0.85]) { const w = mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.1, 14), blk); w.rotation.x = Math.PI / 2; w.position.set(cx + x, 0.48, z); g.add(w); wheels.push(w); } }
  g.userData.tick = (t, moving = true) => { wheels.forEach((w) => { w.rotation.y = moving ? -t * 4 : 0; }); };
  g.userData.chimney = [2.3, 3.6, 0]; return g;
}
export function kotakSinyal(name = 'SIGNAL BOX') { // signal cabin on brick base
  const g = G(); box(4, 2.2, 3, MAT.brick(2, 1), 0, 0, 0, g); const up = mbox(4.2, 2.0, 3.2, MAT.wood('#e8dcc0', 2, 1, 8), 2); up.position.y = 3.2; g.add(up);
  for (let i = 0; i < 4; i++) { const w = mesh(new THREE.PlaneGeometry(0.85, 1.1), MAT.glow('#ffd590', 0.2)); w.position.set(-1.5 + i * 1.0, 3.3, 1.61); g.add(w); }
  const rf = mesh(new THREE.ConeGeometry(3.4, 1.3, 4), MAT.color('#5a3a2a', 0.7)); rf.rotation.y = Math.PI / 4; rf.scale.z = 0.75; rf.position.y = 4.85; g.add(rf);
  const s = sign(name, { w: 2.6, h: 0.4, bg: '#1a2a4a', fg: '#f4f0e6', font: 'bold 52px Georgia, serif' }); s.position.set(0, 2.45, 1.64); g.add(s); return g;
}
export function peron(L = 30) { const g = G(); box(L, 0.9, 3.5, MAT.plaster('#c8bca0', 6, 1), 0, 0, 0, g); box(L, 0.08, 0.3, MAT.color('#f2f0e6', 0.7), 0, 0.9, 1.6, g);
  for (let x = -L / 2 + 4; x < L / 2; x += 10) { const b = H.dressHouse ? null : null; const bn = mesh(new THREE.BoxGeometry(1.6, 0.08, 0.45), MAT.wood('#6a4428')); bn.position.set(x, 1.35, -1.0); g.add(bn); }
  return g; }

// ------------------------------------------------------------------ 1914 / modern
export function oto(col = '#1a1a1e', seed = 1) { // early motor car (brass-era tourer), faces +x
  const g = G(), bm = MAT.color(col, 0.35, 0.3), blk = MAT.color('#141416', 0.5), brass = MAT.color('#c9a54a', 0.3, 0.8);
  box(2.8, 0.5, 1.4, bm, 0, 0.55, 0, g); box(1.0, 0.6, 1.0, bm, 1.0, 1.05, 0, g); box(0.1, 0.65, 0.95, brass, 1.55, 0.95, 0, g);
  box(1.2, 0.55, 1.4, bm, -0.8, 1.05, 0, g); const top = mesh(new THREE.BoxGeometry(1.4, 0.06, 1.45), blk); top.position.set(-0.6, 2.05, 0); g.add(top);
  for (const x of [-1.25, 0.05]) for (const z of [-0.68, 0.68]) cyl(0.025, 0.025, 0.95, blk, x, 1.1, z, g, 4);
  const wheels = []; for (const x of [-0.9, 1.0]) for (const z of [-0.72, 0.72]) { const w = G(); w.position.set(x, 0.42, z); g.add(w); w.add(mesh(new THREE.TorusGeometry(0.36, 0.08, 8, 18), blk)); for (let i = 0; i < 6; i++) { const s = mesh(new THREE.BoxGeometry(0.03, 0.66, 0.03), MAT.wood('#c8a46a')); s.rotation.z = i * Math.PI / 6; w.add(s); } wheels.push(w); }
  for (const z of [-0.5, 0.5]) { const l = mesh(new THREE.CylinderGeometry(0.11, 0.09, 0.18, 10), brass); l.rotation.z = Math.PI / 2; l.position.set(1.65, 1.1, z); g.add(l); }
  const sw = mesh(new THREE.TorusGeometry(0.17, 0.02, 5, 12), blk); sw.position.set(0.3, 1.45, -0.3); sw.rotation.y = Math.PI / 2; sw.rotation.x = 0.4; g.add(sw);
  g.userData.tick = (t, moving = true) => { wheels.forEach((w) => { w.rotation.z = moving ? -t * 6 : 0; }); };
  g.userData.seat = [-0.1, 1.2]; return g;
}
export function sinyalListrik() { // Cleveland 1914 style: a post with a box of red + green electric lamps and STOP / MOVE plates; set({ red, green })
  const g = G(), pm = MAT.color('#2a2a2e', 0.5, 0.5); cyl(0.12, 0.16, 4.2, pm, 0, 0, 0, g, 8); box(0.6, 0.15, 0.6, pm, 0, 0, 0, g);
  const hd = G(); hd.position.y = 4.4; g.add(hd); box(0.7, 1.4, 0.7, MAT.color('#3a4a3a', 0.5, 0.3), 0, -0.7, 0, hd);
  const red = glowMat('#ff2a1a'), green = glowMat('#2aff6a');
  for (const ang of [0, Math.PI / 2, Math.PI, -Math.PI / 2]) { for (const [m, y] of [[red, 0.35], [green, -0.35]]) { const l = mesh(new THREE.CircleGeometry(0.2, 16), m); l.position.set(Math.sin(ang) * 0.355, y - 0.0, Math.cos(ang) * 0.355); l.rotation.y = ang; hd.add(l); } }
  const pl = new THREE.PointLight('#ff3020', 0, 12, 1.6); hd.add(pl);
  const s1 = sign('STOP', { w: 0.62, h: 0.2, bg: '#a01818', fg: '#ffffff', font: 'bold 70px Arial' }); s1.position.set(0, 0.6, 0.36); hd.add(s1);
  const s2 = sign('MOVE', { w: 0.62, h: 0.2, bg: '#1a6a2a', fg: '#ffffff', font: 'bold 70px Arial' }); s2.position.set(0, -1.6, 0.36); hd.add(s2);
  g.userData.set = ({ red: r = 0, green: gr = 0 } = {}) => { red.emissiveIntensity = r * 6; green.emissiveIntensity = gr * 6; pl.intensity = Math.max(r, gr) * 10; pl.color.set(r >= gr ? '#ff3020' : '#30ff70'); };
  g.userData.set({}); return g;
}
export function lampuModern() { // Jakarta traffic light: pole + overhead arm, 3 lamps + countdown display; set({ r, y, g, n, boom })
  const g = G(), pm = MAT.color('#c8c8cc', 0.4, 0.6), hm = MAT.color('#1a1a1e', 0.5, 0.2);
  cyl(0.13, 0.16, 5.6, pm, 0, 0, 0, g, 10); const arm = mesh(new THREE.CylinderGeometry(0.08, 0.1, 4.2, 8), pm); arm.rotation.z = Math.PI / 2; arm.position.set(-2.0, 5.4, 0); g.add(arm);
  const head = G(); head.position.set(-2.6, 4.5, 0.12); g.add(head); box(0.5, 1.5, 0.35, hm, 0, 0, 0, head);
  const mats = ['#ff2a1a', '#ffc21a', '#2aff6a'].map((c) => glowMat(c)); mats.forEach((m, i) => { const l = mesh(new THREE.CircleGeometry(0.17, 16), m); l.position.set(0, 1.25 - i * 0.48, 0.18); head.add(l); const vs = mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.18, 12, 1, true, -Math.PI / 2, Math.PI), hm); vs.rotation.x = Math.PI / 2; vs.position.set(0, 1.36 - i * 0.48, 0.26); head.add(vs); });
  const cv = document.createElement('canvas'); cv.width = 128; cv.height = 64; const ct = new THREE.CanvasTexture(cv); ct.colorSpace = THREE.SRGBColorSpace;
  const disp = mesh(new THREE.PlaneGeometry(0.7, 0.35), new THREE.MeshStandardMaterial({ map: ct, emissiveMap: ct, emissive: '#ffffff', emissiveIntensity: 1.6 })); disp.position.set(-1.3, 4.95, 0.3); g.add(disp); box(0.78, 0.43, 0.2, hm, -1.3, 4.73, 0.15, g);
  const lowHead = G(); lowHead.position.set(0, 2.6, 0.2); g.add(lowHead); box(0.4, 1.1, 0.3, hm, 0, 0, 0, lowHead); mats.forEach((m, i) => { const l = mesh(new THREE.CircleGeometry(0.12, 14), m); l.position.set(0, 0.9 - i * 0.34, 0.16); lowHead.add(l); });
  const pl = new THREE.PointLight('#ff2a1a', 0, 12, 1.6); pl.position.set(-2.6, 4.5, 1); g.add(pl);
  const plate = sign('JL. MERDEKA', { w: 1.3, h: 0.3, bg: '#1a5aa8', fg: '#ffffff', font: 'bold 60px Arial' }); plate.position.set(-0.9, 5.8, 0); g.add(plate);
  let lastN = null;
  g.userData.set = ({ r = 0, y = 0, g: gg = 0, n = null } = {}) => { mats[0].emissiveIntensity = r * 6; mats[1].emissiveIntensity = y * 6; mats[2].emissiveIntensity = gg * 6; pl.intensity = Math.max(r, y, gg) * 10; pl.color.set(r ? '#ff2a1a' : y ? '#ffc21a' : '#2aff6a');
    const txt = n == null ? '' : String(n); if (txt !== lastN) { lastN = txt; const c = cv.getContext('2d'); c.fillStyle = '#0a0a0c'; c.fillRect(0, 0, 128, 64); c.fillStyle = r ? '#ff3a2a' : '#3aff6a'; c.font = 'bold 54px monospace'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, 64, 34); ct.needsUpdate = true; } };
  g.userData.set({ r: 1, n: 90 }); g.userData.head = [-2.6, 4.5, 0.12]; return g;
}
export function ruko({ w = 6, col = '#e8dcc8', seed = 1, name = 'TOKO' } = {}) { // 2–3 storey Indonesian shophouse, front on +z
  const g = G(), st = 2 + (seed % 2), h = st * 3.3, wm = MAT.plaster(col, 2, 2); const b = mbox(w, h, 9, wm, 2); b.position.set(0, h / 2, -4.5); g.add(b);
  const gl = mesh(new THREE.PlaneGeometry(w - 1, 2.4), new THREE.MeshStandardMaterial({ color: '#3a4a54', emissive: '#ffe0b0', emissiveIntensity: 0, roughness: 0.2, metalness: 0.3 })); gl.position.set(0, 1.4, 0.02); g.add(gl); g.userData.shopGlass = gl;
  for (let s = 1; s < st; s++) for (let i = 0; i < 2; i++) { const wv = mesh(new THREE.PlaneGeometry(1.4, 1.4), MAT.color('#3a5060', 0.2, 0.3)); wv.position.set(-w / 4 + i * w / 2, s * 3.3 + 1.6, 0.02); g.add(wv); box(1.6, 0.1, 0.3, MAT.color('#f4f4f0'), -w / 4 + i * w / 2, s * 3.3 + 0.8, 0.12, g); }
  const sg = mesh(new THREE.PlaneGeometry(w - 0.3, 0.9), new THREE.MeshStandardMaterial({ map: board(name, { w: 512, h: 80, bg: ['#e8323a', '#f2d24a', '#2a6ae8', '#2fa86a', '#f4f4f0'][seed % 5], fg: seed % 5 === 1 || seed % 5 === 4 ? '#1a1a20' : '#ffffff', font: 'bold 48px Arial', border: false }), roughness: 0.6 })); sg.position.set(0, 3.0, 0.15); g.add(sg);
  const can = mesh(new THREE.PlaneGeometry(w, 1.4), MAT.color(['#2a6ae8', '#e8323a', '#2fa86a'][seed % 3], 0.7)); can.material = can.material.clone(); can.material.side = THREE.DoubleSide; can.rotation.x = -1.15; can.position.set(0, 2.55, 0.6); g.add(can);
  for (let i = 0; i < 2; i++) { const ac = mesh(new THREE.BoxGeometry(0.8, 0.5, 0.3), MAT.color('#e8e8ea', 0.5)); ac.position.set(-w / 2 + 1 + i * 2.5, 3.3 * st - 1.0, 0.2); g.add(ac); }
  return g;
}
export function zebra(w = 8, d = 3) { const g = G(), m = MAT.color('#f2f0e6', 0.6); const mm = m.clone(); Object.assign(mm, { polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 }); for (let x = -w / 2 + 0.3; x < w / 2; x += 0.9) { const s = new THREE.Mesh(new THREE.PlaneGeometry(0.5, d), mm); s.rotation.x = -Math.PI / 2; s.position.set(x, 0.035, 0); s.receiveShadow = true; g.add(s); } return g; }

// ------------------------------------------------------------------ gags
export function kalender(year = '1869') { const g = G(); box(1.4, 1.8, 0.12, MAT.color('#f4f0e6', 0.8), 0, 0, 0, g);
  const top = mesh(new THREE.PlaneGeometry(1.4, 0.45), new THREE.MeshStandardMaterial({ map: board('JANUARI', { w: 512, h: 160, bg: '#c8242a', fg: '#ffffff', font: 'bold 96px Georgia, serif', border: false }) })); top.position.set(0, 1.55, 0.065); g.add(top);
  const n = mesh(new THREE.PlaneGeometry(1.3, 1.1), new THREE.MeshStandardMaterial({ map: board(year, { w: 512, h: 420, bg: '#f4f0e6', fg: '#1a1a20', font: 'bold 200px Georgia, serif', border: false }) })); n.position.set(0, 0.7, 0.065); g.add(n); return g; }
export function bohlam(col = '#ffc21a') { // giant lamp bulb (the late yellow) on a crate
  const g = G(), gl = mesh(new THREE.SphereGeometry(0.9, 20, 14), new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 1.4, roughness: 0.2 })); gl.position.y = 2.1; g.add(gl);
  const neck = cyl(0.42, 0.55, 0.6, MAT.color('#b8b8c0', 0.3, 0.8), 0, 1.0, 0, g, 14); for (let i = 0; i < 4; i++) cyl(0.45, 0.45, 0.05, MAT.color('#8a8a92', 0.3, 0.8), 0, 1.05 + i * 0.13, 0, g, 14);
  box(1.4, 1.0, 1.4, MAT.wood('#a8784a', 1, 1, 5), 0, 0, 0, g); g.userData.glow = gl; return g; }
export function benderaPutih() { const g = G(); cyl(0.03, 0.03, 2.6, MAT.wood('#8a6a42'), 0, 0, 0, g, 5); const f = mesh(new THREE.PlaneGeometry(1.1, 0.7, 8, 1), MAT.color('#f4f4f0', 0.8)); f.material = f.material.clone(); f.material.side = THREE.DoubleSide; f.position.set(0.58, 2.25, 0); g.add(f);
  g.userData.tick = (t) => { const p = f.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i); p.setZ(i, Math.sin(t * 6 + x * 5) * 0.08 * (x + 0.55)); } p.needsUpdate = true; }; return g; }
export function topi() { const g = G(), m = MAT.color('#1a1a1e', 0.5); cyl(0.17, 0.17, 0.32, m, 0, 0.02, 0, g, 14); cyl(0.3, 0.3, 0.025, m, 0, 0, 0, g, 16); return g; }   // flying top hat
