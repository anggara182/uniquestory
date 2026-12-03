// src3d/naskah.js — set pieces for "Naskah di Tong Sampah" (Proklamasi, 16–17 Aug 1945). Spawn from a story with
// W.prop(key, (L) => L.N.tong(), …). Every factory returns a THREE.Group with its origin on the ground (or its base).
//   kertas(kind)        sheet of paper (1 × 1.4 local units, standing in the xy plane, front +z): 'tulis' = Soekarno's
//                       hand-written draft with crossings-out, 'ketik' = the typed text ("tahoen 05"), 'remuk' = crumpled ball
//   tong()              wicker waste-paper basket full of crumpled paper (real size ≈ 0.45 m; scale it up for gags)
//   mesinTik(kanji)     1940s typewriter; kanji = true → the huge Japanese character-tray machine (tick: keys bob)
//   sahur()             plate of roti + telur + an opened sardine can (tick: nothing)
//   kalender()          tear-off calendar "17 · 8 · '05"
//   tiang()             rough bamboo flagpole with the merah-putih flag (tick: flag waves); .userData.flag = flag group
//   ruang()             Admiral Maeda's dining room at night (≈ 8 × 7 m, ceiling 3.4 m, open at +z for the camera side
//                       wall kept): table with cloth, chairs, sideboard, curtains, dark windows, glowing chandelier
//   mic()               1950s studio ribbon microphone on a stand + "RRI 1951" plate + a record
//   jip()               open WW2 jeep (front at +x)
import * as THREE from 'three';
import { MAT, box, cyl, mbox } from './kit.js';
import * as P from './props.js';

const G = () => new THREE.Group();
const h1 = (n) => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
const ctex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
const std = (map, o = {}) => new THREE.MeshStandardMaterial({ map, roughness: 0.85, ...o });

const paperTex = {};
const TYPED = ['P R O K L A M A S I', '', 'Kami bangsa Indonesia dengan ini menja-', 'takan kemerdekaan Indonesia.', 'Hal-hal jang mengenai pemindahan kekoea-', 'saan d.l.l., diselenggarakan dengan', 'tjara saksama dan dalam tempo jang', 'sesingkat-singkatnja.', '', 'Djakarta, hari 17 boelan 8 tahoen 05', '', 'Atas nama bangsa Indonesia.', '          Soekarno/Hatta.'];
function paper(kind) {
  if (paperTex[kind]) return paperTex[kind];
  const t = ctex(512, 716, (c, W, H) => {
    c.fillStyle = '#f1e9d2'; c.fillRect(0, 0, W, H); const gg = c.createRadialGradient(W / 2, H / 2, 100, W / 2, H / 2, 480); gg.addColorStop(0, 'rgba(0,0,0,0)'); gg.addColorStop(1, 'rgba(120,90,40,.28)'); c.fillStyle = gg; c.fillRect(0, 0, W, H);
    for (let i = 0; i < 260; i++) { c.fillStyle = `rgba(120,90,40,${0.03 + h1(i) * 0.05})`; c.fillRect(h1(i * 3) * W, h1(i * 5) * H, 3, 3); }
    if (kind === 'ketik') {
      c.fillStyle = '#26262c'; c.font = 'bold 30px "Courier New", monospace'; c.textAlign = 'center'; c.fillText(TYPED[0], W / 2, 90);
      c.textAlign = 'left'; c.font = '19px "Courier New", monospace'; TYPED.slice(1).forEach((l, i) => c.fillText(l, 34, 150 + i * 38));
      c.strokeStyle = '#c8202a'; c.lineWidth = 4; c.beginPath(); c.ellipse(420, 150 + 8 * 38 - 6, 44, 22, 0, 0, Math.PI * 2); c.stroke();   // circle around "05"
    } else {
      c.strokeStyle = '#1a2a5a'; c.fillStyle = '#1a2a5a'; c.lineCap = 'round'; c.font = 'italic 40px "Brush Script MT", "Segoe Script", cursive'; c.textAlign = 'center'; c.fillText('Proklamasi', W / 2, 84);
      c.lineWidth = 2.4; for (let r = 0; r < 13; r++) { const y = 150 + r * 40; let x = 36; while (x < W - 50) { const wl = 30 + h1(r * 31 + x) * 60; c.beginPath(); c.moveTo(x, y); for (let k = 0; k <= wl; k += 6) c.lineTo(x + k, y + Math.sin((k + r * 13 + x) * 0.6) * 5 - 3 * h1(k + r)); c.stroke(); x += wl + 14; }
        if (r % 3 === 1) { c.lineWidth = 3.6; c.beginPath(); c.moveTo(60 + h1(r) * 100, y - 4); c.lineTo(260 + h1(r * 7) * 160, y - 2); c.stroke(); c.lineWidth = 2.4; } }
      c.lineWidth = 3; c.beginPath(); c.moveTo(80, 330); c.quadraticCurveTo(160, 300, 240, 340); c.stroke();   // insertion mark
    }
  });
  return (paperTex[kind] = t);
}
export function kertas(kind = 'tulis') {
  const g = G();
  if (kind === 'remuk') { const geo = new THREE.IcosahedronGeometry(0.5, 2), p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const k = 0.75 + h1(i * 1.7 + p.getX(i) * 9) * 0.35; p.setXYZ(i, p.getX(i) * k, p.getY(i) * k, p.getZ(i) * k); } geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: paper('tulis'), roughness: 0.9, flatShading: true })); m.position.y = 0.42; m.castShadow = true; g.add(m); return g; }
  const geo = new THREE.PlaneGeometry(1, 1.4, 8, 10), p = geo.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 2.2 + p.getY(i) * 1.3) * 0.025);
  geo.computeVertexNormals(); const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: paper(kind), roughness: 0.9, side: THREE.DoubleSide })); m.position.y = 0.7; m.castShadow = true; g.add(m);
  return g;
}

