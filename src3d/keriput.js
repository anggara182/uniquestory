// src3d/keriput.js — set pieces for "jari keriput kena air" (spawn from a story with W.prop(key, (L) => L.KR.tangan(), …)).
// Every factory returns a THREE.Group with its origin on the ground; animated ones expose .userData.tick(t) / setters.
//   tangan({ skin })            giant cartoon hand, fingers up (+y), palm facing +z, ~1 m tall at scale 1.
//                               .userData.mode(k, tread) : k = 0 smooth → 1 fully wrinkled fingertips; tread = 0..1 shows
//                               black rubber "tyre tread" sleeves on the fingertips. .userData.wave(a) bends the fingers.
//   bakCuci(seed)               big laundry basin: soapy water, foam, a heap of clothes, washboard, detergent box, bar soap
//   bengkel(text, sub)          roadside "TAMBAL BAN" stall: sign, tyre stack, red compressor, bench of tools, hanging tyres
//   ban(s)                      one tyre (torus with tread blocks)
//   kelereng(n, seed)           a tray of glass marbles (+ .userData.big: one giant marble mesh to place separately)
//   baskom(col)                 enamel basin with warm water + steam (tick)
//   kerupuk()                   a giant bowl of soup with a swelling kerupuk (.userData.swell(k))
//   kasur()                     inflatable air mattress (.userData.deflate(k): 0 full → 1 flat and creased)
//   jariPotong()                cut-away fingertip: translucent skin, red blood vessels (.userData.squeeze(k)) and folds
//   kali()                      a small river strip with stones, bamboo and reeds (for the "ancestors" beat)
//   papanSkor(a, b)             scoreboard on legs: KERIPUT vs MULUS
import * as THREE from 'three';
import { MAT, box, cyl } from './kit.js';
import * as P from './props.js';
import * as Q from './props2.js';

const G = () => new THREE.Group();
const h1 = (n) => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
const ctex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
const mesh = (geo, mat, parent) => { const m = new THREE.Mesh(geo, mat); m.castShadow = m.receiveShadow = true; if (parent) parent.add(m); return m; };
const signTex = (txt, sub, bg, fg) => ctex(512, sub ? 200 : 128, (c, W, H) => { c.fillStyle = bg; c.fillRect(0, 0, W, H); c.strokeStyle = fg; c.lineWidth = 8; c.strokeRect(8, 8, W - 16, H - 16); c.fillStyle = fg; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = 'bold 70px Arial'; c.fillText(txt, W / 2, sub ? 72 : H / 2 + 4); if (sub) { c.font = 'bold 44px Arial'; c.fillText(sub, W / 2, 150); } });

