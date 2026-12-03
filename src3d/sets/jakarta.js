// src3d/sets/jakarta.js — Jakarta, 1990: a big avenue (along z) lined with ruko shophouses, high-rises behind, kampung
// roofs to the horizon, becak + bajaj + old cars in traffic, a becak stand (pangkalan), a razia truck, a fenced depot
// piled with seized becaks, and the Jakarta Bay harbour to the north (z < -55) where a barge dumps becaks into the sea.
// Under the water (camera y < WL) the look switches: blue fog, caustics, light shafts, fish around a reef of becak wrecks.
// st.era: '1990' (default) | 'now' (becaks gone, ojol motorbikes, a traffic jam, more towers).
import * as THREE from 'three';
import { rng, MAT, TEX, box, cyl, mbox, sky, daylight, charBillboard, camPath, particles, bake } from '../kit.js';
import * as P from '../props.js';
import * as Q from '../props2.js';
import * as KOTA from '../kota.js';
import * as H from '../hidup.js';
import * as B from '../becak.js';
import * as L5 from '../lima.js';

const h1 = (n) => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
const sm = (x) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const WL = -1.2, COAST = -55;
export const seabed = (x, z) => WL - 3 - sm((COAST - z) / 50) * 9 + Math.sin(x * 0.17) * Math.sin(z * 0.13) * 0.5;
const ctex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
export const looks = {
  ABANG: [{ robe: '#e8e2d2', outfit: 'tee', hat: 'caping', bottom: '#3a3a42' }, { robe: '#3a6ab8', outfit: 'tee', hair: 'side', hairColor: '#2a2022', bottom: '#4a3a2a', mustache: true }, { robe: '#c8a26a', outfit: 'tee', hair: 'slick', bottom: '#2a2a30', stubble: true }, { robe: '#a83a3a', outfit: 'tee', hat: 'peci', bottom: '#3a3a3a' }, { robe: '#f2f0e8', outfit: 'tee', hair: 'spike', hairColor: '#1a1418', bottom: '#2a4a5a', sarung: true }],
  WARGA_M: [{ robe: '#f2f0e8', outfit: 'shirt', hair: 'slick', bottom: '#3a3a42' }, { robe: '#3a7a5a', outfit: 'shirt', hair: 'side', bottom: '#2a2a30', glasses: true }, { robe: '#e8823a', outfit: 'tee', hair: 'mop', bottom: '#3a4a5a' }, { robe: '#2a3a6a', outfit: 'suit', hair: 'slick', bottom: '#2a2a30' }],
  WARGA_W: [{ robe: '#c83a6a', outfit: 'dress', hair: 'bob', hairColor: '#2a2022' }, { robe: '#e8b84a', outfit: 'dress', hat: 'kerudung', hatColor: '#f2e8d8' }, { robe: '#3a8ae8', outfit: 'dress', hair: 'bun', hairColor: '#2a2022' }, { robe: '#7a3aa8', outfit: 'dress', hat: 'kerudung', hatColor: '#f4f0e6' }],
  KIDS: [{ robe: '#e8823a', outfit: 'tee', hair: 'tuft', bottom: '#3a4a6a' }, { robe: '#e84a6a', outfit: 'dress', hair: 'bob', hairColor: '#2a2022' }, { robe: '#3a8ae8', outfit: 'tee', hair: 'mop', bottom: '#2f2f38' }],
  PETUGAS: { robe: '#8a7a4a', outfit: 'uniform', hat: 'police', bottom: '#5a4a2a' },
  OJOL: { robe: '#2a9a4a', outfit: 'tee', hat: 'rider', bottom: '#2a2a30' },
  NELAYAN: { robe: '#e8823a', outfit: 'tee', hat: 'caping', bottom: '#2a4a5a' },
  M50: [{ robe: '#f2f0e8', outfit: 'shirt', hat: 'peci', bottom: '#3a3a42' }, { robe: '#c8b48a', outfit: 'shirt', hat: 'peci', sarung: true, bottom: '#5a3a2a' }, { robe: '#e8e2d2', outfit: 'tee', hat: 'caping', bottom: '#4a3a2a' }, { robe: '#8a6a4a', outfit: 'shirt', hair: 'slick', hairColor: '#1a1418', bottom: '#2a2a30', mustache: true }, { robe: '#f2ecd8', outfit: 'suit', hat: 'bowler', hatColor: '#3a3a3a', bottom: '#d8d0c0' }, { robe: '#5a6a4a', outfit: 'shirt', hat: 'peci', bottom: '#2a2a30', glasses: true }],
  W50: [{ robe: '#b85a4a', outfit: 'dress', hair: 'bun', hairColor: '#2a2022' }, { robe: '#4a6a8a', outfit: 'dress', hat: 'kerudung', hatColor: '#f2e8d8' }, { robe: '#c8a85a', outfit: 'dress', hair: 'bun', hairColor: '#2a2022' }, { robe: '#6a4a6a', outfit: 'dress', hat: 'kerudung', hatColor: '#e8d8c8' }],
  K50: [{ robe: '#f2ecd8', outfit: 'tee', hair: 'tuft', bottom: '#5a4a3a' }, { robe: '#c86a5a', outfit: 'dress', hair: 'bob', hairColor: '#2a2022' }, { robe: '#e8d8b0', outfit: 'tee', hair: 'mop', bottom: '#3a3a42' }],
  SJAF: { robe: '#3a3a42', outfit: 'suit', hat: 'peci', glasses: true, bottom: '#3a3a42' },
  HATTA: { robe: '#f2f0e8', outfit: 'suit', hat: 'peci', glasses: true, bottom: '#e8e4d8' },
  RAHMI: { robe: '#a84a5a', outfit: 'dress', hair: 'bun', hairColor: '#1a1418' },
  GUARD50: { robe: '#7a7a5a', outfit: 'uniform', hat: 'police', bottom: '#5a5a42' },
};

const KIT_idSeed = (id) => { let h = 7; for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) % 9973; return h; }; // distinct seed per actor id (per-character takes/idle)

