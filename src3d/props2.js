// src3d/props2.js — infrastructure + Balinese props for the "selat" world: ro-ro ferry, truck, car,
// pier, candi bentar (split gate), meru shrine, cable-stayed bridge (buildable / ghost), volcano,
// animated sea, checkpoint booth. Groups have their base at y = 0 and face +z unless noted.
import * as THREE from 'three';
import { rng, MAT, texSet, tint, box, cyl, mbox } from './kit.js';

const G = () => new THREE.Group();
const mesh = (geo, mat, cast = true) => { const m = new THREE.Mesh(geo, mat); m.castShadow = cast; m.receiveShadow = true; return m; };
const canvasTex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };

/** ro-ro ferry (KMP), length along x: hull, car deck with open ramps, 2-storey superstructure, funnel. */
export function feri(len = 34, hullCol = '#f2f0ea', bandCol = '#c8323a', name = 'KMP NUSA') {
  const g = G(), w = 9;
  const hs = new THREE.Shape(); hs.moveTo(-len / 2, 2.6); hs.lineTo(-len / 2 + 1.5, 0); hs.lineTo(len / 2 - 3, 0); hs.quadraticCurveTo(len / 2 + 0.6, 0.4, len / 2, 2.6); hs.closePath();
  const hull = mesh(new THREE.ExtrudeGeometry(hs, { depth: w, bevelEnabled: false }), MAT.color(hullCol, 0.5)); hull.position.z = -w / 2; g.add(hull);
  const bot = mesh(new THREE.BoxGeometry(len - 3, 0.9, w + 0.02), MAT.color('#a8322a', 0.6)); bot.position.set(-0.6, 0.45, 0); g.add(bot);       // antifouling red
  const band = mesh(new THREE.BoxGeometry(len - 0.5, 0.35, w + 0.04), MAT.color(bandCol, 0.4)); band.position.set(0, 2.2, 0); g.add(band);
  box(len - 1, 0.2, w - 0.4, MAT.color('#6a6a70', 0.8), 0, 2.6, 0, g);                                                                 // car deck
  for (const s of [-1, 1]) box(len - 2, 2.2, 0.25, MAT.color(hullCol, 0.5), 0, 2.6, s * (w / 2 - 0.2), g);                             // deck walls
  const sup = G(); sup.position.set(-len * 0.12, 4.8, 0); g.add(sup);
  box(len * 0.55, 2.3, w - 1.0, MAT.color('#f6f4ee', 0.45), 0, 0, 0, sup); box(len * 0.4, 2.0, w - 2.0, MAT.color('#f6f4ee', 0.45), -len * 0.04, 2.3, 0, sup); box(len * 0.18, 1.6, w - 3.4, MAT.color('#f6f4ee', 0.45), len * 0.08, 4.3, 0, sup);
  const winM = MAT.color('#24364a', 0.15, 0.3);
  for (const [y, L, ww] of [[0.9, len * 0.53, w - 0.98], [3.1, len * 0.38, w - 1.98], [4.9, len * 0.16, w - 3.38]]) for (const s of [-1, 1]) { const b = box(L, 0.55, 0.05, winM, 0, y, s * ww / 2, sup); b.castShadow = false; }
  const fun = cyl(0.8, 0.95, 2.6, MAT.color(bandCol, 0.4), -len * 0.2, 4.6, 0, sup, 16); cyl(0.82, 0.82, 0.4, MAT.color('#1e1e22'), -len * 0.2, 7.0, 0, sup, 16);
  for (const s of [-1, 1]) { const lb = mesh(new THREE.CapsuleGeometry(0.5, 2.6, 4, 10), MAT.color('#e8823a', 0.5)); lb.rotation.z = Math.PI / 2; lb.position.set(0, 3.3, s * (w / 2 - 0.6)); sup.add(lb); }  // lifeboats
  const nm = canvasTex(512, 64, (c, W, H) => { c.fillStyle = hullCol; c.fillRect(0, 0, W, H); c.fillStyle = '#1e2a4a'; c.font = 'bold 44px Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(name, W / 2, H / 2); });
  for (const s of [-1, 1]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(9, 1.1), new THREE.MeshStandardMaterial({ map: nm, roughness: 0.5 })); p.position.set(len * 0.18, 1.5, s * (w / 2 + 0.03)); p.rotation.y = s > 0 ? 0 : Math.PI; g.add(p); }
  // bow/stern ramps (hinged at the deck edge), .ramp(k) opens them
  const ramps = [];
  for (const s of [-1, 1]) { const piv = G(); piv.position.set(s * (len / 2 - 0.3), 2.7, 0); g.add(piv); const r = box(0.25, 4.0, w - 2, MAT.color('#4a4a52', 0.7), 0, 0, 0, piv); ramps.push([piv, s]); }
  g.userData.ramp = (k) => { for (const [piv, s] of ramps) piv.rotation.z = -s * k * 1.45; };
  g.userData.ramp(0);
  for (const x of [-len * 0.42, len * 0.4]) cyl(0.04, 0.04, 2.6, MAT.color('#e8e8e8'), x, 4.8, 0, g, 6);                                 // masts
  return g;
}
/** cargo truck (truk engkel) along x */
export function truk(col = '#2f6ab8', cargo = '#e8c86a', seed = 1) {
  const g = G(), dk = MAT.color('#1e1e22', 0.6);
  box(2.2, 2.0, 2.3, MAT.color(col, 0.4), 2.6, 0.7, 0, g); box(0.04, 0.8, 1.9, MAT.color('#24364a', 0.1, 0.3), 3.71, 1.75, 0, g);
  box(4.6, 0.3, 2.3, MAT.color('#3a3a40', 0.6), -0.6, 0.55, 0, g);
  const bak = box(4.4, 1.6, 2.3, MAT.wood(cargo === 'kayu' ? '#8a5a34' : '#c8a26a', 1, 1, 6), -0.7, 0.85, 0, g);
  const tarp = mesh(new THREE.CylinderGeometry(1.15, 1.15, 4.4, 12, 1, false, 0, Math.PI), MAT.color(['#2fa86a', '#2f6ab8', '#e8823a'][seed % 3], 0.7)); tarp.rotation.z = Math.PI / 2; tarp.rotation.y = 0; tarp.position.set(-0.7, 2.45, 0); tarp.scale.set(1, 1, 0.55); g.add(tarp);
  for (const x of [2.6, -1.6, -2.4]) for (const z of [-1.05, 1.05]) { const w = cyl(0.42, 0.42, 0.3, dk, 0, 0, 0, g, 14); w.rotation.x = Math.PI / 2; w.position.set(x, 0.42, z); }
  return g;
}
/** small car along x */
export function mobil(col = '#d8d8dc') {
  const g = G(), bm = new THREE.MeshPhysicalMaterial({ color: col, roughness: 0.3, clearcoat: 1 }), dk = MAT.color('#1e1e22', 0.6);
  const b = mesh(new THREE.BoxGeometry(4, 0.8, 1.75), bm); b.position.y = 0.75; g.add(b);
  const c = mesh(new THREE.BoxGeometry(2.2, 0.65, 1.6), bm); c.position.set(-0.2, 1.45, 0); g.add(c);
  for (const s of [-1, 1]) box(2.0, 0.45, 0.02, MAT.color('#24364a', 0.1, 0.3), -0.2, 1.25, s * 0.81, g);
  for (const x of [1.3, -1.3]) for (const z of [-0.8, 0.8]) { const w = cyl(0.33, 0.33, 0.22, dk, 0, 0, 0, g, 14); w.rotation.x = Math.PI / 2; w.position.set(x, 0.33, z); }
  for (const z of [-0.6, 0.6]) box(0.04, 0.15, 0.3, MAT.glow('#fff8e0', 0.6), 2.01, 0.8, z, g);
  return g;
}
/** concrete pier/dermaga reaching along +x from the origin, with bollards and lamp posts */
export function dermaga(len = 24, w = 10) {
  const g = G(), cm = MAT.plaster('#b8b2a4', len / 3, w / 3);
  const deck = mbox(len, 0.8, w, cm, 3); deck.position.set(len / 2, 1.2, 0); g.add(deck);
  for (let x = 2; x < len; x += 4) for (const z of [-w / 2 + 0.6, w / 2 - 0.6]) cyl(0.35, 0.35, 4, MAT.color('#8a8478', 0.9), x, -2.6, z, g, 10);
  for (let x = 3; x < len; x += 6) for (const z of [-w / 2 + 0.4, w / 2 - 0.4]) { cyl(0.18, 0.22, 0.45, MAT.color('#2a2a2e', 0.5), x, 1.6, z, g, 10); }
  for (let x = 4; x < len; x += 10) { cyl(0.06, 0.08, 5, MAT.color('#5a5a60', 0.5, 0.5), x, 1.6, -w / 2 + 0.3, g, 8); const l = box(0.6, 0.18, 0.3, MAT.glow('#fff4d0', 0.4), x, 6.5, -w / 2 + 0.3, g); l.castShadow = false; }
  const ramp = box(5, 0.4, w - 2, MAT.color('#4a4a52', 0.7), len + 2.5, 1.0, 0, g);                                                     // linkspan
  for (const z of [-w / 2, w / 2]) box(len, 0.3, 0.3, MAT.color('#f2d24a', 0.5), len / 2, 1.6, z, g);                                       // yellow edge
  return g;
}
/** candi bentar: the Balinese split gate (two mirrored halves with a gap), faces +z */
export function candiBentar(h = 9, gap = 3.2) {
  const g = G(), brick = MAT.brick(1, 2), stone = MAT.plaster('#9a948a', 1, 1);
  for (const s of [-1, 1]) {
    const half = G(); half.position.x = s * (gap / 2 + 1.7); g.add(half);
    const tiers = [[3.4, 1.0, 3.0], [3.0, 2.2, 2.6], [2.6, 1.2, 2.3], [2.3, 1.6, 2.0], [1.9, 1.0, 1.7], [1.5, 1.2, 1.4], [1.1, 0.9, 1.1], [0.7, 0.8, 0.7]];
    let y = 0; tiers.forEach(([w, hh, d], i) => { const m = mbox(w, hh * h / 9, d, i % 2 ? brick : stone, 1.2); m.position.set(s * -0.1 * i, y + hh * h / 18, 0); half.add(m); y += hh * h / 9; });
    // the inner faces are cut flat (the "split")
    const face = box(0.15, y * 0.95, 2.8, MAT.plaster('#8a8478', 1, 1), -s * 1.7, 0, 0, half);
    for (let i = 0; i < 4; i++) { const orn = mesh(new THREE.ConeGeometry(0.22, 0.6, 6), stone); orn.position.set(s * 0.9 - s * i * 0.2, 1.2 + i * 2 * h / 9, 1.45); half.add(orn); }
  }
  for (let i = 0; i < 3; i++) box(gap + 1.2, 0.25, 1.5 - i * 0.35, stone, 0, i * 0.25, 2 + i * 0.4, g);                                      // steps
  return g;
}
/** meru: multi-tiered thatched shrine on a stone base */
export function meru(tiers = 5, h = 9) {
  const g = G(), stone = MAT.plaster('#9a948a', 1, 1), wood = MAT.wood('#6a4428', 1, 1, 4), ijuk = MAT.color('#2a2420', 0.95);
  const base = mbox(3, 1.4, 3, MAT.brick(1, 1), 1); base.position.y = 0.7; g.add(base);
  box(1.6, 1.6, 1.6, wood, 0, 1.4, 0, g);
  let y = 3.0;
  for (let i = 0; i < tiers; i++) { const r = 2.4 - i * (1.6 / tiers), roof = mesh(new THREE.ConeGeometry(r, 0.9, 4, 1, true), ijuk); roof.material = ijuk; roof.rotation.y = Math.PI / 4; roof.position.y = y; g.add(roof); const cap = mesh(new THREE.CylinderGeometry(r * 0.35, r * 0.35, 0.5, 8), wood); cap.position.y = y + 0.5; g.add(cap); y += (h - 3.5) / tiers; }
  const top = mesh(new THREE.SphereGeometry(0.2, 8, 6), MAT.color('#c9a24a', 0.3, 0.8)); top.position.y = y; g.add(top);
  return g;
}
/** cable-stayed bridge spanning x from −L/2 to L/2, deck at height dh. .build(k) grows the deck
 *  from both pylons (0 = pylons only, 1 = complete); .ghost(on) swaps to a glowing blueprint look. */
export function jembatan(L = 120, dh = 14, { pylonH = 42, approach = 40 } = {}) {
  const g = G(), solid = MAT.color('#d8d4cc', 0.7), steel = MAT.color('#e8e8ec', 0.3, 0.6);
  const ghostM = new THREE.MeshBasicMaterial({ color: '#8fd4ff', transparent: true, opacity: 0.55, depthWrite: false, fog: false }); // blueprint look, visible against a bright sky
  const parts = [], pylons = [], cables = [], segs = [];
  const add = (m, kind) => { g.add(m); parts.push([m, m.material]); return m; };
  const px = L * 0.28;
  for (const s of [-1, 1]) {                                                                                                                  // H-pylons
    for (const z of [-4, 4]) { const leg = add(new THREE.Mesh(new THREE.BoxGeometry(2, pylonH, 2), solid)); leg.position.set(s * px, pylonH / 2 - 12, z * (1 - 0.0)); leg.rotation.x = z > 0 ? -0.06 : 0.06; leg.castShadow = true; pylons.push(leg); }
    const beam = add(new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.6, 9), solid)); beam.position.set(s * px, dh - 1.2, 0); pylons.push(beam);
    const top = add(new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.6, 6), solid)); top.position.set(s * px, pylonH - 16, 0); pylons.push(top);
  }
  const NS = 40, segL = (L + approach * 2) / NS;
  for (let i = 0; i < NS; i++) { const x = -L / 2 - approach + (i + 0.5) * segL; const seg = add(new THREE.Mesh(new THREE.BoxGeometry(segL * 1.01, 1.4, 12), solid)); const yy = Math.abs(x) > L / 2 ? dh - (Math.abs(x) - L / 2) / approach * (dh - 1) : dh; seg.position.set(x, yy, 0); seg.castShadow = true; seg.userData.x = x; segs.push(seg);
    for (const z of [-6, 6]) { const rail = new THREE.Mesh(new THREE.BoxGeometry(segL, 0.6, 0.15), steel); rail.position.set(0, 1.0, z); seg.add(rail); } }
  for (const s of [-1, 1]) for (const z of [-4, 4]) for (let k = 1; k <= 7; k++) for (const dir of [-1, 1]) {                               // fan of stay cables
    const ax = s * px, ay = pylonH - 16.5 - k * 0.6, bx = ax + dir * k * (px * 0.12), by = dh + 0.6;
    const len = Math.hypot(bx - ax, by - ay), c = add(new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, len, 4), steel)); c.position.set((ax + bx) / 2, (ay + by) / 2, z); c.rotation.z = Math.atan2(bx - ax, ay - by); c.userData.x = bx; cables.push(c);
  }
  for (const s of [-1, 1]) for (let i = 0; i < 6; i++) { const x = s * (L / 2 + 5 + i * 7), p = add(new THREE.Mesh(new THREE.BoxGeometry(1.6, 30, 1.6), solid)); const yy = dh - (5 + i * 7) / approach * (dh - 1); p.position.set(x, yy - 15.7, 0); }  // approach piers
  g.userData.build = (k) => { for (const sg of segs) { const ax = Math.abs(sg.userData.x); const reach = k * (L / 2 + approach); const fromPylon = Math.abs(ax - px); sg.visible = k >= 1 || fromPylon <= reach * 0.55 || ax >= L / 2 + approach * (1 - k); } for (const c of cables) c.visible = k > 0.02 && Math.abs(Math.abs(c.userData.x) - px) <= k * (L / 2 + approach) * 0.55 + 1; };
  g.userData.ghost = (on, a = 0.55) => { ghostM.opacity = a; for (const [m, orig] of parts) { m.material = on ? ghostM : orig; m.castShadow = !on; m.children.forEach((ch) => { ch.material = on ? ghostM : steel; }); } };
  g.userData.build(1);
  return g;
}
/** big volcano with painted slopes (gradient cone, rocky noise) */
export function gunung(r = 160, h = 90, col = '#5f7f4a', seed = 1) {
  const geo = new THREE.ConeGeometry(r, h, 48, 12, true), p = geo.attributes.position, rr = rng(seed), cols = [];
  const cTop = new THREE.Color('#7a6a5a'), cMid = new THREE.Color(col), cLow = new THREE.Color(tint(col, -0.2));
  for (let i = 0; i < p.count; i++) { const y = p.getY(i) + h / 2, k = y / h, x = p.getX(i), z = p.getZ(i), a = Math.atan2(z, x); const n = Math.sin(a * 7 + seed) * 0.06 + Math.sin(a * 17 + seed * 3) * 0.03; const f = k > 0.97 ? 0.9 : 1 + n * (1 - k); p.setX(i, x * f); p.setZ(i, z * f); if (k > 0.96) p.setY(i, p.getY(i) - 3); const c = k > 0.72 ? cMid.clone().lerp(cTop, (k - 0.72) / 0.28) : cLow.clone().lerp(cMid, k / 0.72); cols.push(c.r, c.g, c.b); }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3)); geo.computeVertexNormals();
  const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, flatShading: false })); m.position.y = h / 2 - 2; m.receiveShadow = true;
  const g = G(); g.add(m); return g;
}
/** animated sea plane: w × d at y = 0; .tick(t, level) */
export function laut(w = 600, d = 600, segX = 120, segZ = 120, col = '#2a8098') {
  const geo = new THREE.PlaneGeometry(w, d, segX, segZ); geo.rotateX(-Math.PI / 2); const base = Float32Array.from(geo.attributes.position.array);
  const m = new THREE.Mesh(geo, new THREE.MeshPhysicalMaterial({ color: col, roughness: 0.12, metalness: 0.05, clearcoat: 0.6, envMapIntensity: 1.3 })); m.receiveShadow = true;
  m.userData.tick = (t, level = 0, amp = 1, flow = 0) => { const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const x = base[i * 3] + m.position.x, z = base[i * 3 + 2] + m.position.z; p.setY(i, level + amp * (0.12 * Math.sin(x * 0.12 + t * 1.1 + flow * t) + 0.08 * Math.sin(z * 0.21 - t * 1.5) + 0.15 * Math.sin((x + z) * 0.035 - t * 0.7))); } p.needsUpdate = true; geo.computeVertexNormals(); };
  return m;
}
/** checkpoint booth with a boom barrier (pos pemeriksaan) facing +z, road along x */
export function posJaga() {
  const g = G(); box(3, 2.6, 2.4, MAT.plaster('#e8e4d8', 1, 1), 0, 0, 0, g); box(3.6, 0.25, 3, MAT.color('#2f4a8a', 0.5), 0, 2.6, 0, g);
  box(2.2, 0.9, 0.05, MAT.color('#24364a', 0.1, 0.3), 0, 1.2, 1.21, g);
  const sign = canvasTex(256, 64, (c, W, H) => { c.fillStyle = '#2f4a8a'; c.fillRect(0, 0, W, H); c.fillStyle = '#fff'; c.font = 'bold 34px Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('PEMERIKSAAN', W / 2, H / 2); });
  const sp = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 0.85), new THREE.MeshStandardMaterial({ map: sign })); sp.position.set(0, 3.3, 1.2); g.add(sp); box(0.08, 0.9, 0.08, MAT.color('#5a5a60'), -1.4, 2.6, 1.2, g); box(0.08, 0.9, 0.08, MAT.color('#5a5a60'), 1.4, 2.6, 1.2, g);
  const arm = G(); arm.position.set(1.7, 1.0, 1.6); g.add(arm); for (let i = 0; i < 6; i++) box(1, 0.14, 0.14, MAT.color(i % 2 ? '#ffffff' : '#d8322a', 0.5), 0.5 + i, 0, 0, arm);
  g.userData.boom = (k) => { arm.rotation.z = k * 1.35; };
  return g;
}