/** giant hand */
export function tangan({ skin = '#e8b48a' } = {}) {
  const g = G(), sm = new THREE.MeshStandardMaterial({ color: skin, roughness: 0.6 }), nail = MAT.color('#f4d8c8', 0.3);
  const rub = MAT.color('#1c1c20', 0.75), crease = MAT.color('#8a4a2e', 0.85);
  const palm = mesh(new THREE.SphereGeometry(0.3, 20, 14), sm, g); palm.scale.set(1.0, 1.15, 0.45); palm.position.y = 0.42;
  const wrist = mesh(new THREE.CylinderGeometry(0.2, 0.22, 0.4, 16), sm, g); wrist.position.y = 0.06;
  const fingers = [], wr = [], tr = [];
  const F = [[-0.2, 0.74, 0.07, 0.34, 0.2], [-0.07, 0.8, 0.075, 0.4, 0.06], [0.07, 0.79, 0.075, 0.38, -0.05], [0.2, 0.72, 0.068, 0.32, -0.18]];
  const mk = (x, y, r, len, tilt, rotZ = 0) => {
    const piv = G(); piv.position.set(x, y, 0); piv.rotation.z = tilt + rotZ; g.add(piv);
    const f = mesh(new THREE.CapsuleGeometry(r, len, 6, 14), sm, piv); f.position.y = len / 2 + r * 0.3;
    const nl = mesh(new THREE.SphereGeometry(r * 0.7, 10, 6), nail, piv); nl.scale.set(1, 1.2, 0.3); nl.position.set(0, len * 0.86 + r * 0.3, -r * 0.82);
    // wrinkles: thin rings on the top segment (front + back)
    const wg = G(); piv.add(wg); for (let i = 0; i < 8; i++) { const t = mesh(new THREE.TorusGeometry(r * 1.0, r * 0.13, 5, 20), crease, wg); t.rotation.x = Math.PI / 2 + (i % 2 ? 0.18 : -0.18); t.position.y = len * 0.45 + i * len * 0.075; t.rotation.y = (h1(i + x * 10) - 0.5) * 0.4; }
    wg.visible = false; wr.push(wg);
    // tyre sleeve on the fingertip
    const tg = G(); piv.add(tg); const sl = mesh(new THREE.CylinderGeometry(r * 1.12, r * 1.12, len * 0.42, 18, 1, true), rub, tg); sl.position.y = len * 0.7;
    for (let i = 0; i < 14; i++) for (let j = 0; j < 3; j++) { const a = (i / 14) * Math.PI * 2 + j * 0.22, b = mesh(new THREE.BoxGeometry(r * 0.32, len * 0.1, r * 0.16), rub, tg); b.position.set(Math.cos(a) * r * 1.16, len * 0.56 + j * len * 0.13, Math.sin(a) * r * 1.16); b.rotation.y = -a; b.rotation.z = j % 2 ? 0.5 : -0.5; }
    tg.visible = false; tr.push(tg); fingers.push(piv); return piv;
  };
  F.forEach(([x, y, r, len, tilt]) => mk(x, y, r, len, tilt));
  const th = mk(-0.3, 0.3, 0.08, 0.3, 0.95);   // thumb
  g.userData.mode = (k = 0, tread = 0) => { wr.forEach((w) => { w.visible = k > 0.05 && tread < 0.5; w.scale.setScalar(0.96 + 0.04 * k); }); tr.forEach((t) => { t.visible = tread > 0.02; t.scale.set(1, Math.min(1, tread * 1.2), 1); }); fingers.forEach((f) => { f.children[0].scale.set(1 - 0.05 * k, 1, 1 - 0.05 * k); }); };
  g.userData.wave = (a = 0) => { F.forEach((q, i) => { fingers[i].rotation.z = q[4] + Math.sin(a + i * 0.7) * 0.08; fingers[i].rotation.x = Math.max(0, Math.sin(a * 0.7 + i)) * 0.12; }); th.rotation.z = 0.95 + Math.sin(a) * 0.08; };
  return g;
}

/** big laundry basin */
export function bakCuci(seed = 1) {
  const g = G();
  const tub = mesh(new THREE.CylinderGeometry(0.62, 0.48, 0.42, 24, 1, true), new THREE.MeshStandardMaterial({ color: '#e8484a', roughness: 0.45, side: THREE.DoubleSide }), g); tub.position.y = 0.21;
  mesh(new THREE.TorusGeometry(0.62, 0.03, 6, 28), MAT.color('#d83a3c', 0.4), g).rotation.x = Math.PI / 2; g.children[g.children.length - 1].position.y = 0.42;
  const bot = mesh(new THREE.CircleGeometry(0.48, 20), MAT.color('#c83a3c', 0.5), g); bot.rotation.x = -Math.PI / 2; bot.position.y = 0.01;
  const water = mesh(new THREE.CircleGeometry(0.6, 24), new THREE.MeshPhysicalMaterial({ color: '#b8d8e8', roughness: 0.1, transmission: 0, clearcoat: 0.6 }), g); water.rotation.x = -Math.PI / 2; water.position.y = 0.36;
  const foam = MAT.color('#fbfbff', 0.35); for (let i = 0; i < 40; i++) { const a = h1(i * 3 + seed) * Math.PI * 2, r = Math.sqrt(h1(i * 7 + seed)) * 0.55; const b = mesh(new THREE.SphereGeometry(0.04 + h1(i * 11) * 0.06, 8, 6), foam, g); b.position.set(Math.cos(a) * r, 0.37 + h1(i * 5) * 0.03, Math.sin(a) * r); }
  for (let i = 0; i < 5; i++) { const c = mesh(new THREE.SphereGeometry(0.16, 10, 6), MAT.fabric(['#3a6ab8', '#e8c03a', '#f2f0e8', '#c83a6a', '#3a8a5a'][i], i % 2 ? 'check' : 'stripe', '#ffffff', 2, 2), g); c.scale.set(1.3, 0.35, 1); c.position.set(-0.25 + (i % 3) * 0.22, 0.4, -0.15 + Math.floor(i / 3) * 0.25); c.rotation.y = i; }
  // washboard leaning in, detergent box, soap bar, a small heap of clothes beside
  const wb = G(); box(0.34, 0.6, 0.03, MAT.wood('#c8a46a', 1, 1, 2), 0, 0, 0, wb); for (let i = 0; i < 9; i++) box(0.3, 0.015, 0.02, MAT.color('#a8844a', 0.6), 0, 0.12 + i * 0.045, 0.02, wb); wb.position.set(0.52, 0.02, -0.12); wb.rotation.set(-0.35, -0.5, 0.1); g.add(wb);
  const det = G(); box(0.22, 0.3, 0.1, new THREE.MeshStandardMaterial({ map: signTex('DETERJEN', 'WANGI', '#2a7ad8', '#ffffff'), roughness: 0.6 }), 0, 0, 0, det); det.position.set(0.8, 0.02, 0.3); det.rotation.y = -0.4; g.add(det);
  box(0.12, 0.05, 0.07, MAT.color('#f2a0c8', 0.5), -0.75, 0.02, 0.35, g);
  for (let i = 0; i < 6; i++) { const c = mesh(new THREE.SphereGeometry(0.16, 10, 6), MAT.fabric(['#e8823a', '#2a2a30', '#7a5aa8', '#f2f0e8', '#3a8ae8', '#c8323a'][i], 'stripe', '#ffffff', 2, 2), g); c.scale.set(1.4, 0.4, 1.1); c.position.set(-0.9 + (i % 3) * 0.16, 0.06 + Math.floor(i / 3) * 0.1, -0.3 + (i % 2) * 0.2); c.rotation.y = i * 1.3; }
  return g;
}

