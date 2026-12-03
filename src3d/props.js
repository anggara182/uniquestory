// src3d/props.js — everyday Indonesian props built from primitives + procedural textures.
// Every builder returns a THREE.Group with its base at y = 0, facing +z (front), in metres.
import * as THREE from 'three';
import { rng, texSet, tint, MAT, box, cyl, mbox, gableRoof, shadowed } from './kit.js';

const G = () => new THREE.Group();
const at = (o, x = 0, y = 0, z = 0, ry = 0) => { o.position.set(x, y, z); o.rotation.y = ry; return o; };
const add = (p, ...os) => { os.forEach((o) => p.add(o)); return p; };
const mesh = (geo, mat, cast = true) => { const m = new THREE.Mesh(geo, mat); m.castShadow = cast; m.receiveShadow = true; return m; };
const canvasTex = (w, h, draw, srgb = true) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
/** plane bent along its length (y) by `bend` (m of droop at the tip) and curled across (x) by `curl` */
function bentPlane(w, l, bend, curl = 0, segX = 4, segY = 12) {
  const g = new THREE.PlaneGeometry(w, l, segX, segY); g.translate(0, l / 2, 0); const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), k = y / l; p.setZ(i, -bend * k * k + curl * (x / (w / 2)) ** 2 * (0.3 + k)); }
  g.computeVertexNormals(); return g;
}

// ===================================================================== HOUSE
/**
 * rumah kampung: plastered brick house, genteng gable roof, teras with lean-to roof and wooden posts.
 * o: w, d, h (wall height), wall (colour), trim (frame colour), door, roof rise, teras (depth, 0 = none), seed, gedekSide
 */
export function rumah(o = {}) {
  const w = o.w || 6, d = o.d || 5.5, h = o.h || 2.9, col = o.wall || '#e7dcc0', trim = o.trim || '#6a4428', r = rng(o.seed || 1);
  const g = G(), wallM = o.kayu ? MAT.wood(o.kayu, 1, 1, 8) : MAT.plaster(col, 1, 1);
  // walls (a box with metre UVs), plinth band, floor slab
  const body = mbox(w, h, d, wallM, 2.6); body.position.y = h / 2 + 0.25; g.add(body);
  const pl = mbox(w + 0.06, 0.55, d + 0.06, MAT.plaster(tint(col, -0.35), 1, 1), 1.5); pl.position.y = 0.27; g.add(pl);
  // main roof
  const roof = gableRoof(w + 0.3, d + 0.3, o.rise || 1.7, MAT.genteng(), { ov: 0.55, gableMat: MAT.plaster(tint(col, 0.05)) }); roof.position.y = h + 0.25; g.add(roof);
  // ventilation roster above the windows
  const fz = d / 2 + 0.01;
  const roster = (x, y, n = 3) => { for (let i = 0; i < n; i++) { const b = box(0.22, 0.18, 0.04, MAT.color('#cfc6b0', 0.9), x + (i - (n - 1) / 2) * 0.25, y, fz, g); const hole = box(0.15, 0.11, 0.045, MAT.color('#2a2420', 1), x + (i - (n - 1) / 2) * 0.25, y + 0.035, fz + 0.002, g); hole.castShadow = false; } };
  // door
  const door = (x) => {
    box(1.0, 2.2, 0.12, MAT.wood(trim, 1, 1, 3), x, 0.55, fz, g);                               // frame
    const leaf = box(0.86, 2.08, 0.08, MAT.wood(tint(trim, 0.15), 1, 1, 4), x, 0.58, fz + 0.04, g);
    for (const yy of [0.75, 1.65]) box(0.6, 0.55, 0.03, MAT.wood(tint(trim, 0.05), 1, 1, 3), x, yy, fz + 0.09, g);   // raised panels
    const kn = new THREE.Mesh(new THREE.SphereGeometry(0.035, 10, 8), MAT.color('#c9a24a', 0.3, 0.8)); kn.position.set(x + 0.32, 1.5, fz + 0.13); g.add(kn);
    roster(x, 2.62, 3);
    return leaf;
  };
  // window: frame, two glass casements, curtain behind, sill
  const win = (x, y = 1.25, ww = 1.1, wh = 1.15) => {
    box(ww + 0.12, wh + 0.12, 0.12, MAT.wood(trim, 1, 1, 3), x, y - 0.06, fz, g);
    box(ww, wh, 0.02, MAT.color('#1a1a22', 1), x, y, fz + 0.061, g).castShadow = false;                   // dark interior
    const cm = MAT.fabric(o.curtain || '#c85a5a', 'stripe', tint(o.curtain || '#c85a5a', 0.3));
    for (const s of [-1, 1]) { const cur = box(ww * 0.3, wh * 0.92, 0.01, cm, x + s * ww * 0.33, y + wh * 0.04, fz + 0.065, g); cur.castShadow = false; } // curtains drawn to the sides
    const inner = box(ww * 0.4, wh * 0.6, 0.005, MAT.color('#5a4a3a', 1), x, y + wh * 0.2, fz + 0.063, g); inner.castShadow = false;            // dim room beyond
    for (const s of [-1, 1]) {
      box(0.05, wh, 0.05, MAT.wood(tint(trim, 0.1)), x + s * ww / 2 * 0.98, y, fz + 0.09, g); box(ww / 2, 0.05, 0.05, MAT.wood(tint(trim, 0.1)), x + s * ww / 4, y + wh - 0.05, fz + 0.09, g);
      box(ww / 2, 0.05, 0.05, MAT.wood(tint(trim, 0.1)), x + s * ww / 4, y, fz + 0.09, g); box(ww / 2, 0.04, 0.04, MAT.wood(tint(trim, 0.1)), x + s * ww / 4, y + wh * 0.5, fz + 0.09, g);
      const gl = new THREE.Mesh(new THREE.PlaneGeometry(ww / 2 - 0.06, wh - 0.08), MAT.glass()); gl.position.set(x + s * ww / 4, y + wh / 2, fz + 0.085); g.add(gl);
    }
    box(0.03, wh, 0.06, MAT.wood(trim), x, y, fz + 0.09, g);
    box(ww + 0.3, 0.06, 0.16, MAT.plaster(tint(col, -0.1)), x, y - 0.12, fz + 0.06, g);                 // sill
    roster(x, y + wh + 0.22, 3);
  };
  const dx = o.doorX ?? -w * 0.18; door(dx); win(dx + 1.75); if (w > 5) win(dx - 1.6 > -w / 2 + 0.7 ? dx - 1.55 : w / 2 - 0.9);
  // side window
  const sw = new THREE.Group(); g.add(sw);
  // teras: slab, posts, lean-to roof
  const td = o.teras ?? 2.2;
  if (td > 0) {
    const slab = mbox(w + 0.2, 0.25, td, MAT.teraso('#b9a98c', 1, 1), 0.6); slab.position.set(0, 0.125, d / 2 + td / 2); g.add(slab);
    box(1.2, 0.12, 0.35, MAT.plaster(tint(col, -0.3)), dx, 0, d / 2 + td + 0.17, g);               // step
    const ph = h - 0.1;
    for (const px of [-w / 2 + 0.25, w / 2 - 0.25, ...(w > 6.5 ? [0] : [])]) { box(0.13, ph, 0.13, MAT.wood(trim, 1, 1, 2), px, 0.25, d / 2 + td - 0.2, g); box(0.24, 0.12, 0.24, MAT.plaster('#d8d0bc'), px, 0.25, d / 2 + td - 0.2, g); }
    box(w + 0.1, 0.14, 0.12, MAT.wood(trim, 1, 1, 2), 0, ph + 0.18, d / 2 + td - 0.2, g);              // beam
    const L = Math.hypot(td + 0.5, 0.45), lean = new THREE.Mesh(new THREE.BoxGeometry(w + 0.6, 0.06, L), MAT.genteng(Math.round((w + 0.6) / 1.2), Math.max(1, Math.round(L / 1.2))));
    lean.rotation.x = Math.atan2(0.45, td + 0.5); lean.position.set(0, h + 0.25 - 0.2, d / 2 + (td + 0.5) / 2 - 0.05); lean.castShadow = lean.receiveShadow = true; g.add(lean);
    box(w + 0.6, 0.16, 0.04, MAT.wood('#4a2e1a'), 0, h + 0.25 - 0.47, d / 2 + td + 0.44, g);                // fascia
    // ceiling under the teras roof
    const ce = new THREE.Mesh(new THREE.PlaneGeometry(w, td), MAT.wood('#c8b08a', 3, 1, 8)); ce.rotation.x = Math.PI / 2 + Math.atan2(0.45, td + 0.5); ce.position.set(0, h + 0.25 - 0.32, d / 2 + td / 2); g.add(ce);
    // lamp, electric meter, house number
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 8), MAT.glow('#fff4d0', o.lampOn ? 3 : 0.3)); bulb.position.set(dx + 0.9, h - 0.05, d / 2 + 0.6); bulb.userData.bulb = true; g.add(bulb);
    box(0.24, 0.32, 0.12, MAT.color('#d8d8d0', 0.5), -w / 2 + 0.4, 1.7, fz + 0.05, g);
    const num = canvasTex(128, 96, (c) => { c.fillStyle = '#1f4a8a'; c.fillRect(0, 0, 128, 96); c.strokeStyle = '#fff'; c.lineWidth = 4; c.strokeRect(6, 6, 116, 84); c.fillStyle = '#fff'; c.font = 'bold 56px Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(String(o.no || 12), 64, 50); });
    const np = mesh(new THREE.PlaneGeometry(0.22, 0.16), new THREE.MeshStandardMaterial({ map: num, roughness: 0.5 })); np.position.set(dx + 0.75, 2.3, fz + 0.01); g.add(np);
  }
  return g;
}