export function tong() {
  const g = G(), wick = ctex(256, 128, (c, W, H) => { c.fillStyle = '#a07a44'; c.fillRect(0, 0, W, H); for (let y = 0; y < H; y += 8) for (let x = 0; x < W; x += 16) { c.fillStyle = ((x / 16 + y / 8) % 2) ? '#c89a5a' : '#8a6438'; c.fillRect(x, y, 14, 6); } });
  wick.wrapS = wick.wrapT = THREE.RepeatWrapping; wick.repeat.set(3, 2);
  const b = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.18, 0.46, 24, 1, true), new THREE.MeshStandardMaterial({ map: wick, roughness: 0.95, side: THREE.DoubleSide })); b.position.y = 0.23; b.castShadow = true; g.add(b);
  cyl(0.18, 0.18, 0.02, MAT.color('#7a5430', 0.9), 0, 0, 0, g, 20); const rim = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.018, 6, 28), MAT.color('#7a5430', 0.9)); rim.rotation.x = Math.PI / 2; rim.position.y = 0.46; g.add(rim);
  const pm = new THREE.MeshStandardMaterial({ map: paper('tulis'), roughness: 0.9, flatShading: true });
  for (let i = 0; i < 9; i++) { const geo = new THREE.IcosahedronGeometry(0.07 + h1(i) * 0.03, 1), p = geo.attributes.position; for (let k = 0; k < p.count; k++) { const s = 0.7 + h1(k + i * 13) * 0.45; p.setXYZ(k, p.getX(k) * s, p.getY(k) * s, p.getZ(k) * s); } geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, pm); const a = i * 2.4; m.position.set(Math.cos(a) * 0.12 * (i % 3) * 0.6, 0.42 + (i % 3) * 0.05, Math.sin(a) * 0.12 * (i % 3) * 0.6); g.add(m); }
  return g;
}