/** one tyre lying or standing */
export function ban(s = 1) {
  const g = G(), rub = MAT.color('#1e1e22', 0.8);
  const t = mesh(new THREE.TorusGeometry(0.28 * s, 0.1 * s, 10, 28), rub, g); t.position.y = 0.38 * s;
  const rim = mesh(new THREE.CylinderGeometry(0.17 * s, 0.17 * s, 0.1 * s, 18), MAT.color('#b8bcc4', 0.3, 0.7), g); rim.rotation.x = Math.PI / 2; rim.position.y = 0.38 * s;
  for (let i = 0; i < 24; i++) { const a = (i / 24) * Math.PI * 2, b = mesh(new THREE.BoxGeometry(0.06 * s, 0.05 * s, 0.16 * s), rub, g); b.position.set(Math.cos(a) * 0.38 * s, 0.38 * s + Math.sin(a) * 0.38 * s, 0); b.rotation.z = a; }
  return g;
}

/** roadside tyre-repair stall */
export function bengkel(text = 'TAMBAL BAN', sub = 'PAK DARTO 24 JAM') {
  const g = G();
  // tin roof on bamboo posts
  const pm = MAT.color('#b8925a', 0.8); for (const [x, z] of [[-1.3, -0.9], [1.3, -0.9], [-1.3, 0.9], [1.3, 0.9]]) cyl(0.05, 0.05, 2.4, pm, x, 0, z, g, 8);
  const roof = box(3.0, 0.05, 2.2, MAT.color('#8a9aa8', 0.5, 0.5), 0, 2.4, 0, g); roof.rotation.x = 0.08;
  const sg = mesh(new THREE.PlaneGeometry(2.4, 0.95), new THREE.MeshStandardMaterial({ map: signTex(text, sub, '#f2d24a', '#c8202a'), roughness: 0.6 }), g); sg.position.set(0, 2.05, 1.12);
  // tyre stack, standing tyres, compressor, bench, pump
  for (let i = 0; i < 5; i++) { const t = ban(0.9); t.rotation.x = Math.PI / 2; t.position.set(-0.85, 0.12 + i * 0.18, 0.2); g.add(t); }
  for (let i = 0; i < 3; i++) { const t = ban(0.85); t.position.set(0.6 + i * 0.22, 0, -0.6); t.rotation.y = 0.1 * i; g.add(t); }
  for (let i = 0; i < 2; i++) { const t = ban(0.6); t.position.set(-0.4 + i * 0.6, 1.55, -0.85); g.add(t); }
  const comp = G(); const tank = mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.7, 16), MAT.color('#d8282a', 0.35, 0.3), comp); tank.rotation.z = Math.PI / 2; tank.position.y = 0.3; box(0.3, 0.2, 0.25, MAT.color('#3a3a42', 0.5, 0.4), 0, 0.48, 0, comp);
  for (const x of [-0.25, 0.25]) mesh(new THREE.TorusGeometry(0.07, 0.025, 6, 12), MAT.color('#1e1e22'), comp).position.set(x, 0.08, 0.15);
  const hose = mesh(new THREE.TorusGeometry(0.22, 0.015, 6, 20), MAT.color('#2a6ab8', 0.5), comp); hose.position.set(0.1, 0.55, 0.15); comp.position.set(0.6, 0, 0.55); g.add(comp);
  box(1.0, 0.05, 0.45, MAT.wood('#7a4e2c', 1, 1, 3), -0.2, 0.7, -0.4, g); for (const [x, z] of [[-0.65, -0.55], [0.25, -0.55], [-0.65, -0.25], [0.25, -0.25]]) box(0.04, 0.7, 0.04, MAT.color('#5a3a22'), x, 0, z, g);
  for (let i = 0; i < 5; i++) box(0.12, 0.05 + h1(i) * 0.1, 0.06, MAT.color(['#c8323a', '#2a6ab8', '#e8c03a', '#3a3a42', '#2fa86a'][i], 0.4, 0.3), -0.6 + i * 0.18, 0.75, -0.4, g);
  const ember = cyl(0.17, 0.14, 0.28, MAT.color('#2a7ad8', 0.45), 1.05, 0, 0.6, g, 14);
  return g;
}

