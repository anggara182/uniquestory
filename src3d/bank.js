// src3d/bank.js — reusable BANKS for dense, lived-in sets (user rule 2026-12-04: "environment density masih kurang,
// tambah properti yang lebih banyak, aktivitas yang lebih banyak … bikin bank2 ini dulu biar bisa reuse").
//
//   PROPS  — catalog of set-dressing props: key → { make(seed), tags, era, wall }. Every prop of every module
//            (props, props2, rame, hidup, simpang, lima, keriput, odol, becak) that works as street clutter is listed
//            here once, plus a few generic ones made below (pillar box, handcart, fruit stand, luggage, A-board, …).
//   ACTS   — catalog of background ACTIVITIES for extras, built on the 92-clip animation bank (src/anim.js):
//            chatting pairs/trios, vendor + buyer at a stall, bench sitters (read / eat / talk), sweeper, porters
//            carrying between two piles, hammering, kids playing, waiting, phoning, squatting sellers, buskers + audience…
//            Each returns members (pose/anim per person, optional movement) and the props it needs.
//   KITS   — location types: which props and activities (with weights), the walker share and look pools.
//            'london1868', 'jalanKota' (Indonesian street today), 'pasar', 'kampung', 'pesisir', 'stasiun', 'taman'.
//
// Used by src3d/ramai.js (scatter + crowd) — sets call RAMAI.dress / RAMAI.crowd at build time, stories can add
// areas with W.ramai(). Add a new prop/activity/kit HERE, never inside a story, so every future video can reuse it.
import * as THREE from 'three';
import { MAT, box, cyl, rng } from './kit.js';
import * as P from './props.js';
import * as Q from './props2.js';
import * as R from './rame.js';
import * as H from './hidup.js';
import * as S from './simpang.js';
import * as L5 from './lima.js';
import * as KR from './keriput.js';
import * as BC from './becak.js';

const G = () => new THREE.Group();
const pick = (a, s) => a[Math.floor(Math.abs(Math.sin(s * 91.7 + 3.1) * 9973)) % a.length];
const lbl = (text, w, h, bg, fg, font) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); x.fillStyle = bg; x.fillRect(0, 0, w, h); x.fillStyle = fg; x.font = font; x.textAlign = 'center'; x.textBaseline = 'middle';
  const ls = String(text).split('|'); ls.forEach((l, i) => x.fillText(l, w / 2, h / 2 + (i - (ls.length - 1) / 2) * h / (ls.length + 0.6))); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
const plane = (w, h, tex, parent, x, y, z, ry = 0) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.8 })); m.position.set(x, y, z); m.rotation.y = ry; m.castShadow = true; parent.add(m); return m; };

// ---------------------------------------------------------------- generic props made here
export function kotakPos() { const g = G(); cyl(0.26, 0.26, 1.25, MAT.color('#c8202a', 0.45), 0, 0, 0, g, 18); const cap = new THREE.Mesh(new THREE.SphereGeometry(0.29, 18, 8, 0, Math.PI * 2, 0, Math.PI / 2), MAT.color('#c8202a', 0.45)); cap.position.y = 1.25; g.add(cap);
  box(0.3, 0.04, 0.05, MAT.color('#1a1a1e'), 0, 1.0, 0.25, g); cyl(0.3, 0.3, 0.08, MAT.color('#1a1a1e', 0.6), 0, 0, 0, g, 18); return g; }
export function gerobakDorong(seed = 1) { const g = G(), r = rng(seed), wm = MAT.wood(pick(['#8a5a34', '#6a4428', '#9a7a4a'], seed), 1, 1, 5);
  box(1.6, 0.08, 0.9, wm, 0, 0.55, 0, g); for (const z of [-0.43, 0.43]) box(1.6, 0.3, 0.05, wm, 0, 0.6, z, g); box(0.05, 0.3, 0.9, wm, 0.78, 0.6, 0, g);
  for (const z of [-0.5, 0.5]) { const w = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.05, 6, 16), MAT.color('#3a2a1e', 0.8)); w.position.set(-0.1, 0.38, z); g.add(w); }
  for (const z of [-0.3, 0.3]) { const hnd = cyl(0.025, 0.025, 1.0, MAT.wood('#6a4428'), 0, 0, 0, g, 6); hnd.rotation.z = Math.PI / 2 - 0.25; hnd.position.set(-1.2, 0.85, z); }
  const n = 2 + Math.floor(r() * 3); for (let i = 0; i < n; i++) { const m = new THREE.Mesh(new THREE.CapsuleGeometry(0.2, 0.36, 4, 8), MAT.color(pick(['#e8e0c8', '#d8c8a0', '#b8985a'], i + seed), 0.95)); m.rotation.z = Math.PI / 2; m.position.set(-0.4 + i * 0.4, 0.85, (r() - 0.5) * 0.3); m.castShadow = true; g.add(m); }
  return g; }