export function mesinTik(kanji = false) {
  const g = G(), body = MAT.color('#1e1f24', 0.35, 0.4), chrome = MAT.color('#d8dce2', 0.2, 0.9), keys = [];
  if (!kanji) {
    box(0.42, 0.1, 0.36, body, 0, 0, 0, g); const tilt = box(0.42, 0.08, 0.2, body, 0, 0.08, 0.06, g); tilt.rotation.x = -0.25;
    const car = box(0.5, 0.07, 0.07, body, 0, 0.17, -0.12, g); const pl = cyl(0.035, 0.035, 0.5, MAT.color('#111', 0.6), 0, 0, 0, g, 12); pl.rotation.z = Math.PI / 2; pl.position.set(0, 0.24, -0.12);
    const lever = cyl(0.008, 0.008, 0.14, chrome, 0, 0, 0, g, 6); lever.rotation.z = 1.2; lever.position.set(-0.3, 0.27, -0.12);
    const sheet = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.3), new THREE.MeshStandardMaterial({ map: paper('ketik'), roughness: 0.9, side: THREE.DoubleSide })); sheet.position.set(0, 0.38, -0.15); sheet.rotation.x = -0.25; g.add(sheet);
    for (let r = 0; r < 4; r++) for (let i = 0; i < 10 - (r === 3 ? 4 : 0); i++) { const k = cyl(0.014, 0.014, 0.02, MAT.color('#f2ecd8', 0.4), -0.17 + i * 0.037 + r * 0.012 + (r === 3 ? 0.1 : 0), 0.12 + r * 0.012, 0.15 - r * 0.035, g, 10); keys.push(k); }
    box(0.42, 0.06, 0.12, chrome, 0, 0.1, -0.02, g).scale.set(1, 0.5, 1);
  } else {   // Japanese "wabun" typewriter: a wide flat tray of thousands of kanji slugs + a selector arm
    box(0.9, 0.12, 0.6, body, 0, 0, 0, g);
    const tray = ctex(512, 340, (c, W, H) => { c.fillStyle = '#c8c0a8'; c.fillRect(0, 0, W, H); c.fillStyle = '#2a2a30'; c.font = '17px "Noto Sans CJK JP", "DejaVu Sans", sans-serif'; const s = '日本国語文字漢字海軍東京大和天皇民族独立宣言新年月火水木金土山川田中人口力上下左右'; for (let y = 0; y < 16; y++) for (let x = 0; x < 26; x++) { c.fillText(s[(x * 7 + y * 13) % s.length], 6 + x * 19.4, 18 + y * 21); } c.strokeStyle = 'rgba(0,0,0,.25)'; for (let x = 0; x < W; x += 19.4) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); } });
    const t = new THREE.Mesh(new THREE.PlaneGeometry(0.82, 0.54), std(tray, { roughness: 0.6, metalness: 0.2 })); t.rotation.x = -Math.PI / 2; t.position.set(0, 0.125, 0.0); g.add(t);
    const arm = G(); box(0.04, 0.3, 0.04, chrome, 0, 0, 0, arm); box(0.6, 0.04, 0.05, chrome, 0.28, 0.3, 0, arm); arm.position.set(-0.4, 0.12, -0.2); g.add(arm); g.userData.arm = arm;
    const pl = cyl(0.05, 0.05, 0.7, MAT.color('#111', 0.6), 0, 0, 0, g, 12); pl.rotation.z = Math.PI / 2; pl.position.set(0, 0.32, -0.32);
  }
  g.userData.tick = (t) => { keys.forEach((k, i) => { k.position.y = k.userData.y0 ?? (k.userData.y0 = k.position.y); k.position.y = k.userData.y0 - Math.max(0, Math.sin(t * 22 + i * 2.7)) * 0.008; }); if (g.userData.arm) g.userData.arm.rotation.y = Math.sin(t * 2.3) * 0.5; };
  return g;
}

