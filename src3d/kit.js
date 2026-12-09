// src3d/kit.js — shared 3D kit for the "3D world, 2D characters" look.
// Procedural canvas textures (colour + normal + roughness from one height map), material
// presets for everyday Indonesian settings, geometry helpers, lighting rigs, sky, and the
// 2D-character billboard (the Canvas2D bean rig drawn onto a camera-facing plane).
// Deterministic: everything random goes through rng(seed).
import * as THREE from 'three';

export const rng = (seed = 1) => { let s = seed >>> 0 || 1; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };

// ------------------------------------------------------------------ textures
const cache = new Map();
const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
/** height map (grey canvas) → tangent-space normal map canvas */
function normalFromHeight(hc, strength = 2.5) {
  const w = hc.width, h = hc.height, src = hc.getContext('2d').getImageData(0, 0, w, h).data;
  const out = canvas(w, h), og = out.getContext('2d'), img = og.createImageData(w, h), d = img.data;
  const H = (x, y) => src[(((y + h) % h) * w + ((x + w) % w)) * 4] / 255;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const dx = (H(x + 1, y) - H(x - 1, y)) * strength, dy = (H(x, y + 1) - H(x, y - 1)) * strength;
    const l = Math.hypot(dx, dy, 1), i = (y * w + x) * 4;
    d[i] = (-dx / l * 0.5 + 0.5) * 255; d[i + 1] = (dy / l * 0.5 + 0.5) * 255; d[i + 2] = (1 / l * 0.5 + 0.5) * 255; d[i + 3] = 255;
  }
  og.putImageData(img, 0, 0); return out;
}
/**
 * texSet(key, size, paint): paint(gc, hc, w, h, r) draws colour into gc and height (greys) into hc.
 * Returns { map, normalMap } as repeating textures (cached by key).
 */