export function standBuah(seed = 1) { const g = G(), r = rng(seed); box(1.5, 0.8, 0.8, MAT.wood('#8a5a34', 1, 1, 4), 0, 0, 0, g);
  const cols = ['#e8323a', '#f2b632', '#6ab83a', '#e8823a', '#8a2a5a', '#f2e04a']; for (let i = 0; i < 4; i++) { const tr = box(0.66, 0.08, 0.34, MAT.wood('#b8925a'), -0.36 + (i % 2) * 0.72, 0.8, -0.18 + Math.floor(i / 2) * 0.36, g); const c = cols[Math.floor(r() * cols.length)], im = new THREE.InstancedMesh(new THREE.SphereGeometry(0.06, 7, 5), MAT.color(c, 0.5), 22), d = new THREE.Object3D();
    for (let k = 0; k < 22; k++) { d.position.set(tr.position.x + (k % 6 - 2.5) * 0.1, 0.92 + Math.floor(k / 12) * 0.08, tr.position.z + (Math.floor(k / 6) % 2 - 0.5) * 0.12); d.updateMatrix(); im.setMatrixAt(k, d.matrix); } im.castShadow = true; g.add(im); }
  for (const x of [-0.72, 0.72]) cyl(0.025, 0.025, 1.4, MAT.color('#8a8a8a', 0.4, 0.5), x, 0.8, -0.38, g, 6);
  const aw = box(1.7, 0.04, 0.9, MAT.color(pick(['#e8323a', '#2f8ab8', '#2fa86a', '#f2b632'], seed), 0.6), 0, 2.2, -0.1, g); aw.rotation.x = 0.18; return g; }
export function koper(seed = 1) { const g = G(), r = rng(seed); let y = 0; for (let i = 0; i < 3 + Math.floor(r() * 2); i++) { const w = 0.7 - i * 0.08 + r() * 0.1, h = 0.22 + r() * 0.1, d = 0.45 - i * 0.04;
    box(w, h, d, MAT.color(pick(['#6a3a2a', '#3a2a1e', '#8a6a4a', '#2a3a4a', '#5a2a2a'], i + seed * 3), 0.7), (r() - 0.5) * 0.1, y, 0, g); box(w + 0.01, 0.03, 0.05, MAT.color('#c8a050', 0.4, 0.6), 0, y + h * 0.5, 0, g); y += h; } return g; }
export function papanA(text = 'MENU', seed = 1) { const g = G(), t = lbl(text, 256, 320, pick(['#1e2a22', '#2a2226', '#f2ecd8'], seed), seed % 3 === 2 ? '#2a2226' : '#f2ecd8', 'bold 52px Georgia, serif');
  for (const s of [-1, 1]) { const p = plane(0.6, 0.85, t, g, 0, 0.45, s * 0.12, s > 0 ? 0 : Math.PI); p.rotation.x = s * 0.14; } return g; }
export function tongSampah(seed = 1) { const g = G(); cyl(0.26, 0.22, 0.85, MAT.color(pick(['#2a6a3a', '#2a5ab8', '#e8823a', '#6a6a72'], seed), 0.5), 0, 0, 0, g, 14); cyl(0.28, 0.28, 0.06, MAT.color('#2a2a30', 0.5), 0, 0.85, 0, g, 14); return g; }
export function kursiPlastik(seed = 1) { const g = G(), col = MAT.color(pick(['#e8323a', '#2a6ae8', '#2fa86a', '#f2b632'], seed), 0.45);
  for (let i = 0; i < 4 + (seed % 3); i++) { box(0.42, 0.05, 0.42, col, 0, 0.42 + i * 0.07, 0, g); box(0.42, 0.4, 0.04, col, 0, 0.45 + i * 0.07, -0.2, g); } for (const [x, z] of [[-0.19, -0.19], [0.19, -0.19], [-0.19, 0.19], [0.19, 0.19]]) box(0.04, 0.42, 0.04, col, x, 0, z, g); return g; }