/** lincak: bamboo bench for the teras */
export function lincak(len = 1.6) {
  const g = G(), bm = MAT.color('#c9a462', 0.6), dm = MAT.color('#8a6a34', 0.7);
  for (let i = 0; i < 9; i++) { const s = cyl(0.025, 0.025, len, bm, 0, 0, 0, g, 8); s.rotation.z = Math.PI / 2; s.position.set(0, 0.45, -0.25 + i * 0.062); }
  for (const x of [-len / 2 + 0.08, len / 2 - 0.08]) for (const z of [-0.25, 0.25]) cyl(0.035, 0.035, 0.45, dm, x, 0, z, g, 8);
  for (let i = 0; i < 6; i++) { const s = cyl(0.022, 0.022, len, bm, 0, 0, 0, g, 8); s.rotation.z = Math.PI / 2; s.position.set(0, 0.55 + i * 0.07, -0.3); }
  return g;
}
/** potted plant (pot + leafy blob) */
export function pot(seed = 1, s = 1, col = '#4f7f34') {
  const g = G(), r = rng(seed);
  cyl(0.16 * s, 0.11 * s, 0.26 * s, MAT.color(['#a85a3a', '#3a6a8a', '#e8e0d0'][seed % 3], 0.6), 0, 0, 0, g, 16);
  for (let i = 0; i < 9; i++) { const l = mesh(bentPlane(0.09 * s, (0.35 + r() * 0.25) * s, 0.12 * s, 0.02), MAT.color(tint(col, (r() - 0.5) * 0.3), 0.7)); l.material.side = THREE.DoubleSide; l.position.y = 0.24 * s; l.rotation.set((r() - 0.5) * 0.5, r() * 6.3, (r() - 0.5) * 0.9); g.add(l); }
  return g;
}

// ===================================================================== NATURE
const bananaTex = () => texSet('banana', 512, (c, hg, w, h, r) => {
  c.clearRect(0, 0, w, h);
  c.save(); c.translate(w / 2, h);
  const leaf = new Path2D(); leaf.moveTo(0, 0); leaf.bezierCurveTo(-w * 0.55, -h * 0.25, -w * 0.48, -h * 0.85, 0, -h); leaf.bezierCurveTo(w * 0.48, -h * 0.85, w * 0.55, -h * 0.25, 0, 0);
  const gr = c.createLinearGradient(-w / 2, 0, w / 2, 0); gr.addColorStop(0, '#4f8a2c'); gr.addColorStop(0.5, '#7cb342'); gr.addColorStop(1, '#4a7f2a'); c.fillStyle = gr; c.fill(leaf);
  c.strokeStyle = 'rgba(30,60,15,.35)'; c.lineWidth = 2; for (let y = 20; y < h; y += 10) { c.beginPath(); c.moveTo(0, -y); c.lineTo(-w * 0.5, -y + 50); c.moveTo(0, -y); c.lineTo(w * 0.5, -y + 50); c.stroke(); }
  c.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 9; i++) { const y = -h * (0.15 + r() * 0.75), s = r() < 0.5 ? -1 : 1; c.beginPath(); c.moveTo(s * 6, y); c.lineTo(s * w * 0.6, y + 40 + r() * 20); c.lineTo(s * w * 0.6, y + 34); c.closePath(); c.fill(); } c.globalCompositeOperation = 'source-over'; // wind tears
  c.fillStyle = 'rgba(150,110,40,.55)'; c.beginPath(); c.ellipse(w * 0.3, -h * 0.4, 30, 60, 0.3, 0, 7); c.fill();                  // dried edge
  c.fillStyle = '#c8d890'; c.fillRect(-4, -h, 8, h);                                                                       // midrib
  c.restore();
}, { normal: 1 });
/** banana plant */
export function pisang(h = 3.2, seed = 1) {
  const g = G(), r = rng(seed), t = bananaTex();
  const stemM = new THREE.MeshStandardMaterial({ color: '#7a8a46', roughness: 0.8 });
  cyl(0.11, 0.17, h * 0.7, stemM, 0, 0, 0, g, 12);
  const lm = new THREE.MeshStandardMaterial({ map: t.map, alphaTest: 0.4, side: THREE.DoubleSide, roughness: 0.7 });
  for (let i = 0; i < 8; i++) {
    const L = 1.4 + r() * 0.6, leaf = mesh(bentPlane(0.55, L, 0.5 + r() * 0.5, 0.06, 4, 12), lm);
    const pivot = G(); pivot.position.y = h * 0.66; pivot.rotation.y = i * 2.4 + r() * 0.4; leaf.rotation.x = -(0.25 + r() * 0.6); pivot.add(leaf); g.add(pivot);
    if (i > 5) { leaf.material = new THREE.MeshStandardMaterial({ map: t.map, color: '#b8864a', alphaTest: 0.4, side: THREE.DoubleSide, roughness: 1 }); leaf.rotation.x = 2.3 + r() * 0.3; leaf.scale.set(0.45, 0.75, 1); }   // dry leaf hanging down the stem
  }
  return g;
}
const frondTex = () => texSet('frond', 512, (c, hg, w, h, r) => {
  c.clearRect(0, 0, w, h); c.strokeStyle = '#6a7a30'; c.lineWidth = 6; c.beginPath(); c.moveTo(w / 2, h); c.lineTo(w / 2, 0); c.stroke();
  for (let y = h - 10; y > 10; y -= 9) { const k = 1 - y / h, L = w * 0.46 * Math.sin(Math.min(1, (1 - k) * 1.3) * Math.PI * 0.95); for (const s of [-1, 1]) { c.strokeStyle = ['#4f7f2a', '#5f8f32', '#456f24', '#6f9a3a'][Math.floor(r() * 4)]; c.lineWidth = 5 + r() * 2; c.beginPath(); c.moveTo(w / 2, y); c.quadraticCurveTo(w / 2 + s * L * 0.5, y - 14, w / 2 + s * L, y + 10 + r() * 10); c.stroke(); } }
}, { normal: 1 });
/** coconut palm: curved ringed trunk, drooping fronds, coconut cluster */
export function kelapa(h = 7, seed = 2, lean = 0.6) {
  const g = G(), r = rng(seed);
  const curve = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0, 0), new THREE.Vector3(lean * 0.3, h * 0.35, 0), new THREE.Vector3(lean * 0.8, h * 0.7, 0), new THREE.Vector3(lean, h, 0)]);
  const ring = canvasTex(64, 256, (c, w, hh) => { c.fillStyle = '#8a7a62'; c.fillRect(0, 0, w, hh); for (let y = 0; y < hh; y += 8) { c.fillStyle = '#6a5a46'; c.fillRect(0, y, w, 2); c.fillStyle = '#a8987c'; c.fillRect(0, y + 3, w, 1); } });
  ring.wrapS = ring.wrapT = THREE.RepeatWrapping; ring.repeat.set(1, h / 1.2);
  const tr = mesh(new THREE.TubeGeometry(curve, 24, 0.16, 10), new THREE.MeshStandardMaterial({ map: ring, roughness: 0.9 })); g.add(tr);
  const top = curve.getPoint(1), fm = new THREE.MeshStandardMaterial({ map: frondTex().map, alphaTest: 0.4, side: THREE.DoubleSide, roughness: 0.8 });
  for (let i = 0; i < 14; i++) { const fr = mesh(bentPlane(1.3, 3 + r() * 0.8, 1.6 + r() * 0.8, 0.15, 4, 14), fm); const p = G(); p.position.copy(top); p.rotation.y = i * 2.4; fr.rotation.x = -(0.5 + r() * 0.7 + (i % 3) * 0.2); p.add(fr); g.add(p); }
  for (let i = 0; i < 6; i++) { const c = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8), MAT.color(i % 2 ? '#6a7a2a' : '#8a6a2a', 0.6)); const a = i * 1.05; c.position.set(top.x + Math.cos(a) * 0.18, top.y - 0.2 - (i % 2) * 0.1, Math.sin(a) * 0.18); c.castShadow = true; g.add(c); }
  return g;
}
/** big shady tree (mangga / ketapang feel): trunk + branches + clustered leaf cards over dark core blobs */
export function pohon(s = 1, seed = 3, col = '#5f8a34') {
  const g = G(), r = rng(seed), bark = MAT.color('#5a4230', 0.95);
  cyl(0.16 * s, 0.26 * s, 2.6 * s, bark, 0, 0, 0, g, 10);
  const crowns = [];
  for (let i = 0; i < 4; i++) { const a = i * 1.7 + r(), br = cyl(0.06 * s, 0.11 * s, 1.6 * s, bark, 0, 0, 0, g, 8); br.position.set(Math.cos(a) * 0.35 * s, 2.6 * s, Math.sin(a) * 0.35 * s); br.rotation.set(Math.sin(a) * 0.7, 0, -Math.cos(a) * 0.7); crowns.push([Math.cos(a) * 1.0 * s, 3.6 * s + r() * 0.5 * s, Math.sin(a) * 1.0 * s]); }
  crowns.push([0, 4.3 * s, 0]);
  const core = MAT.color(tint(col, -0.45), 0.95), lm = MAT.leaves(col), lm2 = MAT.leaves(tint(col, 0.15));
  for (const [x, y, z] of crowns) {
    const b = mesh(new THREE.IcosahedronGeometry(1.0 * s, 1), core); b.position.set(x, y, z); b.scale.set(1.1, 0.8, 1.1); g.add(b);
    for (let k = 0; k < 16; k++) { const card = mesh(new THREE.PlaneGeometry(1.3 * s, 1.3 * s), k % 2 ? lm : lm2); const th = r() * 6.3, ph = Math.acos(2 * r() - 1); card.position.set(x + Math.sin(ph) * Math.cos(th) * 1.05 * s, y + Math.cos(ph) * 0.8 * s, z + Math.sin(ph) * Math.sin(th) * 1.05 * s); card.lookAt(x, y, z); card.rotateZ(r() * 6.3); g.add(card); }
  }
  return g;
}
/** low bush */
export function semak(s = 1, seed = 4, col = '#5a8a30') {
  const g = G(), r = rng(seed), lm = MAT.leaves(col);
  for (let i = 0; i < 3; i++) { const x = (r() - 0.5) * 0.8 * s, z = (r() - 0.5) * 0.5 * s, b = mesh(new THREE.IcosahedronGeometry(0.4 * s, 1), MAT.color(tint(col, -0.4))); b.position.set(x, 0.32 * s, z); b.scale.y = 0.75; g.add(b);
    for (let k = 0; k < 7; k++) { const c = mesh(new THREE.PlaneGeometry(0.7 * s, 0.7 * s), lm); const th = r() * 6.3, ph = Math.acos(r()); c.position.set(x + Math.sin(ph) * Math.cos(th) * 0.38 * s, 0.32 * s + Math.cos(ph) * 0.3 * s, z + Math.sin(ph) * Math.sin(th) * 0.38 * s); c.lookAt(x, 0.3 * s, z); c.rotateZ(r() * 6.3); g.add(c); } }
  return g;
}