export function sahur() {
  const g = G(), plate = cyl(0.17, 0.13, 0.02, MAT.color('#f4f2ec', 0.3), 0, 0, 0, g, 28);
  for (let i = 0; i < 3; i++) { const r = box(0.11, 0.025, 0.1, MAT.color('#e8c88a', 0.9), -0.06 + i * 0.012, 0.022 + i * 0.026, -0.04, g); r.rotation.y = i * 0.3; const cr = box(0.115, 0.01, 0.105, MAT.color('#a86a2a', 0.9), -0.06 + i * 0.012, 0.022 + i * 0.026 + 0.02, -0.04, g); cr.rotation.y = i * 0.3; }
  for (const [x, z] of [[0.07, 0.05], [0.02, 0.09]]) { const w = cyl(0.045, 0.05, 0.012, MAT.color('#fbfaf4', 0.4), x, 0.02, z, g, 16); const y = new THREE.Mesh(new THREE.SphereGeometry(0.022, 12, 8), MAT.color('#f4b42a', 0.3)); y.scale.y = 0.5; y.position.set(x, 0.035, z); g.add(y); }
  const can = G(); cyl(0.07, 0.07, 0.04, MAT.color('#c8ccd2', 0.25, 0.9), 0, 0, 0, can, 20); const lab = new THREE.Mesh(new THREE.CylinderGeometry(0.071, 0.071, 0.028, 20, 1, true), std(ctex(256, 40, (c, W, H) => { c.fillStyle = '#c8202a'; c.fillRect(0, 0, W, H); c.fillStyle = '#f2d24a'; c.font = 'bold 26px Arial'; c.textAlign = 'center'; c.fillText('SARDINES', W / 2, 30); }))); lab.position.y = 0.02; can.add(lab);
  const sauce = cyl(0.064, 0.064, 0.005, MAT.color('#b8402a', 0.4), 0, 0.035, 0, can, 20);
  for (let i = 0; i < 3; i++) { const f = new THREE.Mesh(new THREE.CapsuleGeometry(0.014, 0.08, 4, 8), MAT.color('#9aa4b0', 0.3, 0.6)); f.rotation.z = Math.PI / 2; f.position.set(0, 0.045, -0.03 + i * 0.03); can.add(f); }
  const lid = cyl(0.07, 0.07, 0.004, MAT.color('#d8dce2', 0.2, 0.9), 0, 0, 0, can, 20); lid.rotation.x = -1.9; lid.position.set(0, 0.09, -0.08);
  can.position.set(0.22, 0, 0); g.add(can);
  return g;
}

export function kalender() {
  const g = G(), t = ctex(400, 520, (c, W, H) => { c.fillStyle = '#fbf6ea'; c.fillRect(0, 0, W, H); c.fillStyle = '#c8202a'; c.fillRect(0, 0, W, 110); c.fillStyle = '#fff'; c.font = 'bold 60px Georgia, serif'; c.textAlign = 'center'; c.fillText('AGOESTOES', W / 2, 78); c.fillStyle = '#26262c'; c.font = 'bold 230px Georgia, serif'; c.fillText('17', W / 2, 330); c.font = 'bold 76px Georgia, serif'; c.fillStyle = '#c8202a'; c.fillText("tahoen '05", W / 2, 450); c.fillStyle = '#8a8a90'; for (let x = 30; x < W; x += 34) { c.beginPath(); c.arc(x, 10, 6, 0, Math.PI * 2); c.fill(); } });
  const p = new THREE.Mesh(new THREE.PlaneGeometry(1, 1.3), std(t, { roughness: 0.8 })); p.position.y = 0.65; p.castShadow = true; g.add(p);
  const back = box(1.04, 1.34, 0.03, MAT.wood('#6a4428', 1, 1, 3), 0, -0.02, -0.03, g);
  return g;
}

