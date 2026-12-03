// src3d/gags.js — exaggerated 3D set pieces for brainrot-absurd episodes (spawn from a story with W.prop()).
// Every factory returns a THREE.Group, origin on the ground (or at the body centre for flyers); animated ones expose
// .userData.tick(t).
//   nyamuk({ shades, wolb, evil, veil, peci, scale })  cartoon Aedes mosquito: banded legs, flapping wings, big eyes
//   virus({ col })                                     spiky virus ball with a grumpy face (bobs)
//   kardus(label, sub)                                 big cardboard parcel with tape + shipping label
//   klub(sign)                                         club door: frame, neon-ish sign, red carpet, rope posts
//   pelaminan()                                        Javanese-style wedding stage: backdrop, janur, two chairs, cake
//   hpRaksasa(lines)                                   giant phone with a WhatsApp-style group chat on screen
//   telur(n, zonk)                                     tray of eggs (zonk = cracked grey)
import * as THREE from 'three';
import { MAT, box, cyl } from './kit.js';
import * as L5 from './lima.js';

const G = () => new THREE.Group();
const h1 = (n) => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
const ctex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };

export function nyamuk({ shades = false, wolb = false, evil = false, veil = false, peci = false } = {}) {
  const g = G(), dark = MAT.color('#26262e', 0.45, 0.1), white = MAT.color('#f4f4f0', 0.5), body = G(); g.add(body);
  const th = new THREE.Mesh(new THREE.SphereGeometry(0.22, 18, 14), dark); th.scale.set(1.1, 1, 1); body.add(th);
  const lyre = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.018, 6, 20, Math.PI * 1.2), white); lyre.rotation.set(-Math.PI / 2 + 0.3, 0, Math.PI * 0.9); lyre.position.set(0.02, 0.17, 0); body.add(lyre);
  const ab = new THREE.Mesh(new THREE.CapsuleGeometry(0.13, 0.55, 6, 14), wolb ? new THREE.MeshStandardMaterial({ color: '#2a2a34', emissive: '#ff5ab8', emissiveIntensity: 0.35, roughness: 0.4 }) : dark); ab.rotation.z = Math.PI / 2 + 0.25; ab.position.set(-0.5, -0.1, 0); body.add(ab);
  for (let i = 0; i < 5; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.13 - i * 0.008, 0.009, 6, 18), white); r.rotation.y = Math.PI / 2; r.rotation.x = 0.25; r.position.set(-0.32 - i * 0.12, -0.05 - i * 0.03, 0); body.add(r); }
  if (wolb) for (let i = 0; i < 9; i++) { const d = new THREE.Mesh(new THREE.SphereGeometry(0.025, 6, 4), MAT.glow('#ff8fd0', 3)); const ang = h1(i * 3) * Math.PI * 2; d.position.set(-0.35 - (i % 5) * 0.11, -0.1 + Math.cos(ang) * 0.13, Math.sin(ang) * 0.13); body.add(d); }
  const hd = new THREE.Mesh(new THREE.SphereGeometry(0.17, 16, 12), dark); hd.position.set(0.32, 0.04, 0); body.add(hd);
  for (const s of [-1, 1]) { const e = new THREE.Mesh(new THREE.SphereGeometry(0.095, 14, 10), MAT.color(evil ? '#ff3a3a' : '#ffffff', 0.3)); e.position.set(0.42, 0.1, s * 0.1); body.add(e); const p = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 8), MAT.color('#111', 0.3)); p.position.set(0.5, 0.1, s * 0.11); body.add(p); }
  if (shades) { const gm = MAT.color('#0a0a0e', 0.15, 0.6); for (const s of [-1, 1]) { const l = box(0.04, 0.12, 0.17, gm, 0.55, 0.04, s * 0.105, body); } box(0.03, 0.03, 0.06, gm, 0.555, 0.12, 0, body); }
  if (peci) { const pc = cyl(0.11, 0.11, 0.1, MAT.color('#1a1a1e', 0.5), 0.3, 0.13, 0, body, 16); }
  if (veil) { const v = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.5, 16, 1, true), new THREE.MeshStandardMaterial({ color: '#ffffff', transparent: true, opacity: 0.6, side: THREE.DoubleSide })); v.position.set(0.26, -0.02, 0); v.rotation.z = 0.5; body.add(v); const cr = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.015, 6, 14), MAT.color('#f2c84a', 0.3, 0.8)); cr.rotation.x = Math.PI / 2; cr.position.set(0.3, 0.16, 0); body.add(cr); }
  { const pv = G(); pv.position.set(0.46, -0.04, 0); pv.rotation.z = -Math.PI / 2 - 0.55; body.add(pv); const pb = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.013, 0.42, 6), dark); pb.position.y = 0.21; pv.add(pb); }
  for (const s of [-1, 1]) { const pv = G(); pv.position.set(0.4, 0.17, s * 0.05); pv.rotation.set(s * 0.45, 0, -0.55); body.add(pv); const an = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.008, 0.26, 5), dark); an.position.y = 0.13; pv.add(an); for (let q = 0; q < 5; q++) { const f = new THREE.Mesh(new THREE.CylinderGeometry(0.002, 0.002, 0.07, 3), dark); f.rotation.z = Math.PI / 2; f.position.y = 0.06 + q * 0.04; pv.add(f); } }
  const legs = [], seg = (parent, len, r0, r1, rx, rz, at) => { const pv = G(); pv.position.copy(at); pv.rotation.set(rx, 0, rz); parent.add(pv); const m = new THREE.Mesh(new THREE.CylinderGeometry(r1, r0, len, 6), dark); m.position.y = len / 2; m.castShadow = true; pv.add(m); return pv; };
  for (let i = 0; i < 6; i++) { const s = i < 3 ? -1 : 1, kk = i % 3, leg = G(); leg.position.set(0.12 - kk * 0.13, -0.14, s * 0.1); body.add(leg);
    const up = seg(leg, 0.4, 0.016, 0.012, s * 1.95, (kk - 1) * 0.5, new THREE.Vector3());
    const lo = seg(up, 0.6, 0.012, 0.007, s * 1.0, (kk - 1) * 0.2, new THREE.Vector3(0, 0.4, 0));
    for (let b = 0; b < 3; b++) { const bd = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.035, 6), white); bd.position.y = 0.14 + b * 0.16; lo.add(bd); } legs.push(leg); }
  const wings = []; const wm = new THREE.MeshStandardMaterial({ color: '#d8e8f4', transparent: true, opacity: 0.4, side: THREE.DoubleSide, roughness: 0.2, depthWrite: false });
  for (const s of [-1, 1]) { const w = G(); const pl = new THREE.Mesh(new THREE.CircleGeometry(0.5, 20), wm); pl.scale.set(1, 0.24, 1); pl.position.set(-0.48, 0, 0); pl.rotation.x = -Math.PI / 2; w.add(pl); w.position.set(0, 0.16, s * 0.1); body.add(w); wings.push([w, s]); }
  g.userData.tick = (t) => { const f = Math.sin(t * 70); wings.forEach(([w, s]) => { w.rotation.x = s * (0.25 + f * 0.35); w.rotation.y = -0.15; }); body.position.y = Math.sin(t * 2.4) * 0.06; legs.forEach((l, i) => { l.rotation.z = Math.sin(t * 3 + i) * 0.05; }); };
  return g;
}
export function virus({ col = '#e04050' } = {}) {
  const g = G(), b = G(); g.add(b); const sm = new THREE.MeshStandardMaterial({ color: col, roughness: 0.45, emissive: '#400010', emissiveIntensity: 0.2 });
  const s = new THREE.Mesh(new THREE.SphereGeometry(0.3, 20, 16), sm); b.add(s);
  for (let i = 0; i < 18; i++) { const phi = Math.acos(1 - 2 * (i + 0.5) / 18), th = Math.PI * (1 + Math.sqrt(5)) * i, d = new THREE.Vector3(Math.sin(phi) * Math.cos(th), Math.cos(phi), Math.sin(phi) * Math.sin(th));
    const sp = cyl(0.025, 0.035, 0.14, MAT.color('#a8283a', 0.5), 0, 0, 0, b, 6); sp.position.copy(d.clone().multiplyScalar(0.28)); sp.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d); const k = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 6), MAT.color('#ff9a9a', 0.5)); k.position.copy(d.clone().multiplyScalar(0.43)); b.add(k); }
  for (const z of [-0.09, 0.09]) { const e = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 8), MAT.color('#fff', 0.3)); e.position.set(0.25, 0.06, z); b.add(e); const p = new THREE.Mesh(new THREE.SphereGeometry(0.03, 8, 6), MAT.color('#111', 0.3)); p.position.set(0.3, 0.05, z); b.add(p); const br = box(0.02, 0.02, 0.09, MAT.color('#3a0a10', 0.5), 0.29, 0.13, z * 1.1, b); br.rotation.x = z > 0 ? 0.5 : -0.5; }
  g.userData.tick = (t) => { b.position.y = 0.45 + Math.abs(Math.sin(t * 3 + g.id)) * 0.18; b.rotation.y = Math.sin(t + g.id) * 0.3; };
  return g;
}
export function kardus(label = 'TELUR NYAMUK', sub = 'JANGAN DIBANTING') {
  const g = G(), cm = MAT.color('#c8965a', 0.85); const bx = box(1.6, 1.3, 1.3, cm, 0, 0, 0, g);
  const tape = MAT.color('#d8b47a', 0.4); box(1.62, 0.02, 0.2, tape, 0, 1.3, 0, g); box(0.2, 1.31, 1.32, tape, 0, 0, 0, g);
  const lt = ctex(512, 360, (c, W, H) => { c.fillStyle = '#f8f4ea'; c.fillRect(0, 0, W, H); c.fillStyle = '#c8202a'; c.fillRect(0, 0, W, 70); c.fillStyle = '#fff'; c.font = 'bold 44px Arial'; c.textAlign = 'center'; c.fillText('PAKET', W / 2, 50); c.fillStyle = '#1a1a20'; c.font = 'bold 58px Arial'; c.fillText(label, W / 2, 170); c.fillStyle = '#c8202a'; c.font = 'bold 36px Arial'; c.fillText('⚠ ' + sub, W / 2, 240); c.fillStyle = '#1a1a20'; for (let i = 0; i < 30; i++) c.fillRect(60 + i * 13, 280, i % 3 ? 5 : 9, 56); });
  const lb = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.64), new THREE.MeshStandardMaterial({ map: lt, roughness: 0.7 })); lb.position.set(0, 0.68, 0.656); g.add(lb);
  const lb2 = lb.clone(); lb2.rotation.y = Math.PI / 2; lb2.position.set(0.806, 0.68, 0); g.add(lb2);
  const flap = box(1.6, 0.03, 0.65, cm, 0, 1.3, -0.33, g); flap.rotation.x = -0.9; flap.position.set(0, 1.45, -0.9);
  return g;
}
export function klub(sign = 'KLUB BADAN NYAMUK') {
  const g = G(), fm = MAT.color('#2a2a30', 0.4, 0.4);
  box(0.3, 3.0, 0.3, fm, -1.2, 0, 0, g); box(0.3, 3.0, 0.3, fm, 1.2, 0, 0, g); box(2.7, 0.35, 0.3, fm, 0, 3.0, 0, g);
  const dr = box(2.1, 2.9, 0.08, MAT.color('#5a1a2a', 0.5), 0, 0, -0.1, g);
  const st = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.5), new THREE.MeshStandardMaterial({ map: L5.board(sign, { w: 768, h: 100, bg: '#1a0a20', fg: '#ff6ad0', font: 'bold 56px Arial' }), emissive: '#ff6ad0', emissiveIntensity: 0.35 })); st.position.set(0, 3.6, 0.16); g.add(st);
  const cp = box(1.6, 0.01, 5, MAT.color('#b81a2a', 0.8), 0, 0, 2.6, g);
  const posts = []; for (const [x, z] of [[-1.1, 1.0], [-1.1, 3.0], [1.1, 1.0], [1.1, 3.0]]) { cyl(0.05, 0.05, 1.0, MAT.color('#d8b048', 0.3, 0.8), x, 0, z, g, 10); const t = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 8), MAT.color('#d8b048', 0.3, 0.8)); t.position.set(x, 1.02, z); g.add(t); posts.push([x, z]); }
  for (const x of [-1.1, 1.1]) { const curve = new THREE.QuadraticBezierCurve3(new THREE.Vector3(x, 0.95, 1.0), new THREE.Vector3(x, 0.6, 2.0), new THREE.Vector3(x, 0.95, 3.0)); const r = new THREE.Mesh(new THREE.TubeGeometry(curve, 16, 0.03, 6), MAT.color('#c8102a', 0.5)); g.add(r); }
  return g;
}
export function pelaminan() {
  const g = G(), gold = MAT.color('#d8b048', 0.35, 0.7), cream = MAT.color('#f4ecd8', 0.6);
  box(5.2, 0.3, 2.4, MAT.color('#7a1a2a', 0.7), 0, 0, 0, g);
  const bk = box(5.2, 3.2, 0.15, cream, 0, 0.3, -1.1, g);
  for (let i = 0; i < 7; i++) { const p = box(0.18, 3.0, 0.2, gold, -2.4 + i * 0.8, 0.3, -1.0, g); }
  const arch = new THREE.Mesh(new THREE.TorusGeometry(1.5, 0.12, 8, 30, Math.PI), gold); arch.position.set(0, 2.6, -0.95); g.add(arch);
  for (let i = 0; i < 26; i++) { const a = i / 25 * Math.PI, f = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 6), MAT.color(['#ff6a8a', '#ffffff', '#ffd23f'][i % 3], 0.6)); f.position.set(Math.cos(a) * 1.5, 2.6 + Math.sin(a) * 1.5, -0.85); g.add(f); }
  for (const x of [-2.9, 2.9]) { cyl(0.05, 0.05, 3.4, MAT.wood('#8a6a3a', 1, 1, 2), x, 0, 1.0, g, 6); for (let k = 0; k < 6; k++) { const j = new THREE.Mesh(new THREE.TorusGeometry(0.35, 0.03, 4, 12, Math.PI), MAT.color('#c8d84a', 0.6)); j.position.set(x, 2.9 - k * 0.12, 1.0); j.rotation.set(0, k * 1.05, Math.PI); g.add(j); } }
  for (const x of [-0.75, 0.75]) { const ch = G(); box(0.7, 0.1, 0.6, gold, 0, 0.5, 0, ch); box(0.7, 1.1, 0.1, gold, 0, 0.5, -0.3, ch); ch.position.set(x, 0.3, -0.35); g.add(ch); }
  const ck = G(); cyl(0.38, 0.38, 0.3, MAT.color('#ffffff', 0.5), 0, 0, 0, ck, 20); cyl(0.28, 0.28, 0.26, MAT.color('#ffd8e4', 0.5), 0, 0.3, 0, ck, 20); cyl(0.18, 0.18, 0.22, MAT.color('#ffffff', 0.5), 0, 0.56, 0, ck, 20); ck.position.set(1.9, 0.3, 0.6); box(0.8, 0.7, 0.8, MAT.color('#f4f0e8', 0.6), 1.9, 0.3, 0.6, g); ck.position.y = 1.0; g.add(ck);
  return g;
}
export function hpRaksasa(lines = [['Tante Ros', 'NYAMUK REKAYASA GENETIK!!'], ['Om Budi', 'Sebarkan!!!'], ['Sepupu', 'Katanya bisa jadi zombie']]) {
  const g = G(); const bd = new THREE.Mesh(new THREE.BoxGeometry(1.5, 3.0, 0.16), MAT.color('#16161c', 0.3, 0.5)); bd.position.y = 1.5; bd.castShadow = true; g.add(bd);
  const tx = ctex(360, 720, (c, W, H) => { c.fillStyle = '#e8e2d4'; c.fillRect(0, 0, W, H); c.fillStyle = '#2fa86a'; c.fillRect(0, 0, W, 90); c.fillStyle = '#fff'; c.font = 'bold 30px Arial'; c.fillText('Grup Keluarga 🔥', 24, 58); lines.forEach(([who, m], i) => { const y = 130 + i * 170; c.fillStyle = '#fff'; c.beginPath(); c.roundRect(20, y, 320, 140, 18); c.fill(); c.fillStyle = '#2fa86a'; c.font = 'bold 22px Arial'; c.fillText(who, 40, y + 34); c.fillStyle = '#c8202a'; c.font = 'bold 28px Arial'; const words = m.split(' '); let line = '', yy = y + 74; for (const w of words) { if (c.measureText(line + w).width > 280) { c.fillText(line, 40, yy); line = ''; yy += 34; } line += w + ' '; } c.fillText(line, 40, yy); }); });
  const sc = new THREE.Mesh(new THREE.PlaneGeometry(1.36, 2.72), new THREE.MeshStandardMaterial({ map: tx, emissive: '#ffffff', emissiveMap: tx, emissiveIntensity: 0.5, roughness: 0.4 })); sc.position.set(0, 1.5, 0.081); g.add(sc);
  return g;
}
export function telur(n = 12, zonk = false) { const g = G(); box(0.9, 0.06, 0.7, MAT.color('#c8b48a', 0.9), 0, 0, 0, g); for (let i = 0; i < n; i++) { const e = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 8), MAT.color(zonk ? '#8a8a90' : '#f4ecd8', 0.6)); e.scale.y = 1.3; e.position.set(-0.33 + (i % 4) * 0.22, 0.13, -0.22 + Math.floor(i / 4) * 0.22); g.add(e); } return g; }
