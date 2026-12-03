// src3d/sets/desa.js — a village of stilt houses, two looks via opts.style:
//  'bugis' : flat South-Sulawesi village, dirt road along z, rumah panggung both sides, rice fields, a house that can be
//            carried by a crowd along a path (Mappalette Bola), women cooking for the helpers.
//  'sunda' : Kampung Naga — a terraced valley floor with uniform bamboo/ijuk houses facing north–south, ~stairs
//            descending from the hill road (west), river + forbidden forest (east), rice terraces, fish ponds; night =
//            oil lamps only, while the town on the ridge glows with electric light.
import * as THREE from 'three';
import { rng, MAT, TEX, texSet, tint, box, cyl, mbox, sky, skyNight, daylight, charBillboard, camPath, particles, bake } from '../kit.js';
import * as P from '../props.js';
import * as Q from '../props2.js';
import * as KOTA from '../kota.js';
import * as H from '../hidup.js';
import * as L from '../lomba.js';
import * as TP from '../tempe.js';

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
const h1 = (n) => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
export const looks = {
  BUGIS_M: [{ robe: '#e8e2d2', outfit: 'tee', hat: 'peci', sarung: true, bottom: '#7a2a4a' }, { robe: '#3a6ab8', outfit: 'tee', hair: 'side', bottom: '#2a2a30' }, { robe: '#c8a26a', outfit: 'tee', hat: 'caping', bottom: '#4a3a2a' }, { robe: '#a83a3a', outfit: 'tee', hair: 'slick', sarung: true, bottom: '#2a5a6a' }, { robe: '#f2f0e8', outfit: 'shirt', hat: 'peci', stubble: true, bottom: '#3a3a42' }, { robe: '#3a7a5a', outfit: 'tee', hair: 'spike', hairColor: '#2a2a30', bottom: '#3a3a3a' }, { robe: '#e8823a', outfit: 'tee', hair: 'mop', hairColor: '#2a2022', bottom: '#3a4a5a' }],
  BUGIS_W: [{ robe: '#c83a6a', outfit: 'dress', hat: 'kerudung', hatColor: '#f2e8d8' }, { robe: '#e8b84a', outfit: 'dress', hat: 'kerudung', hatColor: '#3a5a8a' }, { robe: '#3a8a6a', outfit: 'dress', hat: 'kerudung', hatColor: '#e8a0b8' }, { robe: '#7a3aa8', outfit: 'dress', hat: 'kerudung', hatColor: '#f4f0e6' }],
  SUNDA_M: [{ robe: '#2a2a30', outfit: 'shirt', hat: 'udeng', hatColor: '#5a3a22', sarung: true, bottom: '#4a3a2a' }, { robe: '#f2f0e8', outfit: 'tee', hat: 'peci', bottom: '#2a2a30' }, { robe: '#3a3a42', outfit: 'shirt', hat: 'udeng', hatColor: '#3a2a1a', bottom: '#2a2a30', mustache: true }, { robe: '#5a4a3a', outfit: 'tee', hat: 'caping', bottom: '#2a2a30' }],
  SUNDA_W: [{ robe: '#7a5a3a', outfit: 'dress', hat: 'kerudung', hatColor: '#e8e2d2' }, { robe: '#3a5a4a', outfit: 'dress', hat: 'kerudung', hatColor: '#c8a87a' }, { robe: '#8a3a3a', outfit: 'dress', hair: 'bun', hairColor: '#2a2022' }],
  KIDS: [{ robe: '#e8823a', outfit: 'tee', hair: 'tuft', bottom: '#3a4a6a' }, { robe: '#e84a6a', outfit: 'dress', hat: 'kerudung', hatColor: '#f4f0e6' }, { robe: '#3a8ae8', outfit: 'tee', hair: 'mop', bottom: '#2f2f38' }, { robe: '#f2d24a', outfit: 'tee', hair: 'bob', hairColor: '#2a2022', bottom: '#a83a3a' }],
  TURIS: [{ robe: '#f2d24a', outfit: 'tee', hair: 'mop', hairColor: '#e8c86a', bottom: '#3a6a8a', glasses: true }, { robe: '#e86a8a', outfit: 'dress', hair: 'bob', hairColor: '#c8a050' }],
};

const KIT_idSeed = (id) => { let h = 7; for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) % 9973; return h; }; // distinct seed per actor id (per-character takes/idle)