export function tiang(h = 7) {
  const g = G(), bm = MAT.color('#b8a05a', 0.7), node = MAT.color('#8a7a3a', 0.8);
  const pole = cyl(0.05, 0.065, h, bm, 0, 0, 0, g, 10); for (let y = 0.6; y < h; y += 0.55) cyl(0.07, 0.07, 0.04, node, 0, y, 0, g, 10);
  const rope = cyl(0.006, 0.006, h, MAT.color('#e8e2d2', 0.9), 0.08, 0, 0, g, 4);
  const flag = G(), fw = 1.5, fh = 1.0; flag.position.set(0.06, h - 0.1, 0); g.add(flag); g.userData.flag = flag;
  const geo = new THREE.PlaneGeometry(fw, fh, 16, 4); geo.translate(fw / 2, -fh / 2, 0);
  const tex = ctex(64, 64, (c) => { c.fillStyle = '#d8202a'; c.fillRect(0, 0, 64, 32); c.fillStyle = '#f8f6f0'; c.fillRect(0, 32, 64, 32); });
  const fm = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: tex, side: THREE.DoubleSide, roughness: 0.8 })); fm.castShadow = true; flag.add(fm);
  const base = geo.attributes.position.array.slice();
  g.userData.tick = (t) => { const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const x = base[i * 3]; p.setZ(i, Math.sin(x * 3.2 - t * 6) * 0.12 * (x / fw)); p.setY(i, base[i * 3 + 1] - Math.sin(x * 2 - t * 4) * 0.03 * x); } p.needsUpdate = true; geo.computeVertexNormals(); };
  g.userData.raise = (k) => { flag.position.y = 1.2 + (h - 1.3) * k; };
  return g;
}