export function galonTumpuk(seed = 1) { const g = G(), gm = MAT.glass('#8ac8e8'), cap = MAT.color('#2a6ae8', 0.4); box(0.9, 0.1, 0.6, MAT.wood('#8a5a34'), 0, 0, 0, g);
  for (let i = 0; i < 5 + (seed % 2); i++) { const x = -0.22 + (i % 2) * 0.44, y = 0.1 + Math.floor(i / 2) * 0.46; cyl(0.15, 0.15, 0.42, gm, x, y, 0, g, 12); cyl(0.05, 0.05, 0.05, cap, x, y + 0.42, 0, g, 8); } return g; }
export function payungJualan(seed = 1) { const g = G(); cyl(0.03, 0.03, 2.3, MAT.color('#d8d8d8', 0.3, 0.6), 0, 0, 0, g, 6);
  const tx = document.createElement('canvas'); tx.width = 256; tx.height = 32; const x = tx.getContext('2d'); const cs = [['#e8323a', '#f2f0e8'], ['#2a6ae8', '#f2d24a'], ['#2fa86a', '#f2f0e8']][seed % 3]; for (let i = 0; i < 8; i++) { x.fillStyle = cs[i % 2]; x.fillRect(i * 32, 0, 32, 32); }
  const t = new THREE.CanvasTexture(tx); t.colorSpace = THREE.SRGBColorSpace; const um = new THREE.Mesh(new THREE.ConeGeometry(1.25, 0.45, 8, 1, true), new THREE.MeshStandardMaterial({ map: t, side: THREE.DoubleSide, roughness: 0.7 })); um.position.y = 2.25; um.castShadow = true; g.add(um);
  box(0.6, 0.45, 0.4, MAT.color(pick(['#f2f0e8', '#2a6ae8', '#e8323a'], seed + 1), 0.4), 0.45, 0, 0.1, g); box(0.5, 0.4, 0.5, MAT.color('#3a6ab8', 0.5), -0.45, 0, 0, g); return g; }
export function potBaris(seed = 1, n = 4) { const g = G(); box(n * 0.5, 0.35, 0.4, MAT.wood('#6a4428'), 0, 0, 0, g); for (let i = 0; i < n; i++) { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(0.24, 0), MAT.color(pick(['#4f8a2e', '#5a9a3a', '#3f7a28'], i + seed), 0.8)); b.position.set(-n * 0.25 + 0.25 + i * 0.5, 0.52, 0); b.scale.y = 0.8; b.castShadow = true; g.add(b);
    const f = new THREE.Mesh(new THREE.SphereGeometry(0.06, 6, 4), MAT.color(pick(['#e8323a', '#f2d24a', '#f2f0f2', '#e86aa8'], i * 3 + seed), 0.5)); f.position.set(b.position.x + 0.08, 0.66, 0.12); g.add(f); } return g; }
export function spanduk(text = 'PROMO!', seed = 1) { const g = G(); for (const x of [-1.6, 1.6]) cyl(0.04, 0.04, 2.6, MAT.wood('#8a6a42'), x, 0, 0, g, 6);
  plane(3.2, 0.8, lbl(text, 512, 128, pick(['#e8323a', '#2a6ae8', '#f2d24a', '#2fa86a'], seed), seed % 4 === 2 ? '#1a1a20' : '#ffffff', 'bold 64px Arial'), g, 0, 2.15, 0.02); return g; }
export function mejaKafe(seed = 1) { const g = G(), wm = MAT.wood(pick(['#8a5a34', '#6a4428'], seed)); cyl(0.4, 0.4, 0.05, wm, 0, 0.72, 0, g, 14); cyl(0.04, 0.04, 0.72, MAT.color('#2a2a30', 0.4, 0.6), 0, 0, 0, g, 6); cyl(0.22, 0.22, 0.03, MAT.color('#2a2a30', 0.4, 0.6), 0, 0, 0, g, 12);
  for (const a of [0.3, 0.3 + Math.PI]) { const c = G(); box(0.4, 0.04, 0.4, wm, 0, 0.44, 0, c); box(0.4, 0.45, 0.04, wm, 0, 0.48, -0.2, c); for (const [x, z] of [[-0.17, -0.17], [0.17, -0.17], [-0.17, 0.17], [0.17, 0.17]]) box(0.03, 0.44, 0.03, MAT.color('#2a2a30'), x, 0, z, c); c.position.set(Math.sin(a) * 0.62, 0, Math.cos(a) * 0.62); c.rotation.y = a + Math.PI; g.add(c); }
  cyl(0.05, 0.04, 0.1, MAT.color('#f2f0e8', 0.4), 0.1, 0.745, 0.05, g, 8); return g; }
