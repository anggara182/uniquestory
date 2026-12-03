// src3d/sets/pesisir.js — coastal kampung: a gang of houses that runs down to the beach and the sea,
// a hill behind the village to run to. Story-controllable: time of day (day / night / sepia), sea
// level (recede) and a tsunami wave, earthquake shake, and a crowd of extras with scene presets.
//
// World (metres): gang along z. Hill rises from z ≈ 13 (to +z). Houses z ≈ 10 … −12. Warung z ≈ −15.
// Beach from z = −18 (sand slopes down), waterline z ≈ −38 at rest. Camera side x ≈ 0.
import * as THREE from 'three';
import { rng, MAT, TEX, texSet, tint, box, sky, skyNight, daylight, charBillboard, camPath, particles } from '../kit.js';
import * as P from '../props.js';
import * as HD from '../hidup.js';
import * as KOTA from '../kota.js';
import * as L from '../lomba.js';
import { bake as bakeG } from '../kit.js';

const BEACH0 = -18, SLOPE = 0.03, LEVEL0 = -0.3;
const sm = (x) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
/** terrain height (shared by the meshes and by actor placement) */
export const groundY = (x, z) => {
  if (z < BEACH0) return Math.max(-2.4, (z - BEACH0) * SLOPE);
  if (z > 12) { const k = sm((z - 12) / 32); return k * 13 * (1 - 0.25 * Math.min(1, (x / 30) ** 2)) + Math.sin(x * 0.2) * k * 0.8; }
  return 0;
};
export const shoreZ = (level) => level / SLOPE + BEACH0;          // where the water meets the sand
export const TERAS = { x: -3.05, y: 0.25, z: 0.4 };              // nenek's porch (left house at z = 0)

// --------------------------------------------------------------------- looks
export const MEN = [
  { robe: '#e8e2d2', outfit: 'tee', hat: 'peci', sarung: true, bottom: '#3a6a5a' }, { robe: '#5d7fa6', outfit: 'shirt', hair: 'side', mustache: true, bottom: '#3a3a42' },
  { robe: '#c8a26a', outfit: 'tee', hat: 'caping', bottom: '#4a4038' }, { robe: '#a83a3a', outfit: 'tee', hair: 'slick', bottom: '#2f3a4a' },
  { robe: '#f0ece2', outfit: 'shirt', hat: 'peci', stubble: true, sarung: true, bottom: '#6a3a5a' }, { robe: '#3a7a5a', outfit: 'tee', hair: 'spike', hairColor: '#2a2a30', bottom: '#3a3a3a' },
  { robe: '#e8823a', outfit: 'tee', hat: 'caping', stubble: true, bottom: '#3a4a5a' }, { robe: '#d8d0bc', outfit: 'shirt', hair: 'side', hairColor: '#d8d4dc', mustache: true, sarung: true, bottom: '#2a5a6a' },
];
export const WOMEN = [
  { robe: '#c86a8a', outfit: 'dress', hat: 'kerudung', hatColor: '#f2e8d8' }, { robe: '#5a8a6a', outfit: 'dress', hat: 'kerudung', hatColor: '#3a5a8a' },
  { robe: '#e8b84a', outfit: 'dress', hat: 'kerudung', hatColor: '#a83a4a' }, { robe: '#7a5aa8', outfit: 'dress', hat: 'kerudung', hatColor: '#e8e2d2' },
  { robe: '#3a8aa8', outfit: 'dress', hat: 'kerudung', hatColor: '#d8823a' }, { robe: '#a8583a', outfit: 'dress', hat: 'kerudung', hatColor: '#2f6a5a' },
];
export const KIDS = [
  { robe: '#e8823a', outfit: 'tee', hair: 'tuft', bottom: '#3a4a6a' }, { robe: '#e84a6a', outfit: 'dress', hat: 'kerudung', hatColor: '#f4f0e6' },
  { robe: '#3a8ae8', outfit: 'tee', hair: 'mop', bottom: '#2f2f38' }, { robe: '#f2d24a', outfit: 'tee', hair: 'bob', hairColor: '#2a2022', bottom: '#a83a3a' },
  { robe: '#4ab87a', outfit: 'tee', hair: 'spike', hairColor: '#2a2a30', bottom: '#3a3a42' },
];
export const NENEK = { robe: '#6a4a7a', outfit: 'dress', hat: 'kerudung', hatColor: '#f4f2ec', glasses: true };

const KIT_idSeed = (id) => { let h = 7; for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) % 9973; return h; }; // distinct seed per actor id (per-character takes/idle)