/** tray of marbles + one giant marble (userData.big) */
export function kelereng(n = 30, seed = 1) {
  const g = G(); box(0.7, 0.05, 0.5, MAT.wood('#b8925a', 1, 1, 3), 0, 0, 0, g); for (const [w, d, x, z] of [[0.7, 0.03, 0, 0.24], [0.7, 0.03, 0, -0.24], [0.03, 0.5, 0.34, 0], [0.03, 0.5, -0.34, 0]]) box(w, 0.08, d, MAT.wood('#a8824a', 1, 1, 2), x, 0.05, z, g);
  const cols = ['#e8323a', '#2a8ae8', '#f2d24a', '#2fa86a', '#e86ad0', '#f2823a'];
  for (let i = 0; i < n; i++) { const m = mesh(new THREE.SphereGeometry(0.035, 12, 8), new THREE.MeshPhysicalMaterial({ color: cols[i % 6], roughness: 0.05, clearcoat: 1, transmission: 0.3, thickness: 0.05 }), g); m.position.set((h1(i * 3 + seed) - 0.5) * 0.6, 0.09, (h1(i * 7 + seed) - 0.5) * 0.4); }
  return g;
}
export function marmer(col = '#2a8ae8') { const g = G(); const m = mesh(new THREE.SphereGeometry(0.5, 32, 20), new THREE.MeshPhysicalMaterial({ color: '#dff0ff', roughness: 0.03, clearcoat: 1, transmission: 0.55, thickness: 0.6, ior: 1.4 }), g); m.position.y = 0.5;
  const sw = mesh(new THREE.TorusGeometry(0.22, 0.07, 8, 24), MAT.color(col, 0.3), g); sw.position.y = 0.5; sw.rotation.set(0.6, 0.3, 0); const sw2 = mesh(new THREE.TorusGeometry(0.16, 0.05, 8, 24), MAT.color(col, 0.3), g); sw2.position.y = 0.5; sw2.rotation.set(-0.8, 1.2, 0); return g; }

/** enamel basin with warm water + steam */
export function baskom(col = '#f2f0ea') {
  const g = G(); const b = mesh(new THREE.CylinderGeometry(0.4, 0.26, 0.2, 24, 1, true), new THREE.MeshStandardMaterial({ color: col, roughness: 0.25, side: THREE.DoubleSide }), g); b.position.y = 0.1;
  const rim = mesh(new THREE.TorusGeometry(0.4, 0.02, 6, 28), MAT.color('#2a5ab8', 0.3), g); rim.rotation.x = Math.PI / 2; rim.position.y = 0.2;
  const w = mesh(new THREE.CircleGeometry(0.38, 24), new THREE.MeshPhysicalMaterial({ color: '#9ccfe0', roughness: 0.05, clearcoat: 1 }), g); w.rotation.x = -Math.PI / 2; w.position.y = 0.17;
  const steam = []; const sm = new THREE.MeshStandardMaterial({ color: '#ffffff', transparent: true, opacity: 0.25, depthWrite: false, roughness: 1 });
  for (let i = 0; i < 10; i++) { const s = mesh(new THREE.SphereGeometry(0.07, 8, 6), sm, g); s.castShadow = false; steam.push(s); }
  g.userData.tick = (t) => steam.forEach((s, i) => { const q = (t * 0.35 + i / 10) % 1; s.position.set(Math.sin(i * 2.1 + t) * 0.15, 0.2 + q * 0.7, Math.cos(i * 1.7) * 0.12); s.scale.setScalar(0.6 + q * 1.4); });
  return g;
}