export function texSet(key, size, paint, { normal = 2.5, w = size, h = size } = {}) {
  if (cache.has(key)) return cache.get(key);
  const c = canvas(w, h), hc = canvas(w, h), gc = c.getContext('2d'), hg = hc.getContext('2d');
  hg.fillStyle = '#808080'; hg.fillRect(0, 0, w, h);
  paint(gc, hg, w, h, rng(key.length * 7919 + key.charCodeAt(0)));
  const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace;
  const nm = new THREE.CanvasTexture(normalFromHeight(hc, normal));
  for (const t of [map, nm]) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; }
  const set = { map, normalMap: nm }; cache.set(key, set); return set;
}
const hex = (c, a = 1) => { const n = parseInt(c.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };
export const tint = (c, k) => { const n = parseInt(c.slice(1), 16); const f = (v) => Math.round(k > 0 ? v + (255 - v) * k : v * (1 + k)); return '#' + [n >> 16, (n >> 8) & 255, n & 255].map((v) => f(v).toString(16).padStart(2, '0')).join(''); };
/** soft blotches (grime, stains, colour variation) */
const blotch = (g, w, h, r, n, col, a0, a1, s0, s1) => { for (let i = 0; i < n; i++) { const x = r() * w, y = r() * h, s = s0 + r() * (s1 - s0), gr = g.createRadialGradient(x, y, 0, x, y, s); gr.addColorStop(0, hex(col, a0 + r() * (a1 - a0))); gr.addColorStop(1, hex(col, 0)); g.fillStyle = gr; g.fillRect(x - s, y - s, s * 2, s * 2); } };
const speck = (g, w, h, r, n, cols, s0, s1) => { for (let i = 0; i < n; i++) { g.fillStyle = cols[i % cols.length]; const s = s0 + r() * (s1 - s0); g.fillRect(r() * w, r() * h, s, s); } };

export const TEX = {
  /** painted plaster wall with grime toward the bottom (v = 0 bottom). */
  plaster: (col = '#e9e1cc') => texSet('plaster' + col, 512, (g, hg, w, h, r) => {
    g.fillStyle = col; g.fillRect(0, 0, w, h);
    blotch(g, w, h, r, 40, tint(col, -0.12), 0.05, 0.16, 30, 120); blotch(g, w, h, r, 30, tint(col, 0.15), 0.05, 0.15, 30, 110);
    const gr = g.createLinearGradient(0, h, 0, h * 0.72); gr.addColorStop(0, hex('#5a4a38', 0.35)); gr.addColorStop(1, hex('#5a4a38', 0)); g.fillStyle = gr; g.fillRect(0, h * 0.72, w, h * 0.28);
    for (let i = 0; i < 9; i++) { const x = r() * w; g.strokeStyle = hex('#6a5a48', 0.12); g.lineWidth = 2 + r() * 3; g.beginPath(); g.moveTo(x, h * (0.2 + r() * 0.3)); g.lineTo(x + (r() - 0.5) * 8, h); g.stroke(); } // rain streaks
    speck(hg, w, h, r, 9000, ['#7a7a7a', '#888888', '#767676', '#8c8c8c'], 1, 3);
    for (let i = 0; i < 5; i++) { hg.strokeStyle = '#6a6a6a'; hg.lineWidth = 1.5; hg.beginPath(); let x = r() * w, y = r() * h; hg.moveTo(x, y); for (let k = 0; k < 6; k++) { x += (r() - 0.5) * 40; y += r() * 30; hg.lineTo(x, y); } hg.stroke(); } // hairline cracks
  }, { normal: 1.6 }),
  /** terracotta roof tiles (genteng), rows run along u */
  genteng: () => texSet('genteng', 512, (g, hg, w, h, r) => {
    const rows = 8, cols = 6, rh = h / rows, cw = w / cols;
    g.fillStyle = '#8a3a22'; g.fillRect(0, 0, w, h);
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
      const base = ['#b85a36', '#a94f30', '#c46a3e', '#9c4528', '#b4603a'][Math.floor(r() * 5)];
      const x0 = x * cw, y0 = y * rh;
      const gr = g.createLinearGradient(x0, 0, x0 + cw, 0); gr.addColorStop(0, tint(base, -0.25)); gr.addColorStop(0.35, tint(base, 0.12)); gr.addColorStop(0.7, base); gr.addColorStop(1, tint(base, -0.3));
      g.fillStyle = gr; g.fillRect(x0 + 1, y0, cw - 2, rh - 3);
      const sh = g.createLinearGradient(0, y0 + rh - 14, 0, y0 + rh); sh.addColorStop(0, 'rgba(40,10,5,0)'); sh.addColorStop(1, 'rgba(40,10,5,.55)'); g.fillStyle = sh; g.fillRect(x0, y0 + rh - 14, cw, 14);
      blotch(g, w, h, r, 1, '#3a4a2a', 0.0, 0.25, 10, 30); // moss
      const hgr = hg.createLinearGradient(x0, 0, x0 + cw, 0); hgr.addColorStop(0, '#404040'); hgr.addColorStop(0.4, '#d0d0d0'); hgr.addColorStop(1, '#404040'); hg.fillStyle = hgr; hg.fillRect(x0, y0, cw, rh - 3);
      hg.fillStyle = '#202020'; hg.fillRect(x0, y0 + rh - 3, cw, 3);
    }
    blotch(g, w, h, r, 14, '#2a2a20', 0.08, 0.2, 20, 70);
  }, { normal: 3 }),
  /** wooden planks (vertical boards along v) */
  wood: (col = '#8a5a34', boards = 6) => texSet('wood' + col + boards, 512, (g, hg, w, h, r) => {
    const bw = w / boards;
    for (let b = 0; b < boards; b++) {
      const c = tint(col, (r() - 0.5) * 0.25); g.fillStyle = c; g.fillRect(b * bw, 0, bw, h);
      for (let k = 0; k < 26; k++) { const x = b * bw + r() * bw; g.strokeStyle = hex(tint(c, -0.3), 0.25 + r() * 0.25); g.lineWidth = 0.6 + r() * 1.6; g.beginPath(); g.moveTo(x, 0); g.bezierCurveTo(x + (r() - 0.5) * 10, h * 0.3, x + (r() - 0.5) * 10, h * 0.7, x + (r() - 0.5) * 6, h); g.stroke(); }
      if (r() < 0.5) { const y = r() * h, x = b * bw + bw * (0.3 + r() * 0.4); g.fillStyle = hex(tint(c, -0.45), 0.7); g.beginPath(); g.ellipse(x, y, 5, 9, 0, 0, 7); g.fill(); }
      g.fillStyle = 'rgba(20,10,5,.55)'; g.fillRect(b * bw, 0, 2, h); hg.fillStyle = '#303030'; hg.fillRect(b * bw, 0, 3, h);
    }
    speck(hg, w, h, r, 3000, ['#787878', '#8a8a8a'], 1, 2);
  }, { normal: 2 }),
  /** woven bamboo wall (gedek / anyaman) */
  gedek: () => texSet('gedek', 512, (g, hg, w, h, r) => {
    const n = 16, s = w / n; g.fillStyle = '#7a6238'; g.fillRect(0, 0, w, h);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const hor = (x + y) % 2 === 0, c = tint('#d2b47a', (r() - 0.5) * 0.2);
      const gr = hor ? g.createLinearGradient(0, y * s, 0, y * s + s) : g.createLinearGradient(x * s, 0, x * s + s, 0);
      gr.addColorStop(0, tint(c, -0.3)); gr.addColorStop(0.5, tint(c, 0.1)); gr.addColorStop(1, tint(c, -0.35)); g.fillStyle = gr; g.fillRect(x * s + 1, y * s + 1, s - 2, s - 2);
      const hgr = hor ? hg.createLinearGradient(0, y * s, 0, y * s + s) : hg.createLinearGradient(x * s, 0, x * s + s, 0); hgr.addColorStop(0, '#404040'); hgr.addColorStop(0.5, '#e0e0e0'); hgr.addColorStop(1, '#404040'); hg.fillStyle = hgr; hg.fillRect(x * s, y * s, s, s);
    }
  }, { normal: 3 }),
  brick: () => texSet('brick', 512, (g, hg, w, h, r) => {
    const rows = 12, rh = h / rows, bw = w / 4; g.fillStyle = '#b8ab98'; g.fillRect(0, 0, w, h); hg.fillStyle = '#404040'; hg.fillRect(0, 0, w, h);
    for (let y = 0; y < rows; y++) for (let x = -1; x < 5; x++) { const x0 = x * bw + (y % 2) * bw / 2; const c = ['#a8553a', '#b4603f', '#9a4a32', '#bf6b48'][Math.floor(r() * 4)]; g.fillStyle = c; g.fillRect(x0 + 3, y * rh + 3, bw - 6, rh - 6); blotch(g, w, h, r, 1, '#3a2a20', 0, 0.2, 8, 24); hg.fillStyle = '#b0b0b0'; hg.fillRect(x0 + 3, y * rh + 3, bw - 6, rh - 6); }
    speck(g, w, h, r, 3000, ['rgba(0,0,0,.12)', 'rgba(255,255,255,.08)'], 1, 3);
  }, { normal: 3 }),
  /** dirt / packed earth with grass tufts and fallen leaves */
  ground: () => texSet('ground', 1024, (g, hg, w, h, r) => {
    g.fillStyle = '#9a7a52'; g.fillRect(0, 0, w, h);
    blotch(g, w, h, r, 60, '#7a5e3c', 0.2, 0.45, 40, 160); blotch(g, w, h, r, 50, '#6f8a3a', 0.2, 0.5, 30, 140); blotch(g, w, h, r, 30, '#b8986a', 0.15, 0.35, 30, 110);
    speck(g, w, h, r, 9000, ['#6a5232', '#b49a72', '#857050', '#5e7a30'], 1, 4);
    for (let i = 0; i < 1400; i++) { const x = r() * w, y = r() * h; g.strokeStyle = ['#5f7d2c', '#7a9a3a', '#4c6a24'][i % 3]; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - 0.5) * 8, y - 6 - r() * 8); g.stroke(); }
    for (let i = 0; i < 160; i++) { const x = r() * w, y = r() * h; g.save(); g.translate(x, y); g.rotate(r() * 6.3); g.fillStyle = ['#b8742e', '#8e5424', '#c99a46', '#6e4a22'][i % 4]; g.beginPath(); g.ellipse(0, 0, 9, 4, 0, 0, 7); g.fill(); g.restore(); }
    speck(hg, w, h, r, 20000, ['#707070', '#909090', '#a0a0a0', '#606060'], 1, 5);
  }, { normal: 2 }),
  /** concrete paving blocks (con-block) for the gang */
  paving: () => texSet('paving', 512, (g, hg, w, h, r) => {
    const n = 4, s = w / n; g.fillStyle = '#5a5650'; g.fillRect(0, 0, w, h); hg.fillStyle = '#303030'; hg.fillRect(0, 0, w, h);
    for (let y = 0; y < n * 2; y++) for (let x = 0; x < n; x++) { const x0 = x * s + (y % 2) * s / 2, y0 = y * s / 2, c = tint('#a8a296', (r() - 0.5) * 0.18); for (const dx of [0, -w]) { g.fillStyle = c; g.fillRect(x0 + dx + 3, y0 + 3, s - 6, s / 2 - 6); hg.fillStyle = '#b8b8b8'; hg.fillRect(x0 + dx + 3, y0 + 3, s - 6, s / 2 - 6); } }
    blotch(g, w, h, r, 30, '#3a3630', 0.08, 0.22, 20, 80); speck(g, w, h, r, 6000, ['rgba(0,0,0,.15)', 'rgba(255,255,255,.12)'], 1, 3); speck(hg, w, h, r, 8000, ['#a0a0a0', '#c0c0c0'], 1, 2);
    for (let i = 0; i < 80; i++) { const x = r() * w, y = r() * h; g.strokeStyle = '#5a7a2a'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - 0.5) * 6, y - 5); g.stroke(); }
  }, { normal: 2.5 }),
  /** terrazzo floor tiles (ubin teraso) */
  teraso: (col = '#c9c2b2') => texSet('teraso' + col, 512, (g, hg, w, h, r) => {
    const n = 2, s = w / n; g.fillStyle = '#7a7468'; g.fillRect(0, 0, w, h); hg.fillStyle = '#505050'; hg.fillRect(0, 0, w, h);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { g.fillStyle = tint(col, (r() - 0.5) * 0.08); g.fillRect(x * s + 2, y * s + 2, s - 4, s - 4); hg.fillStyle = '#909090'; hg.fillRect(x * s + 2, y * s + 2, s - 4, s - 4); }
    for (let i = 0; i < 2600; i++) { g.fillStyle = ['#8a8070', '#e8e2d4', '#6a5e50', '#b0a48e', '#4a4440'][i % 5]; const sz = 1 + r() * 4; g.beginPath(); g.ellipse(r() * w, r() * h, sz, sz * (0.5 + r() * 0.5), r() * 3, 0, 7); g.fill(); }
    blotch(g, w, h, r, 12, '#5a5040', 0.04, 0.1, 30, 100);
  }, { normal: 1.2 }),
  /** plain fabric with optional stripes / batik-ish motif */
  fabric: (col = '#a33a3a', motif = 'plain', col2 = '#f0e0c0') => texSet('fabric' + col + motif + col2, 256, (g, hg, w, h, r) => {
    g.fillStyle = col; g.fillRect(0, 0, w, h);
    if (motif === 'stripe') for (let x = 0; x < w; x += 32) { g.fillStyle = col2; g.fillRect(x, 0, 10, h); }
    if (motif === 'check') { g.globalAlpha = 0.45; g.fillStyle = col2; for (let x = 0; x < w; x += 32) g.fillRect(x, 0, 12, h); for (let y = 0; y < h; y += 32) g.fillRect(0, y, w, 12); g.globalAlpha = 1; }
    if (motif === 'batik') { g.strokeStyle = col2; g.lineWidth = 3; for (let y = 0; y < h; y += 64) for (let x = 0; x < w; x += 64) { g.beginPath(); g.arc(x + 32, y + 32, 18, 0, 7); g.stroke(); g.beginPath(); for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2; g.moveTo(x + 32, y + 32); g.quadraticCurveTo(x + 32 + Math.cos(a + 0.6) * 22, y + 32 + Math.sin(a + 0.6) * 22, x + 32 + Math.cos(a) * 30, y + 32 + Math.sin(a) * 30); } g.stroke(); } }
    for (let y = 0; y < h; y += 2) { g.fillStyle = `rgba(0,0,0,${0.03 + (y % 4) * 0.01})`; g.fillRect(0, y, w, 1); hg.fillStyle = y % 4 ? '#707070' : '#909090'; hg.fillRect(0, y, w, 2); }
  }, { normal: 1 }),
  /** painted grass: blades, colour patches, tiny flowers (≈ 2 m per tile in use) */
  grass: () => texSet('grass', 1024, (c, hg, w, h, rr) => {
    c.fillStyle = '#6f9a3e'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 70; i++) { const x = rr() * w, y = rr() * h, s2 = 40 + rr() * 150, g2 = c.createRadialGradient(x, y, 0, x, y, s2); g2.addColorStop(0, ['rgba(90,130,50,.5)', 'rgba(140,170,70,.45)', 'rgba(150,120,70,.4)', 'rgba(70,110,40,.5)'][i % 4]); g2.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g2; c.fillRect(x - s2, y - s2, s2 * 2, s2 * 2); }
    for (let i = 0; i < 9000; i++) { const x = rr() * w, y = rr() * h; c.strokeStyle = ['#4f7a2a', '#86b04a', '#5f8a30', '#9ac25a', '#3f6a24'][i % 5]; c.lineWidth = 1.6; c.beginPath(); c.moveTo(x, y); c.lineTo(x + (rr() - 0.5) * 7, y - 5 - rr() * 9); c.stroke(); }
    for (let i = 0; i < 120; i++) { c.fillStyle = ['#f2e8a0', '#f4f0f0', '#e8a0c0'][i % 3]; c.beginPath(); c.arc(rr() * w, rr() * h, 2, 0, 7); c.fill(); } // tiny flowers
    for (let i = 0; i < 16000; i++) { hg.fillStyle = ['#707070', '#a0a0a0', '#909090'][i % 3]; hg.fillRect(rr() * w, rr() * h, 2, 4); }
  }, { normal: 1.5 }),
  /** beach sand: grains, shells, wind ripples */
  sand: () => texSet('sand', 512, (c, hg, w, h, rr) => {
    c.fillStyle = '#e2cfa4'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 40; i++) { const x = rr() * w, y = rr() * h, s = 30 + rr() * 90, g2 = c.createRadialGradient(x, y, 0, x, y, s); g2.addColorStop(0, `rgba(${rr() < 0.5 ? '200,180,140' : '240,228,200'},.35)`); g2.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g2; c.fillRect(x - s, y - s, s * 2, s * 2); }
    for (let i = 0; i < 9000; i++) { c.fillStyle = ['#c8b48a', '#f2e6c8', '#b8a07a', '#d8c49a'][i % 4]; c.fillRect(rr() * w, rr() * h, 1 + rr() * 2, 1 + rr() * 2); }
    for (let i = 0; i < 30; i++) { c.fillStyle = ['#f4ece0', '#e8c8b8', '#d8d0c8'][i % 3]; c.beginPath(); c.ellipse(rr() * w, rr() * h, 3 + rr() * 3, 2 + rr() * 2, rr() * 3, 0, 7); c.fill(); }
    for (let y = 0; y < h; y += 18) { hg.strokeStyle = '#9a9a9a'; hg.lineWidth = 4; hg.beginPath(); for (let x = 0; x <= w; x += 16) hg.lineTo(x, y + Math.sin(x * 0.05 + y) * 4); hg.stroke(); } // wind ripples
  }, { normal: 1.5 }),
  /** leaf cluster card (alpha) for tree canopies */
  leaves: (col = '#5f8a34') => texSet('leaves' + col, 512, (g, hg, w, h, r) => {
    g.clearRect(0, 0, w, h);
    for (let i = 0; i < 420; i++) { const a = r() * 6.3, d = Math.sqrt(r()) * w * 0.44, x = w / 2 + Math.cos(a) * d, y = h / 2 + Math.sin(a) * d; g.save(); g.translate(x, y); g.rotate(r() * 6.3); const c = tint(col, (r() - 0.5) * 0.5 - d / w * 0.3); g.fillStyle = c; g.beginPath(); g.ellipse(0, 0, 16 + r() * 10, 6 + r() * 4, 0, 0, 7); g.fill(); g.strokeStyle = hex(tint(c, 0.3), 0.6); g.lineWidth = 1.2; g.beginPath(); g.moveTo(-14, 0); g.lineTo(14, 0); g.stroke(); g.restore(); }
  }, { normal: 1 }),
};