export function ruang() {
  const g = G(), Wd = 8, D = 7, Hh = 3.4;
  const wallM = MAT.plaster('#efe4c8', 2, 2), floorM = MAT.teraso('#c8b89a', 4, 4), wood = MAT.wood('#5a3a22', 1, 1, 4);
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(Wd, D), floorM); fl.rotation.x = -Math.PI / 2; fl.receiveShadow = true; fl.position.y = 0.01; g.add(fl);
  const noSh = (m) => { m.castShadow = false; return m; };
  const back = noSh(mbox(Wd, Hh, 0.15, wallM, 2)); back.position.set(0, Hh / 2, -D / 2); g.add(back);
  for (const s of [-1, 1]) { const w = noSh(mbox(0.15, Hh, D, wallM, 2)); w.position.set(s * Wd / 2, Hh / 2, 0); g.add(w); }
  const front = noSh(mbox(Wd, Hh, 0.15, wallM, 2)); front.position.set(0, Hh / 2, D / 2); g.add(front);
  const ceil = noSh(mbox(Wd, 0.12, D, MAT.plaster('#f4ecd8', 2, 2), 2)); ceil.position.set(0, Hh, 0); g.add(ceil);
  box(Wd, 0.12, 0.05, wood, 0, 0, -D / 2 + 0.1, g); box(Wd, 0.14, 0.06, wood, 0, Hh - 0.3, -D / 2 + 0.1, g);
  // windows (night) with curtains, on the back wall
  const night = MAT.color('#1a2440', 0.3), cur = MAT.fabric('#8a2a2a', 'plain', '#6a1a1a', 1, 2);
  for (const x of [-2.4, 2.4]) { box(1.2, 1.7, 0.04, night, x, 0.9, -D / 2 + 0.09, g); box(1.3, 0.06, 0.06, wood, x, 2.62, -D / 2 + 0.12, g); for (const s of [-1, 1]) { const c = box(0.36, 2.0, 0.06, cur, x + s * 0.72, 0.65, -D / 2 + 0.16, g); c.castShadow = false; } }
  // framed picture between windows + clock
  { const pic = ctex(200, 140, (c, W, H) => { const gg = c.createLinearGradient(0, 0, 0, H); gg.addColorStop(0, '#9ab8d8'); gg.addColorStop(1, '#e8d8b8'); c.fillStyle = gg; c.fillRect(0, 0, W, H); c.fillStyle = '#5a6a7a'; c.beginPath(); c.moveTo(40, 110); c.lineTo(100, 30); c.lineTo(160, 110); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(85, 50); c.lineTo(100, 30); c.lineTo(115, 50); c.fill(); });
    box(1.0, 0.74, 0.05, MAT.wood('#3a2414', 1, 1, 2), 0, 1.6, -D / 2 + 0.09, g); const p = new THREE.Mesh(new THREE.PlaneGeometry(0.88, 0.62), std(pic)); p.position.set(0, 1.97, -D / 2 + 0.125); g.add(p); }
  // dining table with cloth, chairs
  const tb = G(); box(2.6, 0.06, 1.2, wood, 0, 0.72, 0, tb); for (const [x, z] of [[-1.2, -0.5], [1.2, -0.5], [-1.2, 0.5], [1.2, 0.5]]) box(0.07, 0.72, 0.07, wood, x, 0, z, tb);
  box(2.7, 0.01, 1.3, MAT.color('#f6f2e6', 0.9), 0, 0.78, 0, tb); box(2.72, 0.3, 0.01, MAT.color('#f6f2e6', 0.9), 0, 0.5, 0.65, tb); box(2.72, 0.3, 0.01, MAT.color('#f6f2e6', 0.9), 0, 0.5, -0.65, tb);
  for (let i = 0; i < 3; i++) { const cnd = cyl(0.03, 0.03, 0.22, MAT.color('#f4f0e2', 0.6), -0.8 + i * 0.8, 0.79, 0, tb, 8); const fl2 = new THREE.Mesh(new THREE.SphereGeometry(0.025, 8, 6), MAT.glow('#ffb84a', 6)); fl2.position.set(-0.8 + i * 0.8, 1.04, 0); fl2.scale.y = 1.6; tb.add(fl2); }
  for (const x of [-0.9, 0, 0.9]) for (const s of [-1, 1]) { const ch = G(); box(0.44, 0.05, 0.44, wood, 0, 0.45, 0, ch); box(0.44, 0.6, 0.05, wood, 0, 0.5, -0.2, ch); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) box(0.04, 0.45, 0.04, wood, a * 0.19, 0, b * 0.19, ch); ch.position.set(x, 0, s * 0.95); ch.rotation.y = s > 0 ? Math.PI : 0; tb.add(ch); }
  tb.position.set(0, 0, -0.6); g.add(tb); g.userData.table = tb;
  // sideboard with bottles, lamp, bookshelf
  const sb = G(); box(1.8, 0.9, 0.5, wood, 0, 0, 0, sb); for (let i = 0; i < 6; i++) cyl(0.035, 0.04, 0.22 + h1(i) * 0.1, MAT.glass(['#8ac8e8', '#a8e8a0', '#f2d28a'][i % 3]), -0.7 + i * 0.28, 0.9, 0, sb, 8);
  const lamp = G(); cyl(0.05, 0.08, 0.35, MAT.color('#c8a050', 0.3, 0.7), 0, 0, 0, lamp, 10); const shade = cyl(0.18, 0.12, 0.2, MAT.glow('#ffd890', 1.6), 0, 0.35, 0, lamp, 16); lamp.position.set(0.6, 0.9, 0); sb.add(lamp);
  sb.position.set(-Wd / 2 + 0.35, 0, 0.6); sb.rotation.y = Math.PI / 2; g.add(sb);
  const shelf = G(); box(1.4, 2.2, 0.36, wood, 0, 0, 0, shelf); for (let r = 0; r < 4; r++) for (let i = 0; i < 9; i++) box(0.1, 0.32 + h1(i + r * 9) * 0.1, 0.24, MAT.color(['#7a2a2a', '#2a4a6a', '#3a5a3a', '#8a6a3a', '#4a3a5a'][(i + r) % 5], 0.8), -0.58 + i * 0.14, 0.15 + r * 0.52, 0.08, shelf);
  shelf.position.set(Wd / 2 - 0.3, 0, -1.6); shelf.rotation.y = -Math.PI / 2; g.add(shelf);
  // chandelier (glow) + rug + potted palm
  const ch = G(); cyl(0.01, 0.01, 0.6, MAT.color('#c8a050', 0.3, 0.7), 0, 0, 0, ch, 6); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; const b = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 8), MAT.glow('#ffe0a0', 3.5)); b.position.set(Math.cos(a) * 0.35, -0.05, Math.sin(a) * 0.35); ch.add(b); } const ring = new THREE.Mesh(new THREE.TorusGeometry(0.35, 0.015, 6, 24), MAT.color('#c8a050', 0.3, 0.7)); ring.rotation.x = Math.PI / 2; ch.add(ring); ch.position.set(0, Hh - 0.7, -0.6); ch.rotation.x = 0; ch.children[0].position.y = 0.3; g.add(ch);
  const rug = new THREE.Mesh(new THREE.PlaneGeometry(4, 3), MAT.fabric('#8a3a2a', 'check', '#c8a050', 3, 2)); rug.rotation.x = -Math.PI / 2; rug.position.set(0, 0.015, -0.6); rug.receiveShadow = true; g.add(rug);
  for (const [x, z] of [[-3.4, -3.0], [3.4, 2.6]]) { const p = P.pot(Math.round(x * 3 + 9), 1.1); p.position.set(x, 0, z); g.add(p); }
  return g;
}

