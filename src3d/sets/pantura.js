// src3d/sets/pantura.js — the Jepara–Kudus road (Central Java, 2016) for "Om Telolet Om", reusable for any Pantura story.
// World (metres): the highway runs along x at z = 0 (lanes: near lane centre z = +1.9, far lane z = −1.9; asphalt |z| < 4).
// Gravel shoulders 4 < |z| < 6.4 where the kids stand; roadside life on both sides: warungs, shop-houses, a mosque, poles,
// banners; sawah + coconut palms + a town (kota.js) behind; Mount Muria to the north. Traffic (motors/cars) uses the far
// lane only, so story buses own the near lane. Extra zones on the same road:
//   KONSER = (0, 0, 260)  a festival field at night: stage (T.panggung), crowd, lights       (st.time = 'night')
//   TOL    = (−260, 0, 0) a toll gate across the road (T.gerbangTol)
//   UJI    = (200, 0, 0)  bus inspection bay beside the road (T.papanUji)
// Presets: bocah (kids on a shoulder with paper signs; o.hype = jumping + screaming), warga (roadside life), penonton
// (festival crowd), tol (kids running toward the toll gate), petugas (inspectors). st.time 'day' | 'night'.
import * as THREE from 'three';
import { rng, MAT, box, cyl, mbox, sky, skyNight, daylight, charBillboard, camPath, particles, bake } from '../kit.js';
import * as P from '../props.js';
import * as Q from '../props2.js';
import * as KOTA from '../kota.js';
import * as H from '../hidup.js';
import * as L5 from '../lima.js';
import * as T from '../telolet.js';

const h1 = (n) => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
const ctex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
export const looks = {
  K: [{ robe: '#e8823a', outfit: 'tee', hair: 'tuft', bottom: '#3a4a6a' }, { robe: '#e84a6a', outfit: 'dress', hair: 'bob', hairColor: '#2a2022' }, { robe: '#3a8ae8', outfit: 'tee', hair: 'mop', bottom: '#2f2f38' }, { robe: '#f2d24a', outfit: 'tee', hair: 'tuft', bottom: '#3a3a42' },
    { robe: '#2fa86a', outfit: 'tee', hat: 'peci', bottom: '#2a2a30' }, { robe: '#f2f0e8', outfit: 'tee', hair: 'mop', bottom: '#c8323a' }, { robe: '#8a5ac8', outfit: 'dress', hat: 'kerudung', hatColor: '#f2e8d8' }, { robe: '#c8323a', outfit: 'tee', hair: 'tuft', bottom: '#2a3a5a' }],
  M: [{ robe: '#f2f0e8', outfit: 'tee', hair: 'side', hairColor: '#2a2022', bottom: '#3a3a42', stubble: true }, { robe: '#3a6ab8', outfit: 'shirt', hat: 'peci', bottom: '#2a2a30' }, { robe: '#c8823a', outfit: 'tee', hair: 'mop', bottom: '#3a4a5a' }, { robe: '#5a7a4a', outfit: 'shirt', hair: 'slick', bottom: '#2a2a30', glasses: true }],
  W: [{ robe: '#c83a6a', outfit: 'dress', hat: 'kerudung', hatColor: '#f2e8d8' }, { robe: '#e8b84a', outfit: 'dress', hair: 'bun', hairColor: '#2a2022' }, { robe: '#3a8ae8', outfit: 'dress', hat: 'kerudung', hatColor: '#e8a0b8' }],
  SUPIR: { robe: '#f4f4f0', outfit: 'shirt', hair: 'slick', hairColor: '#1a1418', bottom: '#2a2a30', stubble: true },
  DJ: [{ robe: '#1a1a22', outfit: 'tee', hair: 'slick', hairColor: '#1a1418', glasses: true, phones: true, phonesCol: '#e8323a', bottom: '#2a2a30' }, { robe: '#f4f4f0', outfit: 'tee', hair: 'slick', hairColor: '#e8c84a', glasses: true, phones: true, phonesCol: '#2a8ae8', bottom: '#1a1a22' }, { robe: '#3a3ae8', outfit: 'tee', hair: 'mop', hairColor: '#1a1418', glasses: true, phones: true, phonesCol: '#f2d24a', bottom: '#1a1a22' }, { robe: '#e86ad0', outfit: 'tee', hair: 'side', hairColor: '#4a2a1a', glasses: true, phones: true, phonesCol: '#7ae582', bottom: '#1a1a22' }],
  DISHUB: { robe: '#2a4a8a', outfit: 'shirt', hair: 'side', hairColor: '#1a1418', bottom: '#2a2a30' },
  
};
export const SIGNS = ['OM TELOLET OM', 'OM TELOLET|OM!!', 'TELOLET|PLIS OM', 'OM TELOLET OM', 'TELOLET|DONG OM', 'OM TELOLET OM'];

