// src3d/kota.js — dense "town filler" built from InstancedMeshes, so hundreds of houses, trees and palms
// cost a handful of draw calls. Close to the camera the sets keep their detailed props; this fills the
// middle and far distance so frames are never empty.
//   houses(scene, items)  items: { x, y, z, ry, w, d, h, rise, wall, roof, tank, antenna, fence }
//   trees(scene, items)   items: { x, y, z, s, col }
//   palms(scene, items)   items: { x, y, z, s, lean, ry }
//   streets(scene, items) items: { x, y, z, w, l, ry }
//   layout(opts) → { houses, trees, palms, streets }: a jittered street grid inside a region
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { rng, texSet, tint, MAT, TEX } from './kit.js';

const tmpM = new THREE.Matrix4(), tmpQ = new THREE.Quaternion(), tmpS = new THREE.Vector3(), tmpP = new THREE.Vector3(), tmpE = new THREE.Euler(), tmpC = new THREE.Color();
const setInst = (im, i, x, y, z, ry, sx, sy, sz, rx = 0, rz = 0) => { tmpE.set(rx, ry, rz); tmpQ.setFromEuler(tmpE); tmpP.set(x, y, z); tmpS.set(sx, sy, sz); tmpM.compose(tmpP, tmpQ, tmpS); im.setMatrixAt(i, tmpM); };

// ---------------------------------------------------------------- textures
const wallTex = () => texSet('kotaWall', 256, (c, hg, w, h, r) => {
  c.fillStyle = '#f4f0e6'; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 25; i++) { const x = r() * w, y = r() * h, s = 20 + r() * 60, g = c.createRadialGradient(x, y, 0, x, y, s); g.addColorStop(0, 'rgba(120,100,80,.12)'); g.addColorStop(1, 'rgba(120,100,80,0)'); c.fillStyle = g; c.fillRect(x - s, y - s, s * 2, s * 2); }
  const gr = c.createLinearGradient(0, h, 0, h * 0.75); gr.addColorStop(0, 'rgba(70,55,40,.4)'); gr.addColorStop(1, 'rgba(70,55,40,0)'); c.fillStyle = gr; c.fillRect(0, h * 0.75, w, h * 0.25);
  // door + two windows with frames, roster vents
  const frame = '#6a4428', glass = '#2a3444';
  c.fillStyle = frame; c.fillRect(w * 0.42, h * 0.36, w * 0.17, h * 0.6); c.fillStyle = '#8a5a34'; c.fillRect(w * 0.44, h * 0.39, w * 0.13, h * 0.57);
  for (const x of [0.1, 0.68]) { c.fillStyle = frame; c.fillRect(w * x, h * 0.38, w * 0.22, h * 0.32); c.fillStyle = glass; c.fillRect(w * x + 4, h * 0.38 + 4, w * 0.22 - 8, h * 0.32 - 8); c.fillStyle = 'rgba(200,90,90,.8)'; c.fillRect(w * x + 4, h * 0.38 + 4, (w * 0.22 - 8) * 0.3, h * 0.32 - 8); c.fillStyle = frame; c.fillRect(w * x + w * 0.11 - 2, h * 0.38, 4, h * 0.32); }
  c.fillStyle = '#3a3430'; for (const x of [0.12, 0.2, 0.7, 0.78]) c.fillRect(w * x, h * 0.26, w * 0.06, h * 0.06);
  c.fillStyle = 'rgba(90,70,50,.6)'; c.fillRect(0, h * 0.94, w, h * 0.06);
}, { normal: 0.8 });
const canopyTex = () => texSet('kotaCanopy', 256, (c, hg, w, h, r) => {
  c.fillStyle = '#5a8a34'; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 1600; i++) { const x = r() * w, y = r() * h; c.save(); c.translate(x, y); c.rotate(r() * 6.3); c.fillStyle = tint('#5f8f34', (r() - 0.5) * 0.6); c.beginPath(); c.ellipse(0, 0, 7 + r() * 5, 3 + r() * 2, 0, 0, 7); c.fill(); c.restore(); }
  for (let i = 0; i < 3000; i++) { hg.fillStyle = ['#606060', '#b0b0b0'][i % 2]; hg.fillRect(r() * w, r() * h, 3, 3); }
}, { normal: 2 });
const frondTexK = () => texSet('kotaFrond', 256, (c, hg, w, h, r) => {
  c.clearRect(0, 0, w, h); c.strokeStyle = '#6a7a30'; c.lineWidth = 4; c.beginPath(); c.moveTo(w / 2, h); c.lineTo(w / 2, 0); c.stroke();
  for (let y = h - 6; y > 6; y -= 6) { const k = 1 - y / h, L = w * 0.46 * Math.sin(Math.min(1, (1 - k) * 1.3) * Math.PI * 0.95); for (const s of [-1, 1]) { c.strokeStyle = ['#4f7f2a', '#5f8f32', '#456f24', '#6f9a3a'][Math.floor(r() * 4)]; c.lineWidth = 4; c.beginPath(); c.moveTo(w / 2, y); c.quadraticCurveTo(w / 2 + s * L * 0.5, y - 10, w / 2 + s * L, y + 8); c.stroke(); } }
}, { normal: 1 });

