// src3d/minggu4.js — hero props for the format-v3 batch (Dec 2026): pala (nutmeg character), pohonPala, pintuRumah
// (house front whose door has a face), polisiTidur (speed hump with a sleepy face and a police cap), gubuk (jungle hut
// with clutter), medali (Nobel medal). Every prop stands on y = 0 and faces +z. Personified props take googly eyes and a
// mouth via userData.set({ look, brow, eyes, smile }) (smile −1 frown … 1 grin; eyes 0 open … 1 shut).
// Spawn with W.prop(key, (L) => L.M4.xxx(), …).
import * as THREE from 'three';
import { MAT, box, tint } from './kit.js';

const G = () => new THREE.Group();
const mesh = (geo, mat) => { const m = new THREE.Mesh(geo, mat); m.castShadow = true; m.receiveShadow = true; return m; };
const std = (o) => new THREE.MeshStandardMaterial({ roughness: 0.6, ...o });
const ctex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };

/** googly eyes + an arc mouth; returns set({ look, brow, eyes, up, smile }) */
function face(g, [x, y, z], r = 0.12, gap = 0.34, mouth = true) {
  const wm = MAT.color('#ffffff', 0.3), bm = MAT.color('#141418', 0.3), parts = [];
  for (const s of [-1, 1]) {
    const e = mesh(new THREE.SphereGeometry(r, 18, 12), wm); e.scale.z = 0.5; e.position.set(x + s * gap / 2, y, z); g.add(e);
    const p = mesh(new THREE.SphereGeometry(r * 0.5, 14, 10), bm); p.scale.z = 0.4; p.position.set(x + s * gap / 2, y, z + r * 0.45); g.add(p);
    const lid = mesh(new THREE.SphereGeometry(r * 1.05, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2), MAT.color('#2a2020', 0.6)); lid.scale.z = 0.56; lid.position.set(x + s * gap / 2, y, z); lid.scale.y = 0.001; g.add(lid);
    const br = box(r * 1.6, r * 0.3, r * 0.3, bm, 0, 0, 0); br.position.set(x + s * gap / 2, y + r * 1.35, z + r * 0.3); g.add(br);
    parts.push({ s, p, lid, br });
  }
  let mo = null;
  if (mouth) { mo = mesh(new THREE.TorusGeometry(r * 0.9, r * 0.16, 6, 18, Math.PI), bm); mo.position.set(x, y - r * 1.9, z + r * 0.2); g.add(mo); }
  const set = ({ look = 0, brow = 0, eyes: shut = 0, up = 0, smile = 0.6 } = {}) => {
    for (const { s, p, lid, br } of parts) { p.position.x = x + s * gap / 2 + look * r * 0.4; p.position.y = y + up * r * 0.35; lid.scale.y = Math.max(0.001, shut);
      br.rotation.z = -s * brow * 0.45; br.position.y = y + r * (1.35 + Math.max(0, brow) * 0.3); }
    if (mo) { const k = Math.max(-1, Math.min(1, smile)); mo.rotation.z = k >= 0 ? Math.PI : 0; mo.scale.set(1, Math.max(0.15, Math.abs(k)), 1); mo.position.y = y - r * (k >= 0 ? 1.6 : 2.3); }
  };
  set({}); return set;
}