export function build(scene, { W, H, marege = false, penyu = false }) {
  const r = rng(21);
  const daySky = sky(scene, { top: '#4f9be0', mid: '#9fd0f0', bot: '#f6e4c4', seed: 4 }), nightSky = skyNight();
  scene.fog = new THREE.Fog('#e6dcc8', 60, 280);
  const sun = daylight(scene, { dir: [-10, 12, 6], k: 3.4, size: 30, target: [0, 0, -6], color: '#ffd9a6', hemi: ['#cfe6ff', '#8a6a48', 0.6], map: 2048 });
  const hemi = scene.children.find((o) => o.isHemisphereLight);

  // ------------------------------------------------------------- terrain
  const terrain = (w, d, cx, cz, sx, sz, mat, colorFn) => {
    const g = new THREE.PlaneGeometry(w, d, sx, sz); g.rotateX(-Math.PI / 2); const p = g.attributes.position, cols = [];
    for (let i = 0; i < p.count; i++) { const x = p.getX(i) + cx, z = p.getZ(i) + cz, y = groundY(x, z); p.setY(i, y); if (colorFn) { const c = colorFn(x, y, z); cols.push(c, c, c); } }
    if (colorFn) g.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
    g.computeVertexNormals(); const m = new THREE.Mesh(g, mat); m.position.set(cx, 0, cz); m.receiveShadow = true; scene.add(m); return m;
  };
  const grassT = TEX.grass();
  const grassM = new THREE.MeshStandardMaterial({ map: grassT.map.clone(), normalMap: grassT.normalMap.clone(), roughness: 1 }); for (const t of [grassM.map, grassM.normalMap]) { t.needsUpdate = true; t.repeat.set(26, 15); }
  terrain(160, 89.5, 0, 26.25, 80, 90, grassM);                                               // village yards + hill
  const sandT = TEX.sand();
  const sandM = new THREE.MeshStandardMaterial({ map: sandT.map.clone(), normalMap: sandT.normalMap.clone(), vertexColors: true, roughness: 0.95, polygonOffset: true, polygonOffsetFactor: 2, polygonOffsetUnits: 2 }); // sits under the grass where they overlap
  for (const t of [sandM.map, sandM.normalMap]) { t.needsUpdate = true; t.repeat.set(40, 20); }
  terrain(220, 110, 0, -71, 110, 110, sandM, (x, y) => 1 - 0.36 * sm((-0.22 - y) / 0.12));   // beach (darker = wet)

  // ------------------------------------------------------------- sea + foam + tsunami crest
  const seaGeo = new THREE.PlaneGeometry(260, 200, 104, 80); seaGeo.rotateX(-Math.PI / 2);
  const seaBase = Float32Array.from(seaGeo.attributes.position.array);
  const sea = new THREE.Mesh(seaGeo, new THREE.MeshPhysicalMaterial({ color: '#2a8098', roughness: 0.14, metalness: 0.05, clearcoat: 0.6, envMapIntensity: 1.3 }));
  sea.position.z = -130; sea.receiveShadow = true; scene.add(sea);
  const foamTex = texSet('foam', 256, (c, hg, w, h, rr) => { c.clearRect(0, 0, w, h); for (let i = 0; i < 500; i++) { const x = rr() * w, y = h * 0.5 + (rr() - 0.5) * h * 0.7 * rr(); c.fillStyle = `rgba(255,255,255,${0.5 + rr() * 0.5})`; c.beginPath(); c.ellipse(x, y, 2 + rr() * 7, 1 + rr() * 3, 0, 0, 7); c.fill(); } });
  const foamMap = foamTex.map.clone(); foamMap.needsUpdate = true; foamMap.repeat.set(30, 1);
  const foam = new THREE.Mesh(new THREE.PlaneGeometry(240, 2.4), new THREE.MeshBasicMaterial({ map: foamMap, transparent: true, depthWrite: false, opacity: 0.9 })); foam.rotation.x = -Math.PI / 2; scene.add(foam);
  const crestShape = new THREE.Shape(); crestShape.moveTo(14, 0); crestShape.bezierCurveTo(6, 0.3, 2, 2.5, 0.5, 6); crestShape.bezierCurveTo(-0.4, 8, -3.5, 8.2, -4.5, 6.6); crestShape.bezierCurveTo(-3, 6.8, -1.6, 6, -2.2, 4.4); crestShape.bezierCurveTo(-3, 2, -8, 0.4, -16, 0); crestShape.closePath();
  const crestGeo = new THREE.ExtrudeGeometry(crestShape, { depth: 240, bevelEnabled: false, curveSegments: 18 }); crestGeo.translate(0, 0, -120); crestGeo.rotateY(Math.PI / 2);
  { const p = crestGeo.attributes.position, cc = [], deep = new THREE.Color('#1f5f72'), mid = new THREE.Color('#3f9fb0'), top = new THREE.Color('#bfeef0'), white = new THREE.Color('#ffffff');
    for (let i = 0; i < p.count; i++) { const y = p.getY(i), c = y < 3 ? deep.clone().lerp(mid, y / 3) : y < 5.6 ? mid.clone().lerp(top, (y - 3) / 2.6) : top.clone().lerp(white, Math.min(1, (y - 5.6) / 1.2)); const n = Math.sin(p.getX(i) * 0.7) * Math.sin(p.getZ(i) * 0.9) * 0.08; cc.push(c.r + n, c.g + n, c.b + n); }
    crestGeo.setAttribute('color', new THREE.Float32BufferAttribute(cc, 3)); }
  const crest = new THREE.Mesh(crestGeo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.35, emissive: '#183840', emissiveIntensity: 0.4 })); crest.visible = false; scene.add(crest);
  const lip = new THREE.Mesh(new THREE.BoxGeometry(240, 0.9, 3.2), new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: '#ffffff', emissiveIntensity: 0.35, roughness: 0.9 })); lip.visible = false; scene.add(lip);

  // ------------------------------------------------------------- village
  const gangM = MAT.paving(2, 20).clone(); Object.assign(gangM, { polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  const gang = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 32), gangM); gang.rotation.x = -Math.PI / 2; gang.position.set(0, 0.02, -2); gang.receiveShadow = true; scene.add(gang);
  for (const s of [-1, 1]) { const gt = P.got(32); gt.rotation.y = Math.PI / 2; gt.position.set(s * 1.85, 0.02, -2); scene.add(gt); }
  const walls = ['#e7dcc0', '#cfe3d4', '#f0d9b8', '#d6e2ee', '#efe4d0', '#e8cfc8'], trims = ['#6a4428', '#2f5a6a', '#7a3a2a', '#3a5a3a', '#5a3a5a'], curt = ['#c85a5a', '#d8a03a', '#4a8ac8', '#7a5aa8', '#4aa87a'];
  let hi = 0; const houses = [];
  for (const side of [-1, 1]) for (const z of side < 0 ? [8, 0, -8] : [8.6, 0.4, -7.6]) {
    const kayu = hi % 3 === 1 ? ['#8a5a34', '#9a6a3a', '#7a4a2a'][hi % 3] : null, d = 5.4, td = 2.0;
    const h = P.rumah({ w: 6, d, h: 2.85, td, teras: td, wall: walls[hi % walls.length], kayu, trim: trims[hi % trims.length], curtain: curt[hi % curt.length], seed: hi + 1, no: 2 + hi * 3, rise: 1.65 });
    h.rotation.y = -side * Math.PI / 2; h.position.set(side * (2.2 + d / 2 + td), 0, z); scene.add(h); houses.push(h); hi++;
  }
  // porch life
  const L1 = P.lincak(1.5); L1.rotation.y = Math.PI / 2; L1.position.set(-3.6, 0.25, -0.9); scene.add(L1);
  const L2 = P.lincak(1.4); L2.rotation.y = -Math.PI / 2; L2.position.set(3.7, 0.25, 9.6); scene.add(L2);
  for (const [x, z, sd] of [[-2.5, 2.2, 1], [-2.5, -1.9, 2], [2.5, 2.1, 3], [2.5, 6.4, 4], [-2.5, 6.1, 5], [2.5, -5.8, 6], [-2.5, -9.6, 7]]) { const p = P.pot(sd, 1.1 + (sd % 3) * 0.2); p.position.set(x, 0.25, z); scene.add(p); }
  const m1 = P.motor('#c8323a'); m1.rotation.y = Math.PI * 0.08; m1.position.set(3.3, 0.25, -3.0); scene.add(m1);
  const s1 = P.kecil.sandal(); s1.position.set(-2.4, 0.25, 1.5); scene.add(s1);
  const ember = P.kecil.ember('#e84a6a'); ember.position.set(2.5, 0.02, 3.7); scene.add(ember);
  const wr = P.warung(); wr.rotation.y = Math.PI / 2; wr.position.set(-3.6, 0, -14.6); scene.add(wr);
  const jm = P.jemuran(3.0); jm.rotation.y = Math.PI / 2; jm.position.set(5.8, 0, -3.6); scene.add(jm);
  for (const [x, z, h, sd] of [[-2.9, 4.2, 3.2, 1], [3.0, -11.5, 3.4, 2], [-3.0, -4.3, 3.0, 3], [3.1, 12.4, 3.4, 4], [-3.2, 12.0, 3.1, 5]]) { const b = P.pisang(h, sd); b.position.set(x, 0, z); scene.add(b); }
  for (const [x, z, s, sd] of [[-11, 3, 1.15, 1], [11, -2, 1.3, 2], [-11, -10, 1.2, 3], [10.5, 9, 1.1, 4]]) { const t = P.pohon(s, sd); t.position.set(x, 0, z); scene.add(t); }
  for (const [x, z, sd] of [[-2.6, -6.4, 1], [2.7, 4.6, 2], [2.6, -13, 3]]) { const b = P.semak(0.9, sd); b.position.set(x, 0, z); scene.add(b); }
  // poles + cables
  const poles = []; for (const z of [11, -1, -13]) { const p = P.tiang(7.5); p.position.set(2.15, 0, z); scene.add(p); poles.push(p); }
  for (let k = 0; k < poles.length - 1; k++) for (let j = 0; j < 4; j++) scene.add(P.kabel(poles[k].userData.tops[j].clone().add(poles[k].position), poles[k + 1].userData.tops[j].clone().add(poles[k + 1].position), 0.55 + j * 0.08));
  for (const [k, side, dz] of [[0, -1, -2], [1, 1, 1.5], [1, -1, -2.5], [2, -1, 2]]) scene.add(P.kabel(poles[k].userData.tops[side < 0 ? 0 : 3].clone().add(poles[k].position), new THREE.Vector3(side * 4.8, 3.3, poles[k].position.z + dz), 0.4, 0.008));
  // chickens
  const chickens = []; for (const [x, z, c, sd] of [[-1.3, 2.6, '#f2ebe0', 1], [-0.9, 3.3, '#8a4a2a', 2], [1.1, -0.8, '#f2ebe0', 3], [-1.0, -6.5, '#2a2a30', 4], [1.4, -11.0, '#a8582a', 5]]) { const a = P.ayam(c, sd); a.position.set(x, 0.02, z); a.rotation.y = sd * 1.3; scene.add(a); chickens.push(a); }

  // ------------------------------------------------------------- beach
  const boats = [];
  for (const [x, z, ry, cols, sd] of [[-7, -22.5, 0.3, ['#2f6ab8', '#f2f0e8', '#c8323a'], 1], [6.5, -23.5, -0.2, ['#2fa86a', '#f2d24a', '#f2f0e8'], 2], [-13, -24.5, 0.6, ['#c8323a', '#f2f0e8', '#2f6ab8'], 3], [13, -22, -0.5, ['#e8823a', '#2f4a8a', '#f2f0e8'], 4]]) {
    const b = P.perahu(5.2, cols, sd); b.rotation.y = Math.PI / 2 + ry; b.position.set(x, groundY(x, z), z); scene.add(b); boats.push(b);
  }
  for (const [x, z, ry] of [[9, -20.5, 0.2], [-10, -21, -0.3]]) { const j = P.jaring(3.2, 1.6); j.rotation.y = ry; j.position.set(x, groundY(x, z), z); scene.add(j); }
  for (const [x, z, h, sd, ln] of [[-9, -19, 8, 1, 0.9], [11, -20.5, 9, 2, -1.2], [-16, -21, 8.5, 3, 0.7], [17, -22, 7.5, 4, -0.8], [-5, -19.5, 7, 5, 0.5], [22, -19.5, 9, 6, -0.6], [-22, -20, 9, 7, 0.8]]) { const k = P.kelapa(h, sd, ln); k.position.set(x, groundY(x, z), z); scene.add(k); }
  const fish = []; for (let i = 0; i < 26; i++) { const f = P.ikan(i); const x = (r() - 0.5) * 22, z = -31 - r() * 13; f.userData.home = [x, z]; f.rotation.y = r() * 6.3; scene.add(f); fish.push(f); }
  // hill: trees + a few huts
  for (let i = 0; i < 26; i++) { const x = (r() - 0.5) * 70, z = 18 + r() * 40; if (Math.abs(x) < 9 && z < 30) continue; const t = P.pohon(1 + r() * 0.5, 30 + i, ['#5f8a34', '#4f7f2e', '#6a9a3a'][i % 3]); t.position.set(x, groundY(x, z) - 0.2, z); scene.add(t); }
  for (let i = 0; i < 10; i++) { const x = (r() - 0.5) * 60, z = 16 + r() * 30; const b = P.semak(1.2, 50 + i); b.position.set(x, groundY(x, z), z); scene.add(b); }
  const birds = P.burung(9, [0, 16, -24], 12); scene.add(birds); const birds2 = P.burung(7, [-14, 20, 18], 16, 6); scene.add(birds2);
  const fx = particles(scene, 5000);
  const kite = P.layang(); scene.add(kite, kite.userData.line);
  // distant mountains on the horizon to the sides
  for (const [x, z, sx, sy, c] of [[-120, -40, 1.6, 0.35, '#9ab0b4'], [130, 20, 1.4, 0.3, '#a8bcbc']]) { const m = new THREE.Mesh(new THREE.SphereGeometry(40, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshBasicMaterial({ color: c, fog: false })); m.scale.set(sx, sy, 1); m.position.set(x, -1, z); scene.add(m); }

  if (marege) { gang.visible = false; poles.forEach((p) => { p.visible = false; }); m1.visible = false; scene.children.filter((o) => o.isMesh && o.geometry && o.geometry.type === 'TubeGeometry').forEach((o) => { o.visible = false; }); scene.children.filter((o) => o.isGroup && o.children.some((c) => c.geometry && c.geometry.type === 'PlaneGeometry' && c.position.y < 0)).forEach(() => {}); }   // 1700s: no poles/cables/paving/motorbike
  // ---- Marege' (Makassan trepang voyages): padewakang fleet offshore + a trepang camp on the beach
  const fleet = [], campSmoke = [];
  if (marege) { for (let k = 0; k < 4; k++) { const sh = HD.padewakang(k + 1); sh.rotation.y = Math.PI / 2 + (k - 1.5) * 0.25; sh.position.set(-18 + k * 12, -0.6, -52 - (k % 2) * 10); scene.add(sh); bakeG(sh); fleet.push(sh); }
    const kc = HD.kampTeripang(groundY, -6, -21.5, 3); scene.add(kc.group); bakeG(kc.group); campSmoke.push(...kc.smoke); }
  // ---- penyu (sea turtle) story: nesting mothers, a hatched nest + hatchlings, hatchery, swimming turtles, lamps, town on the hill
  const swimPose = (i, t) => { const a = t * 0.06 + i * 1.3, cx = [-20, -6, 8, 18, -12][i], cz = [-44, -40, -43, -48, -52][i]; return [cx + Math.cos(a) * 3, cz + Math.sin(a) * 2, -a - Math.PI / 2]; };
  const moms = [], swimmers = [], beachL = [], beachGlow = []; let tk = null, townWalls = null; const NEST = [1.5, -21.5], NT = 90;
  if (penyu) {
    for (const [x, z, ry] of [[-1.5, -25, -1.45], [10, -25.8, -1.75], [-17, -25.5, -1.6]]) { const m = HD.penyu(1.15); m.position.set(x, groundY(x, z), z); m.rotation.y = ry; scene.add(m); moms.push(m);
      const pit = new THREE.Mesh(new THREE.CircleGeometry(0.55, 16), new THREE.MeshStandardMaterial({ color: '#8a7a5a', roughness: 1, polygonOffset: true, polygonOffsetFactor: -4 })); pit.rotation.x = -Math.PI / 2; pit.position.set(x, groundY(x, z - 0.9) + 0.02, z - 0.9); scene.add(pit);
      for (let e = 0; e < 9; e++) { const egg = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 6), MAT.color('#f4f0e2', 0.5)); egg.position.set(x + (e % 3 - 1) * 0.1, groundY(x, z) + 0.04 + Math.floor(e / 3) * 0.02, z - 0.9 + (Math.floor(e / 3) - 1) * 0.1); scene.add(egg); }
      for (let q = 0; q < 14; q++) { const tr = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.12), new THREE.MeshStandardMaterial({ color: '#b8a888', roughness: 1, polygonOffset: true, polygonOffsetFactor: -4 })); tr.rotation.x = -Math.PI / 2; tr.position.set(x + (q % 2 ? 0.35 : -0.35), groundY(x, z) + 0.015, z - 1.2 - q * 0.42); scene.add(tr); } }   // crawl tracks down to the sea
    { const pit = new THREE.Mesh(new THREE.CircleGeometry(0.5, 16), new THREE.MeshStandardMaterial({ color: '#7a6a4a', roughness: 1, polygonOffset: true, polygonOffsetFactor: -4 })); pit.rotation.x = -Math.PI / 2; pit.position.set(NEST[0], groundY(NEST[0], NEST[1]) + 0.02, NEST[1]); scene.add(pit); }
    tk = HD.tukik(NT); scene.add(tk);
    // hatchery: bamboo fence, nest markers, sign, a small hut
    { const hx = -12.5, hz = -20.2; for (const [x, z, ry, len] of [[hx, hz - 1.8, 0, 5], [hx, hz + 1.8, 0, 5], [hx - 2.5, hz, Math.PI / 2, 3.6], [hx + 2.5, hz, Math.PI / 2, 3.6]]) { const f = HD.pagarBambu(len); f.position.set(x, groundY(x, z), z); f.rotation.y = ry; scene.add(f); }
      for (let i = 0; i < 12; i++) { const x = hx - 1.8 + (i % 4) * 1.2, z = hz - 1.1 + Math.floor(i / 4) * 1.1; const st0 = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.5, 4), MAT.color('#c9a462')); st0.position.set(x, groundY(x, z) + 0.25, z); scene.add(st0); const tg0 = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.1), MAT.color(['#f4f0e6', '#f2d24a'][i % 2])); tg0.position.set(x, groundY(x, z) + 0.45, z + 0.01); scene.add(tg0); const mound = new THREE.Mesh(new THREE.SphereGeometry(0.3, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), MAT.color('#cdb890', 1)); mound.scale.y = 0.3; mound.position.set(x, groundY(x, z), z); scene.add(mound); }
      const sg = L.spanduk('PENANGKARAN PENYU', 4.6, 0.7, 2.0, { bg: '#2a7a4a', fg: '#f4f0e6', border: '#f2d24a' }); sg.position.set(hx, groundY(hx, hz + 2.4), hz + 2.4); scene.add(sg);
    }
    for (let i = 0; i < 5; i++) { const m = HD.penyu(1.5); scene.add(m); swimmers.push(m); }
    // beach lamps (warm) + a row of lamps along the gang; town on the hill with glowing windows at night
    for (const [x, z] of [[-6, -16.5], [6.5, -16.5], [-18, -16], [18, -16], [-2.3, -6], [2.3, 4]]) { const pl = P.tiang(5.2); pl.position.set(x, groundY(x, z), z); scene.add(pl); const g = new THREE.Mesh(new THREE.SphereGeometry(0.25, 10, 8), MAT.glow('#ffe2a8', 0)); g.position.set(x, groundY(x, z) + 5.3, z); scene.add(g); beachGlow.push(g); const l = new THREE.PointLight('#ffc890', 0, 16, 1.5); l.position.copy(g.position); scene.add(l); beachL.push(l); }
    const town = KOTA.layout({ x0: -90, x1: 90, z0: 20, z1: 90, groundY, ok: (x, z) => groundY(x, z) > 2.5 && !(Math.abs(x) < 9 && z < 30), seed: 31, block: 22, density: 0.85 }); const th = KOTA.houses(scene, town.houses); KOTA.trees(scene, town.trees); KOTA.palms(scene, town.palms); townWalls = th && th.walls.material;
    for (const side of [-1, 1]) { const t2 = KOTA.layout({ x0: side < 0 ? -95 : 22, x1: side < 0 ? -22 : 95, z0: -16, z1: 18, groundY, ok: (x, z) => true, seed: side < 0 ? 33 : 35, block: 20, density: 0.8 }); const th2 = KOTA.houses(scene, t2.houses); KOTA.trees(scene, t2.trees); KOTA.palms(scene, t2.palms); }
    HD.ground(scene, { x0: -40, x1: 40, z0: -17, z1: 40, groundY, ok: (x, z) => Math.abs(x) > 2.2 && !(Math.abs(x) > 2.2 && Math.abs(x) < 9.5 && z > -11 && z < 11.5) && !(x < -1 && x > -6 && z < -12.5 && z > -17), n: 2600, seed: 41 });
    for (let k = 0; k < 4; k++) { const c = HD.kucing(['#e8a03a', '#2a2a30', '#f2ebe0', '#a8784a'][k]); c.position.set([-1.2, 1.3, -0.8, 1.1][k], 0.02, [-8, 2, 7, -12][k]); c.rotation.y = k * 1.7; scene.add(c); }
    for (let k = 0; k < 4; k++) { const kb = HD.kambing(['#f2ebe0', '#3a2a22', '#a8784a', '#f2ebe0'][k]); kb.position.set(-14 + k * 3, groundY(-14 + k * 3, 20 + k * 2), 20 + k * 2); kb.rotation.y = k; scene.add(kb); }
  }
  // night lights
  const porch = new THREE.PointLight('#ffc27a', 0, 9, 1.6); porch.position.set(-3.3, 2.55, 0.9); scene.add(porch);
  const porch2 = new THREE.PointLight('#ffc27a', 0, 8, 1.6); porch2.position.set(3.3, 2.55, 9.2); scene.add(porch2);
  let bulbMat = null; houses[0].parent.traverse((o) => { if (o.userData && o.userData.bulb) bulbMat = o.material; });

  // ------------------------------------------------------------- story-facing state
  const st = { time: 'day', recede: 0, wave: 0, quake: 0, kite: false, grade: {}, acts: [], hatch: null, mom: 'dig' };
  const actors = new Map();
  const getActor = (id, h, res, step) => { if (!actors.has(id)) actors.set(id, charBillboard(scene, { height: h, res, light: 0.5, step })); return actors.get(id); };
  let lastTime = '';
  const applyTime = () => {
    if (st.time === lastTime) return; lastTime = st.time;
    const night = st.time === 'night';
    scene.background = night ? nightSky : daySky; scene.environment = night ? nightSky : daySky; scene.environmentIntensity = night ? 0.25 : 0.45;
    sun.color.set(night ? '#8aa0e8' : '#ffd9a6'); sun.intensity = night ? 0.55 : 3.4; sun.position.set(night ? 12 : -10, 12, night ? -2 : 6).add(sun.target.position);
    hemi.color.set(night ? '#2a3a70' : '#cfe6ff'); hemi.groundColor.set(night ? '#1a1410' : '#8a6a48'); hemi.intensity = night ? 0.45 : 0.6;
    scene.fog.color.set(night ? '#141c38' : '#e6dcc8'); scene.fog.near = night ? 30 : 60; scene.fog.far = night ? 140 : 280; porch.intensity = porch2.intensity = night ? 9 : 0; if (bulbMat) bulbMat.emissiveIntensity = night ? 4 : 0.3;
    if (penyu) { for (const l of beachL) l.intensity = night ? 14 : 0; for (const g of beachGlow) g.material.emissiveIntensity = night ? 5 : 0; if (townWalls) { townWalls.emissive.set(night ? '#ffc070' : '#000000'); townWalls.emissiveIntensity = night ? 0.5 : 0; } if (night) { sun.color.set('#9ab4ff'); sun.intensity = 1.3; hemi.color.set('#5a6aaa'); hemi.groundColor.set('#2a2018'); hemi.intensity = 0.85; scene.fog.color.set('#1a2444'); scene.fog.near = 50; scene.fog.far = 220; } }
    st.grade = st.time === 'sepia' ? { sat: 0.32, warm: 0.16, vig: 0.5, grain: 0.06, lift: 0.05 } : night ? { sat: 1.05, warm: 0.02, vig: 0.42, grain: 0.03, lift: 0.03 } : { sat: 1.08, warm: 0.06, vig: 0.3, grain: 0.025, lift: 0.02 };
  };

  // crowd presets: return [{id, x, z, y?, look, o, h}]
  const ext = (id, look, x, z, o = {}, h = 1.62) => ({ id, look, x, z, o, h });
  const DAY_CAST = () => [
    ext('ibu1', WOMEN[0], 4.55, -2.9, { talk: true, expr: 'smile', armR: 0.9 }), ext('ibu2', WOMEN[1], 4.75, -4.6, { expr: 'laugh', laugh: true }, 1.56),
    ext('pak1', MEN[0], -1.8, -13.6, { expr: 'smile', talk: true }), ext('pak2', MEN[1], -1.4, -15.0, { expr: 'smug', armR: 1.6 }), ext('pak3', MEN[4], -2.1, -16.3, { expr: 'laugh', laugh: true }),
    ext('nel1', MEN[2], -6.0, -24.8, { lean: -0.35, armR: 1.4, armL: 1.3, expr: 'determined' }), ext('nel2', MEN[6], -8.2, -27.2, { lean: 0.3, armR: 1.4, armL: 1.3, expr: 'determined' }),
    ext('kakek', MEN[7], 3.4, 9.0, { expr: 'calm' }, 1.55), ext('nenek', NENEK, TERAS.x, TERAS.z, { expr: 'smile' }, 1.48),
    ext('ibu3', WOMEN[2], 2.9, 0.6, { expr: 'smile', armL: 0.6 }), ext('nel3', MEN[2], 8.4, -21.4, { expr: 'calm', armR: 1.2, armL: 1.0, lookY: 0.6 }), ext('nel4', MEN[5], -9.6, -21.9, { expr: 'smile', armR: 1.3, talk: true }),
    ext('sapu', WOMEN[5], 3.3, -8.4, { expr: 'calm', armR: 0.7, armL: 0.5, lean: 0.12 }, 1.56), ext('pak6', MEN[1], -3.4, 7.6, { expr: 'smug', talk: true }), ext('ibu6', WOMEN[3], -3.1, 9.0, { expr: 'laugh', laugh: true }, 1.54),
    { ...ext('pkid1', KIDS[4], -3.2, -27.0, { expr: 'laugh', armR: 2.6, armL: 2.4, splash: true }, 1.08), dir: [0.3, -1] }, ext('pkid2', KIDS[1], -1.6, -26.6, { expr: 'laugh', armR: 2.2, splash: true }, 1.1), ext('pkid3', KIDS[3], 0.2, -27.2, { expr: 'shock', armL: 2.5, splash: true }, 1.05),
    { ...ext('kite', KIDS[3], 1.6, -21.5, { expr: 'laugh', armR: 2.6 }, 1.12), dir: [0.3, -1] },
  ];
  const TOUR = [{ robe: '#f2d24a', outfit: 'tee', hair: 'mop', hairColor: '#e8c86a', bottom: '#3a6a8a', glasses: true }, { robe: '#e86a8a', outfit: 'dress', hair: 'bob', hairColor: '#c8a050' }, { robe: '#3a3a42', outfit: 'tee', hair: 'side', bottom: '#2a2a30' }, { robe: '#5ab8a8', outfit: 'dress', hat: 'kerudung', hatColor: '#f4f0e6' }, { robe: '#e8823a', outfit: 'tee', hair: 'spike', hairColor: '#2a2a30', bottom: '#3a4a6a' }];
  const RANGER = { robe: '#4a6a3a', outfit: 'uniform', hat: 'caping', bottom: '#3a4a2a' };
  const presets = {
    penyu(lt, tg, o = {}) { // night: a ranger by the nesting mother, tourists in a half circle (some with phone torches), villagers in the gang
      const a = [], [mx, mz] = [moms[0].position.x, moms[0].position.z], nf = o.flash ?? 0;
      a.push({ ...ext('ranger', RANGER, mx - 1.6, mz + 1.4, { expr: o.rangerExpr || 'calm', talk: !!o.talk, armR: o.stop ? 2.4 : 0.8, point: o.stop ? 1 : 0, say: o.say || null, sayLeft: 'top' }, 1.62), dir: [0.6, -1], res: 480 });
      for (let i = 0; i < (o.noCrowd ? 0 : 12); i++) { const an = Math.PI * (0.15 + i * 0.065), rr = 4.2 + (i % 2) * 1.1, x = mx + Math.cos(an) * rr * 1.2, z = mz + Math.sin(an) * rr; const kid = i % 4 === 3, fl = i < nf;
        a.push({ ...ext('tw' + i, kid ? KIDS[i % KIDS.length] : TOUR[i % TOUR.length], x, z, { expr: fl ? 'smile' : ['shock', 'smile', 'calm', 'laugh'][i % 4], armR: fl ? 1.7 : 0.4, armL: i % 5 === 1 ? 1.2 : 0.3, flash: fl, flashAt: [mx, mz], lean: 0.1 }, kid ? 1.1 : 1.6), dir: [mx - x, mz - z] }); }
      for (let i = 0; i < 6; i++) { const w = ((tg * 0.06 + i * 0.17) % 2), wz = w < 1 ? 10 - w * 24 : -14 + (w - 1) * 24; a.push({ ...ext('gn' + i, i % 2 ? WOMEN[i % 6] : MEN[i % 8], (i % 2 ? 0.7 : -0.7), wz, { walk: true, expr: 'smile', talk: i % 3 === 0 }), dir: [0, w < 1 ? -1 : 1] }); }
      a.push(ext('ibuW', WOMEN[2], -3.6, -13.4, { expr: 'smile', talk: true }, 1.56), ext('pakW', MEN[1], -1.9, -14.6, { expr: 'laugh', laugh: true }), ext('pakW2', MEN[4], -2.4, -15.8, { expr: 'smile' }));
      for (let i = 0; i < 4; i++) a.push(ext('pr' + i, i % 2 ? WOMEN[i] : MEN[i], [-3.2, 3.3, -3.0, 3.4][i], [0.4, 9.0, 8.4, -2.6][i], { expr: 'smile', talk: i % 2 === 0, noLegs: true }, 1.5));
      return a;
    },
    lepas(lt, tg, o = {}) { // day: kids + tourists releasing hatchlings at the waterline, a ranger, people on the beach
      const a = [...DAY_CAST()], sz = shoreZ(LEVEL0);
      a.push({ ...ext('ranger', RANGER, 0.2, sz + 3.2, { expr: 'smile', talk: true, armR: 1.4 }, 1.62), dir: [0, -1] });
      for (let i = 0; i < 12; i++) { const x = -5 + i * 1.0 + (i % 2) * 0.3, z = sz + 2.0 + (i % 3) * 0.6; a.push({ ...ext('lp' + i, i % 3 === 0 ? TOUR[i % TOUR.length] : KIDS[i % KIDS.length], x, z, { expr: ['laugh', 'smile', 'shock', 'laugh'][i % 4], lean: 0.35, lookY: 0.9, armR: 0.9, armL: 0.9, jump: i % 5 === 2 ? Math.abs(Math.sin(tg * 4 + i)) * 30 : 0 }, i % 3 === 0 ? 1.6 : 1.1), dir: [0, -1] }); }
      return a;
    },
    pagi(lt, tg) {
      const a = DAY_CAST();
      const k = (tg * 0.9) % (Math.PI * 2); // kids chase around a loop in the gang
      a.push({ ...ext('anak1', KIDS[0], Math.cos(k) * 1.3, -4 + Math.sin(k) * 2.4, { walk: true, expr: 'laugh' }, 1.12), dir: [-Math.sin(k) * 1.3, Math.cos(k) * 2.4] });
      a.push({ ...ext('anak2', KIDS[2], Math.cos(k - 0.9) * 1.3, -4 + Math.sin(k - 0.9) * 2.4, { walk: true, expr: 'shock' }, 1.08), dir: [-Math.sin(k - 0.9) * 1.3, Math.cos(k - 0.9) * 2.4] });
      const w = ((tg * 0.075) % 2), wz = w < 1 ? 11 - w * 26 : -15 + (w - 1) * 26;                       // walkers up and down the gang
      a.push({ ...ext('jalan1', WOMEN[3], 0.7, wz, { walk: true, expr: 'smile' }), dir: [0, w < 1 ? -1 : 1] });
      const w2 = ((tg * 0.06 + 0.5) % 2), wz2 = w2 < 1 ? -15 + w2 * 26 : 11 - (w2 - 1) * 26;
      a.push({ ...ext('jalan2', MEN[3], -0.7, wz2, { walk: true, expr: 'smile' }), dir: [0, w2 < 1 ? 1 : -1] });
      st.kite = true; return a;
    },
    malam(lt, tg) { return []; },                        // stage is cleared; the story places nenek + kids
    pantai(lt, tg, o = {}) {                             // 1907: villagers walk out onto the exposed seabed for fish
      const sz = shoreZ(LEVEL0 - 0.5 * st.recede), a = [];
      const ppl = [MEN[2], WOMEN[0], MEN[6], KIDS[0], WOMEN[4], MEN[0], KIDS[2], WOMEN[2], MEN[5], MEN[1]];
      ppl.forEach((look, i) => { const x = -9 + i * 2 + Math.sin(i * 3.1) * 0.8, base = -22 - (i % 3) * 1.5; const z = Math.min(base, base - (base - (sz + 5 + (i % 4))) * sm(st.recede * 1.3 - i * 0.04));
        const bend = o.alarm ? 0 : sm((st.recede - 0.35) * 3); a.push(ext('b' + i, look, x, z, { lean: (i % 2 ? 1 : -1) * 0.25 * bend, squash: 1 - 0.07 * bend, lookY: bend, armL: 0.1 - bend * 0.4, armR: 0.1 + bend * 0.3, expr: o.alarm ? (i % 2 ? 'scream' : 'shock') : bend > 0.5 ? (i % 3 ? 'laugh' : 'smile') : 'shock', walk: !o.alarm && bend < 0.5 && st.recede > 0.05, shake: o.alarm ? 0.25 : 0 }, look === KIDS[0] || look === KIDS[2] ? 1.1 : 1.6)); a[a.length - 1].dir = [0, -1]; });
      return a;
    },
    lari(lt, tg, o = {}) {                               // 2004: quake, then everyone runs for the hill shouting "smong"
      const t0 = o.run ?? 1.0, cast = [...DAY_CAST(), ext('anak1', KIDS[0], 0.6, -3.2, {}, 1.12), ext('anak2', KIDS[2], -0.4, -4.6, {}, 1.08), ext('anak3', KIDS[1], 0.2, 2.5, {}, 1.1), ext('ibu4', WOMEN[4], -0.6, -9, {}), ext('ibu5', WOMEN[5], 0.8, -11, {}), ext('pak4', MEN[5], 0.4, -18, {}), ext('pak5', MEN[3], -1.0, -21, {})];
      return cast.map((c, i) => {
        const dl = t0 + (i % 5) * 0.12, run = Math.max(0, lt - dl), sp = 3.6 + (i % 4) * 0.35, tx = -6 + ((i * 5) % 13) * 0.95, tz = 17 + (i % 4) * 1.3;
        const pts = [[c.x, c.z], [Math.max(-1.3, Math.min(1.3, c.x)), Math.max(c.z, -16)], [Math.max(-1.3, Math.min(1.3, c.x)) * 0.6, 13], [tx, tz]];
        let d = run * sp, x = c.x, z = c.z;
        for (let k = 0; k < pts.length - 1; k++) { const [ax, az] = pts[k], [bx, bz] = pts[k + 1], L = Math.hypot(bx - ax, bz - az); if (d <= L) { x = ax + (bx - ax) * (d / Math.max(L, 1e-6)); z = az + (bz - az) * (d / Math.max(L, 1e-6)); break; } d -= L; x = bx; z = bz; }
        const moving = run > 0 && !(x === tx && z === tz);
        const shout = run > 0.1 && run < 2.2 && i % 3 === 0;
        let dir = [0, -1]; for (let q = 0; q < pts.length - 1; q++) { const [ax, az] = pts[q], [bx, bz] = pts[q + 1]; if ((x - ax) * (bx - x) >= -1e-6 && (z - az) * (bz - z) >= -1e-6 && (bx !== ax || bz !== az)) { dir = [bx - ax, bz - az]; break; } }
        return { ...c, x, z, dir: run > 0 ? (moving ? dir : [0, -1]) : null, o: { walk: moving, expr: run > 0 ? (i % 2 ? 'scream' : 'panic') : 'shock', shake: run > 0 ? 0 : st.quake * 0.8, armR: moving ? 2.4 : 0.6, armL: moving ? 2.2 : 0.5, say: shout ? 'SMONG!' : null, sweat: run > 0 ? 1 : 0 } };
      });
    },
    bukit(lt, tg) {                                      // everyone safe on the hillside
      const cast = [...DAY_CAST(), ext('anak1', KIDS[0], 0, 0, {}, 1.12), ext('anak2', KIDS[2], 0, 0, {}, 1.08), ext('anak3', KIDS[1], 0, 0, {}, 1.1), ext('ibu4', WOMEN[4], 0, 0, {}), ext('ibu5', WOMEN[5], 0, 0, {}), ext('pak4', MEN[5], 0, 0, {}), ext('pak5', MEN[3], 0, 0, {})];
      return cast.map((c, i) => ({ ...c, x: -6 + ((i * 5) % 13) * 0.95 + Math.sin(i) * 0.4, z: 17 + (i % 4) * 1.3, dir: i % 5 === 0 ? null : [0, -1], o: { expr: ['worried', 'cry', 'shock', 'calm', 'worried'][i % 5], look: ((i * 7) % 5 - 2) * 0.3, armL: i % 4 === 0 ? 2.5 : 0.4 } }));
    },
  };

  const camRight = new THREE.Vector3();
  const api = {
    time(kind) { st.time = kind; },
    cam(cam, keys, lt) { camPath(cam, keys, lt); { const gy = groundY(cam.position.x, cam.position.z) + 0.7; if (cam.position.y < gy) { const dy = gy - cam.position.y; cam.position.y = gy; cam.rotateX(-Math.atan2(dy, 12)); } } if (st.quake > 0) { const q = st.quake, t = lt; cam.position.x += Math.sin(t * 37) * 0.06 * q + Math.sin(t * 23) * 0.04 * q; cam.position.y += Math.sin(t * 41) * 0.05 * q; cam.rotation.z += Math.sin(t * 29) * 0.02 * q; } },
    sea({ recede = 0, wave = 0 } = {}) { st.recede = recede; st.wave = wave; },
    quake(k) { st.quake = k; },
    preset(name, lt, tg, o) { st.acts.push(...presets[name](lt, tg, o)); },
    actor(id, look, x, z, o = {}, { h = 1.6, y, res = 640, step = 0, dir = null } = {}) { st.acts.push({ id, look, x, z, y, o, h, res, step, dir }); },
    kite(on) { st.kite = on; },
    hatch(o) { st.hatch = o; },              // penyu: { t: seconds since hatching, lost: 0..1 fraction crawling toward the lights }
    mom(mode) { st.mom = mode; },            // 'dig' | 'crawl'
    swim: (i, t) => swimPose(i, t), NEST, moms: () => moms.map((m) => [m.position.x, m.position.z]),
  };

  return {
    api, state: st,
    begin() { st.acts = []; st.quake = 0; st.recede = 0; st.wave = 0; st.kite = false; st.hatch = null; st.mom = 'dig'; },
    end(tg, cam) {
      applyTime();
      // sea surface: level + layered swell; foam on the shoreline
      const level = LEVEL0 - 0.5 * st.recede, p = seaGeo.attributes.position;
      for (let i = 0; i < p.count; i++) { const x = seaBase[i * 3], z = seaBase[i * 3 + 2] - 130; const amp = 1 - st.recede * 0.55; p.setY(i, level + amp * (0.06 * Math.sin(x * 0.31 + tg * 1.3) + 0.04 * Math.sin(z * 0.45 - tg * 1.7) + 0.08 * Math.sin(z * 0.09 - tg * 0.8))); }
      p.needsUpdate = true; seaGeo.computeVertexNormals();
      const sz = shoreZ(level); foam.position.set(0, level + 0.07, sz - 0.8 + Math.sin(tg * 0.8) * 0.5); foamMap.offset.x = tg * 0.01; foam.material.opacity = 0.75 + 0.2 * Math.sin(tg * 0.8);
      crest.visible = lip.visible = st.wave > 0;
      if (st.wave > 0) { const z = -95 + st.wave * 55, hk = 0.55 + st.wave * 1.1; crest.position.set(0, level - 0.2, z); crest.scale.set(1, hk, 1); lip.position.set(0, level + 6.9 * hk, z - 2.6); lip.scale.y = hk; }
      for (const f of fish) { const [x, z] = f.userData.home, gy = groundY(x, z), show = gy > level + 0.06 && st.recede > 0.1; f.visible = show; if (show) { f.position.set(x, gy, z); f.userData.flop(tg); f.position.y += gy; } }
      for (const c of chickens) { c.visible = st.time !== 'night'; c.userData.peck(tg + c.position.x); }
      birds.userData.tick(tg); birds2.userData.tick(tg + 5); birds2.visible = birds.visible = st.time !== 'night';
      // ---- particles: surf along the waterline, glints, crest spray, running dust
      fx.begin();
      for (let x = -70; x <= 70; x += 1.2) { const ph = Math.sin(tg * 1.1 + x * 0.21), zz = sz - 0.4 - ph * 0.9; fx.put(x, level + 0.09, zz, 1.2 + fx.hash(x) * 1.2, (0.35 + 0.35 * Math.max(0, ph)) * (st.time === 'night' ? 0.4 : 1), '#ffffff'); if (ph > 0.85) for (let q = 0; q < 3; q++) fx.put(x + (fx.hash(x + q) - 0.5), level + 0.2 + q * 0.18 * (ph - 0.85) * 6, zz - 0.2, 0.35, 0.6, '#ffffff'); }
      if (st.time === 'day') for (let n = 0; n < 380; n++) { const x = (fx.hash(n * 1.3) - 0.5) * 160, z = sz - 4 - fx.hash(n * 2.7) * 110, tw = Math.max(0, Math.sin(tg * (3 + fx.hash(n) * 4) + n * 1.7)); fx.put(x, level + 0.12, z, 0.45 + fx.hash(n * 5.1) * 0.5, Math.pow(tw, 10) * 0.95, '#fffbe8'); }
      if (st.wave > 0) { const z = crest.position.z, hk = crest.scale.y; fx.emit(tg, { origin: (ti, i) => ({ x: (fx.hash(i * 2.9) - 0.5) * 180, y: level + 6.6 * hk, z: z + 1.5 }), rate: 220, life: 1.8, v: [0, 3, 3], spread: [1.5, 2, 1.5], g: 6, size: [1.2, 3.6], alpha: 0.8, seed: 31 }); }
      for (const a of st.acts) { if (!a.o || !a.o.walk || !a.dir || a.z < BEACH0 - 30) continue; const dl = Math.hypot(a.dir[0], a.dir[1]) || 1, run = a.o.expr === 'panic' || a.o.expr === 'scream', sp = run ? 3.6 : 1.0, dx = a.dir[0] / dl, dz = a.dir[1] / dl, gy = groundY(a.x, a.z);
        fx.emit(tg, { origin: (ti) => ({ x: a.x - dx * sp * (tg - ti), y: gy + 0.05, z: a.z - dz * sp * (tg - ti), vx: -dx * 0.4, vy: 0.5, vz: -dz * 0.4 }), rate: run ? 16 : 5, life: 0.7, spread: [0.3, 0.2, 0.3], g: 0.3, size: [0.15, 0.6], alpha: a.z < BEACH0 ? 0.55 : 0.35, color: a.z < BEACH0 ? '#e8d8b0' : '#c8b898', seed: a.id.length * 13 }); }
      if (penyu) { const night = st.time === 'night';
        moms.forEach((m, i) => m.userData.tick(tg + i * 2, st.mom));
        swimmers.forEach((m, i) => { const [x, z, ry] = swimPose(i, tg); m.position.set(x, level - 0.04 + Math.sin(tg * 0.6 + i) * 0.04, z); m.rotation.y = ry; m.userData.tick(tg + i, 'swim'); if (!night) fx.put(x + Math.cos(m.rotation.y) * 0.8, level + 0.1, z - Math.sin(m.rotation.y) * 0.8, 0.5, 0.4, '#ffffff'); });
        const H = st.hatch; for (let i = 0; i < NT; i++) { if (!H) { tk.userData.set(i, 0, -50, 0, 0, false); continue; } const hx = fx.hash(i * 1.7), hz = fx.hash(i * 3.3), lost = i < NT * (H.lost || 0), delay = hx * 2.5, run = Math.max(0, H.t - delay), sp = 0.32 + hz * 0.2;
          const ang = lost ? Math.PI / 2 + (hz - 0.5) * 1.6 : -Math.PI / 2 + (fx.hash(i * 7.3) - 0.5) * 1.3, wig = Math.sin(run * 3 + i) * 0.25, x = NEST[0] + (hx - 0.5) * 1.6 + Math.cos(ang) * run * sp, z = NEST[1] + (fx.hash(i * 5.9) - 0.5) * 1.2 + Math.sin(ang) * run * sp;
          const inSea = !lost && z < sz + 0.4; tk.userData.set(i, x, groundY(x, z), z, -(ang + wig), H.t > delay && !inSea, tg); }
        tk.userData.done();
        for (const a of st.acts) if (a.o && a.o.flash) { const y = groundY(a.x, a.z) + 1.25, tx = a.o.flashAt ? a.o.flashAt[0] : a.x, tz = a.o.flashAt ? a.o.flashAt[1] : a.z - 3; fx.put(a.x + 0.25, y, a.z + 0.05, 0.35, 1, '#ffffff'); for (let q = 1; q < 14; q++) { const k = q / 14; fx.put(a.x + (tx - a.x) * k, y - y * k * 0.9, a.z + (tz - a.z) * k, 0.25 + k * 1.4, 0.32 * (1 - k * 0.6), '#fffbe8'); } }
        if (night) for (let n = 0; n < 260; n++) { const z = sz - 3 - fx.hash(n * 2.1) * 150, w = 1.5 + (sz - z) * 0.06, x = 6 + (fx.hash(n * 1.3) - 0.5) * w, tw = Math.max(0, Math.sin(tg * (2 + fx.hash(n) * 3) + n)); fx.put(x, level + 0.1, z, 0.5 + fx.hash(n * 4) * 0.6, 0.5 + tw * 0.5, '#e8f0ff'); }
      }
      fleet.forEach((sh, i) => { sh.position.y = -0.6 + Math.sin(tg * 0.8 + i) * 0.15; sh.rotation.z = Math.sin(tg * 0.6 + i) * 0.03; });
      campSmoke.forEach(([x, y, z], i) => fx.emit(tg, { origin: () => ({ x, y, z }), rate: 6, life: 5, v: [0.5, 1.2, 0.2], spread: [0.3, 0.2, 0.3], g: -0.15, size: [0.6, 3.5], alpha: 0.4, color: '#d8d4cc', seed: 60 + i }));
      for (const a of st.acts) if (a.o && a.o.splash && st.recede < 0.2) fx.emit(tg, { origin: () => ({ x: a.x, y: level + 0.1, z: a.z }), rate: 26, life: 0.8, v: [0, 2.6, 0.4], spread: [1, 0.8, 1], g: 9.8, size: [0.18, 0.45], alpha: 0.9, seed: a.id.length * 31 });
      fx.end();
      // actors: show the ones used this frame, hide the rest
      const used = new Set();
      for (const a of st.acts) {
        if (!a.res && Math.hypot(a.x - cam.position.x, a.z - cam.position.z) < 2.2) continue; // extras never block the lens
        const bb = getActor(a.id, a.h, a.res || 320, a.step ?? 12); used.add(a.id);
        const onPorch = Math.abs(a.x) > 2.15 && Math.abs(a.x) < 4.3 && a.z < 12 && a.z > -11.5;
        const y = a.y ?? (onPorch ? 0.25 : groundY(a.x, a.z) + (a.z < BEACH0 ? 0.02 : 0));
        let fo = {};
        if (a.dir) { // body facing in the world → back view when facing away from the camera, flip/look when moving sideways
          const dl = Math.hypot(a.dir[0], a.dir[1]) || 1, dx = a.dir[0] / dl, dz = a.dir[1] / dl, cx = cam.position.x - a.x, cz = cam.position.z - a.z, cl = Math.hypot(cx, cz) || 1;
          const toward = (dx * cx + dz * cz) / cl; camRight.set(1, 0, 0).applyQuaternion(cam.quaternion); const side = dx * camRight.x + dz * camRight.z;
          fo = toward < -0.25 ? { back: true, flip: side < 0, look: 0 } : { look: Math.max(-1, Math.min(1, side * 1.2)), flip: false };
        }
        bb.place(a.x, y, a.z); bb.show(true); bb.face(cam); bb.update(tg, { ...a.look, ...a.o, ...fo, seed: KIT_idSeed(a.id) });
      }
      for (const [id, bb] of actors) if (!used.has(id)) bb.show(false);
      kite.visible = kite.userData.line.visible = st.kite;
      if (st.kite) { const kb = actors.get('kite'); const anchor = kb ? kb.mesh.position.clone().add(new THREE.Vector3(0.25, 1.15, 0)) : new THREE.Vector3(1.6, 1.2, -21.5); kite.userData.fly(tg, anchor); }
    },
  };
}