// ------------------------------------------------------------------ materials
const mcache = new Map();
const std = (key, make) => { if (!mcache.has(key)) mcache.set(key, make()); return mcache.get(key); };
const rep = (set, ru, rv) => { const o = {}; for (const k of ['map', 'normalMap']) { o[k] = set[k].clone(); o[k].needsUpdate = true; o[k].repeat.set(ru, rv); } return o; };
export const MAT = {
  plaster: (col, ru = 1, rv = 1) => std(`pl${col}${ru}${rv}`, () => new THREE.MeshStandardMaterial({ ...rep(TEX.plaster(col), ru, rv), roughness: 0.92, normalScale: new THREE.Vector2(0.8, 0.8) })),
  genteng: (ru = 1, rv = 1) => std(`gt${ru}${rv}`, () => new THREE.MeshStandardMaterial({ ...rep(TEX.genteng(), ru, rv), roughness: 0.75, side: THREE.DoubleSide })),
  wood: (col = '#8a5a34', ru = 1, rv = 1, boards = 6) => std(`wd${col}${ru}${rv}${boards}`, () => new THREE.MeshStandardMaterial({ ...rep(TEX.wood(col, boards), ru, rv), roughness: 0.7 })),
  gedek: (ru = 1, rv = 1) => std(`gd${ru}${rv}`, () => new THREE.MeshStandardMaterial({ ...rep(TEX.gedek(), ru, rv), roughness: 0.9 })),
  brick: (ru = 1, rv = 1) => std(`br${ru}${rv}`, () => new THREE.MeshStandardMaterial({ ...rep(TEX.brick(), ru, rv), roughness: 0.9 })),
  ground: (ru = 1, rv = 1) => std(`gr${ru}${rv}`, () => new THREE.MeshStandardMaterial({ ...rep(TEX.ground(), ru, rv), roughness: 1 })),
  paving: (ru = 1, rv = 1) => std(`pv${ru}${rv}`, () => new THREE.MeshStandardMaterial({ ...rep(TEX.paving(), ru, rv), roughness: 0.95 })),
  teraso: (col, ru = 1, rv = 1) => std(`tr${col}${ru}${rv}`, () => new THREE.MeshStandardMaterial({ ...rep(TEX.teraso(col), ru, rv), roughness: 0.55, metalness: 0 })),
  fabric: (col, motif, col2, ru = 1, rv = 1) => std(`fb${col}${motif}${col2}${ru}${rv}`, () => new THREE.MeshStandardMaterial({ ...rep(TEX.fabric(col, motif, col2), ru, rv), roughness: 0.95 })),
  leaves: (col) => std(`lv${col}`, () => new THREE.MeshStandardMaterial({ map: TEX.leaves(col).map, alphaTest: 0.45, side: THREE.DoubleSide, roughness: 0.85 })),
  color: (col, rough = 0.8, metal = 0) => std(`c${col}${rough}${metal}`, () => new THREE.MeshStandardMaterial({ color: col, roughness: rough, metalness: metal })),
  glass: (col = '#9fc4d8') => std(`gl${col}`, () => new THREE.MeshPhysicalMaterial({ color: col, roughness: 0.05, metalness: 0, transparent: true, opacity: 0.22, envMapIntensity: 1.0 })),
  glow: (col = '#fff3c4', k = 2) => std(`gw${col}${k}`, () => new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: k })),
};