// ===================================================================== set dressing (density)
/** stack of wooden crates */
export function krat(n = 5, seed = 1) { const g = G(), r = rng(seed); for (let i = 0; i < n; i++) { const s = 0.7 + r() * 0.3, x = (i % 3) * 0.95 - 0.95, y = Math.floor(i / 3) * 0.8, z = (r() - 0.5) * 0.2; const b = box(s, s * 0.8, s, MAT.wood(['#9a6a3a', '#b8864a', '#7a5232'][i % 3], 1, 1, 4), x, y, z, g); b.rotation.y = (r() - 0.5) * 0.3; } return g; }
/** pile of rice/feed sacks */
export function karung(n = 6, seed = 2) { const g = G(), r = rng(seed); for (let i = 0; i < n; i++) { const m = mesh(new THREE.CapsuleGeometry(0.28, 0.5, 4, 8), MAT.color(['#e8e0c8', '#d8c8a0', '#f2ecd8'][i % 3], 0.95)); m.rotation.z = Math.PI / 2; m.rotation.y = (r() - 0.5) * 0.6; m.scale.set(1, 1, 0.7); m.position.set((i % 3) * 0.75 - 0.75 + (r() - 0.5) * 0.1, 0.22 + Math.floor(i / 3) * 0.38, (r() - 0.5) * 0.3); g.add(m); } return g; }
/** oil drums */
export function drum(n = 3, seed = 3) { const g = G(); for (let i = 0; i < n; i++) cyl(0.3, 0.3, 0.9, MAT.color(['#2f6ab8', '#c8323a', '#2fa86a', '#e8c03a'][(i + seed) % 4], 0.5, 0.3), (i % 2) * 0.65, 0, Math.floor(i / 2) * 0.65, g, 14); return g; }
/** vendor umbrella stall (tenda) with a table of goods */
export function tenda(col = '#e8323a', col2 = '#f2f0e8', seed = 4) {
  const g = G(), r = rng(seed); cyl(0.04, 0.04, 2.4, MAT.color('#c8c8c8', 0.3, 0.7), 0, 0, 0, g, 6);
  const tx = (() => { const c = document.createElement('canvas'); c.width = 256; c.height = 64; const x = c.getContext('2d'); for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? col : col2; x.fillRect(i * 32, 0, 32, 64); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
  const um = mesh(new THREE.ConeGeometry(1.4, 0.6, 8, 1, true), new THREE.MeshStandardMaterial({ map: tx, side: THREE.DoubleSide, roughness: 0.7 })); um.position.y = 2.5; g.add(um);
  box(1.4, 0.06, 0.7, MAT.wood('#8a5a34', 1, 1, 4), 0.2, 0.8, 0.3, g); for (const x of [-0.4, 0.8]) for (const z of [0, 0.6]) box(0.05, 0.8, 0.05, MAT.color('#5a3a22'), x, 0, z, g);
  for (let i = 0; i < 6; i++) box(0.16, 0.12 + r() * 0.1, 0.12, MAT.color(['#e83a3a', '#f2c23a', '#3a8ae8', '#3ab86a', '#f2f2f2', '#e86a2a'][i], 0.5), -0.3 + i * 0.2, 0.86, 0.3 + (i % 2) * 0.2, g);
  return g;
}
/** street food cart (gerobak) */
export function gerobak(col = '#2f8ab8', label = 'BAKSO') {
  const g = G(); box(1.6, 0.9, 0.7, MAT.color(col, 0.5), 0, 0.45, 0, g); box(1.7, 0.06, 0.8, MAT.color('#e8e8ea', 0.3, 0.5), 0, 1.35, 0, g);
  for (const x of [-0.75, 0.75]) box(0.05, 0.6, 0.05, MAT.color('#c8c8c8', 0.3, 0.6), x, 1.35, 0.3, g); box(1.7, 0.08, 0.8, MAT.color('#f2f0e8', 0.6), 0, 1.95, 0, g);
  const c = document.createElement('canvas'); c.width = 256; c.height = 96; const x = c.getContext('2d'); x.fillStyle = '#f2f0e8'; x.fillRect(0, 0, 256, 96); x.fillStyle = '#c8323a'; x.font = 'bold 64px Arial'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(label, 128, 50); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const p = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.45), new THREE.MeshStandardMaterial({ map: t })); p.position.set(0, 0.55, 0.36); g.add(p);
  for (const z of [-0.36, 0.36]) { const w = cyl(0.25, 0.25, 0.06, MAT.color('#2a2a2e'), 0, 0, 0, g, 12); w.rotation.x = Math.PI / 2; w.position.set(-0.4, 0.25, z * 1.1); }
  cyl(0.15, 0.15, 0.3, MAT.color('#c8c8cc', 0.2, 0.8), 0.4, 1.0, 0, g, 12); // soup pot
  return g;
}
/** flag on a pole (merah putih by default), waves via .wave(t) */
export function bendera(h = 6, top = '#d8202a', bottom = '#f4f4f0') {
  const g = G(); cyl(0.04, 0.05, h, MAT.color('#d8d8d8', 0.3, 0.7), 0, 0, 0, g, 6);
  const c = document.createElement('canvas'); c.width = 128; c.height = 86; const x = c.getContext('2d'); x.fillStyle = top; x.fillRect(0, 0, 128, 43); x.fillStyle = bottom; x.fillRect(0, 43, 128, 43); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const geo = new THREE.PlaneGeometry(1.5, 1, 10, 2); geo.translate(0.75, 0, 0); const base = Float32Array.from(geo.attributes.position.array);
  const f = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: t, side: THREE.DoubleSide, roughness: 0.8 })); f.position.y = h - 0.55; f.castShadow = true; g.add(f);
  g.userData.wave = (tt) => { const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const xx = base[i * 3]; p.setZ(i, Math.sin(xx * 4 - tt * 6) * 0.12 * xx); } p.needsUpdate = true; geo.computeVertexNormals(); };
  return g;
}
/** bench */
export function bangku(len = 2) { const g = G(), wm = MAT.wood('#8a5a34', 1, 1, 4); box(len, 0.06, 0.4, wm, 0, 0.45, 0, g); box(len, 0.35, 0.05, wm, 0, 0.55, -0.2, g); for (const x of [-len / 2 + 0.1, len / 2 - 0.1]) box(0.06, 0.45, 0.4, MAT.color('#3a3a40', 0.5, 0.5), x, 0, 0, g); return g; }
/** ticket booth */
export function loket(text = 'LOKET TIKET') {
  const g = G(); box(3.2, 2.6, 2.2, MAT.plaster('#e8e4d8', 1, 1), 0, 0, 0, g); box(3.6, 0.25, 2.6, MAT.color('#2f6ab8', 0.5), 0, 2.6, 0, g);
  for (const x of [-0.8, 0.8]) box(1.1, 0.8, 0.05, MAT.color('#24364a', 0.1, 0.3), x, 1.1, 1.11, g);
  const c = document.createElement('canvas'); c.width = 256; c.height = 64; const x = c.getContext('2d'); x.fillStyle = '#2f6ab8'; x.fillRect(0, 0, 256, 64); x.fillStyle = '#fff'; x.font = 'bold 36px Arial'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(text, 128, 34); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const p = new THREE.Mesh(new THREE.PlaneGeometry(3, 0.7), new THREE.MeshStandardMaterial({ map: t })); p.position.set(0, 2.3, 1.12); g.add(p);
  return g;
}
/** small family shrine (penunggun karang) */
export function sanggah(seed = 1) { const g = G(); const b = mbox(1, 1.1, 1, MAT.brick(1, 1), 1); b.position.y = 0.55; g.add(b); box(0.7, 0.8, 0.7, MAT.wood('#6a4428', 1, 1, 3), 0, 1.1, 0, g); const roof = mesh(new THREE.ConeGeometry(0.75, 0.7, 4, 1, true), MAT.color('#2a2420', 0.95)); roof.rotation.y = Math.PI / 4; roof.position.y = 2.25; g.add(roof); const cloth = box(1.05, 0.25, 1.05, MAT.fabric('#f2e8a0', 'check', '#2a2420'), 0, 0.75, 0, g); return g; }
/** shoreline rocks */
export function batu(n = 6, seed = 5) { const g = G(), r = rng(seed); for (let i = 0; i < n; i++) { const m = mesh(new THREE.DodecahedronGeometry(0.4 + r() * 0.8, 0), MAT.color(['#6a665e', '#7a756a', '#5a564e'][i % 3], 0.95)); m.position.set((r() - 0.5) * 6, 0, (r() - 0.5) * 3); m.scale.y = 0.6 + r() * 0.3; m.rotation.set(r() * 3, r() * 3, 0); g.add(m); } return g; }
/** buoy */
export function pelampung(col = '#e8823a') { const g = G(); const b = mesh(new THREE.SphereGeometry(0.45, 12, 8), MAT.color(col, 0.5)); b.scale.y = 0.8; g.add(b); cyl(0.04, 0.04, 1.2, MAT.color('#3a3a40'), 0, 0.2, 0, g, 6); return g; }