export function mic() {
  const g = G(), chrome = MAT.color('#d8dce2', 0.2, 0.9);
  cyl(0.18, 0.2, 0.04, MAT.color('#2a2a30', 0.4, 0.5), 0, 0, 0, g, 20); cyl(0.015, 0.015, 1.45, chrome, 0, 0.04, 0, g, 8);
  const head = G(); const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.07, 0.12, 6, 14), chrome); body.scale.set(1, 1, 0.6); head.add(body);
  for (let i = -3; i <= 3; i++) box(0.12, 0.006, 0.09, MAT.color('#2a2a30', 0.5), 0, i * 0.025, 0, head);
  const plate = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.07), std(ctex(160, 70, (c, W, H) => { c.fillStyle = '#c8202a'; c.fillRect(0, 0, W, H); c.fillStyle = '#fff'; c.font = 'bold 34px Arial'; c.textAlign = 'center'; c.fillText('RRI', W / 2, 36); c.font = 'bold 20px Arial'; c.fillText('1951', W / 2, 62); }))); plate.position.set(0, -0.15, 0.05); head.add(plate);
  head.position.y = 1.62; g.add(head);
  return g;
}

export function jip(col = '#5a6a3a') {
  const g = G(), m = MAT.color(col, 0.8), dk = MAT.color('#1a1a1c', 0.8);
  box(3.2, 0.5, 1.5, m, 0, 0.45, 0, g); box(1.2, 0.35, 1.4, m, 1.0, 0.95, 0, g); box(0.06, 0.5, 1.3, MAT.glass('#9fc4d8'), 0.35, 0.95, 0, g);
  for (const z of [-0.4, 0.4]) { const s = box(0.5, 0.12, 0.5, MAT.color('#3a3020', 0.9), -0.3, 0.95, z, g); box(0.1, 0.45, 0.5, MAT.color('#3a3020', 0.9), -0.55, 1.0, z, g); }
  for (const [x, z] of [[1.0, -0.78], [1.0, 0.78], [-1.0, -0.78], [-1.0, 0.78]]) { const w = cyl(0.36, 0.36, 0.24, dk, 0, 0, 0, g, 16); w.rotation.x = Math.PI / 2; w.position.set(x, 0.36, z); }
  for (const z of [-0.45, 0.45]) { const l = new THREE.Mesh(new THREE.CircleGeometry(0.09, 14), MAT.glow('#fff4c8', 3)); l.rotation.y = Math.PI / 2; l.position.set(1.61, 0.8, z); g.add(l); }
  cyl(0.28, 0.28, 0.2, dk, 0, 0, 0, g, 14).position.set(-1.62, 0.85, 0); g.children[g.children.length - 1].rotation.z = Math.PI / 2;
  return g;
}