// ------------------------------------------------------------------ geometry helpers
export const shadowed = (o, cast = true, recv = true) => { o.traverse((m) => { if (m.isMesh) { m.castShadow = cast; m.receiveShadow = recv; } }); return o; };
/** box with its base at y = 0 of (x,y,z) */
export function box(w, h, d, mat, x = 0, y = 0, z = 0, parent) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y + h / 2, z); m.castShadow = m.receiveShadow = true; if (parent) parent.add(m); return m;
}
export function cyl(r0, r1, h, mat, x = 0, y = 0, z = 0, parent, seg = 14) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r0, r1, h, seg), mat); m.position.set(x, y + h / 2, z); m.castShadow = m.receiveShadow = true; if (parent) parent.add(m); return m;
}
/** wall panel with UVs scaled to metres (so textures tile at real size: `tile` metres per repeat) */
export function wall(w, h, mat, tile = 2) {
  const g = new THREE.PlaneGeometry(w, h), uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * w / tile, uv.getY(i) * h / tile);
  const m = new THREE.Mesh(g, mat); m.receiveShadow = true; m.castShadow = true; return m;
}
/** box whose UVs are in metres on every face (for walls/slabs that need real-scale texture) */
export function mbox(w, h, d, mat, tile = 2) {
  const g = new THREE.BoxGeometry(w, h, d), uv = g.attributes.uv, n = g.attributes.normal;
  for (let i = 0; i < uv.count; i++) { const ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i)); const su = ax > 0.5 ? d : w, sv = ay > 0.5 ? d : h; uv.setXY(i, uv.getX(i) * su / tile, uv.getY(i) * sv / tile); }
  const m = new THREE.Mesh(g, mat); m.castShadow = m.receiveShadow = true; return m;
}
/** gable roof (pelana): ridge along x, width w (x), depth d (z), rise h, overhang ov. Base at y = 0. */
export function gableRoof(w, d, h, mat, { ov = 0.5, thick = 0.08, tile = 1.2, gableMat } = {}) {
  const g = new THREE.Group(), W = w + ov * 2, D = d / 2 + ov, slope = Math.hypot(D, h * (D / (d / 2)));
  const hh = h * (D / (d / 2)), ang = Math.atan2(hh, D);
  for (const s of [-1, 1]) {
    const geo = new THREE.BoxGeometry(W, thick, Math.hypot(D, hh)), uv = geo.attributes.uv, n = geo.attributes.normal;
    for (let i = 0; i < uv.count; i++) if (Math.abs(n.getY(i)) > 0.5) uv.setXY(i, uv.getX(i) * W / tile, uv.getY(i) * Math.hypot(D, hh) / tile);
    const p = new THREE.Mesh(geo, mat); p.rotation.x = s * ang; p.position.set(0, h - hh / 2 + thick, s * D / 2); p.castShadow = p.receiveShadow = true; g.add(p);
  }
  // ridge cap
  const ridge = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, W, 8), MAT.color('#8a3a22', 0.7)); ridge.rotation.z = Math.PI / 2; ridge.position.y = h + thick + 0.04; ridge.castShadow = true; g.add(ridge);
  // gable triangles
  const tri = new THREE.Shape(); tri.moveTo(-d / 2, 0); tri.lineTo(d / 2, 0); tri.lineTo(0, h); tri.closePath();
  for (const s of [-1, 1]) { const m = new THREE.Mesh(new THREE.ShapeGeometry(tri), gableMat || MAT.plaster('#e9e1cc')); m.rotation.y = s > 0 ? -Math.PI / 2 : Math.PI / 2; m.position.x = s * w / 2; m.receiveShadow = m.castShadow = true; g.add(m); }
  // fascia boards
  for (const s of [-1, 1]) { const f = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.18, Math.hypot(D, hh)), MAT.wood('#5a3a22')); f.rotation.x = s * ang; f.position.set(W / 2, h - hh / 2 + thick, s * D / 2); g.add(f); const f2 = f.clone(); f2.position.x = -W / 2; g.add(f2); }
  return g;
}

// ------------------------------------------------------------------ renderer, light, sky
export function makeRenderer(W, H, { shadows = true } = {}) {
  const r = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
  r.setSize(W, H); r.setPixelRatio(1);
  r.shadowMap.enabled = shadows; r.shadowMap.type = THREE.PCFSoftShadowMap;
  r.toneMapping = THREE.NeutralToneMapping; r.toneMappingExposure = 1.0; // Neutral keeps authored colours (sky, chars) close to their sRGB values r.outputColorSpace = THREE.SRGBColorSpace;
  return r;
}
/** gradient sky dome + painted clouds */
export function sky(scene, { top = '#5fa8e6', mid = '#a8d4f2', bot = '#f4e2c0', clouds = true, seed = 3 } = {}) {
  const c = canvas(1024, 512), g = c.getContext('2d'), r = rng(seed);
  const gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, top); gr.addColorStop(0.55, mid); gr.addColorStop(0.78, bot); gr.addColorStop(1, bot); g.fillStyle = gr; g.fillRect(0, 0, 1024, 512);
  if (clouds) for (let i = 0; i < 22; i++) { const x = r() * 1024, y = 120 + r() * 240, s = 30 + r() * 60; for (let k = 0; k < 7; k++) { const cx = x + (k - 3) * s * 0.55 + r() * 10, cy = y - Math.sin(k / 6 * Math.PI) * s * 0.4, rr = s * (0.45 + r() * 0.35); const cg = g.createRadialGradient(cx, cy - rr * 0.3, 0, cx, cy, rr); cg.addColorStop(0, 'rgba(255,255,255,.95)'); cg.addColorStop(0.7, 'rgba(240,244,250,.6)'); cg.addColorStop(1, 'rgba(230,236,246,0)'); g.fillStyle = cg; g.beginPath(); g.arc(cx, cy, rr, 0, 7); g.fill(); } }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.mapping = THREE.EquirectangularReflectionMapping;
  scene.background = t; scene.environment = t; scene.environmentIntensity = 0.45;
  return t;
}
/** night sky: deep blue gradient, stars, moon glow (returns texture; doesn't assign) */
export function skyNight(seed = 5) {
  const c = canvas(2048, 1024), g = c.getContext('2d'), r = rng(seed);
  const gr = g.createLinearGradient(0, 0, 0, 1024); gr.addColorStop(0, '#060a1e'); gr.addColorStop(0.5, '#13204a'); gr.addColorStop(0.72, '#2a3a6a'); gr.addColorStop(1, '#3a4670'); g.fillStyle = gr; g.fillRect(0, 0, 2048, 1024);
  for (let i = 0; i < 900; i++) { const y = r() * 560, a = 0.3 + r() * 0.7 * (1 - y / 700); g.fillStyle = `rgba(255,255,240,${a})`; const sz = r() < 0.06 ? 2.4 : 1.2; g.fillRect(r() * 2048, y, sz, sz); }
  const mx = 1536 + 40, my = 300, mg = g.createRadialGradient(mx, my, 10, mx, my, 160); mg.addColorStop(0, 'rgba(255,250,225,.9)'); mg.addColorStop(0.15, 'rgba(255,250,225,.35)'); mg.addColorStop(1, 'rgba(160,180,255,0)'); g.fillStyle = mg; g.fillRect(mx - 160, my - 160, 320, 320);
  g.fillStyle = '#fffbea'; g.beginPath(); g.arc(mx, my, 22, 0, 7); g.fill(); g.fillStyle = 'rgba(200,200,190,.5)'; g.beginPath(); g.arc(mx - 6, my - 4, 5, 0, 7); g.arc(mx + 7, my + 6, 4, 0, 7); g.fill();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.mapping = THREE.EquirectangularReflectionMapping; return t;
}
/** warm tropical daylight: sun + sky/ground hemisphere + soft fill. dir = sun direction (from), size = shadow box half-size */
export function daylight(scene, { dir = [-8, 14, 6], color = '#ffe6bf', k = 2.8, hemi = ['#d6ecff', '#8a6a48', 0.85], size = 18, target = [0, 0, 0], map = 2048 } = {}) {
  scene.add(new THREE.HemisphereLight(hemi[0], hemi[1], hemi[2]));
  const sun = new THREE.DirectionalLight(color, k); sun.position.set(target[0] + dir[0], target[1] + dir[1], target[2] + dir[2]); sun.target.position.set(...target);
  sun.castShadow = true; sun.shadow.mapSize.set(map, map); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.03; sun.shadow.radius = 4;
  Object.assign(sun.shadow.camera, { left: -size, right: size, top: size, bottom: -size, near: 0.5, far: 80 }); sun.shadow.camera.updateProjectionMatrix();
  scene.add(sun, sun.target);
  return sun;
}