// ---------------------------------------------------------------- geometries (unit size, base at y = 0)
function roofGeo(ov = 0.12) { // gable prism, ridge along x, 1 × 1 footprint (+ overhang), rise 1
  const W = 0.5 + ov, D = 0.5 + ov, pos = [], uv = [];
  const quad = (a, b, c2, d, u = 3, v = 2) => { pos.push(...a, ...b, ...c2, ...a, ...c2, ...d); uv.push(0, 0, u, 0, u, v, 0, 0, u, v, 0, v); };
  quad([-W, -0.05, D], [W, -0.05, D], [W, 1, 0], [-W, 1, 0]); quad([W, -0.05, -D], [-W, -0.05, -D], [-W, 1, 0], [W, 1, 0]);
  for (const s of [-1, 1]) { pos.push(s * 0.5, 0, -0.5, s * 0.5, 0, 0.5, s * 0.5, 1, 0); uv.push(0, 0, 1, 0, 0.5, 0.6); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.computeVertexNormals(); return g;
}
function palmGeo() { // fronds only (trunk is a separate instanced cylinder)
  const parts = [];
  for (let i = 0; i < 9; i++) { const L = 3.2, w = 1.1, g = new THREE.PlaneGeometry(w, L, 2, 8); g.translate(0, L / 2, 0); const p = g.attributes.position; for (let k = 0; k < p.count; k++) { const y = p.getY(k), q = y / L; p.setZ(k, -1.8 * q * q); } g.rotateX(-(0.55 + (i % 3) * 0.25)); g.rotateY(i * 0.7); parts.push(g); }
  const m = mergeGeometries(parts); m.computeVertexNormals(); return m;
}

export function houses(scene, items) {
  const n = items.length; if (!n) return null;
  const wm = new THREE.MeshStandardMaterial({ map: wallTex().map, roughness: 0.9 });
  const gt = TEX.genteng(), rm = new THREE.MeshStandardMaterial({ map: gt.map, normalMap: gt.normalMap, roughness: 0.75, side: THREE.DoubleSide });
  const walls = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), wm, n), roofs = new THREE.InstancedMesh(roofGeo(), rm, n);
  const plinth = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), MAT.color('#8a8274', 0.9), n);
  const tanks = items.filter((h) => h.tank), tk = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.5, 0.5, 1, 10), MAT.color('#2f6ab8', 0.4), Math.max(1, tanks.length));
  const ants = items.filter((h) => h.antenna), an = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.02, 0.02, 1, 4), MAT.color('#9a9aa0', 0.4, 0.6), Math.max(1, ants.length));
  const fences = items.filter((h) => h.fence), fe = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), MAT.brick(3, 1), Math.max(1, fences.length));
  items.forEach((h, i) => {
    setInst(plinth, i, h.x, h.y + 0.2, h.z, h.ry, h.w + 0.1, 0.4, h.d + 0.1);
    setInst(walls, i, h.x, h.y + 0.3 + h.h / 2, h.z, h.ry, h.w, h.h, h.d); walls.setColorAt(i, tmpC.set(h.wall));
    setInst(roofs, i, h.x, h.y + 0.3 + h.h, h.z, h.ry, h.w * 1.08, h.rise, h.d * 1.08); roofs.setColorAt(i, tmpC.set(h.roof));
  });
  tanks.forEach((h, i) => { const c = Math.cos(h.ry), s = Math.sin(h.ry), ox = h.w * 0.25; setInst(tk, i, h.x + c * ox, h.y + 0.3 + h.h + h.rise * 0.55, h.z - s * ox, 0, 0.9, 1.0, 0.9); });
  ants.forEach((h, i) => { const c = Math.cos(h.ry), s = Math.sin(h.ry), ox = -h.w * 0.3; setInst(an, i, h.x + c * ox, h.y + 0.3 + h.h + h.rise + 1.2, h.z - s * ox, 0, 1, 2.4, 1, 0.05, 0.08); });
  fences.forEach((h, i) => { const c = Math.cos(h.ry), s = Math.sin(h.ry), oz = h.d / 2 + 2.2; setInst(fe, i, h.x + s * oz, h.y + 0.6, h.z + c * oz, h.ry, h.w + 2.5, 1.2, 0.3); });
  for (const m of [walls, roofs, plinth, tk, an, fe]) { m.castShadow = true; m.receiveShadow = true; m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; scene.add(m); }
  if (!tanks.length) tk.count = 0; if (!ants.length) an.count = 0; if (!fences.length) fe.count = 0;
  return { walls, roofs, plinth, tk, an, fe };
}
export function trees(scene, items) {
  const n = items.length; if (!n) return null; const ct = canopyTex();
  const cm = new THREE.MeshStandardMaterial({ map: ct.map, normalMap: ct.normalMap, roughness: 0.95 });
  const blobs = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), cm, n * 3), trunks = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.12, 0.2, 1, 6), MAT.color('#5a4230', 0.95), n);
  const r = rng(91);
  items.forEach((t, i) => {
    const s = t.s; setInst(trunks, i, t.x, t.y + 1.3 * s, t.z, 0, s, 2.6 * s, s);
    for (let k = 0; k < 3; k++) { const a = k * 2.1 + r(), d = k ? 0.9 * s : 0; setInst(blobs, i * 3 + k, t.x + Math.cos(a) * d, t.y + (3.3 + (k ? -0.3 : 0.5)) * s, t.z + Math.sin(a) * d, r() * 3, 1.5 * s * (k ? 0.85 : 1), 1.15 * s, 1.5 * s * (k ? 0.85 : 1)); blobs.setColorAt(i * 3 + k, tmpC.set(t.col || '#ffffff').multiplyScalar(0.85 + r() * 0.3)); }
  });
  for (const m of [blobs, trunks]) { m.castShadow = true; m.receiveShadow = true; m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; scene.add(m); }
  return { blobs, trunks };
}
export function palms(scene, items) {
  const n = items.length; if (!n) return null;
  const fm = new THREE.MeshStandardMaterial({ map: frondTexK().map, alphaTest: 0.4, side: THREE.DoubleSide, roughness: 0.8 });
  const fr = new THREE.InstancedMesh(palmGeo(), fm, n), tr = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.12, 0.18, 1, 6), MAT.color('#8a7a62', 0.9), n);
  items.forEach((p, i) => { const h = 7 * p.s, lx = Math.sin(p.ry) * p.lean, lz = Math.cos(p.ry) * p.lean; setInst(tr, i, p.x + lx * h * 0.5, p.y + h / 2, p.z + lz * h * 0.5, 0, 1, h, 1, lz, -lx); setInst(fr, i, p.x + lx * h, p.y + h, p.z + lz * h, p.ry, p.s, p.s, p.s); });
  for (const m of [fr, tr]) { m.castShadow = true; m.receiveShadow = true; m.instanceMatrix.needsUpdate = true; scene.add(m); }
  return { fr, tr };
}
export function streets(scene, items) {
  const n = items.length; if (!n) return null; const pv = TEX.paving();
  const m = new THREE.MeshStandardMaterial({ map: pv.map, roughness: 0.95, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 });
  const im = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 0.08, 1), m, n);
  items.forEach((s, i) => setInst(im, i, s.x, s.y + 0.04, s.z, s.ry || 0, s.w, 1, s.l)); im.receiveShadow = true; im.instanceMatrix.needsUpdate = true; scene.add(im); return im;
}