// ===================================================================== STREET
/** concrete electric pole with crossarm + insulators; returns group with .tops (wire anchor points, local) */
export function tiang(h = 8) {
  const g = G(); cyl(0.11, 0.17, h, MAT.color('#9a968c', 0.9), 0, 0, 0, g, 10);
  box(1.6, 0.1, 0.1, MAT.color('#5a5a5a', 0.6, 0.5), 0, h - 0.6, 0, g);
  g.userData.tops = [];
  for (const x of [-0.7, -0.25, 0.25, 0.7]) { cyl(0.04, 0.05, 0.14, MAT.color('#e8e4dc', 0.3), x, h - 0.5, 0, g, 8); g.userData.tops.push(new THREE.Vector3(x, h - 0.36, 0)); }
  const tr = cyl(0.25, 0.25, 0.6, MAT.color('#7a7a76', 0.5, 0.4), 0, h - 2.0, 0.28, g, 12); // transformer can
  box(0.3, 0.4, 0.06, MAT.color('#e8d84a', 0.6), 0, 1.6, 0.17, g); // pole tag
  return g;
}
/** sagging cable between two world points */
export function kabel(a, b, sag = 0.6, rad = 0.012, col = '#1a1a1e') {
  const m = a.clone().lerp(b, 0.5); m.y -= sag;
  const c = new THREE.QuadraticBezierCurve3(a, m, b); const t = mesh(new THREE.TubeGeometry(c, 20, rad, 5), MAT.color(col, 0.6), true); return t;
}
const shirtGeo = (() => { const s = new THREE.Shape(); s.moveTo(-0.18, 0); s.lineTo(-0.18, -0.48); s.lineTo(0.18, -0.48); s.lineTo(0.18, 0); s.lineTo(0.3, -0.12); s.lineTo(0.36, -0.04); s.lineTo(0.2, 0.06); s.lineTo(0.08, 0.06); s.quadraticCurveTo(0, -0.02, -0.08, 0.06); s.lineTo(-0.2, 0.06); s.lineTo(-0.36, -0.04); s.lineTo(-0.3, -0.12); s.closePath(); return new THREE.ShapeGeometry(s); })();
/** clothesline with shirts, sarong, towel */
export function jemuran(len = 3.2, seed = 5) {
  const g = G(), r = rng(seed), pm = MAT.color('#7a6a52', 0.9);
  for (const x of [-len / 2, len / 2]) cyl(0.035, 0.04, 1.85, pm, x, 0, 0, g, 8);
  g.add(kabel(new THREE.Vector3(-len / 2, 1.8, 0), new THREE.Vector3(len / 2, 1.8, 0), 0.12, 0.008, '#d8d0c0'));
  const cols = [['#d84a3a', 'plain'], ['#3a6ab8', 'stripe'], ['#f2e6c8', 'plain'], ['#2f8a6a', 'check'], ['#e8b84a', 'plain'], ['#7a3a8a', 'batik']];
  let x = -len / 2 + 0.4;
  for (let i = 0; x < len / 2 - 0.3; i++) {
    const [c, m] = cols[i % cols.length], sagY = 1.8 - 0.12 * (1 - ((x / (len / 2)) ** 2));
    const mat = MAT.fabric(c, m, tint(c, 0.4)); mat.side = THREE.DoubleSide;
    let item; if (i % 3 === 2) { item = mesh(new THREE.PlaneGeometry(0.5, 0.8, 4, 6), mat); item.geometry.translate(0, -0.4, 0); x += 0.32; }
    else { item = mesh(shirtGeo, mat); x += 0.45; }
    const p = item.geometry.attributes.position; for (let k = 0; k < p.count; k++) p.setZ(k, Math.sin(p.getX(k) * 9 + i) * 0.025 + p.getY(k) * 0.04);
    item.geometry.computeVertexNormals(); item.position.set(x - 0.22, sagY, 0); item.rotation.y = (r() - 0.5) * 0.25; g.add(item);
    for (const px of [-0.12, 0.12]) box(0.025, 0.06, 0.02, MAT.color(['#e84a8a', '#4ab8e8', '#f2d24a'][i % 3], 0.4), x - 0.22 + px, sagY - 0.03, 0, g);
  }
  return g;
}
/** scooter (motor matic) */
export function motor(col = '#c8323a') {
  const g = G(), bm = new THREE.MeshPhysicalMaterial({ color: col, roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.15 }), dk = MAT.color('#1e1e22', 0.5), ch = MAT.color('#b8b8c0', 0.25, 0.9);
  const wheel = (z) => { const t = mesh(new THREE.TorusGeometry(0.22, 0.075, 10, 24), dk); t.rotation.y = Math.PI / 2; t.position.set(0, 0.29, z); g.add(t); const hub = cyl(0.12, 0.12, 0.08, ch, 0, 0, 0, g, 14); hub.rotation.z = Math.PI / 2; hub.position.set(0, 0.29, z); };
  wheel(0.62); wheel(-0.62);
  const deck = box(0.34, 0.1, 0.7, dk, 0, 0.3, 0.02, g);
  const rear = mesh(new THREE.CapsuleGeometry(0.2, 0.45, 6, 12), bm); rear.rotation.x = Math.PI / 2 - 0.15; rear.scale.set(1, 1, 0.75); rear.position.set(0, 0.62, -0.42); g.add(rear);
  const seat = mesh(new THREE.CapsuleGeometry(0.15, 0.45, 6, 12), MAT.color('#2a2226', 0.6)); seat.rotation.x = Math.PI / 2 - 0.1; seat.scale.set(1, 1, 0.5); seat.position.set(0, 0.86, -0.32); g.add(seat);
  const front = mesh(new THREE.CapsuleGeometry(0.18, 0.5, 6, 12), bm); front.rotation.x = -0.35; front.scale.set(1, 1, 0.55); front.position.set(0, 0.72, 0.55); g.add(front);
  const fork = cyl(0.03, 0.03, 0.6, ch, 0, 0, 0, g, 8); fork.position.set(0, 0.32, 0.66); fork.rotation.x = -0.3;
  const bar = cyl(0.025, 0.025, 0.7, ch, 0, 0, 0, g, 8); bar.rotation.z = Math.PI / 2; bar.position.set(0, 1.12, 0.6);
  for (const s of [-1, 1]) { const gr = cyl(0.035, 0.035, 0.12, dk, 0, 0, 0, g, 8); gr.rotation.z = Math.PI / 2; gr.position.set(s * 0.37, 1.12, 0.6); const mi = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 8), ch); mi.scale.set(1, 1.3, 0.4); mi.position.set(s * 0.28, 1.32, 0.58); g.add(mi); }
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.08, 12, 8), MAT.glow('#fffbe8', 0.6)); head.scale.z = 0.5; head.position.set(0, 1.0, 0.75); g.add(head);
  const tail = box(0.16, 0.05, 0.03, MAT.glow('#ff3a2a', 0.8), 0, 0.72, -0.75, g); tail.castShadow = false;
  const stand = cyl(0.015, 0.015, 0.3, ch, 0, 0, 0, g, 6); stand.position.set(0.15, 0.05, -0.2); stand.rotation.z = 0.5;
  g.rotation.z = 0.06; // resting on the side stand
  return g;
}
/** warung: small wooden kiosk with tarp awning, hanging sachets, jars, bench */
export function warung(seed = 6) {
  const g = G(), r = rng(seed), wm = MAT.wood('#7a5232', 1, 1, 5);
  box(2.4, 1.0, 0.9, wm, 0, 0, 0, g);                                   // counter
  box(2.5, 0.05, 1.0, MAT.wood('#5a3a22', 2, 1, 6), 0, 1.0, 0, g);
  for (const x of [-1.15, 1.15]) for (const z of [-0.4, 0.4]) box(0.08, 2.3, 0.08, wm, x, 0, z, g);
  box(2.4, 2.2, 0.06, MAT.gedek(2, 2), 0, 0, -0.45, g);                   // back wall
  for (let k = 0; k < 3; k++) { box(2.2, 0.03, 0.3, wm, 0, 1.35 + k * 0.32, -0.3, g); for (let i = 0; i < 9; i++) { const c = ['#e83a3a', '#f2c23a', '#3a8ae8', '#3ab86a', '#f2f2f2', '#e86a2a'][Math.floor(r() * 6)]; box(0.12 + r() * 0.08, 0.16 + r() * 0.1, 0.1, MAT.color(c, 0.5), -1.0 + i * 0.25, 1.38 + k * 0.32, -0.3, g); } }
  for (let i = 0; i < 4; i++) { const j = cyl(0.11, 0.11, 0.26, MAT.glass('#e8f0f4'), -0.8 + i * 0.5, 1.03, 0.2, g, 14); const lid = cyl(0.115, 0.115, 0.05, MAT.color(['#e83a3a', '#3a6ae8', '#f2c23a'][i % 3], 0.4), -0.8 + i * 0.5, 1.29, 0.2, g, 14); const fill = cyl(0.09, 0.09, 0.16, MAT.color(['#d89a4a', '#e8c86a', '#a85a2a', '#f2e0b0'][i], 0.8), -0.8 + i * 0.5, 1.05, 0.2, g, 10); }
  // renceng sachets hanging from the front beam
  for (let s = 0; s < 6; s++) { const c = ['#e83a3a', '#f2c23a', '#2a7ae8', '#7a3ab8', '#2ab87a', '#e86a2a'][s]; for (let k = 0; k < 6; k++) box(0.11, 0.13, 0.01, MAT.color(tint(c, (k % 2) * 0.15), 0.4), -1.0 + s * 0.4, 1.95 - k * 0.14, 0.45, g); }
  const tarp = mesh(bentPlane(2.9, 1.6, 0.25, 0, 6, 8), new THREE.MeshStandardMaterial({ color: '#2f6ab8', roughness: 0.6, side: THREE.DoubleSide })); tarp.rotation.x = -Math.PI / 2 + 0.3; tarp.position.set(0, 2.3, -0.45); g.add(tarp);
  box(2.4, 0.05, 0.12, MAT.wood('#5a3a22'), 0, 2.3, 0.45, g);
  const bench = G(); box(1.8, 0.05, 0.3, wm, 0, 0.42, 0, bench); for (const x of [-0.8, 0.8]) box(0.06, 0.42, 0.25, wm, x, 0, 0, bench); g.add(at(bench, 0, 0, 1.0));
  return g;
}
/** concrete gutter channel (got) along x, length L */
export function got(L = 20) {
  const g = G(), cm = MAT.plaster('#a8a090', L / 2, 0.3);
  box(L, 0.25, 0.08, cm, 0, -0.25, -0.24, g); box(L, 0.25, 0.08, cm, 0, -0.25, 0.24, g);
  const water = new THREE.Mesh(new THREE.PlaneGeometry(L, 0.42), new THREE.MeshPhysicalMaterial({ color: '#3a4a3a', roughness: 0.1, transparent: true, opacity: 0.85 })); water.rotation.x = -Math.PI / 2; water.position.y = -0.18; g.add(water);
  return g;
}
/** low fence wall with roster blocks (pagar) along x */
export function pagar(L = 5, col = '#e2d8c0') {
  const g = G(), wm = MAT.plaster(col, L / 2, 0.5);
  box(L, 0.5, 0.15, wm, 0, 0, 0, g); box(L, 0.08, 0.2, MAT.plaster(tint(col, -0.15)), 0, 1.05, 0, g);
  const n = Math.floor(L / 0.25); for (let i = 0; i < n; i++) { const x = -L / 2 + 0.125 + i * 0.25; box(0.2, 0.5, 0.12, MAT.color(tint(col, 0.05), 0.9), x, 0.52, 0, g); const hl = box(0.12, 0.38, 0.13, MAT.color('#2a2620', 1), x, 0.58, 0, g); hl.castShadow = false; }
  for (const x of [-L / 2, L / 2]) box(0.25, 1.15, 0.25, wm, x, 0, 0, g);
  return g;
}
/** small things: ember (bucket), galon, sandal pair, sapu lidi */
export const kecil = {
  ember: (col = '#3a8ae8') => { const g = G(); cyl(0.17, 0.13, 0.3, MAT.color(col, 0.5), 0, 0, 0, g, 16); const w = new THREE.Mesh(new THREE.CircleGeometry(0.16, 16), MAT.color('#5a7a8a', 0.1)); w.rotation.x = -Math.PI / 2; w.position.y = 0.26; g.add(w); return g; },
  galon: () => { const g = G(); cyl(0.14, 0.14, 0.45, MAT.glass('#8ac8e8'), 0, 0, 0, g, 16); cyl(0.05, 0.05, 0.06, MAT.color('#2a6ae8', 0.4), 0, 0.45, 0, g, 10); return g; },
  sandal: () => { const g = G(); for (const x of [-0.06, 0.06]) { box(0.09, 0.02, 0.24, MAT.color('#2a5ab8', 0.6), x, 0, 0, g); box(0.07, 0.015, 0.015, MAT.color('#f2f2f2', 0.5), x, 0.025, 0.05, g); } return g; },
  sapu: () => { const g = G(); const h = cyl(0.015, 0.015, 1.1, MAT.color('#8a6a3a'), 0, 0.3, 0, g, 6); for (let i = 0; i < 40; i++) { const s = cyl(0.004, 0.004, 0.45, MAT.color('#b8985a'), 0, 0, 0, g, 3); s.position.set(Math.cos(i) * 0.05, 0.12, Math.sin(i * 1.3) * 0.05); s.rotation.set(Math.sin(i) * 0.25, 0, Math.cos(i) * 0.25); } g.rotation.z = 0.25; return g; },
};