/** giant soup bowl with a swelling kerupuk */
export function kerupuk() {
  const g = G(); const bowl = mesh(new THREE.SphereGeometry(0.6, 28, 14, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#f4f2ea', roughness: 0.3, side: THREE.DoubleSide }), g); bowl.position.y = 0.6;
  const band = mesh(new THREE.TorusGeometry(0.6, 0.02, 6, 30), MAT.color('#2a6ab8', 0.3), g); band.rotation.x = Math.PI / 2; band.position.y = 0.6;
  const soup = mesh(new THREE.CircleGeometry(0.56, 26), MAT.color('#e8a03a', 0.2), g); soup.rotation.x = -Math.PI / 2; soup.position.y = 0.5;
  const tex = ctex(256, 256, (c, W, H) => { c.fillStyle = '#f2e2b0'; c.fillRect(0, 0, W, H); for (let i = 0; i < 260; i++) { c.fillStyle = `rgba(200,150,80,${0.15 + h1(i) * 0.3})`; c.beginPath(); c.arc(h1(i * 3) * W, h1(i * 7) * H, 3 + h1(i * 11) * 9, 0, 7); c.fill(); } });
  const kr = mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.05, 28), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.8 }), g); kr.position.set(0.05, 0.55, 0); kr.rotation.z = 0.2;
  g.userData.swell = (k = 0) => { kr.scale.set(1 + k * 0.5, 1 + k * 3, 1 + k * 0.5); kr.position.y = 0.55 + k * 0.12; };
  return g;
}

/** inflatable air mattress */
export function kasur() {
  const g = G(), m = new THREE.MeshStandardMaterial({ color: '#2a8ae8', roughness: 0.35 }), tubes = [];
  for (let i = 0; i < 7; i++) { const t = mesh(new THREE.CapsuleGeometry(0.13, 1.6, 6, 14), m, g); t.rotation.z = Math.PI / 2; t.position.set(0, 0.13, -0.42 + i * 0.14); tubes.push(t); }
  const pil = mesh(new THREE.CapsuleGeometry(0.16, 0.7, 6, 12), MAT.color('#1a6ac8', 0.35), g); pil.rotation.x = Math.PI / 2; pil.rotation.z = Math.PI / 2; pil.position.set(-0.85, 0.2, 0); pil.rotation.set(0, Math.PI / 2, Math.PI / 2);
  g.userData.deflate = (k = 0) => { tubes.forEach((t, i) => { t.scale.set(1 - k * 0.3 + Math.sin(i * 2.3) * k * 0.08, 1, 1 - k * 0.15); t.scale.z = 1; t.scale.x = 1 - k * 0.65; t.position.y = 0.13 * (1 - k * 0.65); t.rotation.y = Math.sin(i * 1.7) * k * 0.08; }); pil.scale.set(1 - k * 0.6, 1, 1 - k * 0.6); pil.position.y = 0.2 * (1 - k * 0.5); };
  return g;
}

/** cut-away fingertip (big): translucent skin, red vessels that squeeze, skin folds that appear */
export function jariPotong() {
  const g = G();
  const skin = mesh(new THREE.CapsuleGeometry(0.42, 1.1, 10, 28), new THREE.MeshPhysicalMaterial({ color: '#f0b890', roughness: 0.5, transparent: true, opacity: 0.38, depthWrite: false, side: THREE.DoubleSide }), g); skin.position.y = 0.95; skin.castShadow = false;
  const vm = new THREE.MeshStandardMaterial({ color: '#d8202a', roughness: 0.35, emissive: '#600008', emissiveIntensity: 0.6 }), vm2 = new THREE.MeshStandardMaterial({ color: '#2a4ad8', roughness: 0.35, emissive: '#000a40', emissiveIntensity: 0.5 });
  const vessels = [];
  for (let k = 0; k < 4; k++) { const pts = []; for (let i = 0; i <= 20; i++) { const y = 0.1 + i * 0.085; pts.push(new THREE.Vector3(Math.sin(i * 0.5 + k * 1.6) * 0.16 + (k - 1.5) * 0.08, y, Math.cos(i * 0.4 + k) * 0.12)); }
    const v = mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.045, 8), k % 2 ? vm2 : vm, g); vessels.push(v); }
  const bone = mesh(new THREE.CapsuleGeometry(0.09, 0.7, 6, 10), MAT.color('#f4efe2', 0.5), g); bone.position.y = 0.8;
  const folds = G(); g.add(folds); const fm = MAT.color('#c8845a', 0.6);
  for (let i = 0; i < 7; i++) { const t = mesh(new THREE.TorusGeometry(0.43, 0.025, 5, 26), fm, folds); t.rotation.x = Math.PI / 2 + (i % 2 ? 0.12 : -0.12); t.position.y = 0.95 + i * 0.13; }
  g.userData.squeeze = (k = 0) => { vessels.forEach((v) => { v.scale.set(1 - k * 0.55, 1, 1 - k * 0.55); }); skin.scale.set(1 - k * 0.1, 1, 1 - k * 0.1); folds.visible = k > 0.35; folds.scale.set(1 - k * 0.1, 1, 1 - k * 0.1); };
  g.userData.squeeze(0);
  return g;
}