// ===================================================================== stilt houses (rumah panggung)
const TEXP = {
  ijuk: () => texSet('ijuk', 512, (c, hg, w, h, r) => { c.fillStyle = '#2a221c'; c.fillRect(0, 0, w, h); for (let i = 0; i < 9000; i++) { const x = r() * w, y = r() * h; c.strokeStyle = ['#3a2e24', '#1e1814', '#4a3a2a', '#2e2620'][i % 4]; c.lineWidth = 1 + r() * 1.5; c.beginPath(); c.moveTo(x, y); c.lineTo(x + (r() - 0.5) * 3, y + 10 + r() * 14); c.stroke(); } for (let y = 0; y < h; y += 32) { c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(0, y, w, 5); hg.fillStyle = '#404040'; hg.fillRect(0, y, w, 6); } for (let i = 0; i < 6000; i++) { hg.fillStyle = ['#909090', '#b0b0b0'][i % 2]; hg.fillRect(r() * w, r() * h, 1, 8); } }, { normal: 2.5 }),
  seng: () => texSet('seng', 256, (c, hg, w, h, r) => { for (let x = 0; x < w; x++) { const k = 0.5 + 0.5 * Math.sin(x / w * Math.PI * 16); const v = 150 + k * 60; c.fillStyle = `rgb(${v},${v - 6},${v - 14})`; c.fillRect(x, 0, 1, h); hg.fillStyle = `rgb(${80 + k * 120},${80 + k * 120},${80 + k * 120})`; hg.fillRect(x, 0, 1, h); } for (let i = 0; i < 30; i++) { const x = r() * w, y = r() * h, s = 10 + r() * 40, g = c.createRadialGradient(x, y, 0, x, y, s); g.addColorStop(0, 'rgba(140,70,30,.45)'); g.addColorStop(1, 'rgba(140,70,30,0)'); c.fillStyle = g; c.fillRect(x - s, y - s, s * 2, s * 2); } }, { normal: 2.5 }),
  bilik: () => texSet('bilik2', 512, (c, hg, w, h, r) => { // lime-washed woven bamboo (kepang): thin diagonal strips, soft contrast
    c.fillStyle = '#e8e2d0'; c.fillRect(0, 0, w, h); const n = 64, s2 = w / n;
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const up = ((x + y) >> 1) % 2 === 0, v = 226 + Math.floor(r() * 18); c.fillStyle = `rgb(${v},${v - 5},${v - 16})`; c.fillRect(x * s2, y * s2, s2, s2); c.fillStyle = 'rgba(120,100,70,.18)'; if (up) c.fillRect(x * s2, y * s2, 1, s2); else c.fillRect(x * s2, y * s2, s2, 1);
      hg.fillStyle = up ? '#a0a0a0' : '#7a7a7a'; hg.fillRect(x * s2, y * s2, s2, s2); }
    for (let i = 0; i < 24; i++) { const x = r() * w, y = h * 0.65 + r() * h * 0.35, s3 = 20 + r() * 60, g = c.createRadialGradient(x, y, 0, x, y, s3); g.addColorStop(0, 'rgba(120,100,70,.22)'); g.addColorStop(1, 'rgba(120,100,70,0)'); c.fillStyle = g; c.fillRect(x - s3, y - s3, s3 * 2, s3 * 2); }
  }, { normal: 1.2 }),
};
const texMat = (set, ru, rv, extra = {}) => { const m = new THREE.MeshStandardMaterial({ map: set.map.clone(), normalMap: set.normalMap.clone(), roughness: 0.85, ...extra }); for (const t of [m.map, m.normalMap]) { t.needsUpdate = true; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(ru, rv); } return m; };
/**
 * rumah panggung, base (ground) at y = 0, front +z, ridge along x.
 * o.style: 'bugis' (tall posts, plank walls, steep seng roof + layered gable "timpalaja"), 'bajo' (posts in water,
 * weathered planks, seng/rumbia roof, deck), 'sunda' (short posts on stones, white bamboo bilik walls, thick ijuk roof
 * with crossed ridge ends). o: w, d, post (stilt height), wall (wood colour), seed, poles (bamboo carry-poles, Mappalette)
 */
