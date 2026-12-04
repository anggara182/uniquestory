// src3d/sets/simpang.js — "the first traffic light": Westminster 1868 junction + railway + modern Jakarta crossroads.
// Built for "Lampu Merah" (lampu-id) under the 2026-12-03 camera rules (subjects in depth, 3–5 m cameras, W.shot).
// World (metres):
//   LDN = (0, 0, 0)   Bridge Street along x (cobbles |z| < 5, pavements 5..8.5), Great George Street running north (−z,
//                     |x| < 7). Knight's signal stands in the junction at SIG = (0, 0, 0). Parliament + clock tower close the
//                     view north (tower at x ≈ 0, z ≈ −76). Carriage traffic: eastbound lane z = +2.7, westbound z = −2.7.
//                     era '1868' (hansom cabs, omnibuses) | '1914' (early motor cars, parliament hidden: "Cleveland").
//   REL = (0, 0, 300) a railway: track along x at z = 300, platform north of it (z ≈ 304), signal box, semaphore.
//   JKT = (300, 0, 0) a Jakarta crossroads today: main road along x (|z| < 6), cross road along z (|x−300| < 6),
//                     stop line for eastbound traffic at x = 292, traffic light pole at (293.5, 0, 6.4).
// Presets: jalan (London pavements alive), nyebrang (pedestrians dodging carriages), rel (platform), jkt (bikers waiting
// at the red light, vendors, pak ogah). Api: time('day'|'night'), era('1868'|'1914'), traffic(on), halt(on), speed(k).
import * as THREE from 'three';
import { rng, MAT, box, cyl, mbox, sky, skyNight, daylight, charBillboard, camPath, lensBlock, particles, bake, tint, blockAny } from '../kit.js';
import * as P from '../props.js';
import * as Q from '../props2.js';
import * as KOTA from '../kota.js';
import * as H from '../hidup.js';
import * as R from '../rame.js';
import * as S from '../simpang.js';
import * as RAMAI from '../ramai.js';
import * as WK from '../waktu.js';

const h1 = (n) => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
const ctex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
const KIT_idSeed = (id) => { let h = 7; for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) % 9973; return h; };

export const looks = {
  GENT: [{ robe: '#2a2a34', outfit: 'suit', hat: 'tophat', bottom: '#2a2a34', mustache: true, mustacheColor: '#4a3a2a', tie: true }, { robe: '#4a3a2a', outfit: 'suit', hat: 'bowler', bottom: '#3a3a42', tie: true },
    { robe: '#3a4a5a', outfit: 'suit', hat: 'tophat', bottom: '#2a2a30', glasses: true, tie: true }, { robe: '#5a4a3a', outfit: 'shirt', hat: 'bowler', bottom: '#3a3028', mustache: true, mustacheColor: '#2a2022' }],
  LADY: [{ robe: '#7a2a3a', outfit: 'dress', hat: 'bonnet' }, { robe: '#2a4a6a', outfit: 'dress', hair: 'bun', hairColor: '#6a4a2a' }, { robe: '#4a6a3a', outfit: 'dress', hat: 'bonnet' }, { robe: '#8a6a9a', outfit: 'dress', hair: 'bun', hairColor: '#2a2022' }, { robe: '#c8a86a', outfit: 'dress', hat: 'bonnet' }],
  KERJA: [{ robe: '#8a7a5a', outfit: 'shirt', hat: 'worker', bottom: '#4a3a2a', stubble: true }, { robe: '#e8e0cc', outfit: 'shirt', hat: 'worker', bottom: '#3a3a42' }, { robe: '#6a5a4a', outfit: 'tee', hat: 'worker', bottom: '#4a3a2a' }],
  ANAK: [{ robe: '#8a6a4a', outfit: 'tee', hat: 'worker', bottom: '#4a3a2a' }, { robe: '#c86a5a', outfit: 'dress', hair: 'bob', hairColor: '#6a4a2a' }, { robe: '#e8e0cc', outfit: 'tee', hair: 'mop', hairColor: '#6a4a2a', bottom: '#3a3a42' }],
  BOBBY: { robe: '#1e2638', outfit: 'uniform', hat: 'bobby', bottom: '#1e2638', mustache: true, mustacheColor: '#4a3a2a' },
  KUSIR: [{ robe: '#3a3028', outfit: 'suit', hat: 'tophat', bottom: '#2a2a30', stubble: true }, { robe: '#5a3a2a', outfit: 'suit', hat: 'bowler', bottom: '#2a2a30', mustache: true, mustacheColor: '#2a2022' }],
  KIDS14: [{ robe: '#3a3a4a', outfit: 'suit', hat: 'bowler', bottom: '#2a2a30', tie: true }, { robe: '#c8b48a', outfit: 'dress', hat: 'bonnet' }, { robe: '#5a6a7a', outfit: 'shirt', hat: 'worker', bottom: '#3a3a42' }],
  JKT: [{ robe: '#2fa86a', outfit: 'tee', hat: 'helm', bottom: '#2a2a30' }, { robe: '#e8823a', outfit: 'tee', hair: 'mop', bottom: '#3a4a6a' }, { robe: '#3a6ab8', outfit: 'shirt', hat: 'peci', bottom: '#2a2a30' }, { robe: '#c83a6a', outfit: 'dress', hat: 'kerudung', hatColor: '#f2e8d8' },
    { robe: '#f2f0e8', outfit: 'shirt', hair: 'slick', bottom: '#2a2a30', glasses: true }, { robe: '#5a7a4a', outfit: 'tee', hair: 'side', hairColor: '#2a2022', bottom: '#3a3a42' }, { robe: '#e8b84a', outfit: 'dress', hat: 'kerudung', hatColor: '#3a6ab8' }],
};