const KIT_idSeed = (id) => { let h = 7; for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) % 9973; return h; }; // distinct seed per actor id (per-character takes/idle)

export function build(scene) {
  const r = rng(31);
  const daySky = sky(scene, { top: '#3f92dc', mid: '#a6d4f2', bot: '#f6e2c0', seed: 21 }), nightSky = skyNight(11);
  scene.fog = new THREE.Fog('#e8dcc4', 60, 320);
  const sun = daylight(scene, { dir: [-14, 20, 10], k: 3.4, size: 30, target: [0, 0, 0], color: '#ffd59a', hemi: ['#cfe6ff', '#8a6a48', 0.65], map: 2048 }); sun.shadow.camera.far = 140; sun.shadow.camera.updateProjectionMatrix();
  const hemi = scene.children.find((o) => o.isHemisphereLight);
  const G0 = () => 0;
  // ---- ground, highway, shoulders, markings
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(900, 900), MAT.ground(180, 180)); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);
  const asph = ctex(256, 256, (c, W, Hh) => { c.fillStyle = '#505054'; c.fillRect(0, 0, W, Hh); for (let i = 0; i < 3500; i++) { c.fillStyle = `rgba(${h1(i * 3) > 0.5 ? 255 : 0},${h1(i * 3) > 0.5 ? 255 : 0},${h1(i * 3) > 0.5 ? 255 : 0},${0.03 + h1(i) * 0.06})`; c.fillRect(h1(i * 7) * W, h1(i * 11) * Hh, 2, 2); } for (let k = 0; k < 6; k++) { c.fillStyle = 'rgba(20,20,24,.18)'; c.beginPath(); c.ellipse(h1(k * 5) * W, h1(k * 9) * Hh, 20 + h1(k) * 30, 8, h1(k * 2), 0, 7); c.fill(); } });
  asph.wrapS = asph.wrapT = THREE.RepeatWrapping; asph.repeat.set(110, 2);
  const road = new THREE.Mesh(new THREE.PlaneGeometry(860, 8), new THREE.MeshStandardMaterial({ map: asph, roughness: 0.92 })); road.rotation.x = -Math.PI / 2; road.position.set(0, 0.02, 0); road.receiveShadow = true; scene.add(road);
  { const lm = MAT.color('#f2f0e6', 0.6), dash = new THREE.InstancedMesh(new THREE.PlaneGeometry(3, 0.15), lm, 150), d = new THREE.Object3D(); let n = 0; for (let x = -428; x < 428 && n < 150; x += 5.8, n++) { d.position.set(x, 0.03, 0); d.rotation.set(-Math.PI / 2, 0, 0); d.updateMatrix(); dash.setMatrixAt(n, d.matrix); } dash.count = n; scene.add(dash);
    for (const z of [-3.75, 3.75]) { const e = new THREE.Mesh(new THREE.PlaneGeometry(860, 0.14), lm); e.rotation.x = -Math.PI / 2; e.position.set(0, 0.03, z); scene.add(e); } }
  const grav = ctex(128, 128, (c, W, Hh) => { c.fillStyle = '#a8946e'; c.fillRect(0, 0, W, Hh); for (let i = 0; i < 1400; i++) { c.fillStyle = ['#8a7a5a', '#c8b48a', '#6a5e48', '#b8a47e'][i % 4]; c.fillRect(h1(i * 3) * W, h1(i * 5) * Hh, 2 + h1(i) * 2, 2); } }); grav.wrapS = grav.wrapT = THREE.RepeatWrapping; grav.repeat.set(300, 1);
  for (const z of [-5.2, 5.2]) { const s = new THREE.Mesh(new THREE.PlaneGeometry(860, 2.4), new THREE.MeshStandardMaterial({ map: grav, roughness: 1, polygonOffset: true, polygonOffsetFactor: -1 })); s.rotation.x = -Math.PI / 2; s.position.set(0, 0.025, z); s.receiveShadow = true; scene.add(s); }
  // ---- roadside strip near the camera action (x −70..70) both sides: warungs, shop-houses, mosque, poles, banners
  const walls = ['#e7dcc0', '#cfe3d4', '#f0d9b8', '#d6e2ee', '#efe4d0', '#e8cfc8', '#dfe6c8', '#f2e4b8'];
  const houses = []; let i = 0;
  for (const side of [-1, 1]) for (let x = -66; x < 70; x += 8.2 + (i % 3) * 0.6) {
    if (side < 0 && Math.abs(x - 14) < 6) { i++; continue; }   // gap for the mosque (north side)
    const w = 6.2 + (i % 3) * 0.5, d = 5.4, td = 1.8;
    const hs = P.rumah({ w, d, h: 2.9, td, teras: td, wall: walls[i % walls.length], trim: ['#6a4428', '#2f5a6a', '#7a3a2a', '#3a5a3a'][i % 4], curtain: ['#c85a5a', '#d8a03a', '#4a8ac8', '#7a5aa8'][i % 4], seed: i + 7, no: 10 + i, rise: 1.6 });
    hs.rotation.y = side > 0 ? Math.PI : 0; hs.position.set(x, 0, side * (7.6 + d / 2 + td)); scene.add(hs); bake(hs); houses.push({ x, side, w }); i++;
  }
  // mosque on the north side
  { const g = new THREE.Group(); const b = mbox(9, 4.2, 8, MAT.plaster('#f2f0e8', 2, 2), 2); b.position.set(0, 2.1, 0); g.add(b); box(9.6, 0.3, 8.6, MAT.color('#2a8a5a', 0.6), 0, 4.2, 0, g);
    const dome = new THREE.Mesh(new THREE.SphereGeometry(2.6, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), MAT.color('#2a8a5a', 0.4, 0.3)); dome.position.y = 4.5; g.add(dome); cyl(0.06, 0.06, 1.2, MAT.color('#d8b048', 0.3, 0.8), 0, 7.1, 0, g, 6);
    const mn = cyl(0.55, 0.65, 12, MAT.plaster('#f2f0e8', 1, 3), 5.6, 0, -2.6, g, 12); const mt = new THREE.Mesh(new THREE.ConeGeometry(0.8, 1.6, 12), MAT.color('#2a8a5a', 0.4)); mt.position.set(5.6, 12.8, -2.6); g.add(mt);
    for (const x of [-3, 0, 3]) { const w = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 2.0), MAT.color('#3a5a6a', 0.2, 0.3)); w.position.set(x, 1.8, 4.01); g.add(w); }
    g.position.set(14, 0, -14); scene.add(g); bake(g); }
  const life = new THREE.Group(); scene.add(life);
  houses.forEach((h, k) => { const s = h.side, zf = s * 7.2;
    if (k % 3 === 0) { const wr = P.warung(k + 2); wr.rotation.y = s > 0 ? Math.PI : 0; wr.position.set(h.x - 1.2, 0, zf); life.add(wr); }
    else if (k % 3 === 1) { const t = Q.tenda(['#e8323a', '#2a8ae8', '#f2b632'][k % 3], '#f2f0e8', k); t.position.set(h.x, 0, s * 7.4); life.add(t); const kr = Q.krat(4, k); kr.position.set(h.x + 1.2, 0, s * 7.0); life.add(kr); }
    else { const gb = Q.gerobak(['#2f8ab8', '#c8323a', '#2fa86a'][k % 3], ['BAKSO', 'ES DAWET', 'MIE AYAM'][k % 3]); gb.rotation.y = s > 0 ? Math.PI / 2 : -Math.PI / 2; gb.position.set(h.x + 0.6, 0, s * 7.0); life.add(gb); }
    if (k % 2 === 0) { const m = P.motor(['#c8323a', '#2a5ab8', '#2a2a30', '#e8e8ea'][k % 4]); m.rotation.y = Math.PI / 2 + (k % 4 ? 0.2 : -0.2); m.position.set(h.x + 2.6, 0, s * 8.4); life.add(m); }
    for (let q = 0; q < 2; q++) { const p = P.pot(k * 2 + q, 0.9 + (q % 2) * 0.3); p.position.set(h.x - 2.4 + q * 0.6, 0.25, s * 8.6); life.add(p); }
    if (k % 4 === 1) { const bk = Q.bangku(1.8); bk.rotation.y = s > 0 ? Math.PI : 0; bk.position.set(h.x - 0.4, 0, s * 8.0); life.add(bk); }
  });
  // banners / shop signs facing the road
  const signTxt = ['WARUNG MAKAN BU SRI', 'TAMBAL BAN 24 JAM', 'SOTO KUDUS', 'PULSA · KUOTA', 'UKIR JEPARA', 'ES DAWET AYU', 'BENGKEL MOTOR', 'TOKO KELONTONG'];
  houses.forEach((h, k) => { if (k % 2) return; const t = signTxt[k % signTxt.length], sg = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 0.6), new THREE.MeshStandardMaterial({ map: L5.board(t, { w: 512, h: 96, bg: ['#f2d24a', '#e8323a', '#2a8ae8', '#f4f2ea'][k % 4], fg: k % 4 === 3 ? '#2a2a30' : k % 4 === 0 ? '#2a2a30' : '#ffffff', font: 'bold 44px Arial', border: false }), roughness: 0.7 }));
    sg.position.set(h.x, 3.5, h.side * 7.5); sg.rotation.y = h.side > 0 ? Math.PI : 0; life.add(sg); });
  life.children.forEach((o) => bake(o));
  // poles + cables along both verges, string of bunting (umbul-umbul) on the south side
  const poles = { n: [], s: [] }; for (let x = -70; x < 72; x += 12) for (const [s, arr] of [[-1, poles.n], [1, poles.s]]) { const p = P.tiang(7.5); p.position.set(x + (s > 0 ? 5 : 0), 0, s * 6.7); scene.add(p); arr.push(p); }
  for (const arr of [poles.n, poles.s]) for (let k = 0; k < arr.length - 1; k++) for (let j = 0; j < 4; j++) { const a = arr[k].userData.tops[j].clone().add(arr[k].position), b = arr[k + 1].userData.tops[j].clone().add(arr[k + 1].position); scene.add(P.kabel(a, b, 0.5 + j * 0.08)); }
  { const flags = new THREE.Group(); for (let x = -40; x < 40; x += 0.6) { const f = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.32, 3), MAT.color(['#e8323a', '#f4f4f0', '#f2d24a', '#2a8ae8'][Math.round(x / 0.6 + 100) % 4], 0.7)); f.rotation.x = Math.PI; f.position.set(x, 4.6 - Math.sin(((x + 40) % 12) / 12 * Math.PI) * 0.5, 6.7); flags.add(f); } scene.add(flags); bake(flags); }
  // umbul-umbul (tall bent bamboo flags) along the north verge
  for (let x = -60; x < 60; x += 9) { const g = new THREE.Group(); const pole = cyl(0.05, 0.04, 7, MAT.color('#c9a462', 0.7), 0, 0, 0, g, 6); const fl = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 3.2), MAT.color(['#e8323a', '#f2d24a', '#2fa86a'][Math.abs(x / 9 | 0) % 3], 0.7)); fl.material.side = THREE.DoubleSide; fl.position.set(0.28, 5.2, 0); g.add(fl); g.position.set(x + 3, 0, -6.2); scene.add(g); }
  // greenery: palms + trees behind the strips, sawah beyond
  for (let k = 0; k < 22; k++) { const s = k % 2 ? 1 : -1; const kl = P.kelapa(7 + h1(k) * 3, k + 1, (h1(k * 2) - 0.5) * 1.2); kl.position.set(-75 + k * 7 + h1(k * 3) * 3, 0, s * (19 + h1(k * 5) * 6)); scene.add(kl); }
  for (let k = 0; k < 16; k++) { const s = k % 2 ? 1 : -1; const t = P.pohon(1.1 + h1(k * 5) * 0.5, k + 3, ['#5f8a34', '#4f7f2e', '#6a9a3a'][k % 3]); t.position.set(-70 + k * 9, 0, s * (17 + h1(k) * 3)); scene.add(t); }
  for (let k = 0; k < 18; k++) { const b = P.pisang(2.8 + h1(k) * 0.8, k); b.position.set(-68 + k * 8 + h1(k * 7) * 2, 0, (k % 2 ? 1 : -1) * (15 + h1(k * 3) * 1.5)); scene.add(b); }
  { const saw = ctex(256, 256, (c, W, Hh) => { c.fillStyle = '#7ab83a'; c.fillRect(0, 0, W, Hh); for (let y = 0; y < Hh; y += 6) { c.fillStyle = y % 12 ? '#86c444' : '#6aa832'; c.fillRect(0, y, W, 3); } c.fillStyle = '#8a7a4a'; c.fillRect(0, 0, W, 4); c.fillRect(0, 0, 4, Hh); }); saw.wrapS = saw.wrapT = THREE.RepeatWrapping; saw.repeat.set(40, 8);
    for (const z of [-60, 60]) { const s = new THREE.Mesh(new THREE.PlaneGeometry(400, 70), new THREE.MeshStandardMaterial({ map: saw, roughness: 0.95 })); s.rotation.x = -Math.PI / 2; s.position.set(0, 0.03, z); s.receiveShadow = true; scene.add(s); } }
  H.ground(scene, { x0: -70, x1: 70, z0: -20, z1: 20, groundY: G0, ok: (x, z) => Math.abs(z) > 6.6 && !houses.some((h) => Math.abs(h.x - x) < 3.6 && Math.abs(Math.abs(z) - 11) < 3.4), n: 2600, seed: 9 });
  // town around + Mount Muria
  for (const [x0, x1, z0, z1, sd] of [[-200, 200, -200, -96, 71], [-200, 200, 96, 200, 73], [-200, -72, -90, -24, 75], [72, 200, -90, -24, 77], [-200, -72, 24, 90, 79], [72, 200, 24, 90, 81]]) { const t = KOTA.layout({ x0, x1, z0, z1, groundY: G0, ok: (x, z) => !(Math.abs(x) < 40 && z > 220), seed: sd, block: 22, density: 0.8 }); KOTA.houses(scene, t.houses); KOTA.trees(scene, t.trees); KOTA.palms(scene, t.palms || []); }
  { const m = Q.gunung(190, 130, '#5f7f4a', 4); m.position.set(-40, -2, -560); scene.add(m); const m2 = Q.gunung(120, 70, '#6a8a5a', 6); m2.position.set(180, -2, -480); scene.add(m2); }
  // ---- zones
  const KONSER = { x: 0, z: 260 }, TOL = { x: -260, z: 0 }, UJI = { x: 200, z: 0 };
  { const g = T.panggung('OM TELOLET OM'); g.position.set(KONSER.x, 0, KONSER.z - 14); scene.add(g); scene.userData.stage = g;
    const field = new THREE.Mesh(new THREE.PlaneGeometry(80, 60), MAT.color('#3a5a2a', 0.95)); field.rotation.x = -Math.PI / 2; field.position.set(KONSER.x, 0.035, KONSER.z); field.receiveShadow = true; scene.add(field);
    for (const x of [-18, 18]) { const tw = new THREE.Group(); for (const s of [-1, 1]) cyl(0.1, 0.1, 9, MAT.color('#b8bcc4', 0.3, 0.8), s * 0.6, 0, 0, tw, 6); const lb = new THREE.Mesh(new THREE.SphereGeometry(0.5, 10, 8), MAT.glow('#fff4d8', 3)); lb.position.y = 9.2; tw.add(lb); tw.position.set(KONSER.x + x, 0, KONSER.z + 8); scene.add(tw); } }
  const stageLights = []; for (let k = 0; k < 4; k++) { const L = new THREE.PointLight(['#ff4ad0', '#4ac8ff', '#ffd23f', '#7aff6a'][k], 0, 40, 1.4); L.position.set(KONSER.x - 6 + k * 4, 9, KONSER.z - 10); scene.add(L); stageLights.push(L); }
  { const g = T.gerbangTol(); g.rotation.y = Math.PI / 2; g.position.set(TOL.x, 0, TOL.z); scene.add(g); bake(g); }
  { const g = T.papanUji(); g.position.set(UJI.x, 0, UJI.z + 11); g.rotation.y = Math.PI; scene.add(g); const pk = new THREE.Mesh(new THREE.PlaneGeometry(26, 12), MAT.plaster('#c8c4b8', 6, 3)); pk.rotation.x = -Math.PI / 2; pk.position.set(UJI.x, 0.03, UJI.z + 12); pk.receiveShadow = true; scene.add(pk); const hall = mbox(20, 6, 8, MAT.plaster('#e8e4da', 4, 2), 2); hall.position.set(UJI.x, 3, UJI.z + 22); scene.add(hall); box(21, 0.4, 9, MAT.color('#1a4a8a', 0.5), UJI.x, 6, UJI.z + 22, scene); }
  // animals, birds, traffic on the far lane
  const birds = P.burung(14, [0, 24, -10], 34, 9); scene.add(birds);
  const hens = []; for (let k = 0; k < 8; k++) { const a = P.ayam(['#f2ebe0', '#a85a2a', '#2a2a30'][k % 3], k); a.position.set(-30 + k * 8 + h1(k) * 2, 0.02, (k % 2 ? 1 : -1) * (6.6 + h1(k * 3) * 0.8)); a.rotation.y = k; scene.add(a); hens.push(a); }
  const cats = []; for (let k = 0; k < 3; k++) { const c = H.kucing(['#e8a03a', '#2a2a30', '#f2ebe0'][k]); c.position.set(-12 + k * 14, 0.02, (k % 2 ? -1 : 1) * 8.4); c.rotation.y = k * 1.3; scene.add(c); cats.push(c); }
  const goats = []; for (let k = 0; k < 2; k++) { const g = H.kambing(['#f2ebe0', '#5a4a3a'][k]); g.position.set(22 + k * 3, 0.02, 17 + k); g.rotation.y = 1 + k; scene.add(g); goats.push(g); }
  const traf = H.traffic(scene, [{ pts: [[-300, -1.4], [300, -1.4]], n: 9 }, { pts: [[300, -2.6], [-300, -2.6]], n: 8 }, { pts: [[300, -2.0], [-300, -2.0]], n: 4, kind: 'mobil' }], G0, [looks.M[0], looks.M[1], looks.W[0], looks.M[2], looks.W[2]]);
  const fx = particles(scene, 5000);

  // ------------------------------------------------------------- story state
  const st = { acts: [], grade: {}, focus: [0, 0, 30], time: 'day', dust: [], traffic: true };
  const actors = new Map(); const getActor = (id, h, res, step) => { if (!actors.has(id)) actors.set(id, charBillboard(scene, { height: h, res, light: 0.5, step })); return actors.get(id); };
  const { K, M, W: Wn, DJ, DISHUB } = looks;
  const ext = (id, look, x, z, o = {}, h = 1.62, dir = null, y = 0.02) => ({ id, look, x, z, o, h, dir, y });
  const presets = {
    bocah(lt, tg, o = {}) { // kids lined up on a shoulder holding paper signs; o.side ±1 (1 = south), o.x0/x1, o.hype → jump + scream
      const a = [], s = o.side ?? 1, n = o.n ?? 9, cx = o.cx ?? 0, gap = o.gap ?? 1.05;   // k = 0 in the centre, then alternating outwards
      for (let k = 0; k < n; k++) { const x = cx + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * gap + (h1(k * 3) - 0.5) * 0.3, z = s * (4.55 + (k % 3) * 0.5 + (k === 0 ? -0.1 : 0)), hy = o.hype ? Math.max(0, Math.sin(tg * 9 + k * 1.7)) * 0.22 : 0;
        const sign = !(o.noSign || []).includes(k) && k % 4 !== 3, phone = k % 4 === 3;
        a.push({ ...ext((o.pre || 'bc') + k, K[(k + (o.lookOff || 0)) % K.length], x, z, { expr: o.hype ? ['laugh', 'scream', 'laugh', 'laugh'][k % 4] : (o.expr || ['smile', 'laugh', 'smile', 'laugh'][k % 4]), hold: sign ? 'sign' : phone ? 'hp' : undefined, signText: SIGNS[k % SIGNS.length], signUp: o.hype && sign ? 60 + Math.sin(tg * 9 + k) * 40 : 0, armR: sign ? 0.62 : phone ? 1.45 : 0.4, armL: sign ? 0.62 : o.hype ? 2.6 : 0.4, talk: !!o.hype }, 1.08 + (k % 3) * 0.06, [0, -s], 0.02 + hy), res: k < (o.hero ?? 3) ? 512 : 360, step: k < (o.hero ?? 3) ? 0 : 12 });
      }
      return a;
    },
    warga(lt, tg, o = {}) { // roadside life: people at warungs, walkers on the verge, vendors, a man on a bench, a woman sweeping
      const a = [];
      houses.forEach((h, k) => { if (k % 2 || Math.abs(h.x - (o.cx ?? 0)) > 36) return; const s = h.side; a.push(ext('wr' + k, k % 3 ? Wn[k % Wn.length] : M[k % M.length], h.x - 1.2, s * 6.7, { expr: ['smile', 'talk', 'laugh', 'calm'][k % 4], talk: k % 4 === 1, hold: o.hp && k % 3 === 0 ? 'hp' : undefined, armR: o.hp && k % 3 === 0 ? 1.4 : 0.4 }, 1.6, [0, -s])); });
      for (let k = 0; k < 8; k++) { const w = (tg * 0.012 + k * 0.125) % 1, dir = k % 2 ? 1 : -1, s = k % 3 ? 1 : -1, x = (o.cx ?? 0) - 34 + (dir > 0 ? w : 1 - w) * 68; a.push(ext('wk' + k, k % 2 ? M[k % M.length] : Wn[k % Wn.length], x, s * (6.95 + (k % 2) * 0.3), { walk: true, expr: ['smile', 'calm', 'talk'][k % 3] }, 1.6, [dir, 0])); }
      return a;
    },
    penonton(lt, tg, o = {}) { // festival crowd in front of the stage, arms up, bouncing
      const a = [], X = KONSER.x, Z = KONSER.z; for (let k = 0; k < (o.n ?? 40); k++) { const row = Math.floor(k / 10), x = X - 9 + (k % 10) * 2 + (row % 2) * 0.9 + (h1(k) - 0.5) * 0.5, z = Z - 9 + row * 1.6 + (h1(k * 3) - 0.5) * 0.4, hy = Math.max(0, Math.sin(tg * 7.5 + k * 0.9)) * 0.18;
        a.push({ ...ext('pn' + k, [...M, ...Wn][k % 7], x, z, { expr: ['laugh', 'laugh', 'scream', 'laugh'][k % 4], armR: 2.6 + Math.sin(tg * 7 + k) * 0.2, armL: k % 3 ? 2.6 : 0.4, hold: k % 7 === 2 ? 'hp' : undefined }, 1.62, [0, -1], 0.02 + hy), res: 288, step: 12 }); }
      return a;
    },
    tol(lt, tg, o = {}) { // kids sprinting along the road toward the toll gate (danger)
      const a = []; for (let k = 0; k < (o.n ?? 6); k++) { const x = TOL.x + (o.x0 ?? 24) + k * 1.5 - lt * (o.v ?? 3.0), z = 1.4 + (k % 3) * 0.7; a.push({ ...ext('tl' + k, K[k % K.length], x, z, { walk: true, expr: 'laugh', hold: k % 2 ? 'sign' : undefined, signText: SIGNS[k % 6], armR: k % 2 ? 0.62 : 0.6, armL: k % 2 ? 0.62 : 0.6 }, 1.1, [-1, 0]), res: 360, step: 0 }); }
      return a;
    },
    petugas(lt, tg, o = {}) { // inspectors at the bay
      return [{ ...ext('ds0', DISHUB, UJI.x - 1.4, UJI.z + 5.3, { expr: o.expr || 'determined', hold: 'paper', armR: 1.3 }, 1.66, [0, -1]), res: 512, step: 0 }, { ...ext('ds1', DISHUB, UJI.x + 3.2, UJI.z + 5.6, { expr: 'calm', armR: 0.4 }, 1.64, [-0.4, -1]), res: 360, step: 12 }];
    },
  };
  const api = {
    time(t) { st.time = t; }, traffic(v) { st.traffic = v; }, focus(x, z, s = 30) { st.focus = [x, z, s]; }, dust(x, z, k = 1) { st.dust.push([x, z, k]); },
    cam(cam, keys, lt) { camPath(cam, keys, lt); if (cam.position.y < 0.3) cam.position.y = 0.3; },
    preset(name, lt, tg, o) { st.acts.push(...presets[name](lt, tg, o)); },
    actor(id, look, x, z, o = {}, { h = 1.6, y = 0.02, res = 640, step = 0, dir = null } = {}) { st.acts.push({ id, look, x, z, y, o, h, res, step, dir }); },
    KONSER, TOL, UJI, looks, SIGNS,
  };
  const camRight = new THREE.Vector3(), camFr = new THREE.Frustum(), frM = new THREE.Matrix4(), frP = new THREE.Vector3(), frS = new THREE.Sphere();
  return {
    api, state: st,
    begin() { st.acts = []; st.focus = [0, 0, 30]; st.time = 'day'; st.dust = []; st.traffic = true; },
    end(tg, cam) {
      const night = st.time === 'night';
      scene.background = night ? nightSky : daySky; scene.environment = night ? nightSky : daySky; scene.environmentIntensity = night ? 0.25 : 0.45;
      sun.color.set(night ? '#8aa0e8' : '#ffd59a'); sun.intensity = night ? 0.7 : 3.4;
      hemi.color.set(night ? '#3a3a80' : '#cfe6ff'); hemi.groundColor.set(night ? '#1a1410' : '#8a6a48'); hemi.intensity = night ? 0.6 : 0.65;
      scene.fog.color.set(night ? '#1a1638' : '#e8dcc4'); scene.fog.near = night ? 30 : 60; scene.fog.far = night ? 160 : 320;
      stageLights.forEach((l, k) => { l.intensity = night ? 40 + 30 * Math.abs(Math.sin(tg * 3 + k)) : 0; });
      scene.userData.stage.userData.tick(tg);
      st.grade = night ? { sat: 1.25, warm: 0.0, vig: 0.4, grain: 0.02, lift: 0.04 } : { sat: 1.2, warm: 0.08, vig: 0.28, grain: 0.015, lift: 0.01 };
      const [fcx, fcz, fs] = st.focus; sun.target.position.set(fcx, 0, fcz); sun.position.set(fcx - 14, 20, fcz + 10); Object.assign(sun.shadow.camera, { left: -fs, right: fs, top: fs, bottom: -fs }); sun.shadow.camera.updateProjectionMatrix();
      birds.visible = !night; birds.userData.tick(tg); cats.forEach((c, k) => c.userData.tick && c.userData.tick(tg + k)); hens.forEach((h, k) => h.userData.peck && h.userData.peck(tg + k)); goats.forEach((g, k) => g.userData.tick && g.userData.tick(tg + k));
      const tv = !night && st.traffic; traf.setVisible(tv); if (tv) traf.tick(tg, st.acts);
      fx.begin();
      for (const [x, z, k] of st.dust) for (let q = 0; q < 90; q++) { const age = (tg * 0.8 + q / 90) % 1; fx.put(x - age * 5 * k + (h1(q) - 0.5) * 2, 0.2 + age * 1.4, z + (h1(q * 3) - 0.5) * 2.2, 0.4 + age * 1.6, 0.35 * (1 - age), '#d8c8a8'); }
      if (!night) for (let q = 0; q < 70; q++) { const w = (tg * 0.12 + q / 70) % 1; fx.put((h1(q) - 0.5) * 40, 0.2 + w * 1.2, (h1(q * 3) - 0.5) * 12, 0.3 + w * 0.6, 0.1 * (1 - w), '#d8ccb0'); }
      else for (let q = 0; q < 140; q++) { const w = (tg * 0.3 + q / 140) % 1; fx.put(KONSER.x + (h1(q) - 0.5) * 20, 2 + w * 9, KONSER.z - 8 + (h1(q * 3) - 0.5) * 12, 0.12, 0.8 * Math.sin(Math.PI * w), ['#ff6ad0', '#5ec8ff', '#ffd23f'][q % 3]); }
      fx.end();
      const used = new Set(); cam.updateMatrixWorld(); camFr.setFromProjectionMatrix(frM.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse));
      for (const a of st.acts) {
        frP.set(a.x, (a.y ?? 0) + 0.9, a.z); if (!camFr.intersectsSphere(frS.set(frP, 1.6))) continue;
        if (!a.res && Math.hypot(a.x - cam.position.x, a.z - cam.position.z) < 2.2 && Math.abs((a.y ?? 0) - cam.position.y) < 2.5) continue;
        const bb = getActor(a.id, a.h, a.res || 288, a.step ?? 12); used.add(a.id);
        let fo = {}; if (a.dir) { const dl = Math.hypot(a.dir[0], a.dir[1]) || 1, dx = a.dir[0] / dl, dz = a.dir[1] / dl, cx = cam.position.x - a.x, cz = cam.position.z - a.z, cl = Math.hypot(cx, cz) || 1, toward = (dx * cx + dz * cz) / cl; camRight.set(1, 0, 0).applyQuaternion(cam.quaternion); const side = dx * camRight.x + dz * camRight.z; fo = toward < -0.25 ? { back: true, flip: side < 0, look: 0 } : { look: Math.max(-1, Math.min(1, side * 1.4)) }; }
        bb.mesh.castShadow = true; bb.place(a.x, a.y ?? 0.02, a.z); bb.show(true); bb.face(cam); bb.update(tg, { ...a.look, ...a.o, ...fo, t: tg, seed: KIT_idSeed(a.id) });
      }
      for (const [id, bb] of actors) if (!used.has(id)) bb.show(false);
    },
  };
}