// ------------------------------------------------------------------ 2D character billboard
/**
 * A bean character (Canvas2D rig) on a camera-facing plane. Height in metres (default 1.7 = full figure).
 * char.update(t, opts) redraws it; char.face(cam) turns it toward the camera (y-axis only).
 */
const _fw = new THREE.Vector3();
export function charBillboard(scene, { height = 1.7, res = 640, pos = [0, 0, 0], light = 0.72, step = 0 } = {}) {
  const asp = 0.8, ch = res, cw = Math.round(res * asp);               // canvas: figure ≈ 630 units tall + margins
  const c = canvas(cw, ch), g = c.getContext('2d');
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  const mat = new THREE.MeshStandardMaterial({ map: tex, emissiveMap: tex, emissive: new THREE.Color(1, 1, 1), emissiveIntensity: light, alphaTest: 0.5, side: THREE.DoubleSide, roughness: 1 });
  const unit = (ch - 14) / 760;                                          // canvas px per rig unit (figure 630 + room for tufts / hats)
  const mpu = height / 630, Hm = ch / unit * mpu, Wm = cw / unit * mpu;  // plane size so the rig's 630 units = `height` m
  const geo = new THREE.PlaneGeometry(Wm, Hm); geo.translate(0, Hm / 2 - 14 / ch * Hm, 0); // feet at the plane's local origin
  const mesh = new THREE.Mesh(geo, mat); mesh.position.set(...pos); mesh.castShadow = true;
  mesh.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: tex, alphaTest: 0.5 });
  mesh.userData.billboard = true; mesh.userData.bbRes = res; scene.add(mesh);
  // soft contact shadow blob (sun shadows from a flat card are thin when side-lit)
  const bc = canvas(128, 128), bg = bc.getContext('2d'), gr = bg.createRadialGradient(64, 64, 4, 64, 64, 62); gr.addColorStop(0, 'rgba(20,12,30,.55)'); gr.addColorStop(1, 'rgba(20,12,30,0)'); bg.fillStyle = gr; bg.fillRect(0, 0, 128, 128);
  const blob = new THREE.Mesh(new THREE.PlaneGeometry(height * 0.42, height * 0.18), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(bc), transparent: true, depthWrite: false }));
  blob.rotation.x = -Math.PI / 2; blob.position.set(pos[0], pos[1] + 0.012, pos[2]); blob.userData.billboard = true; scene.add(blob);
  let lastKey = '';
  const bubble = (text, left) => { // speech balloon beside the head (upper right, or upper left with sayLeft), in rig units
    // sayLeft 'topR': above the head but extending to the right (for a speaker near the left frame edge); '|' breaks lines
    g.save(); const lines = String(text).split('|'); let fs = lines.length > 1 ? 54 : 64; const setF = () => { g.font = `900 ${fs}px Inter, "Arial Black", sans-serif`; };
    setF(); const mw = () => Math.max(...lines.map((l) => g.measureText(l).width)); let tw = mw(); const halfW = cw / unit / 2 - 34;
    if (left !== 'top' && left !== 'topR' && 70 + tw + 50 > halfW) left = 'top';    // doesn't fit beside the head → centre it above
    const room = left === 'topR' ? halfW + 5 : halfW * 2;
    if ((left === 'top' || left === 'topR') && tw + 50 > room) { fs = Math.max(30, Math.floor(fs * (room - 70) / tw)); setF(); tw = mw(); }
    const lh = Math.round(fs * 1.05), bh = 92 + (lines.length - 1) * lh, bw = tw + 50, by = -760;   // extra lines grow downward (the canvas top is at -760)
    const bx = left === 'top' ? -bw / 2 : left === 'topR' ? -5 : left ? -70 - bw : 70;
    const tx = left === 'top' ? -25 : left === 'topR' ? 35 : left ? bx + bw - 40 : bx + 40, tip = left === 'top' ? 0 : left === 'topR' ? 5 : left ? bx + bw - 10 : bx + 10, tx2 = left === 'top' ? 25 : left === 'topR' ? 80 : left ? bx + bw - 80 : bx + 80;
    g.beginPath(); g.roundRect(bx, by, bw, bh, 40); g.moveTo(tx, by + bh - 4); g.lineTo(tip, by + bh + 46); g.lineTo(tx2, by + bh - 4);
    g.fillStyle = '#fff'; g.fill(); g.lineWidth = 9; g.strokeStyle = '#2b2233'; g.stroke(); g.fillStyle = '#c8202a'; g.textBaseline = 'middle';
    lines.forEach((l, i) => g.fillText(l, bx + 25, by + 46 + i * lh + 3)); g.restore();
  };
  const bbApi = {
    mesh, blob, height, mat,
    update(t, o = {}) {
      const tq = step ? Math.floor(t * step) / step : t, key = step ? tq + JSON.stringify(o) : '';
      if (step && key === lastKey) return; lastKey = key;               // background extras animate "on twos"
      g.clearRect(0, 0, cw, ch); g.save(); g.translate(cw / 2, ch - 14); g.scale(unit, unit); window.D.light = null;
      window.D.char(g, { x: 0, y: 0, s: 1, t: tq, shadow: false, ...o }); if (o.say) bubble(o.say, o.sayLeft); g.restore(); tex.needsUpdate = true;
    },
    place(x, y, z) { mesh.position.set(x, y, z); blob.position.set(x, y + 0.012, z); },
    // smooth fade (corridor / path ends) instead of popping: 1 = opaque card (alpha-tested), < 1 = blended
    fade(a) { a = Math.max(0, Math.min(1, a)); mesh.userData.alpha = a;
      if (a >= 0.999) { if (mat.transparent) { mat.transparent = false; mat.opacity = 1; mat.alphaTest = 0.5; mat.needsUpdate = true; } blob.material.opacity = 1; mesh.castShadow = true; return; }
      if (!mat.transparent) { mat.transparent = true; mat.alphaTest = 0.02; mat.needsUpdate = true; } mat.opacity = a; blob.material.opacity = a; mesh.castShadow = a > 0.5; },
    show(v) { mesh.visible = v; blob.visible = v; },
    // Parallel to the image plane (camera yaw), not toward the camera point: neighbouring cards never swing into each
    // other or into a table beside them, and a card at the frame edge is not foreshortened.
    face(cam) { cam.getWorldDirection(_fw); mesh.rotation.set(0, Math.atan2(-_fw.x, -_fw.z), 0); },
  };
  mesh.userData.fade = bbApi.fade; return bbApi;
}

/**
 * Smooth camera path: keys = [{t, pos:[x,y,z], look:[x,y,z], fov}] → sets cam at time t.
 * Monotone cubic (Fritsch–Carlson) through all keys, per component: the camera eases out of the first key and into the
 * last, but glides THROUGH the middle keys instead of braking to zero at each one (the old per-segment smoothstep made
 * multi-key paths stutter). Monotone = no overshoot, so a key where a coordinate turns around still stops cleanly.
 * The look target is kept on cam.userData.look for the lens-occlusion pass and QA.
 */