export function tumpukanBata(seed = 1) { const g = G(), r = rng(seed), m = MAT.color('#a8523a', 0.9); for (let i = 0; i < 18; i++) box(0.22, 0.07, 0.1, m, (i % 3) * 0.24 - 0.24 + (r() - 0.5) * 0.02, Math.floor(i / 6) * 0.075, (Math.floor(i / 3) % 2) * 0.12 - 0.06, g); return g; }
export function jerigen(seed = 1) { const g = G(); for (let i = 0; i < 3; i++) { box(0.26, 0.38, 0.16, MAT.color(pick(['#e8c03a', '#2a6ae8', '#e8e8e0', '#e8823a'], i + seed), 0.5), -0.3 + i * 0.3, 0, 0, g); cyl(0.04, 0.04, 0.06, MAT.color('#2a2a30'), -0.36 + i * 0.3, 0.38, 0, g, 6); } return g; }

// ---------------------------------------------------------------- PROPS bank
// era: 'old' (before ~1930), 'new' (today), 'any'. wall: stands against a wall (placed at the back of an area).
export const PROPS = {
  tong:        { make: (s) => S.tong(2 + s % 3, s), tags: 'street market port', era: 'any' },
  krat:        { make: (s) => Q.krat(2 + s % 4, s), tags: 'street market port station', era: 'any' },
  karung:      { make: (s) => Q.karung(3 + s % 4, s), tags: 'market port village station', era: 'any' },
  drum:        { make: (s) => Q.drum(2 + s % 2, s), tags: 'port street', era: 'any' },
  keranjang:   { make: (s) => R.keranjang(pick(['#b8925a', '#a8824a', '#c8a46a'], s)), tags: 'market village street', era: 'any' },
  sangkar:     { make: (s) => R.sangkar(pick(['#c8a46a', '#b8925a'], s)), tags: 'village street market', era: 'any' },
  mejaPenuh:   { make: (s) => R.mejaPenuh(s), tags: 'market street', era: 'any' },
  rakBotol:    { make: (s) => R.rakBotol(s), tags: 'market street', era: 'new', wall: true },
  bangku:      { make: (s) => Q.bangku(1.6 + (s % 2) * 0.4), tags: 'street park station', era: 'any', wall: true },
  ember:       { make: (s) => P.kecil.ember(pick(['#3a8ae8', '#e84a6a', '#2fa86a', '#f2b632'], s)), tags: 'village market', era: 'any' },
  sapu:        { make: () => P.kecil.sapu(), tags: 'village street', era: 'any', wall: true },
  pot:         { make: (s) => P.pot(s, 1 + (s % 3) * 0.2), tags: 'street village park', era: 'any' },
  gentong:     { make: () => H.gentong(), tags: 'village market', era: 'any' },
  kayuBakar:   { make: () => H.kayuBakar(), tags: 'village', era: 'any', wall: true },
  sepeda:      { make: (s) => H.sepeda(pick(['#2a5ab8', '#c8323a', '#2a2a30', '#2fa86a'], s)), tags: 'street village', era: 'any' },
  gerobakBunga:{ make: (s) => S.gerobakBunga(s), tags: 'street market park', era: 'old' },
  kiosKoran:   { make: () => S.kiosKoran(), tags: 'street station', era: 'old', wall: true },
  bakAir:      { make: () => S.bakAir(), tags: 'street', era: 'old' },
  keretaBayi:  { make: () => S.keretaBayi(), tags: 'street park', era: 'old' },
  kotakPos:    { make: () => kotakPos(), tags: 'street', era: 'old' },
  gerobakDorong:{ make: (s) => gerobakDorong(s), tags: 'street market port village', era: 'any' },
  standBuah:   { make: (s) => standBuah(s), tags: 'market street', era: 'any' },
  koper:       { make: (s) => koper(s), tags: 'station port', era: 'any' },
  papanA:      { make: (s) => papanA(pick(['TEA|1d', 'FRESH|FISH', 'ROOMS', 'ALE', 'SHAVE|2d'], s), s), tags: 'street', era: 'old' },
  papanAid:    { make: (s) => papanA(pick(['ES TEH|3RB', 'NASI|UDUK', 'PULSA', 'KOPI|5RB', 'TAMBAL|BAN'], s), s), tags: 'street market', era: 'new' },
  tumpukanBata:{ make: (s) => tumpukanBata(s), tags: 'street village', era: 'any' },
  gerobakJual: { make: (s) => Q.gerobak(pick(['#2f8ab8', '#c8323a', '#2fa86a', '#e8823a'], s), pick(['BAKSO', 'ES TEH', 'SIOMAY', 'MARTABAK', 'CILOK'], s)), tags: 'street market', era: 'new' },
  tenda:       { make: (s) => Q.tenda(pick(['#e8323a', '#2a8ae8', '#f2b632', '#2fa86a'], s), '#f2f0e8', s), tags: 'market street', era: 'any' },
  motor:       { make: (s) => P.motor(pick(['#c8323a', '#2a5ab8', '#2a2a30', '#e8e8ea', '#2fa86a'], s)), tags: 'street village market', era: 'new' },
  becak:       { make: (s) => BC.becak(pick(['#2a6ab8', '#c8323a', '#2fa86a'], s), s), tags: 'street market', era: 'new' },
  tongSampah:  { make: (s) => tongSampah(s), tags: 'street park', era: 'new' },
  kursiPlastik:{ make: (s) => kursiPlastik(s), tags: 'street market', era: 'new', wall: true },
  galonTumpuk: { make: (s) => galonTumpuk(s), tags: 'street market', era: 'new', wall: true },
  payungJualan:{ make: (s) => payungJualan(s), tags: 'street market beach', era: 'new' },
  potBaris:    { make: (s) => potBaris(s, 3 + s % 3), tags: 'street park', era: 'any', wall: true },
  spanduk:     { make: (s) => spanduk(pick(['DISKON 50%', 'PULSA MURAH', 'SEDOT WC', 'LES PRIVAT', 'JUAL GAS 3KG'], s), s), tags: 'street', era: 'new', wall: true },
  mejaKafe:    { make: (s) => mejaKafe(s), tags: 'street park', era: 'any' },
  jerigen:     { make: (s) => jerigen(s), tags: 'village street port', era: 'new' },
  ban:         { make: () => KR.ban(1), tags: 'street', era: 'new' },
  baskom:      { make: () => KR.baskom(), tags: 'village market', era: 'any' },
  meja:        { make: () => L5.meja(), tags: 'street market', era: 'any' },
  kursiRotan:  { make: () => L5.kursiRotan(), tags: 'street village', era: 'any' },
  jemuran:     { make: (s) => P.jemuran(2.6, s), tags: 'village', era: 'any', wall: true },
  lincak:      { make: () => P.lincak(1.6), tags: 'village', era: 'any', wall: true },
  jaring:      { make: () => P.jaring(2.4, 1.3), tags: 'port beach', era: 'any', wall: true },
  pelampung:   { make: (s) => Q.pelampung(pick(['#e8823a', '#e8323a', '#f2f0e8'], s)), tags: 'port beach', era: 'any' },
  batu:        { make: (s) => Q.batu(4, s), tags: 'beach village', era: 'any' },
};

