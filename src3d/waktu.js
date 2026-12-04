// src3d/waktu.js — props for "Penjual Waktu" (waktu-id): Ruth Belville, the Greenwich Time Lady.
// Giant personified pocket chronometer "Arnold", the 24-hour gate clock of the Royal Observatory, a Flamsteed-House
// stand-in with the red time ball, a watchmaker's window (clock rack + longcase clock), a tea table, a chamber pot gag,
// flying newspapers. Every prop faces +z unless noted. Animated props expose userData.set(...) / userData.tick(t).
// Spawn in stories with W.prop(key, (L) => L.WK.arloji(), …).
import * as THREE from 'three';
import { MAT, box, cyl, tint } from './kit.js';
import * as L5 from './lima.js';

const G = () => new THREE.Group();
const mesh = (geo, mat) => { const m = new THREE.Mesh(geo, mat); m.castShadow = true; m.receiveShadow = true; return m; };
const h1 = (n) => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
const ctex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
const ROM = ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
const dialTex = (o = {}) => ctex(512, 512, (c, W) => {
  const r = W / 2; c.fillStyle = o.bg || '#f6f0e0'; c.beginPath(); c.arc(r, r, r - 2, 0, 7); c.fill();
  c.strokeStyle = o.fg || '#1a1a20'; c.lineWidth = 6; c.beginPath(); c.arc(r, r, r - 26, 0, 7); c.stroke(); c.lineWidth = 2; c.beginPath(); c.arc(r, r, r - 44, 0, 7); c.stroke();
  const n = o.n || 12; for (let i = 0; i < n * 5; i++) { const a = i / (n * 5) * Math.PI * 2; c.lineWidth = i % 5 ? 2 : 5; c.beginPath(); c.moveTo(r + Math.sin(a) * (r - 28), r - Math.cos(a) * (r - 28)); c.lineTo(r + Math.sin(a) * (r - (i % 5 ? 40 : 46)), r - Math.cos(a) * (r - (i % 5 ? 40 : 46))); c.stroke(); }
  c.fillStyle = o.fg || '#1a1a20'; c.textAlign = 'center'; c.textBaseline = 'middle';
  for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, t = o.labels ? o.labels[i] : ROM[i]; c.font = `bold ${o.fs || 52}px Georgia, serif`; c.fillText(t, r + Math.sin(a) * (r - 92), r - Math.cos(a) * (r - 92)); }
  if (o.text) { c.font = 'italic bold 34px Georgia, serif'; c.fillText(o.text, r, r + 120); }
  if (o.text2) { c.font = 'bold 22px Georgia, serif'; c.fillText(o.text2, r, r - 112); }
  // small seconds dial
  if (o.sub) { c.lineWidth = 3; c.beginPath(); c.arc(r, r + 150, 40, 0, 7); c.stroke(); }
});
const hand = (len, wdt, mat, z) => { const g = G(), m = mesh(new THREE.BoxGeometry(wdt, len, 0.02), mat); m.position.y = len * 0.42; g.add(m); g.position.z = z; return g; };

/** "Arnold": a pocket chronometer as a 2 m tall character (case Ø 1.6 m, bow on top), googly eyes + brows on the bezel.
 *  userData.set({ h: hours (float, 0–12), eyes: 0 open … 1 shut, look: -1…1, brow: -1 angry … 1 surprised }) */