/** nutmeg fruit split open (≈ 1 m tall): two pale husk halves, glossy brown seed wrapped in red mace, a face on the seed */
export function pala({ face: hasFace = true } = {}) {
  const g = G(), husk = std({ color: '#e8d27a', roughness: 0.55 }), inner = std({ color: '#f6ecc8', roughness: 0.7, side: THREE.DoubleSide });
  for (const s of [-1, 1]) { // clamshell halves: domes whose open face points at the seed, opened a little toward the viewer
    const h = mesh(new THREE.SphereGeometry(0.46, 28, 16, 0, Math.PI * 2, 0, Math.PI / 2), husk); h.material.side = THREE.DoubleSide; h.scale.set(1, 0.62, 1);
    h.rotation.set(0, -s * 0.45, s * Math.PI / 2, 'YXZ'); h.position.set(s * 0.36, 0.52, -0.06); g.add(h);
    const rim = mesh(new THREE.TorusGeometry(0.46, 0.025, 6, 28), inner); rim.rotation.set(0, Math.PI / 2 - s * 0.45, 0, 'YXZ'); rim.position.set(s * 0.36, 0.52, -0.06); g.add(rim); }
  const seed = mesh(new THREE.SphereGeometry(0.34, 24, 18), std({ color: '#5a3216', roughness: 0.28 })); seed.scale.set(1, 1.12, 0.95); seed.position.set(0, 0.52, 0.04); g.add(seed);
  const mace = std({ color: '#d8202a', roughness: 0.35 });
  for (let i = 0; i < 9; i++) { const a = (i / 9) * Math.PI * 2, t = mesh(new THREE.TorusGeometry(0.36, 0.028, 6, 20, Math.PI * 0.9), mace); t.position.set(0, 0.52, 0.04); t.rotation.set(Math.PI / 2 + Math.sin(a) * 0.35, a, Math.PI * 0.55); t.scale.set(1, 1.1, 1); g.add(t); }
  const st = mesh(new THREE.CylinderGeometry(0.03, 0.05, 0.3, 8), std({ color: '#5a4022' })); st.position.set(0, 1.08, -0.05); g.add(st);
  const lf = mesh(new THREE.SphereGeometry(0.2, 12, 8), std({ color: '#3a8a3a', roughness: 0.6 })); lf.scale.set(1.6, 0.12, 0.7); lf.position.set(0.18, 1.18, -0.05); lf.rotation.z = 0.4; g.add(lf);
  const fe = hasFace ? face(g, [0, 0.64, 0.42], 0.11, 0.27) : null;
  g.userData.set = (o = {}) => { if (fe) fe(o); };
  return g;
}

/** nutmeg tree (≈ 4 m) hung with yellow fruits; seed varies the shape */
export function pohonPala(seed = 1) {
  const g = G(), r = (n) => { const v = Math.sin((n + seed * 13.7) * 127.1) * 43758.5; return v - Math.floor(v); };
  const tr = mesh(new THREE.CylinderGeometry(0.12, 0.18, 1.8, 8), std({ color: '#5a4030', roughness: 0.9 })); tr.position.y = 0.9; g.add(tr);
  const lm = std({ color: '#2f7a34', roughness: 0.75 }), fm = std({ color: '#e8cc5a', roughness: 0.5 });
  for (let i = 0; i < 6; i++) { const b = mesh(new THREE.IcosahedronGeometry(0.9 + r(i) * 0.4, 1), lm); b.position.set((r(i + 9) - 0.5) * 1.4, 2.2 + r(i + 3) * 1.4, (r(i + 5) - 0.5) * 1.2); g.add(b); }
  for (let i = 0; i < 14; i++) { const f = mesh(new THREE.SphereGeometry(0.11, 10, 8), fm); const a = r(i + 20) * Math.PI * 2, h = 1.9 + r(i + 30) * 1.6; f.position.set(Math.cos(a) * 1.05, h, Math.sin(a) * 1.0 + 0.1); g.add(f); }
  return g;
}

/** house front (3.4 m wide): wall, tiled awning, window with curtain, plants, mat, number, lamp; the door has a face.
 *  set({ k: key turn 0…1, open 0…1, look, brow, eyes, smile }) */