const WALLS = ['#f2ece0', '#e7dcc0', '#cfe3d4', '#f0d9b8', '#d6e2ee', '#efe4d0', '#e8cfc8', '#dfe6c8', '#f4e8a8', '#c8dce8', '#e8d0e0'];
const ROOFS = ['#ffffff', '#f0e0d8', '#e8d0c0', '#ffffff', '#c8d8e8', '#d8e8c8'];   // tints over the genteng texture (white = natural terracotta)
/**
 * Fill a region with a town: a street grid (spacing `block`) with houses facing the streets, trees in yards,
 * palms sprinkled. groundY(x,z) gives the height; ok(x,z) → false where nothing may stand (water, harbour, roads).
 */
export function layout({ x0, x1, z0, z1, groundY, ok, seed = 1, block = 26, density = 0.85, bali = false }) {
  const r = rng(seed), out = { houses: [], trees: [], palms: [], streets: [] };
  for (let gx = x0; gx < x1; gx += block) out.streets.push({ x: gx, y: groundY(gx, (z0 + z1) / 2), z: (z0 + z1) / 2, w: 3.2, l: z1 - z0 });
  const hs = [];
  for (let gx = x0 + 4; gx < x1 - 3; gx += 8.5) for (let gz = z0; gz < z1; gz += 7.6) {
    const near = ((gx - x0) % block + block) % block; if (near < 3.5 || near > block - 3) continue;   // keep the streets clear
    const x = gx + (r() - 0.5) * 1.6, z = gz + (r() - 0.5) * 1.6; if (!ok(x, z)) continue;
    const roll = r();
    if (roll < density) { const w = 5 + r() * 2.5, d = 4.6 + r() * 1.6; hs.push({ x, y: groundY(x, z), z, ry: (near < block / 2 ? -1 : 1) * Math.PI / 2 + (r() - 0.5) * 0.08, w, d, h: 2.6 + r() * 0.6, rise: 1.3 + r() * 0.6, wall: WALLS[Math.floor(r() * WALLS.length)], roof: ROOFS[Math.floor(r() * ROOFS.length)], tank: r() < 0.35, antenna: r() < 0.45, fence: bali && r() < 0.7 }); }
    else out.trees.push({ x, y: groundY(x, z), z, s: 0.9 + r() * 0.7, col: ['#ffffff', '#e8f4d8', '#d8ecc0'][Math.floor(r() * 3)] });
    if (r() < 0.35) { const px = x + (r() - 0.5) * 6, pz = z + (r() - 0.5) * 6; if (ok(px, pz)) out.palms.push({ x: px, y: groundY(px, pz), z: pz, s: 0.8 + r() * 0.5, lean: (r() - 0.5) * 0.35, ry: r() * 6.3 }); }
    if (r() < 0.3) { const tx = x + (r() - 0.5) * 7, tz = z + (r() - 0.5) * 7; if (ok(tx, tz)) out.trees.push({ x: tx, y: groundY(tx, tz), z: tz, s: 0.7 + r() * 0.6 }); }
  }
  out.houses = hs; return out;
}
