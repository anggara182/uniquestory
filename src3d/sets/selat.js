// src3d/sets/selat.js — the Bali Strait (stylised): Java coast (x < −60) with Ketapang harbour, Bali coast
// (x > 60) with Gilimanuk harbour, a split gate and a meru, ro-ro ferries shuttling across, volcanoes on both
// sides. Story controls: time (day / sore / sepia), a "ghost" bridge that can be built and dissolved, the
// legendary land bridge (isthmus) that cracks and sinks, sun focus, and crowds of extras via presets.
import * as THREE from 'three';
import { rng, MAT, TEX, texSet, tint, box, sky, daylight, charBillboard, camPath, mbox, particles, bake } from '../kit.js';
import * as HD from '../hidup.js';
import * as P from '../props.js';
import * as Q from '../props2.js';
import * as KOTA from '../kota.js';

const COAST = 60;
const fx0 = (n) => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
const sm = (x) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
const wob = (x, z) => (x < 0 ? Math.sin(z * 0.021) * 7 + Math.sin(z * 0.053 + 1) * 3 : Math.sin(z * 0.018 + 2) * 8 + Math.sin(z * 0.047) * 3);
/** land height (sea floor below the water in the strait) */
export const groundY = (x, z) => {
  const d = Math.abs(x) - COAST + wob(x, z);
  if (d < 0) return Math.max(-7, d * 0.5);
  return Math.min(1.2, d * 0.22) + sm((Math.abs(x) - 150) / 120) * 22 + Math.sin(z * 0.03 + x * 0.02) * sm((Math.abs(x) - 120) / 60) * 3;
};
export const KETAPANG = { x: -78, z: -8 }, GILIMANUK = { x: 80, z: 12 };
export const looks = {
  MEN: [{ robe: '#e8e2d2', outfit: 'tee', hat: 'peci', sarung: true, bottom: '#3a6a5a' }, { robe: '#5d7fa6', outfit: 'shirt', hair: 'side', mustache: true, bottom: '#3a3a42' }, { robe: '#a83a3a', outfit: 'tee', hair: 'slick', bottom: '#2f3a4a' }, { robe: '#3a7a5a', outfit: 'tee', hair: 'spike', hairColor: '#2a2a30', bottom: '#3a3a3a' }, { robe: '#e8823a', outfit: 'tee', hat: 'caping', stubble: true, bottom: '#3a4a5a' }, { robe: '#d8d0bc', outfit: 'shirt', hair: 'mop', bottom: '#4a4a52' }],
  WOMEN: [{ robe: '#c86a8a', outfit: 'dress', hat: 'kerudung', hatColor: '#f2e8d8' }, { robe: '#5a8a6a', outfit: 'dress', hat: 'kerudung', hatColor: '#3a5a8a' }, { robe: '#e8b84a', outfit: 'dress', hair: 'bun', hairColor: '#2a2022' }, { robe: '#7a5aa8', outfit: 'dress', hat: 'kerudung', hatColor: '#e8e2d2' }],
  BALI: [{ robe: '#f4f2ec', outfit: 'shirt', hat: 'udeng', hatColor: '#f4f2ec', sarung: true, bottom: '#2a2a30' }, { robe: '#2f2a30', outfit: 'shirt', hat: 'udeng', hatColor: '#d8a03a', sarung: true, bottom: '#c8a03a' }, { robe: '#e8e2d2', outfit: 'tee', hat: 'udeng', hatColor: '#c8323a', sarung: true, bottom: '#6a2a3a' }, { robe: '#f2d24a', outfit: 'dress', hair: 'bun', hairColor: '#1a1418' }, { robe: '#e8a0b8', outfit: 'dress', hair: 'bun', hairColor: '#2a2022' }],
  POLISI: { robe: '#8a7a5a', outfit: 'uniform', hat: 'police', bottom: '#5a4a32' },
  SIDI: { robe: '#f4f2ec', outfit: 'robe', trim: '#d8a03a', hat: 'udeng', hatColor: '#f4f2ec', beard: true, beardColor: '#e8e4dc', mustache: true, mustacheColor: '#e8e4dc', staff: true },
  MANIK: { robe: '#c8323a', outfit: 'tee', hair: 'mop', hairColor: '#2a2022', sarung: true, bottom: '#3a2a5a' },
  KID: { robe: '#3a8ae8', outfit: 'tee', hair: 'tuft', bottom: '#2f2f38' },
};

const KIT_idSeed = (id) => { let h = 7; for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) % 9973; return h; }; // distinct seed per actor id (per-character takes/idle)