export function camPath(cam, keys, t) { const e = camEval(keys, t); camSet(cam, e.pos, e.look, e.fov); }
/** the camera of a W.cam key list at time t, without touching a camera: { pos, look, fov } (used by the corridor) */
export function camEval(keys, t) {
  const n = keys.length, f = (k) => k.fov || 38;
  if (n === 1 || t <= keys[0].t) return { pos: keys[0].pos, look: keys[0].look, fov: f(keys[0]) };
  if (t >= keys[n - 1].t) return { pos: keys[n - 1].pos, look: keys[n - 1].look, fov: f(keys[n - 1]) };
  let i = 0; while (i < n - 2 && t > keys[i + 1].t) i++;
  const ts = keys.map((k) => k.t), h = Math.max(1e-6, ts[i + 1] - ts[i]), u = (t - ts[i]) / h;
  const h00 = 2 * u ** 3 - 3 * u * u + 1, h10 = u ** 3 - 2 * u * u + u, h01 = -2 * u ** 3 + 3 * u * u, h11 = u ** 3 - u * u;
  const comp = (vals) => {                       // vals[j] = this component at key j
    const d = (j) => (vals[j + 1] - vals[j]) / Math.max(1e-6, ts[j + 1] - ts[j]);
    const tan = (j) => { if (j === 0 || j === n - 1) return 0; const a = d(j - 1), b = d(j); if (a * b <= 0) return 0;
      const w1 = 2 * (ts[j + 1] - ts[j]) + (ts[j] - ts[j - 1]), w2 = (ts[j + 1] - ts[j]) + 2 * (ts[j] - ts[j - 1]); return (w1 + w2) / (w1 / a + w2 / b); };
    return h00 * vals[i] + h10 * h * tan(i) + h01 * vals[i + 1] + h11 * h * tan(i + 1);
  };
  const v3 = (sel) => [0, 1, 2].map((c) => comp(keys.map((k) => sel(k)[c])));
  return { pos: v3((k) => k.pos), look: v3((k) => k.look), fov: comp(keys.map(f)) };
}
/**
 * Safe frame (user rule 2026-12-04, "objek utama harus di frame merah"): the bottom of a 9:16 Short belongs to the
 * captions and the platform UI, so the main subject must live in the band [top, bottom] of the frame height
 * (default 0.03 … 0.74). Applied as a lens shift + zoom-out on the camera's projection: whatever a camera key or
 * W.shot() frames in the classic full frame lands inside the band, the area under it shows only ground/foreground.
 * Every camera path, W.shot, lensBlock and frustum test sees the same projection, so nothing else has to know.
 */
export function safeFrame(cam, safe) {
  cam.userData.safe = safe || null;
  if (!cam.userData._upm) {
    const base = cam.updateProjectionMatrix.bind(cam); cam.userData._upm = base;
    cam.updateProjectionMatrix = function () {
      base(); const s = this.userData.safe; if (!s) return;
      const k = 1 / (s.bottom - s.top), T = this.near * Math.tan(this.fov * Math.PI / 360) / (this.zoom || 1);
      const top = T * (1 + 2 * s.top * k), hw = this.aspect * T * k;
      this.projectionMatrix.makePerspective(-hw, hw, top, top - 2 * T * k, this.near, this.far);
      this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
    };
  }
  cam.updateProjectionMatrix();
}
function camSet(cam, pos, look, fov) {
  cam.position.set(...pos); cam.lookAt(...look); (cam.userData.look ||= new THREE.Vector3()).set(...look);
  if (cam.fov !== fov) { cam.fov = fov; cam.updateProjectionMatrix(); }
}

/**
 * Subject-based shot key (house rule from the reference study, 2026-12-03): say WHAT to frame and engine finds WHERE
 * the camera goes. s: { t, x, z, y = 0 (feet), h = 1.6 (subject height), size: 'ws'|'fs'|'ms'|'mcu'|'cu' | frame height
 * in metres, az = 0 (deg, 0 = camera on +z looking −z, 90 = camera on +x), el = 8 (deg, + = above looking down),
 * mm = 50 (lens, long side of a 36 mm frame; 50 mm ≈ 40° vertical FOV), third = 0 (−1 / +1 puts the subject on the
 * left / right third), head = 0.24 (head top this far below the frame top), lift = 0 (raise the frame centre, m) }
 */
const SHOT = { ws: 3.2, fs: 1.7, ms: 1.15, mcu: 0.7, cu: 0.42 };
export function shot(s) {
  if (s.subj && !COMPOSE.off) return compose(s);
  const { t = 0, x = 0, z = 0, y = 0, h = 1.6, size = 'fs', az = 0, el = 8, mm = 50, third = 0, head = 0.24, lift = 0 } = s;
  const fov = 2 * Math.atan(18 / mm) * 180 / Math.PI, fH = typeof size === 'number' ? size : SHOT[size] * h;
  const dist = fH / 2 / Math.tan(fov * Math.PI / 360);
  const cy = Math.max(y + fH * 0.5 - 0.15, y + h * 1.04 - fH * (0.5 - head)) + lift;   // head near the upper third, feet in frame for ws/fs
  const a = az * Math.PI / 180, e = el * Math.PI / 180, dx = Math.sin(a), dz = Math.cos(a);
  const side = third * fH * (9 / 16) / 3;                                                 // shift the look so the subject sits on a third
  const look = [x - dz * side, cy, z + dx * side];
  return { t, fov, pos: [look[0] + dx * dist * Math.cos(e), cy + dist * Math.sin(e), look[2] + dz * dist * Math.cos(e)], look };
}

/**
 * Composition v3 (user ask 2026-12-09: "pelajari head room, framing, dll"). Used when a shot names its subject with
 * W.shot({ who: 'actorId' | ['a', 'b'], prop?, toward?, size, az, … }); the runtime resolves the actors into s.subj.
 * Rules (classic shot grammar, measured on the bean rig: eyes at 0.81 h, chin 0.63 h, shoulders 0.67 h, hem 0.31 h):
 *  - HEADROOM / EYE LINE: the eyes sit on the upper third line of the picture band (the safe frame, above captions);
 *    headroom never drops under 5 % of the frame (egg heads are never sliced) and never balloons (no "floating" heads).
 *  - CROP POINTS between joints, never on them: (bean heads are 37 % of the figure, so sizes are wider than live action) cu = head + chest, mcu = to the hem, ms = mid-shin, fs = head to toe
 *    with foot room, ws = the person small on the lower third with the place around them.
 *  - RULE OF THIRDS + LEAD ROOM: a subject looking or walking sideways goes on the third BEHIND its gaze, so the
 *    empty two thirds are in front of it (looking / walking room). Facing the lens = centred (direct address).
 *    `toward` (prop key or [x, z]) aims the gaze room at a gag prop; walkers get the full third.
 *  - TWO SUBJECTS (two actors, or an actor + a prop): each on its own third line; the frame widens until they fit.
 *  - ANGLE: default elevation by size (ws 12°, fs 7°, ms 4°, mcu/cu ≈ eye level), `low: true` = heroic/gag low angle.
 * Overrides: third (−1 … 1, 1 = subject exactly on the right third line), lead (0 = no gaze room), head (headroom
 * fraction), lift (m), el, mm. COMPOSE.off (?compose=0) falls back to the v2 centred framing for before/after QA.
 */
export const COMPOSE = { off: typeof location !== 'undefined' && /[?&]compose=0/.test(location.search), k: 1 / 0.71,
  thumb: typeof location !== 'undefined' && /[?&]thumb=1/.test(location.search) };   // thumb: covers drop the subject to the lower half (the title owns the top)