export function build(scene) {
  const r = rng(77);
  const daySky = sky(scene, { top: '#5a96d0', mid: '#b4d0e4', bot: '#efe0c4', seed: 33 }), nightSky = skyNight(13);
  scene.fog = new THREE.Fog('#d8cdb8', 50, 260);
  const sun = daylight(scene, { dir: [-14, 20, 10], k: 3.2, size: 30, target: [0, 0, 0], color: '#ffd8a0', hemi: ['#d6e6ff', '#7a6a58', 0.7], map: 2048 }); sun.shadow.camera.far = 160; sun.shadow.camera.updateProjectionMatrix();
  const hemi = scene.children.find((o) => o.isHemisphereLight);
  const G0 = () => 0;
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(1400, 1400), MAT.color('#6a6458', 1)); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);
  const flat = (w, d, mat, x, z, y = 0.02, po = -1) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mat); if (po) { m.material = m.material.clone(); Object.assign(m.material, { polygonOffset: true, polygonOffsetFactor: po, polygonOffsetUnits: po * 2 }); } m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); m.receiveShadow = true; scene.add(m); return m; };

  // ================================================================ LONDON 1868 (origin)
  const cob = ctex(256, 256, (c, W, Hh) => { c.fillStyle = '#5a554c'; c.fillRect(0, 0, W, Hh); for (let y = 0; y < Hh; y += 16) for (let x = (y / 16) % 2 ? 0 : 10; x < W; x += 20) { const t = h1(x * 7 + y); c.fillStyle = `rgb(${110 + t * 40},${102 + t * 36},${88 + t * 30})`; c.beginPath(); c.roundRect(x + 1, y + 1, 18, 14, 5); c.fill(); c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(x + 4, y + 3, 10, 3); } });
  cob.wrapS = cob.wrapT = THREE.RepeatWrapping;
  const cobMat = (rx, ry) => { const t = cob.clone(); t.needsUpdate = true; t.repeat.set(rx, ry); return new THREE.MeshStandardMaterial({ map: t, roughness: 0.85 }); };
  flat(220, 10, cobMat(70, 3.2), 0, 0, 0.02, -1);                       // Bridge St
  flat(14, 70, cobMat(4.5, 22), 0, -40, 0.021, -2);                      // Great George St (north)
  const pave = ctex(128, 128, (c, W, Hh) => { c.fillStyle = '#a8a294'; c.fillRect(0, 0, W, Hh); c.strokeStyle = '#7a7468'; c.lineWidth = 2; for (let i = 0; i <= 2; i++) { c.beginPath(); c.moveTo(0, i * 64); c.lineTo(W, i * 64); c.moveTo(i * 64, 0); c.lineTo(i * 64, Hh); c.stroke(); } for (let i = 0; i < 300; i++) { c.fillStyle = `rgba(0,0,0,${h1(i) * 0.08})`; c.fillRect(h1(i * 3) * W, h1(i * 5) * Hh, 3, 3); } });
  pave.wrapS = pave.wrapT = THREE.RepeatWrapping; const paveMat = (rx, ry) => { const t = pave.clone(); t.needsUpdate = true; t.repeat.set(rx, ry); return new THREE.MeshStandardMaterial({ map: t, roughness: 0.9 }); };
  flat(220, 3.6, paveMat(110, 1.8), 0, 6.8, 0.03, -2); flat(96, 3.6, paveMat(48, 1.8), -55, -6.8, 0.03, -2); flat(96, 3.6, paveMat(48, 1.8), 55, -6.8, 0.03, -2);
  for (const sx of [-1, 1]) flat(3.6, 60, paveMat(1.8, 30), sx * 8.8, -38.6, 0.031, -3);
  // kerbs
  const kerb = MAT.plaster('#cfc8b8', 4, 1); box(220, 0.12, 0.25, kerb, 0, 0, 5.0, scene); box(96, 0.12, 0.25, kerb, -55, 0, -5.0, scene); box(96, 0.12, 0.25, kerb, 55, 0, -5.0, scene);
  for (const sx of [-1, 1]) box(0.25, 0.12, 62, kerb, sx * 7.0, 0, -36, scene);
  // terraces: south side (front faces −z), north side split by Great George St, and both sides of Great George St
  const BRICK = ['#8a4a3a', '#7a5a4a', '#9a5a3a', '#6a4a3a', '#a8826a', '#c8b89a', '#8a6a5a'];
  const fac = []; let fi = 0;
  const addF = (x, z, ry, w, h) => { const f = S.fasad({ w, h, d: 8, col: BRICK[fi % BRICK.length], seed: fi }); f.rotation.y = ry; f.position.set(x, 0, z); scene.add(f); bake(f); fac.push(f); fi++; return f; };
  for (let x = -105; x < 105;) { const w = 6 + (fi % 3) * 1.2; addF(x + w / 2, 8.6, Math.PI, w, 11 + (fi % 4) * 1.6); x += w + 0.02; }
  for (const side of [-1, 1]) for (let x = 7.2; x < 105;) { const w = 6 + (fi % 3) * 1.2; addF(side * (x + w / 2), -8.6, 0, w, 11 + (fi % 4) * 1.6); x += w + 0.02; }
  for (const side of [-1, 1]) for (let z = -10.4; z > -66;) { const w = 6 + (fi % 3) * 1.2; addF(side * 10.6, z - w / 2, side > 0 ? -Math.PI / 2 : Math.PI / 2, w, 12 + (fi % 3) * 1.6); z -= w + 0.02; }
  const parl = S.parlemen(); parl.position.set(52, 0, -72); scene.add(parl); bake(parl);
  const parlClock = parl.userData.clock;
  // distant London: instanced brick blocks with chimneys + church spires, chimney smoke
  const blocks = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), MAT.color('#ffffff', 0.95), 600), chim = new THREE.InstancedMesh(new THREE.BoxGeometry(0.8, 1.6, 0.8), MAT.color('#7a4a3a', 0.9), 900), d = new THREE.Object3D(), cc = new THREE.Color(); let nb = 0, nc = 0; const smokeAt = [];
  for (let i = 0; i < 1400 && nb < 600; i++) { const x = (r() - 0.5) * 500, z = (r() - 0.5) * 500; const inLdn = Math.abs(x) < 112 && Math.abs(z) < 22, inGG = Math.abs(x) < 20 && z < 0 && z > -100, inPar = x > -20 && x < 110 && z < -60 && z > -95;
    const inRel = Math.abs(z - 300) < 24 && Math.abs(x) < 80, inJkt = Math.abs(x - 300) < 90 && Math.abs(z) < 90; if (inLdn || inGG || inPar || inRel || inJkt || Math.hypot(x, z) < 26) continue;
    const w = 6 + r() * 10, dd = 6 + r() * 10, h = 8 + r() * 10; d.position.set(x, h / 2, z); d.scale.set(w, h, dd); d.rotation.set(0, (r() < 0.5 ? 0 : Math.PI / 2), 0); d.updateMatrix(); blocks.setMatrixAt(nb, d.matrix); blocks.setColorAt(nb++, cc.set(BRICK[Math.floor(r() * BRICK.length)]).multiplyScalar(0.85));
    for (let k = 0; k < 2 && nc < 900; k++) { const cx = x + (r() - 0.5) * w * 0.7, cz = z + (r() - 0.5) * dd * 0.7; d.position.set(cx, h + 0.8, cz); d.scale.set(1, 1, 1); d.rotation.set(0, 0, 0); d.updateMatrix(); chim.setMatrixAt(nc++, d.matrix); if (r() < 0.12 && Math.hypot(x, z) < 170) smokeAt.push([cx, h + 1.7, cz]); } }
  blocks.count = nb; chim.count = nc; blocks.instanceColor.needsUpdate = true; blocks.castShadow = blocks.receiveShadow = true; scene.add(blocks, chim);
  const roofs = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 0.3, 1), MAT.color('#4a4e52', 0.8), nb); for (let i = 0; i < nb; i++) { blocks.getMatrixAt(i, d.matrix); d.matrix.decompose(d.position, d.quaternion, d.scale); d.position.y = d.scale.y + 0.15; d.scale.set(d.scale.x + 0.4, 1, d.scale.z + 0.4); d.updateMatrix(); roofs.setMatrixAt(i, d.matrix); } scene.add(roofs);
  for (const [x, z, h] of [[-70, -60, 42], [80, 60, 36], [-120, 70, 48], [150, -40, 40]]) { const g = new THREE.Group(); box(7, h * 0.6, 7, MAT.plaster('#d8ccb0', 2, 4), 0, 0, 0, g); const sp = new THREE.Mesh(new THREE.ConeGeometry(4, h * 0.45, 4), MAT.color('#5a6266', 0.7)); sp.rotation.y = Math.PI / 4; sp.position.y = h * 0.6 + h * 0.22; g.add(sp); g.position.set(x, 0, z); scene.add(g); }
  // street life (baked): gas lamps, barrels, crates, trough, kiosk, flower barrow, benches, posters, clutter
  const life = new THREE.Group(); scene.add(life); const gasLamps = [];
  for (let x = -100; x <= 100; x += 11) for (const s of [-1, 1]) { if (s < 0 && Math.abs(x) < 9) continue; const L = S.lampuGas(3.6); L.position.set(x + (s > 0 ? 5 : 0), 0, s * 5.4); scene.add(L); gasLamps.push(L); }
  for (let z = -16; z > -64; z -= 12) for (const s of [-1, 1]) { const L = S.lampuGas(3.6); L.position.set(s * 7.4, 0, z); scene.add(L); gasLamps.push(L); }
  const lampGlassMat = gasLamps[0].userData.glass.material; gasLamps.forEach((L) => { L.userData.glass.material = lampGlassMat; });
  const dress = [];
  for (let k = 0; k < 26; k++) { const s = k % 2 ? 1 : -1, x = -96 + k * 7.6 + h1(k) * 2; if (s < 0 && Math.abs(x) < 10) continue; const z = s * (7.6 + h1(k * 3) * 0.5);
    const kind = k % 7; let o;
    if (kind === 0) o = S.tong(3, k); else if (kind === 1) o = Q.krat(4, k); else if (kind === 2) o = S.gerobakBunga(k); else if (kind === 3) o = S.kiosKoran(); else if (kind === 4) o = S.bakAir(); else if (kind === 5) o = Q.bangku(1.8); else o = Q.karung(4, k);
    o.position.set(x, 0.03, z); o.rotation.y = s > 0 ? Math.PI : 0; life.add(o); dress.push([x, z]); }
  for (const [x, z, ry] of [[-8.6, -14, Math.PI / 2], [8.6, -22, -Math.PI / 2], [-8.6, -30, Math.PI / 2], [8.6, -40, -Math.PI / 2]]) { const o = [S.tong(2, 3), S.gerobakBunga(4), Q.krat(3, 5), S.kiosKoran()][Math.abs(z) % 4]; o.position.set(x, 0.03, z); o.rotation.y = ry; life.add(o); }
  // posters on walls
  const POST = ['PEARS SOAP', 'BOVRIL', 'THE TIMES', 'ROOMS TO LET', 'ROYAL MAIL', 'BEECHAM\'S PILLS'];
  for (let k = 0; k < 18; k++) { const s = k % 2 ? 1 : -1, x = -90 + k * 10.5; if (s < 0 && Math.abs(x) < 11) continue; const p = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.4), new THREE.MeshStandardMaterial({ map: S.board(POST[k % POST.length], { w: 256, h: 360, bg: ['#f2d24a', '#e8e0c8', '#c8323a', '#2a4a6a'][k % 4], fg: k % 4 >= 2 ? '#ffffff' : '#1a1a20', font: 'bold 34px Georgia, serif' }), roughness: 0.8 })); p.position.set(x, 4.3, s * 8.45); p.rotation.y = s > 0 ? Math.PI : 0; life.add(p); }
  life.children.forEach((o) => bake(o));
  { const cl = R.clutter({ r: 30, n: 2600, seed: 5, kinds: ['straw', 'pebble', 'leaf', 'grain'] }); cl.scale.set(3.4, 1, 0.16); cl.position.set(0, 0.035, 0); scene.add(cl); const cl2 = R.clutter({ r: 30, n: 900, seed: 6, kinds: ['straw', 'pebble', 'leaf'] }); cl2.scale.set(0.2, 1, 1.0); cl2.position.set(0, 0.036, -36); scene.add(cl2); }
  // a few London plane trees in tubs along the north pavement
  for (const x of [-30, -52, 30, 52]) { const t = P.pohon(1.2, 7 + x, '#5a7a34'); t.position.set(x, 0, -7.6); t.scale.setScalar(0.85); scene.add(t); }
  const pigeons = P.burung(16, [0, 18, -12], 26, 7); scene.add(pigeons);
  const dogs = []; for (let k = 0; k < 3; k++) { const c = H.kucing(['#8a6a4a', '#2a2a30', '#f2ebe0'][k]); c.position.set(-14 + k * 13, 0.04, (k % 2 ? -1 : 1) * 7.0); c.rotation.y = k * 1.3; scene.add(c); dogs.push(c); }

  // ---- density system (src3d/ramai.js): every pavement of the set gets dress props, activities and walkers from the
  // bank (kit london1868). Keep-clear spots: gas lamps, the baked street life, the preset extras' fixed spots, trees.
  const pt = (x, z, r = 0.6) => [x - r, z - r, x + r, z + r];
  const keepL = [...gasLamps.map((L) => pt(L.position.x, L.position.z, 0.45)), ...dress.map(([x, z]) => pt(x, z, 1.1)), ...[-30, -52, 30, 52].map((x) => pt(x, -7.6, 1.2)),
    ...[0, 1, 2, 3, 4, 5].map((k) => pt(-26 + k * 10.5, (k % 2 ? 1 : -1) * 7.4, 1.0)), pt(12.5, 6.3), pt(-17.6, 7.0), pt(-14, 7.0, 0.5), pt(-1, -7.0, 0.5), pt(12, 7.0, 0.5)];
  RAMAI.area(scene, { x0: -104, x1: 104, z0: 5.15, z1: 8.45, front: '-z', kit: 'london1868', seed: 101, walk: [0.28, 0.62], avoid: keepL, looks: [...looks.GENT, ...looks.LADY, ...looks.KERJA], kids: looks.ANAK });
  for (const sx of [-1, 1]) RAMAI.area(scene, { x0: sx < 0 ? -104 : 7.3, x1: sx < 0 ? -7.3 : 104, z0: -8.45, z1: -5.15, front: '+z', kit: 'london1868', seed: 102 + sx, walk: [0.28, 0.62], avoid: keepL, looks: [...looks.GENT, ...looks.LADY, ...looks.KERJA], kids: looks.ANAK });
  for (const sx of [-1, 1]) RAMAI.area(scene, { x0: sx < 0 ? -10.4 : 7.15, x1: sx < 0 ? -7.15 : 10.4, z0: -68, z1: -10.6, front: sx < 0 ? '+x' : '-x', kit: 'london1868', seed: 105 + sx, walk: [0.3, 0.65], avoid: keepL, looks: [...looks.GENT, ...looks.LADY, ...looks.KERJA], kids: looks.ANAK });

  // carriage traffic (own lanes) — hansoms + omnibuses (1868) or motor cars (1914)
  const veh = [];
  const mk = (kind, k) => kind === 'bus' ? S.omnibus(['#2a6a3a', '#7a2a2a', '#2a3a6a'][k % 3], ['PEARS SOAP', 'BOVRIL', 'COLMAN\'S MUSTARD'][k % 3], k) : kind === 'oto' ? S.oto(['#1a1a1e', '#2a3a2a', '#5a1a1a', '#1a2a4a'][k % 4], k) : S.hansom(['#1e1e24', '#2a2a20', '#3a1e1a', '#1e2430'][k % 4], k);
  for (const [lane, dir] of [[2.7, 1], [-2.7, -1]]) for (let k = 0; k < 6; k++) { const kind = k % 3 === 1 ? 'bus' : 'cab'; const o = mk(kind, k + (dir > 0 ? 0 : 3)); scene.add(o); veh.push({ o, kind, era: '1868', lane, dir, k, id: `vh${dir > 0 ? 'e' : 'w'}${k}` });
    const c = mk('oto', k + (dir > 0 ? 0 : 2)); scene.add(c); veh.push({ o: c, kind: 'oto', era: '1914', lane, dir, k, id: `vo${dir > 0 ? 'e' : 'w'}${k}` }); }
  // cross traffic on Great George St (one cab each way)
  for (const [lx, dir] of [[2.6, -1], [-2.6, 1]]) for (let k = 0; k < 2; k++) { const o = mk('cab', 9 + k); scene.add(o); veh.push({ o, kind: 'cab', era: '1868', cross: true, lane: lx, dir, k, id: `vc${dir}${k}` }); }

  // ================================================================ RAILWAY (z = 300)
  const REL = { x: 0, z: 300 };
  { flat(260, 60, MAT.color('#7a7a5a', 1), REL.x, REL.z, 0.02, -1); const tr = S.rel(240); tr.position.set(REL.x, 0, REL.z); scene.add(tr); bake(tr); const tr2 = S.rel(240); tr2.position.set(REL.x, 0, REL.z - 4.2); scene.add(tr2); bake(tr2);
    const pr = S.peron(44); pr.position.set(REL.x - 6, 0, REL.z + 3.6); scene.add(pr); bake(pr);
    const sb = S.kotakSinyal('WESTMINSTER JUNCTION'); sb.position.set(REL.x + 26, 0, REL.z + 4.4); scene.add(sb); bake(sb);
    for (let x = -100; x < 100; x += 12) { const p = P.tiang(6.5); p.position.set(REL.x + x, 0, REL.z - 7.5); scene.add(p); }
    for (let x = -60; x < 60;) { const w = 6 + (fi % 3) * 1.2; addF(REL.x + x + w / 2, REL.z + 12.5, Math.PI, w, 10 + (fi % 3) * 1.6); x += w + 0.02; }
    for (let x = -60; x < 60;) { const w = 6 + (fi % 3) * 1.2; addF(REL.x + x + w / 2, REL.z - 16, 0, w, 10 + (fi % 3) * 1.6); x += w + 0.02; }
    for (let k = 0; k < 10; k++) { const o = [S.tong(3, k), Q.krat(4, k), Q.karung(4, k)][k % 3]; o.position.set(REL.x - 24 + k * 4.4 + (Math.abs(k - 6) < 1 ? 3 : 0), 0.92, REL.z + 4.9); scene.add(o); bake(o); }
    const cl = R.clutter({ r: 20, n: 1400, seed: 9, kinds: ['straw', 'pebble', 'leaf'] }); cl.scale.set(2.6, 1, 0.5); cl.position.set(REL.x, 0.04, REL.z - 7); scene.add(cl);
    H.ground(scene, { x0: REL.x - 80, x1: REL.x + 80, z0: REL.z - 14, z1: REL.z - 7, groundY: G0, n: 900, seed: 4 }); }
  for (let x = -26; x <= 18; x += 8) { const L = S.lampuGas(3.2); L.position.set(REL.x + x, 0.9, REL.z + 5.1); scene.add(L); gasLamps.push(L); }
  for (let x = -40; x <= 40; x += 10) { const L = S.lampuGas(3.4); L.position.set(REL.x + x, 0, REL.z - 7.0); scene.add(L); gasLamps.push(L); }
  gasLamps.forEach((L) => { L.userData.glass.material = gasLamps[0].userData.glass.material; });
  const sigKA = S.sinyalKA(); sigKA.position.set(REL.x + 10, 0, REL.z - 2.2); scene.add(sigKA);
  const loco = S.loko(); loco.position.set(REL.x - 30, 0.36, REL.z); scene.add(loco);

  // ================================================================ JAKARTA crossroads today (x = 300)
  const JKT = { x: 300, z: 0 };
  { const asp = ctex(256, 256, (c, W, Hh) => { c.fillStyle = '#4c4c50'; c.fillRect(0, 0, W, Hh); for (let i = 0; i < 3000; i++) { const t = h1(i * 3); c.fillStyle = `rgba(${t > 0.5 ? 255 : 0},${t > 0.5 ? 255 : 0},${t > 0.5 ? 255 : 0},${0.03 + h1(i) * 0.06})`; c.fillRect(h1(i * 7) * W, h1(i * 11) * Hh, 2, 2); } for (let k = 0; k < 5; k++) { c.fillStyle = 'rgba(15,15,18,.2)'; c.beginPath(); c.ellipse(h1(k * 5) * W, h1(k * 9) * Hh, 30, 10, h1(k), 0, 7); c.fill(); } });
    asp.wrapS = asp.wrapT = THREE.RepeatWrapping; const am = (rx, ry) => { const t = asp.clone(); t.needsUpdate = true; t.repeat.set(rx, ry); return new THREE.MeshStandardMaterial({ map: t, roughness: 0.9 }); };
    flat(200, 12, am(50, 3), JKT.x, JKT.z, 0.02, -1); flat(12, 200, am(3, 50), JKT.x, JKT.z, 0.021, -2);
    const lm = MAT.color('#f2f0e6', 0.6); const lmo = lm.clone(); Object.assign(lmo, { polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -6 });
    for (let x = -96; x < 96; x += 6) if (Math.abs(x) > 8) { const m = new THREE.Mesh(new THREE.PlaneGeometry(3, 0.15), lmo); m.rotation.x = -Math.PI / 2; m.position.set(JKT.x + x, 0.04, 0); scene.add(m); const m2 = m.clone(); m2.rotation.z = Math.PI / 2; m2.position.set(JKT.x, 0.04, x); scene.add(m2); }
    { const sl = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 6), lmo); sl.rotation.x = -Math.PI / 2; sl.position.set(JKT.x - 8, 0.04, 3); scene.add(sl); }
    for (const [x, z, ry] of [[JKT.x - 10, 0, Math.PI / 2], [JKT.x + 10, 0, Math.PI / 2], [JKT.x, 10, 0], [JKT.x, -10, 0]]) { const zb = S.zebra(11, 3); zb.rotation.y = ry; zb.position.set(x, 0, z); scene.add(zb); }
    const side = MAT.plaster('#b8b4a8', 20, 1); for (const s of [-1, 1]) { box(88, 0.18, 4, side, JKT.x - 50, 0, s * 8, scene); box(88, 0.18, 4, side, JKT.x + 50, 0, s * 8, scene); box(4, 0.18, 88, side, JKT.x + s * 8, 0, -50, scene); box(4, 0.18, 88, side, JKT.x + s * 8, 0, 50, scene); }
    let k = 0; const NAMES = ['WARTEG BAHARI', 'APOTEK SEHAT', 'KOPI KENANGAN SENJA', 'CELLULAR 88', 'BENGKEL JAYA', 'MIE AYAM PAK GENDUT', 'TOKO EMAS', 'LAUNDRY KILAT', 'BAKSO SOLO', 'MINIMARKET'];
    for (const s of [-1, 1]) for (let x = -92; x < 92;) { const w = 5 + (k % 3); if (Math.abs(x + w / 2) < 12) { x += w; continue; } const rk = S.ruko({ w, col: ['#e8dcc8', '#f2e4b8', '#d6e2ee', '#efe4d0', '#e8cfc8'][k % 5], seed: k, name: NAMES[k % NAMES.length] }); rk.rotation.y = s > 0 ? Math.PI : 0; rk.position.set(JKT.x + x + w / 2, 0.18, s * 10.2); scene.add(rk); bake(rk); x += w + 0.1; k++; }
    for (const s of [-1, 1]) for (let z = -92; z < 92;) { const w = 5 + (k % 3); if (Math.abs(z + w / 2) < 12) { z += w; continue; } const rk = S.ruko({ w, col: ['#e8dcc8', '#f2e4b8', '#d6e2ee', '#efe4d0'][k % 4], seed: k + 3, name: NAMES[(k + 3) % NAMES.length] }); rk.rotation.y = s > 0 ? -Math.PI / 2 : Math.PI / 2; rk.position.set(JKT.x + s * 10.2, 0.18, z + w / 2); scene.add(rk); bake(rk); z += w + 0.1; k++; }
    const t = KOTA.layout({ x0: JKT.x - 140, x1: JKT.x + 140, z0: -140, z1: 140, groundY: G0, ok: (x, z) => Math.abs(x - JKT.x) > 24 && Math.abs(z) > 24, seed: 41, block: 22, density: 0.85 }); KOTA.houses(scene, t.houses); KOTA.trees(scene, t.trees); KOTA.palms(scene, t.palms || []);
    const poles = []; for (let x = -80; x <= 80; x += 14) { if (Math.abs(x) < 10) continue; const p = P.tiang(7.5); p.position.set(JKT.x + x, 0.18, -6.6); scene.add(p); poles.push(p); }
    for (let i = 0; i < poles.length - 1; i++) { if (poles[i + 1].position.x - poles[i].position.x > 15) continue; for (let j = 0; j < 4; j++) { const a = poles[i].userData.tops[j].clone().add(poles[i].position), b = poles[i + 1].userData.tops[j].clone().add(poles[i + 1].position); scene.add(P.kabel(a, b, 0.5 + j * 0.08)); } }
    const jl = new THREE.Group(); scene.add(jl);
    for (let q = 0; q < 16; q++) { const s = q % 2 ? 1 : -1, x = JKT.x - 80 + q * 10.5 + h1(q) * 2; if (Math.abs(x - JKT.x) < 12) continue; const kind = q % 5; let o;
      if (kind === 0) { o = Q.gerobak(['#2f8ab8', '#c8323a', '#2fa86a'][q % 3], ['BAKSO', 'ES TEH', 'SIOMAY'][q % 3]); o.rotation.y = Math.PI / 2; } else if (kind === 1) { o = P.motor(['#c8323a', '#2a5ab8', '#2a2a30'][q % 3]); o.rotation.y = Math.PI / 2 + 0.3; } else if (kind === 2) { o = Q.tenda(['#e8323a', '#2a8ae8', '#f2b632'][q % 3], '#f2f0e8', q); } else if (kind === 3) { o = P.pot(q, 1.2); o.position.y = 0.25; } else o = Q.krat(3, q);
      o.position.set(x, 0.18 + (o.position.y || 0), s * 7.6); jl.add(o); }
    for (const [x, z] of [[-30, -7.4], [26, 7.6], [-58, 7.6], [52, -7.4]]) { const tr = P.pohon(1.3, x, '#4f8a2e'); tr.position.set(JKT.x + x, 0.18, z); scene.add(tr); }
    for (const [x, z, txt, c] of [[-24, -13, 'PROMO GAJIAN 50%', '#e8323a'], [34, 13, 'KREDIT MOTOR DP 0', '#2a6ae8'], [-60, 14, 'SEDOT WC 24 JAM', '#f2d24a']]) { const bb = new THREE.Group(); cyl(0.2, 0.2, 9, MAT.color('#8a8a92', 0.4, 0.6), 0, 0, 0, bb, 8); const pl = S.sign(txt, { w: 7, h: 2.6, bg: c, fg: c === '#f2d24a' ? '#1a1a20' : '#ffffff', font: 'bold 64px Arial' }); pl.position.y = 10; bb.add(pl); bb.position.set(JKT.x + x, 0, z); bb.rotation.y = z > 0 ? Math.PI : 0; scene.add(bb); }
    jl.children.forEach((o) => bake(o));
    H.ground(scene, { x0: JKT.x - 90, x1: JKT.x + 90, z0: -9.8, z1: 9.8, groundY: () => 0.18, ok: (x, z) => Math.abs(z) > 6.2 && Math.abs(x - JKT.x) > 6.5 && h1(x * 3 + z) < 0.35, n: 700, seed: 13 }); }
  { const keepR = [...gasLamps.filter((L) => L.position.z > 250).map((L) => pt(L.position.x, L.position.z, 0.45)), ...Array.from({ length: 10 }, (_, k) => pt(REL.x - 24 + k * 4.4 + (Math.abs(k - 6) < 1 ? 3 : 0), REL.z + 4.9, 1.0))];
    RAMAI.area(scene, { x0: REL.x - 27, x1: REL.x + 15, z0: REL.z + 2.5, z1: REL.z + 5.5, y: 0.93, front: '-z', kit: 'stasiun1868', seed: 120, walk: [0.2, 0.5], avoid: keepR, looks: [...looks.GENT, ...looks.LADY, ...looks.KERJA], kids: looks.ANAK });
    const keepJ = [...Array.from({ length: 12 }, (_, k) => pt(JKT.x - 80 + k * 14, -6.6, 0.5)), ...Array.from({ length: 16 }, (_, q) => pt(JKT.x - 80 + q * 10.5 + h1(q) * 2, (q % 2 ? 1 : -1) * 7.6, 1.2)),
      pt(JKT.x - 7.2, 6.4, 0.8), pt(JKT.x - 6.2, 7.4, 0.8), ...[[-30, -7.4], [26, 7.6], [-58, 7.6], [52, -7.4]].map(([x, z]) => pt(JKT.x + x, z, 1.2))];
    for (const s of [-1, 1]) for (const e of [-1, 1]) RAMAI.area(scene, { x0: e < 0 ? JKT.x - 94 : JKT.x + 8.2, x1: e < 0 ? JKT.x - 8.2 : JKT.x + 94, z0: s > 0 ? 6.2 : -9.8, z1: s > 0 ? 9.8 : -6.2, y: 0.19, front: s > 0 ? '-z' : '+z', kit: 'jalanKota', seed: 130 + s * 2 + e, walk: [0.3, 0.62], avoid: keepJ, looks: looks.JKT });
    for (const s of [-1, 1]) for (const e of [-1, 1]) RAMAI.area(scene, { x0: s > 0 ? JKT.x + 6.2 : JKT.x - 9.8, x1: s > 0 ? JKT.x + 9.8 : JKT.x - 6.2, z0: e < 0 ? -94 : 10.2, z1: e < 0 ? -10.2 : 94, y: 0.19, front: s > 0 ? '-x' : '+x', kit: 'jalanKota', seed: 140 + s * 2 + e, walk: [0.3, 0.62], avoid: keepJ, looks: looks.JKT }); }
  const lampu = S.lampuModern(); lampu.rotation.y = -Math.PI / 2; lampu.position.set(JKT.x - 7.2, 0.18, 6.4); scene.add(lampu);
  // waiting vehicles at the stop line (eastbound), cross traffic moving along z
  const waitBikes = []; for (let k = 0; k < 14; k++) { const row = Math.floor(k / 4), col = k % 4, m = P.motor(['#c8323a', '#2a5ab8', '#2a2a30', '#e8e8ea', '#2fa86a'][k % 5]); m.rotation.y = Math.PI / 2 + (h1(k) - 0.5) * 0.2; m.position.set(JKT.x - 9.2 - row * 2.3 - h1(k * 3) * 0.4, 0.02, 0.9 + col * 1.25); scene.add(m); waitBikes.push(m); }
  const waitCars = []; for (let k = 0; k < 2; k++) { const c = Q.mobil(['#e8e8ea', '#2a2a30'][k]); c.position.set(JKT.x - 21 - k * 5.5, 0.02, 1.8); scene.add(c); waitCars.push(c); }
  const crossT = H.traffic(scene, [{ pts: [[JKT.x - 2.2, -120], [JKT.x - 2.2, 120]], n: 7 }, { pts: [[JKT.x + 2.4, 120], [JKT.x + 2.4, -120]], n: 6 }, { pts: [[JKT.x + 1.2, 120], [JKT.x + 1.2, -120]], n: 3, kind: 'mobil' }], () => 0.02, [looks.JKT[0], looks.JKT[1], looks.JKT[2], looks.JKT[4], looks.JKT[5]]);
  const westT = H.traffic(scene, [{ pts: [[JKT.x + 100, -2.8], [JKT.x - 100, -2.8]], n: 6 }, { pts: [[JKT.x + 100, -1.6], [JKT.x - 100, -1.6]], n: 2, kind: 'mobil' }], () => 0.02, [looks.JKT[5], looks.JKT[0], looks.JKT[3]]);

  // ================================================================ GREENWICH (x = −300): Royal Observatory gate (waktu-id)
  // Gate wall along x at z = −4 (24-h gate clock left of the gate, facing +z), observatory house + dome behind it,
  // a gravel forecourt (z −4…6) with benches + lamps, lawns and trees all round, London rooftops down the hill (+z).
  const OBS = { x: -300, z: 0 };
  const obsLamps = [];
  { const grass = ctex(128, 128, (c, W, Hh) => { c.fillStyle = '#5f8a3a'; c.fillRect(0, 0, W, Hh); for (let i = 0; i < 900; i++) { const t = h1(i * 5); c.fillStyle = `rgba(${t > 0.5 ? 120 : 40},${t > 0.5 ? 160 : 90},${t > 0.5 ? 70 : 30},.35)`; c.fillRect(h1(i * 7) * W, h1(i * 11) * Hh, 2, 4); } });
    grass.wrapS = grass.wrapT = THREE.RepeatWrapping; grass.repeat.set(60, 60);
    flat(200, 200, new THREE.MeshStandardMaterial({ map: grass, roughness: 1 }), OBS.x, OBS.z + 20, 0.02, -1);
    const grav = ctex(128, 128, (c, W, Hh) => { c.fillStyle = '#c8b898'; c.fillRect(0, 0, W, Hh); for (let i = 0; i < 1400; i++) { const t = h1(i * 3); c.fillStyle = `rgba(${t > 0.5 ? 240 : 120},${t > 0.5 ? 228 : 104},${t > 0.5 ? 200 : 80},.5)`; c.fillRect(h1(i * 7) * W, h1(i * 13) * Hh, 2, 2); } });
    grav.wrapS = grav.wrapT = THREE.RepeatWrapping; grav.repeat.set(40, 6);
    flat(80, 10.5, new THREE.MeshStandardMaterial({ map: grav, roughness: 1 }), OBS.x, OBS.z + 0.95, 0.03, -2);
    const g2 = grav.clone(); g2.needsUpdate = true; g2.repeat.set(2, 20); flat(4, 40, new THREE.MeshStandardMaterial({ map: g2, roughness: 1 }), OBS.x + 6, OBS.z + 26, 0.031, -3);
    const ob = WK.observatorium(); ob.position.set(OBS.x - 2, 0, OBS.z - 12); scene.add(ob); bake(ob);
    const brickW = MAT.brick(8, 1), cap = MAT.plaster('#e8dcc4', 4, 1);
    for (const [x0, x1] of [[-40, -9], [-3.6, -1.7], [1.7, 40]]) { const w = x1 - x0; box(w, 2.4, 0.5, brickW, OBS.x + (x0 + x1) / 2, 0, OBS.z - 4.25, scene); box(w + 0.1, 0.18, 0.62, cap, OBS.x + (x0 + x1) / 2, 2.4, OBS.z - 4.25, scene); }
    const j24 = WK.jam24(); j24.position.set(OBS.x - 6.3, 0, OBS.z - 3.9); scene.add(j24); bake(j24);
    for (const sx of [-1, 1]) box(0.7, 3.2, 0.8, MAT.brick(1, 2), OBS.x + sx * 1.95, 0, OBS.z - 4.25, scene);
    const gt = WK.gerbang(3.2); gt.position.set(OBS.x, 0, OBS.z - 4.3); scene.add(gt); bake(gt);
    // courtyard behind the wall: lawn + shrubs
    for (let k = 0; k < 14; k++) { const sh = P.semak(1.2 + h1(k) * 0.6, k + 40, ['#4f7a2a', '#5a8a30', '#3f6a24'][k % 3]); sh.position.set(OBS.x - 24 + k * 3.6, 0, OBS.z - 5.4 - h1(k * 3) * 1.4); scene.add(sh); bake(sh); }
    // forecourt dressing: benches, lamps, a sundial-ish plinth, flower beds
    for (let k = 0; k < 8; k++) { const x = OBS.x - 26 + k * 7.4; if (Math.abs(x - OBS.x) < 4) continue; const L = S.lampuGas(3.4); L.position.set(x, 0, OBS.z + 5.6); scene.add(L); obsLamps.push(L); gasLamps.push(L); }
    for (const [x, z, ry] of [[-14, -3.3, 0], [10, -3.3, 0], [-22, -3.3, 0], [18, -3.3, 0]]) { const b = Q.bangku(1.8); b.position.set(OBS.x + x, 0.03, OBS.z + z); b.rotation.y = ry; scene.add(b); bake(b); }
    for (let k = 0; k < 10; k++) { const pt0 = P.pot(k + 60, 1.1, ['#4f7f34', '#6a9a3a'][k % 2]); pt0.position.set(OBS.x - 30 + k * 6.6 + 1.2, 0.03, OBS.z - 3.6); scene.add(pt0); bake(pt0); }
    // trees: ring around the lawn + an avenue down the hill
    let tk = 0; for (let i = 0; i < 70; i++) { const x = OBS.x - 70 + h1(i * 3) * 140, z = OBS.z - 30 + h1(i * 7) * 110; if (z > -26 && z < 9 && Math.abs(x - OBS.x) < 40) continue; if (Math.abs(x - OBS.x - 6) < 4 && z > 8) continue;
      const t = P.pohon(1.1 + h1(i) * 0.7, 90 + i, ['#4f7a2a', '#5a8a34', '#3f6a24', '#6a8a3a'][i % 4]); t.position.set(x, 0, z); scene.add(t); bake(t); tk++; }
    for (let z = 12; z < 60; z += 7) for (const sx of [-1, 1]) { const t = P.pohon(1.3, 200 + z + sx, '#4f7a2a'); t.position.set(OBS.x + 6 + sx * 3.6, 0, OBS.z + z); scene.add(t); bake(t); }
    H.ground(scene, { x0: OBS.x - 60, x1: OBS.x + 60, z0: OBS.z - 30, z1: OBS.z + 70, groundY: G0, ok: (x, z) => !(z > -4.6 && z < 6.4 && Math.abs(x - OBS.x) < 40) && !(Math.abs(x - OBS.x - 6) < 2.2 && z > 6), n: 2600, seed: 31 });
    // London down the hill (+z) and behind the observatory (−z): rooftops, chimneys, spires
    const rb = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), MAT.color('#ffffff', 0.95), 260), dd = new THREE.Object3D(), c2 = new THREE.Color(); let nb2 = 0; const r2 = rng(808);
    for (let i = 0; i < 900 && nb2 < 260; i++) { const x = OBS.x + (r2() - 0.5) * 300, z = OBS.z + (r2() < 0.7 ? 70 + r2() * 120 : -40 - r2() * 80); const w = 6 + r2() * 9, d2 = 6 + r2() * 9, hh = 6 + r2() * 9;
      dd.position.set(x, hh / 2 - (z > 0 ? 3 : 0), z); dd.scale.set(w, hh, d2); dd.rotation.set(0, r2() < 0.5 ? 0 : Math.PI / 2, 0); dd.updateMatrix(); rb.setMatrixAt(nb2, dd.matrix); rb.setColorAt(nb2++, c2.set(BRICK[Math.floor(r2() * BRICK.length)]).multiplyScalar(0.85)); }
    rb.count = nb2; rb.instanceColor.needsUpdate = true; rb.castShadow = rb.receiveShadow = true; scene.add(rb);
    for (const [x, z, h] of [[-40, 120, 40], [30, 150, 46], [70, 100, 34], [-90, -70, 36]]) { const g = new THREE.Group(); box(6, h * 0.6, 6, MAT.plaster('#d8ccb0', 2, 4), 0, 0, 0, g); const sp = new THREE.Mesh(new THREE.ConeGeometry(3.6, h * 0.45, 4), MAT.color('#5a6266', 0.7)); sp.rotation.y = Math.PI / 4; sp.position.y = h * 0.6 + h * 0.22; g.add(sp); g.position.set(OBS.x + x, 0, OBS.z + z); scene.add(g); }
    const keepO = [...obsLamps.map((L) => pt(L.position.x, L.position.z, 0.45)), ...[-14, 10, -22, 18].map((x) => pt(OBS.x + x, OBS.z - 3.3, 1.2)), pt(OBS.x, OBS.z - 3, 2.4), pt(OBS.x - 6.3, OBS.z - 3.2, 3.0)];
    RAMAI.area(scene, { x0: OBS.x - 38, x1: OBS.x + 38, z0: OBS.z - 3.9, z1: OBS.z + 5.9, front: '+z', kit: 'taman', seed: 150, walk: [0.35, 0.7], avoid: keepO, looks: [...looks.GENT, ...looks.LADY, ...looks.KERJA], kids: looks.ANAK });
  }
  const obsBirds = P.burung(12, [OBS.x, 16, OBS.z - 6], 22, 9); scene.add(obsBirds);
  const fx = particles(scene, 6000);

  // night lights: a pool of warm point lights re-placed at the gas lamps nearest the focus
  const pool = []; for (let k = 0; k < 6; k++) { const l = new THREE.PointLight('#ffb860', 0, 16, 1.5); scene.add(l); pool.push(l); }

  // ------------------------------------------------------------- story state
  const st = { acts: [], grade: {}, focus: [0, 0, 30], time: 'day', era: '1868', traffic: true, halt: false, speed: 1, lanes: [true, true] };
  const actors = new Map(); const getActor = (id, h, res, step) => { if (!actors.has(id)) actors.set(id, charBillboard(scene, { height: h, res, light: 0.5, step })); return actors.get(id); };
  const { GENT, LADY, KERJA, ANAK, KIDS14, JKT: JL } = looks;
  const ext = (id, look, x, z, o = {}, h = 1.66, dir = null, y = 0.04) => ({ id, look, x, z, o, h, dir, y, res: 320, step: 12 });
  const presets = {
    jalan(lt, tg, o = {}) { // London pavements: walkers both ways, chatting pairs, newsboy, flower girl, crossing sweeper
      const a = [], cx = o.cx ?? 0, era14 = st.era === '1914', crowd = [...GENT, ...LADY, ...KERJA];
      for (let k = 0; k < (o.n ?? 16); k++) { const w = (tg * 0.013 * (1 + (k % 3) * 0.2) + k / 16) % 1, dir = k % 2 ? 1 : -1, s = k % 4 < 2 ? 1 : -1, x = cx - 40 + (dir > 0 ? w : 1 - w) * 80; if (s < 0 && Math.abs(x) < 8) continue;
        a.push(ext('pj' + k, era14 ? [...KIDS14, ...GENT][k % 7] : crowd[(k * 3) % crowd.length], x, s * (6.0 + (k % 3) * 0.75), { walk: true, expr: ['smile', 'calm', 'talk', 'smile'][k % 4], talk: k % 5 === 2 }, k % 7 === 6 ? 1.15 : 1.64, [dir, 0])); }
      for (let k = 0; k < 6; k++) { const s = k % 2 ? 1 : -1, x = cx - 26 + k * 10.5; if (s < 0 && Math.abs(x) < 9) continue; const z = s * 7.4;
        a.push(ext('ch' + k + 'a', crowd[(k * 5) % crowd.length], x - 0.45, z, { expr: 'talk', talk: true, armR: 1.1 + Math.sin(tg * 2 + k) * 0.3 }, 1.64, [1, -s * 0.3]), ext('ch' + k + 'b', crowd[(k * 5 + 4) % crowd.length], x + 0.45, z, { expr: k % 2 ? 'laugh' : 'smile' }, 1.6, [-1, -s * 0.3])); }
      if (!era14) { a.push(ext('newsboy', ANAK[0], cx + 12.5, 6.3, { expr: 'scream', talk: true, hold: 'paper', armR: 2.2 + Math.sin(tg * 5) * 0.2 }, 1.15, [0, -1]));
        a.push(ext('flower', ANAK[1], cx - 17.6, 7.0, { expr: 'smile', armR: 1.3 }, 1.2, [0, -1]));
        a.push(ext('sweep', KERJA[2], cx + 4.6 + Math.sin(tg * 0.5) * 1.5, 4.2, { expr: 'calm', armR: 1.0 + Math.sin(tg * 4) * 0.25 }, 1.6, [Math.cos(tg * 0.5), 0])); }
      // north pavements of Great George St
      for (let k = 0; k < 6; k++) { const w = (tg * 0.015 + k / 6) % 1, s = k % 2 ? 1 : -1, z = -12 - (k % 2 ? w : 1 - w) * 46; a.push(ext('gg' + k, crowd[(k * 7) % crowd.length], s * 8.6, z, { walk: true, expr: 'calm' }, 1.62, [0, k % 2 ? -1 : 1])); }
      return a;
    },
    nyebrang(lt, tg, o = {}) { // pedestrians trying to cross Bridge St in a panic between carriages
      const a = [], crowd = [...GENT, ...LADY]; for (let k = 0; k < (o.n ?? 5); k++) { const ph = (tg * 0.25 + k * 0.21) % 1, x = (o.cx ?? 0) - 9 + k * 4.2, z = 5 - ph * 10, run = Math.sin(ph * Math.PI * 6) > 0;
        a.push({ ...ext('ny' + k, crowd[(k * 3 + 1) % crowd.length], x, z, { walk: true, expr: run ? 'scream' : 'panic', armL: 2.4, armR: 2.2 }, 1.62, [0.2, -1]), res: 400, step: 0 }); }
      return a;
    },
    rel(lt, tg, o = {}) { // passengers on the platform, a porter, a guard
      const a = [], crowd = [...GENT, ...LADY, ...KERJA]; for (let k = 0; k < 12; k++) { const x = REL.x - 24 + k * 3.6 + h1(k) * 1.2, z = REL.z + 3.2 + (k % 3) * 0.7, walk = k % 4 === 0; if (o.clear && x > o.clear[0] && x < o.clear[1]) continue; a.push(ext('rl' + k, crowd[(k * 5) % crowd.length], walk ? x + Math.sin(tg * 0.4 + k) * 2 : x, z, { walk, expr: ['calm', 'smile', 'talk'][k % 3], talk: k % 3 === 2, hold: k % 5 === 1 ? 'paper' : undefined, armR: k % 5 === 1 ? 1.3 : 0.4 }, 1.64, [walk ? Math.cos(tg * 0.4 + k) : 0, walk ? 0 : -1], 0.92)); }
      return a;
    },
    obs(lt, tg, o = {}) { // Greenwich forecourt + lawn: strollers, a nanny with a pram, kids with a hoop, readers on benches, a dog walker
      const a = [], crowd = [...GENT, ...LADY, ...KERJA], X = OBS.x, Z = OBS.z;
      for (let k = 0; k < (o.n ?? 10); k++) { const w = (tg * 0.011 * (1 + (k % 3) * 0.2) + k / 10) % 1, dir = k % 2 ? 1 : -1, x = X - 34 + (dir > 0 ? w : 1 - w) * 68; if (Math.abs(x - X) < 3 && k % 2) continue;
        a.push(ext('ow' + k, crowd[(k * 5 + 2) % crowd.length], x, Z + 1.6 + (k % 3) * 1.1, { walk: true, expr: ['smile', 'calm', 'talk'][k % 3], talk: k % 4 === 1 }, 1.64, [dir, 0])); }
      [[-14, -3.0], [10, -3.0], [-22, -3.0], [18, -3.0]].forEach(([x, z], k) => a.push(ext('ob' + k, crowd[(k * 7 + 1) % crowd.length], X + x, Z + z, { expr: 'calm', anim: k % 2 ? 'read' : 'sitTalk', sit: true }, 1.6, [0, 1])));
      for (let k = 0; k < 3; k++) { const ph = tg * 0.9 + k * 2.1; a.push(ext('ok' + k, ANAK[k % 3], X + 14 + Math.sin(ph) * 3, Z + 12 + k * 2 + Math.cos(ph * 0.7) * 2, { walk: true, expr: 'laugh', anim: k === 1 ? 'skip' : 'run' }, 1.15, [Math.cos(ph), -Math.sin(ph * 0.7)])); }
      for (let k = 0; k < 6; k++) { const s = k % 2 ? 1 : -1; a.push(ext('ol' + k, crowd[(k * 3 + 4) % crowd.length], X - 16 + k * 7, Z + 10 + (k % 3) * 3, { expr: k % 2 ? 'laugh' : 'talk', talk: !(k % 2), anim: k % 3 === 0 ? 'sitFloor' : undefined }, 1.6, [s, 0.4])); }
      return a;
    },
    jkt(lt, tg, o = {}) { // riders waiting at the red light, vendors walking between them, pak ogah, people on the corners
      const a = []; waitBikes.forEach((m, k) => { if (o.skip && o.skip.includes(k)) return; a.push({ id: 'jb' + k, look: JL[k % JL.length], x: m.position.x - 0.15, z: m.position.z, y: 0.6, h: 1.5, o: { noLegs: true, expr: ['calm', 'sleepy', 'smile', 'talk'][k % 4], hold: k % 5 === 2 ? 'hp' : undefined, armR: k % 5 === 2 ? 1.5 : 0.9, armL: 0.9 }, dir: [1, 0], res: k < 4 ? 512 : 320, step: k < 4 ? 0 : 12 }); });
      for (let k = 0; k < 3; k++) { const ph = (tg * 0.05 + k / 3) % 1; a.push(ext('asg' + k, JL[(k + 2) % JL.length], JKT.x - 12 - ph * 10, 1.55 + k * 1.25 + 0.6, { walk: true, expr: 'smile', hold: k === 1 ? 'paper' : undefined, armR: 1.3 }, 1.55, [-1, 0], 0.02)); }
      for (let k = 0; k < 10; k++) { const s = k % 2 ? 1 : -1, w = (tg * 0.012 + k / 10) % 1, x = JKT.x - 60 + w * 110 * (k % 3 ? 1 : -1) + (k % 3 ? 0 : 110); if (Math.abs(x - JKT.x) < 9) continue; a.push(ext('jw' + k, JL[k % JL.length], x, s * 7.6, { walk: true, expr: ['smile', 'calm', 'talk'][k % 3] }, 1.6, [k % 3 ? 1 : -1, 0], 0.2)); }
      a.push(ext('ogah', { robe: '#e8c84a', outfit: 'tee', hat: 'worker', bottom: '#3a3a42', stubble: true }, JKT.x - 6.2, 7.4, { expr: 'smile', armR: 2.3 + Math.sin(tg * 4) * 0.3 }, 1.6, [0, -1], 0.2));
      return a;
    },
  };
  const api = {
    time(t) { st.time = t; }, era(e) { st.era = e; }, traffic(v) { st.traffic = v; }, halt(v) { st.halt = v; }, speed(k) { st.speed = k; }, focus(x, z, s = 30) { st.focus = [x, z, s]; },
    cam(cam, keys, lt) { camPath(cam, keys, lt); if (cam.position.y < 0.35) cam.position.y = 0.35; },
    preset(name, lt, tg, o) { st.acts.push(...presets[name](lt, tg, o)); },
    actor(id, look, x, z, o = {}, { h = 1.64, y = 0.04, res = 640, step = 0, dir = null } = {}) { st.acts.push({ id, look, x, z, y, o, h, res, step, dir }); },
    signal(o) { lampSig.userData.set(o); }, sigShow(v) { lampSig.visible = v; }, lanes(e = true, w = true) { st.lanes = [e, w]; }, sigKA(o) { sigKA.userData.set(o); }, lampu(o) { lampu.userData.set(o); },
    loco(x, moving = true, t = 0) { loco.position.x = x; loco.userData.tick(t, moving); st.loco = [x + loco.userData.chimney[0], loco.userData.chimney[1], REL.z, moving]; },
    REL, JKT, OBS, SIG: { x: 0, z: 0 }, looks,
  };
  const lampSig = S.sinyal(); lampSig.position.set(0, 0.02, 0); scene.add(lampSig);
  const camRight = new THREE.Vector3(), camFr = new THREE.Frustum(), frM = new THREE.Matrix4(), frP = new THREE.Vector3(), frS = new THREE.Sphere();
  const wrap = (v, a, b) => a + ((((v - a) % (b - a)) + (b - a)) % (b - a));
  return {
    api, state: st,
    begin() { st.acts = []; st.focus = [0, 0, 30]; st.time = 'day'; st.era = '1868'; st.traffic = true; st.halt = false; st.speed = 1; st.loco = null; st.lanes = [true, true]; lampSig.visible = true; lampSig.userData.set({ arm: 0 }); sigKA.userData.set({}); lampu.userData.set({ r: 1, n: 90 }); loco.position.x = REL.x - 30; },
    end(tg, cam) {
      const night = st.time === 'night', e14 = st.era === '1914';
      scene.background = night ? nightSky : daySky; scene.environment = night ? nightSky : daySky; scene.environmentIntensity = night ? 0.3 : 0.45;
      sun.color.set(night ? '#8aa4f0' : '#ffd8a0'); sun.intensity = night ? 1.1 : 3.2;
      hemi.color.set(night ? '#4a5aa0' : '#d6e6ff'); hemi.groundColor.set(night ? '#2a2018' : '#7a6a58'); hemi.intensity = night ? 0.85 : 0.7;
      scene.fog.color.set(night ? '#1e2444' : (e14 ? '#dcd8cc' : '#d8cdb8')); scene.fog.near = night ? 30 : 50; scene.fog.far = night ? 170 : 260;
      lampGlassMat.emissiveIntensity = night ? 3.2 : 0.25; S.facadeAll().forEach((m) => { m.emissiveIntensity = night ? 1.1 : 0; }); fac.forEach((f) => { f.userData.shopGlass && (f.userData.shopGlass.material.emissiveIntensity = night ? 0.9 : 0); }); parlClock.emissiveIntensity = night ? 1.4 : 0;
      parl.visible = !e14;
      const [fcx, fcz, fs] = st.focus; sun.target.position.set(fcx, 0, fcz); sun.position.set(fcx + (night ? 12 : -14), 22, fcz + 10); Object.assign(sun.shadow.camera, { left: -fs, right: fs, top: fs, bottom: -fs }); sun.shadow.camera.updateProjectionMatrix();
      // warm light pools at the nearest gas lamps
      const near = night ? gasLamps.map((L) => [L, (L.position.x - fcx) ** 2 + (L.position.z - fcz) ** 2]).sort((a, b) => a[1] - b[1]).slice(0, pool.length) : [];
      pool.forEach((l, k) => { const n = near[k]; l.intensity = n ? 22 : 0; if (n) l.position.set(n[0].position.x, 3.7, n[0].position.z); });
      pigeons.visible = !night; pigeons.userData.tick(tg); obsBirds.visible = !night; obsBirds.userData.tick(tg); dogs.forEach((c, k) => c.userData.tick && c.userData.tick(tg + k));
      // carriages / cars
      const sp = st.speed;
      for (const v of veh) { const on = st.traffic && v.era === st.era && !(v.cross && (st.halt || e14)) && (v.cross || st.lanes[v.dir > 0 ? 0 : 1]); v.o.visible = on; if (!on) continue;
        // position as a pure function of time, so the corridor can test the whole scene: a carriage that would cross
        // between the lens and the subject at ANY moment of the shot stays off for the whole shot (no surprise crossing, no pop)
        const vp = (t) => v.cross ? [v.lane, wrap(v.dir * t * 3.2 * sp + v.k * 32 + (v.dir > 0 ? 0 : 16), -72, -9)] : st.halt ? [v.dir > 0 ? -6 - v.k * 7.5 : 6 + v.k * 7.5, v.lane] : [wrap(v.dir * t * (v.kind === 'oto' ? 5.5 : v.kind === 'bus' ? 3.6 : 4.6) * sp + v.k * 34 + (v.dir > 0 ? 0 : 17), -100, 100), v.lane];
        const corr = cam.userData.corridor; if (corr && blockAny(corr, vp, v.kind === 'bus' ? 2.2 : 1.6) > 0.25) { v.o.visible = false; continue; }
        const moving = !(st.halt && !v.cross), [px, pz] = vp(tg);
        v.o.position.set(px, 0.02, pz); v.o.rotation.y = v.cross ? (v.dir > 0 ? -Math.PI / 2 : Math.PI / 2) : v.dir > 0 ? 0 : Math.PI;
        v.o.userData.tick(tg * sp, moving);
        const c = Math.cos(v.o.rotation.y), s = -Math.sin(v.o.rotation.y), dx = c, dz = s;
        const seat = (lx, ly, lz, look, id, o = {}) => st.acts.push({ id, look, x: v.o.position.x + lx * c - lz * s, z: v.o.position.z + lx * s + lz * c, y: ly - 0.85, h: 1.5, o: { noLegs: true, expr: 'calm', armL: 0.9, armR: 0.9, ...o }, dir: [dx, dz], res: 288, step: 12 });
        const lk = looks.KUSIR[v.k % 2], exprK = sp > 1.4 ? 'laugh' : 'calm';
        if (v.kind === 'cab') seat(-1.2, 2.45, 0, lk, v.id + 'd', { expr: exprK, armR: sp > 1.4 ? 2.4 : 1.2 });
        else if (v.kind === 'bus') { seat(1.5, 2.6, 0, lk, v.id + 'd', { expr: exprK }); seat(-1.0, 2.85, 0, [...GENT, ...LADY][v.k % 9], v.id + 'p1', { expr: 'talk' }); seat(0.2, 2.85, 0, [...GENT, ...LADY][(v.k + 3) % 9], v.id + 'p2', { expr: 'smile' }); }
        else seat(-0.1, 1.45, 0.3, KIDS14[v.k % 3], v.id + 'd', { expr: 'smile' });
      }
      // Jakarta traffic
      crossT.setVisible(true); crossT.tick(tg, st.acts, cam); westT.setVisible(true); westT.tick(tg, st.acts, cam);
      loco.userData.tick(tg, !!(st.loco && st.loco[3]));
      fx.begin();
      if (!night) for (const [x, y, z] of smokeAt) for (let q = 0; q < 6; q++) { const a2 = (tg * 0.12 + q / 6 + h1(x)) % 1; fx.put(x + a2 * 3, y + a2 * 6, z + a2 * 1.5, 1.2 + a2 * 3, 0.32 * (1 - a2), '#8a8478'); }
      else for (const [x, y, z] of smokeAt) for (let q = 0; q < 3; q++) { const a2 = (tg * 0.12 + q / 3 + h1(x)) % 1; fx.put(x + a2 * 3, y + a2 * 6, z + a2 * 1.5, 1.2 + a2 * 3, 0.12 * (1 - a2), '#6a7090'); }
      if (st.loco) { const [lx, ly, lz] = st.loco; for (let q = 0; q < 70; q++) { const a2 = (tg * 0.9 + q / 70) % 1; fx.put(lx - a2 * 4 * (st.loco[3] ? 1 : 0.2) + (h1(q) - 0.5) * a2, ly + a2 * 4, lz + (h1(q * 3) - 0.5) * a2 * 2, 0.5 + a2 * 2.4, 0.6 * (1 - a2), night ? '#9aa0b8' : '#f2f0ea'); } }
      if (st.traffic && !st.halt && !night && st.era === '1868') for (let q = 0; q < 120; q++) { const a2 = (tg * 0.6 + q / 120) % 1; fx.put(wrap(h1(q) * 200 + tg * 4 * sp, -100, 100), 0.15 + a2 * 1.0, (q % 2 ? 2.7 : -2.7) + (h1(q * 3) - 0.5) * 2, 0.5 + a2 * 1.4, 0.16 * (1 - a2) * Math.min(1.6, sp), '#c8b898'); }
      if (!night) for (let q = 0; q < 24; q++) { const a2 = (tg * 0.8 + q / 24) % 1; fx.put(JKT.x - 30 + (q % 12) * 2.4 - a2 * 2, 0.3 + a2 * 0.6, 0.9 + (q % 4) * 1.25, 0.3 + a2, 0.14 * (1 - a2), '#b8b8bc'); }   // exhaust
      fx.end();
      const used = new Set(); cam.updateMatrixWorld(); camFr.setFromProjectionMatrix(frM.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse));
      for (const a of st.acts) {
        frP.set(a.x, (a.y ?? 0) + 0.9, a.z); if (!camFr.intersectsSphere(frS.set(frP, 1.6))) continue;
        if ((a.res ?? 320) <= 400 && lensBlock(cam, a.x, a.y ?? 0, a.z)) continue;
        const bb = getActor(a.id, a.h, a.res || 288, a.step ?? 12); used.add(a.id);
        let fo = {}; if (a.dir) { const dl = Math.hypot(a.dir[0], a.dir[1]) || 1, dx = a.dir[0] / dl, dz = a.dir[1] / dl, cx = cam.position.x - a.x, cz = cam.position.z - a.z, cl = Math.hypot(cx, cz) || 1, toward = (dx * cx + dz * cz) / cl; camRight.set(1, 0, 0).applyQuaternion(cam.quaternion); const side = dx * camRight.x + dz * camRight.z; fo = toward < -0.25 ? { back: true, flip: side < 0, look: 0 } : { look: Math.max(-1, Math.min(1, side * 1.4)) }; }
        bb.mesh.castShadow = true; bb.place(a.x, a.y ?? 0.04, a.z); bb.show(true); bb.face(cam); bb.update(tg, { ...a.look, ...a.o, ...fo, t: tg, seed: KIT_idSeed(a.id) });
      }
      for (const [id, bb] of actors) if (!used.has(id)) bb.show(false);
      st.grade = night ? { sat: 1.2, warm: 0.02, vig: 0.38, grain: 0.02, lift: 0.03 } : e14 ? { sat: 1.15, warm: 0.1, vig: 0.3, grain: 0.015, lift: 0 } : { sat: 1.25, warm: 0.1, vig: 0.3, grain: 0.015, lift: 0 };
    },
  };
}