export function arloji({ r = 0.8, col = '#c8ccd2' } = {}) {
  const g = G(), metal = new THREE.MeshStandardMaterial({ color: col, roughness: 0.28, metalness: 0.85 }), dark = MAT.color('#1a1a20', 0.5);
  const caseM = mesh(new THREE.CylinderGeometry(r, r, 0.26, 48), metal); caseM.rotation.x = Math.PI / 2; caseM.position.y = r + 0.12; g.add(caseM);
  const bez = mesh(new THREE.TorusGeometry(r * 0.97, 0.06, 10, 48), metal); bez.position.set(0, r + 0.12, 0.13); g.add(bez);
  const dial = mesh(new THREE.CircleGeometry(r * 0.92, 48), new THREE.MeshStandardMaterial({ map: dialTex({ text: 'Arnold', text2: 'JOHN ARNOLD · LONDON', sub: true }), roughness: 0.5 })); dial.position.set(0, r + 0.12, 0.135); g.add(dial);
  const glass = mesh(new THREE.SphereGeometry(r * 0.93, 32, 12, 0, Math.PI * 2, 0, 0.5), new THREE.MeshStandardMaterial({ color: '#ffffff', transparent: true, opacity: 0.12, roughness: 0.05, metalness: 0.2, depthWrite: false })); glass.rotation.x = Math.PI / 2; glass.scale.z = 0.25; glass.position.set(0, r + 0.12, 0.12); glass.castShadow = false; g.add(glass);
  const stem = cyl(0.07, 0.07, 0.18, metal, 0, 2 * r + 0.1, 0, g, 12); const crown = cyl(0.13, 0.13, 0.12, metal, 0, 2 * r + 0.26, 0, g, 16); void stem; void crown;
  const bow = mesh(new THREE.TorusGeometry(0.26, 0.04, 8, 32), metal); bow.position.set(0, 2 * r + 0.62, 0); g.add(bow);
  const hm = MAT.color('#1a1a3a', 0.4, 0.4), H = hand(r * 0.5, 0.07, hm, 0.15), M = hand(r * 0.75, 0.05, hm, 0.16), sec = hand(r * 0.2, 0.015, MAT.color('#a81a1a', 0.5), 0.15);
  for (const x of [H, M]) { x.position.x = 0; x.position.y = r + 0.12; g.add(x); } sec.position.set(0, r + 0.12 - r * 0.29, 0); g.add(sec);
  const pin = cyl(0.04, 0.04, 0.04, hm, 0, 0, 0, null, 10); pin.rotation.x = Math.PI / 2; pin.position.set(0, r + 0.12, 0.17); g.add(pin);
  // googly eyes on the upper bezel + brows
  const eyes = []; const white = MAT.color('#ffffff', 0.3), pupilM = MAT.color('#101014', 0.3), lidM = metal;
  for (const sx of [-1, 1]) { const e = G(); e.position.set(sx * r * 0.36, r * 1.98 - 0.05, 0.2); g.add(e);
    const w = mesh(new THREE.SphereGeometry(0.2, 20, 14), white); w.scale.z = 0.6; e.add(w);
    const p = mesh(new THREE.SphereGeometry(0.09, 14, 10), pupilM); p.position.z = 0.11; e.add(p);
    const lid = mesh(new THREE.SphereGeometry(0.215, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), lidM); lid.scale.z = 0.62; e.add(lid);
    const br = mesh(new THREE.BoxGeometry(0.3, 0.05, 0.05), dark); br.position.set(0, 0.28, 0.08); e.add(br);
    eyes.push({ e, p, lid, br, sx }); }
  const st = { h: 10.15, eyes: 0, look: 0, brow: 0 };
  const apply = (t = 0) => {
    const hh = st.h; H.rotation.z = -(hh / 12) * Math.PI * 2; M.rotation.z = -((hh % 1)) * Math.PI * 2; sec.rotation.z = -t * Math.PI * 2 / 60 * 6;
    const blink = (t % 3.7) < 0.12 ? 1 : st.eyes;
    for (const { p, lid, br, sx } of eyes) { p.position.x = st.look * 0.07; p.position.y = Math.sin(t * 1.3) * 0.015; lid.rotation.x = -Math.PI / 2 + (1 - blink) * -1.4 - 0.2; lid.visible = blink > 0.02;
      br.position.y = 0.28 + st.brow * 0.06; br.rotation.z = -sx * (st.brow < 0 ? -st.brow * 0.45 : 0) + sx * (st.brow > 0 ? st.brow * 0.1 : 0); }
  };
  g.userData.set = (o = {}) => { Object.assign(st, o); apply(st._t || 0); };
  g.userData.tick = (t) => { st._t = t; apply(t); };
  apply(0); return g;
}