export function pintuRumah({ wall = '#f2e6c8', door = '#a8542a', num = '17' } = {}) {
  const g = G(), wm = std({ color: wall, roughness: 0.85 });
  box(3.4, 2.9, 0.2, wm, 0, 0, -0.12, g); box(3.6, 0.18, 0.24, std({ color: tint(wall, -0.25) }), 0, 0, -0.12, g);
  const aw = mesh(new THREE.BoxGeometry(3.7, 0.08, 0.9), std({ color: '#b8483a', roughness: 0.7 })); aw.position.set(0, 2.85, 0.32); aw.rotation.x = 0.28; g.add(aw);
  box(1.24, 2.26, 0.16, std({ color: '#f8f4ea' }), -0.55, 0, -0.02, g);
  const hinge = G(); hinge.position.set(-0.55 - 0.52, 0, 0.06); g.add(hinge);
  const dm = std({ color: door, roughness: 0.55 }), dp = std({ color: tint(door, -0.2), roughness: 0.6 });
  box(1.04, 2.12, 0.07, dm, 0.52, 0.02, 0, hinge); box(0.74, 0.62, 0.02, dp, 0.52, 0.28, 0.045, hinge); box(0.74, 0.5, 0.02, dp, 0.52, 1.0, 0.045, hinge);
  const knob = mesh(new THREE.SphereGeometry(0.05, 10, 8), std({ color: '#e8c04a', metalness: 0.8, roughness: 0.3 })); knob.position.set(0.92, 1.0, 0.07); hinge.add(knob);
  const key = G(); key.position.set(0.92, 0.88, 0.075); hinge.add(key); const km = std({ color: '#d8d8dc', metalness: 0.9, roughness: 0.2 });
  box(0.16, 0.025, 0.02, km, 0.08, -0.0125, 0, key); const ring = mesh(new THREE.TorusGeometry(0.045, 0.012, 6, 12), km); ring.position.set(0.2, 0, 0); key.add(ring);
  const df = face(hinge, [0.52, 1.72, 0.09], 0.13, 0.42);
  const win = ctex(256, 256, (c, W, H) => { c.fillStyle = '#9ac8e8'; c.fillRect(0, 0, W, H); c.fillStyle = '#e87a8a'; c.fillRect(0, 0, W * 0.22, H); c.fillRect(W * 0.78, 0, W * 0.22, H); c.strokeStyle = '#f8f4ea'; c.lineWidth = 14; c.strokeRect(0, 0, W, H); c.beginPath(); c.moveTo(W / 2, 0); c.lineTo(W / 2, H); c.moveTo(0, H / 2); c.lineTo(W, H / 2); c.stroke(); });
  const w = mesh(new THREE.PlaneGeometry(0.9, 0.9), std({ map: win, roughness: 0.3 })); w.position.set(0.95, 1.5, -0.01); g.add(w);
  box(1.06, 0.08, 0.2, std({ color: '#f8f4ea' }), 0.95, 1.0, 0.0, g);
  const nt = ctex(128, 96, (c, W, H) => { c.fillStyle = '#1e3a6a'; c.fillRect(0, 0, W, H); c.fillStyle = '#fff'; c.font = 'bold 64px Arial'; c.textAlign = 'center'; c.fillText(num, W / 2, 70); });
  const n = mesh(new THREE.PlaneGeometry(0.28, 0.21), std({ map: nt })); n.position.set(0.95, 2.25, -0.01); g.add(n);
  const lamp = mesh(new THREE.SphereGeometry(0.09, 10, 8), std({ color: '#fff2c8', emissive: '#ffd88a', emissiveIntensity: 0.8 })); lamp.position.set(0.12, 2.4, 0.08); g.add(lamp);
  const mt = ctex(256, 128, (c, W, H) => { c.fillStyle = '#7a5a3a'; c.fillRect(0, 0, W, H); c.fillStyle = '#f2e6c8'; c.font = 'bold 44px Arial'; c.textAlign = 'center'; c.fillText('WELCOME', W / 2, 80); });
  const mat = mesh(new THREE.PlaneGeometry(1.0, 0.5), std({ map: mt, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 })); mat.rotation.x = -Math.PI / 2; mat.position.set(-0.55, 0.015, 0.45); g.add(mat);
  const pot = std({ color: '#b8603a', roughness: 0.8 }), leaf = std({ color: '#3a8a3a', roughness: 0.7 });
  for (const [x, s] of [[-1.45, 1], [1.5, 0.8], [0.35, 0.7]]) { const p = mesh(new THREE.CylinderGeometry(0.18 * s, 0.13 * s, 0.32 * s, 12), pot); p.position.set(x, 0.16 * s, 0.25); g.add(p);
    for (let i = 0; i < 5; i++) { const l = mesh(new THREE.SphereGeometry(0.16 * s, 8, 6), leaf); l.scale.set(0.6, 1.5, 0.6); l.position.set(x + Math.cos(i * 1.3) * 0.1 * s, 0.45 * s + (i % 2) * 0.1 * s, 0.25 + Math.sin(i * 1.3) * 0.08 * s); l.rotation.z = Math.cos(i * 1.3) * 0.5; g.add(l); } }
  const sandal = std({ color: '#2a6ab8' }); for (const x of [-0.25, -0.05]) box(0.1, 0.03, 0.25, sandal, x, 0, 0.75, g);
  g.userData.set = ({ k = 0, open = 0, ...o } = {}) => { key.rotation.x = k * Math.PI / 2; hinge.rotation.y = -open * 1.2; df(o); };
  g.userData.set({}); return g;
}

