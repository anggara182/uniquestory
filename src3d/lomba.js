// src3d/lomba.js — Agustusan (17 August) props: greased pinang pole with a prize wheel, red-white bunting,
// umbul-umbul banners, a cloth banner with text, a colonial grandstand, a kerupuk-eating line.
import * as THREE from 'three';
import { MAT, box, cyl, rng } from './kit.js';
import * as P from './props.js';
import * as H from './hidup.js';

const G = () => new THREE.Group();
const textTex = (text, { w = 1024, h = 160, bg = '#c8202a', fg = '#f8f4ea', font = 'bold 92px Arial', border = '#f8f4ea' } = {}) => {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d');
  x.fillStyle = bg; x.fillRect(0, 0, w, h); if (border) { x.strokeStyle = border; x.lineWidth = 10; x.strokeRect(14, 14, w - 28, h - 28); }
  x.fillStyle = fg; x.font = font; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(text, w / 2, h / 2 + 4);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
};

/** greased pinang pole (h m) with a prize wheel on top. era: 'now' (bike, buckets, TV box…) | 'kolonial' (cheese, sugar, cloth) */
export function pinang(h = 9, era = 'now', seed = 1) {
  const g = G(), r = rng(seed);
  const grease = new THREE.MeshPhysicalMaterial({ color: '#3a2a1c', roughness: 0.18, clearcoat: 1, clearcoatRoughness: 0.08, metalness: 0.05 });
  cyl(0.11, 0.15, h, grease, 0, 0, 0, g, 12);
  const mud = new THREE.Mesh(new THREE.CircleGeometry(1.4, 20), new THREE.MeshStandardMaterial({ color: '#4a3826', roughness: 0.35, polygonOffset: true, polygonOffsetFactor: -3 })); mud.rotation.x = -Math.PI / 2; mud.position.y = 0.04; g.add(mud);
  // wheel: a bamboo ring with spokes
  const ringM = MAT.color('#c9a462', 0.7), ring = new THREE.Mesh(new THREE.TorusGeometry(1.35, 0.05, 6, 28), ringM); ring.rotation.x = Math.PI / 2; ring.position.y = h - 0.25; g.add(ring);
  for (let k = 0; k < 6; k++) { const s = box(2.7, 0.05, 0.05, ringM, 0, h - 0.27, 0, g); s.rotation.y = k * Math.PI / 6; }
  const flagT = (() => { const c = document.createElement('canvas'); c.width = 64; c.height = 44; const x = c.getContext('2d'); const cols = era === 'kolonial' ? ['#b8202a', '#f4f4f0', '#2a4aa8'] : ['#d8202a', '#f4f4f0']; cols.forEach((cc, i) => { x.fillStyle = cc; x.fillRect(0, i * 44 / cols.length, 64, 44 / cols.length + 1); }); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.6), new THREE.MeshStandardMaterial({ map: flagT, side: THREE.DoubleSide })); fl.position.set(0.45, h + 1.0, 0); g.add(fl); cyl(0.02, 0.02, 1.4, MAT.color('#d8d8d8', 0.3, 0.6), 0, h, 0, g, 5);
  const hang = (obj, a, drop) => { const x = Math.cos(a) * 1.3, z = Math.sin(a) * 1.3; cyl(0.006, 0.006, drop, MAT.color('#e8e2d2'), x, h - 0.25 - drop, z, g, 3); obj.position.set(x, h - 0.25 - drop - 0.05, z); g.add(obj); obj.userData.home = [x, obj.position.y, z, a]; return obj; };
  const items = [];
  const N = 14;
  for (let k = 0; k < N; k++) {
    const a = (k / N) * Math.PI * 2, drop = 0.35 + r() * 0.5; let o;
    if (era === 'kolonial') {
      const q = k % 3;
      if (q === 0) { o = G(); const c = cyl(0.22, 0.22, 0.14, MAT.color('#e8c040', 0.5), 0, -0.14, 0, o, 16); c.rotation.z = Math.PI / 2; }                                   // cheese wheel
      else if (q === 1) { o = G(); const s = new THREE.Mesh(new THREE.CapsuleGeometry(0.14, 0.28, 4, 8), MAT.color('#ece4d0', 0.95)); s.position.y = -0.24; o.add(s); }     // sugar sack
      else { o = G(); const cl = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.55), new THREE.MeshStandardMaterial({ color: ['#f4f2ea', '#c8b898', '#e8dcc0'][k % 3], side: THREE.DoubleSide, roughness: 1 })); cl.position.y = -0.3; o.add(cl); }   // shirt / cloth
    } else {
      const q = k % 7;
      if (q === 0) { o = H.sepeda(['#c8323a', '#2a5ab8'][k % 2]); o.scale.setScalar(0.75); o.rotation.z = Math.PI / 2; o.position.y -= 0.4; const w = G(); w.add(o); o = w; }
      else if (q === 1) { o = P.kecil.ember(['#3a8ae8', '#e84a6a', '#4ab86a'][k % 3]); o.scale.setScalar(1.3); }
      else if (q === 2) { o = G(); box(0.5, 0.36, 0.3, MAT.color('#e8dcc4', 0.9), 0, -0.36, 0, o); box(0.4, 0.22, 0.01, MAT.color('#2a6ab8', 0.6), 0, -0.29, 0.155, o); }   // TV box
      else if (q === 3) { o = G(); box(0.3, 0.4, 0.12, MAT.color(['#f2c23a', '#e8823a'][k % 2], 0.7), 0, -0.4, 0, o); }            // snack pack
      else if (q === 4) { o = G(); const t = new THREE.Mesh(new THREE.PlaneGeometry(0.35, 0.6), new THREE.MeshStandardMaterial({ color: ['#e84a6a', '#3ab8a8', '#f2d24a'][k % 3], side: THREE.DoubleSide, roughness: 1 })); t.position.y = -0.3; o.add(t); }  // towel / shirt
      else if (q === 5) { o = G(); cyl(0.16, 0.16, 0.36, MAT.color('#3a8ae8', 0.25), 0, -0.36, 0, o, 12); }                         // gallon
      else { o = G(); box(0.32, 0.22, 0.32, MAT.color('#c8323a', 0.6), 0, -0.22, 0, o); box(0.34, 0.03, 0.34, MAT.color('#f4f0e6'), 0, -0.02, 0, o); }   // rice cooker box
    }
    items.push(hang(o, a, drop));
  }
  g.userData.items = items; g.userData.h = h;
  g.userData.tick = (t) => { items.forEach((o, i) => { o.rotation.y = Math.sin(t * 1.1 + i) * 0.4; o.rotation.x = Math.sin(t * 1.6 + i * 2) * 0.06; }); fl.rotation.y = Math.sin(t * 2) * 0.3; };
  return g;
}