// ---------------------------------------------------------------- ACTS bank (background activities)
// A member: { dx, dz (local, +z = toward the area's front/the road), face (local yaw: 0 = faces +z), anim, expr,
// hold, kid, sit, y, move: { kind: 'pace', len, speed } | { kind: 'circle', r, speed } }. Props: [{ key, dx, dz, ry }].
// r = slot radius (m). era as in PROPS. All clips come from src/anim.js (lab/anim-bank.html shows them).
const pool = (...a) => ({ pool: a });
export const ACTS = {
  ngobrol2: { r: 0.9, era: 'any', make: (s) => ({ members: [{ dx: -0.42, dz: 0, face: Math.PI / 2 - 0.4, anim: pool('explain', 'handsHips', 'count', 'shrug', 'nod'), expr: 'talk' }, { dx: 0.42, dz: 0.05, face: -Math.PI / 2 + 0.4, anim: pool('nod', 'armsCrossed', 'laughBig', 'thinking', 'idleShift'), expr: pick(['smile', 'laugh', 'calm'], s) }] }) },
  ngobrol3: { r: 1.1, era: 'any', make: (s) => ({ members: [{ dx: -0.55, dz: 0.1, face: 1.2, anim: pool('explain', 'present', 'count'), expr: 'talk' }, { dx: 0.5, dz: 0.15, face: -1.2, anim: pool('laughBig', 'nod', 'clap'), expr: 'laugh' }, { dx: 0, dz: -0.5, face: 0.1, anim: pool('armsCrossed', 'thinking', 'handsBack', 'nod'), expr: pick(['smile', 'calm'], s) }] }) },
  jualan: { r: 1.5, era: 'any', make: (s, era) => { const stall = era === 'old' ? pick(['gerobakBunga', 'standBuah', 'mejaPenuh'], s) : pick(['gerobakJual', 'standBuah', 'mejaPenuh', 'payungJualan'], s);
    return { props: [{ key: stall, dx: 0, dz: -0.35, ry: 0 }], members: [{ dx: 0.05, dz: -1.05, face: 0, anim: pool('callOut', 'present', 'rubHands', 'wave', 'idle'), expr: 'smile' }, { dx: 0.45, dz: 0.75, face: Math.PI + 0.3, anim: pool('point', 'count', 'checkWatch', 'thinking'), expr: 'calm' }] }; } },
  duduk: { r: 1.2, era: 'any', make: (s) => ({ props: [{ key: 'bangku', dx: 0, dz: -0.1, ry: 0 }], members: [{ dx: -0.4, dz: 0.02, face: 0, sit: true, anim: pick(['read', 'sitTalk', 'eat', 'sit', 'drink'], s), expr: 'calm' }, ...(s % 3 ? [{ dx: 0.42, dz: 0.02, face: 0, sit: true, anim: pick(['sitTalk', 'sitSwing', 'sitThink', 'drink'], s + 1), expr: 'smile' }] : [])] }) },
  nyapu: { r: 1.2, era: 'any', make: () => ({ members: [{ dx: 0, dz: 0, face: Math.PI / 2, anim: 'sweep', expr: 'calm', move: { kind: 'pace', len: 1.8, speed: 0.25 } }] }) },
  angkut: { r: 1.0, era: 'any', long: 6, make: (s) => ({ props: [{ key: pick(['karung', 'krat'], s), dx: -3.2, dz: 0, ry: 0.3 }, { key: pick(['krat', 'tong', 'karung'], s + 1), dx: 3.2, dz: 0, ry: -0.2 }],
    members: [{ dx: 0, dz: 0, face: Math.PI / 2, anim: pick(['carryFront', 'carryOverhead'], s), expr: 'determined', move: { kind: 'pace', len: 4.6, speed: 0.9 } }] }) },
  tukang: { r: 1.1, era: 'any', make: (s) => ({ props: [{ key: pick(['krat', 'tumpukanBata', 'gerobakDorong'], s), dx: 0.55, dz: -0.1, ry: 0.4 }], members: [{ dx: -0.4, dz: 0.1, face: Math.PI / 2 - 0.3, anim: pick(['hammer', 'lift', 'push'], s), expr: 'determined' }] }) },
  baca: { r: 0.7, era: 'any', make: (s) => ({ members: [{ dx: 0, dz: 0, face: pick([0, 0.5, -0.5], s), anim: pick(['read', 'checkWatch', 'thinking'], s), expr: 'calm', hold: undefined }] }) },
  tunggu: { r: 0.8, era: 'any', make: (s) => ({ members: [{ dx: 0, dz: 0, face: pick([0, 0.7, -0.7, 1.4], s), anim: pool('checkWatch', 'tapFoot', 'armsCrossed', 'lookAround', 'idleShift'), expr: pick(['calm', 'sleepy', 'frown'], s) }] }) },
  telpon: { r: 0.7, era: 'new', make: (s) => ({ members: [{ dx: 0, dz: 0, face: pick([0, 0.6, -0.6], s), anim: pool('phone', 'phone', 'typing', 'laughBig'), expr: 'smile' }] }) },
  anakMain: { r: 1.6, era: 'any', make: (s) => ({ members: [0, 1, 2].slice(0, 2 + s % 2).map((i) => ({ kid: true, dx: 0, dz: 0, face: 0, anim: pick(['skip', 'run', 'hopJoy'], s + i), expr: 'laugh', move: { kind: 'circle', r: 1.1, speed: 0.55, phase: i / 3 } })) }) },
  jongkok: { r: 1.0, era: 'any', make: (s) => ({ props: [{ key: pick(['keranjang', 'baskom', 'karung'], s), dx: 0.35, dz: 0.35, ry: 0 }], members: [{ dx: -0.2, dz: 0, face: 0.3, anim: pick(['squat', 'sitFloor'], s), expr: 'smile' }] }) },
  makan: { r: 1.2, era: 'any', make: (s) => ({ props: [{ key: 'mejaKafe', dx: 0, dz: 0, ry: 0.3 }], members: [{ dx: 0.62 * Math.sin(0.6), dz: 0.62 * Math.cos(0.6), face: Math.PI + 0.6, sit: true, anim: pick(['eat', 'drink', 'sitTalk'], s), expr: 'smile' }, { dx: -0.62 * Math.sin(0.6), dz: -0.62 * Math.cos(0.6), face: 0.6, sit: true, anim: pick(['sitTalk', 'drink', 'read'], s + 2), expr: 'talk' }] }) },
  ngamen: { r: 1.6, era: 'any', make: (s) => ({ members: [{ dx: 0, dz: -0.5, face: 0, anim: pick(['groove', 'armsWave', 'twist'], s), expr: 'laugh' }, { dx: -0.9, dz: 0.5, face: 2.5, anim: 'clap', expr: 'laugh' }, { dx: 0.85, dz: 0.55, face: -2.5, anim: pool('clap', 'cheer', 'laughBig'), expr: 'smile' }] }) },
  jaga: { r: 0.7, era: 'any', make: (s) => ({ members: [{ dx: 0, dz: 0, face: 0, anim: pick(['handsBack', 'salute', 'lookAround'], s), expr: 'determined', role: 'guard' }] }) },
  gali: { r: 1.2, era: 'any', make: (s) => ({ props: [{ key: 'karung', dx: 0.7, dz: -0.2, ry: 0 }], members: [{ dx: -0.3, dz: 0, face: 1.3, anim: 'dig', expr: 'determined' }] }) },
  mancing: { r: 0.9, era: 'any', make: () => ({ members: [{ dx: 0, dz: 0, face: 0, anim: 'fishing', expr: 'sleepy' }] }) },
};