/** speed hump (w m wide) striped yellow/black with a sleepy face and a police cap at the right end. set({ eyes, smile, squash }) */
export function polisiTidur(w = 3) {
  const g = G(), n = Math.round(w / 0.4), body = G(); g.add(body);
  for (let i = 0; i < n; i++) { const c = mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.4, 20, 1, false, 0, Math.PI), std({ color: i % 2 ? '#1a1a1e' : '#f2c81a', roughness: 0.6 })); c.rotation.z = Math.PI / 2; c.position.set(-w / 2 + 0.2 + i * 0.4, 0, 0); c.scale.set(1, 1, 1.1); body.add(c); }
  const fe = face(body, [w / 2 - 0.6, 0.2, 0.27], 0.1, 0.28);
  const cap = G(); cap.position.set(w / 2 - 0.55, 0.3, -0.02); body.add(cap); const cm = std({ color: '#1e2a4a', roughness: 0.5 });
  const top = mesh(new THREE.CylinderGeometry(0.2, 0.17, 0.14, 18), cm); top.position.y = 0.07; cap.add(top);
  const brim = mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.02, 18, 1, false, 0, Math.PI), std({ color: '#111' })); brim.rotation.y = Math.PI / 2; brim.position.set(0, 0.01, 0.06); cap.add(brim);
  const badge = mesh(new THREE.CircleGeometry(0.045, 6), std({ color: '#e8c04a', metalness: 0.7, roughness: 0.3 })); badge.position.set(0, 0.08, 0.18); cap.add(badge);
  cap.rotation.z = -0.25;
  g.userData.set = ({ squash = 0, ...o } = {}) => { body.scale.y = 1 - squash * 0.45; fe({ eyes: 0.85, smile: 0.4, ...o }); };
  g.userData.set({}); return g;
}

