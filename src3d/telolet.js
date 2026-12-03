// src3d/telolet.js — set pieces for "Om Telolet Om" (spawn from a story with W.prop(key, (L) => L.T.bus(), …)).
// Every factory returns a THREE.Group with its origin on the ground; animated ones expose .userData.tick(t).
//   bus({ body, s1, s2, name, seed })   Indonesian intercity bus along x (front at +x): livery, big windscreen, "rabbit-ear"
//                                       mirrors, roof AC, a cluster of chrome telolet trumpets on the roof.
//                                       .userData.horn = local point of the trumpets; .userData.wheels spin with .roll(dist)
//   notes({ n, col })                   music notes (♪ ♫) bursting up from the origin; tick(t), .userData.on = 0..1
//   panggung(text)                      festival DJ stage: deck, truss, LED wall (text), speaker stacks, decks, lasers (tick)
//   omelet(s)                           giant frying pan with an omelette
//   gerbangTol()                        toll gate: canopy, booths, barrier arms, "GERBANG TOL" + no-pedestrian signs
//   papanUji()                          bus inspection bay sign ("UJI BERKALA KENDARAAN") + a ramp
//   trend(tag)                          giant phone showing a worldwide trending list with the tag on top
//   kertasRaksasa(text)                 a huge hand-written paper sign on two bamboo poles
//   ayamKertas(text, col)               a chicken proudly holding up its own little paper sign (tick: hops + pecks)
import * as THREE from 'three';
import { MAT, box, cyl } from './kit.js';
import * as L5 from './lima.js';
import * as P from './props.js';

const G = () => new THREE.Group();
const h1 = (n) => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
const ctex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
const std = (map, o = {}) => new THREE.MeshStandardMaterial({ map, roughness: 0.35, metalness: 0.1, ...o });