/** a string of small triangle flags between a and b (alternating colours), sagging */
export function bunting(a, b, { sag = 0.8, n = 0, cols = ['#d8202a', '#f4f4f0'] } = {}) {
  const g = G(), L = a.distanceTo(b); n = n || Math.max(6, Math.round(L / 0.45));
  g.add(P.kabel(a, b, sag, 0.008, '#e8e2d2'));
  const tri = new THREE.BufferGeometry(); tri.setAttribute('position', new THREE.Float32BufferAttribute([-0.16, 0, 0, 0.16, 0, 0, 0, -0.34, 0], 3)); tri.computeVertexNormals();
  const im = new THREE.InstancedMesh(tri, new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: 0.9 }), n), d = new THREE.Object3D(), c = new THREE.Color();
  const dir = new THREE.Vector3().subVectors(b, a); const ang = Math.atan2(-dir.z, dir.x);
  for (let i = 0; i < n; i++) { const k = (i + 0.5) / n, p = new THREE.Vector3().lerpVectors(a, b, k); p.y -= sag * 4 * k * (1 - k); d.position.copy(p); d.rotation.set(0, ang, 0); d.updateMatrix(); im.setMatrixAt(i, d.matrix); im.setColorAt(i, c.set(cols[i % cols.length])); }
  im.instanceMatrix.needsUpdate = true; im.instanceColor.needsUpdate = true; g.add(im); g.userData.flags = im;
  return g;
}