/** the 24-hour gate clock on a brick wall pier with a small roof (faces +z). Wall 5 m wide, clock Ø 1.6 m at 2.6 m. */
export function jam24() {
  const g = G(), brick = MAT.brick(3, 2), stone = MAT.plaster('#e8dcc4', 1, 1);
  box(5, 3.6, 0.7, brick, 0, 0, -0.35, g); box(5.3, 0.3, 0.9, stone, 0, 3.6, -0.35, g);
  const lab = Array.from({ length: 24 }, (_, i) => String(i === 0 ? 24 : i));
  // 24-h dial: 0/24 at the top
  const tex = dialTex({ bg: '#1a1a1e', fg: '#f2d88a', n: 24, labels: lab, fs: 34 });
  const face = mesh(new THREE.CircleGeometry(0.8, 48), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.5 })); face.position.set(0, 2.45, 0.02); g.add(face);
  const rim = mesh(new THREE.TorusGeometry(0.82, 0.06, 8, 48), new THREE.MeshStandardMaterial({ color: '#b8923a', roughness: 0.3, metalness: 0.8 })); rim.position.set(0, 2.45, 0.03); g.add(rim);
  const hm = MAT.color('#f2d88a', 0.3, 0.6), Hh = hand(0.45, 0.07, hm, 0.05), Mm = hand(0.65, 0.045, hm, 0.06); Hh.position.y = Mm.position.y = 2.45; g.add(Hh, Mm);
  const pl = mesh(new THREE.PlaneGeometry(2.6, 0.32), new THREE.MeshStandardMaterial({ map: L5.board('GREENWICH MEAN TIME', { w: 512, h: 64, bg: '#1a1a1e', fg: '#f2d88a', font: 'bold 38px Georgia, serif', border: false }), roughness: 0.6 })); pl.position.set(0, 1.35, 0.02); g.add(pl);
  for (const sx of [-1, 1]) { box(0.7, 4.3, 0.9, MAT.brick(1, 2), sx * 2.85, 0, -0.35, g); const ball = mesh(new THREE.SphereGeometry(0.28, 14, 10), stone); ball.position.set(sx * 2.85, 4.6, -0.35); g.add(ball); }
  g.userData.set = (o = {}) => { const h = o.h ?? 9; Hh.rotation.z = -(h / 24) * Math.PI * 2; Mm.rotation.z = -(h % 1) * Math.PI * 2; };
  g.userData.set({ h: 9 }); return g;
}

/** iron gate between two piers (opening along x, 3.2 m) */
export function gerbang(w = 3.2) {
  const g = G(), iron = MAT.color('#1e2422', 0.5, 0.5);
  for (let x = -w / 2; x <= w / 2 + 1e-3; x += 0.16) cyl(0.025, 0.025, 2.2, iron, x, 0, 0, g, 6);
  box(w, 0.06, 0.06, iron, 0, 0.3, 0, g); box(w, 0.06, 0.06, iron, 0, 1.9, 0, g);
  for (let x = -w / 2; x <= w / 2 + 1e-3; x += 0.16) { const s = mesh(new THREE.ConeGeometry(0.04, 0.14, 6), MAT.color('#b8923a', 0.3, 0.7)); s.position.set(x, 2.27, 0); g.add(s); }
  return g;
}

/** Royal Observatory stand-in: red-brick Flamsteed-style house with stone quoins, two turrets, the red time ball on a
 *  mast, and a white observatory dome beside it (faces +z, ≈ 22 m wide). userData.set({ ball: 0 bottom … 1 top }) */