// ===================================================================== INTERIOR
/** room shell with window holes: w (x), d (z), h; windows: [{wall:'back'|'left'|'right', x, y, w, h}], doors same with y=0 */
export function ruang(o = {}) {
  const w = o.w || 6, d = o.d || 5, h = o.h || 3, g = G(), t = 0.15;
  const floorM = MAT.teraso(o.floor || '#cfc6b4', 1, 1).clone(); Object.assign(floorM, { polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 }); // top face sits on the set's ground (y = 0): offset it toward the camera so it never z-fights
  const floor = mbox(w, 0.1, d + 6, floorM, 0.6); floor.position.set(0, -0.05, 3); g.add(floor); // runs past the open side so the camera never sees the yard
  const wallMat = MAT.plaster(o.wall || '#dfe8d8', 1, 1), lowMat = MAT.plaster(o.low || tint(o.wall || '#dfe8d8', -0.25), 1, 1);
  const holes = o.holes || [];
  const mkWall = (len, name) => {
    const s = new THREE.Shape(); s.moveTo(-len / 2, 0); s.lineTo(len / 2, 0); s.lineTo(len / 2, h); s.lineTo(-len / 2, h); s.closePath();
    for (const ho of holes.filter((q) => q.wall === name)) { const p = new THREE.Path(); p.moveTo(ho.x - ho.w / 2, ho.y); p.lineTo(ho.x + ho.w / 2, ho.y); p.lineTo(ho.x + ho.w / 2, ho.y + ho.h); p.lineTo(ho.x - ho.w / 2, ho.y + ho.h); p.closePath(); s.holes.push(p); }
    const geo = new THREE.ExtrudeGeometry(s, { depth: t, bevelEnabled: false }); const uv = geo.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / 2.4, uv.getY(i) / 2.4);
    const m = mesh(geo, wallMat); return m;
  };
  const back = mkWall(w, 'back'); back.position.set(0, 0, -d / 2 - t); g.add(back);
  const left = mkWall(d, 'left'); left.rotation.y = Math.PI / 2; left.position.set(-w / 2 - t, 0, 0); g.add(left);
  const right = mkWall(d, 'right'); right.rotation.y = -Math.PI / 2; right.position.set(w / 2 + t, 0, 0); g.add(right);
  if (o.front) { const fr = mkWall(w, 'front'); fr.rotation.y = Math.PI; fr.position.set(0, 0, d / 2 + t); g.add(fr); }
  // painted lower band + skirting on back/left/right
  const band = (len, x, z, ry) => { const b = mesh(new THREE.PlaneGeometry(len, 1.0), lowMat); b.position.set(x, 0.5, z); b.rotation.y = ry; g.add(b); const sk = box(len, 0.1, 0.02, MAT.color('#5a3a26', 0.6), 0, 0, 0, g); sk.position.set(x, 0.05, z); sk.rotation.y = ry; };
  band(w, 0, -d / 2 + 0.005, 0); band(d, -w / 2 + 0.005, 0, Math.PI / 2); band(d, w / 2 - 0.005, 0, -Math.PI / 2);
  // ceiling (plywood with strips) + roof over it so sunlight only enters through openings
  const ce = mesh(new THREE.PlaneGeometry(w, d), MAT.wood('#e2d4b6', w / 1.2, 1, 2)); ce.rotation.x = Math.PI / 2; ce.position.y = h; g.add(ce);
  for (let i = 1; i < 5; i++) box(w, 0.03, 0.05, MAT.color('#a88a62', 0.7), 0, h - 0.03, -d / 2 + i * d / 5, g);
  const lid = box(w + 1, 0.1, d + 1, MAT.color('#3a2a22'), 0, h + 0.02, 0, g); lid.material = MAT.color('#3a2a22');
  return g;
}
/** window insert for a ruang hole: frame + glass + curtains; place at the hole centre, facing +z (into the room) */
export function jendela(ww = 1.2, wh = 1.3, { curtain = '#d8a03a', trim = '#6a4428', open = 0.35 } = {}) {
  const g = G(), fm = MAT.wood(trim, 1, 1, 3);
  for (const s of [-1, 1]) { box(0.08, wh, 0.16, fm, s * (ww / 2 + 0.04), 0, 0, g); box(ww + 0.16, 0.08, 0.16, fm, 0, s > 0 ? wh : -0.08, 0, g); }
  box(0.04, wh, 0.06, fm, 0, 0, 0, g); box(ww, 0.04, 0.06, fm, 0, wh * 0.72, 0, g);
  // curtains on a rod, gathered to the sides
  const rod = cyl(0.015, 0.015, ww + 0.8, MAT.color('#8a6a3a', 0.4, 0.4), 0, 0, 0, g, 8); rod.rotation.z = Math.PI / 2; rod.position.set(0, wh + 0.2, 0.2);
  const cm = MAT.fabric(curtain, 'batik', tint(curtain, 0.35)); cm.side = THREE.DoubleSide;
  for (const s of [-1, 1]) {
    const cw = ww * (0.5 - open * 0.4) + 0.3, geo = new THREE.PlaneGeometry(cw, wh + 0.5, 24, 6), p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 26) * 0.05);
    geo.computeVertexNormals(); const c = mesh(geo, cm); c.position.set(s * (ww / 2 - cw / 2 + 0.35), wh / 2 - 0.05, 0.2); g.add(c);
  }
  return g;
}
/** wooden living-room set: 1 long chair + 2 armchairs + coffee table, with cushions */
export function kursiTamu(o = {}) {
  const g = G(), wm = MAT.wood(o.wood || '#6a3e22', 1, 1, 3), cm = MAT.fabric(o.cushion || '#a8323a', o.motif || 'batik', o.cushion2 || '#e8c86a');
  const chair = (len) => {
    const c = G();
    box(len, 0.08, 0.6, wm, 0, 0.38, 0, c);
    for (const x of [-len / 2 + 0.05, len / 2 - 0.05]) for (const z of [-0.26, 0.26]) box(0.06, z < 0 ? 0.95 : 0.4, 0.06, wm, x, 0, z, c);
    box(len, 0.08, 0.06, wm, 0, 0.88, -0.26, c); for (let i = 1; i < len / 0.12; i++) box(0.03, 0.42, 0.025, wm, -len / 2 + i * 0.12, 0.46, -0.26, c); // back spindles
    for (const x of [-len / 2 + 0.05, len / 2 - 0.05]) box(0.07, 0.05, 0.62, wm, x, 0.62, 0, c); // arm rests
    const seat = mesh(new THREE.BoxGeometry(len - 0.16, 0.1, 0.52), cm); seat.position.set(0, 0.51, 0.02); c.add(seat);
    const back = mesh(new THREE.BoxGeometry(len - 0.16, 0.36, 0.08), cm); back.position.set(0, 0.72, -0.2); back.rotation.x = -0.1; c.add(back);
    return c;
  };
  g.add(at(chair(1.7), 0, 0, -0.9));
  g.add(at(chair(0.75), -1.35, 0, 0.1, Math.PI / 2)); g.add(at(chair(0.75), 1.35, 0, 0.1, -Math.PI / 2));
  // table with glass top, doily, jars of kue, tea glasses
  const tb = G(); box(1.1, 0.06, 0.6, wm, 0, 0.42, 0, tb); for (const x of [-0.5, 0.5]) for (const z of [-0.25, 0.25]) box(0.05, 0.42, 0.05, wm, x, 0, z, tb);
  const gl = mesh(new THREE.BoxGeometry(1.04, 0.012, 0.55), MAT.glass('#cfe8e0')); gl.position.y = 0.49; tb.add(gl);
  const doily = new THREE.Mesh(new THREE.CircleGeometry(0.22, 24), MAT.color('#f4f0e6', 0.9)); doily.rotation.x = -Math.PI / 2; doily.position.y = 0.5; tb.add(doily);
  for (const [x, c] of [[-0.12, '#e8b84a'], [0.12, '#a85a2a']]) { cyl(0.07, 0.07, 0.16, MAT.glass('#f0f4f4'), x, 0.5, 0, tb, 14); cyl(0.06, 0.06, 0.1, MAT.color(c, 0.8), x, 0.5, 0, tb, 10); cyl(0.075, 0.075, 0.03, MAT.color('#d83a3a', 0.4), x, 0.66, 0, tb, 14); }
  for (const [x, z] of [[-0.38, 0.15], [0.36, -0.1]]) { cyl(0.035, 0.03, 0.1, MAT.glass('#f4f4f0'), x, 0.5, z, tb, 12); cyl(0.032, 0.028, 0.08, MAT.color('#b8682a', 0.2), x, 0.5, z, tb, 12); }
  g.add(at(tb, 0, 0, 0.05));
  return g;
}
/** CRT TV on a wooden bufet with sliding glass doors */
export function bufetTV(o = {}) {
  const g = G(), wm = MAT.wood(o.wood || '#5a3420', 1, 1, 4);
  box(1.8, 0.75, 0.45, wm, 0, 0, 0, g); box(1.85, 0.04, 0.48, MAT.wood('#4a2a18', 2, 1, 5), 0, 0.75, 0, g);
  for (const x of [-0.45, 0.45]) { const gl = mesh(new THREE.PlaneGeometry(0.8, 0.55), MAT.glass('#c8d8d0')); gl.position.set(x, 0.38, 0.226); g.add(gl); }
  for (let i = 0; i < 5; i++) box(0.14, 0.2, 0.12, MAT.color(['#f2f2ee', '#e8c86a', '#8a3a3a', '#3a6a8a', '#f2f2ee'][i], 0.3), -0.7 + i * 0.32, 0.15, 0.05, g); // plates / trinkets inside
  // CRT
  const tv = G(); box(0.62, 0.5, 0.5, MAT.color('#2a2a2e', 0.5), 0, 0, -0.02, tv); box(0.42, 0.36, 0.25, MAT.color('#222226', 0.6), 0, 0.06, -0.38, tv);
  const scr = canvasTex(256, 200, (c, w, h) => { const gr = c.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, w * 0.7); gr.addColorStop(0, '#6a8aa8'); gr.addColorStop(1, '#1a2a3a'); c.fillStyle = gr; c.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 3) { c.fillStyle = 'rgba(0,0,0,.18)'; c.fillRect(0, y, w, 1); } });
  const sm = new THREE.MeshStandardMaterial({ map: scr, emissiveMap: scr, emissive: '#ffffff', emissiveIntensity: o.on ? 0.9 : 0.15, roughness: 0.15 });
  const sg = new THREE.SphereGeometry(1, 16, 12, Math.PI / 2 - 0.22, 0.44, Math.PI / 2 - 0.18, 0.36); const screen = new THREE.Mesh(sg, sm); screen.scale.set(1.2, 1.2, 0.2); screen.position.set(0, 0.25, 0.05);
  const bezel = box(0.58, 0.46, 0.02, MAT.color('#3a3a40', 0.4), 0, 0.02, 0.235, tv); bezel.castShadow = false; tv.add(screen); screen.rotation.y = 0;
  for (let i = 0; i < 3; i++) { const b = cyl(0.012, 0.012, 0.02, MAT.color('#9a9a9a', 0.3, 0.6), 0.24, 0.1 + i * 0.05, 0.235, tv, 8); b.rotation.x = Math.PI / 2; }
  for (const s of [-1, 1]) { const ant = cyl(0.005, 0.005, 0.5, MAT.color('#c8c8c8', 0.2, 1), 0, 0, 0, tv, 4); ant.position.set(s * 0.08, 0.5, -0.1); ant.rotation.z = s * -0.5; }
  // lace cover on top
  const lace = mesh(new THREE.PlaneGeometry(0.5, 0.4), new THREE.MeshStandardMaterial({ color: '#f4f0e6', roughness: 1, side: THREE.DoubleSide })); lace.rotation.x = -Math.PI / 2; lace.position.set(0, 0.505, -0.02); tv.add(lace);
  g.add(at(tv, 0, 0.79, 0));
  return g;
}
/** standing fan (kipas angin), blades rotate with .spin(t) */
export function kipas() {
  const g = G(), pm = MAT.color('#e8e4dc', 0.4), bl = MAT.color('#3a8ae8', 0.3);
  cyl(0.2, 0.22, 0.05, pm, 0, 0, 0, g, 20); cyl(0.022, 0.022, 1.1, MAT.color('#c8c8c8', 0.3, 0.8), 0, 0.05, 0, g, 8);
  const head = G(); head.position.y = 1.2; g.add(head);
  const motorM = mesh(new THREE.CapsuleGeometry(0.08, 0.12, 6, 10), pm); motorM.rotation.x = Math.PI / 2; motorM.position.z = -0.1; head.add(motorM);
  const rot = G(); rot.position.z = 0.05; head.add(rot);
  for (let i = 0; i < 3; i++) { const b = mesh(new THREE.CircleGeometry(0.13, 12), bl); b.scale.set(0.55, 1, 1); b.position.set(Math.cos(i * 2.094) * 0.12, Math.sin(i * 2.094) * 0.12, 0); b.rotation.z = i * 2.094 - Math.PI / 2; b.material.side = THREE.DoubleSide; rot.add(b); }
  const cage = mesh(new THREE.TorusGeometry(0.3, 0.008, 6, 32), MAT.color('#d8d8d8', 0.3, 0.8)); head.add(cage); cage.position.z = 0.05;
  for (let i = 0; i < 12; i++) { const s = mesh(new THREE.TorusGeometry(0.3, 0.004, 4, 16, Math.PI), MAT.color('#d8d8d8', 0.3, 0.8)); s.rotation.set(Math.PI / 2, i * Math.PI / 12, 0); s.scale.z = 0.25; s.position.z = 0.05; head.add(s); }
  g.userData.spin = (t) => { rot.rotation.z = t * 18; head.rotation.y = Math.sin(t * 0.6) * 0.6; };
  return g;
}
/** wall decor: clock, framed photo, calendar (thin, place against a wall facing +z) */
export const dinding = {
  jam: () => { const g = G(); const f = cyl(0.17, 0.17, 0.04, MAT.wood('#5a3420'), 0, 0, 0, g, 24); f.rotation.x = Math.PI / 2; const face = canvasTex(128, 128, (c) => { c.fillStyle = '#f4f0e6'; c.beginPath(); c.arc(64, 64, 62, 0, 7); c.fill(); c.fillStyle = '#2a2420'; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; c.fillRect(64 + Math.cos(a) * 50 - 2, 64 + Math.sin(a) * 50 - 2, 4, 4); } c.strokeStyle = '#2a2420'; c.lineWidth = 4; c.beginPath(); c.moveTo(64, 64); c.lineTo(64, 28); c.moveTo(64, 64); c.lineTo(90, 70); c.stroke(); }); const fc = new THREE.Mesh(new THREE.CircleGeometry(0.15, 24), new THREE.MeshStandardMaterial({ map: face, roughness: 0.4 })); fc.position.z = 0.022; g.add(fc); return g; },
  foto: (w = 0.5, h = 0.38, kind = 'family') => { const g = G(); box(w + 0.06, h + 0.06, 0.03, MAT.wood('#3a2418'), 0, -(h + 0.06), 0, g); const tx = canvasTex(256, 196, (c, W, H) => { const gr = c.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#c8b08a'); gr.addColorStop(1, '#8a7050'); c.fillStyle = gr; c.fillRect(0, 0, W, H); if (kind === 'family') { const ppl = [[60, 0.9], [100, 1], [150, 0.95], [195, 0.7]]; for (const [x, s] of ppl) { c.fillStyle = '#3a2a22'; c.beginPath(); c.ellipse(x, 118 - 40 * s, 15 * s, 18 * s, 0, 0, 7); c.fill(); c.fillStyle = ['#7a3a3a', '#3a4a6a', '#5a6a3a', '#8a6a3a'][ppl.indexOf(ppl.find((p) => p[0] === x))]; c.fillRect(x - 22 * s, 118 - 20 * s, 44 * s, 90); c.fillStyle = '#f0dcc0'; c.beginPath(); c.ellipse(x, 116 - 40 * s, 12 * s, 15 * s, 0, 0, 7); c.fill(); } } else { c.fillStyle = '#6a8a4a'; c.beginPath(); c.moveTo(0, H); c.lineTo(90, 70); c.lineTo(150, 120); c.lineTo(210, 60); c.lineTo(W, 110); c.lineTo(W, H); c.fill(); c.fillStyle = '#f2d86a'; c.beginPath(); c.arc(190, 40, 18, 0, 7); c.fill(); } c.strokeStyle = 'rgba(255,255,255,.12)'; c.lineWidth = 30; c.beginPath(); c.moveTo(0, 40); c.lineTo(W, 120); c.stroke(); }); const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tx, roughness: 0.3 })); p.position.set(0, -(h + 0.06) / 2, 0.017); g.add(p); return g; },
  kalender: () => { const g = G(); const tx = canvasTex(160, 240, (c, W, H) => { c.fillStyle = '#f8f6f0'; c.fillRect(0, 0, W, H); c.fillStyle = '#c83a3a'; c.fillRect(0, 0, W, 90); c.fillStyle = '#f2d24a'; c.beginPath(); c.arc(80, 45, 26, 0, 7); c.fill(); c.fillStyle = '#2a2a2a'; for (let y = 0; y < 5; y++) for (let x = 0; x < 7; x++) c.fillRect(10 + x * 20, 110 + y * 24, 12, 12); c.fillStyle = '#c83a3a'; for (let y = 0; y < 5; y++) c.fillRect(10, 110 + y * 24, 12, 12); }); const p = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.45), new THREE.MeshStandardMaterial({ map: tx, roughness: 0.8, side: THREE.DoubleSide })); p.position.y = -0.24; g.add(p); return g; },
};
/** patterned floor mat (tikar / karpet) */
export function tikar(w = 2, d = 1.4, col = '#b83a3a', col2 = '#e8c86a') {
  const tx = canvasTex(512, 384, (c, W, H) => { c.fillStyle = col; c.fillRect(0, 0, W, H); c.strokeStyle = col2; c.lineWidth = 10; c.strokeRect(18, 18, W - 36, H - 36); c.lineWidth = 3; c.strokeRect(34, 34, W - 68, H - 68); c.fillStyle = col2; for (let y = 70; y < H - 60; y += 48) for (let x = 70; x < W - 60; x += 48) { c.save(); c.translate(x, y); c.rotate(Math.PI / 4); c.fillRect(-8, -8, 16, 16); c.restore(); } c.fillStyle = 'rgba(0,0,0,.08)'; for (let y = 0; y < H; y += 3) c.fillRect(0, y, W, 1); });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshStandardMaterial({ map: tx, roughness: 1 })); m.rotation.x = -Math.PI / 2; m.position.y = 0.006; m.receiveShadow = true; return m;
}
/** fake volumetric sunbeam: crossed additive slices, cross-section w×h at the origin, running `len` along local −z.
 *  Aim it with beam.lookAt(...) from the opening toward where the light lands (lookAt points local +z, so we flip). */
