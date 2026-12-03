// src3d/sets/bajo.js — a Bajo stilt village over a turquoise lagoon (plank walkways, boats, a palm island), and a
// reef below. The camera switches to an underwater look automatically when it dips below the surface (blue fog,
// caustics on the seabed, light shafts, fish schools, bubbles). Presets: 'desa' (life on the decks and in the water),
// 'laut' (divers hunting on the reef), 'riset' (a scientist measuring spleens with a portable ultrasound).
import * as THREE from 'three';
import { rng, MAT, TEX, texSet, tint, box, cyl, sky, daylight, charBillboard, camPath, particles, bake } from '../kit.js';
import * as P from '../props.js';
import * as Q from '../props2.js';
import * as KOTA from '../kota.js';
import * as H from '../hidup.js';

const h1 = (n) => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
const sm = (x) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
export const WL = 0;                                           // water level
export const seabed = (x, z) => -6 - sm((-z - 10) / 60) * 10 + Math.sin(x * 0.15) * Math.sin(z * 0.12) * 0.8;
export const looks = {
  BAJO_M: [{ robe: '#3a6ab8', outfit: 'tee', hair: 'spike', hairColor: '#1a1418', bottom: '#2a2a30' }, { robe: '#e8823a', outfit: 'tee', hair: 'mop', hairColor: '#1a1418', bottom: '#3a3a42' }, { robe: '#f2f0e8', outfit: 'tee', hat: 'caping', bottom: '#2a4a5a' }, { robe: '#a83a3a', outfit: 'tee', hair: 'slick', bottom: '#2a2a30', stubble: true }, { robe: '#3a8a6a', outfit: 'tee', hair: 'side', hairColor: '#d8d4dc', bottom: '#4a3a2a', mustache: true }],
  BAJO_W: [{ robe: '#c83a6a', outfit: 'dress', hat: 'kerudung', hatColor: '#f2e8d8' }, { robe: '#e8b84a', outfit: 'dress', hair: 'bun', hairColor: '#1a1418' }, { robe: '#3a8ae8', outfit: 'dress', hat: 'kerudung', hatColor: '#e8a0b8' }],
  KIDS: [{ robe: '#e8823a', outfit: 'tee', hair: 'tuft', bottom: '#3a4a6a' }, { robe: '#f2d24a', outfit: 'tee', hair: 'bob', hairColor: '#1a1418', bottom: '#a83a3a' }, { robe: '#3a8ae8', outfit: 'tee', hair: 'mop', bottom: '#2f2f38' }],
  DIVER: { robe: '#2a2a30', outfit: 'tee', hair: 'spike', hairColor: '#1a1418', bottom: '#2a2a30', glasses: true },
  PENELITI: { robe: '#f4f2ec', outfit: 'shirt', hair: 'bun', hairColor: '#8a5a34', glasses: true, bottom: '#3a4a6a' },
};

const KIT_idSeed = (id) => { let h = 7; for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) % 9973; return h; }; // distinct seed per actor id (per-character takes/idle)