export function observatorium() {
  const g = G(), brick = MAT.brick(6, 3), stone = MAT.plaster('#efe6d2', 2, 2), roof = MAT.color('#4a5452', 0.6, 0.2), lead = MAT.color('#5a6460', 0.5, 0.3);
  box(12, 8, 8, brick, 0, 0, -4, g); box(12.4, 0.4, 8.4, stone, 0, 8, -4, g);
  for (const sx of [-1, 1]) box(0.5, 8, 0.5, stone, sx * 6, 0, 0, g);
  // windows
  const win = new THREE.MeshStandardMaterial({ color: '#2a3440', roughness: 0.2, metalness: 0.3, emissive: '#ffc070', emissiveIntensity: 0 });
  for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) { const w = mesh(new THREE.PlaneGeometry(1.1, 1.9), win); w.position.set(-4.2 + i * 2.8, 1.6 + j * 3.2 + 0.95, 0.02); g.add(w); box(1.3, 0.15, 0.1, stone, -4.2 + i * 2.8, 1.5 + j * 3.2, 0.05, g); }
  // central upper storey (octagon room) + turrets
  box(6, 4, 6, brick, 0, 8.4, -4, g); box(6.4, 0.35, 6.4, stone, 0, 12.4, -4, g);
  for (const sx of [-1, 1]) { const t = G(); t.position.set(sx * 4.6, 8.4, -1.2); g.add(t); cyl(1.1, 1.1, 3.2, brick, 0, 0, 0, t, 8); const d = mesh(new THREE.SphereGeometry(1.2, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), lead); d.position.y = 3.2; t.add(d); const f = mesh(new THREE.ConeGeometry(0.12, 0.9, 6), lead); f.position.y = 4.6; t.add(f); }
  // time ball mast
  cyl(0.12, 0.12, 6.5, MAT.color('#2a2a2e', 0.5, 0.5), 0, 12.7, -4, g, 8);
  for (const k of [0, 1]) { const bar = mesh(new THREE.BoxGeometry(1.6, 0.06, 0.06), MAT.color('#2a2a2e', 0.5, 0.5)); bar.position.set(0, 13.0 + k * 0.15, -4); bar.rotation.y = k * Math.PI / 2; g.add(bar); }
  const ball = mesh(new THREE.SphereGeometry(0.75, 20, 14), new THREE.MeshStandardMaterial({ color: '#c8242a', roughness: 0.4 })); ball.position.set(0, 14.4, -4); g.add(ball); ball.userData.noBake = true;
  const vane = mesh(new THREE.BoxGeometry(0.9, 0.04, 0.3), MAT.color('#b8923a', 0.3, 0.7)); vane.position.set(0, 19.3, -4); g.add(vane);
  // dome building to the right
  const D = G(); D.position.set(12.5, 0, -3); g.add(D);
  cyl(3.6, 3.6, 7, stone, 0, 0, 0, D, 20); box(7.6, 0.4, 7.6, brick, 0, 7, 0, D);
  const dome = mesh(new THREE.SphereGeometry(3.4, 24, 14, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#e8ecee', roughness: 0.35, metalness: 0.4 })); dome.position.y = 7.4; D.add(dome);
  const slit = mesh(new THREE.BoxGeometry(0.9, 3.6, 3.6), MAT.color('#1a1a20', 0.8)); slit.position.set(0, 9.0, 1.2); slit.rotation.x = -0.55; D.add(slit);
  // low wing to the left
  box(8, 5, 7, brick, -10, 0, -4, g); const rf = mesh(new THREE.BoxGeometry(8.4, 0.3, 7.4), roof); rf.position.set(-10, 5.15, -4); g.add(rf);
  g.userData.set = (o = {}) => { ball.position.y = 13.4 + (o.ball ?? 1) * 5.2; };
  g.userData.set({ ball: 1 }); g.userData.win = win; return g;
}

/** watchmaker's shop window: back board with eight wall clocks of different shapes, a longcase clock beside it */
export function rakJam(seed = 1) {
  const g = G(), wood = MAT.wood('#5a3a22', 1, 1, 4);
  box(2.6, 2.2, 0.12, wood, 0, 0.4, -0.1, g);
  const cols = ['#f6f0e0', '#f2e8c8', '#ffffff', '#efe4cc'];
  for (let i = 0; i < 8; i++) { const x = -0.95 + (i % 4) * 0.63, y = 1.05 + Math.floor(i / 4) * 0.95, rr = 0.2 + h1(i + seed) * 0.08;
    const rim = mesh(new THREE.CylinderGeometry(rr + 0.04, rr + 0.04, 0.08, 24), MAT.wood(['#7a4a2a', '#3a2a1e', '#b8923a', '#5a3a22'][i % 4], 1, 1, 2)); rim.rotation.x = Math.PI / 2; rim.position.set(x, y, 0); g.add(rim);
    const f = mesh(new THREE.CircleGeometry(rr, 24), new THREE.MeshStandardMaterial({ map: dialTex({ bg: cols[i % 4] }), roughness: 0.5 })); f.position.set(x, y, 0.045); g.add(f);
    const hh = h1(i * 3 + seed) * 12; for (const [L, a] of [[rr * 0.55, hh / 12], [rr * 0.8, hh % 1]]) { const hnd = mesh(new THREE.BoxGeometry(0.02, L, 0.01), MAT.color('#1a1a20', 0.5)); hnd.geometry.translate(0, L / 2, 0); hnd.position.set(x, y, 0.055); hnd.rotation.z = -a * Math.PI * 2; g.add(hnd); } }
  g.add(longcase(seed)); g.children[g.children.length - 1].position.set(1.75, 0, 0);
  return g;
}
export function longcase(seed = 1) {
  const g = G(), wood = MAT.wood(['#5a3a22', '#7a4a2a', '#3a2a1e'][seed % 3], 1, 2, 3);
  box(0.62, 0.5, 0.42, wood, 0, 0, 0, g); box(0.48, 1.3, 0.34, wood, 0, 0.5, 0, g); box(0.62, 0.62, 0.42, wood, 0, 1.8, 0, g); box(0.7, 0.12, 0.48, wood, 0, 2.42, 0, g);
  const f = mesh(new THREE.CircleGeometry(0.24, 24), new THREE.MeshStandardMaterial({ map: dialTex(), roughness: 0.5 })); f.position.set(0, 2.11, 0.215); g.add(f);
  const pend = mesh(new THREE.CircleGeometry(0.08, 16), new THREE.MeshStandardMaterial({ color: '#d8b04a', metalness: 0.8, roughness: 0.3 })); pend.position.set(0, 0.85, 0.175); g.add(pend);
  return g;
}

/** tea table: round table, teapot, two cups (top at 0.75 m) */
export function mejaTeh() {
  const g = G(), wood = MAT.wood('#6a4228', 1, 1, 3), china = MAT.color('#f4f2ec', 0.25), blue = MAT.color('#3a5aa8', 0.3);
  cyl(0.45, 0.45, 0.05, MAT.fabric('#f4f0e6', 'plain', '#ffffff', 1, 1), 0, 0.72, 0, g, 24); cyl(0.05, 0.05, 0.72, wood, 0, 0, 0, g, 8); cyl(0.25, 0.3, 0.04, wood, 0, 0, 0, g, 12);
  const pot = mesh(new THREE.SphereGeometry(0.12, 16, 12), blue); pot.scale.y = 0.85; pot.position.set(0, 0.86, 0); g.add(pot); const sp = cyl(0.015, 0.03, 0.12, blue, 0.13, 0.82, 0, g, 8); sp.rotation.z = -0.9;
  for (const [x, z] of [[-0.25, 0.12], [0.22, 0.2]]) { cyl(0.05, 0.04, 0.07, china, x, 0.77, z, g, 12); cyl(0.08, 0.08, 0.01, china, x, 0.765, z, g, 14); }
  return g;
}

/** chamber pot ("pispot"): white enamel with a blue rim and a handle (≈ 0.5 m Ø at scale 1) */
export function pispot() {
  const g = G(), enamel = new THREE.MeshStandardMaterial({ color: '#f6f4ee', roughness: 0.25 }), rim = MAT.color('#2a4a9a', 0.3);
  const pts = []; for (let i = 0; i <= 12; i++) { const u = i / 12; pts.push(new THREE.Vector2(0.18 + Math.sin(u * Math.PI * 0.9) * 0.08 + u * 0.02, u * 0.3)); }
  const body = mesh(new THREE.LatheGeometry(pts, 28), enamel); body.material.side = THREE.DoubleSide; g.add(body);
  const lip = mesh(new THREE.TorusGeometry(0.235, 0.022, 8, 32), rim); lip.rotation.x = Math.PI / 2; lip.position.y = 0.3; g.add(lip);
  const hd = mesh(new THREE.TorusGeometry(0.08, 0.018, 8, 16, Math.PI * 1.2), enamel); hd.position.set(0.27, 0.17, 0); hd.rotation.z = -Math.PI * 0.6; g.add(hd);
  cyl(0.15, 0.15, 0.015, enamel, 0, 0, 0, g, 24);
  return g;
}

/** flying newspapers around (0,0,0) within radius r: n sheets fluttering; tick(t) */
export function koranTerbang(n = 14, r = 2.4, seed = 3) {
  const g = G(); const tex = ctex(256, 180, (c, W, Hh) => { c.fillStyle = '#eeeadc'; c.fillRect(0, 0, W, Hh); c.fillStyle = '#1a1a20'; c.font = 'bold 34px Georgia, serif'; c.textAlign = 'center'; c.fillText('THE TIMES', W / 2, 38); c.fillRect(10, 48, W - 20, 3); c.font = 'bold 20px Georgia, serif'; c.fillText('THE TIME LADY!', W / 2, 76); for (let y = 92; y < Hh - 8; y += 10) { c.fillStyle = 'rgba(30,30,30,.45)'; c.fillRect(12, y, W / 2 - 18, 4); c.fillRect(W / 2 + 6, y, W / 2 - 18, 4); } });
  const mat = new THREE.MeshStandardMaterial({ map: tex, side: THREE.DoubleSide, roughness: 0.9 });
  const sheets = []; for (let i = 0; i < n; i++) { const m = mesh(new THREE.PlaneGeometry(0.62, 0.44), mat); g.add(m); sheets.push(m); }
  g.userData.tick = (t) => { sheets.forEach((m, i) => { const a = h1(i + seed) * 6.283 + t * (0.4 + h1(i * 3) * 0.5), rr = r * (0.4 + h1(i * 7) * 0.6); m.position.set(Math.cos(a) * rr, 0.6 + ((t * (0.3 + h1(i * 5) * 0.4) + h1(i * 11)) % 1) * 3.4, Math.sin(a) * rr * 0.6); m.rotation.set(t * (1 + h1(i)) + i, t * 1.7 + i * 2, Math.sin(t * 3 + i) * 0.6); }); };
  g.userData.tick(0); return g;
}

/** a crowd-control rope / press barrier + camera on a tripod (box camera with bellows) */
export function kameraKuno() {
  const g = G(), wood = MAT.wood('#6a4228', 1, 1, 3), blk = MAT.color('#1a1a1e', 0.5);
  for (let i = 0; i < 3; i++) { const a = i / 3 * Math.PI * 2, l = mesh(new THREE.CylinderGeometry(0.02, 0.025, 1.45, 6), wood); l.position.set(Math.cos(a) * 0.22, 0.7, Math.sin(a) * 0.22); l.rotation.set(Math.sin(a) * 0.16, 0, -Math.cos(a) * 0.16); g.add(l); }
  box(0.3, 0.3, 0.32, wood, 0, 1.42, 0, g); box(0.22, 0.22, 0.2, blk, 0, 1.46, 0.24, g); cyl(0.06, 0.06, 0.1, MAT.color('#b8923a', 0.3, 0.7), 0, 1.51, 0.38, g, 12).rotation.x = Math.PI / 2;
  return g;
}

/** "telegraph" time-signal box on a post with a dial and wires stub (Standard Time Co.) */
export function kotakTelegraf() {
  const g = G(), wood = MAT.wood('#3a2a1e', 1, 1, 3), brass = new THREE.MeshStandardMaterial({ color: '#c8a04a', metalness: 0.8, roughness: 0.3 });
  cyl(0.08, 0.1, 2.6, wood, 0, 0, 0, g, 8); box(0.7, 0.9, 0.3, wood, 0, 1.4, 0.15, g);
  const f = mesh(new THREE.CircleGeometry(0.26, 24), new THREE.MeshStandardMaterial({ map: dialTex(), roughness: 0.5 })); f.position.set(0, 1.95, 0.31); g.add(f);
  const rim = mesh(new THREE.TorusGeometry(0.27, 0.025, 8, 24), brass); rim.position.set(0, 1.95, 0.31); g.add(rim);
  for (const sx of [-1, 1]) { const ins = cyl(0.04, 0.05, 0.1, MAT.color('#3a8a5a', 0.2), sx * 0.22, 2.3, 0.15, g, 8); void ins; }
  const pl = mesh(new THREE.PlaneGeometry(0.62, 0.2), new THREE.MeshStandardMaterial({ map: L5.board('STANDARD TIME CO.', { w: 512, h: 96, bg: '#1a1a1e', fg: '#e8c86a', font: 'bold 44px Georgia, serif', border: false }) })); pl.position.set(0, 1.55, 0.31); g.add(pl);
  return g;
}

/** a 3 m smartphone lock screen: big clock + "GRATIS" price tag line (faces +z) */
export function hpJam(time = '07:41', sub = 'Senin, 7 Desember') {
  const g = G(); const bd = mesh(new THREE.BoxGeometry(1.5, 3.0, 0.16), MAT.color('#16161c', 0.3, 0.5)); bd.position.y = 1.5; g.add(bd);
  const tx = ctex(360, 720, (c, W, H) => { const gr = c.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#3a6ae8'); gr.addColorStop(1, '#c83a8a'); c.fillStyle = gr; c.fillRect(0, 0, W, H);
    c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = '600 26px Arial'; c.fillText(sub, W / 2, 120); c.font = 'bold 120px Arial'; c.fillText(time, W / 2, 250);
    c.fillStyle = 'rgba(255,255,255,.22)'; for (let i = 0; i < 3; i++) { c.beginPath(); c.roundRect(30, 330 + i * 92, W - 60, 76, 18); c.fill(); }
    c.fillStyle = '#fff'; c.font = '600 22px Arial'; c.textAlign = 'left'; ['Ojol: driver menuju lokasi', 'Grup Keluarga (99+)', 'Promo gajian 50%'].forEach((t, i) => c.fillText(t, 50, 376 + i * 92));
    c.fillStyle = 'rgba(255,255,255,.8)'; c.beginPath(); c.roundRect(W / 2 - 60, H - 34, 120, 8, 4); c.fill(); });
  const sc = mesh(new THREE.PlaneGeometry(1.36, 2.72), new THREE.MeshStandardMaterial({ map: tx, emissive: '#ffffff', emissiveMap: tx, emissiveIntensity: 0.55, roughness: 0.4 })); sc.position.set(0, 1.5, 0.081); g.add(sc);
  return g;
}

/** a small grey headstone with a name/date plate (faces +z) */
export function nisan(text = 'JOHN|1795–1856') {
  const g = G(), stone = MAT.plaster('#9a9a96', 1, 1);
  box(0.8, 0.9, 0.18, stone, 0, 0, 0, g); const top = mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.18, 20, 1, false, -Math.PI / 2, Math.PI), stone); top.rotation.x = Math.PI / 2; top.position.set(0, 0.9, 0); g.add(top);
  const pl = mesh(new THREE.PlaneGeometry(0.64, 0.5), new THREE.MeshStandardMaterial({ map: ctex(256, 200, (c, W, Hh) => { c.fillStyle = '#8a8a86'; c.fillRect(0, 0, W, Hh); c.fillStyle = '#1a1a20'; c.textAlign = 'center'; c.font = 'bold 48px Georgia, serif'; text.split('|').forEach((t, i, a) => c.fillText(t, W / 2, Hh / 2 + (i - (a.length - 1) / 2) * 64 + 16)); }) })); pl.position.set(0, 0.6, 0.095); g.add(pl);
  box(1.1, 0.08, 0.5, MAT.color('#5a7a3a', 1), 0, 0, 0.15, g);
  return g;
}