export function sinar(w, h, len, { col = '#fff2d0', k = 0.02, n = 9 } = {}) {
  const tx = canvasTex(64, 256, (c, W, H) => {
    const gr = c.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, 'rgba(255,255,255,.2)'); gr.addColorStop(0.12, 'rgba(255,255,255,1)'); gr.addColorStop(0.65, 'rgba(255,255,255,.45)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = gr; c.fillRect(0, 0, W, H);
    c.globalCompositeOperation = 'destination-in'; const gx = c.createLinearGradient(0, 0, W, 0); gx.addColorStop(0, 'rgba(0,0,0,0)'); gx.addColorStop(0.5, 'rgba(0,0,0,1)'); gx.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = gx; c.fillRect(0, 0, W, H);
  }, false);
  const mat = new THREE.MeshBasicMaterial({ color: col, map: tx, transparent: true, opacity: k, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
  const g = G(), inner = G(); inner.rotation.y = Math.PI; g.add(inner); // so lookAt aims the beam forward
  for (let i = 0; i < n; i++) {
    const hz = new THREE.Mesh(new THREE.PlaneGeometry(w, len), mat); hz.geometry.translate(0, len / 2, 0); hz.rotation.x = -Math.PI / 2; hz.position.y = -h / 2 + (i + 0.5) * h / n; inner.add(hz);
    const vt = new THREE.Mesh(new THREE.PlaneGeometry(h, len), mat); vt.geometry.translate(0, len / 2, 0); vt.rotation.set(0, -Math.PI / 2, Math.PI / 2, 'YXZ'); vt.position.x = -w / 2 + (i + 0.5) * w / n; inner.add(vt);
  }
  return g;
}
/** dust motes floating in a beam/room: returns Points with .tick(t) */
export function debu(n = 160, box = [3, 2.5, 3], seed = 9) {
  const r = rng(seed), pos = new Float32Array(n * 3), base = [];
  for (let i = 0; i < n; i++) base.push([r() - 0.5, r(), r() - 0.5, r() * 6.3]);
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const dot = canvasTex(32, 32, (c) => { const gr = c.createRadialGradient(16, 16, 0, 16, 16, 16); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = gr; c.fillRect(0, 0, 32, 32); });
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ size: 0.025, map: dot, transparent: true, opacity: 0.7, depthWrite: false, blending: THREE.AdditiveBlending, color: '#fff4d8' }));
  pts.userData.tick = (t) => { for (let i = 0; i < n; i++) { const [x, y, z, ph] = base[i]; pos[i * 3] = (x + Math.sin(t * 0.3 + ph) * 0.05) * box[0]; pos[i * 3 + 1] = ((y + t * 0.01 * (1 + ph % 1)) % 1) * box[1]; pos[i * 3 + 2] = (z + Math.cos(t * 0.25 + ph) * 0.05) * box[2]; } geo.attributes.position.needsUpdate = true; };
  return pts;
}