export function bus({ body = '#f4f4f0', s1 = '#e8323a', s2 = '#f2b632', name = 'SINAR JAYA PANTURA', seed = 1 } = {}) {
  const g = G(), L = 11.6, Wd = 2.5, Hh = 3.05, y0 = 0.42;
  const side = (flip) => ctex(1024, 270, (c, W, H) => {
    const X = (x, w = 0) => flip ? W - x - w : x;   // -z face: u = 0 sits at the bus front (+x), so mirror the layout, not the text
    c.fillStyle = body; c.fillRect(0, 0, W, H);
    // livery swooshes
    const sw = (col, y, a) => { c.fillStyle = col; c.beginPath(); c.moveTo(X(0), y); c.bezierCurveTo(X(W * 0.35), y - a, X(W * 0.6), y + a * 1.4, X(W), y - a * 0.4); c.lineTo(X(W), y - a * 0.4 + 26); c.bezierCurveTo(X(W * 0.6), y + a * 1.4 + 26, X(W * 0.35), y - a + 26, X(0), y + 26); c.closePath(); c.fill(); };
    sw(s1, 190, 40); sw(s2, 222, 34); sw(s1, 56, -18);
    // window band (front at the right of the texture = +x)
    c.fillStyle = '#1c2a3a'; c.fillRect(X(30, W - 170), 78, W - 170, 82); const gg = c.createLinearGradient(0, 78, 0, 160); gg.addColorStop(0, 'rgba(160,200,230,.35)'); gg.addColorStop(1, 'rgba(160,200,230,0)'); c.fillStyle = gg; c.fillRect(X(30, W - 170), 78, W - 170, 82);
    c.fillStyle = body; for (let x = 30; x < W - 140; x += 118) c.fillRect(X(x, 8), 78, 8, 82);
    c.fillStyle = '#1c2a3a'; c.fillRect(X(W - 128, 88), 70, 88, 170); c.fillStyle = body; c.fillRect(X(W - 86, 4), 70, 4, 170);   // door
    c.fillStyle = '#2a2a30'; c.font = 'italic 900 40px Arial'; c.textAlign = 'center'; c.fillText(name, X(W * 0.42), 210);
    c.fillStyle = s1; c.font = 'bold 22px Arial'; c.fillText('PATAS · AC · TOILET · TELOLET', X(W * 0.42), 248);
  });
  const front = ctex(256, 300, (c, W, H) => { c.fillStyle = body; c.fillRect(0, 0, W, H); c.fillStyle = '#1c2a3a'; c.fillRect(12, 18, W - 24, 150); const gg = c.createLinearGradient(0, 18, W, 168); gg.addColorStop(0, 'rgba(200,230,255,.45)'); gg.addColorStop(0.5, 'rgba(200,230,255,0)'); c.fillStyle = gg; c.fillRect(12, 18, W - 24, 150);
    c.fillStyle = '#111'; c.fillRect(12, 18, W - 24, 22); c.fillStyle = '#ff9a2a'; c.font = 'bold 18px Arial'; c.textAlign = 'center'; c.fillText('JEPARA – JAKARTA', W / 2, 35);
    c.fillStyle = s1; c.fillRect(0, 176, W, 22); c.fillStyle = '#2a2a30'; c.fillRect(70, 214, 116, 44); c.fillStyle = '#8a8a90'; for (let i = 0; i < 5; i++) c.fillRect(76, 220 + i * 8, 104, 3);
    for (const x of [34, W - 34]) { c.fillStyle = '#fffbe0'; c.beginPath(); c.ellipse(x, 236, 24, 14, 0, 0, Math.PI * 2); c.fill(); c.strokeStyle = '#555'; c.lineWidth = 3; c.stroke(); }
    c.fillStyle = '#f2f2f2'; c.fillRect(88, 268, 80, 22); c.fillStyle = '#111'; c.font = 'bold 15px Arial'; c.fillText('K 7 TLT', W / 2, 284); });
  const back = ctex(256, 300, (c, W, H) => { c.fillStyle = body; c.fillRect(0, 0, W, H); c.fillStyle = '#1c2a3a'; c.fillRect(20, 30, W - 40, 90); c.fillStyle = s1; c.fillRect(0, 150, W, 26); c.fillStyle = '#c8202a'; for (const x of [22, W - 46]) c.fillRect(x, 200, 24, 50); c.fillStyle = '#2a2a30'; c.font = 'italic bold 22px Arial'; c.textAlign = 'center'; c.fillText('Om Telolet Om', W / 2, 225); });
  const sm = std(side(false)), sm2 = std(side(true)), top = MAT.color(body, 0.5), bot = MAT.color('#2a2a30', 0.8);
  const bd = new THREE.Mesh(new THREE.BoxGeometry(L, Hh, Wd), [std(front), std(back), top, bot, sm, sm2]); bd.position.y = y0 + Hh / 2; bd.castShadow = true; bd.receiveShadow = true; g.add(bd);
  box(L - 0.2, 0.16, Wd + 0.04, MAT.color('#2a2a30', 0.6), 0, y0 - 0.06, 0, g);   // skirt
  const wheels = []; for (const x of [L / 2 - 2.0, -L / 2 + 2.6, -L / 2 + 3.9]) for (const z of [-1, 1]) { const w = G(); const t = cyl(0.5, 0.5, 0.34, MAT.color('#18181c', 0.8), 0, -0.17, 0, w, 18); const hb = cyl(0.26, 0.26, 0.36, MAT.color('#c8ccd2', 0.3, 0.8), 0, -0.18, 0, w, 12); w.rotation.x = Math.PI / 2; w.position.set(x, 0.5, z * (Wd / 2 - 0.12)); g.add(w); wheels.push(w); }
  // roof: AC pod + telolet trumpets (front) + rabbit-ear mirrors
  box(3.2, 0.3, 1.7, MAT.color('#e8e8e4', 0.5), -1.2, y0 + Hh, 0, g);
  const chrome = MAT.color('#e4e8ee', 0.15, 1.0), hornG = G(); hornG.position.set(L / 2 - 1.2, y0 + Hh + 0.08, 0); g.add(hornG);
  for (let i = 0; i < 5; i++) { const len = 0.55 + i * 0.12, z = -0.5 + i * 0.25; const tube = cyl(0.04, 0.04, len, chrome, 0, 0, 0, hornG, 8); tube.rotation.z = -Math.PI / 2; tube.position.set(len / 2 - 0.3, 0.12 + (i % 2) * 0.1, z); const bell = cyl(0.05, 0.14, 0.22, chrome, 0, 0, 0, hornG, 14); bell.rotation.z = -Math.PI / 2; bell.position.set(len - 0.2, 0.12 + (i % 2) * 0.1, z); }
  box(0.4, 0.12, 1.4, MAT.color('#2a2a30', 0.5), -0.3, 0, 0, hornG);
  for (const z of [-1, 1]) { const arm = G(); const a1 = cyl(0.025, 0.025, 1.0, MAT.color('#2a2a30', 0.4), 0, 0, 0, arm, 6); a1.rotation.z = -0.9; a1.position.set(0.38, 0.3, 0); const m = box(0.06, 0.38, 0.22, MAT.color('#2a2a30', 0.4), 0.8, 0.45, 0, arm); arm.position.set(L / 2, y0 + Hh - 0.35, z * (Wd / 2 + 0.05)); arm.rotation.y = z * 0.35; g.add(arm); }
  g.userData.horn = new THREE.Vector3(L / 2 - 0.6, y0 + Hh + 0.3, 0); g.userData.L = L;
  g.userData.roll = (dist) => { for (const w of wheels) w.rotation.y = -dist / 0.5; };
  return g;
}
const noteTex = ['♪', '♫', '♬'].map((s, i) => ctex(128, 128, (c, W, H) => { c.font = 'bold 104px "DejaVu Sans", Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineWidth = 10; c.strokeStyle = '#1a1a22'; c.strokeText(s, W / 2, H / 2 + 6); c.fillStyle = ['#ffd23f', '#ff6ad0', '#5ec8ff'][i]; c.fillText(s, W / 2, H / 2 + 6); }));
export function notes({ n = 18, spread = 1.4, rise = 3.2, size = 0.55 } = {}) {
  const g = G(), sp = []; for (let i = 0; i < n; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: noteTex[i % 3], transparent: true, depthWrite: false })); s.renderOrder = 5; g.add(s); sp.push(s); }
  g.userData.on = 1;
  g.userData.tick = (t) => { const on = g.userData.on; sp.forEach((s, i) => { const q = (t * 0.7 + h1(i * 3.3)) % 1, a = h1(i * 7.1) * Math.PI * 2; s.position.set(Math.cos(a) * spread * q + Math.sin(t * 3 + i) * 0.15, q * rise, Math.sin(a) * spread * q * 0.6); const k = size * (0.6 + q * 0.7) * on; s.scale.set(k, k, k); s.material.opacity = on * Math.min(1, q * 6) * (1 - q * q); s.material.rotation = Math.sin(t * 4 + i) * 0.3; s.visible = on > 0.01; }); };
  return g;
}
export function panggung(text = 'OM TELOLET OM') {
  const g = G(), dk = MAT.color('#1a1a20', 0.5, 0.3), truss = MAT.color('#b8bcc4', 0.3, 0.8);
  box(14, 1.4, 7, dk, 0, 0, 0, g);
  for (const x of [-7, 7]) for (const z of [-3.2, 3.2]) cyl(0.12, 0.12, 9, truss, x, 1.4, z, g, 8);
  for (const z of [-3.2, 3.2]) { const b = cyl(0.12, 0.12, 14, truss, 0, 10.4, z, g, 8); b.rotation.z = Math.PI / 2; }
  const scr = ctex(1024, 512, (c, W, H) => { const gg = c.createLinearGradient(0, 0, W, H); gg.addColorStop(0, '#3a0a6a'); gg.addColorStop(1, '#0a2a6a'); c.fillStyle = gg; c.fillRect(0, 0, W, H); c.fillStyle = 'rgba(255,255,255,.06)'; for (let x = 0; x < W; x += 8) c.fillRect(x, 0, 2, H); c.font = '900 120px Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.shadowColor = '#ff6ad0'; c.shadowBlur = 40; c.fillStyle = '#fff'; c.fillText(text, W / 2, H / 2 - 30); c.font = 'bold 44px Arial'; c.shadowBlur = 0; c.fillStyle = '#ffd23f'; c.fillText('SECRET HEADLINER', W / 2, H / 2 + 90); });
  const led = new THREE.Mesh(new THREE.PlaneGeometry(10, 5), new THREE.MeshStandardMaterial({ map: scr, emissive: '#ffffff', emissiveMap: scr, emissiveIntensity: 1.1 })); led.position.set(0, 5.2, -3.0); g.add(led);
  for (const x of [-5.6, 5.6]) for (let k = 0; k < 3; k++) { const sp = box(1.3, 1.1, 1.0, MAT.color('#141418', 0.6), x, 1.4 + k * 1.12, -2.2, g); const cone = new THREE.Mesh(new THREE.CircleGeometry(0.4, 16), MAT.color('#3a3a44', 0.3, 0.5)); cone.position.set(x, 1.95 + k * 1.12, -1.69); g.add(cone); }
  const booth = G(); box(3.0, 1.1, 1.0, MAT.color('#f4f4f0', 0.4), 0, 0, 0, booth); box(3.1, 0.06, 1.1, MAT.color('#2a2a30', 0.4), 0, 1.1, 0, booth); for (const x of [-0.9, 0.9]) cyl(0.34, 0.34, 0.04, MAT.color('#111', 0.3), x, 1.16, 0, booth, 20); box(0.7, 0.05, 0.5, MAT.color('#2a2a30', 0.3), 0, 1.16, 0, booth);
  const bt = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.6), new THREE.MeshStandardMaterial({ map: L5.board('♪ TELOLET ♪', { w: 512, h: 120, bg: '#ff3a8a', fg: '#ffffff', font: 'bold 64px Arial', border: false }), emissive: '#ff3a8a', emissiveIntensity: 0.3 })); bt.position.set(0, 0.55, 0.51); booth.add(bt); booth.position.set(0, 1.4, -0.4); g.add(booth);
  const lasers = []; const lm = (c) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending });
  for (let i = 0; i < 8; i++) { const l = G(); const b = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.06, 30, 6, 1, true), lm(['#ff3ad0', '#3ad0ff', '#7aff6a', '#ffd23f'][i % 4])); b.position.y = 15; l.add(b); l.position.set(-6 + i * 1.7, 10.2, -3.0); g.add(l); lasers.push(l); }
  const heads = []; for (let i = 0; i < 6; i++) { const hd = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), MAT.glow(['#ff6ad0', '#5ec8ff', '#ffd23f'][i % 3], 4)); hd.position.set(-5 + i * 2, 10.0, 3.2); g.add(hd); heads.push(hd); }
  g.userData.tick = (t) => { lasers.forEach((l, i) => { l.rotation.z = Math.sin(t * 1.3 + i) * 0.9; l.rotation.x = 0.9 + Math.sin(t * 0.9 + i * 2) * 0.4; }); heads.forEach((h, i) => { h.material.emissiveIntensity = 2 + 3 * Math.abs(Math.sin(t * 4 + i)); }); };
  return g;
}
export function omelet(s = 1) {
  const g = G(); const pan = cyl(1.0, 0.85, 0.18, MAT.color('#26262c', 0.35, 0.6), 0, 0, 0, g, 28); const h = box(1.7, 0.1, 0.18, MAT.color('#3a2a1e', 0.7), 1.75, 0.08, 0, g);
  const egg = new THREE.Mesh(new THREE.SphereGeometry(0.88, 24, 12), MAT.color('#ffd84a', 0.5)); egg.scale.set(1, 0.09, 1); egg.position.y = 0.2; g.add(egg);
  for (let i = 0; i < 7; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.1 + h1(i) * 0.06, 8, 6), MAT.color(['#3a8a3a', '#e8402a'][i % 2], 0.6)); b.scale.y = 0.4; b.position.set((h1(i * 3) - 0.5) * 1.2, 0.25, (h1(i * 5) - 0.5) * 1.2); g.add(b); }
  g.scale.setScalar(s); return g;
}
export function gerbangTol() {
  const g = G(), con = MAT.plaster('#e8e4da', 4, 1), gr = MAT.color('#2a8a4a', 0.5);
  box(22, 0.7, 7, MAT.color('#f2f0e8', 0.4), 0, 6.0, 0, g); box(22.2, 0.3, 7.2, gr, 0, 6.7, 0, g);
  for (const x of [-9, -3, 3, 9]) { box(1.4, 2.6, 2.4, con, x, 0, 0, g); box(1.5, 0.12, 2.5, gr, x, 2.6, 0, g); const w = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.8), MAT.color('#3a4a5a', 0.15, 0.3)); w.position.set(x, 1.6, 1.21); g.add(w); cyl(0.2, 0.2, 3.4, con, x, 2.6, 0, g, 10);
    const arm = box(2.6, 0.12, 0.12, MAT.color('#e8323a', 0.5), x + 2.0, 1.0, 1.4, g); for (let k = 0; k < 4; k++) box(0.3, 0.13, 0.13, MAT.color('#f4f4f0', 0.5), x + 1.0 + k * 0.65, 1.0, 1.4, g); }
  const sg = new THREE.Mesh(new THREE.PlaneGeometry(9, 0.9), new THREE.MeshStandardMaterial({ map: L5.board('GERBANG TOL', { w: 768, h: 90, bg: '#2a8a4a', fg: '#ffffff', font: 'bold 64px Arial', border: false }) })); sg.position.set(0, 6.35, 3.61); g.add(sg);
  const no = G(); cyl(0.04, 0.04, 2.0, MAT.color('#c8ccd2', 0.3, 0.6), 0, 0, 0, no, 8); const dsk = new THREE.Mesh(new THREE.CircleGeometry(0.42, 24), new THREE.MeshStandardMaterial({ map: ctex(128, 128, (c, W, H) => { c.fillStyle = '#fff'; c.beginPath(); c.arc(64, 64, 62, 0, 7); c.fill(); c.lineWidth = 14; c.strokeStyle = '#d82a2a'; c.stroke(); c.fillStyle = '#111'; c.beginPath(); c.arc(64, 34, 10, 0, 7); c.fill(); c.fillRect(57, 46, 14, 34); c.fillRect(50, 80, 10, 26); c.fillRect(68, 80, 10, 26); c.strokeStyle = '#d82a2a'; c.lineWidth = 12; c.beginPath(); c.moveTo(22, 22); c.lineTo(106, 106); c.stroke(); }) })); dsk.position.set(0, 2.1, 0.03); no.add(dsk); no.position.set(-12.5, 0, 4); g.add(no);
  return g;
}
export function papanUji() {
  const g = G(); const sg = new THREE.Mesh(new THREE.PlaneGeometry(7, 1.0), new THREE.MeshStandardMaterial({ map: L5.board('UJI BERKALA KENDARAAN', { w: 1024, h: 140, bg: '#1a4a8a', fg: '#ffffff', font: 'bold 72px Arial', border: false }) }));
  sg.position.set(0, 4.6, 0); g.add(sg); for (const x of [-3.3, 3.3]) box(0.2, 5.0, 0.2, MAT.color('#c8ccd2', 0.3, 0.6), x, 0, -0.1, g);
  box(14, 0.12, 3.6, MAT.color('#e8c83a', 0.6), 0, 0, 3.2, g); for (let i = 0; i < 7; i++) box(0.5, 0.13, 3.6, MAT.color('#2a2a30', 0.6), -6 + i * 2, 0, 3.2, g);
  return g;
}
export function trend(tag = '#OmTeloletOm') {
  const g = G(); const bd = new THREE.Mesh(new THREE.BoxGeometry(1.6, 3.1, 0.16), MAT.color('#16161c', 0.3, 0.5)); bd.position.y = 1.55; bd.castShadow = true; g.add(bd);
  const tx = ctex(360, 700, (c, W, H) => { c.fillStyle = '#0f1419'; c.fillRect(0, 0, W, H); c.fillStyle = '#fff'; c.font = 'bold 30px Arial'; c.fillText('Trending', 24, 60); c.fillStyle = '#8899a6'; c.font = '22px Arial'; c.fillText('Worldwide', 24, 92);
    c.fillStyle = '#1d2a36'; c.fillRect(12, 116, W - 24, 120); c.fillStyle = '#8899a6'; c.font = '20px Arial'; c.fillText('Trending', 28, 148); c.fillStyle = '#fff'; c.font = 'bold 36px Arial'; c.fillText(tag, 28, 192); c.fillStyle = '#1da1f2'; c.fillText('🔥', W - 70, 192);
    for (let i = 0; i < 4; i++) { const y = 268 + i * 104; c.fillStyle = '#3a4650'; c.fillRect(28, y, 120 + h1(i) * 100, 14); c.fillRect(28, y + 30, 180 + h1(i * 3) * 80, 20); c.fillRect(28, y + 62, 90, 12); } });
  const sc = new THREE.Mesh(new THREE.PlaneGeometry(1.44, 2.8), new THREE.MeshStandardMaterial({ map: tx, emissive: '#ffffff', emissiveMap: tx, emissiveIntensity: 0.55, roughness: 0.4 })); sc.position.set(0, 1.55, 0.081); g.add(sc);
  return g;
}
export function kertasRaksasa(text = 'OM TELOLET OM') {
  const g = G(), bam = MAT.color('#c9a462', 0.7); for (const x of [-1.5, 1.5]) cyl(0.06, 0.06, 3.6, bam, x, 0, 0, g, 8);
  const lines = text.split('|'); const tx = ctex(768, 512, (c, W, H) => { c.fillStyle = '#fbf8ee'; c.fillRect(0, 0, W, H); c.strokeStyle = 'rgba(60,80,160,.18)'; c.lineWidth = 3; for (let y = 60; y < H; y += 56) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); } c.fillStyle = '#1a2a8a'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '900 128px "Comic Sans MS", Arial'; lines.forEach((l, i) => c.fillText(l, W / 2, H / 2 + (i - (lines.length - 1) / 2) * 150)); });
  const p = new THREE.Mesh(new THREE.PlaneGeometry(3.3, 2.2), new THREE.MeshStandardMaterial({ map: tx, roughness: 0.8, side: THREE.DoubleSide })); p.position.y = 2.4; p.castShadow = true; g.add(p);
  g.userData.tick = (t) => { p.rotation.z = Math.sin(t * 2.2) * 0.04; p.position.y = 2.4 + Math.sin(t * 4.4) * 0.05; };
  return g;
}
export function ayamKertas(text = 'OM TELOLET OM', col = '#f2ebe0', seed = 1) {
  const g = G(), a = P.ayam(col, seed); a.rotation.y = -Math.PI / 2; g.add(a);
  const st = cyl(0.012, 0.012, 0.6, MAT.color('#c9a462', 0.7), 0.0, 0.32, 0.06, g, 6);
  const tx = ctex(256, 160, (c, W, H) => { c.fillStyle = '#fbf8ee'; c.fillRect(0, 0, W, H); c.fillStyle = '#1a2a8a'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '900 46px "Comic Sans MS", Arial'; const w = text.split(' '); c.fillText(w.slice(0, 2).join(' '), W / 2, 52); c.fillText(w.slice(2).join(' '), W / 2, 112); });
  const p = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.26), new THREE.MeshStandardMaterial({ map: tx, roughness: 0.8, side: THREE.DoubleSide })); p.position.set(0.0, 0.98, 0.08); g.add(p);
  g.userData.tick = (t) => { const hop = Math.max(0, Math.sin(t * 6 + seed)); a.position.y = hop * hop * 0.08; a.userData.peck && a.userData.peck(t * 1.5); p.rotation.z = Math.sin(t * 5 + seed) * 0.12; p.position.y = 0.98 + hop * 0.06; };
  return g;
}