const SIZE3 = { ws: 3.2, fs: 1.4, ms: 1.05, mcu: 0.8, cu: 0.6 }, EL3 = { ws: 12, fs: 7, ms: 4, mcu: 2, cu: 1 }, EYE = 0.81;
function compose(s) {
  const { t = 0, subj, size = 'ms', az = 0, mm = 50, lift = 0, low = false } = s;
  const a = az * Math.PI / 180, dx = Math.sin(a), dz = Math.cos(a), rx = dz, rz = -dx;            // camera right = (cos az, −sin az)
  const fov = 2 * Math.atan(18 / mm) * 180 / Math.PI, aspW = (9 / 16) * (s.k || COMPOSE.k);       // picture band width / height
  const ppl = subj.filter((q) => !q.prop), main = ppl[0] || subj[0];
  const h = Math.max(...(ppl.length ? ppl : subj).map((q) => q.h)), y = Math.min(...subj.map((q) => q.y));
  let fH = typeof size === 'number' ? size : (SIZE3[size] || SIZE3.ms) * h;
  // horizontal: centre of the subjects in camera space, widen for two
  const cx = subj.reduce((v, q) => v + q.x, 0) / subj.length, cz = subj.reduce((v, q) => v + q.z, 0) / subj.length;
  const us = subj.map((q) => (q.x - cx) * rx + (q.z - cz) * rz);
  let off = 0;                                                                                    // screen offset of the group centre (m, + = right)
  if (subj.length > 1) {
    const sep = Math.max(...us) - Math.min(...us), wHalf = Math.max(...subj.map((q) => q.w || 0.25 * q.h));
    fH = Math.max(fH, Math.min((3 * sep) / aspW, fH * 1.5), (sep + 2.4 * wHalf) / aspW);            // each subject toward its third line, but never more than 1.5x the asked size
  } else {
    const dl = main.dir ? Math.hypot(main.dir[0], main.dir[1]) || 1 : 1, side = main.dir ? (main.dir[0] * rx + main.dir[1] * rz) / dl : 0;
    let g = s.lead === 0 ? 0 : Math.max(-1, Math.min(1, side * 1.4));                           // the sets turn the face by the same amount
    if (s.toward) g = Math.sign(((s.toward[0] - main.x) * rx + (s.toward[1] - main.z) * rz)) || 0;
    const th = s.third != null ? s.third : Math.abs(g) < 0.2 ? 0 : -Math.max(-1, Math.min(1, g * (main.walk ? 2 : 1.6)));
    off = th * fH * aspW / 6;                                                                      // third = ±1 → exactly on a third line
  }
  // vertical: eye line on the upper third, headroom clamped, feet in frame from fs up, lower third for ws
  const tall = Math.max(...subj.map((q) => q.y + q.h)), eyeY = (main.prop ? main.y + main.h * 0.6 : y + EYE * h);
  let top;
  if (s.head != null) top = Math.max(tall, y + h) + s.head * fH;
  else {
    const eyeTop = eyeY + fH / 3, wsTop = y + fH * 0.85, r = Math.max(0, Math.min(1, (fH / h - 1.4) / 0.8));
    top = eyeTop * (1 - r) + wsTop * r;
    top = Math.max(top, tall + 0.05 * fH);                                                         // min headroom (nothing sliced)
    top = Math.min(top, tall + 0.22 * fH + Math.max(0, fH - 1.6 * h) * 0.5);                      // no ballooning headroom on tight shots
    if (fH >= 1.2 * h && top - fH > y - 0.04 * fH) top = y + fH * 0.96;                            // feet in, with foot room
  }
  const cy = top - fH / 2 + lift + (COMPOSE.thumb ? fH * 0.36 : 0), el = (s.el != null ? s.el : low ? -6 : (EL3[size] ?? 6)) * Math.PI / 180;
  const dist = fH / 2 / Math.tan(fov * Math.PI / 360);
  const look = [cx - rx * off, cy, cz - rz * off];
  return { t, fov, pos: [look[0] + dx * dist * Math.cos(el), cy + dist * Math.sin(el), look[2] + dz * dist * Math.cos(el)], look };
}

/** true when an extra at (x, y, z) would block the lens: very close to the camera, or between camera and subject (anywhere in frame) */
const _lb = new THREE.Vector3();
export function lensBlock(cam, x, y, z) {
  if (cam.userData.corridor) return blockNow(cam, x, z, 0.3, CORR.LENS_PEOPLE) > 0.98;   // corridor mode: only fully blocking extras are skipped; the runtime fades the rest (no popping)
  const dxz = Math.hypot(x - cam.position.x, z - cam.position.z);
  if (dxz < 3.0 && Math.abs(y - cam.position.y) < 2.5) return true;
  const lk = cam.userData.look; if (!lk) return false;
  const subj = Math.hypot(lk.x - cam.position.x, lk.z - cam.position.z); if (dxz > subj - 0.8) return false;
  _lb.set(x, y + 0.9, z).project(cam); return Math.abs(_lb.x) < 0.95 && _lb.z < 1;   // nobody crosses between the lens and the subject plane anywhere in frame
}

// ------------------------------------------------------------------ post-processing
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
/** warm grade + vignette + subtle grain (runs after tone mapping, in display space) */
const GradeShader = {
  uniforms: { off: { value: 0 }, tDiffuse: { value: null }, warm: { value: 0.05 }, sat: { value: 1.3 }, con: { value: 0.14 }, vig: { value: 0.28 }, lift: { value: 0.0 }, grain: { value: 0.025 }, seed: { value: 0 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
  fragmentShader: `uniform sampler2D tDiffuse; uniform float warm, sat, con, vig, lift, grain, seed; varying vec2 vUv;
    float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)) + seed) * 43758.5453); }
    void main(){ vec4 c = texture2D(tDiffuse, vUv); vec3 col = c.rgb;
      float l = dot(col, vec3(0.299,0.587,0.114)); col = mix(vec3(l), col, sat);
      col += vec3(warm, warm*0.35, -warm*0.6) * (1.0 - l);          // warm the shadows/mids
      col = col * (1.0 - lift) + lift * vec3(0.10,0.07,0.12);        // lifted, slightly plum blacks (default 0: real blacks)
      col = clamp(col, 0.0, 1.0); col = mix(col, col * col * (3.0 - 2.0 * col), con);   // S-curve contrast (reference look: deep inks, punchy mids)
      vec2 d = vUv - 0.5; col *= 1.0 - vig * smoothstep(0.25, 0.85, length(d * vec2(1.0, 0.75)) * 1.25);
      col += (h(vUv * 1000.0) - 0.5) * grain;
      gl_FragColor = vec4(col, c.a); }`,
};
export function makePost(renderer, scene, cam, W, H, { ao = true, bloom = 0.35, grade = {} } = {}) {
  const comp = new EffectComposer(renderer); comp.setPixelRatio(1); comp.setSize(W, H);
  comp.addPass(new RenderPass(scene, cam));
  let gt = null;
  if (ao) { gt = new GTAOPass(scene, cam, W, H); gt.output = GTAOPass.OUTPUT.Default; gt.blendIntensity = ao === true ? 1 : ao; gt.updateGtaoMaterial({ radius: 0.5, distanceExponent: 1.5, thickness: 1.5, scale: 1.2, samples: 12 }); gt.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 6, rings: 2, samples: 12 }); comp.addPass(gt); }
  if (bloom) comp.addPass(new UnrealBloomPass(new THREE.Vector2(W / 2, H / 2), bloom, 0.55, 1.15)); // only truly hot pixels (bulbs, sun patches) bloom
  comp.addPass(new OutputPass());
  const gp = new ShaderPass(GradeShader); Object.entries(grade).forEach(([k, v]) => { gp.uniforms[k].value = v; }); if (grade.off !== 1) comp.addPass(gp);
  return { comp, gt, grade: gp.uniforms, render(t = 0) { gp.uniforms.seed.value = (t * 37.13) % 100; comp.render(); } };
}

// ------------------------------------------------------------------ particles (stateless / deterministic)
// Every particle is a pure function of time, so any frame renders identically in any worker.
// An emitter spawns particle i at ti = i / rate; its state at t is origin(ti) + v·age + ½·g·age².
const hash = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const PVS = `attribute float psize; attribute float palpha; attribute vec3 pcolor; varying float vA; varying vec3 vC;
  void main(){ vA = palpha; vC = pcolor; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_PointSize = psize * (600.0 / -mv.z); gl_Position = projectionMatrix * mv; }`;