/** umbul-umbul: tall bamboo with a long vertical striped pennant, the top bending over */
export function umbul(h = 7, cols = ['#d8202a', '#f4f4f0'], seed = 1) {
  const g = G(), bm = MAT.color('#c9a462', 0.7);
  const curve = new THREE.QuadraticBezierCurve3(new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, h * 0.8, 0), new THREE.Vector3(0.9, h, 0));
  const pole = new THREE.Mesh(new THREE.TubeGeometry(curve, 12, 0.05, 5), bm); pole.castShadow = true; g.add(pole);
  const c = document.createElement('canvas'); c.width = 32; c.height = 256; const x = c.getContext('2d'); const st = 8; for (let i = 0; i < st; i++) { x.fillStyle = cols[i % cols.length]; x.fillRect(0, i * 256 / st, 32, 256 / st + 1); } x.fillStyle = cols[0]; x.beginPath(); x.moveTo(0, 230); x.lineTo(32, 256); x.lineTo(0, 256); x.fill();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const geo = new THREE.PlaneGeometry(0.5, h * 0.55, 1, 10); geo.translate(0.25, -h * 0.275, 0); const base = Float32Array.from(geo.attributes.position.array);
  const f = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: t, side: THREE.DoubleSide, roughness: 0.9 })); f.position.set(0.05, h * 0.92, 0); f.castShadow = true; g.add(f);
  g.userData.tick = (tt) => { const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const yy = base[i * 3 + 1]; p.setZ(i, Math.sin(yy * 0.9 + tt * 2.4 + seed) * 0.12 * (-yy / h)); } p.needsUpdate = true; };
  return g;
}

/** cloth banner with text, stretched between two bamboo poles */
export function spanduk(text, w = 7, hgt = 1.0, top = 3.2, opt = {}) {
  const g = G(), bm = MAT.color('#c9a462', 0.7);
  for (const s of [-1, 1]) cyl(0.05, 0.06, top + hgt * 0.5, bm, s * w / 2, 0, 0, g, 6);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, hgt), new THREE.MeshStandardMaterial({ map: textTex(text, opt), side: THREE.DoubleSide, roughness: 0.9 })); m.position.y = top; m.castShadow = true; g.add(m);
  return g;
}