export function build(scene) {
  const r = rng(77);
  const daySky = sky(scene, { top: '#5a9ee0', mid: '#b4d8ee', bot: '#f2e2c4', seed: 31 });
  const fogAir = new THREE.Fog('#e4dccc', 60, 420), fogSea = new THREE.Fog('#2a6a78', 2, 34); scene.fog = fogAir;
  const sun = daylight(scene, { dir: [-40, 60, 30], k: 3.2, size: 45, target: [0, 0, 0], color: '#ffdcae', hemi: ['#d0e4ff', '#8a7a60', 0.7], map: 2048 }); sun.shadow.camera.far = 300; sun.shadow.camera.updateProjectionMatrix();
  const hemi = scene.children.find((o) => o.isHemisphereLight);
  const era90 = new THREE.Group(), eraNow = new THREE.Group(), era50 = new THREE.Group(); scene.add(era90); scene.add(eraNow); scene.add(era50); eraNow.visible = false; era50.visible = false;
  const anim = [];
  // ------------------------------------------------------------- ground: land, road, sidewalks, seawall, sea, seabed
  const land = new THREE.Mesh(new THREE.PlaneGeometry(700, 500), MAT.ground(140, 100)); land.rotation.x = -Math.PI / 2; land.position.set(0, 0, COAST + 250); land.receiveShadow = true; scene.add(land);
  const asphalt = (() => { const t = ctex(256, 256, (c, W, H) => { c.fillStyle = '#4a4a4e'; c.fillRect(0, 0, W, H); for (let i = 0; i < 4000; i++) { c.fillStyle = `rgba(${h1(i) > 0.5 ? 255 : 0},${h1(i) > 0.5 ? 255 : 0},${h1(i) > 0.5 ? 255 : 0},${0.04 + h1(i * 3) * 0.05})`; c.fillRect(h1(i * 7) * W, h1(i * 11) * H, 2, 2); } c.fillStyle = 'rgba(0,0,0,.18)'; for (let i = 0; i < 12; i++) c.fillRect(h1(i * 5) * W, h1(i * 9) * H, 30 + h1(i) * 40, 6); }); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2, 60); return t; })();
  const road = new THREE.Mesh(new THREE.PlaneGeometry(14, 320), new THREE.MeshStandardMaterial({ map: asphalt, roughness: 0.9 })); road.rotation.x = -Math.PI / 2; road.position.set(0, 0.02, 110); road.receiveShadow = true; scene.add(road);
  { const lm = MAT.color('#f2f0e6', 0.6); for (let z = -48; z < 270; z += 6) for (const x of [-3.5, 3.5]) { const d = new THREE.Mesh(new THREE.PlaneGeometry(0.14, 2.6), lm); d.rotation.x = -Math.PI / 2; d.position.set(x, 0.03, z); scene.add(d); } }
  const med = mbox(1.2, 0.22, 318, MAT.plaster('#c8c0b0', 1, 60), 2); med.position.set(0, 0, 110); scene.add(med);
  for (const sx of [-1, 1]) { const sw = mbox(3.4, 0.18, 318, MAT.paving(2, 160), 2); sw.position.set(sx * 8.7, 0, 110); scene.add(sw); const curb = mbox(0.2, 0.2, 318, MAT.plaster('#e8e4da', 1, 80), 2); curb.position.set(sx * 7.05, 0, 110); scene.add(curb); }
  { const wall = mbox(420, 1.4, 1.2, MAT.plaster('#a8a090', 60, 1), 2); wall.position.set(0, -1.1, COAST); scene.add(wall); }
  const sea = Q.laut(700, 420, 140, 84, '#3a7a80'); sea.position.z = COAST - 210; sea.material.side = THREE.DoubleSide; sea.material.transparent = true; sea.material.opacity = 0.88; scene.add(sea);
  const bedM = (() => { const s = TEX.sand(), m = new THREE.MeshStandardMaterial({ map: s.map.clone(), normalMap: s.normalMap.clone(), roughness: 1, color: '#c8c0a0' }); for (const t of [m.map, m.normalMap]) { t.needsUpdate = true; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(50, 50); } return m; })();
  { const g = new THREE.PlaneGeometry(400, 260, 160, 104); g.rotateX(-Math.PI / 2); const p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, seabed(p.getX(i), p.getZ(i) + COAST - 130)); g.computeVertexNormals(); const m = new THREE.Mesh(g, bedM); m.position.z = COAST - 130; m.receiveShadow = true; scene.add(m); }
  const caus = ctex(256, 256, (c) => { c.fillStyle = '#000'; c.fillRect(0, 0, 256, 256); c.strokeStyle = 'rgba(255,255,255,.9)'; for (let i = 0; i < 70; i++) { c.lineWidth = 1 + h1(i) * 2.5; c.beginPath(); const x = h1(i * 3) * 256, y = h1(i * 5) * 256; c.moveTo(x, y); c.bezierCurveTo(x + 30, y - 20, x + 50, y + 30, x + 80 * h1(i * 7), y + 60 * h1(i * 9)); c.stroke(); } }); caus.colorSpace = THREE.NoColorSpace; caus.wrapS = caus.wrapT = THREE.RepeatWrapping; caus.repeat.set(14, 14);
  const causM = new THREE.MeshBasicMaterial({ map: caus, transparent: true, opacity: 0.25, blending: THREE.AdditiveBlending, depthWrite: false, color: '#bff4ff' });
  { const g = new THREE.PlaneGeometry(160, 120, 64, 48); g.rotateX(-Math.PI / 2); const p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, seabed(p.getX(i), p.getZ(i) - 100) + 0.05); const m = new THREE.Mesh(g, causM); m.position.z = -100; scene.add(m); }

  // ------------------------------------------------------------- the reef of becak wrecks (around RF)
  const RF = { x: 4, z: -100 };
  const reef = new THREE.Group(); scene.add(reef);
  for (let i = 0; i < 22; i++) { const a = h1(i * 3.7) * 6.3, d = 3.2 + h1(i * 5.1) * 13, x = RF.x + Math.cos(a) * d * 1.3, z = RF.z + Math.sin(a) * d; const w = B.wreck(i + 1); w.position.set(x, seabed(x, z), z); w.rotation.y = h1(i * 9) * 6.3; reef.add(w); }
  { const hw = B.wreck(7, { clean: true }); hw.scale.setScalar(1.25); hw.position.set(RF.x, seabed(RF.x, RF.z) - 0.05, RF.z); hw.rotation.y = 0.5; hw.children[0].rotation.set(0.05, 0, 0.08); reef.add(hw); }
  { const pl = B.pile({ n: 80, w: 60, d: 40, h: 1, seed: 5, rust: 0.8, flat: true }); pl.position.set(RF.x, seabed(RF.x, RF.z - 4) - 0.2, RF.z - 4); reef.add(pl); }
  { const cols = ['#e86a5a', '#f2a03a', '#d84a8a', '#8a5ad8', '#4ac8a8', '#f2d24a', '#e8e0d0'], n = 360, heads = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), MAT.color('#ffffff', 0.8), n), grass = new THREE.InstancedMesh(new THREE.ConeGeometry(0.07, 1.0, 3), MAT.color('#4a8a4a', 0.8), 700), d = new THREE.Object3D(), c = new THREE.Color();
    for (let i = 0; i < n; i++) { const x = RF.x + (h1(i * 1.7) - 0.5) * 70, z = RF.z + (h1(i * 2.9) - 0.5) * 50, s = 0.2 + h1(i) * 0.45; d.position.set(x, seabed(x, z) + s * 0.3, z); d.scale.set(s, s * 0.7, s); d.rotation.set(0, i, 0); d.updateMatrix(); heads.setMatrixAt(i, d.matrix); heads.setColorAt(i, c.set(cols[i % 7])); }
    for (let i = 0; i < 700; i++) { const x = RF.x + (h1(i * 4.1) - 0.5) * 90, z = RF.z + (h1(i * 6.3) - 0.5) * 60; d.position.set(x, seabed(x, z) + 0.4, z); d.scale.set(1, 0.6 + h1(i) * 0.8, 1); d.rotation.set((h1(i * 2) - 0.5) * 0.4, 0, (h1(i * 5) - 0.5) * 0.4); d.updateMatrix(); grass.setMatrixAt(i, d.matrix); }
    for (const m of [heads, grass]) { m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; reef.add(m); } }
  const NF = 320, fishGeo = new THREE.ConeGeometry(0.1, 0.38, 5); fishGeo.rotateZ(-Math.PI / 2); const fish = new THREE.InstancedMesh(fishGeo, MAT.color('#ffffff', 0.4, 0.3), NF); fish.frustumCulled = false; { const c = new THREE.Color(); for (let i = 0; i < NF; i++) fish.setColorAt(i, c.set(['#f2d24a', '#9ad8f2', '#f2f0e8', '#e86a3a', '#c8c8d0'][Math.floor(i / 64)])); fish.instanceColor.needsUpdate = true; } scene.add(fish);
  const shafts = new THREE.Group(); scene.add(shafts); { const tx = ctex(32, 256, (c) => { const gr = c.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, 'rgba(255,255,255,.9)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = gr; c.fillRect(0, 0, 32, 256); });
    for (let i = 0; i < 24; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.2 + h1(i) * 2, 16), new THREE.MeshBasicMaterial({ map: tx, transparent: true, opacity: 0.12, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, color: '#cff6ff', fog: false })); m.position.set(RF.x + (h1(i * 3) - 0.5) * 50, WL - 8, RF.z + (h1(i * 7) - 0.5) * 40); m.rotation.set(0.25, h1(i) * 3, 0.15); shafts.add(m); } }

  // ------------------------------------------------------------- the avenue: ruko rows, towers, kampung, trees, poles
  const signTex = (txt, bg, fg) => ctex(256, 64, (c, W, H) => { c.fillStyle = bg; c.fillRect(0, 0, W, H); c.strokeStyle = fg; c.lineWidth = 4; c.strokeRect(4, 4, W - 8, H - 8); c.fillStyle = fg; c.font = 'bold 34px Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, W / 2, H / 2 + 2); });
  const SIGNS = [['TOKO EMAS', '#c8202a', '#f2d24a'], ['APOTIK', '#2a6a3a', '#ffffff'], ['RUMAH MAKAN', '#f2f0e6', '#c8202a'], ['TOKO KAIN', '#2a3a7a', '#ffffff'], ['FOTO STUDIO', '#e8b83a', '#2a2a30'], ['BENGKEL', '#3a3a42', '#f2d24a'], ['TOKO BESI', '#8a3a2a', '#ffffff'], ['PANGKAS RAMBUT', '#f2f0e6', '#2a3a7a'], ['PENJAHIT', '#2a6ab8', '#ffffff'], ['TOKO OBAT', '#3a8a5a', '#ffffff'], ['BIOSKOP', '#1a1a20', '#f2d24a'], ['KELONTONG', '#e8823a', '#2a2a30']];
  const winTex = (() => { const t = ctex(64, 128, (c, W, H) => { c.fillStyle = '#d8d0c0'; c.fillRect(0, 0, W, H); for (let y = 6; y < H; y += 16) for (let x = 4; x < W; x += 15) { c.fillStyle = h1(x * 3 + y) > 0.3 ? '#4a6a8a' : '#2a3a4a'; c.fillRect(x, y, 10, 9); } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; })();
  const rukoRow = (sx, z0, z1, seed) => { const g = new THREE.Group(); let z = z0, i = 0; while (z < z1) { const w = 4 + (i % 3) * 0.5, hh = 6.5 + (h1(i + seed) > 0.6 ? 3.2 : 0), col = ['#e8dcc0', '#d8c8a8', '#f2ecd8', '#c8d0c0', '#e0c8b0', '#d0d8e0'][(i + seed) % 6];
      const b = mbox(5.5, hh, w - 0.15, MAT.plaster(col, 2, 2), 2); b.position.set(sx * (10.4 + 2.75), 0, z + w / 2); g.add(b);
      const sh = box(0.12, 2.6, w - 0.6, MAT.color(['#5a5a62', '#7a6a5a', '#3a4a5a'][i % 3], 0.6, 0.3), sx * 10.42, 0, z + w / 2, g);   // rolling shutter / shop front
      const [t, bg, fg] = SIGNS[(i * 5 + seed) % SIGNS.length]; const sg = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.5, 0.9), new THREE.MeshStandardMaterial({ map: signTex(t, bg, fg), roughness: 0.6 })); sg.rotation.y = sx < 0 ? Math.PI / 2 : -Math.PI / 2; sg.position.set(sx * 10.32, 3.1, z + w / 2); g.add(sg);
      box(1.3, 0.12, w - 0.2, MAT.color('#9a948a', 0.8), sx * 9.75, 2.6, z + w / 2, g);   // awning slab
      for (let k = 0; k < 2; k++) { const wn = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.1), MAT.color('#3a4a5a', 0.15, 0.4)); wn.rotation.y = sx < 0 ? Math.PI / 2 : -Math.PI / 2; wn.position.set(sx * 10.33, 4.6, z + 0.9 + k * (w - 1.8)); g.add(wn); }
      z += w; i++; } scene.add(g); bake(g); };
  for (const sx of [-1, 1]) { rukoRow(sx, sx < 0 ? -30 : -44, 2, sx > 0 ? 3 : 7); rukoRow(sx, 14, 66, sx > 0 ? 11 : 17); rukoRow(sx, 78, 260, sx > 0 ? 21 : 29); }
  const towers = new THREE.Group(); scene.add(towers); const towersNow = new THREE.Group(); eraNow.add(towersNow);
  const tower = (x, z, w, d, hh, col, grp) => { const m = new THREE.MeshStandardMaterial({ map: winTex.clone(), color: col, roughness: 0.4, metalness: 0.2 }); m.map.needsUpdate = true; m.map.repeat.set(Math.round(w / 3), Math.round(hh / 3.5)); const b = new THREE.Mesh(new THREE.BoxGeometry(w, hh, d), m); b.position.set(x, hh / 2, z); b.castShadow = true; b.receiveShadow = true; grp.add(b); box(w + 0.4, 0.6, d + 0.4, MAT.color('#c8c4bc', 0.7), x, hh, z, grp); };
  for (let k = 0; k < 14; k++) { const sx = k % 2 ? 1 : -1, z = 10 + k * 18 + h1(k) * 6; tower(sx * (26 + h1(k * 3) * 14), z, 12 + h1(k * 5) * 8, 12, 22 + h1(k * 7) * 36, ['#e8e4d8', '#c8d4dc', '#d8ccb8'][k % 3], towers); }
  for (let k = 0; k < 16; k++) { const sx = k % 2 ? 1 : -1, z = 20 + k * 16 + h1(k * 11) * 6; tower(sx * (22 + h1(k * 13) * 30), z, 10 + h1(k * 5) * 10, 10 + h1(k * 2) * 6, 60 + h1(k * 9) * 80, ['#7a9ab8', '#5a7a9a', '#a8c0d0', '#3a5a7a'][k % 4], towersNow); }
  const mon = new THREE.Group(); { const base = mbox(18, 4, 18, MAT.plaster('#e8e4d8', 3, 1), 2); mon.add(base); const sh = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 3.2, 90, 4), MAT.plaster('#f2f0e8', 1, 6)); sh.rotation.y = Math.PI / 4; sh.position.y = 49; sh.castShadow = true; mon.add(sh); const fl = new THREE.Mesh(new THREE.ConeGeometry(2.2, 6, 10), MAT.color('#d8a830', 0.3, 0.8)); fl.position.y = 97; mon.add(fl); mon.position.set(0, 0, 300); scene.add(mon); }
  for (const sx of [-1, 1]) { const t = KOTA.layout({ x0: sx < 0 ? -44 : 17, x1: sx < 0 ? -17 : 44, z0: sx < 0 ? -28 : -40, z1: 300, groundY: () => 0, ok: (x, z) => !(sx < 0 && z < -30), seed: sx < 0 ? 51 : 53, block: 16, density: 0.8 }); KOTA.houses(scene, t.houses); KOTA.trees(scene, t.trees); }
  { const t = KOTA.layout({ x0: -230, x1: -44, z0: -40, z1: 300, groundY: () => 0, ok: () => true, seed: 41, block: 24, density: 0.9 }); KOTA.houses(scene, t.houses); KOTA.trees(scene, t.trees); KOTA.palms(scene, t.palms); }
  { const t = KOTA.layout({ x0: 44, x1: 230, z0: -40, z1: 300, groundY: () => 0, ok: () => true, seed: 43, block: 24, density: 0.9 }); KOTA.houses(scene, t.houses); KOTA.trees(scene, t.trees); KOTA.palms(scene, t.palms); }
  { const tr = [], gapL = (z) => (z > 62 && z < 82) || (z > 0 && z < 12), gapR = (z) => (z > 62 && z < 82) || (z > 0 && z < 16); for (let z = -40; z < 270; z += 9) { if (!gapL(z + 2)) tr.push({ x: -7.6, y: 0.18, z: z + 2, s: 1.0 + h1(z) * 0.4 }); if (!gapR(z + 6)) tr.push({ x: 7.6, y: 0.18, z: z + 6, s: 1.0 + h1(z * 3) * 0.4 }); if (z % 18 === 4) tr.push({ x: 0, y: 0.22, z, s: 0.7 }); } KOTA.trees(scene, tr); }
  const poles = new THREE.Group(); scene.add(poles); for (let z = -40; z < 260; z += 22) for (const sx of [-1, 1]) { const t = P.tiang(8); t.position.set(sx * 7.3, 0.18, z + (sx > 0 ? 11 : 0)); poles.add(t); } bake(poles);
  // halte (bus stop) + billboards + phone booth
  const ht = new THREE.Group(); { for (const z of [-2, 2]) cyl(0.05, 0.05, 2.5, MAT.color('#c8c8cc', 0.3, 0.7), 0, 0, z, ht, 8); box(1.6, 0.08, 4.6, MAT.color('#2a6ab8', 0.5), 0.2, 2.5, 0, ht); box(0.4, 0.45, 3.6, MAT.wood('#8a6a44', 1, 1, 2), 0.3, 0, 0, ht); ht.position.set(-8.6, 0.18, 40); scene.add(ht); bake(ht); }
  for (const [x, z, t] of [[-11, 70, 'KACANG GARING'], [11, 96, 'OBAT NYAMUK BAKAR'], [-11, 120, 'FILM INDONESIA']]) { const b = new THREE.Group(); for (const dz of [-2.5, 2.5]) cyl(0.12, 0.12, 9, MAT.color('#6a6a72', 0.5, 0.6), 0, 0, dz, b, 8); const bm = new THREE.Mesh(new THREE.PlaneGeometry(7, 3), new THREE.MeshStandardMaterial({ map: signTex(t, ['#c8202a', '#2a6a3a', '#2a3a7a'][Math.floor(h1(z) * 3)], '#ffffff'), roughness: 0.6, side: THREE.DoubleSide })); bm.rotation.y = Math.PI / 2; bm.position.set(0, 10, 0); b.add(bm); b.position.set(x, 0, z); scene.add(b); }
  // street life props on the sidewalks: warungs, gerobak, kaki lima mats, pots
  const street = new THREE.Group(); scene.add(street);
  for (const [x, z, ry, k] of [[-9.0, 6, Math.PI / 2, 'w'], [9.0, 48, -Math.PI / 2, 'w'], [-9.2, 30, 0, 'g'], [9.2, 12, Math.PI, 'g'], [-9.2, 58, 0, 'g'], [9.0, 70, -Math.PI / 2, 'w']]) { const o = k === 'w' ? P.warung(Math.round(z)) : Q.gerobak(['#2f8ab8', '#e8823a', '#c8323a'][Math.floor(h1(z) * 3)], ['BAKSO', 'ES CENDOL', 'SOTO'][Math.floor(h1(z * 3) * 3)]); o.position.set(x, 0.18, z); o.rotation.y = ry; street.add(o); }
  for (let k = 0; k < 10; k++) { const t = P.tikar(1.4, 1.0, ['#c83a3a', '#2a6a8a', '#e8b83a'][k % 3], '#f2e8c8'); t.position.set((k % 2 ? 9.2 : -9.2), 0.19, -30 + k * 9); street.add(t); const kr = Q.krat(3, k); kr.scale.setScalar(0.6); kr.position.set((k % 2 ? 9.6 : -9.6), 0.18, -28 + k * 9); street.add(kr); }
  street.children.forEach((o) => bake(o));
  // ------------------------------------------------------------- 1950 only: De Javasche Bank + queue, pasar, Indies villa, radio warung, podium
  const BK = { x: 11.4, z: 72 }, PS = { x: -15, z: 72 }, VL = { x: 17.6, z: 8 }, RD = { x: -8.0, z: 6.6 }, PD = { x: 9.7, z: 72 }, DECK = 1.38;
  { const b = L5.bank(); b.rotation.y = Math.PI; b.position.set(BK.x, 0.18, BK.z); era50.add(b); bake(b);
    for (const [x, z] of [[-12, 67.5], [-15, 67.5], [-18, 67.5], [-12, 72], [-15, 72], [-18, 72], [-12, 76.5], [-15, 76.5], [-18, 76.5]]) { const k = L5.kios(['#c8a86a', '#a84a3a', '#4a7a8a', '#c8b84a', '#8a5a7a'][Math.floor(h1(x * z) * 5)], Math.floor(h1(x + z) * 9)); k.position.set(x, 0, z); era50.add(k); bake(k); }
    const ground50 = new THREE.Mesh(new THREE.PlaneGeometry(12, 12), MAT.paving(6, 6)); ground50.rotation.x = -Math.PI / 2; ground50.position.set(-16, 0.015, 72); era50.add(ground50);
    const v = L5.villa({ seed: 3 }); v.rotation.y = Math.PI; v.position.set(VL.x, 0.0, VL.z); era50.add(v); bake(v);
    const tf = new THREE.Group(); { const mj = L5.mesinJahit(); mj.rotation.y = Math.PI / 2; mj.position.set(-1.4, 0.3, -0.9); tf.add(mj); const mt = L5.meja(0.7, 0.7, 0.66); mt.position.set(-1.2, 0.3, 1.6); tf.add(mt); for (const z of [0.9, 2.3]) { const k = L5.kursiRotan(); k.rotation.y = z > 1 ? -Math.PI / 2 : Math.PI / 2; k.position.set(-1.2, 0.3, z); tf.add(k); } const kt = L5.kursiRotan(); kt.rotation.y = Math.PI; kt.position.set(-1.0, 0.3, -1.7); tf.add(kt); const r = L5.radio(); r.position.set(-1.2, 0.96, 1.6); tf.add(r); }
    tf.rotation.y = Math.PI; tf.position.set(VL.x - 1.3 - 1.3, 0, VL.z); era50.add(tf); bake(tf);
    const rd = new THREE.Group(); const mt2 = L5.meja(1.0, 0.6, 0.75); rd.add(mt2); const ro = L5.radio(); ro.position.set(0, 0.75, 0); ro.rotation.y = Math.PI; rd.add(ro); for (let i = 0; i < 3; i++) { const bk = Q.bangku(1.4); bk.position.set(-0.9 - i * 0.0, 0, -1.4 + i * 1.4); bk.rotation.y = Math.PI / 2; if (i !== 1) rd.add(bk); } rd.position.set(RD.x, 0.18, RD.z); era50.add(rd); bake(rd);
    { const sg = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 0.9), new THREE.MeshStandardMaterial({ map: signTex('TOKO EMAS', '#c8202a', '#f2d24a'), roughness: 0.6 })); sg.rotation.y = Math.PI / 2; sg.position.set(-10.22, 3.1, 48.6); era50.add(sg); const gl = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 1.0), MAT.glow('#f2c84a', 0.5)); gl.rotation.y = Math.PI / 2; gl.position.set(-10.2, 1.5, 48.6); era50.add(gl); }
    const pd = L5.podium('RRI'); pd.rotation.y = Math.PI; pd.position.set(PD.x, DECK, PD.z); era50.add(pd);
  }
  // ------------------------------------------------------------- Muara Baru (era 'now'): fishing kampung behind a tall sea wall, the drowned mosque outside it
  const MQ = { x: -24, z: -68 }, TG = { x: -30, z: -55.8, h: 4.2 }, MK = { x: -28, z: -42 }, muara = new THREE.Group(); eraNow.add(muara);
  const mqBase = WL - 1.0, masjidG = L5.masjid({ ruin: true }); masjidG.position.set(MQ.x, mqBase, MQ.z); masjidG.rotation.y = 0.15; scene.add(masjidG);
  { const f = mbox(9.4, 6, 9.4, MAT.plaster('#8a8470', 2, 2), 2); f.position.set(MQ.x, mqBase - 3, MQ.z); f.rotation.y = 0.15; scene.add(f); }
  const pastLand = new THREE.Mesh(new THREE.CircleGeometry(30, 32), MAT.ground(12, 12)); pastLand.rotation.x = -Math.PI / 2; pastLand.position.set(MQ.x, WL + 0.62, MQ.z); pastLand.visible = false; scene.add(pastLand);
  const tgw = L5.tanggul(64, TG.h, 1.6); tgw.position.set(TG.x, 0, TG.z); muara.add(tgw); bake(tgw);
  { const pl = new THREE.Group(), wm = MAT.wood('#6a5236', 1, 1, 2); for (let i = 0; i < 26; i++) { if (i % 7 === 4 || i % 11 === 6) continue; box(1.4, 0.06, 0.24, wm, 0, 0, -i * 0.42, pl); } for (let i = 0; i < 9; i++) for (const sx of [-0.6, 0.6]) cyl(0.06, 0.06, 2.4, wm, sx, -2.0, -i * 1.3, pl, 6); pl.position.set(MQ.x + 0.8, WL + 0.35, TG.z - 1.2); muara.add(pl); bake(pl); }
  const mboats = []; for (let i = 0; i < 4; i++) { const b = P.perahu(4.6, [['#2f6ab8', '#f2f0e8', '#c8323a'], ['#2fa86a', '#f2d24a', '#f2f0e8']][i % 2], 40 + i); b.position.set(MQ.x - 9 + i * 6.5, WL - 0.3, MQ.z + 6 - (i % 2) * 14); b.rotation.y = i * 1.4; scene.add(b); mboats.push(b); }
  // the kampung: three rows of small houses along two raised paved gangs (y 0.3); the row nearest the camera is sunk ("rumah pendek")
  const gangY = 0.3, mkHouses = [];
  for (const gz of [-37.6, -45.2]) { const gp = mbox(28, 0.3, 2.4, MAT.paving(14, 1.2), 2); gp.position.set(MK.x, 0.15, gz); muara.add(gp); }
  [[-33.6, Math.PI, 0], [-41.4, 0, 0], [-49.2, 0, -0.65]].forEach(([z, ry, y0], row) => { for (let k = 0; k < 6; k++) { const x = -40 + k * 4.8; const h = P.rumah({ w: 4.2, d: 4.0, h: 2.6, teras: 1.2, td: 1.2, wall: ['#e7dcc0', '#cfe3d4', '#f0d9b8', '#d6e2ee', '#e8cfc8', '#dfe6c8'][(k + row) % 6], trim: ['#6a4428', '#2f5a6a', '#7a3a2a'][k % 3], curtain: ['#c85a5a', '#4a8ac8', '#4aa87a'][k % 3], seed: 50 + row * 6 + k, no: 10 + k, rise: 1.3 }); h.rotation.y = ry; h.position.set(x, y0, z + (row === 1 ? 0 : 0)); muara.add(h); bake(h); mkHouses.push({ x, z, row }); } });
  // walls of sandbags at doors of the sunk row, drums, nets, a boat on blocks, jemuran
  { const dr = new THREE.Group(); for (let k = 0; k < 6; k++) { const kr = Q.karung(4, 60 + k); kr.scale.setScalar(0.8); kr.position.set(-40 + k * 4.8 + 1.1, gangY, -46.9); dr.add(kr); const d = Q.drum(2, k); d.scale.setScalar(0.8); d.position.set(-38.2 + k * 4.8, gangY, -39.0); dr.add(d); }
    for (const [x, z] of [[-41, -37.2], [-13.2, -40.6]]) { const jm = P.jemuran(3.0, x); jm.position.set(x, gangY, z); dr.add(jm); }
    const pb = P.perahu(5.2, ['#e8823a', '#2f4a8a', '#f2f0e8'], 77); pb.position.set(-12.5, 0.6, -52); pb.rotation.y = 0.2; dr.add(pb); const jr = P.jaring(3, 1.4); jr.position.set(-14, 0, -53.8); dr.add(jr);
    muara.add(dr); dr.children.forEach((o) => bake(o)); }
  const pumps = []; for (const [x, z] of [[-17.4, -43.9], [-27.0, -39.0], [-36.6, -43.9]]) { const pm = L5.pompa(); pm.position.set(x, gangY, z); pm.rotation.y = z < -42 ? Math.PI / 2 : -Math.PI / 2; muara.add(pm); pumps.push(pm); }
  const robM = new THREE.MeshStandardMaterial({ color: '#7a6e4e', roughness: 0.12, metalness: 0.15, transparent: true, opacity: 0.86 }), rob = new THREE.Mesh(new THREE.PlaneGeometry(31, 22), robM); rob.rotation.x = -Math.PI / 2; rob.position.set(MK.x, -1, -42.5); rob.visible = false; muara.add(rob);
  const fleet50 = []; for (let i = 0; i < 18; i++) { const del = i % 3 === 0, o = del ? H.delman(['#2f6ab8', '#7a3a2a', '#2a6a3a'][i % 3]) : L5.sepeda(['#2a2a30', '#3a3a42', '#5a3a2a'][i % 3]); const ln = i % 2 ? { x: 2.2, d: 1 } : { x: -2.2, d: -1 }; o.rotation.y = ln.d > 0 ? -Math.PI / 2 : Math.PI / 2; o.visible = false; scene.add(o); fleet50.push({ o, ln, del, i, off: i / 18 + h1(i * 3) * 0.03, v: del ? 2.2 : 3.2 }); }
  const birds = P.burung(14, [0, 26, 20], 34, 5); scene.add(birds);
  const cats = []; for (let k = 0; k < 4; k++) { const c = H.kucing(['#e8a03a', '#2a2a30', '#f2ebe0'][k % 3]); c.position.set(k % 2 ? 9.4 : -9.4, 0.18, -10 + k * 13); c.rotation.y = k; scene.add(c); cats.push(c); }

  // ------------------------------------------------------------- 1990 only: pangkalan, razia truck, depot pile, becak traffic
  const PK = { x: 8.3, z: 22 }, parked = [];
  for (let i = 0; i < 7; i++) { const b = B.becak(['#2a6ab8', '#c8323a', '#2a8a4a', '#e8b83a', '#3a3a8a', '#e8823a', '#7a3a8a'][i], i + 2); b.position.set(PK.x - 0.6, 0.18, PK.z + i * 2.3); b.rotation.y = Math.PI / 2 + (h1(i) - 0.5) * 0.15; era90.add(b); parked.push(b); }
  const TRK = { x: 5.4, z: -14 }; { const t = Q.truk('#4a6a3a', 'kayu', 1); t.children.filter((c) => c.geometry && c.geometry.type === 'CylinderGeometry' && c.scale.z < 0.6).forEach((c) => { c.visible = false; }); t.rotation.y = Math.PI / 2; t.position.set(TRK.x, 0, TRK.z); era90.add(t); for (let i = 0; i < 5; i++) { const b = B.becak(['#2a6ab8', '#c8323a', '#2a8a4a', '#e8b83a', '#3a3a8a'][i], 30 + i); b.position.set(TRK.x + (i % 2 ? 0.45 : -0.45), 1.45 + Math.floor(i / 2) * 0.7, TRK.z - 1.5 + (i % 3) * 1.1); b.rotation.set((i % 2 ? 0.3 : -0.25), i * 1.3, (i % 3 - 1) * 0.35); era90.add(b); } }
  const DP = { x: -26, z: -43 }; { const g = new THREE.Group(); const pm = MAT.color('#9aa0a8', 0.5, 0.6); for (let k = -1; k <= 1; k += 2) { box(26, 2.4, 0.08, pm, DP.x, 0, DP.z + k * 9, g); } box(0.08, 2.4, 18, pm, DP.x - 13, 0, DP.z, g); box(0.08, 2.4, 6, pm, DP.x + 13, 0, DP.z - 6, g); box(0.08, 2.4, 6, pm, DP.x + 13, 0, DP.z + 6, g); era90.add(g); bake(g);
    const pile = B.pile({ n: 160, w: 20, d: 13, h: 4.5, seed: 9 }); pile.position.set(DP.x - 1, 0, DP.z); era90.add(pile);
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(5, 0.9), new THREE.MeshStandardMaterial({ map: signTex('BARANG SITAAN', '#c8202a', '#ffffff') })); sign.rotation.y = Math.PI / 2; sign.position.set(DP.x + 13.06, 2.0, DP.z - 6); era90.add(sign); }
  // harbour: quay, barge loaded with becaks, tug, fishing boats, warehouses, crane
  const BG = { x: 22, z: -74 }, bargeY = WL + 0.9;
  { const dq = Q.dermaga(34, 8); dq.rotation.y = Math.PI / 2; dq.position.set(12, WL - 0.6, COAST); scene.add(dq); bake(dq);
    const barge = new THREE.Group(); box(9, 1.6, 26, MAT.color('#5a4a3a', 0.7, 0.3), 0, -0.7, 0, barge); box(9.2, 0.3, 26.2, MAT.color('#c8323a', 0.6), 0, 0.75, 0, barge); barge.position.set(BG.x, WL, BG.z); scene.add(barge); bake(barge);
    const bp = B.pile({ n: 70, w: 7.5, d: 22, h: 3, seed: 13 }); bp.position.set(BG.x, bargeY, BG.z); era90.add(bp);
    const tug = new THREE.Group(); box(7, 1.4, 3, MAT.color('#2a3a5a', 0.5), 0, -0.4, 0, tug); box(3, 1.8, 2.4, MAT.color('#f2f0e8', 0.5), -0.8, 1.0, 0, tug); cyl(0.3, 0.3, 1.4, MAT.color('#c8323a'), -1.2, 2.8, 0, tug, 10); tug.rotation.y = Math.PI / 2; tug.position.set(BG.x - 7.5, WL, BG.z + 8); scene.add(tug); bake(tug); }
  const boats = []; for (let i = 0; i < 16; i++) { const b = P.perahu(4.5 + h1(i) * 1.5, [['#2f6ab8', '#f2f0e8', '#c8323a'], ['#2fa86a', '#f2d24a', '#f2f0e8'], ['#e8823a', '#2f4a8a', '#f2f0e8']][i % 3], i); b.position.set(-60 + h1(i * 3) * 50 + (i > 8 ? 60 : 0), WL - 0.3, COAST - 12 - h1(i * 5) * 60); b.rotation.y = h1(i * 7) * 6.3; scene.add(b); boats.push(b); }
  for (let k = 0; k < 6; k++) { const gd = new THREE.Group(); const b = mbox(16, 7, 12, MAT.plaster(['#c8c0b0', '#b8b0a0', '#d8d0c0'][k % 3], 3, 2), 2); gd.add(b); const rf = new THREE.Mesh(new THREE.CylinderGeometry(8.5, 8.5, 12.2, 16, 1, false, 0, Math.PI), MAT.color('#8a8e94', 0.4, 0.5)); rf.rotation.z = Math.PI / 2; rf.rotation.y = Math.PI / 2; rf.scale.set(0.35, 1, 1); rf.position.y = 7; gd.add(rf); gd.position.set(40 + k * 18, 0, COAST + 10); scene.add(gd); bake(gd); }
  for (let k = 0; k < 3; k++) { const cr = new THREE.Group(), cm = MAT.color('#e8b83a', 0.5, 0.4); for (const [x, z] of [[-2, -2], [2, -2], [-2, 2], [2, 2]]) cyl(0.2, 0.2, 16, cm, x, 0, z, cr, 6); box(4.6, 0.6, 30, cm, 0, 16, -8, cr); cr.position.set(52 + k * 22, 0, COAST + 2); scene.add(cr); bake(cr); }
  // falling becaks (dump animation) — a few full models
  const falling = []; for (let i = 0; i < 6; i++) { const b = B.becak(['#2a6ab8', '#c8323a', '#2a8a4a', '#e8b83a', '#3a3a8a', '#e8823a'][i], i + 20); b.visible = false; scene.add(b); falling.push(b); }
  // traffic: becaks (rider + passenger billboards), bajaj, cars; ojol in 'now'
  const LANES = [{ x: -5.6, d: -1, kind: 'becak', n: 12, v: 1.6 }, { x: 5.6, d: 1, kind: 'becak', n: 12, v: 1.5 }, { x: -2.2, d: -1, kind: 'mix', n: 16, v: 6 }, { x: 2.2, d: 1, kind: 'mix', n: 16, v: 5.5 }];
  const fleet = []; LANES.forEach((ln, li) => { for (let k = 0; k < ln.n; k++) { const kind = ln.kind === 'becak' ? 'becak' : ['mobil', 'bajaj', 'mobil', 'becak', 'mobil', 'bajaj'][k % 6]; const col = ['#2a6ab8', '#c8323a', '#2a8a4a', '#e8b83a', '#e8e8ea', '#3a3a42', '#7a3a2a'][(k + li * 3) % 7]; const o = kind === 'becak' ? B.becak(col, k + li * 7) : kind === 'bajaj' ? B.bajaj() : Q.mobil(col); o.rotation.y = ln.d > 0 ? -Math.PI / 2 : Math.PI / 2; scene.add(o); fleet.push({ o, ln, k, kind, id: `bc${li}_${k}`, off: k / ln.n + h1(k + li) * 0.05 }); } });
  const ojol = []; for (let i = 0; i < 18; i++) { const m = P.motor(['#2a2a30', '#c8323a', '#e8e8ea'][i % 3]); m.rotation.z = 0; m.visible = false; scene.add(m); ojol.push(m); }
  const jam = []; for (let i = 0; i < 26; i++) { const c = Q.mobil(['#e8e8ea', '#3a3a42', '#c8c8cc', '#2a3a6a', '#8a2a2a'][i % 5]); c.rotation.y = i % 2 ? -Math.PI / 2 : Math.PI / 2; c.position.set(i % 2 ? (i % 4 === 1 ? 2.2 : 5.2) : (i % 4 === 0 ? -2.2 : -5.2), 0, -30 + Math.floor(i / 2) * 6 + h1(i) * 1.5); eraNow.add(c); jam.push(c); }
  // lamps for the street at dusk are not needed (day story)
  const fx = particles(scene, 6000);

  // ------------------------------------------------------------- story state
  const st = { acts: [], grade: {}, focus: [0, 0, 45], era: '1990', dump: -1, razia: null, rob: -1, past: false };
  const actors = new Map(); const getActor = (id, h, res, step) => { if (!actors.has(id)) actors.set(id, charBillboard(scene, { height: h, res, light: 0.5, step })); return actors.get(id); };
  const { ABANG, WARGA_M, WARGA_W, KIDS, PETUGAS, OJOL, NELAYAN, M50, W50, K50, SJAF, HATTA, RAHMI, GUARD50 } = looks;
  const ext = (id, look, x, z, o = {}, h = 1.62, dir = null, y) => ({ id, look, x, z, o, h, dir, y });
  const laneZ = (f, ln) => { const L = 300, z = ((f % 1) + 1) % 1 * L - 45; return ln.d > 0 ? z : 255 - (z + 45); };
  const presets = {
    jalan(lt, tg, o = {}) { // sidewalks full of people: walkers, vendors, kids, couples; (traffic riders are added in end())
      const a = [], now = st.era === 'now', M = WARGA_M, Wn = WARGA_W;
      for (let i = 0; i < 26; i++) { const sx = i % 2 ? 1 : -1, w = ((tg * 0.012 + i * 0.041) % 1), dz = i % 4 < 2 ? 1 : -1, z = -40 + (dz > 0 ? w : 1 - w) * 130; a.push(ext('w' + i, i % 3 ? M[i % M.length] : Wn[i % Wn.length], sx * (8.0 + (i % 3) * 0.6), z, { walk: true, expr: ['smile', 'calm', 'talk', 'smug'][i % 4], talk: i % 4 === 2, armR: i % 7 === 0 ? 2.9 : 0.3 }, i % 9 === 4 ? 1.08 : 1.6, [0, dz], 0.18)); }
      for (let i = 0; i < 12; i++) { const sx = i % 2 ? 1 : -1, z = -30 + i * 9; a.push(ext('v' + i, i % 3 ? Wn[i % Wn.length] : M[(i + 1) % M.length], sx * 9.5, z + 0.5, { noLegs: true, expr: ['smile', 'talk', 'laugh'][i % 3], talk: i % 3 === 1, armR: 1.0 }, 1.5, [-sx, 0], 0.5)); }
      for (let i = 0; i < 4; i++) { const k = tg * 1.3 + i * 1.6; a.push({ ...ext('kd' + i, KIDS[i % 3], -8.6 + Math.cos(k) * 0.8, 16 + i * 1.2 + Math.sin(k) * 1.2, { walk: true, expr: 'laugh' }, 1.06, null, 0.18), dir: [-Math.sin(k), Math.cos(k)] }); }
      for (let i = 0; i < 3; i++) { const w = ((tg * 0.02 + i * 0.33) % 1), z = -20 + w * 90; a.push(ext('cA' + i, M[i % M.length], 8.4, z, { walk: true, expr: 'smile' }, 1.62, [0, 1], 0.18)); a.push(ext('cB' + i, Wn[i % Wn.length], 8.9, z, { walk: true, expr: 'laugh' }, 1.54, [0, 1], 0.18)); }
      if (!now && o.pangkalan !== false) for (let i = 0; i < parked.length; i++) { const b = parked[i], sl = i % 3 === 0, s2 = st.sleepy; a.push(ext('pk' + i, ABANG[i % ABANG.length], b.position.x + 0.3, b.position.z, { noLegs: true, expr: sl || s2 ? 'sleepy' : ['smile', 'talk', 'laugh'][i % 3], talk: !sl && i % 3 === 1, armR: sl ? 2.6 : 0.6, armL: sl ? 2.6 : 0.4, lookY: sl ? -0.3 : 0, say: i === 3 ? o.pkSay : undefined }, 1.5, [1, 0], 0.18 + 0.62)); }
      if (!now && o.pangkalan !== false) for (let i = 0; i < 3; i++) a.push(ext('pq' + i, ABANG[(i + 2) % ABANG.length], PK.x + 1.0, PK.z + 2 + i * 3.5, { noLegs: true, expr: ['laugh', 'smug', 'talk'][i], talk: true, armR: 1.2 }, 1.5, [-1, 0], 0.5));
      return a;
    },
    razia(lt, tg, o = {}) { // officers seizing becaks onto the truck; drivers protesting; onlookers
      const a = [], k = o.k ?? 0.5;
      for (let i = 0; i < 4; i++) { const x = TRK.x - 1.6 - (i % 2) * 0.8, z = TRK.z + 4 + i * 1.2 - k * 2.5; a.push(ext('pt' + i, PETUGAS, x, z, { expr: i === 0 ? 'angry' : 'determined', walk: k > 0 && k < 1, armR: 1.6, armL: 1.3, point: i === 0 && !!o.point, say: i === 0 ? o.ptSay : undefined }, 1.64, [0.3, -1], 0.02)); }
      a.push(ext('ab0', ABANG[1], TRK.x - 3.2, TRK.z + 5.6 - k * 1.5, { expr: o.abExpr || 'worried', armR: 2.4, armL: 2.0, say: o.abSay, talk: !!o.abSay, sweat: 0.8 }, 1.62, [0.4, -1], 0.02));
      a.push(ext('ab1', ABANG[3], TRK.x - 4.6, TRK.z + 7.5, { expr: 'cry', armR: 0.4 }, 1.6, [0.6, -1], 0.18));
      for (let i = 0; i < 8; i++) a.push(ext('on' + i, i % 2 ? WARGA_W[i % 4] : WARGA_M[i % 4], -8.4 + (i % 2) * 0.7, TRK.z - 4 + i * 1.4, { expr: ['shock', 'worried', 'talk', 'shock'][i % 4], talk: i % 4 === 2, point: i === 3 }, i === 5 ? 1.06 : 1.6, [1, 0], 0.18));
      st.razia = { k }; st.eastClear = true;
      return a;
    },
    depot(lt, tg, o = {}) { // guards at the depot gate, drivers outside the fence looking in
      const a = [];
      for (let i = 0; i < 3; i++) a.push(ext('dg' + i, PETUGAS, DP.x + 13.8, DP.z - 1.8 + i * 1.6, { expr: 'determined', armR: 0.3 }, 1.64, [1, 0], 0.02));
      for (let i = 0; i < 7; i++) a.push(ext('dw' + i, ABANG[i % ABANG.length], DP.x + 15.5 + (i % 2) * 0.7, DP.z - 9 + i * 1.2, { expr: ['cry', 'worried', 'frown', 'shock'][i % 4], armR: i % 3 === 0 ? 2.6 : 0.3, armL: i % 3 === 0 ? 2.6 : 0.3 }, 1.6, [-1, 0], 0.02));
      for (let i = 0; i < 4; i++) a.push(ext('dp' + i, PETUGAS, DP.x - 6 + i * 3.5, DP.z + 6, { expr: 'calm', walk: true, armR: 2.4, armL: 2.2 }, 1.64, [1, 0], 0.02));
      return a;
    },
    laut(lt, tg, o = {}) { // workers on the barge pushing becaks overboard; fishermen in boats watching
      const a = []; st.dump = o.dump ?? tg;
      for (let i = 0; i < 6; i++) { const ph = Math.sin(tg * 2 + i) * 0.2; a.push(ext('bw' + i, i % 2 ? PETUGAS : ABANG[i % ABANG.length], BG.x + 2.4 - (i % 2) * 0.8, BG.z - 6 + i * 2.2, { expr: i % 2 ? 'determined' : 'calm', armR: 2.0 + ph, armL: 1.8 - ph, lean: 0.25 }, 1.6, [1, 0], bargeY + 0.2)); }
      for (let i = 0; i < 6; i++) { const b = boats[i + 9] || boats[i]; a.push(ext('nl' + i, NELAYAN, b.position.x, b.position.z, { noLegs: true, expr: ['shock', 'smile', 'talk'][i % 3], talk: i % 3 === 2, point: i === 1 }, 1.5, null, WL + 0.2)); }
      return a;
    },
    // ---------------- Muara Baru (Jakarta tenggelam) ----------------
    muara(lt, tg, o = {}) { // kampung life on the raised gangs; with st.rob ≥ 0: kids splashing, a man bailing water, women carrying things on their heads
      const a = [], flood = st.rob > 0, NL = NELAYAN, M = WARGA_M, Wn = WARGA_W;
      for (const [gz, d0] of [[-37.6, 1], [-45.2, -1]]) for (let k = 0; k < 7; k++) { const w = (tg * 0.02 + k * 0.143) % 1, dir = k % 2 ? d0 : -d0, x = -41 + (dir > 0 ? w : 1 - w) * 26; a.push(ext('mw' + gz + k, k % 3 ? M[k % M.length] : Wn[k % Wn.length], x, gz + (k % 2 ? 0.5 : -0.5), { walk: true, expr: flood ? ['worried', 'frown', 'talk'][k % 3] : ['smile', 'calm', 'talk'][k % 3], talk: k % 3 === 2, hold: flood && k % 3 === 1 ? 'ember' : undefined, armR: flood && k % 3 === 1 ? 0.6 : 0.3 }, 1.6, [dir, 0], gangY)); }
      mkHouses.forEach((h, k) => { if (k % 2) return; const front = h.row === 0 ? -1 : 1; a.push(ext('mt' + k, k % 3 ? Wn[k % 4] : NL, h.x + 0.8, h.z + front * 2.6, { noLegs: k % 4 === 0, expr: flood ? 'worried' : ['smile', 'talk', 'calm'][k % 3], talk: k % 3 === 1, hold: flood && k % 4 === 2 ? 'ember' : undefined }, k % 4 === 0 ? 1.45 : 1.58, [0, front], (h.row === 2 ? -0.4 : 0.3) + (k % 4 === 0 ? 0.45 : 0))); });
      if (flood) for (let k = 0; k < 5; k++) { const ph = tg * 1.8 + k * 1.3; a.push({ ...ext('mk' + k, KIDS[k % 3], -22 + k * 1.6 + Math.cos(ph) * 0.6, -45.2 + Math.sin(ph) * 0.7, { walk: true, expr: 'laugh', splash: true }, 1.06, null, Math.max(gangY, st.rob) - 0.25), dir: [-Math.sin(ph), Math.cos(ph)] }); }
      for (let k = 0; k < 4; k++) { const b = mboats[k]; a.push(ext('mn' + k, NL, b.position.x, b.position.z, { noLegs: true, expr: ['calm', 'smile', 'talk'][k % 3], talk: k % 3 === 2 }, 1.5, null, WL + 0.2)); }
      return a;
    },
    diTanggul(lt, tg, o = {}) { // people standing on the sea wall looking out at the mosque
      const a = [];
      for (let k = 0; k < 7; k++) a.push(ext('tw' + k, k % 3 ? WARGA_M[k % 4] : WARGA_W[k % 4], MQ.x - 4.5 + k * 1.5, TG.z + 0.1, { expr: o.expr || ['worried', 'calm', 'talk', 'frown'][k % 4], talk: k % 4 === 2, point: k === 3 ? 1 : undefined, armR: k === 3 ? 1.4 : 0.3 }, k === 5 ? 1.06 : 1.6, [0, -1], TG.h + 0.15));
      return a;
    },
    jamaah(lt, tg, o = {}) { // 1996 flashback: men in peci & sarung walking to the mosque on land
      const a = [];
      for (let k = 0; k < 12; k++) { const w = (tg * 0.05 + k * 0.083) % 1, ang = k * 0.52 + 1.2, R = 14 - w * 9; a.push(ext('jm' + k, { robe: ['#f2f0e8', '#e8e2d2', '#c8d8e8'][k % 3], outfit: 'shirt', hat: 'peci', sarung: true, bottom: ['#3a6a5a', '#6a3a5a', '#3a3a6a'][k % 3] }, MQ.x + Math.cos(ang) * R, MQ.z + Math.sin(ang) * R * 0.6 + 6, { walk: true, expr: ['smile', 'calm'][k % 2] }, 1.6, [-Math.cos(ang), -Math.sin(ang)], WL + 0.62)); }
      return a;
    },
    lantai(lt, tg, o = {}) { // raising a floor: a man with a bucket of cement, another with a trowel, the owner worried at the sunk door
      const a = [], x = -21.6, z = -46.6;
      a.push({ ...ext('lt0', WARGA_M[2], x + 0.4, z, { expr: 'determined', hold: 'ember', armR: 0.7, lean: 0.12, sweat: 0.7 }, 1.62, [1, 0.3], gangY), res: 512, step: 0 });
      a.push({ ...ext('lt1', NELAYAN, x - 1.2, z - 0.4, { expr: o.ownExpr || 'worried', armR: 0.4, say: o.say, talk: !!o.say }, 1.6, [0.4, 1], -0.35), res: 512, step: 0 });
      a.push(ext('lt2', WARGA_W[1], x - 2.4, z + 0.8, { expr: 'worried', armR: 2.4, armL: 2.2 }, 1.54, [0.4, 1], gangY));
      return a;
    },
    mandi(lt, tg, o = {}) { // a man at the hero pump with a towel, water gushing into the tub
      const pm = pumps[0], [ox, oy] = pm.userData.outlet; st.gush = { x: pm.position.x, y: gangY + oy, z: pm.position.z - ox };
      return [{ ...ext('md', { robe: '#f2f0e8', outfit: 'tee', hair: 'side', hairColor: '#2a2022', bottom: '#3a5a8a', stubble: true }, pm.position.x - 0.9, pm.position.z + 0.6, { expr: o.expr || 'smile', hold: 'paper', armR: 1.0, armL: 0.4 }, 1.62, [1, 0.6], gangY), res: 512, step: 0 }];
    },
    // ---------------- 1950 (Gunting Sjafruddin) ----------------
    kota50(lt, tg, o = {}) { // 1950 sidewalks: walkers in shirts/peci/kebaya, vendors on mats, kids
      const a = [], M = M50, Wn = W50;
      for (let i = 0; i < 28; i++) { const sx = i % 2 ? 1 : -1, w = ((tg * 0.012 + i * 0.041) % 1), dz = i % 4 < 2 ? 1 : -1, z = -20 + (dz > 0 ? w : 1 - w) * 110; a.push(ext('w' + i, i % 3 ? M[i % M.length] : Wn[i % Wn.length], sx * (8.0 + (i % 3) * 0.6), z, { walk: true, expr: ['smile', 'calm', 'talk', 'worried'][i % 4], talk: i % 4 === 2, hold: o.notes && i % 3 === 0 ? 'half' : undefined }, i % 9 === 4 ? 1.08 : 1.6, [0, dz], 0.18)); }
      for (let i = 0; i < 12; i++) { const sx = i % 2 ? 1 : -1, z = -30 + i * 9; a.push(ext('v' + i, i % 3 ? Wn[i % Wn.length] : M[(i + 1) % M.length], sx * 9.5, z + 0.5, { noLegs: true, expr: ['smile', 'talk', 'worried'][i % 3], talk: i % 3 === 1, armR: 1.0 }, 1.5, [-sx, 0], 0.5)); }
      for (let i = 0; i < 4; i++) { const k = tg * 1.3 + i * 1.6; a.push({ ...ext('kd' + i, K50[i % 3], -8.6 + Math.cos(k) * 0.8, 36 + i * 1.2 + Math.sin(k) * 1.2, { walk: true, expr: 'laugh' }, 1.06, null, 0.18), dir: [-Math.sin(k), Math.cos(k)] }); }
      return a;
    },
    antre(lt, tg, o = {}) { // a long queue at the bank door to swap cut notes; a guard; people fanning, arguing
      const a = [], n = o.n ?? 26;
      for (let i = 0; i < n; i++) { const z = BK.z - 5.6 - i * 0.95, x = 8.4 + (i % 3 === 1 ? 0.25 : 0) + Math.sin(i * 1.7) * 0.12, sh = Math.sin(tg * 0.6 + i) * 0.05; const lk = i % 3 ? M50[i % M50.length] : W50[i % W50.length];
        a.push(ext('q' + i, lk, x, z + sh, { expr: o.qExpr && i === o.qIdx ? o.qExpr : ['worried', 'frown', 'talk', 'sleepy', 'angry', 'worried'][i % 6], talk: i % 6 === 2, hold: i % 2 ? 'half' : undefined, holdL: i % 4 === 3 ? 'halfR' : undefined, armR: i % 2 ? 1.4 : 0.3, armL: i % 4 === 3 ? 1.3 : 0.3, sweat: i % 5 === 0 ? 0.6 : 0, say: i === o.qIdx ? o.qSay : undefined, noteVal: '10' }, i % 7 === 5 ? 1.5 : 1.62, [0, 1], 0.18, ...(i === o.qIdx ? [] : [])));
        if (i === o.qIdx) Object.assign(a[a.length - 1], { res: 512, step: 0 }); }
      a.push(ext('gd0', GUARD50, BK.x - 0.6, BK.z - 1.0, { expr: 'determined', armR: 0.3 }, 1.66, [-1, 0], DECK));
      a.push(ext('gd1', GUARD50, BK.x - 0.6, BK.z + 1.0, { expr: 'calm', armR: 0.3 }, 1.66, [-1, 0], DECK));
      return a;
    },
    pasar50(lt, tg, o = {}) { // market stalls: sellers behind counters, buyers holding half-notes, haggling
      const a = []; let i = 0;
      for (const x of [-12, -15, -18]) for (const z of [67.5, 72, 76.5]) { const hero = x === -12 && z === 72; a.push(ext('ps' + i, i % 2 ? W50[i % W50.length] : M50[(i + 2) % M50.length], x - 0.25, z + 0.3, { noLegs: true, expr: hero && o.sExpr ? o.sExpr : ['frown', 'talk', 'worried', 'angry'][i % 4], talk: i % 4 === 1, armR: 1.2, say: hero ? o.sSay : undefined }, 1.5, [1, 0], 0.55));
        a.push(ext('pb' + i, i % 2 ? M50[i % M50.length] : W50[(i + 1) % W50.length], x + 1.7, z - 0.4 + (i % 2) * 0.8, { expr: hero && o.bExpr ? o.bExpr : ['worried', 'angry', 'talk', 'shock'][i % 4], talk: i % 4 === 2, hold: 'half', armR: 1.5, say: hero ? o.bSay : undefined }, 1.6, [-1, 0], 0.02)); if (hero) { a[a.length - 1].res = 512; a[a.length - 1].step = 0; a[a.length - 2].res = 512; a[a.length - 2].step = 0; } i++; }
      for (let k = 0; k < 8; k++) { const w = (tg * 0.03 + k * 0.125) % 1; a.push(ext('pw' + k, k % 2 ? W50[k % 4] : M50[k % 6], -13.5 - (k % 3) * 1.6, 65 + w * 14, { walk: true, expr: ['worried', 'talk', 'calm'][k % 3], talk: k % 3 === 1 }, 1.6, [0, 1], 0.02)); }
      return a;
    },
    radio(lt, tg, o = {}) { // neighbours crowding a warung radio, listening to the announcement
      const a = [];
      const pos = [[-0.9, -1.4, 0.45], [-0.9, 1.4, 0.45], [-1.6, -0.6, 0], [-1.6, 0.6, 0], [-0.4, -1.0, 0], [-0.4, 1.0, 0], [-2.3, 0, 0], [-1.2, -2.3, 0], [-1.2, 2.3, 0], [-2.2, -1.5, 0]];
      pos.forEach(([dx, dz, sit], i) => a.push(ext('rd' + i, i % 3 ? M50[i % M50.length] : W50[i % W50.length], RD.x + dx, RD.z + dz, { noLegs: !!sit, expr: o.expr || ['shock', 'worried', 'shock', 'frown'][i % 4], armR: i % 4 === 0 ? 2.6 : 0.3, armL: i % 4 === 0 ? 2.6 : 0.3, say: i === 2 ? o.say : undefined, talk: i === 2 && !!o.say }, sit ? 1.45 : (i === 6 ? 1.08 : 1.6), [1, -dz * 0.3], 0.18 + sit)));
      return a;
    },
    menteri(lt, tg, o = {}) { // the minister reading the decree at an RRI microphone in front of the bank, aides, reporters, crowd
      const a = []; st.eastClear = true;
      a.push({ ...ext('sj', SJAF, PD.x + 0.55, PD.z, { expr: o.mExpr || 'determined', talk: !!o.mTalk, hold: 'paper', armR: 1.1, say: o.mSay }, 1.66, [-1, 0], DECK), res: 640, step: 0 });
      for (const [dz, k] of [[-1.3, 0], [1.3, 1]]) a.push(ext('ai' + k, { ...M50[4], robe: '#4a4a52', outfit: 'suit' }, PD.x + 1.0, PD.z + dz, { expr: 'calm', armR: 0.3 }, 1.62, [-1, 0], DECK));
      for (let i = 0; i < 14; i++) a.push(ext('cr' + i, i % 3 ? M50[i % M50.length] : W50[i % W50.length], 6.8 - (i % 3) * 0.9, PD.z - 4 + Math.floor(i / 3) * 1.9 + (i % 3) * 0.3, { expr: ['shock', 'worried', 'talk', 'frown'][i % 4], talk: i % 4 === 2, hold: i % 5 === 0 ? 'paper' : undefined, armR: i % 5 === 0 ? 1.4 : 0.3 }, i % 6 === 5 ? 1.08 : 1.6, [1, 0], 0.02));
      return a;
    },
    hatta(lt, tg, o = {}) { // Hatta and Rahmi on the villa teras: sewing machine, newspaper
      const a = [];
      a.push({ ...ext('rh', RAHMI, 15.6, 8.85, { expr: o.rExpr || 'smile', talk: !!o.rSay, say: o.rSay, hold: o.rHold, armR: o.rHold ? 1.3 : (o.rArm ?? 0.4), armL: o.rArmL ?? 0.4, point: o.rPoint ? 1 : undefined }, 1.52, [-1, -0.3], 0.3), res: 640, step: 0 });
      a.push({ ...ext('ht', HATTA, 15.5, 7.75, { expr: o.hExpr || 'calm', talk: !!o.hSay, say: o.hSay, hold: o.hHold ?? 'paper', armR: 1.1 }, 1.64, [-1, 0.3], 0.3), res: 640, step: 0 });
      for (let i = 0; i < 6; i++) { const w = (tg * 0.012 + i * 0.17) % 1, dz = i % 2 ? 1 : -1; a.push(ext('hv' + i, i % 2 ? M50[i % 6] : W50[i % 4], 8.2 + (i % 3) * 0.5, -6 + (dz > 0 ? w : 1 - w) * 30, { walk: true, expr: ['calm', 'smile', 'talk'][i % 3] }, 1.6, [0, dz], 0.18)); }
      return a;
    },
    gunting(lt, tg, o = {}) { // families on the sidewalk / porches cutting their banknotes
      const a = [];
      for (let i = 0; i < 8; i++) { const z = 18 + i * 3.2, x = -9.2 + (i % 2) * 0.3; a.push(ext('gt' + i, i % 2 ? W50[i % 4] : M50[i % 6], x, z, { noLegs: true, expr: ['worried', 'frown', 'cry', 'shock'][i % 4], hold: 'scissors', holdL: i % 3 ? 'note' : 'half', snip: true, armR: 1.5, armL: 1.4 }, 1.48, [1, 0.2], 0.5));
        a.push(ext('gw' + i, i % 2 ? M50[(i + 1) % 6] : K50[i % 3], x + 1.2, z + 0.6, { expr: ['shock', 'worried', 'talk'][i % 3], talk: i % 3 === 2, armR: 0.4 }, i % 2 ? 1.6 : 1.06, [-1, 0], 0.18)); }
      if (o.hero) a.push({ ...ext('gh', M50[0], o.hero[0], o.hero[1], { expr: o.hExpr || 'worried', hold: 'scissors', holdL: o.heroHalf ? 'half' : 'note', snip: !o.heroHalf, armR: 1.35, armL: 1.25, sweat: 0.5, say: o.hSay }, 1.62, [1, 0], 0.18), res: 640, step: 0 });
      return a;
    },
  };
  const api = {
    era(e) { st.era = e; }, clearEast() { st.eastClear = true; }, rob(y) { st.rob = y; }, past(v) { st.past = v; }, focus(x, z, s = 45) { st.focus = [x, z, s]; }, sleepy(v) { st.sleepy = v; },
    cam(cam, keys, lt) { camPath(cam, keys, lt); if (cam.position.z < COAST) { const by = seabed(cam.position.x, cam.position.z) + 0.8; if (cam.position.y < by) cam.position.y = by; } else if (cam.position.y < 0.5) cam.position.y = 0.5; },
    preset(name, lt, tg, o) { st.acts.push(...presets[name](lt, tg, o)); },
    actor(id, look, x, z, o = {}, { h = 1.6, y, res = 640, step = 0, dir = null } = {}) { st.acts.push({ id, look, x, z, y, o, h, res, step, dir }); },
    seabed, RF, PK, TRK, DP, BG, WL, bargeY, BK, PS, VL, RD, PD, DECK, MQ, TG, MK,
  };
  const camRight = new THREE.Vector3(), dF = new THREE.Object3D(), camFr = new THREE.Frustum(), frM = new THREE.Matrix4(), frP = new THREE.Vector3(), frS = new THREE.Sphere();
  return {
    api, state: st,
    begin() { st.acts = []; st.focus = [0, 0, 45]; st.era = '1990'; st.dump = -1; st.razia = null; st.sleepy = false; st.eastClear = false; st.rob = -1; st.past = false; st.gush = null; },
    end(tg, cam) {
      const under = cam.position.y < WL - 0.15 && cam.position.z < COAST; const now = st.era === 'now', e50 = st.era === '1950';
      scene.fog = under ? fogSea : fogAir; scene.background = under ? new THREE.Color('#2a6a78') : daySky; scene.environment = daySky;
      shafts.visible = under; causM.opacity = under ? 0.32 : 0.1; caus.offset.set(tg * 0.03, tg * 0.02);
      st.grade = under ? { sat: 1.12, warm: -0.05, vig: 0.45, grain: 0.03, lift: 0.03 } : st.past ? { sat: 0.35, warm: 0.17, vig: 0.5, grain: 0.07, lift: 0.05 } : e50 ? { sat: 0.62, warm: 0.2, vig: 0.42, grain: 0.07, lift: 0.06 } : now ? { sat: 1.1, warm: 0.03, vig: 0.28, grain: 0.02, lift: 0.02 } : { sat: 0.95, warm: 0.12, vig: 0.34, grain: 0.05, lift: 0.04 };
      era90.visible = !now && !e50; eraNow.visible = now; era50.visible = e50; masjidG.visible = now; masjidG.position.y = mqBase + (st.past ? 1.62 : 0); pastLand.visible = now && st.past; tgw.visible = !st.past; rob.visible = now && st.rob > -0.5; rob.position.y = st.rob; mboats.forEach((b, i) => { b.visible = now && !st.past; b.position.y = WL - 0.3 + Math.sin(tg * 1.1 + i) * 0.06; }); street.children[5].visible = !e50; street.children[3].visible = !e50; towers.visible = !e50; mon.visible = !e50; ht.visible = !e50;
      const [fcx, fcz, fs] = st.focus; sun.target.position.set(fcx, 0, fcz); sun.position.set(fcx - 40, 60, fcz + 30); Object.assign(sun.shadow.camera, { left: -fs, right: fs, top: fs, bottom: -fs }); sun.shadow.camera.updateProjectionMatrix();
      sea.userData.tick(tg, WL, 0.5, 0.25);
      birds.visible = !under; birds.userData.tick(tg); cats.forEach((c, i) => c.userData.tick && c.userData.tick(tg + i));
      boats.forEach((b, i) => { b.position.y = WL - 0.3 + Math.sin(tg * 1.2 + i) * 0.06; b.rotation.z = Math.sin(tg * 0.9 + i) * 0.04; });
      // traffic
      for (const f of fleet) { const show = (!now || f.kind === 'mobil') && !(e50 && (f.kind === 'bajaj' || f.k % 2)) && !(st.eastClear && f.ln.x > 0); f.o.visible = show && !under; if (!show || under) continue; const z = laneZ(tg * f.ln.v / 300 + f.off, f.ln); f.o.position.set(f.ln.x, 0.02, z); if (f.kind === 'becak') { f.o.userData.spin(tg * f.ln.v); const dz = f.ln.d, d = f.o.userData.driver, s = f.o.userData.seat; st.acts.push({ id: f.id + 'd', look: ABANG[f.k % ABANG.length], x: f.ln.x, z: z - dz * 0.85, y: 0.95, h: 1.5, o: { noLegs: true, expr: ['calm', 'smile', 'determined'][f.k % 3], armL: 1.3, armR: 1.3, lean: 0.12 }, dir: [0, dz] }); if (f.k % 3 !== 2) st.acts.push({ id: f.id + 'p', look: f.k % 2 ? WARGA_W[f.k % 4] : WARGA_M[f.k % 4], x: f.ln.x, z: z + dz * 0.3, y: 0.55, h: 1.45, o: { noLegs: true, expr: ['smile', 'calm', 'talk'][f.k % 3], talk: f.k % 3 === 2 }, dir: [0, dz] }); } }
      ojol.forEach((m, i) => { m.visible = now && !under; if (!m.visible) return; const ln = i % 2 ? { x: 5.6, d: 1 } : { x: -5.6, d: -1 }, z = laneZ(tg * 4 / 300 + i / 18, ln); m.position.set(ln.x + ((i >> 1) % 2 ? 0.6 : -0.6), 0, z); m.rotation.y = ln.d > 0 ? -Math.PI / 2 : Math.PI / 2; st.acts.push({ id: 'oj' + i, look: OJOL, x: m.position.x, z: z - ln.d * 0.25, y: 0.55, h: 1.5, o: { noLegs: true, expr: 'calm', armL: 0.9, armR: 0.9 }, dir: [0, ln.d] }); });
      for (const f of fleet50) { const show = e50 && !under && !(st.eastClear && f.ln.x > 0); f.o.visible = show; if (!show) continue; const z = laneZ(tg * f.v / 300 + f.off, f.ln); f.o.position.set(f.ln.x, 0.02, z); const dz = f.ln.d;
        if (f.del) { f.o.userData.tick(tg + f.i); st.acts.push({ id: 'dl' + f.i, look: M50[f.i % M50.length], x: f.ln.x, z: z + dz * 0.3, y: 1.0, h: 1.45, o: { noLegs: true, expr: 'calm', armR: 1.2, armL: 1.2 }, dir: [0, dz] }); st.acts.push({ id: 'dp' + f.i, look: W50[f.i % W50.length], x: f.ln.x, z: z - dz * 0.9, y: 0.95, h: 1.45, o: { noLegs: true, expr: 'smile' }, dir: [0, dz] }); }
        else { f.o.userData.spin(tg * f.v); st.acts.push({ id: 'sp' + f.i, look: M50[(f.i + 2) % M50.length], x: f.ln.x, z: z - dz * 0.1, y: 0.55, h: 1.5, o: { noLegs: true, expr: ['calm', 'smile'][f.i % 2], armR: 1.6, armL: 1.6, lean: 0.1 }, dir: [0, dz] }); } }
      if (now && st.rob > 0 && !under) { for (let q = 0; q < 160; q++) { const x = MK.x + (h1(q * 1.9) - 0.5) * 30, z = -42.5 + (h1(q * 3.3) - 0.5) * 21, tw = Math.max(0, Math.sin(tg * (2 + h1(q) * 3) + q)); fx.put(x, st.rob + 0.02, z, 0.25 + h1(q * 5) * 0.4, Math.pow(tw, 6) * 0.8, '#fffbe8'); } for (const a of st.acts) if (a.o && a.o.splash) fx.emit(tg, { origin: () => ({ x: a.x, y: st.rob + 0.05, z: a.z }), rate: 18, life: 0.7, v: [0, 1.8, 0], spread: [0.6, 0.6, 0.6], g: 5, size: [0.06, 0.18], alpha: 0.9, color: '#e8f0e0', seed: a.id.length * 31 }); }
      if (now && st.gush) fx.emit(tg, { origin: () => ({ x: st.gush.x, y: st.gush.y, z: st.gush.z }), rate: 60, life: 0.5, v: [0, -0.4, 0], spread: [0.05, 0.05, 0.05], g: 9, size: [0.04, 0.09], alpha: 0.9, color: '#d8f0ff', seed: 801 });
      if (now && !under) { for (let q = 0; q < 50; q++) { const a = q * 0.126, rr = 5.2 + h1(q) * 2.5, tw = Math.max(0, Math.sin(tg * 1.4 + q * 1.7)); fx.put(MQ.x + Math.cos(a) * rr, WL + 0.04, MQ.z + Math.sin(a) * rr, 0.6 + tw, 0.35 * tw, '#ffffff'); } }
      // the dump: becaks tumbling off the barge into the sea
      falling.forEach((b, i) => { b.visible = false; if (st.dump < 0 || now) return; const p = ((st.dump * 0.45 + i / 6) % 1), x0 = BG.x + 4.6, z0 = BG.z - 8 + i * 3; const x = x0 + p * 3.2, y = bargeY + 0.6 + p * 1.4 - p * p * 8.5, z = z0; if (y < WL - 3) return; b.visible = true; b.position.set(x, y, z); b.rotation.set(p * 2.6, i, p * 1.8); });
      for (let i = 0; i < NF; i++) { const sch = Math.floor(i / 64), cx = RF.x - 12 + sch * 6, cz = RF.z - 6 + (sch % 2) * 8, a = tg * (0.35 + sch * 0.05) + (i % 64) * 0.098, rr = 2.5 + (i % 9) * 0.35; const x = cx + Math.cos(a) * rr * 1.6, z = cz + Math.sin(a) * rr, y = seabed(cx, cz) + 1.6 + Math.sin(a * 2 + i) * 0.6 + (i % 5) * 0.25; dF.position.set(x, y, z); dF.rotation.set(0, -a - Math.PI / 2, Math.sin(tg * 9 + i) * 0.2); dF.updateMatrix(); fish.setMatrixAt(i, dF.matrix); } fish.instanceMatrix.needsUpdate = true; fish.visible = under;
      fx.begin();
      if (!under) for (let n = 0; n < 380; n++) { const x = (h1(n * 1.3) - 0.5) * 220, z = COAST - 4 - h1(n * 2.7) * 180, tw = Math.max(0, Math.sin(tg * (3 + h1(n) * 4) + n * 1.7)); fx.put(x, WL + 0.1, z, 0.5 + h1(n * 5.1) * 0.6, Math.pow(tw, 10) * 0.9, '#fffbe8'); }
      if (!under) boats.forEach((b, i) => { if (i % 2) return; fx.emit(tg, { origin: () => ({ x: b.position.x, y: WL + 0.05, z: b.position.z }), rate: 5, life: 1.6, v: [0, 0.2, 0], spread: [0.8, 0.05, 0.8], g: 0, size: [0.4, 1.2], alpha: 0.4, color: '#ffffff', seed: 600 + i }); });
      if (!now && st.dump >= 0) falling.forEach((b, i) => { const p = ((st.dump * 0.45 + i / 6) % 1), x = BG.x + 4.6 + p * 3.2, y = bargeY + 0.6 + p * 1.4 - p * p * 8.5, z = BG.z - 8 + i * 3; if (y < WL + 0.3 && y > WL - 2.5) { const age = clamp((WL + 0.3 - y) / 2.8); for (let q = 0; q < 34; q++) { const an = q * 0.185, vv = 2.2 + h1(q + i) * 2.6; fx.put(x + Math.cos(an) * age * 2.2, WL + vv * age * 1.4 - 4 * age * age, z + Math.sin(an) * age * 2.2, 0.28 + age * 0.5, 0.95 * (1 - age), '#ffffff'); } fx.put(x, WL + 0.06, z, 2.6 * age + 0.6, 0.6 * (1 - age), '#e8f4f2'); } });
      if (!under && (!now || e50)) for (let n = 0; n < 40; n++) { const z = -40 + n * 4, w = (tg * 0.8 + n * 0.37) % 1; fx.put((n % 2 ? 6.2 : -6.2) + (h1(n) - 0.5) * 2, 0.15 + w * 0.5, z + w * 2, 0.4 + w * 0.9, 0.18 * (1 - w), '#d8ccb0'); }   // street dust
      if (!under && st.razia) fx.emit(tg, { origin: () => ({ x: TRK.x - 2, y: 0.1, z: TRK.z + 3 }), rate: 12, life: 1.2, v: [0, 0.5, 0], spread: [1.2, 0.2, 1.2], g: 0.1, size: [0.4, 1.4], alpha: 0.35, color: '#c8b89a', seed: 640 });
      if (!under) { fx.emit(tg, { origin: () => ({ x: BG.x - 7.5 - 0.0, y: WL + 3.6, z: BG.z + 8 - 1.2 }), rate: 6, life: 4, v: [0.6, 1.4, 0], spread: [0.2, 0.2, 0.2], g: -0.1, size: [0.6, 3], alpha: 0.35, color: '#5a5a5a', seed: 650 }); }   // tug funnel smoke
      if (under) { for (let n = 0; n < 240; n++) { const x = cam.position.x + (h1(n * 3.7) - 0.5) * 28, z = cam.position.z - 2 - h1(n * 5.3) * 26, y = seabed(x, z) + ((h1(n) * 8 + tg * 0.2) % 8); fx.put(x, y, z, 0.05 + h1(n * 2) * 0.07, 0.6, '#e8f8ff'); }
        for (let n = 0; n < 6; n++) fx.emit(tg, { origin: () => ({ x: RF.x - 6 + n * 2.4, y: seabed(RF.x, RF.z) + 0.6, z: RF.z + (n % 2 ? 2 : -3) }), rate: 3, life: 3, v: [0, 1.2, 0], spread: [0.15, 0.2, 0.15], g: -0.3, size: [0.08, 0.2], alpha: 0.8, color: '#e8fbff', seed: 700 + n }); }
      fx.end();
      const used = new Set(); cam.updateMatrixWorld(); camFr.setFromProjectionMatrix(frM.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse)); const lodT = Math.floor(tg * 4);
      for (const a of st.acts) {
        if (under && (a.y ?? 0) > WL) continue;
        frP.set(a.x, (a.y ?? 0) + 0.9, a.z); if (!camFr.intersectsSphere(frS.set(frP, 1.6))) continue;
        const far = !a.res && cam.position.distanceTo(frP) > 32;
        if (!a.res && Math.hypot(a.x - cam.position.x, a.z - cam.position.z) < 2.2 && Math.abs((a.y ?? 0) - cam.position.y) < 2.5) continue;
        const bb = getActor(a.id, a.h, a.res || 288, a.step ?? 12); used.add(a.id);
        let fo = {}; if (a.dir) { const dl = Math.hypot(a.dir[0], a.dir[1]) || 1, dx = a.dir[0] / dl, dz = a.dir[1] / dl, cx = cam.position.x - a.x, cz = cam.position.z - a.z, cl = Math.hypot(cx, cz) || 1, toward = (dx * cx + dz * cz) / cl; camRight.set(1, 0, 0).applyQuaternion(cam.quaternion); const side = dx * camRight.x + dz * camRight.z; fo = toward < -0.25 ? { back: true, flip: side < 0, look: 0 } : { look: Math.max(-1, Math.min(1, side * 1.4)) }; }
        bb.mesh.castShadow = !far; if (far && bb._lod === lodT && bb._shown) { bb.place(a.x, a.y ?? 0.18, a.z); bb.show(true); bb.face(cam); continue; } bb._lod = lodT; bb._shown = true;
        bb.place(a.x, a.y ?? 0.18, a.z); bb.show(true); bb.face(cam); bb.update(tg, { ...a.look, ...a.o, ...fo, seed: KIT_idSeed(a.id) });
      }
      for (const [id, bb] of actors) if (!used.has(id)) { bb.show(false); bb._shown = false; }
    },
  };
}