export function build(scene) {
  const r = rng(55);
  const daySky = sky(scene, { top: '#3f94e8', mid: '#9fd6f4', bot: '#f2ecd6', seed: 21 });
  const fogAir = new THREE.Fog('#dde8ea', 80, 500), fogSea = new THREE.Fog('#1f7290', 2, 42); scene.fog = fogAir;
  const sun = daylight(scene, { dir: [-40, 70, 30], k: 3.4, size: 45, target: [0, 0, -20], color: '#ffe2b8', hemi: ['#cfe8ff', '#7a8a7a', 0.7], map: 2048 }); sun.shadow.camera.far = 300; sun.shadow.camera.updateProjectionMatrix();
  // ------------------------------------------------------------- water: surface (both sides), seabed with caustics, reef
  const sea = Q.laut(700, 700, 140, 140, '#2aa0b0'); sea.material.side = THREE.DoubleSide; sea.material.transparent = true; sea.material.opacity = 0.86; scene.add(sea);
  const sandT = TEX.sand(), bedM = new THREE.MeshStandardMaterial({ map: sandT.map.clone(), normalMap: sandT.normalMap.clone(), roughness: 1, color: '#e8e0c8' }); for (const t of [bedM.map, bedM.normalMap]) { t.needsUpdate = true; t.repeat.set(60, 60); }
  { const g = new THREE.PlaneGeometry(400, 400, 160, 160); g.rotateX(-Math.PI / 2); const p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, seabed(p.getX(i), p.getZ(i) - 30)); g.computeVertexNormals(); const m = new THREE.Mesh(g, bedM); m.position.z = 30; m.receiveShadow = true; scene.add(m); }
  const caus = (() => { const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, 256, 256); g.strokeStyle = 'rgba(255,255,255,.9)'; for (let i = 0; i < 70; i++) { g.lineWidth = 1 + h1(i) * 3; g.beginPath(); let x = h1(i * 3) * 256, y = h1(i * 7) * 256; g.moveTo(x, y); for (let k = 0; k < 5; k++) { x += (h1(i * 11 + k) - 0.5) * 70; y += (h1(i * 13 + k) - 0.5) * 70; g.lineTo(x, y); } g.stroke(); } const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(30, 30); return t; })();
  const causM = new THREE.MeshBasicMaterial({ map: caus, transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, depthWrite: false, color: '#bff4ff' });
  { const g = new THREE.PlaneGeometry(240, 240, 80, 80); g.rotateX(-Math.PI / 2); const p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, seabed(p.getX(i), p.getZ(i) - 40) + 0.06); const m = new THREE.Mesh(g, causM); m.position.z = 40; scene.add(m); }
  // reef: instanced coral heads, branches, sea fans, sea grass
  const reef = new THREE.Group(); scene.add(reef);
  const coralCols = ['#e86a5a', '#f2a03a', '#d84a8a', '#8a5ad8', '#4ac8a8', '#f2d24a', '#e8e0d0'];
  { const n = 420, heads = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), MAT.color('#ffffff', 0.8), n), br = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.06, 0.12, 1, 5), MAT.color('#ffffff', 0.7), n * 3), d = new THREE.Object3D(), c = new THREE.Color();
    for (let i = 0; i < n; i++) { const x = (h1(i * 1.7) - 0.5) * 120, z = -10 - h1(i * 2.9) * 90, y = seabed(x, z), s = 0.25 + h1(i) * 0.55; d.position.set(x, y + s * 0.4, z); d.scale.set(s, s * 0.7, s); d.rotation.set(0, i, 0); d.updateMatrix(); heads.setMatrixAt(i, d.matrix); heads.setColorAt(i, c.set(coralCols[i % 7]));
      for (let k = 0; k < 3; k++) { d.position.set(x + (h1(i + k) - 0.5) * 1.5, y + 0.6, z + (h1(i * 3 + k) - 0.5) * 1.5); d.scale.set(1, 1.2 + h1(i + k * 5), 1); d.rotation.set((h1(i + k * 2) - 0.5) * 0.8, 0, (h1(i * 2 + k) - 0.5) * 0.8); d.updateMatrix(); br.setMatrixAt(i * 3 + k, d.matrix); br.setColorAt(i * 3 + k, c.set(coralCols[(i + k + 2) % 7])); } }
    for (const m of [heads, br]) { m.instanceMatrix.needsUpdate = true; m.instanceColor.needsUpdate = true; m.castShadow = true; reef.add(m); }
    const grass = new THREE.InstancedMesh(new THREE.ConeGeometry(0.08, 1.2, 3), MAT.color('#4a8a4a', 0.8), 900); for (let i = 0; i < 900; i++) { const x = (h1(i * 4.1) - 0.5) * 140, z = 10 - h1(i * 6.3) * 80; d.position.set(x, seabed(x, z) + 0.5, z); d.scale.set(1, 0.6 + h1(i) * 0.8, 1); d.rotation.set((h1(i * 2) - 0.5) * 0.4, 0, (h1(i * 5) - 0.5) * 0.4); d.updateMatrix(); grass.setMatrixAt(i, d.matrix); } grass.instanceMatrix.needsUpdate = true; reef.add(grass); }
  // fish schools (instanced), animated in end()
  const NF = 360, fishGeo = new THREE.ConeGeometry(0.12, 0.45, 5); fishGeo.rotateZ(-Math.PI / 2); const fish = new THREE.InstancedMesh(fishGeo, MAT.color('#ffffff', 0.4, 0.3), NF); { const c = new THREE.Color(); for (let i = 0; i < NF; i++) fish.setColorAt(i, c.set(['#f2d24a', '#4ac8e8', '#f2f0e8', '#e86a3a', '#8ad8f2'][Math.floor(i / 72)])); fish.instanceColor.needsUpdate = true; } scene.add(fish);
  // light shafts from the surface (visible only underwater)
  const shafts = new THREE.Group(); scene.add(shafts); { const tx = (() => { const c = document.createElement('canvas'); c.width = 32; c.height = 256; const g = c.getContext('2d'); const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, 'rgba(255,255,255,.9)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 32, 256); return new THREE.CanvasTexture(c); })();
    for (let i = 0; i < 26; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.2 + h1(i) * 2, 16), new THREE.MeshBasicMaterial({ map: tx, transparent: true, opacity: 0.12, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, color: '#cff6ff', fog: false })); m.position.set((h1(i * 3) - 0.5) * 50, -8, -20 - h1(i * 7) * 50); m.rotation.set(0.25, h1(i) * 3, 0.15); shafts.add(m); } }
  // ------------------------------------------------------------- the village over water
  const houses = [], walk = MAT.wood('#a8804a', 6, 1, 12);
  let hi = 0; for (let gx = -42; gx <= 42; gx += 12) for (let gz = -54; gz <= 18; gz += 13) { if (h1(hi * 3.1) < 0.18) { hi++; continue; } const h = Q.rumahPanggung({ style: 'bajo', seed: hi + 5, w: 5.5 + h1(hi) * 1.5, d: 6 + h1(hi * 2) * 1.5, post: 2.2 }); h.position.set(gx + (h1(hi * 5) - 0.5) * 3, WL, gz + (h1(hi * 7) - 0.5) * 2); h.rotation.y = (h1(hi * 9) < 0.5 ? 0 : Math.PI) + (h1(hi * 11) - 0.5) * 0.2; scene.add(h); houses.push(h); hi++; }
  for (let gz = -54; gz <= 18; gz += 13) { box(96, 0.12, 1.6, walk, 0, WL + 2.2, gz + 6.4, scene); for (let x = -46; x <= 46; x += 4) cyl(0.08, 0.08, 4.8, MAT.color('#6a4a2a'), x, WL - 2.6, gz + 6.4, scene, 6); }
  for (let gx = -42; gx <= 42; gx += 24) { box(1.6, 0.12, 80, walk, gx + 6, WL + 2.2, -18, scene); }
  // far village + a palm island (instanced) so the horizon is full
  { const far = KOTA.layout({ x0: -160, x1: 160, z0: -200, z1: -110, groundY: () => WL + 2.3, ok: () => true, seed: 9, block: 30, density: 0.7 }); far.houses.forEach((h) => { h.wall = ['#c8a87a', '#b8946a', '#d8c09a'][Math.floor(h1(h.x) * 3)]; }); KOTA.houses(scene, far.houses); }
  { const isl = new THREE.Mesh(new THREE.SphereGeometry(40, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#e2cfa0', roughness: 1 })); isl.scale.set(1.6, 0.12, 0.8); isl.position.set(120, -1.5, -60); scene.add(isl); const pl = []; for (let k = 0; k < 80; k++) { const a = h1(k) * 6.3, d = h1(k * 3) * 50; pl.push({ x: 120 + Math.cos(a) * d * 1.4, y: 2.5, z: -60 + Math.sin(a) * d * 0.6, s: 0.9 + h1(k * 5) * 0.4, lean: (h1(k * 7) - 0.5) * 0.4, ry: k }); } KOTA.palms(scene, pl); const tr = []; for (let k = 0; k < 60; k++) { const a = h1(k * 9) * 6.3, d = h1(k * 2) * 40; tr.push({ x: 120 + Math.cos(a) * d * 1.3, y: 2.5, z: -60 + Math.sin(a) * d * 0.5, s: 1.1 }); } KOTA.trees(scene, tr); }
  const boats = []; for (let i = 0; i < 18; i++) { const b = P.perahu(4.5 + h1(i) * 1.5, [['#2f6ab8', '#f2f0e8', '#c8323a'], ['#2fa86a', '#f2d24a', '#f2f0e8'], ['#e8823a', '#2f4a8a', '#f2f0e8'], ['#c8323a', '#f2f0e8', '#2f6ab8']][i % 4], i); b.position.set((h1(i * 3) - 0.5) * 110, WL - 0.45, 26 - h1(i * 5) * 100); b.rotation.y = h1(i * 7) * 6.3; scene.add(b); boats.push(b); }
  // ---- life on the decks: laundry, fish-drying racks, pots, jerrycans, cats; a mosque on stilts; paddled boats
  const deckStuff = [];
  houses.forEach((h, i) => { const fz = h.rotation.y > 1 ? -1 : 1, by = WL + 2.32, x = h.position.x, z = h.position.z + fz * (h.userData.d / 2 + 1.3);
    if (i % 3 === 0) { const j = P.jemuran(2.4, i); j.scale.setScalar(0.8); j.position.set(x + 1.2, by, z); j.rotation.y = h.rotation.y; h.parent.add(j); deckStuff.push(j); }
    if (i % 3 === 1) { const rk = new THREE.Group(); for (let k = 0; k < 3; k++) box(2.2, 0.04, 0.8, MAT.wood('#c8a26a', 1, 1, 6), 0, 0.5 + k * 0.4, 0, rk); for (let k = 0; k < 12; k++) { const f = P.ikan(k); f.position.set(-0.9 + (k % 6) * 0.35, 0.56 + Math.floor(k / 6) * 0.4, 0); f.rotation.set(Math.PI / 2, 0, 0.2); rk.add(f); } for (const sx of [-1.1, 1.1]) box(0.06, 1.4, 0.06, MAT.wood('#6a4428'), sx, 0, 0, rk); rk.position.set(x - 1.4, by, z); h.parent.add(rk); deckStuff.push(rk); }
    if (i % 2 === 0) { const pt = P.pot(i, 1.1); pt.position.set(x - 2.4, by, z + fz * 0.6); h.parent.add(pt); deckStuff.push(pt); const dr = Q.drum(2, i); dr.scale.setScalar(0.6); dr.position.set(x + 2.2, by, z - fz * 0.4); h.parent.add(dr); deckStuff.push(dr); } });
  { const mq = new THREE.Group(), y0 = WL + 2.3; box(10, 0.2, 10, MAT.wood('#a8804a', 3, 3, 10), 0, y0, 0, mq); box(8, 4, 8, MAT.plaster('#f2f0e6', 1, 1), 0, y0 + 0.2, 0, mq); const dm = new THREE.Mesh(new THREE.SphereGeometry(3.6, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), MAT.color('#2f8a5a', 0.4)); dm.position.y = y0 + 4.2; mq.add(dm); for (let x = -4.6; x <= 4.6; x += 2.3) for (let z = -4.6; z <= 4.6; z += 2.3) cyl(0.1, 0.1, 4.6, MAT.color('#6a4a2a'), x, WL - 2.3, z, mq, 6); const tw = cyl(0.6, 0.7, 11, MAT.plaster('#f2f0e6', 1, 2), 5.5, y0, 5.5, mq, 10); mq.position.set(-30, 0, -70); scene.add(mq); deckStuff.push(mq); }
  for (let k = 0; k < 6; k++) { const bx = -12 + k * 5.4, bk = new THREE.Group(); const bas = cyl(0.45, 0.35, 0.35, MAT.color('#b8985a', 0.9), 0, 0, 0, bk, 12); for (let f = 0; f < 6; f++) { const fi = P.ikan(k * 6 + f); fi.position.set((f % 3 - 1) * 0.22, 0.38, (Math.floor(f / 3) - 0.5) * 0.22); fi.rotation.set(Math.PI / 2, 0, f); bk.add(fi); } bk.position.set(bx, WL + 2.32, 16.6); scene.add(bk); deckStuff.push(bk); const kr = Q.krat(3, k); kr.scale.setScalar(0.6); kr.position.set(bx + 1.6, WL + 2.32, 16.4); scene.add(kr); deckStuff.push(kr); }
  { const t = Q.tenda('#2f6ab8', '#f2f0e8', 4); t.position.set(-4, WL + 2.32, 15.8); scene.add(t); deckStuff.push(t); const t2 = Q.tenda('#e8323a', '#f2f0e8', 6); t2.position.set(8, WL + 2.32, 15.8); scene.add(t2); deckStuff.push(t2); }
  deckStuff.forEach((o) => bake(o));
  const cats = []; for (let k = 0; k < 5; k++) { const c = H.kucing(['#e8a03a', '#2a2a30', '#f2ebe0'][k % 3]); const hs = houses[(k * 5 + 2) % houses.length]; c.position.set(hs.position.x - 1.8, WL + 2.32, hs.position.z + (hs.rotation.y > 1 ? -4.4 : 4.4)); c.rotation.y = k; scene.add(c); cats.push(c); }
  // underwater visitors: sea turtles + rays (animated in end())
  const turtles = []; for (let k = 0; k < 3; k++) { const t = new THREE.Group(); const sh = new THREE.Mesh(new THREE.SphereGeometry(0.6, 12, 8), MAT.color('#6a7a3a', 0.6)); sh.scale.set(1.2, 0.45, 1); t.add(sh); const hd = new THREE.Mesh(new THREE.SphereGeometry(0.2, 8, 6), MAT.color('#9aa86a')); hd.position.set(0.8, 0, 0); t.add(hd); const fl = []; for (const [x, z] of [[0.4, 0.6], [0.4, -0.6], [-0.5, 0.45], [-0.5, -0.45]]) { const f = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.06, 0.22), MAT.color('#8a9a5a')); f.position.set(x, 0, z); t.add(f); fl.push(f); } t.userData.fl = fl; scene.add(t); turtles.push(t); }
  const rays = []; for (let k = 0; k < 3; k++) { const sh = new THREE.Shape(); sh.moveTo(1, 0); sh.lineTo(0, 0.9); sh.lineTo(-0.7, 0); sh.lineTo(0, -0.9); sh.closePath(); const r2 = new THREE.Mesh(new THREE.ShapeGeometry(sh), new THREE.MeshStandardMaterial({ color: '#3a4a5a', side: THREE.DoubleSide })); r2.rotation.x = -Math.PI / 2; const g = new THREE.Group(); g.add(r2); const tl = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.6, 4), MAT.color('#2a3a4a')); tl.rotation.z = Math.PI / 2; tl.position.x = -1.4; g.add(tl); scene.add(g); rays.push(g); }
  for (const h of houses) bake(h); boats.forEach((b) => bake(b));
  const birds = P.burung(12, [0, 22, -20], 30, 3); scene.add(birds);
  const fx = particles(scene, 5000);

  // ------------------------------------------------------------- story state
  const st = { acts: [], grade: {}, focus: [0, -20, 45], under: false };
  const actors = new Map(); const getActor = (id, h, res, step) => { if (!actors.has(id)) actors.set(id, charBillboard(scene, { height: h, res, light: 0.5, step })); return actors.get(id); };
  const { BAJO_M, BAJO_W, KIDS, DIVER, PENELITI } = looks;
  const ext = (id, look, x, z, o = {}, h = 1.62, dir = null, y) => ({ id, look, x, z, o, h, dir, y });
  const deckY = WL + 2.32;
  const presets = {
    desa(lt, tg) { // life on the decks: chatting women, men mending nets, kids jumping in (splash)
      const a = [];
      for (let i = 0; i < 18; i++) { const w = ((tg * 0.03 + i * 0.057) % 1), dx = i % 2 ? 1 : -1, x = dx * (-44 + w * 88); a.push(ext('jl' + i, i % 3 ? BAJO_M[i % 5] : BAJO_W[i % 3], x, -54 + (Math.floor(i / 2) % 6) * 13 + 6.4, { walk: true, expr: ['smile', 'calm', 'talk'][i % 3], talk: i % 3 === 2 }, i % 5 === 4 ? 1.1 : 1.6, [dx, 0], deckY)); }
      for (let i = 0; i < 18; i++) { const hs = houses[(i * 3) % houses.length]; a.push(ext('dk' + i, i % 2 ? BAJO_W[i % 3] : BAJO_M[i % 5], hs.position.x + (i % 2 ? 1.2 : -1.2), hs.position.z + (hs.rotation.y > 1 ? -4.6 : 4.6), { expr: ['laugh', 'smile', 'talk', 'calm'][i % 4], talk: i % 4 === 2, laugh: i % 4 === 0, lean: i % 3 === 0 ? 0.25 : 0, armR: i % 3 === 0 ? 1.1 : 0.3 }, 1.58, null, deckY)); }
      for (let i = 0; i < 5; i++) { const ph = (tg * 0.55 + i * 0.37) % 1, jx = -18 + i * 9, jz = 16.4; const air = ph < 0.45, y = air ? deckY + Math.sin(ph / 0.45 * Math.PI) * 1.4 - (ph / 0.45) * 2.6 : WL - 0.7; a.push(ext('kj' + i, KIDS[i % 3], jx, jz + (air ? ph * 3 : 1.4), { expr: 'laugh', armL: 2.8, armR: 2.8, splashK: ph }, 1.1, null, y)); }
      for (let i = 0; i < 14; i++) { const x = -12 + i * 1.8 + Math.sin(i * 2.3) * 0.4, z = 17.4 + (i % 2 ? 0.4 : -0.4), seller = i % 3 === 0; a.push(ext('ps' + i, seller ? BAJO_M[i % 5] : i % 2 ? BAJO_W[i % 3] : KIDS[i % 3], x, z, seller ? { noLegs: true, expr: 'smile', talk: true, armR: 1.2 } : { expr: ['laugh', 'talk', 'smile', 'shock'][i % 4], talk: i % 4 === 1, armR: i % 5 === 0 ? 2.9 : 0.4 }, seller ? 1.5 : (i % 3 === 2 ? 1.05 : 1.58), seller ? null : [i % 2 ? 1 : -1, 0], deckY + (seller ? 0.3 : 0))); }   // fish market on the front walkway
      for (let i = 0; i < 8; i++) { const hs = houses[(i * 4 + 1) % houses.length], fz = hs.rotation.y > 1 ? -1 : 1; a.push(ext('pc' + i, BAJO_M[i % 5], hs.position.x + 2.0, hs.position.z + fz * (hs.userData.d / 2 + 2.3), { noLegs: true, expr: 'calm', staff: true, staffAngle: -0.9, armR: 1.6 }, 1.5, null, deckY + 0.3)); }   // fishing from the decks
      for (let i = 0; i < 8; i++) { const a2 = tg * 0.4 + i * 0.8, x = -30 + i * 8 + Math.sin(a2) * 2, z = 24 + Math.cos(a2 * 0.8) * 2; a.push(ext('sw' + i, KIDS[i % 3], x, z, { expr: 'laugh', armR: 2.6 + Math.sin(tg * 6 + i) * 0.3, armL: 2.4, splashK: 0.5 + ((tg * 0.7 + i * 0.3) % 1) * 0.25 }, 1.05, null, WL - 0.42)); }   // kids swimming
      for (let i = 0; i < 6; i++) { const b = boats[i]; a.push(ext('pb' + i, BAJO_M[i % 5], b.position.x, b.position.z, { expr: 'calm', armR: 1.4, armL: 0.9, lean: 0.15 }, 1.6, null, WL + 0.1)); }
      return a;
    },
    laut(lt, tg, o = {}) { // divers on the reef (horizontal swim pose), spear, bubbles
      const a = [];
      for (let i = 0; i < 7; i++) { const t = tg * 0.18 + i * 0.9, x = -14 + i * 4.5 + Math.sin(t) * 3, z = -26 - (i % 3) * 5 + Math.cos(t * 0.7) * 3, y = seabed(x, z) + 1.8 + Math.sin(t * 1.3) * 0.8; a.push(ext('dv' + i, { ...DIVER, robe: ['#2a2a30', '#3a6ab8', '#a83a3a', '#2a4a3a'][i % 4] }, x, z, { roll: (Math.cos(t) > 0 ? -1 : 1) * 1.35, armR: 3.0, armL: 2.6, expr: 'calm', staff: i % 2 === 0, staffAngle: 0.2, bubbles: true }, 1.85, null, y)); }
      return a;
    },
    riset(lt, tg) { // a researcher with a portable ultrasound on a deck, villagers queueing
      const a = [ext('penel', PENELITI, 2, 16.4, { expr: 'smile', talk: true, armR: 1.4 }, 1.6, null, deckY)];
      for (let i = 0; i < 6; i++) a.push(ext('q' + i, i % 2 ? BAJO_W[i % 3] : BAJO_M[i % 5], 4.2 + i * 1.1, 16.6, { expr: ['calm', 'smile', 'shock', 'laugh'][i % 4] }, i === 3 ? 1.1 : 1.6, [-1, 0], deckY));
      return a;
    },
  };
  const api = {
    focus(x, z, s = 45) { st.focus = [x, z, s]; },
    cam(cam, keys, lt) { camPath(cam, keys, lt); const by = seabed(cam.position.x, cam.position.z) + 0.8; if (cam.position.y < by) cam.position.y = by; },
    preset(name, lt, tg, o) { st.acts.push(...presets[name](lt, tg, o)); },
    actor(id, look, x, z, o = {}, { h = 1.6, y, res = 640, step = 0, dir = null } = {}) { st.acts.push({ id, look, x, z, y, o, h, res, step, dir }); },
    deckY, seabed,
  };
  const camRight = new THREE.Vector3(), dF = new THREE.Object3D(), camFr = new THREE.Frustum(), frM = new THREE.Matrix4(), frP = new THREE.Vector3(), frS = new THREE.Sphere();
  return {
    api, state: st,
    begin() { st.acts = []; st.focus = [0, -20, 45]; }, actors,
    end(tg, cam) {
      const under = cam.position.y < WL - 0.2; st.under = under;
      scene.fog = under ? fogSea : fogAir; scene.background = under ? new THREE.Color('#1f7290') : daySky; scene.environment = daySky;
      shafts.visible = under; causM.opacity = under ? 0.3 : 0.12; caus.offset.set(tg * 0.03, tg * 0.02);
      st.grade = under ? { sat: 1.15, warm: -0.05, vig: 0.45, grain: 0.03, lift: 0.03 } : { sat: 1.1, warm: 0.04, vig: 0.28, grain: 0.025, lift: 0.02 };
      const [fcx, fcz, fs] = st.focus; sun.target.position.set(fcx, 0, fcz); sun.position.set(fcx - 40, 70, fcz + 30); Object.assign(sun.shadow.camera, { left: -fs, right: fs, top: fs, bottom: -fs }); sun.shadow.camera.updateProjectionMatrix();
      sea.userData.tick(tg, WL, 0.6, 0.3);
      boats.forEach((b, i) => { if (i >= 8) { const a = tg * 0.05 + i, rr = 30 + (i % 3) * 12; b.position.x = Math.cos(a) * rr; b.position.z = -20 + Math.sin(a) * rr * 0.8; b.rotation.y = -a; st.acts.push({ id: 'pd' + i, look: BAJO_M[i % 5], x: b.position.x, z: b.position.z, y: WL + 0.15, h: 1.5, o: { noLegs: true, expr: 'smile', armR: 1.8, armL: 1.2 }, dir: [-Math.sin(a), Math.cos(a)] }); } b.position.y = WL - 0.45 + Math.sin(tg * 1.1 + i) * 0.1; b.rotation.z = Math.sin(tg * 0.9 + i) * 0.04; });
      cats.forEach((c, i) => c.userData.tick(tg + i));
      turtles.forEach((t, i) => { const a = tg * 0.12 + i * 2.1; t.position.set(Math.cos(a) * 10, seabed(0, -30) + 3 + i * 0.8, -30 + Math.sin(a) * 7); t.rotation.y = -a - Math.PI / 2; t.userData.fl.forEach((f, k) => { f.rotation.x = Math.sin(tg * 3 + k) * 0.5; }); });
      rays.forEach((r2, i) => { const a = -tg * 0.15 + i * 2; r2.position.set(-6 + Math.cos(a) * 9, seabed(0, -34) + 0.8 + i * 0.4, -34 + Math.sin(a) * 6); r2.rotation.set(0, -a + Math.PI / 2, Math.sin(tg * 2 + i) * 0.25); });
      birds.visible = !under; birds.userData.tick(tg);
      for (let i = 0; i < NF; i++) { const sch = Math.floor(i / 72), cx = -20 + sch * 10, cz = -30 - (sch % 2) * 12, a = tg * (0.35 + sch * 0.05) + (i % 72) * 0.087, rr = 3 + (i % 9) * 0.35; const x = cx + Math.cos(a) * rr * 1.6, z = cz + Math.sin(a) * rr, y = seabed(cx, cz) + 2.4 + Math.sin(a * 2 + i) * 0.7 + (i % 5) * 0.25; dF.position.set(x, y, z); dF.rotation.set(0, -a - Math.PI / 2, Math.sin(tg * 9 + i) * 0.2); dF.updateMatrix(); fish.setMatrixAt(i, dF.matrix); } fish.instanceMatrix.needsUpdate = true;
      fx.begin();
      // surface glints + foam around posts; kid splashes; diver bubbles
      if (!under) for (let n = 0; n < 420; n++) { const x = (h1(n * 1.3) - 0.5) * 160, z = 30 - h1(n * 2.7) * 160, tw = Math.max(0, Math.sin(tg * (3 + h1(n) * 4) + n * 1.7)); fx.put(x, WL + 0.12, z, 0.5 + h1(n * 5.1) * 0.6, Math.pow(tw, 10) * 0.95, '#fffbe8'); }
      for (const a of st.acts) {
        if (a.o && a.o.splashK !== undefined) { const ph = a.o.splashK; if (ph > 0.45 && ph < 0.75) { const age = (ph - 0.45) * 1.8; for (let q = 0; q < 26; q++) { const an = q * 0.24, vv = 2.5 + h1(q + a.x) * 2, yy = WL + vv * age - 4.9 * age * age; if (yy > WL - 0.2) fx.put(a.x + Math.cos(an) * age * 1.6, yy, a.z + Math.sin(an) * age * 1.6, 0.25 + age * 0.4, 0.9 * (1 - age), '#ffffff'); } fx.put(a.x, WL + 0.05, a.z, 1.2 + age * 2.5, 0.6 * (1 - age), '#ffffff'); } }
        if (a.o && a.o.bubbles) fx.emit(tg, { origin: () => ({ x: a.x + 0.3, y: a.y + 1.0, z: a.z }), rate: 9, life: 2.6, v: [0, 1.6, 0], spread: [0.25, 0.3, 0.25], g: -0.4, size: [0.12, 0.3], alpha: 0.85, color: '#e8fbff', seed: a.id.length * 17 });
      }
      if (under) for (let n = 0; n < 260; n++) { const x = cam.position.x + (h1(n * 3.7) - 0.5) * 30, z = cam.position.z - 2 - h1(n * 5.3) * 28, y = seabed(x, z) + ((h1(n) * 9 + tg * 0.2) % 9); fx.put(x, y, z, 0.06 + h1(n * 2) * 0.08, 0.6, '#e8f8ff'); }  // drifting particles
      fx.end();
      const used = new Set(); cam.updateMatrixWorld(); camFr.setFromProjectionMatrix(frM.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse)); const lodT = Math.floor(tg * 4);
      for (const a of st.acts) {
        frP.set(a.x, (a.y ?? 0) + 0.9, a.z); if (!camFr.intersectsSphere(frS.set(frP, 1.6))) continue;          // off-screen extras: skip entirely
        const far = !a.res && cam.position.distanceTo(frP) > 32;
        if (!a.res && Math.hypot(a.x - cam.position.x, a.z - cam.position.z) < 2.2 && Math.abs((a.y ?? 0) - cam.position.y) < 2) continue;
        const bb = getActor(a.id, a.h, a.res || 288, a.step ?? 12); used.add(a.id);
        let fo = {}; if (a.dir) { const dl = Math.hypot(a.dir[0], a.dir[1]) || 1, dx = a.dir[0] / dl, dz = a.dir[1] / dl, cx = cam.position.x - a.x, cz = cam.position.z - a.z, cl = Math.hypot(cx, cz) || 1, toward = (dx * cx + dz * cz) / cl; camRight.set(1, 0, 0).applyQuaternion(cam.quaternion); const side = dx * camRight.x + dz * camRight.z; fo = toward < -0.25 ? { back: true, flip: side < 0, look: 0 } : { look: Math.max(-1, Math.min(1, side * 1.2)) }; }
        const { splashK, bubbles, roll, ...oo } = a.o || {};
        bb.mesh.castShadow = !far; if (far && bb._lod === lodT && bb._shown) { bb.place(a.x, a.y ?? (typeof actorsGroundY !== 'undefined' ? actorsGroundY(a.x, a.z) : deckY), a.z); bb.show(true); bb.face(cam); continue; } bb._lod = lodT; bb._shown = true;
        bb.place(a.x, a.y ?? deckY, a.z); bb.show(true); bb.face(cam); if (roll) { bb.mesh.rotateZ(roll); bb.mesh.translateY(-0.8); } /* swimmers: lay the card down in 3D (rotating inside the 2D canvas would clip) */ bb.update(tg, { ...a.look, ...oo, ...fo, seed: KIT_idSeed(a.id) });
      }
      for (const [id, bb] of actors) if (!used.has(id)) { bb.show(false); bb._shown = false; }
    },
  };
}