// ---------------------------------------------------------------- default look pools (sets may pass their own)
export const LOOKS = {
  old: [{ robe: '#2a2a34', outfit: 'suit', hat: 'tophat', bottom: '#2a2a34', tie: true }, { robe: '#4a3a2a', outfit: 'suit', hat: 'bowler', bottom: '#3a3a42', tie: true }, { robe: '#5a4a3a', outfit: 'shirt', hat: 'bowler', bottom: '#3a3028', mustache: true, mustacheColor: '#2a2022' },
    { robe: '#7a2a3a', outfit: 'dress', hat: 'bonnet' }, { robe: '#2a4a6a', outfit: 'dress', hair: 'bun', hairColor: '#6a4a2a' }, { robe: '#4a6a3a', outfit: 'dress', hat: 'bonnet' }, { robe: '#8a7a5a', outfit: 'shirt', hat: 'worker', bottom: '#4a3a2a', stubble: true }, { robe: '#e8e0cc', outfit: 'shirt', hat: 'worker', bottom: '#3a3a42' }],
  oldKids: [{ robe: '#8a6a4a', outfit: 'tee', hat: 'worker', bottom: '#4a3a2a' }, { robe: '#c86a5a', outfit: 'dress', hair: 'bob', hairColor: '#6a4a2a' }, { robe: '#e8e0cc', outfit: 'tee', hair: 'mop', hairColor: '#6a4a2a', bottom: '#3a3a42' }],
  new: [{ robe: '#2fa86a', outfit: 'tee', hair: 'side', bottom: '#2a2a30' }, { robe: '#e8823a', outfit: 'tee', hair: 'mop', bottom: '#3a4a6a' }, { robe: '#3a6ab8', outfit: 'shirt', hat: 'peci', bottom: '#2a2a30' }, { robe: '#c83a6a', outfit: 'dress', hat: 'kerudung', hatColor: '#f2e8d8' },
    { robe: '#f2f0e8', outfit: 'shirt', hair: 'slick', bottom: '#2a2a30', glasses: true }, { robe: '#5a7a4a', outfit: 'tee', hair: 'side', hairColor: '#2a2022', bottom: '#3a3a42' }, { robe: '#e8b84a', outfit: 'dress', hat: 'kerudung', hatColor: '#3a6ab8' }, { robe: '#8a3a2a', outfit: 'tee', hat: 'worker', bottom: '#3a3a42', stubble: true }],
  newKids: [{ robe: '#e8323a', outfit: 'tee', hair: 'mop', bottom: '#2a3a6a' }, { robe: '#f2d24a', outfit: 'dress', hair: 'bob' }, { robe: '#2a8ae8', outfit: 'tee', hair: 'side', bottom: '#3a3a42' }],
};