// ===================================================================== COAST + LIFE
/** jukung fishing boat: lofted hull with painted stripes, outriggers, small mast. Length along x. */
export function perahu(len = 5.2, cols = ['#2f6ab8', '#f2f0e8', '#c8323a'], seed = 1) {
  const g = G(), N = 24, M = 10, pos = [], col = [], idx = [];
  const c3 = cols.map((c) => new THREE.Color(c));
  for (let i = 0; i <= N; i++) {
    const u = i / N, x = (u - 0.5) * len, w = 0.42 * Math.pow(Math.sin(Math.PI * u), 0.55) + 0.01, dep = 0.42 * Math.pow(Math.sin(Math.PI * u), 0.4) + 0.02, rise = 0.35 * Math.pow(Math.abs(u - 0.5) * 2, 3);
    for (let j = 0; j <= M; j++) { const a = Math.PI * j / M; pos.push(x, rise - Math.sin(a) * dep + 0.45, -Math.cos(a) * w); const band = Math.sin(a) < 0.35 ? 0 : Math.sin(a) < 0.6 ? 1 : 2; const cc = c3[band] || c3[0]; col.push(cc.r, cc.g, cc.b); }
  }
  for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { const a = i * (M + 1) + j, b = a + M + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); geo.setIndex(idx); geo.computeVertexNormals();
  g.add(mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55, side: THREE.DoubleSide })));
  const gun = MAT.color('#5a3a22', 0.7); for (const s of [-1, 1]) { const r = box(len * 0.8, 0.05, 0.06, gun, 0, 0.45, s * 0.38, g); }
  const bm = MAT.color('#c9a462', 0.6);
  for (const s of [-1, 1]) { const o = cyl(0.06, 0.06, len * 0.85, bm, 0, 0, 0, g, 8); o.rotation.z = Math.PI / 2; o.position.set(0, 0.25, s * 1.6); for (const x of [-len * 0.25, len * 0.2]) { const a = cyl(0.03, 0.03, 3.3, bm, 0, 0, 0, g, 6); a.rotation.x = Math.PI / 2; a.position.set(x, 0.55, 0); } }
  const mast = cyl(0.035, 0.04, 2.2, MAT.color('#8a6a3a'), len * 0.08, 0.45, 0, g, 6);
  return g;
}
/** fishing net hung between two bamboo poles (alpha grid) */
export function jaring(w = 3, h = 1.6) {
  const g = G(), pm = MAT.color('#b8985a', 0.7); for (const x of [-w / 2, w / 2]) cyl(0.035, 0.04, h + 0.4, pm, x, 0, 0, g, 6);
  const tx = canvasTex(256, 160, (c, W, H) => { c.clearRect(0, 0, W, H); c.strokeStyle = 'rgba(60,70,60,.9)'; c.lineWidth = 2; for (let x = 0; x < W; x += 10) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x + 6, H); c.stroke(); } for (let y = 0; y < H; y += 10) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y + 4); c.stroke(); } c.fillStyle = '#e8a03a'; for (let x = 8; x < W; x += 28) { c.beginPath(); c.arc(x, 6, 4, 0, 7); c.fill(); } });
  const geo = new THREE.PlaneGeometry(w, h, 12, 6), p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setZ(i, Math.sin(x * 2) * 0.05); p.setY(i, y - 0.25 * (1 - (2 * x / w) ** 2) * (0.5 - y / h)); } geo.computeVertexNormals();
  const n = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: tx, alphaTest: 0.3, side: THREE.DoubleSide, roughness: 1 })); n.position.y = h / 2 + 0.25; n.castShadow = true; g.add(n);
  return g;
}
/** a fish (silver, ~25 cm) — g.userData.flop(t) wiggles it */
export function ikan(seed = 1) {
  const g = G(), m = new THREE.MeshStandardMaterial({ color: ['#c8d0d8', '#b8c4cc', '#d8c8a8'][seed % 3], roughness: 0.3, metalness: 0.5 });
  const b = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 8), m); b.scale.set(1, 0.42, 0.22); g.add(b);
  const tl = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.09, 4), m); tl.rotation.z = Math.PI / 2; tl.position.x = -0.15; tl.scale.z = 0.3; g.add(tl);
  g.rotation.x = Math.PI / 2; // lying on its side
  g.userData.flop = (t) => { const k = Math.max(0, Math.sin(t * 7 + seed * 1.7)); g.position.y = 0.03 + k * k * 0.12; g.rotation.z = Math.sin(t * 13 + seed) * 0.5 * k; };
  return g;
}
/** village chicken; g.userData.peck(t) bobs the head */
export function ayam(col = '#f2ebe0', seed = 1) {
  const g = G(), bm = MAT.color(col, 0.9), body = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 10), bm); body.scale.set(1.25, 0.95, 0.85); body.position.y = 0.26; body.castShadow = true; g.add(body);
  const tail = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.22, 6), MAT.color(col === '#f2ebe0' ? '#e8e0d0' : '#2a2a30', 0.6)); tail.position.set(-0.2, 0.38, 0); tail.rotation.z = 0.8; g.add(tail);
  const head = G(); head.position.set(0.17, 0.38, 0); g.add(head);
  const hd = new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 8), bm); hd.position.set(0.04, 0.08, 0); head.add(hd);
  const comb = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 6), MAT.color('#d8322a', 0.6)); comb.scale.set(1.2, 1, 0.4); comb.position.set(0.04, 0.16, 0); head.add(comb);
  const beak = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.06, 6), MAT.color('#e8b03a', 0.5)); beak.rotation.z = -Math.PI / 2; beak.position.set(0.12, 0.08, 0); head.add(beak);
  for (const z of [-0.05, 0.05]) cyl(0.01, 0.01, 0.16, MAT.color('#e8b03a', 0.6), 0.02, 0, z, g, 5);
  g.userData.peck = (t) => { const k = Math.max(0, Math.sin(t * 2.2 + seed * 2.1)); head.rotation.z = -k * k * 1.1; head.position.y = 0.38 - k * k * 0.12; };
  return g;
}
/** flock of birds (instanced V shapes) circling; .tick(t) */
export function burung(n = 9, center = [0, 14, -20], r = 10, seed = 3) {
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, -0.35, 0.08, -0.12, 0, 0, 0.08, 0, 0, 0, 0.35, 0.08, -0.12, 0, 0, 0.08], 3)); geo.computeVertexNormals();
  const im = new THREE.InstancedMesh(geo, new THREE.MeshBasicMaterial({ color: '#2a2630', side: THREE.DoubleSide }), n), d = new THREE.Object3D(), rr = rng(seed), ph = [...Array(n)].map(() => [rr() * 6.3, 0.7 + rr() * 0.6, rr() * 3]);
  im.userData.tick = (t) => { for (let i = 0; i < n; i++) { const [a0, sp, h] = ph[i], a = a0 + t * 0.25 * sp; d.position.set(center[0] + Math.cos(a) * r * sp, center[1] + h + Math.sin(t * 1.3 + i) * 0.4, center[2] + Math.sin(a) * r * 0.6 * sp); d.rotation.set(0, -a, Math.sin(t * 9 + i * 2) * 0.5); d.scale.setScalar(1 + (i % 3) * 0.15); d.updateMatrix(); im.setMatrixAt(i, d.matrix); } im.instanceMatrix.needsUpdate = true; };
  return im;
}
/** kite (layang-layang) with a tail; place with .fly(t, anchor) */
export function layang(col = '#e83a3a', col2 = '#f2d24a') {
  const g = G(), s = new THREE.Shape(); s.moveTo(0, 0.45); s.lineTo(0.32, 0); s.lineTo(0, -0.55); s.lineTo(-0.32, 0); s.closePath();
  const tx = canvasTex(64, 64, (c) => { c.fillStyle = col; c.fillRect(0, 0, 64, 64); c.fillStyle = col2; c.fillRect(0, 26, 64, 12); c.fillRect(26, 0, 12, 64); });
  const k = new THREE.Mesh(new THREE.ShapeGeometry(s), new THREE.MeshStandardMaterial({ map: tx, side: THREE.DoubleSide, roughness: 0.7 })); g.add(k);
  const tail = []; for (let i = 0; i < 6; i++) { const b = new THREE.Mesh(new THREE.PlaneGeometry(0.1, 0.06), MAT.color(i % 2 ? col : col2)); b.material.side = THREE.DoubleSide; g.add(b); tail.push(b); }
  const lineGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]); const ln = new THREE.Line(lineGeo, new THREE.LineBasicMaterial({ color: '#f4f0e8' }));
  g.userData.line = ln;
  g.userData.fly = (t, anchor) => { g.position.set(anchor.x + 2 + Math.sin(t * 0.7) * 0.8, anchor.y + 9 + Math.sin(t * 1.1) * 0.6, anchor.z - 6 + Math.cos(t * 0.5) * 0.6); g.rotation.set(Math.sin(t * 1.7) * 0.15, Math.sin(t * 0.9) * 0.3, Math.sin(t * 1.3) * 0.25);
    tail.forEach((b, i) => b.position.set(Math.sin(t * 4 - i * 0.7) * 0.06 * i, -0.6 - i * 0.12, 0)); lineGeo.attributes.position.setXYZ(0, g.position.x, g.position.y, g.position.z); lineGeo.attributes.position.setXYZ(1, anchor.x, anchor.y, anchor.z); lineGeo.attributes.position.needsUpdate = true; };
  return g;
}