export function build(scene, { krakatau = false } = {}) {
  const r = rng(77);
  const daySky = sky(scene, { top: '#4f9be0', mid: '#a6d4f2', bot: '#f4e6cc', seed: 9 });
  const soreSky = (() => { const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const g = c.getContext('2d'); const gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, '#2a3a7a'); gr.addColorStop(0.45, '#c8708a'); gr.addColorStop(0.62, '#f2a060'); gr.addColorStop(0.78, '#ffd89a'); gr.addColorStop(1, '#ffd89a'); g.fillStyle = gr; g.fillRect(0, 0, 1024, 512);
    const sx = 260, sy = 360, sg = g.createRadialGradient(sx, sy, 4, sx, sy, 120); sg.addColorStop(0, 'rgba(255,250,220,1)'); sg.addColorStop(0.2, 'rgba(255,220,150,.7)'); sg.addColorStop(1, 'rgba(255,180,120,0)'); g.fillStyle = sg; g.fillRect(sx - 120, sy - 120, 240, 240);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.mapping = THREE.EquirectangularReflectionMapping; return t; })();
  scene.fog = new THREE.Fog('#e6dccc', 160, 900);
  const sun = daylight(scene, { dir: [-60, 90, 50], k: 3.2, size: 60, target: [0, 0, 0], color: '#ffdcae', hemi: ['#cfe6ff', '#8a7050', 0.65], map: 2048 });
  sun.shadow.camera.far = 400; sun.shadow.camera.updateProjectionMatrix();
  const hemi = scene.children.find((o) => o.isHemisphereLight);

  // ------------------------------------------------------------- terrain (vertex-coloured, neutral detail texture)
  // painted grass + beach sand (same textures as the pesisir set), blended per vertex by a 'sandK' attribute
  const grassT = TEX.grass(), sandT = TEX.sand();
  const landM = new THREE.MeshStandardMaterial({ map: grassT.map.clone(), normalMap: grassT.normalMap.clone(), vertexColors: true, roughness: 1 });
  const sandMap = sandT.map.clone(); for (const t of [landM.map, landM.normalMap, sandMap]) { t.needsUpdate = true; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(440, 320); }
  landM.onBeforeCompile = (sh) => {
    sh.uniforms.sandMap = { value: sandMap };
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute float sandK; varying float vSand;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvSand = sandK;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D sandMap; varying float vSand;').replace('#include <map_fragment>', '#ifdef USE_MAP\n  vec4 sampledDiffuseColor = mix(texture2D(map, vMapUv), texture2D(sandMap, vMapUv * 1.6), vSand);\n  diffuseColor *= sampledDiffuseColor;\n#endif');
  };
  const tg = new THREE.PlaneGeometry(1100, 800, 220, 160); tg.rotateX(-Math.PI / 2);
  { const p = tg.attributes.position, cols = [], sk = [];
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), y = groundY(x, z); p.setY(i, y); const d = Math.abs(x) - COAST + wob(x, z), n = Math.sin(x * 0.07) * Math.sin(z * 0.05);
      const sand = d < 0 ? 1 : 1 - sm((d - 4) / 3); sk.push(sand);
      const tnt = d < 0 ? 0.62 : y > 14 ? 0.9 - 0.25 * sm((y - 18) / 8) : 0.92 + 0.12 * n; cols.push(tnt, tnt, tnt * (y > 14 ? 0.95 : 1)); }
    tg.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3)); tg.setAttribute('sandK', new THREE.Float32BufferAttribute(sk, 1)); tg.computeVertexNormals(); }
  const land = new THREE.Mesh(tg, landM); land.receiveShadow = true; scene.add(land);
  const sea = Q.laut(1100, 800, 140, 100); scene.add(sea);

  // ------------------------------------------------------------- volcanoes + far hills
  for (const [x, z, rr2, h, col, sd] of [[-380, -170, 190, 120, '#5f7f4a', 1], [-470, 150, 150, 85, '#6a8a50', 2], [390, -140, 170, 95, '#5a7a48', 3], [470, 190, 140, 70, '#6a8a52', 4]]) { const m = Q.gunung(rr2, h, col, sd); m.position.set(x, groundY(x, z) - 4, z); scene.add(m); }

  const modern = new THREE.Group(); scene.add(modern); const mod = (...os) => os.forEach((o) => modern.attach(o)); const houses = [];
  // ------------------------------------------------------------- Ketapang (Java)
  const K = KETAPANG;
  const apronK = mbox(44, 0.4, 46, MAT.plaster('#b8b2a4', 1, 1), 4); apronK.position.set(-84, 1.25, K.z); scene.add(apronK);
  const pierK = Q.dermaga(26, 11); pierK.position.set(-66, 0, K.z); scene.add(pierK);
  const roadK = new THREE.Mesh(new THREE.PlaneGeometry(220, 9), MAT.paving(70, 3)); roadK.rotation.x = -Math.PI / 2; roadK.position.set(-210, 1.3, K.z); roadK.receiveShadow = true; scene.add(roadK);
  const gateK = gateSign(krakatau ? 'PELABUHAN MERAK' : 'PELABUHAN KETAPANG', '#1f4a8a'); gateK.position.set(-104, 1.4, K.z); gateK.rotation.y = Math.PI / 2; scene.add(gateK);
  const queue = []; for (let i = 0; i < 9; i++) { const v = i % 3 === 1 ? Q.mobil(['#d8d8dc', '#c8323a', '#2a2a30'][i % 3]) : Q.truk(['#2f6ab8', '#e8c03a', '#2fa86a', '#c8323a'][i % 4], i % 2 ? 'kayu' : '', i); v.position.set(-90 - i * 8.5, groundY(-90 - i * 8.5, K.z) + 1.3 - 1.2, K.z - 2.2); v.rotation.y = 0; scene.add(v); queue.push(v); }
  for (let i = 0; i < 5; i++) { const h = P.rumah({ w: 6, d: 5.4, h: 2.85, teras: 2, wall: ['#e7dcc0', '#cfe3d4', '#f0d9b8', '#d6e2ee', '#efe4d0'][i], seed: 40 + i, no: 10 + i }); h.position.set(-118 - i * 13, groundY(-118 - i * 13, K.z + 16), K.z + 16); h.rotation.y = Math.PI; scene.add(h); houses.push(h); }
  const wr = P.warung(5); wr.position.set(-100, 1.45, K.z + 13); wr.rotation.y = Math.PI; scene.add(wr);
  // ------------------------------------------------------------- Gilimanuk (Bali)
  const Gm = GILIMANUK;
  const apronG = mbox(40, 0.4, 44, MAT.plaster('#b8b2a4', 1, 1), 4); apronG.position.set(84, 1.25, Gm.z); scene.add(apronG);
  const pierG = Q.dermaga(26, 11); pierG.rotation.y = Math.PI; pierG.position.set(66, 0, Gm.z); scene.add(pierG);
  const roadG = new THREE.Mesh(new THREE.PlaneGeometry(220, 9), MAT.paving(70, 3)); roadG.rotation.x = -Math.PI / 2; roadG.position.set(214, 1.3, Gm.z); roadG.receiveShadow = true; scene.add(roadG);
  const pos = Q.posJaga(); pos.rotation.y = -Math.PI / 2; pos.position.set(96, 1.45, Gm.z - 6.5); scene.add(pos);
  const cb = Q.candiBentar(11, 9.5); cb.rotation.y = -Math.PI / 2; cb.position.set(112, groundY(112, Gm.z) + 0.05, Gm.z); scene.add(cb);
  const gateG = gateSign(krakatau ? 'PELABUHAN BAKAUHENI' : 'PELABUHAN GILIMANUK', '#8a2a2a'); gateG.position.set(100, 1.4, Gm.z); gateG.rotation.y = -Math.PI / 2; scene.add(gateG);
  const merus = []; for (const [x, z, t, h] of [[124, -22, 7, 11], [133, -16, 5, 8], [118, -30, 3, 6]]) { const m = Q.meru(t, h); m.position.set(x, groundY(x, z), z); scene.add(m); merus.push(m); } if (krakatau) { cb.visible = false; merus.forEach((m) => { m.visible = false; }); }
  const wallP = mbox(26, 1.6, 0.6, MAT.brick(6, 1), 1.2); wallP.position.set(126, groundY(126, -7) + 0.8, -7); scene.add(wallP);
  const qG = []; for (let i = 0; i < 5; i++) { const v = i % 2 ? Q.mobil(['#e8e8ea', '#3a6ab8'][i % 2]) : Q.truk(['#e8823a', '#2f6ab8', '#7a3a8a'][i % 3], '', i + 5); v.rotation.y = Math.PI; v.position.set(70 + i * 4.2, 1.45, Gm.z + (i % 2 ? 6 : 2.4)); v.position.x = 68 + i * 4.6; scene.add(v); qG.push(v); }
  // ---- set dressing (density): stalls, carts, cargo, flags, parked bikes, ticket booth, Balinese houses + shrines
  const dress = [];
  const put = (o, x, z, ry = 0, y) => { o.position.set(x, y ?? (Math.abs(x - (x < 0 ? -84 : 84)) < 21 && Math.abs(z - (x < 0 ? K.z : Gm.z)) < 22 ? 1.45 : Math.max(1.3, groundY(x, z))), z); o.rotation.y = ry; scene.add(o); dress.push(o); return o; };
  put(Q.loket('LOKET TIKET'), -95, K.z - 13, 0); put(Q.loket('LOKET'), 92, Gm.z + 14, Math.PI);
  [['#e8323a', '#f2f0e8'], ['#2f6ab8', '#f2d24a'], ['#2fa86a', '#f2f0e8'], ['#e8823a', '#f2f0e8']].forEach(([c1, c2], i) => { put(Q.tenda(c1, c2, i), -88 - i * 4.2, K.z + 8.5, Math.PI); put(Q.tenda(c2 === '#f2d24a' ? '#c8323a' : c1, c2, i + 7), 90 + i * 4.4, Gm.z - 12, 0); });
  put(Q.gerobak('#2f8ab8', 'BAKSO'), -76, K.z + 9, Math.PI); put(Q.gerobak('#e8823a', 'ES DAWET'), -108, K.z - 5.2, 0); put(Q.gerobak('#2fa86a', 'NASI JINGGO'), 102, Gm.z - 9.5, 0);
  put(Q.krat(6, 1), -70, K.z - 4.5); put(Q.karung(6, 2), -72.5, K.z + 4.6); put(Q.drum(4, 1), -68, K.z + 4.2); put(Q.krat(5, 3), 71, Gm.z + 4.6); put(Q.karung(5, 4), 73, Gm.z - 4.4); put(Q.drum(3, 2), 69.5, Gm.z - 4.6);
  for (const [x, z] of [[-104, K.z - 7.5], [-104, K.z + 7.5], [100, Gm.z - 7.5], [100, Gm.z + 7.5], [-66, K.z + 5.6], [66, Gm.z - 5.6]]) put(Q.bendera(7), x, z);
  for (let i = 0; i < 7; i++) put(P.motor(['#c8323a', '#2a5ab8', '#2a2a30', '#e8e8ea', '#2fa86a'][i % 5]), -92 + i * 1.3, K.z - 17, Math.PI / 2 + (i % 2) * 0.1);
  for (let i = 0; i < 4; i++) put(Q.bangku(2.2), -99 + i * 3, K.z + 4.4, Math.PI);
  for (let i = 0; i < 6; i++) { const x = 142 + i * 12, z = Gm.z + (i % 2 ? 16 : -16); const h = P.rumah({ w: 6, d: 5.4, h: 2.85, teras: 2, wall: ['#f0d9b8', '#e8cfc8', '#efe4d0'][i % 3], kayu: i % 3 === 1 ? '#8a5a34' : null, trim: '#6a2a1a', seed: 60 + i, no: 20 + i }); h.position.set(x, groundY(x, z), z); h.rotation.y = i % 2 ? Math.PI : 0; scene.add(h); dress.push(h);
    if (!krakatau) put(Q.sanggah(i), x + 4, z + (i % 2 ? 5 : -5)); put(P.pot(i + 3, 1.3), x - 3.5, z + (i % 2 ? -3.4 : 3.4)); }
  for (const [x, z, n] of [[-63, 40, 8], [-62, -70, 6], [63, -55, 7], [62, 85, 6], [-64, 95, 5], [64, -100, 6]]) { const b = Q.batu(n, Math.abs(x + z)); b.position.set(x, -0.3, z); scene.add(b); }
  const buoys = []; for (let i = 0; i < 10; i++) { const b = Q.pelampung(i % 2 ? '#e8823a' : '#f2d24a'); b.position.set((r() - 0.5) * 90, -0.45, (r() - 0.5) * 220); scene.add(b); buoys.push(b); }
  mod(apronK, pierK, roadK, gateK, ...queue, wr, ...houses, apronG, pierG, roadG, pos, gateG, ...qG, ...dress, ...buoys);
  // ------------------------------------------------------------- greenery both sides
  const busy = (x, z) => { const hz = x < 0 ? K.z : Gm.z, ax = x < 0 ? -84 : 84; return (Math.abs(z - hz) < 9 && Math.abs(x) < 330) || (Math.abs(x - ax) < 24 && Math.abs(z - hz) < 25) || (x > 105 && x < 135 && z > -34 && z < -4) || (Math.abs(z - hz - 16) < 6 && Math.abs(x) > 110 && Math.abs(x) < 215); };
  const busy2 = (x, z) => { const hz = x < 0 ? K.z : Gm.z; return busy(x, z) || (Math.abs(z - hz + 16) < 6 && Math.abs(x) > 110 && Math.abs(x) < 215) || (Math.abs(z - hz + 21) < 7 && Math.abs(x) > 110 && Math.abs(x) < 200) || (x < -140 && x > -162 && z > 34 && z < 56); };
  // ---- dense towns on both coasts (instanced: hundreds of houses, trees, palms, lanes)
  const townParts = [];
  const okLand = (x, z) => Math.abs(x) - COAST + wob(x, z) > 7 && !busy2(x, z) && groundY(x, z) < 20;
  for (const [x0, x1, sd, bali] of [[-330, -68, 11, false], [68, 330, 23, true]]) {
    const L = KOTA.layout({ x0, x1, z0: -210, z1: 210, groundY, ok: okLand, seed: sd, block: 28, density: 0.8, bali });
    const hs = KOTA.houses(scene, L.houses); KOTA.trees(scene, L.trees); KOTA.palms(scene, L.palms); const stt = KOTA.streets(scene, L.streets.map((q) => ({ ...q, y: Math.max(1.25, q.y) })));
    townParts.push(...Object.values(hs || {}), stt);
  }
  // coastal palm fringe along both shores
  { const fringe = []; for (let z = -220; z < 220; z += 5) for (const side of [-1, 1]) { const x = side * (COAST - wob(side, z) + 8 + fx0(z * 3.3) * 6); if (busy2(x, z)) continue; fringe.push({ x, y: groundY(x, z), z: z + fx0(z) * 3, s: 0.85 + fx0(z * 1.7) * 0.4, lean: -side * (0.15 + fx0(z * 2.1) * 0.25), ry: Math.PI / 2 * -side }); } KOTA.palms(scene, fringe); }
  // a mosque in Ketapang town
  { const m = new THREE.Group(); townParts.push(m); const m_ = m, x = -151, z = 45, y = groundY(x, z); const body = mbox(14, 6, 14, MAT.plaster('#f2f0e6', 1, 1), 3); body.position.y = 3; m.add(body); const dome = new THREE.Mesh(new THREE.SphereGeometry(5.2, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), MAT.color('#2f8a5a', 0.4)); dome.position.y = 6; dome.castShadow = true; m.add(dome);
    const tw = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 1.1, 18, 10), MAT.plaster('#f2f0e6', 1, 2)); tw.position.set(8.5, 9, 6); tw.castShadow = true; m.add(tw); const cap = new THREE.Mesh(new THREE.ConeGeometry(1.3, 2.6, 10), MAT.color('#2f8a5a', 0.4)); cap.position.set(8.5, 19.3, 6); m.add(cap); m.position.set(x, y, z); scene.add(m); }
  for (let i = 0; i < 90; i++) { const side = i % 2 ? 1 : -1, x = side * (68 + r() * 60), z = (side < 0 ? K.z : Gm.z) + (r() - 0.5) * 90; if (busy2(x, z)) continue; const y = groundY(x, z), q = i % 6;
    const o = q === 0 ? P.kelapa(7 + r() * 4, 100 + i, (r() - 0.5) * 1.6) : q === 1 ? P.pisang(3 + r(), 100 + i) : q === 2 ? P.semak(1 + r() * 0.6, 100 + i) : P.pohon(1.0 + r() * 0.8, 100 + i, ['#5f8a34', '#4f7f2e', '#6a9a3a'][i % 3]); o.position.set(x, y - 0.1, z); scene.add(o); }
  for (let i = 0; i < 10; i++) { const side = i % 2 ? 1 : -1, x = side * (118 + (i >> 1) * 14), z = (side < 0 ? K.z : Gm.z) - 18 - (i % 3) * 3; const h = P.rumah({ w: 6, d: 5.4, h: 2.85, teras: 2, wall: ['#e7dcc0', '#cfe3d4', '#f0d9b8', '#d6e2ee', '#efe4d0'][i % 5], kayu: i % 4 === 1 ? '#8a5a34' : null, seed: 80 + i, no: 30 + i }); h.position.set(x, groundY(x, z), z); scene.add(h); }
  for (const [x, z] of [[-70, 30], [-72, -45], [70, -40], [69, 48], [-68, 60], [71, 70], [-71, -80], [72, -85]]) { const k = P.kelapa(8, Math.abs(x + z), x < 0 ? 0.9 : -0.9); k.position.set(x + (x < 0 ? -3 : 3), groundY(x, z), z); scene.add(k); }
  const birds = P.burung(10, [0, 30, -10], 40); scene.add(birds); const birds2 = P.burung(8, [-90, 24, 20], 25, 8); scene.add(birds2); const birds3 = P.burung(7, [95, 26, -10], 22, 13); scene.add(birds3);
  const fx = particles(scene, 6000);
  // fishing boats in the strait
  const jk = []; for (const [x, z, sd] of [[-30, -60, 1], [25, -90, 2], [-12, 70, 3], [38, 40, 4], [-40, 20, 1], [44, -30, 2], [-22, -120, 3], [30, 110, 4], [-46, -95, 2], [12, -45, 1], [-8, 120, 4], [48, 75, 3]]) { const b = P.perahu(5.2, [['#2f6ab8', '#f2f0e8', '#c8323a'], ['#2fa86a', '#f2d24a', '#f2f0e8'], ['#e8823a', '#2f4a8a', '#f2f0e8'], ['#c8323a', '#f2f0e8', '#2f6ab8']][sd - 1], sd); b.position.set(x, -0.45, z); b.rotation.y = sd; scene.add(b); jk.push(b); }

  // ------------------------------------------------------------- ferries
  const ferries = [Q.feri(34, '#f2f0ea', '#c8323a', 'KMP NUSA'), Q.feri(32, '#f2f0ea', '#2f6ab8', 'KMP SEGARA'), Q.feri(30, '#f4f0e0', '#2fa86a', 'KMP BAHARI')];
  const FS = 0.55; ferries.forEach((f) => { f.scale.setScalar(FS); scene.add(f); modern.attach(f); });
  const ferryPose = (i, t) => { // pure: where ferry i is at time t (used by the ferries and by their spray/wake/smoke)
    const T = 46, u = ((t / T + i / ferries.length) % 1 + 1) % 1, dwell = 0.12; let k, dir;
    if (u < dwell) { k = 0; dir = 1; } else if (u < 0.5) { k = sm((u - dwell) / (0.5 - dwell)); dir = 1; } else if (u < 0.5 + dwell) { k = 1; dir = -1; } else { k = 1 - sm((u - 0.5 - dwell) / (0.5 - dwell)); dir = -1; }
    const xa = -66 + 26 + 9.5, xb = 66 - 26 - 9.5, x = xa + (xb - xa) * k, z = K.z + (Gm.z - K.z) * k + Math.sin(k * Math.PI) * (i - 1) * 18;
    const head = Math.atan2(-(Gm.z - K.z) * 0.02, 1) * dir + (dir < 0 ? Math.PI : 0), moving = (u > dwell && u < 0.5) || u > 0.5 + dwell;
    return { x, z, head, moving, dir, k };
  };
  const ferryAt = (f, i, t) => { // shuttle between the pier heads with dwell time; i = phase offset
    const T = 46, u = ((t / T + i / ferries.length) % 1 + 1) % 1, dwell = 0.12; let k, dir;
    if (u < dwell) { k = 0; dir = 1; } else if (u < 0.5) { k = sm((u - dwell) / (0.5 - dwell)); dir = 1; } else if (u < 0.5 + dwell) { k = 1; dir = -1; } else { k = 1 - sm((u - 0.5 - dwell) / (0.5 - dwell)); dir = -1; }
    const xa = -66 + 26 + 9.5, xb = 66 - 26 - 9.5, x = xa + (xb - xa) * k, z = K.z + (Gm.z - K.z) * k + Math.sin(k * Math.PI) * (i - 1) * 18;
    const A = st.amp; f.position.set(x, -0.5 + Math.sin(t * 0.9 + i) * 0.15 * A, z); f.rotation.set(Math.sin(t * 0.7 + i) * 0.015 * A, Math.atan2(-(Gm.z - K.z) * 0.02, 1) * dir + (dir < 0 ? Math.PI : 0), Math.sin(t * 0.8 + i) * 0.02 * A);
    f.userData.ramp(k < 0.03 || k > 0.97 ? 1 : 0);
  };

  // ------------------------------------------------------------- the bridge (ghost / built)
  const bridge = Q.jembatan(2 * COAST + 8, 15, { pylonH: 48, approach: 36 }); bridge.position.set(0, 0, 70); bridge.visible = false; scene.add(bridge);
  // ------------------------------------------------------------- legend: the land bridge that cracks and sinks
  const isth = new THREE.Group(); scene.add(isth);
  { const geo = new THREE.PlaneGeometry(2 * COAST + 30, 70, 80, 30); geo.rotateX(-Math.PI / 2); const p = geo.attributes.position, cols = [], g1 = new THREE.Color('#6f9a3e'), s1 = new THREE.Color('#e2cfa0');
    const sk = []; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), edge = 1 - Math.abs(z) / 35, y = edge < 0.12 ? -6 + edge / 0.12 * 7.4 : 1.45 + Math.sin(x * 0.11) * Math.sin(z * 0.2) * 0.12 + edge * 0.3; p.setY(i, y); const t2 = 0.9 + 0.1 * Math.sin(x * 0.3 + z); cols.push(t2, t2, t2); sk.push(1 - sm((edge - 0.12) / 0.12)); }
    geo.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3)); geo.setAttribute('sandK', new THREE.Float32BufferAttribute(sk, 1)); geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, landM); m.receiveShadow = true; isth.add(m); }
  for (let i = 0; i < 18; i++) { const x = -56 + i * 6.6 + (r() - 0.5) * 3, z = (r() - 0.5) * 44; if (Math.abs(x) < 12 && Math.abs(z) < 10) continue; const o = i % 2 ? P.kelapa(7, 200 + i, (r() - 0.5)) : P.pohon(1.1, 200 + i); o.position.set(x, 1.55, z); isth.add(o); }
  const crackM = new THREE.MeshBasicMaterial({ color: '#ffe9a0', transparent: true, opacity: 0.95 }), crack = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.3, 70), crackM); crack.position.y = 2.2; isth.add(crack);
  const crackGlow = new THREE.PointLight('#ffd890', 0, 60, 1.5); crackGlow.position.set(0, 6, 0); isth.add(crackGlow);
  isth.position.set(0, 0, -50); isth.visible = false;

  // ------------------------------------------------------------- Krakatau: a volcano island at the far end of the strait, eruption FX
  const VK = { x: 0, z: -330, top: 58, r: 78 };
  let volc = null, craterGlow = null, shock = null, shell = null, kampung83 = null, crest = null, rings = []; const fogDay = scene.fog.color.clone();
  if (krakatau) {
    const g = new THREE.CylinderGeometry(9, VK.r, VK.top + 7, 64, 16, true), p = g.attributes.position, cc = [], gC = new THREE.Color('#5a7a3a'), bC = new THREE.Color('#6a5e54'), dC = new THREE.Color('#3a3430');
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = Math.atan2(z, x), hk = (y + (VK.top + 7) / 2) / (VK.top + 7); const n = Math.sin(a * 7) * 0.5 + Math.sin(a * 13 + y * 0.2) * 0.35; const rr = Math.hypot(x, z); const f = 1 + n * 0.06 * (1 - hk) + (hk > 0.85 ? -0.02 : 0); p.setX(i, x * f); p.setZ(i, z * f);
      p.setY(i, y + Math.max(0, Math.sin(a * 3 + 1)) * 4 * hk * (1 - hk) * 4); const c = hk < 0.35 ? gC.clone().lerp(bC, hk / 0.35 * 0.6 + n * 0.1) : bC.clone().lerp(dC, Math.min(1, (hk - 0.35) / 0.6)); cc.push(c.r, c.g, c.b); }
    g.setAttribute('color', new THREE.Float32BufferAttribute(cc, 3)); g.computeVertexNormals();
    volc = new THREE.Group(); const cone = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, side: THREE.DoubleSide })); cone.position.y = (VK.top + 7) / 2 - 7; cone.castShadow = cone.receiveShadow = true; volc.add(cone);
    const cr = new THREE.Mesh(new THREE.CircleGeometry(9.5, 24), new THREE.MeshStandardMaterial({ color: '#2a1a14', emissive: '#ff5a1a', emissiveIntensity: 0.0, roughness: 1 })); cr.rotation.x = -Math.PI / 2; cr.position.y = VK.top - 1.5; volc.add(cr); volc.userData.crater = cr;
    const isl = []; for (let k = 0; k < 160; k++) { const a = k * 2.399, rr = VK.r * (0.6 + (k % 9) * 0.032), x = Math.cos(a) * rr, z = Math.sin(a) * rr, y = -7 + (VK.r - rr) / (VK.r - 9) * (VK.top + 7) - 0.8; if (k % 3) isl.push({ x: VK.x + x, y, z: VK.z + z, s: 1.2 + fx0(k) * 0.6, col: '#ffffff' }); } KOTA.trees(scene, isl);
    for (let k = 0; k < 3; k++) { const m = Q.gunung(30 + k * 8, 18 + k * 6, '#5a6a44', 30 + k); m.position.set(VK.x + [-120, 115, -70][k], -6, VK.z + [40, 25, -60][k]); scene.add(m); }    // Sertung, Rakata, Panjang
    volc.position.set(VK.x, 0, VK.z); scene.add(volc);
    craterGlow = new THREE.PointLight('#ff6a2a', 0, 200, 1.6); craterGlow.position.set(VK.x, VK.top + 20, VK.z); scene.add(craterGlow);
    shock = new THREE.Mesh(new THREE.RingGeometry(0.97, 1, 128), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending })); shock.rotation.x = -Math.PI / 2; shock.position.set(VK.x, 0.2, VK.z); scene.add(shock); for (let q = 0; q < 3; q++) { const rg = new THREE.Mesh(new THREE.RingGeometry(0.93, 1, 128), shock.material.clone()); rg.rotation.x = -Math.PI / 2; rg.position.set(VK.x, 0.3 + q * 0.1, VK.z); scene.add(rg); rings.push(rg); }
    // 1883 kampung (visible in sepia): bamboo/ijuk stilt houses behind the beaches, boats pulled up, nets, palms; ground cover on both coasts
    kampung83 = new THREE.Group(); scene.add(kampung83);
    for (let i = 0; i < 64; i++) { const side = i % 4 === 3 ? 1 : -1, z = -96 + ((i * 37) % 64) * 3.1 + fx0(i) * 2, x = side * (73 + ((i * 13) % 5) * 7.5 + fx0(i * 3) * 3); const h = Q.rumahPanggung({ style: 'sunda', seed: 300 + i, w: 5 + fx0(i) * 1.5, d: 4.5 + fx0(i * 2) }); h.rotation.y = side < 0 ? Math.PI / 2 : -Math.PI / 2; h.position.set(x, groundY(x, z), z); kampung83.add(h); bake(h); }
    for (let i = 0; i < 16; i++) { const z = -70 + i * 9, x = -63 - fx0(i) * 2; const b = P.perahu(5.2, [['#6a4428', '#8a5a34', '#5a3a22'], ['#7a5a3a', '#e8dcc0', '#5a3a22']][i % 2], i + 20); b.rotation.y = Math.PI / 2 + (fx0(i) - 0.5) * 0.6; b.position.set(x, groundY(x, z) + 0.05, z); kampung83.add(b); bake(b); }
    for (let i = 0; i < 8; i++) { const j = P.jaring(3, 1.5); j.position.set(-66 - fx0(i) * 3, groundY(-66, -40 + i * 11) , -40 + i * 11); kampung83.add(j); }
    kampung83.visible = false;
    HD.ground(scene, { x0: -140, x1: 140, z0: -200, z1: 200, groundY, ok: (x, z) => Math.abs(x) - COAST + wob(x, z) > 4 && Math.abs(x) < 140 && !busy2(x, z), n: 5000, seed: 12 });
    // tsunami wall that runs up the strait toward the camera (st.wave 0..1)
    { const sh = new THREE.Shape(); sh.moveTo(14, 0); sh.bezierCurveTo(6, 0.3, 2, 2.5, 0.5, 6); sh.bezierCurveTo(-0.4, 8, -3.5, 8.2, -4.5, 6.6); sh.bezierCurveTo(-3, 6.8, -1.6, 6, -2.2, 4.4); sh.bezierCurveTo(-3, 2, -8, 0.4, -16, 0); sh.closePath();
      const cg = new THREE.ExtrudeGeometry(sh, { depth: 2 * COAST + 40, bevelEnabled: false, curveSegments: 16 }); cg.translate(0, 0, -(COAST + 20)); cg.rotateY(Math.PI / 2);
      crest = new THREE.Mesh(cg, new THREE.MeshStandardMaterial({ color: '#4a8a96', roughness: 0.3, emissive: '#183840', emissiveIntensity: 0.3 })); crest.visible = false; scene.add(crest); }
    shell = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#fff4e0', transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending })); shell.position.set(VK.x, 0, VK.z); scene.add(shell);
  }

  // ------------------------------------------------------------- story state + presets
  const st = { time: 'day', acts: [], grade: {}, bridge: null, legend: null, focus: [0, 0, 60], amp: 1, erupt: null, surge: 0, wave: 0 };
  const actors = new Map();
  const getActor = (id, h, res, step) => { if (!actors.has(id)) actors.set(id, charBillboard(scene, { height: h, res, light: 0.5, step })); return actors.get(id); };
  let lastTime = '';
  const applyTime = () => {
    if (st.time === lastTime) return; lastTime = st.time;
    const sore = st.time === 'sore';
    scene.background = scene.environment = sore ? soreSky : daySky; scene.environmentIntensity = sore ? 0.35 : 0.45;
    sun.color.set(sore ? '#ffb070' : '#ffdcae'); sun.intensity = sore ? 2.4 : 3.2; hemi.color.set(sore ? '#f0b8a0' : '#cfe6ff'); hemi.groundColor.set(sore ? '#5a4060' : '#8a7050'); hemi.intensity = sore ? 0.55 : 0.65;
    scene.fog.color.set(sore ? '#e8b08a' : '#e6dccc');
    st.grade = st.time === 'sepia' ? { sat: 0.35, warm: 0.17, vig: 0.5, grain: 0.06, lift: 0.05 } : sore ? { sat: 1.12, warm: 0.08, vig: 0.38, grain: 0.03, lift: 0.03 } : { sat: 1.08, warm: 0.05, vig: 0.3, grain: 0.025, lift: 0.02 };
  };
  const { MEN, WOMEN, BALI, POLISI } = looks;
  const KUNO = [{ robe: '#d8c8a0', outfit: 'robe', trim: '#8a5a34', hat: 'caping' }, { robe: '#a8583a', outfit: 'robe', trim: '#5a3a22', hair: 'bun', hairColor: '#2a2022' }, { robe: '#e8dcc0', outfit: 'robe', trim: '#6a4428', hat: 'udeng', hatColor: '#e8e2d2' }, { robe: '#8a7a5a', outfit: 'robe', trim: '#3a2a1a', hair: 'side', hairColor: '#d8d4dc', beard: true, beardColor: '#e8e4dc' }];
  const ext = (id, look, x, z, o = {}, h = 1.62, dir = null) => ({ id, look, x, z, o, h, dir });
  const presets = {
    ketapang(lt, tg) { // busy harbour: queue, vendors, passengers walking to the ferry
      const a = [];
      for (let i = 0; i < 8; i++) { const w = ((tg * 0.05 + i * 0.13) % 1), x = -98 + w * 30, z = K.z + 3.6 + (i % 3) * 0.9; a.push(ext('pk' + i, i % 2 ? WOMEN[i % 4] : MEN[i % 6], x, z, { walk: true, expr: ['smile', 'calm', 'talk', 'smug'][i % 4], talk: i % 3 === 0 }, i === 5 ? 1.12 : 1.6, [1, 0])); }
      a.push(ext('asong', MEN[4], -92, K.z - 6.5, { expr: 'smile', talk: true, armR: 0.9 }, 1.6));
      a.push(ext('ibuw', WOMEN[2], -100.5, K.z + 9.5, { expr: 'laugh', laugh: true }, 1.56)); a.push(ext('pakw', MEN[0], -98.5, K.z + 10, { expr: 'smile', talk: true }, 1.6));
      a.push(ext('sopir', MEN[3], -104, K.z - 5.6, { expr: 'sleepy' }, 1.6)); a.push(ext('sopir2', MEN[1], -121, K.z - 5.4, { expr: 'smug', armL: 1.0 }, 1.6));
      for (let i = 0; i < 5; i++) a.push(ext('loket' + i, i % 2 ? WOMEN[(i + 1) % 4] : MEN[(i + 2) % 6], -95, K.z - 10.6 + i * 1.0, { expr: ['calm', 'neutral', 'smile', 'sleepy', 'talk'][i], talk: i === 4 }, i === 3 ? 1.12 : 1.6, [0, -1]));                 // ticket queue
      for (let i = 0; i < 3; i++) { const w = ((tg * 0.06 + i * 0.33) % 1); a.push(ext('porter' + i, MEN[[3, 4, 0][i]], -72 - w * 20, K.z + 2 - i * 1.3, { walk: true, expr: 'determined', armR: 2.9, armL: 2.9, sweat: 0.6 }, 1.6, [-1, 0])); }    // porters with loads
      for (let i = 0; i < 4; i++) a.push(ext('tenda' + i, i % 2 ? WOMEN[i] : MEN[i + 1], -88 - i * 4.2, K.z + 7.4, { expr: ['smile', 'talk', 'laugh', 'calm'][i], talk: i % 2 === 1, armR: 0.9 }, 1.58));        // vendors at the stalls
      for (let i = 0; i < 4; i++) a.push(ext('beli' + i, MEN[(i + 3) % 6], -88.6 - i * 4.2, K.z + 5.2, { expr: 'smile', armL: 0.8 }, 1.6, [0, 1]));                                                         // customers
      a.push(ext('bakso', MEN[5], -76.8, K.z + 8, { expr: 'smile', talk: true }, 1.6)); a.push(ext('kid1', looks.KID, -79, K.z + 6, { expr: 'laugh', jump: Math.abs(Math.sin(tg * 4)) * 60 }, 1.1)); a.push(ext('kid2', { ...looks.KID, robe: '#e84a6a', hat: 'kerudung', hatColor: '#f4f0e6', hair: null, outfit: 'dress' }, -80.4, K.z + 6.4, { expr: 'laugh' }, 1.05));
      for (let i = 0; i < 3; i++) a.push(ext('motor' + i, MEN[i], -91.5 + i * 2.6, K.z - 15.6, { expr: ['sleepy', 'smug', 'calm'][i] }, 1.6));
      return a;
    },
    gilimanuk(lt, tg, o = {}) { // checkpoint: officers inspect, travellers wait
      const a = [ext('pol1', POLISI, 95.5, Gm.z - 2.0, { expr: o.strict ? 'determined' : 'neutral', armR: o.check ? 1.6 : 0.4, point: o.check ? 1 : 0 }, 1.66), ext('pol2', POLISI, 99, Gm.z + 5.5, { expr: 'neutral', armL: 0.9 }, 1.66)];
      for (let i = 0; i < 6; i++) a.push(ext('pg' + i, i < 3 ? BALI[i] : i === 3 ? MEN[2] : WOMEN[1], 90 - i * 1.3, Gm.z - 4.2 + (i % 2) * 0.8, { expr: ['calm', 'smile', 'neutral', 'worried', 'smile', 'calm'][i] }, i === 4 ? 1.15 : 1.6, i % 3 ? [1, 0] : null));
      for (let i = 0; i < 3; i++) { const w = ((tg * 0.045 + i * 0.3) % 1); a.push(ext('sesajen' + i, BALI[3 + (i % 2)], 104 + w * 30, Gm.z - 9.5 + i * 0.9, { walk: true, expr: 'calm', armR: 2.95, armL: 2.95 }, 1.54, [1, 0])); }   // women carrying offerings
      for (let i = 0; i < 4; i++) a.push(ext('gt' + i, i % 2 ? BALI[i % 3] : WOMEN[i], 90 + i * 4.4, Gm.z - 10.8, { expr: ['smile', 'talk', 'calm', 'laugh'][i], talk: i === 1 }, 1.58));
      a.push(ext('jinggo', BALI[2], 102.8, Gm.z - 8.4, { expr: 'smile', talk: true }, 1.6)); a.push(ext('turis', { robe: '#f2d24a', outfit: 'tee', hair: 'mop', hairColor: '#e8c86a', bottom: '#3a6a8a', glasses: true }, 104.5, Gm.z - 6.4, { expr: 'smile', armR: 2.3 }, 1.66));
      a.push(ext('bali1', BALI[3], 112, Gm.z - 7.5, { expr: 'smile' }, 1.56)); a.push(ext('bali2', BALI[4], 113.5, Gm.z - 8.2, { expr: 'calm' }, 1.52)); a.push(ext('bali3', BALI[1], 108, Gm.z + 8, { expr: 'smile', talk: true }, 1.6));
      return a;
    },
    kuno(lt, tg) { // villagers of the legend era walking/working on the land bridge
      const a = [], cz = -50;
      for (let i = 0; i < 10; i++) { const w = ((tg * 0.04 + i * 0.17) % 1), dirx = i % 2 ? 1 : -1, x = dirx * (-50 + w * 100); a.push(ext('kn' + i, KUNO[i % 4], x, cz + (fx.hash(i) - 0.5) * 22, { walk: true, expr: ['calm', 'smile', 'talk', 'calm'][i % 4], armR: i % 3 === 0 ? 2.9 : 0.3 }, i % 5 === 4 ? 1.1 : 1.58, [dirx, 0])); }
      for (let i = 0; i < 4; i++) a.push(ext('kd' + i, KUNO[(i + 1) % 4], 8 + i * 3.2, cz + 6 + (i % 2) * 1.5, { expr: 'smile', lean: 0.3, armR: 1.2, lookY: 0.8 }, 1.58));   // farmers bending
      return a.map((q) => ({ ...q, y: 1.95 }));
    },
    pantai(lt, tg, o = {}) { // 1883 villagers on the Java shore (x ≈ -66…-80); o.look: stare at the volcano, o.run: flee inland
      const a = [], P83 = [{ robe: '#e8e2d2', outfit: 'tee', hat: 'peci', sarung: true, bottom: '#5a4a3a' }, { robe: '#c8a26a', outfit: 'tee', hat: 'caping', bottom: '#4a3a2a' }, { robe: '#8a5a3a', outfit: 'robe', trim: '#5a3a22', hair: 'bun', hairColor: '#2a2022' }, { robe: '#d8c8a0', outfit: 'tee', hair: 'spike', hairColor: '#1e1a18', sarung: true, bottom: '#3a3a42' }, { robe: '#a83a3a', outfit: 'dress', hat: 'kerudung', hatColor: '#e8e2d2' }, { robe: '#e8823a', outfit: 'tee', hair: 'tuft', bottom: '#3a4a6a' }];
      for (let i = 0; i < 48; i++) { const z0 = -50 + (i % 16) * 6.2 + fx.hash(i) * 3, x0 = -66 - (i >> 1) % 5 * 2.2 - fx.hash(i * 3) * 2, kid = i % 6 === 5, run = Math.max(0, lt - (o.run ?? 1e9) - (i % 5) * 0.15), x = x0 - run * (3.4 + (i % 3) * 0.4), z = z0 + run * 0.4 * (i % 2 ? 1 : -1);
        const look = o.look || run > 0; a.push(ext('pt' + i, P83[i % P83.length], x, z, { walk: run > 0 || (!look && i % 4 === 0), expr: run > 0 ? (i % 2 ? 'scream' : 'panic') : look ? ['shock', 'worried', 'shock', 'panic'][i % 4] : ['smile', 'calm', 'talk', 'laugh'][i % 4], armL: run > 0 ? 2.3 : look && i % 3 === 0 ? 2.8 : 0.3, armR: run > 0 ? 2.4 : look && i % 4 === 1 ? 2.6 : 0.4, point: look && i % 5 === 2 ? 1 : 0, sweat: run > 0 ? 1 : 0, shake: o.shake ? 0.6 : 0, lean: !look && i % 4 === 2 ? 0.3 : 0 }, kid ? 1.1 : 1.6, run > 0 ? [-1, 0.1] : look ? [0.2, -1] : (i % 4 === 0 ? [0, i % 8 ? 1 : -1] : null))); }
      return a;
    },
    dek(lt, tg, fIdx = 0) { // passengers on a ferry's car deck (positions follow the ferry)
      const f = ferries[fIdx], a = []; const base = f.position, ry = f.rotation.y;
      for (let i = 0; i < 7; i++) { const lx = (-8 + i * 2.6) * 0.55, lz = (i % 2 ? 1.5 : -1.4) * 0.55, x = base.x + Math.cos(ry) * lx + Math.sin(ry) * lz, z = base.z - Math.sin(ry) * lx + Math.cos(ry) * lz; a.push({ ...ext('dk' + i, i % 3 === 0 ? BALI[i % 3] : i % 2 ? WOMEN[i % 4] : MEN[i % 6], x, z, { expr: ['smile', 'calm', 'laugh', 'smug'][i % 4] }, i === 3 ? 1.1 : 1.6, i % 2 ? [0, -1] : null), y: base.y + 2.8 * 0.55 }); }
      return a;
    },
  };

  const api = {
    time(kind) { st.time = kind; },
    cam(cam, keys, lt) { camPath(cam, keys, lt); const gy = groundY(cam.position.x, cam.position.z) + 1.2; if (cam.position.y < Math.max(gy, 1.2)) cam.position.y = Math.max(gy, 1.2); const sh = st.erupt && st.erupt.shake; if (sh) { cam.position.x += Math.sin(lt * 41) * 0.12 * sh + Math.sin(lt * 23) * 0.08 * sh; cam.position.y += Math.sin(lt * 37) * 0.1 * sh; cam.rotateZ(Math.sin(lt * 29) * 0.012 * sh); } },
    focus(x, z, size = 60) { st.focus = [x, z, size]; },
    sea(amp = 1) { st.amp = amp; },
    bridge(o) { st.bridge = o; },            // { build: 0..1, ghost: bool, alpha }
    legend(o) { st.legend = o; },            // { land: 1 → 0 (sinks), crack: 0..1 }
    erupt(o) { st.erupt = o; },              // krakatau: { k: column 0..1, boom: shock radius 0..1, ash: darkness 0..1, shake }
    surge(v) { st.surge = v; },
    wave(v) { st.wave = v; },               // tsunami wall progress 0..1 (z −260 → +20)              // sea level rise (tsunami flooding the coasts), metres
    volcano: VK,
    preset(name, lt, tg, o) { st.acts.push(...presets[name](lt, tg, o)); },
    actor(id, look, x, z, o = {}, { h = 1.6, y, res = 640, step = 0, dir = null } = {}) { st.acts.push({ id, look, x, z, y, o, h, res, step, dir }); },
    ferry: (i, t) => { if (t !== undefined) ferryAt(ferries[i], i, t); return ferries[i]; }, // pose it for this frame before reading its position
  };
  const camRight = new THREE.Vector3();
  return {
    api, state: st,
    begin() { st.acts = []; st.bridge = null; st.legend = null; st.focus = [0, 0, 60]; st.amp = 1; st.erupt = null; st.surge = 0; st.wave = 0; },
    end(tg, cam) {
      applyTime();
      const [fcx, fz, fs] = st.focus; sun.target.position.set(fcx, 0, fz); sun.position.set(fcx - 60, 90, fz + 50); Object.assign(sun.shadow.camera, { left: -fs, right: fs, top: fs, bottom: -fs }); sun.shadow.camera.updateProjectionMatrix();
      sea.userData.tick(tg, -0.4 + st.surge, st.amp, 0.6 * st.amp);
      ferries.forEach((f, i) => ferryAt(f, i, tg)); jk.forEach((b, i) => { b.position.y = -0.45 + Math.sin(tg * 1.1 + i) * 0.12; b.rotation.z = Math.sin(tg * 0.9 + i) * 0.05; });
      birds.userData.tick(tg); birds2.userData.tick(tg + 7); birds3.userData.tick(tg + 13);
      // ---- particles
      fx.begin();
      const night = false, wl = -0.35 + st.surge;
      ferries.forEach((f, i) => {
        if (!modern.visible) return; const half = 17 * FS, seedB = 10 + i * 17;
        const at = (ti, off, side, up) => { const P2 = ferryPose(i, ti); if (!P2.moving) return null; const c = Math.cos(P2.head), sn = -Math.sin(P2.head); return { x: P2.x + c * off - sn * side, y: up, z: P2.z + sn * off + c * side, vx: -sn * Math.sign(side || 1) * 2.2, vz: c * Math.sign(side || 1) * 2.2, vy: 2.6 }; };
        for (const sd of [-1, 1]) fx.emit(tg, { origin: (ti) => at(ti, half * 0.95, sd * 2.2 * FS, wl + 0.2), rate: 45, life: 0.9, spread: [0.6, 0.8, 0.6], g: 9.8, size: [0.25, 0.8], alpha: 0.85, seed: seedB + sd });          // bow spray
        fx.emit(tg, { origin: (ti) => { const o = at(ti, -half, 0, wl + 0.05); return o && { x: o.x, y: o.y, z: o.z, vx: 0, vy: 0, vz: 0 }; }, rate: 7, life: 8, spread: [0.5, 0, 0.5], g: 0, size: [1.4, 5], alpha: 0.55, seed: seedB + 5 });   // wake foam
        fx.emit(tg, { origin: (ti) => { const P2 = ferryPose(i, ti), c = Math.cos(P2.head), sn = -Math.sin(P2.head), off = -10.9 * FS; return { x: P2.x + c * off, y: f.position.y + 13 * FS, z: P2.z + sn * off, vx: 0.6, vy: 1.3, vz: 0.2 }; }, rate: 6, life: 4.5, spread: [0.3, 0.2, 0.3], g: -0.15, size: [0.6, 3.2], alpha: 0.4, color: '#8a8a90', seed: seedB + 9 }); // funnel smoke
      });
      jk.forEach((b, i) => { if (!b.visible) return; fx.emit(tg, { origin: () => ({ x: b.position.x + 2.4, y: wl + 0.1, z: b.position.z }), rate: 8, life: 0.7, v: [0, 1.4, 0], spread: [0.5, 0.5, 0.5], size: [0.15, 0.4], alpha: 0.7, seed: 50 + i }); });
      // shoreline surf on both coasts + sun glints on the water around the focus
      for (const side of [-1, 1]) for (let z = fz - 140; z < fz + 140; z += 1.6) { const x = side * (COAST - wob(side, z)) - side * 1.5, ph = Math.sin(tg * 0.9 + z * 0.13); fx.put(x - side * (0.8 + ph * 0.8), wl + 0.08, z, 1.6 + fx.hash(z) * 1.4, 0.35 + 0.3 * Math.max(0, ph), '#ffffff'); }
      if (st.time !== 'sepia') for (let n = 0; n < 420; n++) { const x = fx.hash(n * 1.3) * 2 * (COAST - 6) - (COAST - 6), z = fz + (fx.hash(n * 2.7) - 0.5) * 220, tw = Math.max(0, Math.sin(tg * (3 + fx.hash(n) * 4) + n * 1.7)); fx.put(x, wl + 0.15, z, 0.5 + fx.hash(n * 5.1) * 0.6, Math.pow(tw, 10) * 0.95, st.time === 'sore' ? '#ffd8a0' : '#fffbe8'); }
      // legend: sparks along the crack, splashes as the land sinks
      if (st.legend) { const L = st.legend, cz = isth.position.z, cy = isth.position.y;
        if ((L.crack ?? 0) > 0 && (L.land ?? 1) > 0.5) fx.emit(tg, { origin: (ti, i) => ({ x: (fx.hash(i * 9.1) - 0.5) * 1.2, y: cy + 2.2, z: cz + (fx.hash(i * 4.3) - 0.5) * 70 * (L.crack ?? 0) }), rate: 90, life: 1.3, v: [0, 3.2, 0], spread: [1.2, 1.4, 1.2], g: 3.5, size: [0.35, 0.1], alpha: 1, color: '#ffe080', seed: 71 });
        const sink = (L.land ?? 1); if (sink < 0.97 && sink > 0.03) fx.emit(tg, { origin: (ti, i) => { const zs = (fx.hash(i * 3.3) < 0.5 ? -1 : 1) * 34; return { x: (fx.hash(i * 5.7) - 0.5) * 130, y: wl, z: cz + zs * (0.6 + 0.4 * fx.hash(i)) }; }, rate: 160, life: 1.6, v: [0, 7, 0], spread: [2, 3, 2], g: 9.8, size: [0.8, 3.5], alpha: 0.85, seed: 83 }); }
      if (krakatau) { const E = st.erupt || { k: 0, boom: 0, ash: 0 }, ek = E.k || 0, top = VK.top, vx = VK.x, vz = VK.z;
        // resting plume (always) + the eruption column, lava bombs, lightning, ash fall near the camera
        fx.emit(tg, { origin: () => ({ x: vx, y: top, z: vz }), rate: 5 + ek * 130, life: 7, v: [1.5, 6 + ek * 46, 0], spread: [2 + ek * 10, 2 + ek * 14, 2 + ek * 10], g: ek > 0 ? 3.0 : -0.2, size: [5 + ek * 14, 18 + ek * 70], alpha: 0.5 + ek * 0.4, color: ek > 0.3 ? '#4a423c' : '#c8c2b8', seed: 701 });
        if (ek > 0.2) { fx.emit(tg, { origin: () => ({ x: vx, y: top + 2, z: vz }), rate: 60 * ek, life: 2.6, v: [0, 26, 0], spread: [14, 10, 14], g: 9.8, size: [2.2, 0.8], alpha: 1, color: '#ff8a2a', seed: 703 });
          fx.emit(tg, { origin: () => ({ x: vx, y: top + 60 + ek * 60, z: vz }), rate: 70 * ek, life: 9, v: [6, 2, 2], spread: [40, 8, 40], g: -0.05, size: [40, 110], alpha: 0.6 * ek, color: '#3a3430', seed: 707 });
          fx.emit(tg, { origin: () => ({ x: vx, y: top - 4, z: vz }), rate: 50 * ek, life: 5, v: [0, 3, 0], spread: [30, 2, 30], g: -0.2, size: [14, 40], alpha: 0.55 * ek, color: '#6a6058', seed: 709 });
          const fl = Math.floor(tg * 4), on = fx.hash(fl * 1.7) > 0.72; if (on) { let x = vx + (fx.hash(fl) - 0.5) * 30, y = top + 30 + fx.hash(fl * 3) * 60, z = vz; for (let q = 0; q < 22; q++) { fx.put(x, y, z, 1.6, 1, '#f4f8ff'); x += (fx.hash(fl + q * 3.1) - 0.5) * 6; y -= 3.2; } } }
        if ((E.ash || 0) > 0.05) for (let n = 0; n < 500; n++) { const h = 14, x = cam.position.x + (fx.hash(n * 1.9) - 0.5) * 50, z = cam.position.z + (fx.hash(n * 3.1) - 0.5) * 50, y = cam.position.y + h - ((tg * (1.2 + fx.hash(n) * 0.8) + fx.hash(n * 7) * h) % (h + 4)); fx.put(x + Math.sin(tg + n) * 0.5, y, z, 0.12, 0.85 * E.ash, '#8a847c'); }
        if (st.surge > 0.3) for (let z = -140; z < 140; z += 2) for (const side of [-1, 1]) { const x = side * (COAST - wob(side, z) + st.surge * 4); fx.put(x, wl + 0.6 + fx.hash(z) * 1.6, z + Math.sin(tg * 3 + z) * 0.6, 2.4, 0.8, '#ffffff'); }
        volc.userData.crater.material.emissiveIntensity = 0.4 + ek * 3; craterGlow.intensity = ek * 260 + 10;
        const b = E.boom || 0, R = 20 + b * 420; shock.visible = shell.visible = b > 0 && b < 1; shock.scale.setScalar(R); shock.material.opacity = 1 - b; rings.forEach((rg, q) => { const bq = b - 0.08 * (q + 1); rg.visible = bq > 0 && b < 1; rg.scale.setScalar(20 + Math.max(0, bq) * 420); rg.material.opacity = 0.8 * (1 - b); }); shell.scale.set(R, R * 0.35, R); shell.material.opacity = 0.16 * (1 - b);
        const ash = E.ash || 0; scene.fog.color.copy(fogDay).lerp(new THREE.Color('#5a4434'), ash); scene.fog.near = 160 - ash * 140; scene.fog.far = 900 - ash * 700;
        if (ash > 0) { st.grade = { sat: 0.7 - ash * 0.2, warm: 0.12 + ash * 0.1, vig: 0.45 + ash * 0.2, grain: 0.05, lift: 0.02 }; st._ash = true; } else if (st._ash) { st._ash = false; lastTime = ''; applyTime(); }
      }
      if (krakatau) { kampung83.visible = st.time === 'sepia'; crest.visible = st.wave > 0 && st.wave < 1; if (crest.visible) { const z = -260 + st.wave * 300, hk = 0.8 + st.wave * 1.4; crest.position.set(0, -0.8 + st.surge * 0.3, z); crest.scale.set(1, hk, 1);
        fx.emit(tg, { origin: (ti, i) => ({ x: (fx.hash(i * 2.9) - 0.5) * 2 * COAST, y: -0.8 + 6.6 * hk, z: z + 1.5 }), rate: 260, life: 1.6, v: [0, 4, 4], spread: [2, 2, 2], g: 6, size: [1.4, 4.2], alpha: 0.85, seed: 31 }); } }
      fx.end();
      pos.userData.boom(Math.max(0, Math.sin(tg * 0.5)) > 0.6 ? 1 : 0);
      // bridge
      bridge.visible = !!st.bridge; if (st.bridge) { bridge.userData.build(st.bridge.build ?? 1); bridge.userData.ghost(!!st.bridge.ghost, st.bridge.alpha ?? 0.35); }
      // legend
      const past83 = krakatau && st.time === 'sepia'; modern.visible = !st.legend && !past83; for (const t of townParts) if (t) t.visible = !st.legend && !past83;   // the legend era has no town jk.forEach((b) => { b.visible = !st.legend; });
      isth.visible = !!st.legend; if (st.legend) { const L = st.legend; isth.position.y = -9 * (1 - (L.land ?? 1)); crack.scale.z = Math.max(0.001, L.crack ?? 0); crackM.opacity = (L.crack ?? 0) > 0 ? 0.95 : 0; crackGlow.intensity = (L.crack ?? 0) * 40 * (L.land ?? 1); }
      // passengers on every ferry deck (always — no empty boats)
      if (modern.visible) for (let fi = 0; fi < ferries.length; fi++) if (!st.acts.some((q) => q.id === 'dk0') || fi !== 1) st.acts.push(...presets.dek(0, tg, fi).slice(0, 5).map((q) => ({ ...q, id: q.id + '_' + fi })));
      // actors
      const used = new Set();
      for (const a of st.acts) {
        if (!a.res && Math.hypot(a.x - cam.position.x, a.z - cam.position.z) < 2.2) continue; // extras never block the lens
        const bb = getActor(a.id, a.h, a.res || 320, a.step ?? 12); used.add(a.id);
        const onApron = (Math.abs(a.x - (a.x < 0 ? -84 : 84)) < 21 && Math.abs(a.z - (a.x < 0 ? K.z : Gm.z)) < 22);
        const y = a.y ?? (onApron ? 1.45 : Math.max(1.3, groundY(a.x, a.z)));
        let fo = {};
        if (a.dir) { const dl = Math.hypot(a.dir[0], a.dir[1]) || 1, dx = a.dir[0] / dl, dz = a.dir[1] / dl, cx = cam.position.x - a.x, cz = cam.position.z - a.z, cl = Math.hypot(cx, cz) || 1, toward = (dx * cx + dz * cz) / cl; camRight.set(1, 0, 0).applyQuaternion(cam.quaternion); const side = dx * camRight.x + dz * camRight.z; fo = toward < -0.25 ? { back: true, flip: side < 0, look: 0 } : { look: Math.max(-1, Math.min(1, side * 1.2)) }; }
        bb.place(a.x, y, a.z); bb.show(true); bb.face(cam); bb.update(tg, { ...a.look, ...a.o, ...fo, seed: KIT_idSeed(a.id) });
      }
      for (const [id, bb] of actors) if (!used.has(id)) bb.show(false);
    },
  };
}

/** harbour name gate: two posts and a sign board, faces +z */
function gateSign(text, col) {
  const g = new THREE.Group(), c = document.createElement('canvas'); c.width = 1024; c.height = 128; const x = c.getContext('2d');
  x.fillStyle = col; x.fillRect(0, 0, 1024, 128); x.strokeStyle = '#f2d24a'; x.lineWidth = 8; x.strokeRect(8, 8, 1008, 112); x.fillStyle = '#fff'; x.font = 'bold 72px Arial'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(text, 512, 68);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  for (const s of [-1, 1]) box(0.5, 6.5, 0.5, MAT.color('#e8e4dc', 0.6), s * 6.5, 0, 0, g);
  const b = new THREE.Mesh(new THREE.BoxGeometry(14, 1.8, 0.3), [MAT.color(col), MAT.color(col), MAT.color(col), MAT.color(col), new THREE.MeshStandardMaterial({ map: t, roughness: 0.5 }), new THREE.MeshStandardMaterial({ map: t, roughness: 0.5 })]); b.position.y = 6.4; b.castShadow = true; g.add(b);
  return g;
}