// ---------------------------------------------------------------- KITS (location types)
// props / acts: { key: weight }. walk: share of the area's people who are walkers (on its walkways). people: people
// per 100 m² at density 'padat'. propsPer100: dress props per 100 m² at 'padat'.
export const KITS = {
  london1868: { era: 'old', looks: 'old', kids: 'oldKids', propsPer100: 24, people: 16, walk: 0.4,
    props: { tong: 3, krat: 3, karung: 2, keranjang: 2, gerobakBunga: 1.2, kiosKoran: 0.8, bakAir: 0.8, keretaBayi: 0.6, kotakPos: 1, gerobakDorong: 1.4, standBuah: 1, koper: 1, papanA: 1.5, bangku: 1.5, potBaris: 1.2, sangkar: 0.8, mejaKafe: 0.8, sapu: 0.6, ember: 0.8, tumpukanBata: 0.5 },
    acts: { ngobrol2: 3, ngobrol3: 2, jualan: 2, duduk: 1.5, nyapu: 1, angkut: 1.2, tukang: 0.8, baca: 1.2, tunggu: 1.5, anakMain: 0.8, jongkok: 0.6, makan: 0.8, ngamen: 0.5, jaga: 0.4 } },
  stasiun1868: { era: 'old', looks: 'old', kids: 'oldKids', propsPer100: 20, people: 16, walk: 0.3,
    props: { koper: 4, tong: 2, krat: 3, karung: 2, bangku: 2, kiosKoran: 1, gerobakDorong: 2, papanA: 1 },
    acts: { tunggu: 4, ngobrol2: 2, ngobrol3: 1, baca: 2, angkut: 2, duduk: 1.5, jaga: 0.5 } },
  jalanKota: { era: 'new', looks: 'new', kids: 'newKids', propsPer100: 20, people: 14, walk: 0.4,
    props: { motor: 4, gerobakJual: 2, tenda: 1, payungJualan: 1.5, tongSampah: 1.2, kursiPlastik: 1.2, galonTumpuk: 1, pot: 1.5, potBaris: 1, krat: 1, jerigen: 0.8, ban: 0.6, papanAid: 1.4, spanduk: 0.8, sepeda: 1, becak: 0.6, mejaKafe: 1, rakBotol: 0.6, kursiRotan: 0.5 },
    acts: { ngobrol2: 3, ngobrol3: 1.5, jualan: 2.5, telpon: 2, duduk: 1, makan: 1.5, nyapu: 0.6, tukang: 0.6, tunggu: 1.2, anakMain: 0.8, jongkok: 0.6, angkut: 0.6 } },
  pasar: { era: 'any', looks: 'new', kids: 'newKids', propsPer100: 10, people: 9, walk: 0.35,
    props: { mejaPenuh: 3, standBuah: 3, tenda: 2, keranjang: 3, karung: 2, krat: 2, baskom: 1.5, sangkar: 1, ember: 1, gerobakDorong: 1, payungJualan: 1 },
    acts: { jualan: 5, jongkok: 2, ngobrol2: 2, angkut: 2, tunggu: 1, anakMain: 0.6 } },
  kampung: { era: 'any', looks: 'new', kids: 'newKids', propsPer100: 6, people: 4, walk: 0.3,
    props: { gentong: 2, kayuBakar: 1.5, jemuran: 1.2, lincak: 1.2, pot: 2, ember: 1.5, sapu: 1, sepeda: 1, sangkar: 1, keranjang: 1, jerigen: 0.8, kursiRotan: 0.8, tumpukanBata: 0.5, baskom: 1 },
    acts: { ngobrol2: 2, duduk: 1.5, nyapu: 1.5, anakMain: 2, jongkok: 1.2, tukang: 0.8, gali: 0.5, tunggu: 0.6 } },
  pesisir: { era: 'any', looks: 'new', kids: 'newKids', propsPer100: 5, people: 4, walk: 0.3,
    props: { jaring: 2, pelampung: 2, drum: 1.5, karung: 1, krat: 1.5, keranjang: 1.5, batu: 1, jerigen: 1, payungJualan: 0.6 },
    acts: { mancing: 2, angkut: 2, ngobrol2: 2, jongkok: 1.5, anakMain: 1.5, duduk: 0.8 } },
  taman: { era: 'any', looks: 'new', kids: 'newKids', propsPer100: 4, people: 5, walk: 0.5,
    props: { bangku: 3, pot: 2, potBaris: 1.5, tongSampah: 1, mejaKafe: 1, payungJualan: 0.6 },
    acts: { duduk: 3, ngobrol2: 2, anakMain: 2.5, makan: 1, baca: 1, ngamen: 0.6, telpon: 1 } },
};
/** density presets: share of the built ('padat') content that is shown */
export const DENSITY = { kosong: 0, sepi: 0.3, normal: 0.55, rame: 0.8, padat: 1 };