const PFS = `uniform sampler2D map; varying float vA; varying vec3 vC; void main(){ vec4 t = texture2D(map, gl_PointCoord); gl_FragColor = vec4(vC, t.a * vA); if (gl_FragColor.a < 0.01) discard; }`;
export function particles(scene, max = 3000) {
  const pos = new Float32Array(max * 3), size = new Float32Array(max), alpha = new Float32Array(max), col = new Float32Array(max * 3);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('psize', new THREE.BufferAttribute(size, 1)); geo.setAttribute('palpha', new THREE.BufferAttribute(alpha, 1)); geo.setAttribute('pcolor', new THREE.BufferAttribute(col, 3));
  const c = canvas(64, 64), g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.45, 'rgba(255,255,255,.65)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  const mat = new THREE.ShaderMaterial({ uniforms: { map: { value: new THREE.CanvasTexture(c) } }, vertexShader: PVS, fragmentShader: PFS, transparent: true, depthWrite: false });
  const pts = new THREE.Points(geo, mat); pts.frustumCulled = false; scene.add(pts);
  let n = 0; const tmp = new THREE.Color();
  const put = (x, y, z, s, a, color) => { if (n >= max || a <= 0.003) return; pos[n * 3] = x; pos[n * 3 + 1] = y; pos[n * 3 + 2] = z; size[n] = s; alpha[n] = a; tmp.set(color); col[n * 3] = tmp.r; col[n * 3 + 1] = tmp.g; col[n * 3 + 2] = tmp.b; n++; };
  return {
    begin() { n = 0; },
    put,
    /** emitter: origin(ti) → {x,y,z} or null (inactive); v: [vx,vy,vz] base velocity; spread: random velocity; g: gravity (−y); life; rate/s;
     *  size [start, end]; alpha [start]; color; seed; floor: kill below y */
    emit(t, { origin, rate = 30, life = 1, v = [0, 2, 0], spread = [1, 1, 1], g = 9.8, size = [0.3, 0.6], alpha = 0.9, color = '#ffffff', seed = 1, floor = -1e9, drag = 0 }) {
      const i0 = Math.max(0, Math.floor((t - life) * rate)), i1 = Math.floor(t * rate);
      for (let i = i0; i <= i1; i++) {
        const ti = i / rate, age = t - ti; if (age < 0 || age > life) continue;
        const o = origin(ti, i); if (!o) continue;
        const h1 = hash(i * 3.1 + seed), h2 = hash(i * 7.3 + seed * 2), h3 = hash(i * 1.7 + seed * 3);
        const vx = (o.vx ?? v[0]) + (h1 - 0.5) * 2 * spread[0], vy = (o.vy ?? v[1]) + (h2 - 0.5) * 2 * spread[1], vz = (o.vz ?? v[2]) + (h3 - 0.5) * 2 * spread[2];
        const dk = drag ? (1 - Math.exp(-drag * age)) / drag : age;
        const y = o.y + vy * dk - 0.5 * g * age * age; if (y < floor) continue;
        const k = age / life; put(o.x + vx * dk, y, o.z + vz * dk, size[0] + (size[1] - size[0]) * k, alpha * (1 - k) * Math.min(1, age * 8), o.color || color);
      }
    },
    end() { for (const a of ['position', 'psize', 'palpha', 'pcolor']) geo.attributes[a].needsUpdate = true; geo.setDrawRange(0, n); },
    hash,
  };
}

// ------------------------------------------------------------------ static batching
import { mergeGeometries as mergeGeos } from 'three/addons/utils/BufferGeometryUtils.js';
/** Merge every static mesh inside `group` into one mesh per (material, shadow flags): a detailed prop made of
 *  dozens of boxes becomes a handful of draw calls. The group itself keeps its transform (so it can still move). */
export function bake(group) {
  group.updateMatrixWorld(true);
  const inv = new THREE.Matrix4().copy(group.matrixWorld).invert(), buckets = new Map(), dead = [];
  group.traverse((o) => {
    if (!o.isMesh || o.isInstancedMesh || o.isPoints || o.userData.noBake) return;
    for (let p = o.parent; p && p !== group; p = p.parent) if (p.userData && (p.userData.noBake || p.userData.spin)) return;
    const mat = o.material; if (Array.isArray(mat)) return;
    let g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone(); g.clearGroups();
    const keepColor = !!mat.vertexColors && !!g.attributes.color;
    for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k) && !(k === 'color' && keepColor)) g.deleteAttribute(k);
    if (!g.attributes.normal) g.computeVertexNormals();
    if (!g.attributes.uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
    g.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv, o.matrixWorld));
    const key = mat.uuid + (o.castShadow ? 'c' : '') + (o.receiveShadow ? 'r' : '') + (keepColor ? 'v' : '');
    if (!buckets.has(key)) buckets.set(key, { mat, cast: o.castShadow, recv: o.receiveShadow, geos: [] });
    buckets.get(key).geos.push(g); dead.push(o);
  });
  for (const o of dead) o.parent.remove(o);
  for (const b of buckets.values()) { const merged = mergeGeos(b.geos, false); if (!merged) continue; const m = new THREE.Mesh(merged, b.mat); m.castShadow = b.cast; m.receiveShadow = b.recv; group.add(m); }
  return group;
}

// ------------------------------------------------------------------ camera corridor (user rule 2026-12-04: "jangan
// nutupin kamera / subjek" + "reduce popping"). The runtime samples the scene's W.cam path (pure camEval, 32 samples
// over the whole scene) into cam.userData.corridor. block(sample, x, z, r) is a SMOOTH 0…1 measure of how much a
// thing of radius r at (x, z) gets in the way at that moment:
//   lens:    closer than LENS m to the lens (cards and props there are huge / sliced by the near plane);
//   subject: between the lens and the subject (0.7 m short of it) AND inside the subject's zone, the middle ZONE
//            of the frame width at that depth. Things in front but at the frame sides are allowed (foreground depth).
// Because it is continuous in position and time, an extra that drifts into the corridor FADES instead of popping, and
// anything that would block at ANY sample of the scene (dress props, crowd slots, vehicles) is simply never spawned
// for that scene (stable for the whole shot).
export const CORR = { LENS: 2.6, LENS_PEOPLE: 4.5, ZONE: 0.5, N: 32 };   // people cards closer than LENS_PEOPLE are huge and cut by the frame edge
function corrSample(pos, look, fov, aspect, safeK, t) {
  let fx = look[0] - pos[0], fz = look[2] - pos[2]; const ds = Math.hypot(fx, fz) || 1; fx /= ds; fz /= ds;
  return { t, px: pos[0], pz: pos[2], fx, fz, rx: -fz, rz: fx, ds, tanH: Math.tan(fov * Math.PI / 360) * aspect * safeK };
}
/** samples of a key list over [0, dur] (scene-local), tagged with story time tg = base + t */
export function corridor(keys, dur, base, aspect, safeK = 1, n = CORR.N) {
  const out = [];
  for (let i = 0; i <= n; i++) { const t = dur * i / n, e = camEval(keys, t); const s = corrSample(e.pos, e.look, e.fov, aspect, safeK, t); s.tg = base + t; out.push(s); }
  return out;
}
const cl01 = (v) => v < 0 ? 0 : v > 1 ? 1 : v;
export function block(s, x, z, r = 0.3, lensR = CORR.LENS) {
  const dx = x - s.px, dz = z - s.pz, D = dx * s.fx + dz * s.fz, X = dx * s.rx + dz * s.rz, dist = Math.hypot(dx, dz);
  const lens = D > -1.5 ? cl01((lensR - (dist - r)) / 0.8) : 0;
  if (D <= 0) return lens;
  const depth = cl01((s.ds - 0.7 - D) / 0.8), lat = cl01((CORR.ZONE * D * s.tanH + r - Math.abs(X)) / 0.6);
  return Math.max(lens, depth * lat);
}
/** worst block over the whole scene for a thing whose position may move: posAt(tg) → [x, z] (or a fixed [x, z]) */
export function blockAny(corr, posAt, r = 0.3, lensR) {
  let m = 0; for (const s of corr) { const p = typeof posAt === 'function' ? posAt(s.tg) : posAt; if (!p) continue; const b = block(s, p[0], p[1], r, lensR); if (b > m) { m = b; if (m >= 1) break; } } return m;
}
/** block against the camera as it is right now (the runtime stores the current sample on cam.userData.corrNow) */
export function blockNow(cam, x, z, r = 0.3, lensR) { const s = cam.userData.corrNow; return s ? block(s, x, z, r, lensR) : 0; }
export function corrNow(cam, aspect, safeK) {
  const lk = cam.userData.look; if (!lk) return null; const p = cam.position;
  return corrSample([p.x, p.y, p.z], [lk.x, lk.y, lk.z], cam.fov, aspect, safeK, 0);
}