/** a small river strip with stones, bamboo and reeds (runs along z, centred on the origin) */
export function kali(len = 26) {
  const g = G();
  const bank = mesh(new THREE.PlaneGeometry(14, len), MAT.ground(4, 8), g); bank.rotation.x = -Math.PI / 2; bank.position.y = 0.01;
  const water = mesh(new THREE.PlaneGeometry(5.2, len), new THREE.MeshPhysicalMaterial({ color: '#3a7a7a', roughness: 0.08, clearcoat: 0.8 }), g); water.rotation.x = -Math.PI / 2; water.position.y = 0.05;
  for (let i = 0; i < 26; i++) { const s = mesh(new THREE.DodecahedronGeometry(0.2 + h1(i) * 0.45, 0), MAT.color(['#8a8a80', '#6a6a62', '#9a9488'][i % 3], 0.9), g); s.position.set((h1(i * 3) - 0.5) * 7, 0.05, (h1(i * 7) - 0.5) * len); s.scale.y = 0.6; s.rotation.y = i; }
  for (let i = 0; i < 18; i++) { const side = i % 2 ? 1 : -1; const b = cyl(0.04, 0.05, 3 + h1(i) * 3, MAT.color('#7a9a3a', 0.7), side * (3.6 + h1(i * 5) * 2.5), 0, (h1(i * 9) - 0.5) * len, g, 6); b.rotation.z = side * -0.15; }
  for (let i = 0; i < 8; i++) { const t = P.pisang(2.8 + h1(i) * 0.8, i); t.position.set((i % 2 ? 1 : -1) * (5.5 + h1(i * 2) * 1.2), 0, (h1(i * 4) - 0.5) * len); g.add(t); }
  const bt = Q.batu(6, 9); bt.position.set(-4.5, 0, -8); g.add(bt);
  return g;
}

/** scoreboard: KERIPUT vs MULUS */
export function papanSkor(a = 'KERIPUT', b = 'MULUS', va = '12% LEBIH CEPET', vb = '-', foot = 'INGGRIS · 2013') {
  const g = G(); const tex = ctex(512, 300, (c, W, H) => { c.fillStyle = '#16202a'; c.fillRect(0, 0, W, H); c.strokeStyle = '#f2d24a'; c.lineWidth = 8; c.strokeRect(6, 6, W - 12, H - 12); c.textAlign = 'center'; c.fillStyle = '#f2d24a'; c.font = 'bold 40px Arial'; c.fillText('KELERENG BASAH', W / 2, 54);
    c.fillStyle = '#7ae582'; c.font = 'bold 50px Arial'; c.fillText(a, W / 4, 130); c.fillStyle = '#ff6a6a'; c.fillText(b, W * 3 / 4, 130); c.fillStyle = '#ffffff'; c.font = 'bold 34px Arial'; c.fillText(va, W / 4, 200); c.fillText(vb, W * 3 / 4, 200); c.fillStyle = '#f2d24a'; c.font = 'bold 30px Arial'; c.fillText(foot, W / 2, 268); });
  const s = mesh(new THREE.PlaneGeometry(2.4, 1.4), new THREE.MeshStandardMaterial({ map: tex, emissive: '#ffffff', emissiveMap: tex, emissiveIntensity: 0.35, roughness: 0.5 }), g); s.position.y = 2.0;
  box(2.5, 1.5, 0.08, MAT.color('#2a2a30', 0.5), 0, 1.25, -0.05, g); for (const x of [-1.0, 1.0]) box(0.08, 1.3, 0.08, MAT.color('#5a5a62', 0.4, 0.5), x, 0, -0.05, g);
  return g;
}