export function rumahPanggung(o = {}) {
  const st = o.style || 'bugis', w = o.w || (st === 'sunda' ? 6 : 7), d = o.d || (st === 'sunda' ? 5 : 8), post = o.post ?? (st === 'sunda' ? 0.7 : st === 'bajo' ? 2.4 : 2.3), wh = st === 'sunda' ? 2.4 : 2.6, r = rng(o.seed || 1);
  const g = G(), woodC = o.wall || ['#8a5a34', '#7a4a2a', '#9a6a3a', '#6a4428'][Math.floor(r() * 4)];
  const wm = st === 'sunda' ? texMat(TEXP.bilik(), w / 2, wh / 2) : MAT.wood(st === 'bajo' ? tint(woodC, 0.12) : woodC, Math.max(1, Math.round(w / 2)), 1, 10), pm = MAT.wood(tint(woodC, -0.2), 1, 1, 3);
  // posts (+ stones for sunda), floor beams, floor
  const nx = Math.max(3, Math.round(w / 1.8)), nz = Math.max(3, Math.round(d / 2));
  for (let i = 0; i < nx; i++) for (let k = 0; k < nz; k++) { const x = -w / 2 + 0.2 + i * (w - 0.4) / (nx - 1), z = -d / 2 + 0.2 + k * (d - 0.4) / (nz - 1); box(0.2, post + 0.3, 0.2, pm, x, st === 'bajo' ? -2.2 : 0, z, g); if (st === 'sunda') box(0.38, 0.3, 0.38, MAT.color('#8a8478', 0.95), x, 0, z, g); }
  box(w + 0.3, 0.18, d + 0.3, MAT.wood(tint(woodC, -0.1), 3, 3, 8), 0, post, 0, g);
  // walls (box with plank texture) + windows + door
  const body = box(w, wh, d, wm, 0, post + 0.18, 0, g);
  const fz = d / 2 + 0.02, dark = MAT.color('#1e1a18', 1);
  for (const x of [-w * 0.3, w * 0.3]) { box(0.9, 0.9, 0.05, dark, x, post + 1.1, fz, g).castShadow = false; box(1.05, 0.1, 0.08, pm, x, post + 1.05, fz + 0.02, g); box(1.05, 0.1, 0.08, pm, x, post + 2.0, fz + 0.02, g); for (const s of [-1, 1]) { const sh = box(0.45, 0.9, 0.04, MAT.wood(tint(woodC, 0.15), 1, 1, 3), x + s * 0.7, post + 1.1, fz + 0.06, g); sh.rotation.y = s * 0.5; } }
  box(0.9, 1.9, 0.05, MAT.wood(tint(woodC, 0.05), 1, 1, 4), 0, post + 0.2, fz, g);
  if (st !== 'bajo') for (const s of [-1, 1]) for (const x of [-w * 0.32, w * 0.32]) box(0.9, 0.9, 0.05, dark, s * (w / 2 + 0.02), post + 1.1, x * d / w, g).rotation.y = Math.PI / 2;
  // roof: two slopes + gable fill + ridge
  const rise = st === 'sunda' ? 2.2 : st === 'bugis' ? 2.6 : 1.8, ov = st === 'sunda' ? 0.9 : 0.6, W2 = w + ov * 2, D2 = d / 2 + ov, L = Math.hypot(D2, rise * D2 / (d / 2)), ang = Math.atan2(rise, d / 2);
  const roofM = st === 'sunda' ? texMat(TEXP.ijuk(), W2 / 2.5, L / 2.5, { side: THREE.DoubleSide }) : st === 'bajo' && r() < 0.5 ? texMat(TEXP.ijuk(), W2 / 2.5, L / 2.5, { side: THREE.DoubleSide, color: '#c8a87a' }) : texMat(TEXP.seng(), W2 / 2, L / 2, { side: THREE.DoubleSide, metalness: 0.35, roughness: 0.5 });
  const thick = st === 'sunda' ? 0.35 : 0.06, ry0 = post + 0.18 + wh;
  for (const s of [-1, 1]) { const m = mesh(new THREE.BoxGeometry(W2, thick, L), roofM); m.rotation.x = s * ang; m.position.set(0, ry0 + rise - (rise * D2 / (d / 2)) / 2, s * D2 / 2); g.add(m); }
  const tri = new THREE.Shape(); tri.moveTo(-d / 2, 0); tri.lineTo(d / 2, 0); tri.lineTo(0, rise); tri.closePath();
  for (const s of [-1, 1]) { const m = mesh(new THREE.ShapeGeometry(tri), st === 'sunda' ? wm : MAT.wood(tint(woodC, 0.1), 2, 1, 8)); m.material.side = THREE.DoubleSide; m.rotation.y = s > 0 ? -Math.PI / 2 : Math.PI / 2; m.position.set(s * w / 2, ry0, 0); g.add(m); }
  if (st === 'bugis') for (let i = 0; i < 3; i++) { const t2 = new THREE.Shape(), k = 0.55 - i * 0.14; t2.moveTo(-d / 2 * k, 0); t2.lineTo(d / 2 * k, 0); t2.lineTo(0, rise * k); t2.closePath(); const m = mesh(new THREE.ShapeGeometry(t2), MAT.wood(i % 2 ? '#f2e8d0' : tint(woodC, -0.15))); m.material.side = THREE.DoubleSide; m.rotation.y = Math.PI / 2; m.position.set(w / 2 + 0.03 + i * 0.03, ry0 + rise * (0.2 + i * 0.12), 0); g.add(m); } // timpalaja tiers
  if (st === 'sunda') for (const s of [-1, 1]) { for (const t of [-1, 1]) { const cp = box(0.08, 1.4, 0.08, MAT.color('#2a221c'), s * (W2 / 2 - 0.1), ry0 + rise - 0.2, 0, g); cp.rotation.x = t * 0.55; } } // capit hurang
  const ridge = mesh(new THREE.BoxGeometry(W2, 0.18, 0.3), st === 'sunda' ? MAT.color('#1e1814') : MAT.color('#8a8478', 0.5, 0.4)); ridge.position.y = ry0 + rise + 0.05; g.add(ridge);
  // stairs (tangga) to the door / bajo deck
  if (st !== 'bajo') { const steps = Math.max(2, Math.round(post / 0.3)); for (let i = 0; i < steps; i++) box(1.0, 0.06, 0.32, pm, 0, post - (i + 1) * post / (steps + 0.2), fz + 0.3 + i * 0.3, g); for (const s of [-0.55, 0.55]) { const rl = box(0.08, 0.08, Math.hypot(post, steps * 0.3), pm, s, 0, 0, g); rl.position.set(s, post / 2, fz + 0.15 + steps * 0.15); rl.rotation.x = Math.atan2(steps * 0.3, post) - Math.PI / 2 + Math.PI / 2; rl.rotation.x = -Math.atan2(post, steps * 0.3); } }
  else { box(w + 0.5, 0.12, 2.6, MAT.wood(tint(woodC, 0.05), 3, 1, 10), 0, post, d / 2 + 1.3, g); for (const x of [-w / 2, w / 2]) cyl(0.08, 0.08, 4.8, pm, x, -2.2, d / 2 + 2.5, g, 6); for (let i = 0; i < 4; i++) box(w + 0.5, 0.06, 0.06, pm, 0, post + 0.9, d / 2 + 2.55, g); }
  // a few lived-in details: hanging laundry, pot, kerosene lamp, satellite/antenna for bugis
  const cl = box(1.0, 0.7, 0.02, MAT.fabric(['#c83a3a', '#3a6ab8', '#e8b84a'][Math.floor(r() * 3)], 'stripe', '#f2f0e8'), w * 0.25, post + 0.05 - 0.75, fz + 0.4, g); cl.castShadow = true;
  if (o.poles) { // Mappalette: long bamboo carry-poles lashed under the floor, sticking out both sides
    for (let k = 0; k < o.poles; k++) { const z = -d / 2 + 0.5 + k * (d - 1) / Math.max(1, o.poles - 1); const p = cyl(0.07, 0.07, w + 5, MAT.color('#c9a462', 0.6), 0, 0, 0, g, 8); p.rotation.z = Math.PI / 2; p.position.set(0, post - 0.6, z); }
    for (let k = 0; k < 2; k++) { const x = (k ? 1 : -1) * (w / 2 + 1.3); const p = cyl(0.07, 0.07, d + 3, MAT.color('#c9a462', 0.6), 0, 0, 0, g, 8); p.rotation.x = Math.PI / 2; p.position.set(x, post - 0.6, 0); }
  }
  g.userData = { post, w, d, top: ry0 + rise };
  return g;
}
