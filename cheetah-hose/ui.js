// ui.js — screen-space lettering: fat sticker captions (1930s poster lettering), title-card subtitles, speech bubbles, iris
import { C } from './cast.js';
import { hash, clamp, TAU } from '/core/lib.js';
const INK = '#24140C';
// fat letters: ink outline + offset shadow + cream face (from the rubber-hose demo ui.js, coloured)
export function fatText(g, text, cx, cy, size, { font = 'Shrikhand', face = C.cream, shadow = C.redD, track = 2, bounce = null } = {}) {
  g.save(); g.font = `${size}px ${font}`; g.textBaseline = 'alphabetic'; g.textAlign = 'left'; g.lineJoin = 'round';
  const ws = [...text].map(c => g.measureText(c).width + track), total = ws.reduce((a, b) => a + b, 0) - track;
  let x = cx - total / 2; const base = cy + size * .35;
  const gl = [...text].map((c, i) => { const o = { c, x, dy: bounce ? bounce(i) : 0 }; x += ws[i]; return o; });
  for (const L of gl) { g.fillStyle = shadow; g.strokeStyle = shadow; g.lineWidth = size * .2; g.strokeText(L.c, L.x + size * .07, base + L.dy + size * .08); g.fillText(L.c, L.x + size * .07, base + L.dy + size * .08); }
  for (const L of gl) { g.strokeStyle = INK; g.lineWidth = size * .16; g.strokeText(L.c, L.x, base + L.dy); }
  for (const L of gl) { g.fillStyle = face; g.fillText(L.c, L.x, base + L.dy); }
  g.restore(); return total;
}
// sticker caption: a spiky burst / banner behind fat letters; s = pop scale (0..1+), rot in radians, kind 'burst'|'banner'
export function sticker(g, text, cx, cy, size, { s = 1, rot = 0, bg = C.red, face = C.cream, shadow = C.redD, kind = 'banner', strike = 0 } = {}) {
  if (s <= .01) return null;
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.translate(cx, cy); g.rotate(rot); g.scale(s, s);
  g.font = `${size}px Shrikhand`; const tw = [...text].reduce((a, c) => a + g.measureText(c).width + 2, 0);
  const w = tw + size * 1.1, h = size * 1.7;
  g.lineJoin = 'round'; g.strokeStyle = INK; g.lineWidth = 9;
  if (kind === 'burst') {
    g.beginPath(); const n = 22; for (let i = 0; i <= n * 2; i++) { const a = i / (n * 2) * TAU, r = (i % 2 ? .78 : 1.0) * (1 + (hash(i * 3.1) - .5) * .12); const x = Math.cos(a) * w * .62 * r, y = Math.sin(a) * h * .82 * r; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.closePath();
  } else { g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, h * .28); }
  g.fillStyle = INK; g.save(); g.translate(8, 10); g.fill(); g.restore();
  g.fillStyle = bg; g.fill(); g.stroke();
  if (kind !== 'burst') { g.strokeStyle = C.cream; g.lineWidth = 3; g.beginPath(); g.roundRect(-w / 2 + 12, -h / 2 + 12, w - 24, h - 24, h * .2); g.stroke(); }
  fatText(g, text, 0, -size * .08, size, { face, shadow });
  if (strike > 0) { g.strokeStyle = INK; g.lineWidth = 34; g.lineCap = 'round'; const k = clamp(strike * 2); g.beginPath(); g.moveTo(-w * .5, -h * .5); g.lineTo(-w * .5 + w * k, -h * .5 + h * k); g.stroke(); g.strokeStyle = C.red; g.lineWidth = 22; g.stroke(); if (strike > .5) { const k2 = clamp(strike * 2 - 1); g.strokeStyle = INK; g.lineWidth = 34; g.beginPath(); g.moveTo(w * .5, -h * .5); g.lineTo(w * .5 - w * k2, -h * .5 + h * k2); g.stroke(); g.strokeStyle = C.red; g.lineWidth = 22; g.stroke(); } }
  g.restore();
  const R = Math.max(w, h) * .62 * s;   // conservative screen box
  return { x0: cx - w * .62 * s, x1: cx + w * .62 * s, y0: cy - h * .82 * s, y1: cy + h * .82 * s };
}
// title-card subtitle: dark teal plaque, cream double rule, IM Fell English SC; words = [{w, on}] (on = currently spoken)
export function subCard(g, lines, cx, cy, { size = 46, alpha = 1 } = {}) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = alpha;
  g.font = `${size}px "IM Fell English SC"`; g.textBaseline = 'middle';
  const sp = g.measureText(' ').width, lw = lines.map(L => L.reduce((a, x) => a + g.measureText(x.w).width, 0) + sp * (L.length - 1));
  const w = Math.max(...lw) + size * 1.6, lh = size * 1.18, h = lh * lines.length + size * .9, x0 = cx - w / 2, y0 = cy - h / 2;
  g.fillStyle = 'rgba(20,12,8,.55)'; g.beginPath(); g.roundRect(x0 + 6, y0 + 8, w, h, 20); g.fill();
  g.fillStyle = C.tealD; g.beginPath(); g.roundRect(x0, y0, w, h, 20); g.fill();
  g.strokeStyle = INK; g.lineWidth = 5; g.stroke();
  g.strokeStyle = C.cream; g.lineWidth = 2.4; g.beginPath(); g.roundRect(x0 + 9, y0 + 9, w - 18, h - 18, 14); g.stroke();
  g.lineWidth = 1; g.beginPath(); g.roundRect(x0 + 14, y0 + 14, w - 28, h - 28, 10); g.stroke();
  lines.forEach((L, i) => {
    let x = cx - lw[i] / 2; const y = y0 + size * .45 + lh * (i + .5);
    for (const x_ of L) { g.fillStyle = x_.on ? C.mustard : C.cream; g.fillText(x_.w, x, y); x += g.measureText(x_.w).width + sp; }
  });
  g.restore(); return { x0, y0, x1: x0 + w, y1: y0 + h };
}
// speech bubble with a tail toward (tx,ty)
export function bubble(g, text, cx, cy, size, tx, ty, s = 1) {
  if (s <= .01) return null;
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.translate(cx, cy); g.scale(s, s);
  g.font = `${size}px Shrikhand`; const w = g.measureText(text).width + size * 1.0, h = size * 1.5;
  g.fillStyle = C.cream; g.strokeStyle = INK; g.lineWidth = 7; g.lineJoin = 'round';
  g.beginPath(); g.ellipse(0, 0, w * .62, h * .72, 0, 0, TAU); g.fill(); g.stroke();
  const ax = (tx - cx) / s, ay = (ty - cy) / s; g.beginPath(); g.moveTo(-w * .12, h * .5); g.lineTo(ax, ay); g.lineTo(w * .12, h * .55); g.fill(); g.stroke();
  g.fillStyle = C.cream; g.beginPath(); g.ellipse(0, 0, w * .6 - 4, h * .7 - 4, 0, 0, TAU); g.fill();
  g.fillStyle = C.red; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 0, 4);
  g.restore(); return { x0: cx - w * .62 * s, x1: cx + w * .62 * s, y0: cy - h * .72 * s, y1: cy + h * .72 * s };
}
// iris: black frame with a circular hole (r → 0 closes)
export function iris(g, cx, cy, r) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#140C08';
  g.beginPath(); g.rect(0, 0, 1080, 1920); if (r > 0) g.arc(cx, cy, r, 0, TAU, true); g.fill('evenodd');
  if (r > 0) { g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.arc(cx, cy, r, 0, TAU); g.stroke(); }
  g.restore();
}