/** colonial grandstand: raised wooden deck, rail, striped canopy, tricolour flags */
export function tribun(w = 9, d = 3.4) {
  const g = G(), wd = MAT.wood('#8a6a44', 2, 1, 8), y0 = 1.2;
  box(w, 0.15, d, wd, 0, y0, 0, g); for (const x of [-w / 2 + 0.2, 0, w / 2 - 0.2]) for (const z of [-d / 2 + 0.2, d / 2 - 0.2]) box(0.16, y0, 0.16, wd, x, 0, z, g);
  for (let k = 0; k < 4; k++) box(1.2, 0.18, 0.4, wd, -w / 2 - 0.7, k * 0.3, -d / 2 + 0.5 + k * 0.4, g);    // stairs
  box(w, 0.06, 0.06, wd, 0, y0 + 0.95, d / 2 - 0.05, g); for (let x = -w / 2 + 0.3; x <= w / 2; x += 0.8) box(0.05, 0.9, 0.05, wd, x, y0 + 0.1, d / 2 - 0.05, g);
  for (const x of [-w / 2 + 0.2, w / 2 - 0.2]) for (const z of [-d / 2 + 0.2, d / 2 - 0.2]) cyl(0.05, 0.05, 2.4, MAT.color('#e8e2d2'), x, y0, z, g, 6);
  const c = document.createElement('canvas'); c.width = 256; c.height = 32; const x = c.getContext('2d'); for (let i = 0; i < 16; i++) { x.fillStyle = i % 2 ? '#f4f0e6' : '#c83a3a'; x.fillRect(i * 16, 0, 16, 32); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const roof = new THREE.Mesh(new THREE.PlaneGeometry(w + 0.6, d + 0.8), new THREE.MeshStandardMaterial({ map: t, side: THREE.DoubleSide, roughness: 0.9 })); roof.rotation.x = -Math.PI / 2 + 0.12; roof.position.set(0, y0 + 2.5, 0); roof.castShadow = true; g.add(roof);
  for (let k = 0; k < 6; k++) { const ch = G(); box(0.45, 0.05, 0.45, MAT.color('#5a3a22'), 0, 0.45, 0, ch); box(0.45, 0.5, 0.05, MAT.color('#5a3a22'), 0, 0.45, -0.2, ch); ch.position.set(-w / 2 + 1 + k * (w - 2) / 5, y0 + 0.15, -0.3); g.add(ch); }
  g.userData.deckY = y0 + 0.15;
  return g;
}

/** kerupuk-eating line: a rope between two bamboo posts with kerupuk hanging on strings */
export function kerupukLine(n = 6, gap = 1.1) {
  const g = G(), bm = MAT.color('#c9a462', 0.7), L = (n + 1) * gap;
  for (const s of [-1, 1]) cyl(0.05, 0.06, 2.2, bm, s * L / 2, 0, 0, g, 6);
  g.add(P.kabel(new THREE.Vector3(-L / 2, 2.15, 0), new THREE.Vector3(L / 2, 2.15, 0), 0.05, 0.01, '#e8e2d2'));
  const km = new THREE.MeshStandardMaterial({ color: '#f2e2b0', roughness: 0.9 }), items = [];
  for (let i = 0; i < n; i++) { const x = -L / 2 + (i + 1) * gap; cyl(0.004, 0.004, 0.5, MAT.color('#e8e2d2'), x, 1.65, 0, g, 3); const k = new THREE.Mesh(new THREE.CircleGeometry(0.15, 12), km); k.position.set(x, 1.55, 0); g.add(k); const b = new THREE.Mesh(new THREE.CircleGeometry(0.15, 12), km); b.rotation.y = Math.PI; b.position.copy(k.position); g.add(b); items.push(k, b); }
  g.userData.tick = (t) => items.forEach((k, i) => { k.rotation.z = Math.sin(t * 2.2 + i) * 0.2; });
  return g;
}

/** horizontal-stripe flag on a pole (e.g. the Dutch tricolour), waves via .tick(t) */
export function flag3(h = 6, cols = ['#b8202a', '#f4f4f0', '#2a4aa8']) {
  const g = G(); cyl(0.04, 0.05, h, MAT.color('#d8d8d8', 0.3, 0.7), 0, 0, 0, g, 6);
  const c = document.createElement('canvas'); c.width = 128; c.height = 84; const x = c.getContext('2d'); cols.forEach((cc, i) => { x.fillStyle = cc; x.fillRect(0, i * 84 / cols.length, 128, 84 / cols.length + 1); });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const geo = new THREE.PlaneGeometry(1.5, 1, 10, 2); geo.translate(0.75, 0, 0); const base = Float32Array.from(geo.attributes.position.array);
  const f = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: t, side: THREE.DoubleSide, roughness: 0.8 })); f.position.y = h - 0.55; f.castShadow = true; g.add(f);
  g.userData.tick = (tt) => { const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const xx = base[i * 3]; p.setZ(i, Math.sin(xx * 4 - tt * 6) * 0.12 * xx); } p.needsUpdate = true; geo.computeVertexNormals(); };
  return g;
}
