// src3d/sets/gang.js — an urban kampung gang in Yogyakarta (day / night), built for "nyamuk Wolbachia" and reusable.
// World (metres): the gang runs along z from the main road (z ≈ +16, along x) to z ≈ −58. Houses face the gang from both
// sides (teras edge at x = ±2.2). Across the main road: a Puskesmas (z ≈ 25) facing the gang mouth. Far north: Merapi.
// A research lab (insectary) stands apart at LAB = (70, 0, 0) — a room with mosquito cages, microscopes, benches.
// Mosquito swarms: st.swarms = [{ x, y, z, r, n }] → instanced cartoon mosquitoes (body + flapping wings).
// Buckets (Wolbachia egg buckets): one at every teras (st.buckets on/off) + the hero bucket at house H0.
// Presets: warga, petugas, fogging, puskesmas, lab, hp, tidur. st.time: 'day' | 'night'.
import * as THREE from 'three';
import { rng, MAT, box, cyl, mbox, sky, skyNight, daylight, charBillboard, camPath, particles, bake } from '../kit.js';
import * as P from '../props.js';
import * as Q from '../props2.js';
import * as KOTA from '../kota.js';
import * as H from '../hidup.js';
import * as B from '../becak.js';
import * as L5 from '../lima.js';

const h1 = (n) => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ctex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
export const looks = {
  M: [{ robe: '#f2f0e8', outfit: 'tee', hair: 'side', hairColor: '#2a2022', bottom: '#3a3a42', stubble: true }, { robe: '#3a6ab8', outfit: 'shirt', hat: 'peci', bottom: '#2a2a30' }, { robe: '#c8823a', outfit: 'tee', hair: 'mop', bottom: '#3a4a5a' }, { robe: '#5a7a4a', outfit: 'shirt', hair: 'slick', bottom: '#2a2a30', glasses: true }, { robe: '#a83a3a', outfit: 'tee', hat: 'udeng', hatColor: '#4a3a22', sarung: true, bottom: '#5a3a2a' }],
  W: [{ robe: '#c83a6a', outfit: 'dress', hat: 'kerudung', hatColor: '#f2e8d8' }, { robe: '#e8b84a', outfit: 'dress', hair: 'bun', hairColor: '#2a2022' }, { robe: '#3a8ae8', outfit: 'dress', hat: 'kerudung', hatColor: '#e8a0b8' }, { robe: '#7a3aa8', outfit: 'dress', hat: 'kerudung', hatColor: '#f4f0e6' }],
  K: [{ robe: '#e8823a', outfit: 'tee', hair: 'tuft', bottom: '#3a4a6a' }, { robe: '#e84a6a', outfit: 'dress', hair: 'bob', hairColor: '#2a2022' }, { robe: '#3a8ae8', outfit: 'tee', hair: 'mop', bottom: '#2f2f38' }, { robe: '#f2d24a', outfit: 'tee', hair: 'tuft', bottom: '#3a3a42' }],
  WMP: { robe: '#2fa86a', outfit: 'shirt', hair: 'side', hairColor: '#1a1418', bottom: '#2a2a30' },
  WMPW: { robe: '#2fa86a', outfit: 'shirt', hat: 'kerudung', hatColor: '#f2f0e8', bottom: '#2a2a30' },
  FOG: { robe: '#e8823a', outfit: 'jumpsuit', hat: 'caping', bottom: '#e8823a' },
  LABM: { robe: '#f4f4f0', outfit: 'robe', hair: 'side', hairColor: '#1a1418', glasses: true },
  LABW: { robe: '#f4f4f0', outfit: 'robe', hat: 'kerudung', hatColor: '#3a6a8a' },
  UTARINI: { robe: '#f4f4f0', outfit: 'robe', hat: 'kerudung', hatColor: '#8a3a5a', glasses: true },
  DOKTER: { robe: '#f4f4f0', outfit: 'robe', hat: 'kerudung', hatColor: '#2a8a8a' },
};
/** the Wolbachia egg bucket: blue plastic bucket, white lid ajar, sticker */
const stickerTex = ctex(128, 64, (c, W, H) => { c.fillStyle = '#f4f2ea'; c.fillRect(0, 0, W, H); c.fillStyle = '#2fa86a'; c.fillRect(0, 0, W, 14); c.fillStyle = '#1a3a5a'; c.font = 'bold 18px Arial'; c.textAlign = 'center'; c.fillText('WOLBACHIA', W / 2, 36); c.font = '14px Arial'; c.fillText('jangan dibuka', W / 2, 54); });
export function emberW(col = '#2a7ad8') {
  const g = new THREE.Group(); cyl(0.17, 0.14, 0.3, MAT.color(col, 0.45), 0, 0, 0, g, 18);
  const water = new THREE.Mesh(new THREE.CircleGeometry(0.16, 16), MAT.color('#3a5a4a', 0.1)); water.rotation.x = -Math.PI / 2; water.position.y = 0.24; g.add(water);
  const lid = cyl(0.185, 0.185, 0.03, MAT.color('#f4f4f0', 0.5), 0, 0.3, 0, g, 18); lid.rotation.z = 0.12; lid.position.x = 0.03;
  const st = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.08), new THREE.MeshStandardMaterial({ map: stickerTex, roughness: 0.6 })); st.position.set(0, 0.15, 0.162); st.rotation.x = -0.1; g.add(st);
  const hd = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.008, 4, 16, Math.PI), MAT.color('#d8d8d8', 0.4)); hd.position.y = 0.3; hd.rotation.y = 0.4; g.add(hd);
  return g;
}
function cage(w = 0.6, h = 0.6, d = 0.6) { // mosquito cage: white mesh box on a frame
  const g = new THREE.Group(), fm = MAT.color('#7a828c', 0.4, 0.5);
  const net = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshStandardMaterial({ color: '#e8ece8', transparent: true, opacity: 0.32, roughness: 0.9, side: THREE.DoubleSide, depthWrite: false })); net.position.y = h / 2; g.add(net);
  for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) box(0.02, h, 0.02, fm, x * w / 2, 0, z * d / 2, g);
  for (const y of [0, h]) { box(w, 0.02, 0.02, fm, 0, y, d / 2, g); box(w, 0.02, 0.02, fm, 0, y, -d / 2, g); box(0.02, 0.02, d, fm, w / 2, y, 0, g); box(0.02, 0.02, d, fm, -w / 2, y, 0, g); }
  return g;
}