/** jungle hut on short stilts with rumbia roof, ladder, clothesline, jerrycan, crates, cooking pot over a fire ring. Door on +z */
export function gubuk() {
  const g = G(), bm = std({ color: '#c8a868', roughness: 0.9 }), dk = std({ color: '#6a4a2a', roughness: 0.9 }), rf = std({ color: '#7a5a34', roughness: 1 });
  for (const x of [-1.2, 1.2]) for (const z of [-1, 1]) { const p = mesh(new THREE.CylinderGeometry(0.07, 0.08, 0.6, 6), dk); p.position.set(x, 0.3, z); g.add(p); }
  box(2.7, 0.08, 2.3, dk, 0, 0.6, 0, g);
  const wt = ctex(256, 256, (c, W, H) => { c.fillStyle = '#c8a868'; c.fillRect(0, 0, W, H); c.strokeStyle = '#a8884a'; c.lineWidth = 3; for (let x = 0; x < W; x += 12) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); } c.strokeStyle = '#8a6a3a'; c.lineWidth = 6; for (let y = 30; y < H; y += 80) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); } });
  const wmat = std({ map: wt, roughness: 0.9 }); box(2.5, 1.6, 2.1, wmat, 0, 0.64, 0, g);
  box(0.8, 1.25, 0.04, std({ color: '#2a1e14' }), 0.4, 0.66, 1.06, g); box(0.5, 0.4, 0.04, std({ color: '#2a1e14' }), -0.7, 1.3, 1.06, g);
  const roof = mesh(new THREE.ConeGeometry(2.25, 1.3, 4), rf); roof.rotation.y = Math.PI / 4; roof.position.y = 2.85; roof.scale.set(1.15, 1, 1.05); g.add(roof);
  for (let i = 0; i < 5; i++) { const r = box(0.06, 0.06, 0.6, dk, 0, 0, 0, g); r.position.set(0.4, 0.12 * i + 0.08, 1.25 + i * 0.0); r.rotation.y = Math.PI / 2; r.scale.x = 1; }
  const rail = box(0.05, 0.75, 0.05, dk, 0.1, 0, 1.4, g); const rail2 = box(0.05, 0.75, 0.05, dk, 0.7, 0, 1.4, g);
  const line = mesh(new THREE.CylinderGeometry(0.008, 0.008, 2.6, 4), std({ color: '#ddd' })); line.rotation.z = Math.PI / 2; line.position.set(-2.4, 1.7, 0.6); g.add(line);
  for (const x of [-3.5, -1.2]) { const p = mesh(new THREE.CylinderGeometry(0.04, 0.05, 1.8, 6), dk); p.position.set(x, 0.9, 0.6); g.add(p); }
  [['#6a6a3a', -3.0], ['#e8e0c8', -2.5], ['#4a5a3a', -2.0]].forEach(([c, x]) => box(0.38, 0.5, 0.02, std({ color: c, side: THREE.DoubleSide }), x, 1.2, 0.6, g));
  const jr = box(0.3, 0.42, 0.18, std({ color: '#2a5a2a', roughness: 0.5 }), 1.55, 0, 0.9, g);
  box(0.5, 0.4, 0.5, std({ color: '#8a6a3a' }), -1.6, 0, 1.3, g); box(0.4, 0.3, 0.4, std({ color: '#7a5a2a' }), -1.55, 0.4, 1.3, g);
  for (let i = 0; i < 7; i++) { const s = mesh(new THREE.SphereGeometry(0.12, 8, 6), std({ color: '#7a7a72', roughness: 1 })); const a = i / 7 * Math.PI * 2; s.position.set(1.8 + Math.cos(a) * 0.38, 0.05, 2.1 + Math.sin(a) * 0.38); s.scale.y = 0.6; g.add(s); }
  const pot = mesh(new THREE.CylinderGeometry(0.2, 0.15, 0.24, 14), std({ color: '#2a2a2e', metalness: 0.5, roughness: 0.4 })); pot.position.set(1.8, 0.3, 2.1); g.add(pot);
  for (const a of [0, 2.1, 4.2]) { const st = mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.6, 4), dk); st.position.set(1.8 + Math.cos(a) * 0.25, 0.28, 2.1 + Math.sin(a) * 0.25); st.rotation.set(Math.sin(a) * 0.4, 0, -Math.cos(a) * 0.4); g.add(st); }
  g.userData.fire = [1.8, 0.2, 2.1];
  return g;
}

/** Nobel-style gold medal (Ø ≈ 0.9 m) on a ribbon stand */
export function medali() {
  const g = G(), gold = std({ color: '#e8c04a', metalness: 0.85, roughness: 0.25 });
  const d = mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.06, 40), gold); d.rotation.x = Math.PI / 2; d.position.y = 1.3; g.add(d);
  const t = ctex(256, 256, (c, W, H) => { c.fillStyle = '#d8b03a'; c.beginPath(); c.arc(W / 2, H / 2, W / 2, 0, 7); c.fill(); c.strokeStyle = '#a8802a'; c.lineWidth = 10; c.stroke(); c.fillStyle = '#7a5a1a'; c.font = 'bold 46px Georgia, serif'; c.textAlign = 'center'; c.fillText('NOBEL', W / 2, H / 2 + 6); c.font = '28px Georgia, serif'; c.fillText('1927', W / 2, H / 2 + 46); });
  const f = mesh(new THREE.CircleGeometry(0.42, 40), std({ map: t, metalness: 0.5, roughness: 0.35 })); f.position.set(0, 1.3, 0.032); g.add(f);
  for (const s of [-1, 1]) { const r = box(0.16, 0.7, 0.02, std({ color: s < 0 ? '#c8242a' : '#2a4a9a' }), s * 0.12, 1.65, -0.02, g); r.rotation.z = s * 0.25; }
  const st = mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.9, 8), std({ color: '#3a3a40', metalness: 0.6 })); st.position.y = 0.45; g.add(st);
  const base = mesh(new THREE.CylinderGeometry(0.25, 0.3, 0.08, 16), std({ color: '#2a2a2e' })); base.position.y = 0.04; g.add(base);
  return g;
}