export function build(scene, { style = 'bugis', kebun = false, pinang = false, kerok = false, tempe = false } = {}) {
  const sunda = style === 'sunda', r = rng(sunda ? 41 : 42);
  const daySky = sky(scene, { top: '#4f9be0', mid: '#a6d4f2', bot: '#f4e6cc', seed: sunda ? 12 : 13 }), nightSky = skyNight(7);
  scene.fog = new THREE.Fog('#e6dccc', 70, 420);
  const sun = daylight(scene, { dir: [-40, 60, 30], k: 3.2, size: 45, target: [0, 0, 0], color: '#ffdcae', hemi: ['#cfe6ff', '#8a7050', 0.65], map: 2048 }); sun.shadow.camera.far = 300; sun.shadow.camera.updateProjectionMatrix();
  const hemi = scene.children.find((o) => o.isHemisphereLight);
  // ------------------------------------------------------------- terrain
  const groundY = sunda
    ? (x, z) => { if (x > 34 && x < 46) return -2.2 + Math.abs(x - 40) * 0.12; if (x >= 46) return sm((x - 46) / 40) * 26 + Math.sin(z * 0.08) * 1.5; if (x < -26) return sm((-x - 26) / 46) * 24 + Math.sin(z * 0.05) * 1.2; return Math.floor((x + 28) / 14) * -0.5 + 0.8; }
    : (x, z) => Math.sin(x * 0.03) * Math.sin(z * 0.025) * 0.6 + sm((Math.abs(x) - 120) / 80) * 18;
  const grassT = TEX.grass(), sandT = TEX.sand();
  const landM = new THREE.MeshStandardMaterial({ map: grassT.map.clone(), normalMap: grassT.normalMap.clone(), vertexColors: true, roughness: 1 });
  const dirtMap = sandT.map.clone(); for (const t of [landM.map, landM.normalMap, dirtMap]) { t.needsUpdate = true; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(200, 200); }
  landM.onBeforeCompile = (sh) => { sh.uniforms.dirtMap = { value: dirtMap }; sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute float dirt; varying float vDirt;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvDirt = dirt;'); sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D dirtMap; varying float vDirt;').replace('#include <map_fragment>', '#ifdef USE_MAP\n  vec4 sampledDiffuseColor = mix(texture2D(map, vMapUv), texture2D(dirtMap, vMapUv * 1.3) * vec4(0.82, 0.72, 0.6, 1.0), vDirt);\n  diffuseColor *= sampledDiffuseColor;\n#endif'); };
  const dirtAt = sunda ? (x, z) => (Math.abs(x) < 26 && Math.abs(z) < 44 ? 0.55 : 0) : (x, z) => (Math.abs(x) < 3.2 ? 1 : Math.abs(x) < 4.5 ? 0.5 : 0);
  { const g = new THREE.PlaneGeometry(800, 800, 240, 240); g.rotateX(-Math.PI / 2); const p = g.attributes.position, cols = [], dt = [];
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), y = groundY(x, z); p.setY(i, y); const n = 0.92 + 0.1 * Math.sin(x * 0.11) * Math.sin(z * 0.09); cols.push(n, n, n); dt.push(dirtAt(x, z)); }
    g.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3)); g.setAttribute('dirt', new THREE.Float32BufferAttribute(dt, 1)); g.computeVertexNormals(); const m = new THREE.Mesh(g, landM); m.receiveShadow = true; scene.add(m); }
  // rice paddies: flat water-glinting plots with green rice tufts (instanced)
  const paddies = (cx, cz, nx, nz, y0, stepY = 0) => { const wM = new THREE.MeshStandardMaterial({ color: '#6a8a5a', roughness: 0.2, metalness: 0.1 }), tufts = []; for (let i = 0; i < nx; i++) for (let k = 0; k < nz; k++) { const x = cx + i * 9, z = cz + k * 7, y = (y0 ?? groundY(x, z)) + (stepY ? i * stepY : 0) + 0.05; const pl = new THREE.Mesh(new THREE.BoxGeometry(8.4, 0.12, 6.4), wM); pl.position.set(x, y, z); pl.receiveShadow = true; scene.add(pl); const bund = new THREE.Mesh(new THREE.BoxGeometry(8.8, 0.25, 6.8), MAT.color('#6a5a3a', 1)); bund.position.set(x, y - 0.08, z); scene.add(bund); for (let a = 0; a < 7; a++) for (let b = 0; b < 5; b++) tufts.push({ x: x - 3.6 + a * 1.2, y, z: z - 2.6 + b * 1.3 }); }
    const im = new THREE.InstancedMesh(new THREE.ConeGeometry(0.28, 0.75, 5), MAT.color('#7ab84a', 0.9), tufts.length), d = new THREE.Object3D(); tufts.forEach((t, i) => { d.position.set(t.x, t.y + 0.37, t.z); d.rotation.set(0, i, 0); d.updateMatrix(); im.setMatrixAt(i, d.matrix); }); im.castShadow = true; scene.add(im); };
  const actorsGroundY = (x, z) => groundY(x, z);
  // ------------------------------------------------------------- village
  const houses = [], lamps = [], laneL = [], townParts = []; let townWalls = null;
  const fx = particles(scene, 3000);
  let moving = null, bambu = [];
  const bamboo = (x, z, s = 1, seed = 1) => { const g = new THREE.Group(), rr = rng(seed); for (let i = 0; i < 9; i++) { const c = cyl(0.06 * s, 0.07 * s, (8 + rr() * 4) * s, MAT.color(['#7a9a3a', '#8aa84a', '#6a8a2a'][i % 3], 0.6), (rr() - 0.5) * 1.6 * s, 0, (rr() - 0.5) * 1.6 * s, g, 6); c.rotation.set((rr() - 0.5) * 0.3, 0, (rr() - 0.5) * 0.3); } const lm = MAT.leaves('#7ab84a'); for (let i = 0; i < 18; i++) { const c = new THREE.Mesh(new THREE.PlaneGeometry(2.4 * s, 2.4 * s), lm); c.position.set((rr() - 0.5) * 3 * s, (5 + rr() * 6) * s, (rr() - 0.5) * 3 * s); c.rotation.set(rr() * 3, rr() * 3, 0); c.castShadow = true; g.add(c); } g.position.set(x, groundY(x, z), z); scene.add(g); return g; };
  if (!sunda) {
    const road = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 400), new THREE.MeshStandardMaterial({ map: dirtMap, color: '#c8b08a', roughness: 1, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 })); road.rotation.x = -Math.PI / 2; road.position.y = 0.05; road.receiveShadow = true; scene.add(road);
    let i = 0; for (const side of [-1, 1]) for (let z = -130; z <= 130; z += 15) { if ((side > 0 && z > -12 && z < 16) || (side < 0 && z > 24 && z < 56)) { i++; continue; } const h = Q.rumahPanggung({ style: 'bugis', seed: i + 1, w: 7 + (i % 3) * 0.6, d: 8 + (i % 2) }); h.rotation.y = side < 0 ? Math.PI / 2 : -Math.PI / 2; h.position.set(side * 14, groundY(side * 14, z), z); scene.add(h); houses.push(h); i++; }
    for (let k = 0; k < 2; k++) for (const side of [-1, 1]) for (let z = -120; z <= 120; z += 17) { const x = side * (32 + k * 18) + (h1(z + k) - 0.5) * 4; const h = Q.rumahPanggung({ style: 'bugis', seed: 100 + z + k * 7 + side, w: 7, d: 8 }); h.rotation.y = (side < 0 ? Math.PI / 2 : -Math.PI / 2) + (h1(z * 3) - 0.5) * 0.3; h.position.set(x, groundY(x, z), z); scene.add(h); houses.push(h); }
    moving = Q.rumahPanggung({ style: 'bugis', seed: 77, w: 6.5, d: 7.5, poles: 5, wall: '#8a5a34' }); scene.add(moving); if (pinang) moving.visible = false;
    paddies(70, -100, 6, 30, null); paddies(-122, -100, 6, 30, null);
    const tenda = Q.tenda('#2f6ab8', '#f2f0e8', 3); tenda.position.set(-8, 0, 30); scene.add(tenda); const t2 = Q.tenda('#e8323a', '#f2f0e8', 5); t2.position.set(-11.5, 0, 33); scene.add(t2);
    for (const [x, z] of [[-9, 28], [-12, 31], [-7.5, 33.5]]) { cyl(0.45, 0.4, 0.5, MAT.color('#3a3a40', 0.4, 0.6), x, 0.3, z, scene, 14); for (const a of [0, 2.1, 4.2]) box(0.15, 0.3, 0.15, MAT.color('#5a5a5a'), x + Math.cos(a) * 0.4, 0, z + Math.sin(a) * 0.4, scene); }
  } else {
    // terraces of uniform houses (3 terraces × rows), all facing north–south (front ±z)
    let i = 0; for (const tx of [-21, -7, 7, 21]) for (let z = -36; z <= 36; z += 11) { if ((tx === 7 && Math.abs(z) < 2) || (tempe && tx === 7 && (z === -25 || z === -14))) { i++; continue; } const h = Q.rumahPanggung({ style: 'sunda', seed: i + 3, w: 6.0, d: 5.0 }); h.rotation.y = (z < 0 ? 0 : Math.PI); h.position.set(tx + (h1(i) - 0.5) * 0.5, groundY(tx, z), z); scene.add(h); houses.push(h); i++; }
    for (const tx of [-14, 0, 14]) { const w = mbox(0.6, 0.7, 88, MAT.plaster('#7a7466', 1, 20), 1); w.position.set(tx, groundY(tx + 0.5, 0) - 0.1, 0); scene.add(w); }  // stone terrace walls
    // stairs down the west hill: steps + railing following the slope
    for (let k = 0; k < 160; k++) { const x = -28 - k * 0.32, z = -44 - Math.sin(k * 0.04) * 6, y = groundY(x, z); box(1.6, 0.18, 0.34, MAT.plaster('#9a948a', 1, 1), x, y - 0.05, z, scene).rotation.y = Math.PI / 2 + Math.cos(k * 0.04) * 0.24; if (k % 4 === 0) { cyl(0.04, 0.04, 1.0, MAT.color('#c8c8c8', 0.4, 0.6), x, y, z - 1.0, scene, 6); } }
    // greenery + rest huts along the stairs so the slope isn't bare
    { const tr = [], pl = []; for (let k = 0; k < 150; k += 2) { const x = -28 - k * 0.32, z0 = -44 - Math.sin(k * 0.04) * 6; for (const sd of [-1]) { const z = z0 + sd * (3 + h1(k * 7 + sd) * 9); if (h1(k + sd * 3) < 0.55) tr.push({ x, y: groundY(x, z), z, s: 0.8 + h1(k * 3) * 0.6 }); else pl.push({ x, y: groundY(x, z), z, s: 0.7 + h1(k) * 0.4, lean: (h1(k * 5) - 0.5) * 0.3, ry: k }); } } KOTA.trees(scene, tr); KOTA.palms(scene, pl); }
    for (const k of [40, 90, 135]) { const x = -28 - k * 0.32, z = -44 - Math.sin(k * 0.04) * 6 - 3.2, sg = Q.rumahPanggung({ style: 'sunda', seed: 200 + k, w: 3, d: 2.6, post: 0.4 }); sg.position.set(x, groundY(x, z), z); scene.add(sg); houses.push(sg); }
    for (let k = 0; k < 18; k++) bamboo(-34 - h1(k) * 40, -66 - h1(k * 3) * 14, 0.8, 50 + k);
    // river + stones + bamboo; forbidden forest on the far bank (dense trees)
    const river = P.got ? null : null; const water = new THREE.Mesh(new THREE.PlaneGeometry(10, 400, 10, 200), new THREE.MeshPhysicalMaterial({ color: '#4a7a6a', roughness: 0.12, clearcoat: 0.5 })); water.rotation.x = -Math.PI / 2; water.position.set(40, -1.7, 0); scene.add(water); bambu.push(water);
    for (let k = 0; k < 40; k++) { const b = Q.batu(3, k); b.position.set(35 + h1(k) * 10, -1.8, -180 + k * 9); b.scale.setScalar(0.6); scene.add(b); }
    for (let k = 0; k < 22; k++) bamboo(32 + (h1(k * 3) - 0.5) * 3, -150 + k * 14, 1, k);
    const forest = []; for (let k = 0; k < 360; k++) { const x = 48 + h1(k * 1.3) * 90, z = (h1(k * 2.7) - 0.5) * 360; forest.push({ x, y: groundY(x, z), z, s: 1.2 + h1(k) * 0.9, col: ['#ffffff', '#d8ecc0', '#c8e0b0'][k % 3] }); } KOTA.trees(scene, forest);
    paddies(-62, -160, 4, 9, null); paddies(-62, 60, 4, 10, null);
    // fish ponds by the village
    for (let k = 0; k < 4; k++) { const pd = new THREE.Mesh(new THREE.BoxGeometry(7, 0.1, 5.5), new THREE.MeshPhysicalMaterial({ color: '#5a7a5a', roughness: 0.1, clearcoat: 0.6 })); pd.position.set(24, 0.15, -30 + k * 7); scene.add(pd); box(7.4, 0.3, 5.9, MAT.color('#6a5a3a'), 24, -0.05, -30 + k * 7, scene); }
    // town on the ridge (electric lights at night) — instanced boxes
    const town = KOTA.layout({ x0: -150, x1: -66, z0: -150, z1: 150, groundY, ok: (x, z) => groundY(x, z) > 16, seed: 5, block: 24, density: 0.9 }); const th = KOTA.houses(scene, town.houses); KOTA.trees(scene, town.trees); townWalls = th && th.walls.material; townParts.push(...Object.values(th || {}));
    for (let k = 0; k < 160; k++) { const x = -70 - h1(k) * 80, z = (h1(k * 1.9) - 0.5) * 300; if (groundY(x, z) < 15) continue; const l = new THREE.Mesh(new THREE.SphereGeometry(0.7, 6, 4), MAT.glow(k % 3 ? '#fff2c0' : '#cfe8ff', 0)); l.position.set(x, groundY(x, z) + 4.5, z); scene.add(l); lamps.push(l); }
    // village mosque + balai (ijuk roofs)
    const mq = Q.rumahPanggung({ style: 'sunda', seed: 91, w: 7, d: 6 }); mq.position.set(7.5, groundY(7.5, 0), 0); scene.add(mq); houses.push(mq);
  }
  // shared greenery: palms, bananas, bushes, chickens, birds
  for (let k = 0; k < (sunda ? 40 : 90); k++) { const x = (h1(k * 3.3) - 0.5) * (sunda ? 60 : 110), z = (h1(k * 5.1) - 0.5) * 260; if (!sunda && Math.abs(x) < 5) continue; if (sunda && (Math.abs(x) < 25 && Math.abs(z) < 42)) continue; const q = k % 4, o = q === 0 ? P.kelapa(7 + h1(k) * 3, 300 + k, (h1(k * 2) - 0.5)) : q === 1 ? P.pisang(3.2, 300 + k) : q === 2 ? P.semak(1.1, 300 + k) : P.pohon(1.1 + h1(k) * 0.5, 300 + k); o.position.set(x, groundY(x, z), z); scene.add(o); }
  { const far = []; for (let k = 0; k < 220; k++) { const side = k % 2 ? 1 : -1, x = side * (70 + h1(k * 7.7) * 150), z = (h1(k * 3.1) - 0.5) * 400; if (sunda && x > 30) continue; far.push({ x, y: groundY(x, z), z, s: 0.8 + h1(k) * 0.5, lean: (h1(k * 2) - 0.5) * 0.3, ry: k }); } KOTA.palms(scene, far); }
  const chickens = []; for (let k = 0; k < 8; k++) { const x = (sunda ? -10 : 0) + (h1(k * 9) - 0.5) * 8, z = (h1(k * 4) - 0.5) * 30; const a = P.ayam(k % 3 ? '#f2ebe0' : '#8a4a2a', k); a.position.set(x, groundY(x, z) + 0.02, z); a.rotation.y = k; scene.add(a); chickens.push(a); }
  const birds = P.burung(10, [0, 26, 0], 30, 4); scene.add(birds);
  // ---- life layer: ground cover, animals, warungs, traffic (hidup.js)
  if (!sunda) H.ground(scene, { x0: -70, x1: 70, z0: -140, z1: 140, groundY, ok: (x, z) => Math.abs(x) > 4.2 && !(x > 6 && x < 22 && z > -6 && z < 8) && !(x < -6 && x > -22 && z > 30 && z < 50), n: 4200, seed: 3 });
  else { H.ground(scene, { x0: -26, x1: 30, z0: -46, z1: 46, groundY, ok: (x, z) => [-14, 0, 14].every((lx) => Math.abs(x - lx) > 2.6) && ![-21, -7, 7, 21].some((hx) => Math.abs(x - hx) < 3.6), n: 1800, seed: 4 }); H.ground(scene, { x0: -90, x1: 34, z0: -170, z1: 170, groundY, ok: (x, z) => !(Math.abs(x) < 27 && Math.abs(z) < 46), n: 4200, seed: 5 }); }
  const anim = [];
  const addA = (o, x, z, ry = 0) => { o.position.set(x, groundY(x, z) + 0.02, z); o.rotation.y = ry; scene.add(o); anim.push(o); return o; };
  for (let k = 0; k < 7; k++) addA(H.kambing(['#f2ebe0', '#3a2a22', '#a8784a'][k % 3]), (sunda ? -40 : 22) + (h1(k * 3) - 0.5) * 14, (sunda ? 70 : -40) + (h1(k * 5) - 0.5) * 18, k);
  for (let k = 0; k < 3; k++) addA(H.sapi(['#e8dcc8', '#8a5a34', '#f2ebe0'][k]), (sunda ? -62 : 60) + k * 4, (sunda ? 40 : 30) + k * 3, k * 2);
  for (let k = 0; k < 3; k++) addA(H.bebek(6 + k), (sunda ? 24 : -8 + k * 16), (sunda ? -36 + k * 9 : -60 + k * 50), k * 1.3);
  for (let k = 0; k < 4; k++) addA(H.kucing(['#e8a03a', '#2a2a30', '#f2ebe0', '#a8784a'][k]), (sunda ? [-17, -3, 11, 17][k] : [-9.5, 9.5, -9.5, 9.5][k]), (sunda ? -20 + k * 12 : -30 + k * 20), k);
  const ball = H.bola(); scene.add(ball); const pitch = sunda ? [-62, -100] : [-23, 7];
  if (!sunda) { for (const [x, z, r2] of [[-6.5, -24, Math.PI / 2], [6.5, 52, -Math.PI / 2], [-6.5, 78, Math.PI / 2]]) { const w = P.warung(9 + x); w.position.set(x, groundY(x, z), z); w.rotation.y = r2; scene.add(w); } for (const [x, z, c] of [[-4.6, kerok ? -30 : -8, '#2f8ab8'], [4.6, 64, '#e8823a']]) { const g = Q.gerobak(c, c === '#2f8ab8' ? 'BAKSO' : 'ES TEH'); g.position.set(x, groundY(x, z), z); g.rotation.y = Math.PI / 2; scene.add(g); } for (const [x, z] of [[-5, 96], [5, -70], [-5, -100]]) { const t2 = Q.tenda(['#e8323a', '#2f6ab8', '#2fa86a'][Math.abs(z) % 3], '#f2f0e8', z); t2.position.set(x, groundY(x, z), z); scene.add(t2); } }
  const riders = sunda ? looks.SUNDA_M : looks.BUGIS_M;
  const traf = H.traffic(scene, sunda ? [{ pts: [[-104, -170], [-104, 170]], kind: 'motor', n: 8 }, { pts: [[-118, -170], [-118, 170]], kind: 'mobil', n: 5 }, { pts: [[-36, -170], [-36, -60]], kind: 'sepeda', n: 2 }] : [{ pts: [[0, -140], [0, 140]], kind: 'motor', n: 6, speed: 5 }, { pts: [[0, -140], [0, 140]], kind: 'delman', n: 3 }, { pts: [[0, -140], [0, 140]], kind: 'sepeda', n: 4 }], groundY, riders);
  // ---- every house gets lived-in props (baked into one batch)
  const dressG = new THREE.Group(); scene.add(dressG);
  houses.forEach((h, i) => { if (i > 90) return; H.dressHouse(scene, h, groundY, 500 + i, { motor: !sunda && !pinang }).forEach((o) => dressG.attach(o)); });
  const smokeFrom = houses.filter((h, i) => i % 4 === 1).slice(0, 14).map((h) => [h.position.x + (h1(h.position.z) - 0.5) * 2, h.position.y + (h.userData.top || 6) - 0.4, h.position.z]);
  const flutter = []; for (let k = 0; k < 40; k++) flutter.push([(h1(k * 3.1) - 0.5) * (sunda ? 50 : 60), (h1(k * 5.7) - 0.5) * (sunda ? 80 : 200), ['#f2d24a', '#f4f0f0', '#e86a9a', '#6ac8f2'][k % 4]]);
  // ---- coffee plantation (kopi luwak story): bushes on the hills, luwaks, drying mats, a colonial office on the ridge
  const luwaks = [], modernParts = [];
  if (kebun) {
    const camSpots = [[-40, 12], [-42.5, 13.5], [-46, 0], [-48, -6], [-50, 20], [-56, 22], [-43, -1], [-34, 18], [-36, 15], [-42, 4], [-44, 28], [-51, 26]]; H.kopi(scene, { x0: -70, x1: -28, z0: -150, z1: 150, groundY, ok: (x, z) => !(z < -36 && z > -64 && x > -80) && camSpots.every(([cx, cz]) => Math.hypot(x - cx, z - cz) > 3.2), n: 1100, seed: 21 }); H.kopi(scene, { x0: 48, x1: 90, z0: -120, z1: 120, groundY, n: 500, seed: 22 }); H.kopi(scene, { x0: -26, x1: 30, z0: 50, z1: 90, groundY, n: 300, seed: 23 });
    for (const [x, z, ry] of [[-47.5, -10.5, 0.4], [-48.6, -7.2, 2.2], [-52, 17.5, -0.6], [-50.8, 19.4, 2.8], [-46.8, -1.2, 1.4], [-55, 4, 0.2]]) { const l = H.luwak(); l.scale.setScalar(1.3); l.position.set(x, groundY(x, z) + 0.05, z); l.rotation.y = ry; scene.add(l); luwaks.push(l); }
    const mm = new THREE.MeshStandardMaterial({ color: '#7a4a2a', roughness: 1 }); for (let k = 0; k < 8; k++) { const x = [-17, -3, 11, 17][k % 4] + 0.5, z = -30 + k * 8; const m = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.06, 1.6), MAT.color('#c9a462', 0.9)); m.position.set(x, groundY(x, z) + 0.04, z); m.receiveShadow = true; scene.add(m); const bn = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.05, 1.4), mm); bn.position.set(x, groundY(x, z) + 0.09, z); scene.add(bn); }
    const kantor = P.rumah({ w: 12, d: 8, h: 3.4, wall: '#f2f0e6', trim: '#2f5a3a', teras: 2.5, seed: 77, no: 1 }); kantor.position.set(-62, groundY(-62, 20), 20); kantor.rotation.y = Math.PI / 2; scene.add(kantor); houses.push(kantor);
  }
  // ---- Agustusan (panjat pinang story): a field with the greased pole, red-white decor; colonial grandstand for sepia
  const PIN = { x: 14, z: 2 }, lombaNow = new THREE.Group(), lombaOld = new THREE.Group(), lombaAnim = [];
  let poleNow = null, poleOld = null, tribunY = 0;
  if (pinang) {
    lombaNow.userData.noBake = lombaOld.userData.noBake = true; scene.add(lombaNow, lombaOld);
    const putN = (o, x, z, ry = 0, grp = lombaNow) => { o.position.set(x, groundY(x, z), z); o.rotation.y = ry; grp.add(o); if (o.userData.wave && !o.userData.tick) o.userData.tick = o.userData.wave; if (o.userData.tick) lombaAnim.push(o); return o; };
    poleNow = putN(L.pinang(9, 'now', 3), PIN.x, PIN.z); poleOld = putN(L.pinang(9, 'kolonial', 4), PIN.x, PIN.z, 0, lombaOld);
    // red-white bunting zig-zagging across the road between the houses, and around the field
    for (let z = -70; z <= 70; z += 7) lombaNow.add(L.bunting(new THREE.Vector3(-10.5, 4.6, z), new THREE.Vector3(10.5, 4.6, z + 3.5), { sag: 0.9 }));
    for (let k = 0; k < 8; k++) { const a0 = k / 8 * Math.PI * 2, a1 = (k + 1) / 8 * Math.PI * 2; lombaNow.add(L.bunting(new THREE.Vector3(PIN.x + Math.cos(a0) * 9.5, 4.5, PIN.z + Math.sin(a0) * 9.5), new THREE.Vector3(PIN.x + Math.cos(a1) * 9.5, 4.5, PIN.z + Math.sin(a1) * 9.5), { sag: 0.35 })); }
    for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; putN(L.umbul(4.2, ['#d8202a', '#f4f4f0'], k), PIN.x + Math.cos(a) * 9.5, PIN.z + Math.sin(a) * 9.5); }
    const UC = [['#d8202a', '#f4f4f0'], ['#f2c23a', '#2a8a4a', '#d8202a'], ['#2a6ab8', '#f4f4f0', '#e84a6a'], ['#e8823a', '#f2d24a']];
    for (let z = -84; z <= 84; z += 8) for (const sx of [-1, 1]) putN(L.umbul(7 + h1(z + sx) * 1.5, UC[Math.floor(h1(z * 3 + sx) * 4)], z + sx), sx * 4.3, z + (sx > 0 ? 4 : 0), sx > 0 ? Math.PI : 0);
    putN(L.spanduk('DIRGAHAYU REPUBLIK INDONESIA', 8.4, 1.0, 4.4), 0, -16); putN(L.spanduk('DIRGAHAYU REPUBLIK INDONESIA', 8.4, 1.0, 4.4), 0, 40, Math.PI);
    putN(L.spanduk('LOMBA 17 AGUSTUS', 6, 0.9, 3.0, { bg: '#f4f0e6', fg: '#c8202a', border: '#c8202a' }), PIN.x + 10.5, PIN.z, -Math.PI / 2);
    for (const [x, z] of [[-10.5, -18], [10.5, 30], [-10.5, 30], [10.5, -32], [-10.5, 58], [10.5, 66], [-10.5, -50], [10.5, -60]]) { const b = putN(Q.bendera(6.5), x, z); }
    // tent with plastic chairs + speakers, a kerupuk line, sacks for the sack race, a snack stall
    { const tt = new THREE.Group(), cm = MAT.color('#c8c8cc', 0.3, 0.6); for (const x of [-3, 3]) for (const z of [-2, 2]) cyl(0.05, 0.05, 2.6, cm, x, 0, z, tt, 6); const rf = new THREE.Mesh(new THREE.BoxGeometry(6.6, 0.08, 4.6), MAT.color('#2a6ab8', 0.8)); rf.position.y = 2.65; rf.castShadow = true; tt.add(rf); const vl = new THREE.Mesh(new THREE.PlaneGeometry(6.6, 0.5), MAT.color('#f4f0e6', 0.9)); vl.position.set(0, 2.4, 2.32); tt.add(vl);
      for (let i = 0; i < 12; i++) { const ch = new THREE.Group(), c = ['#c8323a', '#2a6ab8', '#2a8a4a'][i % 3]; box(0.42, 0.05, 0.42, MAT.color(c, 0.4), 0, 0.42, 0, ch); box(0.42, 0.45, 0.05, MAT.color(c, 0.4), 0, 0.45, -0.19, ch); for (const ax of [-0.18, 0.18]) for (const az of [-0.18, 0.18]) box(0.04, 0.42, 0.04, MAT.color(c, 0.4), ax, 0, az, ch); ch.position.set(-2.4 + (i % 6) * 0.95, 0, -0.6 + Math.floor(i / 6) * 1.1); tt.add(ch); }
      for (const x of [-2.9, 2.9]) { box(0.5, 1.0, 0.45, MAT.color('#1e1e22', 0.5), x, 0, 1.9, tt); cyl(0.16, 0.16, 0.02, MAT.color('#4a4a52'), x, 0.65, 2.13, tt, 12).rotation.x = Math.PI / 2; }
      box(1.4, 0.75, 0.6, MAT.color('#f4f0e6', 0.8), 0, 0, 1.7, tt); putN(tt, PIN.x - 2, PIN.z - 12.2, 0); }
    putN(L.kerupukLine(6, 1.0), PIN.x - 1, PIN.z + 11.5); putN(Q.karung(6, 8), PIN.x + 7.5, PIN.z + 10.5); putN(Q.tenda('#e8323a', '#f4f0e6', 9), PIN.x - 8, PIN.z + 9);
    putN(Q.gerobak('#e8823a', 'ES'), PIN.x + 6.5, PIN.z - 10.5, -0.4);
    // colonial: grandstand for the Dutch, tricolour bunting
    const tb = L.tribun(10, 3.6); putN(tb, PIN.x + 9.5, PIN.z, -Math.PI / 2, lombaOld); tribunY = groundY(PIN.x + 9.5, PIN.z) + tb.userData.deckY;
    for (let k = 0; k < 3; k++) lombaOld.add(L.bunting(new THREE.Vector3(PIN.x + 7.6, 4.9, PIN.z - 5), new THREE.Vector3(PIN.x + 7.6, 4.9, PIN.z + 5), { sag: 0.2 + k * 0.15, cols: ['#b8202a', '#f4f4f0', '#2a4aa8'] }));
    for (const z of [-5.5, 5.5]) { const f = L.flag3(5.5, ['#b8202a', '#f4f4f0', '#2a4aa8']); putN(f, PIN.x + 11.5, PIN.z + z, Math.PI, lombaOld); }
    lombaOld.visible = false;
  }
  // ---- tempe home industry (opts.tempe): open shed with stoves, barrels, racks, US soybean sacks; a pickup, a gorengan cart
  const WS = { x: 7, z: -19.5 }, tempeNow = new THREE.Group(), tempeOld = new THREE.Group(), steamAt = [], fireAt = [], carrySacks = []; let wokAt = null;
  if (tempe) {
    const gy0 = groundY(WS.x, WS.z); const put = (o, dx, dz, ry = 0, grp = tempeNow) => { o.position.set(WS.x + dx, groundY(WS.x + dx, WS.z + dz), WS.z + dz); o.rotation.y = ry; grp.add(o); return o; };
    put(TP.shed(6, 9, 2.8), 0, 0);
    for (const dz of [-3.0, -1.3]) { const t = put(TP.tungku(true), 1.6, dz, -Math.PI / 2); steamAt.push([WS.x + 1.6, gy0 + 1.75, WS.z + dz]); fireAt.push([WS.x + 1.6 - 0.75, gy0 + 0.3, WS.z + dz]); }
    [[-0.5, 2.2, '#2a6ac8'], [0.25, 2.65, '#2a6ac8'], [-1.15, 2.95, '#3a8ae8'], [0.4, 1.7, '#2a6ac8']].forEach(([dx, dz, c]) => put(TP.tong(c), dx, dz));
    put(TP.rak(1.8, 2.0, 0.55, 1), 2.6, 1.0, Math.PI / 2); put(TP.rak(1.8, 2.0, 0.55, 2), 2.6, 3.1, Math.PI / 2);
    put(TP.meja(1), -1.5, 0.6, Math.PI / 2); { const b = put(P.lincak(1.8), -2.2, 0.6, Math.PI / 2); }
    for (const [dx, dz] of [[-2.3, -2.6], [-2.0, -3.5], [-0.3, -3.8], [0.4, -0.2]]) { const t = put(TP.tampah(0.45), dx, dz, dz); t.position.y += 0.02; }
    { const bb = put(P.lincak(1.6), -0.4, -2.9, 0); for (const dx of [-0.45, 0.45]) { const t = TP.tampah(0.38); t.position.set(dx, 0.47, 0); bb.add(t); } }
    put(TP.karung(9, 1), -2.3, 3.7, 0.2); put(TP.karung(6, 2), 2.1, -4.0, -0.1); put(TP.karung(5, 4), -2.6, -4.2, 0.4);
    put(H.kayuBakar(), 2.7, -4.1); put(H.kayuBakar(), 2.8, -1.9, 0.3);
    put(L.spanduk('TEMPE "SARI KEDELE"', 4.2, 0.75, 3.35, { bg: '#2a6a3a', fg: '#f8f2d8', border: '#f2d24a' }), -3.05, -1.5, -Math.PI / 2);
    const gr = put(TP.gorengan(), -4.8, 9.0, -Math.PI / 2); wokAt = [gr.position.x, gr.position.y + 1.6, gr.position.z + 0.35];
    for (let k = 0; k < 2; k++) { const sm = TP.karung(1, 9 + k); sm.visible = false; scene.add(sm); carrySacks.push(sm); }
    // the old way (sepia, Serat Centhini era): clay pot on a wood fire, trays and leaves in the open yard
    { const t = put(TP.tungku(false), 1.0, -2.0, -Math.PI / 2, tempeOld); steamAt.push([WS.x + 1.0, gy0 + 1.4, WS.z - 2.0]); fireAt.push([WS.x + 0.25, gy0 + 0.3, WS.z - 2.0]);
      for (const [dx, dz] of [[-1.2, -0.4], [-0.6, 0.5], [-1.6, 1.4], [0.2, 1.2]]) put(TP.tampah(0.45), dx, dz, dx, tempeOld); put(P.tikar(2.2, 1.6, '#a87a3a', '#e8d8a8'), -1.0, 2.6, 0, tempeOld); put(H.kayuBakar(), 1.8, -3.4, 0, tempeOld); }
    scene.add(tempeNow); scene.add(tempeOld); tempeOld.visible = false;
  }
  // ---- kerokan corner (opts.kerok): a bamboo bale in front of a stilt house, tea, oil, coin, a hanging bulb
  const KER = { x: -8.4, z: -8.2 }, kerLights = [];
  if (kerok) {
    const g = new THREE.Group(), gy = groundY(KER.x, KER.z);
    const bl = P.lincak(2.4); bl.rotation.y = Math.PI / 2; g.add(bl);
    const tk = P.tikar(2.2, 1.6, '#2a6a8a', '#e8c86a'); tk.position.set(1.6, 0.01, 0.2); g.add(tk);
    const wm = MAT.color('#f4f0e6', 0.4), gl = MAT.color('#c8783a', 0.2, 0, 0.6);
    cyl(0.045, 0.04, 0.11, MAT.color('#e8e8f0', 0.15), 0.25, 0.45, -0.95, g, 10); cyl(0.04, 0.04, 0.08, gl, 0.25, 0.46, -0.95, g, 10);   // glass of tea
    cyl(0.045, 0.045, 0.2, MAT.color('#2a8a4a', 0.25), -0.25, 0.45, 0.95, g, 10); cyl(0.02, 0.02, 0.05, MAT.color('#e8c83a', 0.3), -0.25, 0.65, 0.95, g, 8);   // minyak kayu putih
    cyl(0.03, 0.03, 0.006, MAT.color('#d8b860', 0.25, 0.9), -0.1, 0.455, 0.85, g, 16);   // coin
    box(0.5, 0.12, 0.32, MAT.fabric ? MAT.fabric('#c83a5a', 'batik', '#f2e0a8') : wm, 0.1, 0.45, 1.05, g);   // folded sarung / pillow
    box(0.36, 0.05, 0.26, MAT.color('#3a3a42', 0.6), 1.9, 0.02, -0.4, g); cyl(0.07, 0.06, 0.09, MAT.color('#f2f0ea', 0.3), 1.9, 0.07, -0.4, g, 10);   // tray + teapot
    const pole = cyl(0.04, 0.04, 2.7, MAT.wood('#6a4428', 1, 1, 2), -0.9, 0, -1.3, g, 6); const arm = box(1.2, 0.05, 0.05, MAT.wood('#6a4428', 1, 1, 2), -0.4, 2.62, -1.3, g);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 8), MAT.glow('#fff0c0', 0)); bulb.position.set(0.1, 2.35, -1.3); g.add(bulb); lamps.push(bulb);
    cyl(0.005, 0.005, 0.25, MAT.color('#1a1a1e'), 0.1, 2.4, -1.3, g, 4);
    g.position.set(KER.x, gy, KER.z); scene.add(g);
    const l = new THREE.PointLight('#ffc27a', 0, 14, 1.5); l.position.set(KER.x + 0.1, gy + 2.3, KER.z - 1.3); scene.add(l); kerLights.push(l);
    const l2 = new THREE.PointLight('#ffb870', 0, 18, 1.6); l2.position.set(0, groundY(0, -20) + 4, -20); scene.add(l2); kerLights.push(l2);
    const l3 = new THREE.PointLight('#ffb870', 0, 18, 1.6); l3.position.set(-2, groundY(0, 6) + 4, 8); scene.add(l3); kerLights.push(l3);
  }
  // static batching: each detailed house / tree becomes a few draw calls
  for (const h of houses) bake(h); if (moving) bake(moving); bake(dressG); for (const c of [...tempeNow.children, ...tempeOld.children]) if (!c.userData.tick) bake(c);
  scene.children.filter((o) => o.isGroup && o !== dressG && o !== tempeNow && o !== tempeOld && !carrySacks.includes(o) && !houses.includes(o) && o !== moving && !chickens.includes(o) && !anim.includes(o) && !o.userData.tick).forEach((o) => bake(o));
  if (sunda) for (const [x, z] of [[-14, -22], [0, 0], [14, 22], [0, -30], [-14, 26]]) { const l = new THREE.PointLight('#ffb870', 0, 24, 1.4); l.position.set(x, groundY(x, z) + 3.2, z); scene.add(l); laneL.push(l); }   // warm glow pooling in the lanes at night
  // night: oil lamps in the village (warm points), the ridge town electric
  const oil = []; if (sunda) for (const h of houses) { const l = new THREE.PointLight('#ffb060', 0, 7, 1.8); l.position.set(h.position.x, h.position.y + 1.6, h.position.z + (h.rotation.y ? -3.0 : 3.0)); scene.add(l); oil.push(l); if (oil.length > 12) break; }

  // ------------------------------------------------------------- story state
  const st = { time: 'day', acts: [], grade: {}, move: null, focus: [0, 0, 45], ball: pitch };
  const actors = new Map(); const getActor = (id, h, res, step) => { if (!actors.has(id)) actors.set(id, charBillboard(scene, { height: h, res, light: 0.5, step })); return actors.get(id); };
  let lastTime = '';
  const applyTime = () => { if (st.time === lastTime) return; lastTime = st.time; const night = st.time === 'night';
    scene.background = scene.environment = night ? nightSky : daySky; scene.environmentIntensity = night ? 0.2 : 0.45; sun.color.set(night ? '#8aa0e8' : '#ffdcae'); sun.intensity = night ? 0.45 : 3.2; hemi.color.set(night ? '#2a3a70' : '#cfe6ff'); hemi.groundColor.set(night ? '#14100c' : '#8a7050'); hemi.intensity = night ? 0.35 : 0.65; scene.fog.color.set(night ? '#101830' : '#e6dccc');
    for (const l of oil) l.intensity = night ? 12 : 0; kerLights.forEach((l, i) => { l.intensity = night ? (i ? 14 : 20) : 0; }); for (const l of lamps) l.material.emissiveIntensity = night ? 6 : 0; for (const l of laneL) l.intensity = night ? 16 : 0;
    if (night) { sun.color.set('#9ab4ff'); sun.intensity = 1.25; hemi.color.set('#5a6aaa'); hemi.groundColor.set('#2a2018'); hemi.intensity = 0.85; }
    if (townWalls) { townWalls.emissive.set(night ? '#ffc070' : '#000000'); townWalls.emissiveIntensity = night ? 0.55 : 0; }
    { const wm = MAT.color('#1e1a18', 1); wm.emissive.set(night ? '#ff9a40' : '#000000'); wm.emissiveIntensity = night ? 1.6 : 0; } if (night) hemi.intensity = 0.5;
    st.grade = st.time === 'sepia' ? { sat: 0.35, warm: 0.17, vig: 0.5, grain: 0.06, lift: 0.05 } : night ? { sat: 1.12, warm: 0.05, vig: 0.38, grain: 0.03, lift: 0.07 } : { sat: 1.08, warm: 0.05, vig: 0.3, grain: 0.025, lift: 0.02 }; };
  const { BUGIS_M, BUGIS_W, SUNDA_M, SUNDA_W, KIDS, TURIS } = looks;
  const ext = (id, look, x, z, o = {}, h = 1.62, dir = null) => ({ id, look, x, z, o, h, dir });
  const housePose = (k) => { const A = [14, 0, 2], B = [-14, 0, 40]; return { x: A[0] + (B[0] - A[0]) * k, z: A[2] + (B[2] - A[2]) * k, lift: 0 }; };
  const presets = {
    kampung(lt, tg) { // daily life along the road / lanes
      const a = [], M = sunda ? SUNDA_M : BUGIS_M, Wn = sunda ? SUNDA_W : BUGIS_W;
      for (let i = 0; i < (sunda ? 20 : 12); i++) { const w = ((tg * 0.035 + i * 0.077) % 1), dirz = i % 2 ? 1 : -1, x = sunda ? [-16, -12, -2.2, 2.2, 12, 16][i % 6] : (i % 2 ? 1.6 : -1.6), z = dirz * (-60 + w * 120); a.push(ext('w' + i, i % 3 ? M[i % M.length] : Wn[i % Wn.length], x, z, { walk: true, expr: ['smile', 'calm', 'talk', 'smug'][i % 4], talk: i % 4 === 2, armR: i % 5 === 0 ? 2.9 : 0.3 }, i % 6 === 5 ? 1.1 : 1.6, [0, dirz])); }
      for (let i = 0; i < (sunda ? 14 : 8); i++) { const z = -40 + (i % 8) * 11 + (i >= 8 ? 5 : 0), x = sunda ? [-17, -3, 11, -11, 3, 17, -15.5, 1.5][i % 8] : (i % 2 ? 9.5 : -9.5); a.push(ext('t' + i, i % 2 ? Wn[i % Wn.length] : M[(i + 2) % M.length], x, z, { expr: ['smile', 'laugh', 'calm', 'talk'][i % 4], talk: i % 2 === 0, laugh: i === 1 }, 1.58)); }
      for (let i = 0; i < 4; i++) { const k = tg * 1.1 + i * 1.5; a.push({ ...ext('k' + i, KIDS[i], (sunda ? -6 : 0) + Math.cos(k) * 2.4, -12 + Math.sin(k) * 3, { walk: true, expr: 'laugh' }, 1.08), dir: [-Math.sin(k), Math.cos(k)] }); }
      houses.forEach((h, i) => { if (i % 2 || i > 60) return; if (kerok && Math.hypot(h.position.x - KER.x, h.position.z - KER.z) < 14) return; const ry = h.rotation.y, c = Math.cos(ry), sn = Math.sin(ry), hd = (h.userData.d || 6) / 2 + (sunda ? 0.9 : 1.6), px = h.position.x + sn * hd, pz = h.position.z + c * hd, gy = groundY(px, pz), k2 = i % 6;
        const who = k2 % 2 ? Wn[i % Wn.length] : M[i % M.length];
        if (k2 === 0 || k2 === 4) { a.push(ext('pr' + i, who, px + c * 0.4, pz - sn * 0.4, { noLegs: true, expr: ['smile', 'talk', 'laugh'][i % 3], talk: true, armR: 0.6 }, 1.5, null)); a[a.length - 1].y = gy + 0.35; a.push(ext('pq' + i, Wn[(i + 1) % Wn.length], px - c * 0.5, pz + sn * 0.5, { noLegs: true, expr: 'laugh', laugh: true }, 1.46)); a[a.length - 1].y = gy + 0.35; }   // sitting chatting on the steps
        else if (k2 === 2) { const sw = Math.sin(tg * 3 + i) * 0.15; a.push(ext('sp' + i, Wn[i % Wn.length], px + c * 2.2, pz - sn * 2.2, { expr: 'calm', armR: 0.7 + sw, armL: 0.5 + sw, lean: 0.14 }, 1.54)); }   // sweeping the yard
        else if (k2 === 3) for (let q = 0; q < 3; q++) { a.push(ext('kt' + i + q, M[(i + q) % M.length], px + c * (q - 1) * 0.9 + sn * 1.6, pz - sn * (q - 1) * 0.9 + c * 1.6, { noLegs: true, expr: ['smug', 'laugh', 'shock'][q], armR: 1.0, armL: 0.9 }, 1.5)); a[a.length - 1].y = gy + 0.4; }   // playing cards
        else a.push(ext('st' + i, who, px + c * 1.2, pz - sn * 1.2, { expr: 'smile', armL: 0.8, talk: i % 3 === 0 }, 1.58)); });
      for (let i = 0; i < 4; i++) { const w = ((tg * 0.025 + i * 0.25) % 1), dz = i % 2 ? 1 : -1, x = sunda ? [-12, 2, 16, -2][i] : (i % 2 ? 2.8 : -2.8); a.push(ext('pk' + i, M[(i + 3) % M.length], x, dz * (-60 + w * 120), { walk: true, expr: 'smile', armR: 2.9, armL: 0.3, talk: true }, 1.6, [0, dz])); }   // vendors carrying goods
      for (let i = 0; i < 3; i++) { const k3 = tg * 1.6 + i * 2.1, cx = sunda ? -10 : 9, cz = -30 + i * 14; a.push({ ...ext('kc' + i, KIDS[(i + 1) % 4], cx + Math.cos(k3) * 1.8, cz + Math.sin(k3) * 1.2, { walk: true, expr: 'laugh', armR: 2.4, armL: 2.4 }, 1.05), dir: [-Math.sin(k3), Math.cos(k3)] }); }   // kids chasing chickens
      for (let i = 0; i < 3; i++) { const w = ((tg * 0.03 + i * 0.31) % 1), dz = i % 2 ? 1 : -1, x = sunda ? [-1.2, 13, -15][i] : (i % 2 ? 2.4 : -2.4), z = dz * (-50 + w * 100); a.push(ext('cpA' + i, M[(i + 1) % M.length], x - 0.3, z, { walk: true, expr: 'smile', armR: -0.15 }, 1.62, [0, dz])); a.push(ext('cpB' + i, Wn[i % Wn.length], x + 0.3, z, { walk: true, expr: 'laugh', armL: -0.15 }, 1.54, [0, dz])); }   // couples hand in hand
      const bp = st.ball; if (bp) for (let i = 0; i < 6; i++) { const a2 = i * 1.05 + Math.sin(tg * 0.8 + i) * 0.4, rr = 2.6 + Math.sin(tg * 1.3 + i * 2) * 0.8; a.push({ ...ext('bola' + i, KIDS[i % 4], bp[0] + Math.cos(a2) * rr, bp[1] + Math.sin(a2) * rr, { walk: true, expr: i % 2 ? 'laugh' : 'determined', armR: 0.9, armL: 0.9 }, 1.08), dir: [bp[0] - (bp[0] + Math.cos(a2) * rr), bp[1] - (bp[1] + Math.sin(a2) * rr)] }); }
      if (sunda) for (let i = 0; i < 4; i++) a.push(ext('tani' + i, M[i], -60 + i * 9, -110 + (i % 2) * 14, { lean: 0.35, armR: 1.1, lookY: 0.9, expr: 'calm' }, 1.6));
      return a;
    },
    angkat(lt, tg, o = {}) { // Mappalette: the crowd under the poles carries the house along A→B (o.k = progress, o.lift)
      const k = o.k ?? 0, lift = o.lift ?? 0, pose = housePose(k), a = []; st.move = { ...pose, lift };
      const dirx = -28, dirz = 38, walking = o.walking ?? (k > 0 && k < 1), M = BUGIS_M;
      if (!o.empty) for (let row = 0; row < 5; row++) for (let j = 0; j < 12; j++) { const lx = -5.6 + j * 1.02, lz = -3.25 + row * 1.62; if (Math.abs(lx) < 3.4 && row > 0 && row < 4) continue; const x = pose.x + lx, z = pose.z + lz; a.push(ext('p' + row + '_' + j, M[(row * 3 + j) % M.length], x, z, { walk: walking, expr: walking ? ['determined', 'laugh', 'smile'][(row + j) % 3] : 'smile', armL: 2.95, armR: 2.95, sweat: walking ? 0.5 : 0 }, 1.6 + ((row + j) % 3) * 0.04, [dirx, dirz])); }
      for (let i = 0; i < 6; i++) a.push(ext('pb' + i, M[i % M.length], pose.x + (i % 2 ? 4.6 : -4.6), pose.z - 3.2 + Math.floor(i / 2) * 3.2, { walk: walking, expr: 'determined', armL: 2.9, armR: 2.9 }, 1.62, [dirx, dirz]));
      // spectators along the road + women cooking
      for (let i = 0; i < 10; i++) a.push(ext('s' + i, i % 2 ? BUGIS_W[i % 4] : KIDS[i % 4], -5 - (i % 3) * 1.1 + (i > 5 ? 10 : 0), -6 + i * 4.2, { expr: ['laugh', 'smile', 'shock', 'laugh'][i % 4], armR: i % 3 === 0 ? 2.6 : 0.4, jump: i % 4 === 1 ? Math.abs(Math.sin(tg * 4 + i)) * 50 : 0 }, i % 2 ? 1.56 : 1.1));
      for (let i = 0; i < 5; i++) a.push(ext('masak' + i, BUGIS_W[i % 4], -8.5 - (i % 3) * 1.6, 29.5 + Math.floor(i / 3) * 2.6, { expr: 'smile', talk: i % 2 === 0, armR: 1.0, lean: 0.12 }, 1.56));
      if (o.leader !== false) a.push(ext('aba', { robe: '#f2f0e8', outfit: 'shirt', hat: 'peci', mustache: true, bottom: '#2a2a30' }, pose.x - 7.5, pose.z + 2, { expr: o.shout ? 'scream' : 'determined', armR: o.shout ? 2.8 : 1.4, point: 1, say: o.shout ? o.shout : null, sayLeft: 'top' }, 1.64));
      return a;
    },
    pinang(lt, tg, o = {}) { // panjat pinang: a human pyramid on the greased pole, a crowd around; o.era 'kolonial' adds the Dutch on the grandstand
      const a = [], old = st.time === 'sepia', px = PIN.x, pz = PIN.z, gy = groundY(px, pz), M = BUGIS_M, Wn = BUGIS_W;
      const tiers = o.tiers ?? 3, climb = o.climb ?? 0, slip = o.slip ?? 0, win = !!o.win;
      const CL = old ? [{ robe: '#9a8a6a', outfit: 'tee', hair: 'spike', hairColor: '#1e1a18', sarung: true, bottom: '#5a4a32' }, { robe: '#7a6a50', outfit: 'tee', hat: 'peci', bottom: '#3a3028' }, { robe: '#8a7a5a', outfit: 'tee', hair: 'side', bottom: '#4a3a2a' }]
        : [{ robe: '#5a4232', outfit: 'tee', hair: 'spike', hairColor: '#1e1a18', bottom: '#2a2a30' }, { robe: '#4a3a2e', outfit: 'tee', hair: 'mop', hairColor: '#1e1a18', bottom: '#3a2a5a' }, { robe: '#6a4a36', outfit: 'tee', hair: 'side', bottom: '#2a3a4a' }];
      const sway = Math.sin(tg * 2.2) * 0.05;
      const T = [[4, 0.5, 0], [3, 0.36, 1.32], [2, 0.26, 2.64], [1, 0.12, 3.96]];
      let topY = gy;
      for (let t = 0; t < Math.min(tiers, 4); t++) { const [n, rr, yy] = T[t]; for (let i = 0; i < n; i++) { const an = i / n * Math.PI * 2 + t * 0.5 + 0.4; a.push({ id: 'cl' + t + i, look: CL[(t + i) % 3], x: px + Math.cos(an) * rr, z: pz + Math.sin(an) * rr, y: gy + yy + Math.sin(tg * 3 + t + i) * 0.03, h: 1.6, o: { expr: ['determined', 'scream', 'determined', 'laugh'][(t + i) % 4], armL: 2.6 + sway, armR: 2.5 - sway, sweat: 0.8, lean: Math.sin(tg * 2 + t) * 0.05 }, dir: null }); } topY = gy + yy + 1.32; }
      if (o.top !== false) { const reach = 9 - 0.25 - 1.95, y0 = topY, yUp = y0 + (reach - y0) * clamp(climb), y = slip > 0 ? yUp - (yUp - y0 + 0.2) * clamp(slip * 1.4) : yUp;
        a.push({ id: 'cltop', look: CL[0], x: px + 0.18, z: pz + 0.05, y, h: 1.6, res: 480, o: { expr: slip > 0.05 ? 'panic' : win ? 'laugh' : 'determined', armL: win ? 2.9 : 2.7 + Math.sin(tg * 5) * 0.15, armR: win ? 2.9 : 2.5 - Math.sin(tg * 5) * 0.15, sweat: 1, say: o.say || null, sayLeft: 'top' } }); st.pinFx = { slip, win, x: px, y, z: pz }; }
      // the crowd ring (natives; laughing, cheering, jumping)
      for (let i = 0; i < 46; i++) { const an = i / 46 * Math.PI * 2 + (i % 2) * 0.06, rr = 5.6 + (i % 3) * 1.15 + h1(i) * 0.4, x = px + Math.cos(an) * rr, z = pz + Math.sin(an) * rr; if (old && x > px + 6.5) continue; const kid = i % 5 === 2;
        a.push(ext('cr' + i, kid ? KIDS[i % KIDS.length] : i % 3 === 1 ? Wn[i % Wn.length] : M[i % M.length], x, z, { expr: ['laugh', 'smile', 'shock', 'laugh', 'determined'][i % 5], laugh: i % 5 === 0, armR: i % 4 === 0 ? 2.7 : 0.4, armL: i % 6 === 1 ? 2.6 : 0.3, jump: i % 7 === 3 ? Math.abs(Math.sin(tg * 5 + i)) * 40 : 0, talk: i % 6 === 4 }, kid ? 1.08 : (i % 3 === 1 ? 1.54 : 1.62), [px - x, pz - z])); }
      if (!old) { // MC with a microphone, kids at the kerupuk line, a sack race
        a.push(ext('mc', { robe: '#f4f0e6', outfit: 'shirt', hat: 'peci', mustache: true, bottom: '#2a2a30' }, px - 2, pz - 10.4, { expr: 'laugh', talk: true, armR: 1.9, say: o.mc || null, sayLeft: 'top' }, 1.64, [0, 1]));
        for (let i = 0; i < 6; i++) { const x = px - 1 - 3.5 + (i + 1) * 1.0, z = pz + 11.5; a.push(ext('kr' + i, KIDS[i % KIDS.length], x, z + 0.05, { expr: i % 2 ? 'laugh' : 'determined', armL: -0.3, armR: -0.3, lookY: -0.6, jump: Math.abs(Math.sin(tg * 6 + i * 1.3)) * 22 }, 1.12, null)); }
        for (let i = 0; i < 4; i++) { const ph = ((tg * 0.18 + i * 0.13) % 1), x = px + 4.5 + i * 1.3, z = pz + 9 - ph * 18, hop = Math.abs(Math.sin(tg * 7 + i * 1.7)); a.push(ext('sk' + i, KIDS[(i + 2) % KIDS.length], x, z, { expr: hop > 0.6 ? 'laugh' : 'determined', jump: hop * 60, armL: 0.9, armR: 0.9, sarung: true, bottom: '#c8b88a' }, 1.1, [0, -1])); }
      } else { // the Dutch on the grandstand, laughing and pointing
        const NL = [{ robe: '#f2f0e8', outfit: 'suit', hat: 'tophat', mustache: true, bottom: '#f2f0e8' }, { robe: '#e8e0cc', outfit: 'dress', hat: 'bonnet' }, { robe: '#2a2a30', outfit: 'suit', hat: 'bowler', mustache: true, bottom: '#2a2a30' }, { robe: '#d8c8a8', outfit: 'dress', hat: 'bonnet' }, { robe: '#f2f0e8', outfit: 'uniform', hat: 'police', mustache: true, bottom: '#f2f0e8' }];
        for (let i = 0; i < 9; i++) { const z = pz - 4 + i * 1.0, x = px + 9.1 - (i % 2) * 0.7; a.push({ id: 'nl' + i, look: NL[i % NL.length], x, z, y: tribunY, h: i % 2 ? 1.6 : 1.7, o: { expr: ['laugh', 'smug', 'laugh', 'smirk'][i % 4], laugh: i % 2 === 0, armR: i % 3 === 0 ? 2.0 : 0.5, point: i % 3 === 0 ? 1 : 0, talk: i % 4 === 1 }, dir: [-1, 0] }); }
      }
      return a;
    },
    tempe(lt, tg, o = {}) { // the tempe shed at work (o.era 'old' = sepia version), gorengan cart, sack carriers
      const a = [], X = WS.x, Z = WS.z, M = SUNDA_M, Wn = SUNDA_W, old = st.time === 'sepia', gy = (x, z) => groundY(x, z), R = { res: 400, step: 0 }; st.carry = [];
      const sw = Math.sin(tg * 2.6);
      if (!old) {
        a.push({ ...ext('ta', M[0], X + 0.75, Z - 3.0, { expr: o.taExpr || 'determined', armR: 2.2 + sw * 0.35, armL: 1.9 - sw * 0.3, lean: 0.18, sweat: 0.5, say: o.taSay, talk: !!o.taSay }, 1.62, [1, 0]), ...R });
        a.push({ ...ext('tb', M[1], X + 0.8, Z - 1.3, { expr: 'calm', armR: 2.0 - sw * 0.3, armL: 1.7, lean: 0.12 }, 1.6, [1, 0]), ...R });
        for (let q = 0; q < 2; q++) a.push({ ...ext('tw' + q, Wn[q], X - 2.25, Z + 0.1 + q * 1.0, { noLegs: true, expr: ['smile', 'talk'][q], talk: q === 1, armR: 1.1 + Math.sin(tg * 5 + q) * 0.25, armL: 0.9 }, 1.5, [1, 0]), y: gy(X, Z) + 0.4, ...R });
        a.push({ ...ext('tr', M[2], X + 2.0, Z + 2.0, { expr: 'smile', armR: 2.3 + Math.sin(tg * 1.7) * 0.3, armL: 0.5 }, 1.6, [1, 0]), ...R });
        a.push({ ...ext('tt', Wn[2], X - 0.4, Z - 2.3, { expr: 'calm', lean: 0.3, armR: 1.2 + sw * 0.3, armL: 1.2 - sw * 0.3, lookY: 0.6 }, 1.55, [0, -1]), ...R });
        a.push({ ...ext('to', { robe: '#f2f0e8', outfit: 'shirt', hat: 'peci', bottom: '#3a3a42', mustache: true }, X - 2.6, Z - 1.0, { expr: o.ownerExpr || 'talk', talk: !!o.ownerSay, say: o.ownerSay, armR: o.ownerSay ? 1.6 : 0.4, point: !!o.ownerPoint }, 1.62, [-1, 0.2]), ...R });
        // sack carriers: pickup -> stack (loop)
        for (let q = 0; q < 2; q++) { const w = (tg * 0.18 + q * 0.5) % 1, out = w < 0.5, f = out ? w * 2 : (1 - w) * 2, x = X - 4.3 + f * 1.4, z = Z - 8.5 + f * 4.0; a.push({ ...ext('tk' + q, M[(q + 3) % M.length], x, z, { walk: true, expr: 'determined', armR: out ? 2.9 : 0.3, armL: out ? 2.9 : 0.3, sweat: 0.6 }, 1.62, out ? [0.35, 1] : [-0.35, -1]), ...R }); if (out) st.carry.push([x, gy(x, z) + 1.95, z]); }
        // gorengan cart: seller + customers
        const gx = X - 4.8, gz = Z + 9.0;
        a.push({ ...ext('gs', Wn[0], gx + 0.95, gz - 0.35, { expr: 'smile', armR: 1.8 + Math.sin(tg * 4) * 0.3, armL: 1.0, say: o.gsSay, talk: !!o.gsSay }, 1.55, [-1, 0]), ...R });
        if (!o.noBuyers) { a.push({ ...ext('gc', KIDS[2], gx - 1.0, gz + 0.1, { expr: o.buyerExpr || 'laugh', armR: 1.6 }, 1.08, [1, 0]), ...R }); a.push({ ...ext('gd', M[4 % M.length] || M[0], gx - 1.1, gz - 0.8, { expr: 'smile', armR: 1.2, talk: true }, 1.6, [1, 0.3]), ...R }); a.push({ ...ext('ge', Wn[1], gx - 0.7, gz - 1.6, { expr: 'talk', talk: true }, 1.54, [0.6, -0.5]), ...R }); }
      } else {
        a.push({ ...ext('oa', M[0], X + 0.15, Z - 2.0, { expr: 'calm', armR: 2.1 + sw * 0.3, armL: 1.8, lean: 0.18 }, 1.62, [1, 0]), ...R });
        for (let q = 0; q < 3; q++) a.push({ ...ext('ow' + q, Wn[q % Wn.length], X - 1.6 + q * 0.9, Z + 2.4 + (q % 2) * 0.4, { noLegs: true, expr: ['smile', 'talk', 'calm'][q], talk: q === 1, armR: 1.1 + Math.sin(tg * 5 + q) * 0.25, armL: 0.9 }, 1.5, [0, -1]), y: gy(X, Z) + 0.05, ...R });
        a.push({ ...ext('ok', KIDS[0], X - 2.4, Z + 0.4, { expr: 'laugh', armR: 1.4 }, 1.05, [1, 0]), ...R });
      }
      return a;
    },
    kerok(lt, tg, o = {}) { // kerokan on the bale: patient (back to the house side), mum scraping with a coin, family around
      const a = [], gy = groundY(KER.x, KER.z), K = o.k ?? 1, sw = o.scrape === false ? 0 : Math.sin(tg * 8);
      const PAT = { robe: '#f8f2ec', outfit: 'tee', sarung: true, bottom: '#2a5a6a', hair: 'slick', hairColor: '#2a2022' };
      a.push({ ...ext('kp', o.patLook || PAT, KER.x, KER.z - 0.2, { noLegs: true, kerok: K, expr: o.patExpr || 'calm', talk: !!(o.patTalk || o.patSay), say: o.patSay, sweat: o.sweat || 0, armL: o.patArmL ?? 0.5, armR: o.patArmR ?? 0.5, lookY: o.patLookY || 0 }, 1.55, [-1, 0]), y: gy + 0.4, res: 512, step: 0 });
      a.push({ ...ext('km', BUGIS_W[0], KER.x - 0.1, KER.z + 0.75, { noLegs: true, expr: o.momExpr || 'calm', talk: !!o.momSay, say: o.momSay, armR: 1.35 + sw * 0.22, armL: 0.6, lean: 0.12 }, 1.5, [0.2, -1]), y: gy + 0.4, res: 512, step: 0 });
      if (o.family !== false) {
        a.push({ ...ext('kk', KIDS[0], KER.x + 0.7, KER.z + 1.75, { noLegs: true, expr: o.kidExpr || 'shock', lookY: 0.2 }, 1.0, [-1, -0.3]), y: gy + 0.05, res: 400, step: 0 });
        a.push({ ...ext('kk2', KIDS[1], KER.x + 1.0, KER.z - 1.95, { noLegs: true, expr: 'laugh', laugh: true }, 0.98, [-1, 0.2]), y: gy + 0.05, res: 400, step: 0 });
        a.push({ ...ext('kg', { robe: '#e8e2d2', outfit: 'tee', hat: 'peci', sarung: true, bottom: '#7a2a4a', mustache: true, hair: 'side', hairColor: '#d8d4cc' }, KER.x + 0.1, KER.z - 1.05, { noLegs: true, expr: o.gpExpr || 'smug', armR: 1.1, talk: !!o.gpSay, say: o.gpSay }, 1.52, [0.3, 1]), y: gy + 0.4, res: 512, step: 0 });
      }
      if (o.school) { const w = clamp(o.walk ?? 0.5); a.push({ res: 400, step: 0, ...ext('ks', { ...KIDS[2], robe: '#f8f2ec', outfit: 'tee', hair: 'mop' }, 1.6, -18 + w * 2, { kerok: 1, expr: 'calm', walk: o.walk != null && w < 1 }, 1.08, [0, -1]) });
        a.push({ res: 480, step: 0, ...ext('kt', { robe: '#f2f0e8', outfit: 'shirt', bottom: '#3a3a42', glasses: true, hair: 'bob', hairColor: '#c8a050' }, 1.2, -20.4, { expr: o.tExpr || 'shock', point: true, armR: 2.4, say: o.tSay, talk: !!o.tSay }, 1.62, [0.1, 1]) }); }
      return a;
    },
    naga(lt, tg, o = {}) { // Kampung Naga daily life + tourists on the stairs
      const a = presets.kampung(lt, tg);
      for (let i = 0; i < 6; i++) { const w = ((tg * 0.04 + i * 0.15) % 1), k = Math.floor(w * 150), x = -28 - k * 0.32, z = -44 - Math.sin(k * 0.04) * 6 + (i % 2) * 0.6; a.push(ext('tr' + i, i % 3 === 0 ? TURIS[i % 2] : SUNDA_M[i % 4], x, z, { walk: true, expr: ['smile', 'shock', 'calm'][i % 3], sweat: 0.4 }, 1.62, [1, 0.1])); }
      return a;
    },
  };
  const api = {
    time(kind) { st.time = kind; }, focus(x, z, s = 45) { st.focus = [x, z, s]; },
    cam(cam, keys, lt) { camPath(cam, keys, lt); const gy = groundY(cam.position.x, cam.position.z) + 1.2; if (cam.position.y < gy) cam.position.y = gy; },
    preset(name, lt, tg, o) { if (name === 'kerok') st.kerFx = o?.scrape !== false; st.acts.push(...presets[name](lt, tg, o)); },
    actor(id, look, x, z, o = {}, { h = 1.6, y, res = 640, step = 0, dir = null } = {}) { st.acts.push({ id, look, x, z, y, o, h, res, step, dir }); },
    house: (k, lift) => housePose(k), groundY, pin: PIN, ker: KER, ws: WS,
  };
  const camRight = new THREE.Vector3(), camFr = new THREE.Frustum(), frM = new THREE.Matrix4(), frP = new THREE.Vector3(), frS = new THREE.Sphere();
  return {
    api, state: st,
    begin() { st.acts = []; st.move = null; st.focus = [0, 0, 45]; st.pinFx = null; st.kerFx = false; },
    end(tg, cam) {
      applyTime();
      const [fcx, fcz, fs] = st.focus; sun.target.position.set(fcx, 0, fcz); sun.position.set(fcx - 40, 60, fcz + 30); Object.assign(sun.shadow.camera, { left: -fs, right: fs, top: fs, bottom: -fs }); sun.shadow.camera.updateProjectionMatrix();
      if (moving) { const m = st.move || { ...housePose(0), lift: 0 }; moving.position.set(m.x, groundY(m.x, m.z) + m.lift * 0.6 + (m.lift > 0 ? Math.sin(tg * 6) * 0.04 : 0), m.z); moving.rotation.set(m.lift > 0 ? Math.sin(tg * 3) * 0.01 : 0, -Math.PI / 2, m.lift > 0 ? Math.sin(tg * 2.3) * 0.012 : 0); }
      for (const c of chickens) { c.visible = st.time !== 'night'; c.userData.peck(tg + c.position.x); }
      for (const o of anim) { o.visible = st.time !== 'night' || o.position.x < -60; o.userData.tick && o.userData.tick(tg + o.position.z); }
      { const bx = pitch[0] + Math.sin(tg * 1.7) * 2.2, bz = pitch[1] + Math.cos(tg * 1.3) * 1.8; ball.position.set(bx, groundY(bx, bz) + 0.12 + Math.abs(Math.sin(tg * 5)) * 0.5, bz); ball.rotation.set(tg * 6, tg * 4, 0); st.ball = [pitch[0], pitch[1]]; }
      const past = st.time === 'sepia'; for (const t of townParts) t.visible = !past; for (const l of lamps) l.visible = !past; if (!past) traf.tick(tg, st.acts); traf.setVisible && traf.setVisible(!past);
      for (const l of luwaks) l.userData.tick(tg + l.position.z);
      if (tempe) { tempeNow.visible = !past; tempeOld.visible = past; carrySacks.forEach((m, i) => { const c = (st.carry || [])[i]; m.visible = !past && !!c; if (c) m.position.set(c[0] - 0.3, c[1], c[2]); }); }
      if (pinang) { lombaNow.visible = !past; lombaOld.visible = past; for (const o of lombaAnim) if (o.parent.visible) o.userData.tick(tg + o.position.z); }
      birds.visible = st.time !== 'night'; birds.userData.tick(tg);
      fx.begin();
      if (pinang && st.pinFx) { const f = st.pinFx; if (f.slip > 0.05) fx.emit(tg, { origin: () => ({ x: f.x, y: f.y + 0.6, z: f.z }), rate: 40, life: 1.0, v: [0, 0.4, 0], spread: [0.4, 0.3, 0.4], g: 9, size: [0.06, 0.16], alpha: 0.9, color: '#2a1e14', seed: 5 });
        if (f.win) for (let q = 0; q < 160; q++) { const age = (tg * 0.6 + h1(q)) % 1, ang = q * 2.39; fx.put(f.x + Math.cos(ang) * (0.5 + age * 3.5), 9.4 + 1.5 * age - age * age * 6, f.z + Math.sin(ang) * (0.5 + age * 3.5), 0.12, 0.95 * (1 - age), ['#d8202a', '#f4f4f0', '#f2d24a', '#3a8ae8'][q % 4]); }
        fx.emit(tg, { origin: (ti, i) => ({ x: f.x + (h1(i) - 0.5) * 14, y: groundY(f.x, f.z) + 0.05, z: f.z + (h1(i * 3) - 0.5) * 14 }), rate: 10, life: 1.2, v: [0, 0.5, 0], spread: [0.4, 0.2, 0.4], g: 0.2, size: [0.3, 1.2], alpha: 0.3, color: '#c8b08a', seed: 8 }); }
      if (st.move && st.move.lift > 0) for (let j = 0; j < 12; j++) fx.emit(tg, { origin: () => ({ x: st.move.x - 6 + j, y: groundY(st.move.x, st.move.z) + 0.05, z: st.move.z + (j % 2 ? 4 : -4) }), rate: 6, life: 1.2, v: [0, 0.6, 0], spread: [0.6, 0.3, 0.6], g: 0.2, size: [0.3, 1.4], alpha: 0.4, color: '#c8b08a', seed: j * 7 });  // dust from the crowd's feet
      if (!sunda) for (const [x, z] of [[-9, 28], [-12, 31], [-7.5, 33.5]]) fx.emit(tg, { origin: () => ({ x, y: 0.9, z }), rate: 5, life: 3.5, v: [0.3, 1.1, 0], spread: [0.2, 0.2, 0.2], g: -0.1, size: [0.4, 2.0], alpha: 0.35, color: '#e8e4dc', seed: x * 3 });  // cooking steam
      if (sunda) { for (let k = 0; k < 160; k++) { const z = -180 + k * 2.2, ph = Math.sin(tg * 2 + k * 0.7); fx.put(40 + Math.sin(k) * 3, -1.6, z + (tg * 1.5) % 2.2, 0.6, 0.25 + 0.2 * ph, '#ffffff'); }   // river flow sparkles
        if (st.time === 'night') { for (const l of oil) fx.put(l.position.x, l.position.y, l.position.z, 1.4, 0.9, '#ffc070'); for (const l of lamps) fx.put(l.position.x, l.position.y, l.position.z, 7, 0.55, '#ffe2a8'); for (const l of laneL) fx.put(l.position.x, l.position.y, l.position.z, 3, 0.6, '#ffc890'); } }
      if (st.time !== 'night') { smokeFrom.forEach(([x, y, z], i) => fx.emit(tg, { origin: () => ({ x, y, z }), rate: 4, life: 5, v: [0.4, 0.9, 0.1], spread: [0.2, 0.2, 0.2], g: -0.12, size: [0.6, 3.2], alpha: 0.3, color: '#e0dcd4', seed: 90 + i }));
        flutter.forEach(([bx, bz, col], i) => { const a2 = tg * (1.2 + (i % 3) * 0.3) + i, x = bx + Math.sin(a2) * 2.5, z = bz + Math.cos(a2 * 0.7) * 2.5; fx.put(x, groundY(x, z) + 0.8 + Math.abs(Math.sin(tg * 9 + i)) * 0.4, z, 0.16, 0.95, col); });
        for (let i = 0; i < 70; i++) { const life = 6, t0 = Math.floor((tg + i * 0.37) / life), age = (tg + i * 0.37) - t0 * life, lx = (h1(i * 3.3 + t0) - 0.5) * (sunda ? 60 : 70), lz = (h1(i * 7.7 + t0) - 0.5) * (sunda ? 90 : 220), x = lx + Math.sin(age * 2 + i) * 0.8, z = lz + age * 0.6; fx.put(x, groundY(lx, lz) + 7 - age * 1.15, z, 0.18, 0.9 * Math.min(1, (life - age)), ['#d89a3a', '#8ab84a', '#c8702a'][i % 3]); } }
      if (tempe) { const past2 = st.time === 'sepia';
        steamAt.forEach(([x, y, z], i) => { if ((i < 2) === past2) return; fx.emit(tg, { origin: () => ({ x, y, z }), rate: 14, life: 3.2, v: [0.25, 1.3, 0.1], spread: [0.25, 0.2, 0.25], g: -0.15, size: [0.3, 2.4], alpha: 0.42, color: '#f4f2ee', seed: 300 + i }); });
        fireAt.forEach(([x, y, z], i) => { if ((i < 2) === past2) return; fx.emit(tg, { origin: () => ({ x, y, z }), rate: 16, life: 0.9, v: [-0.3, 1.1, 0], spread: [0.15, 0.3, 0.2], g: -0.3, size: [0.03, 0.06], alpha: 1, color: '#ffb040', seed: 320 + i }); fx.put(x - 0.05, y, z, 0.6, 0.35, '#ff9a3a'); });
        if (wokAt && !past2) { fx.emit(tg, { origin: () => ({ x: wokAt[0], y: wokAt[1], z: wokAt[2] }), rate: 10, life: 2.4, v: [0.2, 0.9, 0], spread: [0.15, 0.1, 0.15], g: -0.1, size: [0.2, 1.3], alpha: 0.35, color: '#f2efe8', seed: 340 });
          for (let q = 0; q < 14; q++) { const ph = (tg * 3 + h1(q) * 7) % 1; fx.put(wokAt[0] + (h1(q * 3) - 0.5) * 0.4, wokAt[1] - 0.05 + ph * 0.12, wokAt[2] + (h1(q * 5) - 0.5) * 0.4, 0.025, 1 - ph, '#fff2c0'); } }   // oil sizzle
      }
      if (kerok) { const gy = groundY(KER.x, KER.z); if (st.kerFx) { const s2 = Math.sin(tg * 8); fx.put(KER.x + 0.25, gy + 1.15 + s2 * 0.12, KER.z + 0.25, 0.07, 0.9, '#fff4c8'); fx.put(KER.x + 0.25, gy + 1.15 + s2 * 0.12, KER.z + 0.25, 0.22, 0.25, '#ffe0a0'); }
        if (st.time === 'night') { fx.put(KER.x + 0.1, gy + 2.35, KER.z - 1.3, 0.9, 0.6, '#ffd890'); for (const l of kerLights.slice(1)) fx.put(l.position.x, l.position.y, l.position.z, 3, 0.55, '#ffc890');
          for (let i = 0; i < 18; i++) { const a2 = tg * (2 + i % 3) + i * 1.7, r2 = 0.3 + (i % 5) * 0.12; fx.put(KER.x + 0.1 + Math.cos(a2) * r2, gy + 2.3 + Math.sin(a2 * 1.3) * 0.25, KER.z - 1.3 + Math.sin(a2) * r2, 0.025, 0.8, '#fff2d0'); } } }   // moths round the bulb
      fx.end();
      const used = new Set(); cam.updateMatrixWorld(); camFr.setFromProjectionMatrix(frM.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse)); const lodT = Math.floor(tg * 4);
      for (const a of st.acts) {
        frP.set(a.x, (a.y ?? 0) + 0.9, a.z); if (!camFr.intersectsSphere(frS.set(frP, 1.6))) continue;          // off-screen extras: skip entirely
        const far = !a.res && cam.position.distanceTo(frP) > 32;
        if (!a.res && Math.hypot(a.x - cam.position.x, a.z - cam.position.z) < 2.2) continue;
        const bb = getActor(a.id, a.h, a.res || 288, a.step ?? 12); used.add(a.id);
        const y = a.y ?? actorsGroundY(a.x, a.z);
        let fo = {}; if (a.dir) { const dl = Math.hypot(a.dir[0], a.dir[1]) || 1, dx = a.dir[0] / dl, dz = a.dir[1] / dl, cx = cam.position.x - a.x, cz = cam.position.z - a.z, cl = Math.hypot(cx, cz) || 1, toward = (dx * cx + dz * cz) / cl; camRight.set(1, 0, 0).applyQuaternion(cam.quaternion); const side = dx * camRight.x + dz * camRight.z; fo = toward < -0.25 ? { back: true, flip: side < 0, look: 0 } : { look: Math.max(-1, Math.min(1, side * 1.2)) }; }
        bb.mesh.castShadow = !far; if (far && bb._lod === lodT && bb._shown) { bb.place(a.x, a.y ?? (typeof actorsGroundY !== 'undefined' ? actorsGroundY(a.x, a.z) : deckY), a.z); bb.show(true); bb.face(cam); continue; } bb._lod = lodT; bb._shown = true;
        bb.place(a.x, y, a.z); bb.show(true); bb.face(cam); bb.update(tg, { ...a.look, ...a.o, ...fo, seed: KIT_idSeed(a.id) });
      }
      for (const [id, bb] of actors) if (!used.has(id)) { bb.show(false); bb._shown = false; }
    },
  };
}