const KIT_idSeed = (id) => { let h = 7; for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) % 9973; return h; }; // distinct seed per actor id (per-character takes/idle)

export function build(scene, opts = {}) {
  const KALI = opts.kali ? { x: -70, z: -20 } : null;   // opts.kali: keep a clearing in the west town for a river strip (keriput-id)
  const r = rng(23);
  const daySky = sky(scene, { top: '#4f9be0', mid: '#a6d4f2', bot: '#f4e6cc', seed: 17 }), nightSky = skyNight(9);
  scene.fog = new THREE.Fog('#e6dcc8', 50, 260);
  const sun = daylight(scene, { dir: [-14, 20, 8], k: 3.3, size: 30, target: [0, 0, -10], color: '#ffd9a6', hemi: ['#cfe6ff', '#8a6a48', 0.65], map: 2048 }); sun.shadow.camera.far = 140; sun.shadow.camera.updateProjectionMatrix();
  const hemi = scene.children.find((o) => o.isHemisphereLight);
  const G0 = () => 0;
  // ---- ground, gang paving, gutters, main road
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(500, 500), MAT.ground(100, 100)); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);
  const gang = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 76), MAT.paving(3.4 / 1.6, 76 / 1.6)); gang.rotation.x = -Math.PI / 2; gang.position.set(0, 0.015, -24); gang.receiveShadow = true; scene.add(gang);
  for (const s of [-1, 1]) { const gt = P.got(74); gt.rotation.y = Math.PI / 2; gt.position.set(s * 1.85, 0.02, -24); scene.add(gt); }
  const asph = ctex(256, 256, (c, W, Hh) => { c.fillStyle = '#4c4c50'; c.fillRect(0, 0, W, Hh); for (let i = 0; i < 3000; i++) { c.fillStyle = `rgba(255,255,255,${0.03 + h1(i) * 0.05})`; c.fillRect(h1(i * 7) * W, h1(i * 11) * Hh, 2, 2); } }); asph.wrapS = asph.wrapT = THREE.RepeatWrapping; asph.repeat.set(40, 2);
  const road = new THREE.Mesh(new THREE.PlaneGeometry(240, 7.5), new THREE.MeshStandardMaterial({ map: asph, roughness: 0.9 })); road.rotation.x = -Math.PI / 2; road.position.set(0, 0.02, 16); road.receiveShadow = true; scene.add(road);
  { const lm = MAT.color('#f2f0e6', 0.6); for (let x = -118; x < 118; x += 6) { const d = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.14), lm); d.rotation.x = -Math.PI / 2; d.position.set(x, 0.03, 16); scene.add(d); } }
  for (const z of [11.6, 20.4]) { const sw = mbox(240, 0.16, 1.4, MAT.paving(120, 1), 2); sw.position.set(0, 0.08, z); scene.add(sw); }
  // ---- houses along the gang (front = local +z → rotated to face the gang)
  const walls = ['#e7dcc0', '#cfe3d4', '#f0d9b8', '#d6e2ee', '#efe4d0', '#e8cfc8', '#dfe6c8', '#f2e4b8', '#d8d0e8'];
  const trims = ['#6a4428', '#2f5a6a', '#7a3a2a', '#3a5a3a', '#5a3a5a'], curt = ['#c85a5a', '#d8a03a', '#4a8ac8', '#7a5aa8', '#4aa87a'];
  const houses = [], terasPts = []; let i = 0;
  for (const side of [-1, 1]) for (let z = 6; z > -56; z -= 7.4 + (i % 3) * 0.5) {
    const w = 5.6 + (i % 3) * 0.4, td = 1.8 + (i % 2) * 0.3, d = 5.2;
    const hs = P.rumah({ w, d, h: 2.85, td, teras: td, wall: walls[i % walls.length], trim: trims[i % trims.length], curtain: curt[i % curt.length], seed: i + 3, no: 2 + i * 2, rise: 1.6 + (i % 2) * 0.25 });
    hs.rotation.y = -side * Math.PI / 2; hs.position.set(side * (2.2 + d / 2 + td), 0, z); scene.add(hs); bake(hs); houses.push({ g: hs, side, z, w });
    terasPts.push({ x: side * 2.55, z: z + (i % 2 ? 1.2 : -1.2), side, i });
    i++;
  }
  // ---- teras life: lincak, pots, sandals, motors, jemuran, birdcages, angkringan, parked becak
  const life = new THREE.Group(); scene.add(life);
  houses.forEach((h, k) => { const s = h.side;
    if (k % 3 === 0) { const l = P.lincak(1.4); l.rotation.y = s * Math.PI / 2; l.position.set(s * 3.3, 0.25, h.z + 1.6); life.add(l); }
    for (let q = 0; q < 2; q++) { const p = P.pot(k * 2 + q, 0.9 + (q % 2) * 0.3); p.position.set(s * 2.45, 0.25, h.z - 2.2 + q * 0.7); life.add(p); }
    if (k % 2 === 1) { const m = P.motor(['#c8323a', '#2a5ab8', '#2a2a30', '#e8e8ea'][k % 4]); m.rotation.y = Math.PI * (s < 0 ? 0.08 : 0.92); m.position.set(s * 3.4, 0.25, h.z - 0.6); life.add(m); }
    if (k % 4 === 2) { const sd = P.kecil.sandal(); sd.position.set(s * 2.5, 0.25, h.z + 0.4); life.add(sd); }
    if (k % 5 === 3) { const sp = P.kecil.sapu(); sp.position.set(s * 4.0, 0.25, h.z + 2.3); life.add(sp); }
  });
  for (const [x, z, ry] of [[5.8, -9.5, Math.PI / 2], [-5.8, -24.5, Math.PI / 2], [5.8, -38, Math.PI / 2]]) { const jm = P.jemuran(3.0, Math.round(z)); jm.rotation.y = ry; jm.position.set(x, 0, z); life.add(jm); }
  life.children.forEach((o) => bake(o));
  const ang = Q.gerobak('#c8a046', 'ANGKRINGAN'); ang.rotation.y = Math.PI / 2; ang.position.set(-1.2, 0, 9.4); scene.add(ang); bake(ang);
  for (const [x, z, ry, c] of [[1.4, 9.8, -0.3, '#2a6ab8'], [3.6, 11.0, 0.2, '#c8323a']]) { const b = B.becak(c, Math.round(x * 3)); b.rotation.y = ry; b.position.set(x, 0, z); scene.add(b); }
  const lamps = []; const bulbMat = MAT.glow('#ffd9a0', 0.3);
  // electric poles + cables along the right gutter, a lamp on each
  const poles = []; for (let z = 8; z > -58; z -= 11) { const p = P.tiang(7.5); p.position.set(2.05, 0, z); scene.add(p); poles.push(p); const bl = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 8), bulbMat); bl.position.set(1.7, 4.6, z); scene.add(bl); const L = new THREE.PointLight('#ffc880', 0, 14, 1.6); L.position.set(1.6, 4.4, z); scene.add(L); lamps.push(L); }
  for (let k = 0; k < poles.length - 1; k++) for (let j = 0; j < 4; j++) { const a = poles[k].userData.tops[j].clone().add(poles[k].position), b = poles[k + 1].userData.tops[j].clone().add(poles[k + 1].position); scene.add(P.kabel(a, b, 0.5 + j * 0.08)); }
  // teras bulbs (night)
  const porch = []; houses.forEach((h, k) => { if (k % 2) return; const L = new THREE.PointLight('#ffb870', 0, 7, 1.8); L.position.set(h.side * 3.2, 2.7, h.z); scene.add(L); porch.push(L); const bl = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 6), bulbMat); bl.position.set(h.side * 3.0, 2.8, h.z); scene.add(bl); });
  // greenery between and behind the rows
  for (let k = 0; k < 14; k++) { const s = k % 2 ? 1 : -1, z = 4 - k * 4.6; const b = P.pisang(2.8 + h1(k) * 0.8, k); b.position.set(s * (8.6 + h1(k * 3) * 1.5), 0, z); scene.add(b); }
  for (let k = 0; k < 10; k++) { const s = k % 2 ? 1 : -1, z = -2 - k * 6; const t = P.pohon(1.0 + h1(k * 5) * 0.4, k + 3, ['#5f8a34', '#4f7f2e', '#6a9a3a'][k % 3]); t.position.set(s * (11 + h1(k) * 2), 0, z); scene.add(t); }
  for (let k = 0; k < 6; k++) { const kl = P.kelapa(7 + h1(k) * 2.5, k + 1, (h1(k * 2) - 0.5) * 1.4); kl.position.set((k % 2 ? 1 : -1) * (13 + h1(k * 7) * 4), 0, -6 - k * 9); scene.add(kl); }
  H.ground(scene, { x0: -14, x1: 14, z0: -60, z1: 10, groundY: G0, ok: (x, z) => Math.abs(x) > 2.1 && !(Math.abs(x) < 9.6 && houses.some((h) => Math.abs(h.z - z) < 3.4)), n: 1800, seed: 5 });
  // background town (Jogja rooftops) + Merapi
  for (const [x0, x1, z0, z1, sd] of [[-120, -14, -140, 10, 61], [14, 120, -140, 10, 63], [-120, 120, -220, -62, 65], [-120, 120, 22.5, 160, 67]]) { const t = KOTA.layout({ x0, x1, z0, z1, groundY: G0, ok: (x, z) => !(z > 21 && z < 34 && Math.abs(x) < 18) && !(x > 55 && x < 85 && z > -12 && z < 12) && !(KALI && Math.abs(x - KALI.x) < 10 && Math.abs(z - KALI.z) < 17), seed: sd, block: 20, density: 0.85 }); KOTA.houses(scene, t.houses); KOTA.trees(scene, t.trees); KOTA.palms(scene, t.palms); }
  { const m = Q.gunung(170, 120, '#6a7f5a', 3); m.position.set(-60, -2, -520); scene.add(m); }
  // ---- Puskesmas across the main road, facing the gang mouth (−z)
  const PK = { x: 0, z: 27 };
  { const g = new THREE.Group(); const b = mbox(16, 4.2, 8, MAT.plaster('#f2f0e8', 2, 2), 2); b.position.set(0, 2.1, 4); g.add(b); box(16.6, 0.3, 8.6, MAT.color('#2a8a8a', 0.6), 0, 4.2, 4, g);
    box(9, 0.2, 2.6, MAT.color('#2a8a8a', 0.6), 0, 3.0, -1.1, g); for (const x of [-4.2, 4.2]) cyl(0.12, 0.12, 3.0, MAT.color('#e8e8e8', 0.5), x, 0, -2.2, g, 10);
    const sg = new THREE.Mesh(new THREE.PlaneGeometry(6, 0.8), new THREE.MeshStandardMaterial({ map: L5.board('PUSKESMAS', { w: 512, h: 80, bg: '#2a8a8a', fg: '#ffffff', font: 'bold 54px Arial' }) })); sg.rotation.y = Math.PI; sg.position.set(0, 3.7, -0.02); g.add(sg);
    for (const x of [-6, -3.2, 3.2, 6]) { const w = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.3), MAT.color('#3a4a5a', 0.2, 0.3)); w.rotation.y = Math.PI; w.position.set(x, 1.8, -0.01); g.add(w); }
    const dr = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 2.4), MAT.color('#8ab8c8', 0.2, 0.2)); dr.rotation.y = Math.PI; dr.position.set(0, 1.2, -0.01); g.add(dr);
    for (const x of [-3.2, 3.2]) { const bk = Q.bangku(2.4); bk.position.set(x, 0, -1.0); g.add(bk); }
    const fl = Q.bendera(6); fl.position.set(6.8, 0, -3.5); g.add(fl);
    g.position.set(PK.x, 0, PK.z - 4); scene.add(g); bake(g); }
  // ---- the lab (insectary), standalone at LAB
  const LAB = { x: 70, z: 0 };
  { const g = new THREE.Group(); const room = P.ruang({ w: 10, d: 8, h: 3.2, wall: '#e8eef0', low: '#c8d8dc', floor: '#d8dcd8', holes: [{ wall: 'back', x: -2, y: 1.0, w: 2.2, h: 1.3 }, { wall: 'back', x: 2.4, y: 1.0, w: 2.2, h: 1.3 }] }); g.add(room);
    const benchM = MAT.color('#e8e8e4', 0.4), legM = MAT.color('#9aa0a8', 0.4, 0.6);
    for (const [x, z, w, d] of [[-2.6, -2.6, 4.2, 0.9], [2.6, -2.6, 4.2, 0.9], [-3.9, 0.6, 0.9, 3.6], [3.9, 0.6, 0.9, 3.6]]) { box(w, 0.06, d, benchM, x, 0.9, z, g); box(w - 0.1, 0.8, d - 0.1, MAT.color('#c8ccd0', 0.5), x, 0.1, z, g); }
    for (let k = 0; k < 6; k++) { const c = cage(0.55, 0.55, 0.55); c.position.set(-4.4 + k * 1.0 + (k > 2 ? 1.6 : 0), 0.96, -2.7); g.add(c); }
    for (let k = 0; k < 3; k++) { const c = cage(0.5, 0.5, 0.5); c.position.set(-3.9, 0.96, -0.6 + k * 0.9); g.add(c); }
    for (let k = 0; k < 2; k++) { const ms = new THREE.Group(); box(0.3, 0.05, 0.3, MAT.color('#2a2a30', 0.4), 0, 0, 0, ms); box(0.06, 0.4, 0.08, MAT.color('#e8e8e8', 0.4), -0.08, 0.05, 0, ms); const tb = cyl(0.04, 0.04, 0.3, MAT.color('#2a2a30', 0.3, 0.5), 0, 0.3, 0.05, ms, 10); tb.rotation.x = 0.4; ms.position.set(3.9, 0.96, -0.2 + k * 1.4); g.add(ms); }
    box(0.8, 1.9, 0.7, MAT.color('#f2f2f0', 0.3, 0.2), 4.5, 0, 3.2, g);   // fridge
    for (let k = 0; k < 3; k++) box(2.2, 0.04, 0.4, MAT.color('#d8d8d8', 0.5), -2.0, 1.5 + k * 0.45, -3.75, g);
    for (let k = 0; k < 12; k++) cyl(0.05, 0.05, 0.18, MAT.glass(['#8ac8e8', '#e8a0b8', '#a8e8a0'][k % 3]), -2.9 + (k % 6) * 0.35, 1.54 + Math.floor(k / 6) * 0.45, -3.75, g, 8);
    const bl = new THREE.PointLight('#f4f8ff', 4, 12, 1.4); bl.position.set(0, 3.0, 0); g.add(bl);
    const sg = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.45), new THREE.MeshStandardMaterial({ map: L5.board('INSEKTARIUM', { w: 512, h: 90, bg: '#2fa86a', fg: '#ffffff', font: 'bold 52px Arial' }) })); sg.position.set(0, 2.6, -3.95); g.add(sg);
    g.position.set(LAB.x, 0, LAB.z); scene.add(g); }
  // ---- buckets: one per teras + the hero bucket at H0 (first left house)
  const buckets = []; terasPts.forEach((p, k) => { if (Math.hypot(p.x + 2.6, p.z + 0.2) < 1.5) return; const e = emberW(['#2a7ad8', '#2a9ad8', '#3a6ac8'][k % 3]); e.position.set(p.x, 0.25, p.z); e.rotation.y = h1(k) * 6; scene.add(e); buckets.push(e); });
  const H0 = { x: -2.6, z: -0.2 }; const hero = emberW('#2a7ad8'); hero.scale.setScalar(1.15); hero.position.set(H0.x, 0.25, H0.z); scene.add(hero);
  // bucket markers for the aerial (instanced blue discs over every house in town; on when st.markers)
  const markers = (() => { const pts = []; for (let k = 0; k < 900; k++) { const x = (h1(k * 1.7) - 0.5) * 200, z = -150 + h1(k * 2.3) * 160; if (Math.abs(x) < 12 && z > -60) continue; pts.push([x, z]); } terasPts.forEach((p) => pts.push([p.x, p.z]));
    const m = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.9, 0.9, 0.2, 12), MAT.glow('#3ab8ff', 1.4), pts.length), d = new THREE.Object3D(); pts.forEach(([x, z], k) => { d.position.set(x, 5.5, z); d.updateMatrix(); m.setMatrixAt(k, d.matrix); }); m.userData.pts = pts; m.visible = false; scene.add(m); return m; })();
  // ---- mosquitoes (instanced: bodies + wings)
  const NM = 260, mBody = new THREE.InstancedMesh(new THREE.CapsuleGeometry(0.006, 0.055, 2, 5), MAT.color('#0e0e12', 0.6), NM), mWing = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.05, 0.014), new THREE.MeshStandardMaterial({ color: '#c8d4e0', transparent: true, opacity: 0.3, side: THREE.DoubleSide, depthWrite: false }), NM * 2);
  mBody.frustumCulled = mWing.frustumCulled = false; scene.add(mBody); scene.add(mWing);
  const birds = P.burung(12, [0, 22, -20], 30, 7); scene.add(birds);
  const cats = []; for (let k = 0; k < 4; k++) { const c = H.kucing(['#e8a03a', '#2a2a30', '#f2ebe0', '#8a6a4a'][k]); c.position.set(k % 2 ? 1.2 : -1.3, 0.02, 2 - k * 13); c.rotation.y = k * 1.3; scene.add(c); cats.push(c); }
  const hens = []; for (let k = 0; k < 5; k++) { const a = P.ayam(['#f2ebe0', '#a85a2a', '#2a2a30'][k % 3], k); a.position.set(k % 2 ? 0.8 : -0.6, 0.02, -14 - k * 2.6); a.rotation.y = k; scene.add(a); hens.push(a); }
  const traf = H.traffic(scene, [{ pts: [[-115, 14.2], [115, 14.2]], n: 5 }, { pts: [[115, 17.8], [-115, 17.8]], n: 5 }, { pts: [[-115, 14.4], [115, 14.4]], n: 2, kind: 'delman' }, { pts: [[115, 17.6], [-115, 17.6]], n: 3, kind: 'sepeda' }], G0, [looks.M[0], looks.M[1], looks.W[0], looks.M[2], looks.W[2]]);
  const fx = particles(scene, 5000);

  // ------------------------------------------------------------- story state
  const st = { acts: [], swarms: [], grade: {}, focus: [0, -10, 30], time: 'day', buckets: true, markers: false, fog: null };
  const actors = new Map(); const getActor = (id, h, res, step) => { if (!actors.has(id)) actors.set(id, charBillboard(scene, { height: h, res, light: 0.5, step })); return actors.get(id); };
  const { M, W: Wn, K, WMP, WMPW, FOG, LABM, LABW, UTARINI, DOKTER } = looks;
  const ext = (id, look, x, z, o = {}, h = 1.62, dir = null, y = 0.02) => ({ id, look, x, z, o, h, dir, y });
  const presets = {
    warga(lt, tg, o = {}) { // gang life: kids playing, mothers chatting on terases, men on lincak, walkers, angkringan customers
      const a = [];
      for (let k = 0; k < 10; k++) { const w = (tg * 0.018 + k * 0.1) % 1, dz = k % 2 ? 1 : -1, z = 8 - (dz < 0 ? w : 1 - w) * 64; a.push(ext('wk' + k, k % 3 ? M[k % M.length] : Wn[k % Wn.length], (k % 2 ? 0.55 : -0.55), z, { walk: true, expr: ['smile', 'calm', 'talk', 'smile'][k % 4], talk: k % 4 === 2, hold: o.hp && k % 3 === 0 ? 'hp' : undefined, armR: o.hp && k % 3 === 0 ? 1.3 : 0.3 }, 1.6, [0, dz])); }
      houses.forEach((h, k) => { if (k % 2) return; const s = h.side; a.push(ext('tr' + k, k % 4 ? Wn[k % Wn.length] : M[k % M.length], s * 3.2, h.z + 0.8, { noLegs: k % 3 === 0, expr: o.expr || ['smile', 'talk', 'laugh', 'calm'][k % 4], talk: k % 4 === 1, hold: o.hp && k % 4 === 2 ? 'hp' : undefined, armR: o.hp && k % 4 === 2 ? 1.3 : 0.4 }, k % 3 === 0 ? 1.45 : 1.58, [-s, 0], k % 3 === 0 ? 0.7 : 0.25)); });
      for (let k = 0; k < 5; k++) { const ph = tg * 1.6 + k * 1.3; a.push({ ...ext('kd' + k, K[k % K.length], Math.cos(ph) * 0.9, -20 + k * 0.8 + Math.sin(ph) * 1.6, { walk: true, expr: 'laugh' }, 1.06), dir: [-Math.sin(ph), Math.cos(ph)] }); }
      for (let k = 0; k < 4; k++) a.push(ext('an' + k, M[(k + 1) % M.length], -2.2 + (k % 2) * 0.4, 8.6 + k * 0.55, { noLegs: true, expr: ['laugh', 'talk', 'smile', 'calm'][k], talk: k === 1 }, 1.45, [1, 0], 0.45));
      return o.skip ? a.filter((q) => !o.skip.includes(q.id)) : a;
    },
    petugas(lt, tg, o = {}) { // Wolbachia team at the hero bucket: one kneels and refills, one writes on a clipboard; the resident watches
      const a = [];
      a.push({ ...ext('pg0', WMP, H0.x + 0.75, H0.z + 0.35, { expr: o.e0 || 'smile', hold: 'ember', armR: 0.6, lean: o.face ? 0 : 0.25, talk: !!o.say0, say: o.say0 }, 1.62, o.face ? [1, 0.4] : [-1, 0], 0.02), res: 512, step: 0 });
      a.push({ ...ext('pg1', WMPW, H0.x + 1.6, H0.z - 0.9, { expr: o.e1 || 'calm', hold: 'paper', armR: 1.2 }, 1.56, o.face ? [1, 0.3] : [-1, 0.3], 0.02), res: 512, step: 0 });
      a.push({ ...ext('ibu', Wn[0], H0.x - 0.7, H0.z + 1.3, { expr: o.eIbu || 'worried', armR: 0.4, say: o.sayIbu, talk: !!o.sayIbu }, 1.56, [1, -0.3], 0.25), res: 512, step: 0 });
      return a;
    },
    fogging(lt, tg, o = {}) { // a fogging man walking up the gang in a white cloud
      const z = o.z ?? (-6 - lt * 0.6); st.fog = { x: -0.4, z }; return [{ ...ext('fg', FOG, -0.4, z, { walk: true, expr: 'determined', armR: 1.2, armL: 1.0 }, 1.64, [0, 1]), res: o.res || 0, step: o.res ? 0 : 12 }];
    },
    puskesmas(lt, tg, o = {}) { // patients on the benches, a child on a drip, worried mothers; a doctor
      const a = [], n = o.n ?? 8, bz = PK.z - 5.0;
      for (let k = 0; k < n; k++) { const x = (k < 4 ? -3.2 : 3.2) - 1.0 + (k % 4) * 0.66; a.push(ext('pt' + k, k % 2 ? Wn[k % 4] : M[k % 5], x, bz, { noLegs: true, expr: o.happy ? ['smile', 'laugh', 'calm'][k % 3] : ['sleepy', 'worried', 'frown', 'dizzy'][k % 4], sweat: o.happy ? 0 : 0.6 }, 1.45, [0, -1], 0.48)); }
      if (!o.happy) { a.push({ ...ext('kid', K[0], -0.5, bz + 0.3, { expr: 'sleepy', sweat: 1, flush: 0.6 }, 1.0, [0, -1], 0.02), res: 512, step: 0 }); a.push({ ...ext('mom', Wn[2], 0.3, bz - 0.2, { expr: 'cry', armR: 2.4, armL: 2.2, say: o.say, talk: !!o.say }, 1.56, [0, -1]), res: 512, step: 0 }); }
      a.push(ext('dr', DOKTER, 1.6, bz - 0.4, { expr: o.happy ? 'smile' : 'worried', hold: 'paper', armR: 1.2 }, 1.6, [-0.4, -1]));
      return a;
    },
    lab(lt, tg, o = {}) { // researchers at the cages and microscopes; Prof. Utarini when o.prof
      const a = [], X = LAB.x, Z = LAB.z;
      a.push(ext('lb0', LABM, X - 2.2, Z - 1.9, { expr: 'calm', armR: 1.6, armL: 1.5 }, 1.64, [0, -1]));
      a.push(ext('lb1', LABW, X + 3.1, Z + 0.3, { expr: 'calm', armR: 1.5, lean: 0.15 }, 1.56, [1, 0]));
      a.push(ext('lb2', LABM, X - 3.1, Z + 0.9, { expr: 'smile', hold: 'paper', armR: 1.2 }, 1.62, [-1, 0]));
      for (let k = 0; k < 6; k++) st.swarms.push({ x: X - 4.4 + k * 1.0 + (k > 2 ? 1.6 : 0), y: 1.24, z: Z - 2.7, r: 0.16, n: 9, sc: 1.4 });
      if (o.prof) a.push({ ...ext('ut', UTARINI, X + 0.4, Z + 0.6, { expr: o.profExpr || 'smile', talk: !!o.profSay, say: o.profSay, armR: 0.5 }, 1.58, [0, 1]), res: 640, step: 0 });
      return a;
    },
    tidur(lt, tg, o = {}) { // night: a man asleep on a lincak, mosquitoes feasting
      const a = [{ ...ext('tdr', M[0], -3.3, 7.6, { noLegs: true, expr: o.expr || 'sleepy', armR: 2.5, armL: 2.4, lookY: -0.2, kerok: 0 }, 1.5, [1, 0], 0.62), res: 640, step: 0 }];
      st.swarms.push({ x: -3.2, y: 1.25, z: 7.6, r: 0.7, n: 70 });
      return a;
    },
  };
  const api = {
    time(t) { st.time = t; }, focus(x, z, s = 30) { st.focus = [x, z, s]; }, buckets(v) { st.buckets = v; }, markers(v) { st.markers = v; },
    swarm(x, y, z, r = 0.6, n = 60) { st.swarms.push({ x, y, z, r, n }); },
    cam(cam, keys, lt) { camPath(cam, keys, lt); if (cam.position.y < 0.3) cam.position.y = 0.3; },
    preset(name, lt, tg, o) { st.acts.push(...presets[name](lt, tg, o)); },
    actor(id, look, x, z, o = {}, { h = 1.6, y = 0.02, res = 640, step = 0, dir = null } = {}) { st.acts.push({ id, look, x, z, y, o, h, res, step, dir }); },
    H0, PK, LAB, terasPts, KALI,
  };
  const camRight = new THREE.Vector3(), camFr = new THREE.Frustum(), frM = new THREE.Matrix4(), frP = new THREE.Vector3(), frS = new THREE.Sphere(), dM = new THREE.Object3D();
  return {
    api, state: st,
    begin() { st.acts = []; st.swarms = []; st.focus = [0, -10, 30]; st.time = 'day'; st.buckets = true; st.markers = false; st.fog = null; },
    end(tg, cam) {
      const night = st.time === 'night';
      scene.background = night ? nightSky : daySky; scene.environment = night ? nightSky : daySky; scene.environmentIntensity = night ? 0.22 : 0.45;
      sun.color.set(night ? '#8aa0e8' : '#ffd9a6'); sun.intensity = night ? 0.6 : 3.3;
      hemi.color.set(night ? '#2a3a70' : '#cfe6ff'); hemi.groundColor.set(night ? '#1a1410' : '#8a6a48'); hemi.intensity = night ? 0.5 : 0.65;
      scene.fog.color.set(night ? '#141c38' : '#e6dcc8'); scene.fog.near = night ? 25 : 50; scene.fog.far = night ? 120 : 260;
      for (const l of lamps) l.intensity = night ? 16 : 0; for (const l of porch) l.intensity = night ? 7 : 0; bulbMat.emissiveIntensity = night ? 5 : 0.3;
      st.grade = night ? { sat: 1.05, warm: 0.03, vig: 0.42, grain: 0.03, lift: 0.04 } : { sat: 1.1, warm: 0.05, vig: 0.28, grain: 0.02, lift: 0.02 };
      const [fcx, fcz, fs] = st.focus; sun.target.position.set(fcx, 0, fcz); sun.position.set(fcx + (night ? 12 : -14), 20, fcz + 8); Object.assign(sun.shadow.camera, { left: -fs, right: fs, top: fs, bottom: -fs }); sun.shadow.camera.updateProjectionMatrix();
      for (const b of buckets) b.visible = st.buckets; markers.visible = st.markers;
      birds.visible = !night; birds.userData.tick(tg); cats.forEach((c, k) => c.userData.tick && c.userData.tick(tg + k)); hens.forEach((h, k) => { h.visible = !night; h.userData.peck && h.userData.peck(tg + k); });
      traf.tick(tg, st.acts);
      // mosquitoes
      let n = 0; const wingOpen = (k) => Math.abs(Math.sin(tg * 60 + k)) * 0.9 + 0.1;
      for (const s of st.swarms) for (let k = 0; k < s.n && n < NM; k++, n++) { const a = tg * (1.6 + h1(k) * 1.4) + k * 2.399, rr = s.r * (0.3 + h1(k * 3) * 0.7), x = s.x + Math.cos(a) * rr + Math.sin(tg * 3.1 + k) * 0.08, y = s.y + Math.sin(a * 1.3 + k) * s.r * 0.5 + Math.sin(tg * 5 + k) * 0.04, z = s.z + Math.sin(a) * rr;
        const sc = s.sc || 1.6, hd = -a - Math.PI / 2; dM.position.set(x, y, z); dM.rotation.set(0, hd, Math.PI / 2 - 0.15); dM.scale.setScalar(sc); dM.updateMatrix(); mBody.setMatrixAt(n, dM.matrix);
        for (const sd of [-1, 1]) { dM.rotation.set(sd * wingOpen(k), hd, 0); dM.position.set(x + Math.cos(hd) * 0.0, y + 0.03, z); dM.scale.set(sc, sc, sc); dM.updateMatrix(); mWing.setMatrixAt(n * 2 + (sd > 0 ? 1 : 0), dM.matrix); } }
      mBody.count = n; mWing.count = n * 2; mBody.instanceMatrix.needsUpdate = true; mWing.instanceMatrix.needsUpdate = true;
      fx.begin();
      if (st.fog) { const { x, z } = st.fog; for (let q = 0; q < 260; q++) { const age = ((tg * 0.5 + q / 260) % 1), sp = 0.4 + age * 3.2; fx.put(x + (h1(q) - 0.5) * sp * 1.6, 0.4 + age * 1.6 + h1(q * 3) * 0.6, z - 0.6 - age * 2.6 + (h1(q * 7) - 0.5) * sp, 0.6 + age * 2.4, 0.5 * (1 - age), '#f2f2f0'); } }
      for (const s of st.swarms) for (let k = 0; k < 40; k++) { const a = tg * 2 + k * 1.7, rr = s.r * 1.4 * h1(k * 9); fx.put(s.x + Math.cos(a) * rr, s.y + Math.sin(a * 1.7) * s.r * 0.6, s.z + Math.sin(a) * rr, 0.03, 0.7, '#1a1a1e'); }
      if (night) { for (let q = 0; q < 160; q++) { const z = 6 - h1(q * 1.3) * 60, x = (h1(q * 2.7) - 0.5) * 5, tw = Math.max(0, Math.sin(tg * (2 + h1(q) * 3) + q)); fx.put(x, 0.8 + h1(q * 5) * 2.4, z, 0.05, tw * 0.9, '#d8ff80'); } }   // fireflies/moths
      else { for (let q = 0; q < 60; q++) { const w = (tg * 0.15 + q / 60) % 1; fx.put((h1(q) - 0.5) * 3, 0.2 + w * 0.8, 6 - h1(q * 3) * 60, 0.25 + w * 0.5, 0.12 * (1 - w), '#d8ccb0'); } }   // dust
      fx.end();
      const used = new Set(); cam.updateMatrixWorld(); camFr.setFromProjectionMatrix(frM.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse));
      for (const a of st.acts) {
        frP.set(a.x, (a.y ?? 0) + 0.9, a.z); if (!camFr.intersectsSphere(frS.set(frP, 1.6))) continue;
        if (!a.res && Math.hypot(a.x - cam.position.x, a.z - cam.position.z) < 2.2 && Math.abs((a.y ?? 0) - cam.position.y) < 2.5) continue;
        const bb = getActor(a.id, a.h, a.res || 288, a.step ?? 12); used.add(a.id);
        let fo = {}; if (a.dir) { const dl = Math.hypot(a.dir[0], a.dir[1]) || 1, dx = a.dir[0] / dl, dz = a.dir[1] / dl, cx = cam.position.x - a.x, cz = cam.position.z - a.z, cl = Math.hypot(cx, cz) || 1, toward = (dx * cx + dz * cz) / cl; camRight.set(1, 0, 0).applyQuaternion(cam.quaternion); const side = dx * camRight.x + dz * camRight.z; fo = toward < -0.25 ? { back: true, flip: side < 0, look: 0 } : { look: Math.max(-1, Math.min(1, side * 1.4)) }; }
        bb.mesh.castShadow = true; bb.place(a.x, a.y ?? 0.02, a.z); bb.show(true); bb.face(cam); bb.update(tg, { ...a.look, ...a.o, ...fo, seed: KIT_idSeed(a.id) });
      }
      for (const [id, bb] of actors) if (!used.has(id)) bb.show(false);
    },
  };
}
