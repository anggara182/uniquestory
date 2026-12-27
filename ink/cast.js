// ink/cast.js — v4 characters: big head, thick ink line, bar eyes, patterned clothes, stick limbs (reference look).
// person(g, look, pose, t) paints one figure into a W×H canvas with the feet at (0,0), 1 unit = 1 px, height ≈ 600.
import { THREE, ink, INK, rnd, clamp, lerp, shade } from './kit.js';

const LW = 13;
const stroke = (g, w = LW) => { g.lineWidth = w; g.strokeStyle = INK; g.lineJoin = g.lineCap = 'round'; g.stroke(); };
const fillS = (g, c, w = LW) => { g.fillStyle = c; g.fill(); if (w) stroke(g, w); };
const P = (g, pts, close = true) => { g.beginPath(); pts.forEach((p, i) => p.length === 2 ? (i ? g.lineTo(...p) : g.moveTo(...p)) : p.length === 4 ? g.quadraticCurveTo(...p) : g.bezierCurveTo(...p)); if (close) g.closePath(); };

/** arm/leg: two-bone limb from a to b, bending to side `bend` */
function limb(g, ax, ay, bx, by, len, bend, w, col) {
  const dx = bx - ax, dy = by - ay, d = Math.min(Math.hypot(dx, dy), len * 0.999), h = Math.sqrt(Math.max(0, (len / 2) ** 2 - (d / 2) ** 2)) * bend, D = Math.hypot(dx, dy) || 1, k = d / D;
  const ex = ax + dx * k, ey = ay + dy * k, mx = (ax + ex) / 2 - dy / D * h, my = (ay + ey) / 2 + dx / D * h;
  g.beginPath(); g.moveTo(ax, ay); g.lineTo(mx, my); g.lineTo(ex, ey); g.lineJoin = g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = w + 10; g.stroke(); if (col) { g.strokeStyle = col; g.lineWidth = w - 6; g.stroke(); }
  return [ex, ey];
}
function pattern(g, kind, col, y0, y1) { // inside a clip
  if (kind === 'songket') { for (let y = y0 + 16, j = 0; y < y1; y += 34, j++) { g.strokeStyle = col; g.lineWidth = 4; g.beginPath(); for (let x = -140; x <= 140; x += 18) g.lineTo(x, y + ((x / 18 | 0) + j & 1 ? 0 : 13)); g.stroke(); if (j % 2) { g.fillStyle = col; for (let x = -130; x < 140; x += 36) { g.beginPath(); g.moveTo(x, y - 9); g.lineTo(x + 7, y - 1); g.lineTo(x, y + 7); g.lineTo(x - 7, y - 1); g.fill(); } } } }
  if (kind === 'kotak') { g.strokeStyle = col; g.lineWidth = 7; for (let x = -140; x < 140; x += 32) { g.beginPath(); g.moveTo(x, y0); g.lineTo(x, y1); g.stroke(); } for (let y = y0 + 10; y < y1; y += 32) { g.beginPath(); g.moveTo(-150, y); g.lineTo(150, y); g.stroke(); } }
  if (kind === 'garis') { g.fillStyle = col; for (let y = y0 + 14; y < y1; y += 38) g.fillRect(-150, y, 300, 15); }
  if (kind === 'bunga') { for (let i = 0; i < 26; i++) { const x = -120 + (i % 6) * 48 + ((i / 6 | 0) & 1) * 24, y = y0 + 18 + (i / 6 | 0) * 40; g.fillStyle = col; for (let k = 0; k < 5; k++) { g.beginPath(); g.arc(x + Math.cos(k * 1.257) * 7, y + Math.sin(k * 1.257) * 7, 5, 0, 7); g.fill(); } } }
}
/**
 * look: { skin, hair: 'pendek'|'sanggul'|'panjang'|'jilbab'|'peci'|'songkok'|'botak'|'ikat', hairCol, top, topPat, topPatCol, bottom, botPat, botPatCol, beard, brow, sarung, sash, h, flower, wet }
 * pose: { eyes: 'bar'|'happy'|'wide'|'closed'|'sad'|'down', mouth: 'none'|'smile'|'open'|'o'|'flat'|'sad'|'grin', look: -1..1, tilt, armL: [x,y], armR: [x,y] (hand targets, from the shoulder, +y up), walk: phase|null, lean, squash, sit, brow: -1..1, front: fn(g), sweat }
 */
export function person(g, L, p, t) {
  const skin = L.skin || '#f2c79a', breathe = Math.sin(t * 2.1 + (L.seed || 0)) * 2.5, legs = p.sit ? 0 : 92, hipY = -legs, bodyH = L.kid ? 120 : 172, shY = hipY - bodyH - breathe, sw = 46;
  g.save(); if (p.lean) g.rotate(p.lean);
  const wk = p.walk == null ? null : p.walk * Math.PI * 2, bob = wk == null ? 0 : Math.abs(Math.sin(wk)) * -9; g.translate(0, bob);
  // legs
  if (p.swim) { for (const s of [-1, 1]) limb(g, s * 20, hipY + 10, s * 26 + Math.sin(t * 9 + s) * 34, -bob + 6, 120, s * 0.4, 15, skin); }
  else if (!p.sit) for (const s of [-1, 1]) { const f = wk == null ? s * 24 : Math.sin(wk + (s > 0 ? Math.PI : 0)) * 44, up = wk == null ? 0 : Math.max(0, Math.cos(wk + (s > 0 ? Math.PI : 0))) * 22; const [fx, fy] = limb(g, s * 20, hipY - 6, f, -6 - up - bob, 104, 0.2, 13, L.pants ? L.bottom : null);
    g.beginPath(); g.ellipse(fx + 9 * Math.sign(p.look || 0.01), fy + 2, 21, 11, 0, 0, 7); fillS(g, L.shoe || skin, 9); }
  else for (const s of [-1, 1]) { const sg = Math.sin(t * 2.4 + s) * 8; limb(g, s * 24, -18, s * 30 + (p.dangle ? sg : s * 44), p.dangle ? 84 : 10, p.dangle ? 110 : 96, -s * 0.6, 15, skin); }
  // back arm layer
  const shL = [-sw + 6, shY + 34], shR = [sw - 6, shY + 34], hand = (e) => { g.beginPath(); g.arc(e[0], e[1], 15, 0, 7); fillS(g, skin, 9); };
  const arm = (s, a) => { const q = s < 0 ? shL : shR, sl = L.sleeve === undefined ? L.top : L.sleeve; const e = limb(g, q[0], q[1], q[0] + a[0], q[1] - a[1], 150, a[2] ?? s * -1, 17, sl || skin); hand(e); return e; };
  const sway = Math.sin(t * 1.9 + (L.seed || 0)) * 5, aL = p.armL || [-32 + (wk == null ? 0 : Math.sin(wk) * 40), -128 + sway], aR = p.armR || [32 - (wk == null ? 0 : Math.sin(wk) * 40), -128 - sway];
  if (p.backArms) { arm(-1, aL); arm(1, aR); }
  // lower body: sarong or shorts
  const botTop = hipY - bodyH * 0.42, bw = L.sarung ? 72 : 60;
  if (L.top !== 'none' || L.bottom) { const lower = () => P(g, [[-52, botTop - 6], [52, botTop - 6], [bw, hipY + (L.sarung ? 46 : 14), bw, hipY + (L.sarung ? 48 : 16)], [0, hipY + (L.sarung ? 60 : 22), -bw, hipY + (L.sarung ? 48 : 16)]]); lower(); g.save(); g.fillStyle = L.bottom || '#3a3a4a'; g.fill(); g.clip(); pattern(g, L.botPat, L.botPatCol, botTop, hipY + 60); const gr = g.createLinearGradient(-bw, 0, bw, 0); gr.addColorStop(0, 'rgba(0,0,0,.28)'); gr.addColorStop(0.35, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,.34)'); g.fillStyle = gr; g.fillRect(-100, botTop - 10, 200, 220); g.restore(); lower(); stroke(g); }
  // torso
  const torso = () => P(g, [[-40, shY], [0, shY - 14, 40, shY], [54, shY + 40, 58, botTop + 12], [0, botTop + 28, -58, botTop + 12], [-54, shY + 40, -40, shY]]); torso(); g.save(); g.fillStyle = L.top === 'none' ? skin : L.top; g.fill(); g.clip(); pattern(g, L.topPat, L.topPatCol, shY, botTop + 20);
  { const gr = g.createLinearGradient(-58, 0, 58, 0); gr.addColorStop(0, 'rgba(0,0,0,.25)'); gr.addColorStop(0.4, 'rgba(255,255,255,.06)'); gr.addColorStop(1, 'rgba(0,0,0,.32)'); g.fillStyle = gr; g.fillRect(-80, shY - 20, 160, bodyH + 40); }
  if (L.sash) { g.strokeStyle = L.sash; g.lineWidth = 30; g.beginPath(); g.moveTo(-44, shY); g.lineTo(52, botTop + 20); g.stroke(); g.strokeStyle = INK; g.lineWidth = 5; for (const o of [-16, 16]) { g.beginPath(); g.moveTo(-44 + o, shY - o * 0.4); g.lineTo(52 + o, botTop + 20 - o * 0.4); g.stroke(); } }
  if (L.buttons) { g.fillStyle = L.buttons; for (let k = 0; k < 3; k++) { g.beginPath(); g.arc(0, shY + 40 + k * 30, 6, 0, 7); g.fill(); } }
  if (L.top === 'none') { g.strokeStyle = shade(skin, -0.3); g.lineWidth = 5; g.beginPath(); g.moveTo(-26, shY + 46); g.quadraticCurveTo(-12, shY + 56, 0, shY + 46); g.quadraticCurveTo(12, shY + 56, 26, shY + 46); g.stroke(); }
  g.restore(); torso(); stroke(g);
  if (p.mid) p.mid(g, { shY, hipY });
  // head
  g.save(); const hy = shY - 92; g.translate((p.look || 0) * 6, hy + 78); g.rotate((p.tilt || 0) + Math.sin(t * 1.3 + (L.seed || 0)) * 0.018); g.translate(0, -78); g.scale(1 + (p.squash || 0) * 0.08, 1 - (p.squash || 0) * 0.08);
  const R = 112, lx = (p.look || 0) * 34, HC = L.hairCol || '#231a1c', hd = () => { g.beginPath(); g.ellipse(0, 0, R, R * 0.93, 0, 0, 7); };
  if (L.hair === 'panjang') { P(g, [[-112, -30], [-150, 110, -112, 178], [-60, 200, 0, 170], [70, 200, 116, 176], [150, 100, 112, -30]]); fillS(g, HC); }
  if (L.hair === 'jilbab') { P(g, [[-122, -10], [-140, 120, -92, 164], [0, 196, 92, 164], [140, 120, 122, -10], [110, -128, 0, -128], [-110, -128, -122, -10]]); fillS(g, HC); }
  if (L.hair === 'sanggul') { g.beginPath(); g.arc(-lx * 0.5 - 8, -122, 44, 0, 7); fillS(g, HC); }
  if (L.hair !== 'jilbab') for (const s of [-1, 1]) { g.beginPath(); g.ellipse(s * 106 - lx * 0.25, 14, 20, 26, 0, 0, 7); fillS(g, skin, 11); }
  hd(); g.save(); g.fillStyle = skin; g.fill(); g.clip(); { const gr = g.createRadialGradient(-26, -30, 30, 0, 0, 125); gr.addColorStop(0, 'rgba(255,255,255,.16)'); gr.addColorStop(0.65, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(120,40,10,.34)'); g.fillStyle = gr; g.fillRect(-130, -130, 260, 260); }
  if (L.beard) { g.fillStyle = L.beard; g.beginPath(); g.moveTo(-120, 22); g.quadraticCurveTo(-60, 30, -44 + lx, 44); g.quadraticCurveTo(lx, 26, 44 + lx, 44); g.quadraticCurveTo(70, 30, 120, 22); g.lineTo(120, 130); g.lineTo(-120, 130); g.fill(); stroke(g, 7); }
  if (L.blush || p.blush) { g.fillStyle = 'rgba(235,90,80,.35)'; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(lx + s * 62, 40, 20, 12, 0, 0, 7); g.fill(); } }
  g.restore(); hd(); stroke(g);
  // hair on top
  if (L.hair === 'pendek' || L.hair === 'ikat' || L.hair === 'sanggul' || L.hair === 'panjang') {
    const fr = L.hair === 'pendek' || L.hair === 'ikat'; g.beginPath(); g.moveTo(-116, 4); g.bezierCurveTo(-140, -90, -70, -140, 0, -134); g.bezierCurveTo(78, -142, 138, -84, 116, 4);
    if (fr) { const n = 6; for (let k = 0; k <= n; k++) { const x = 108 - k * 216 / n; g.lineTo(x + 14, -34 + (k % 2) * 6 - Math.sin(k / n * Math.PI) * 26); if (k < n) g.lineTo(x - 12, -18 + (k % 2) * 12 - Math.sin((k + .5) / n * Math.PI) * 26); } }
    else { g.quadraticCurveTo(92, -56, lx * 0.6 + 6, -72); g.quadraticCurveTo(-90, -56, -116, 4); }
    g.closePath(); fillS(g, HC); g.strokeStyle = 'rgba(255,255,255,.16)'; g.lineWidth = 6; for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(-60 + k * 26, -112); g.quadraticCurveTo(-52 + k * 26, -96, -62 + k * 30, -78); g.stroke(); }
    if (L.hair === 'ikat') { g.beginPath(); g.moveTo(-119, -26); g.quadraticCurveTo(0, -78, 119, -26); g.lineTo(119, -58); g.quadraticCurveTo(0, -112, -119, -58); g.closePath(); fillS(g, L.band || '#c8403a', 10); P(g, [[112, -46], [160, -66], [150, -36], [166, -16]]); fillS(g, L.band || '#c8403a', 9); }
    if (L.flower) for (let k = 0; k < 5; k++) { g.beginPath(); g.arc(84 + Math.cos(k * 1.257) * 15, -74 + Math.sin(k * 1.257) * 15, 12, 0, 7); fillS(g, L.flower, 5); }
  }
  if (L.hair === 'jilbab') { g.beginPath(); g.ellipse(lx * 0.3, 8, 128, 122, 0, 0, 7); g.ellipse(lx * 0.35, 14, 88, 82, 0, 0, 7, true); g.fillStyle = HC; g.fill('evenodd'); g.beginPath(); g.ellipse(lx * 0.35, 14, 88, 82, 0, 0, 7); stroke(g, 9); }
  if (L.hair === 'botak') { g.fillStyle = L.hairCol || '#e8e4dc'; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(s * 104, -14, 22, 40, s * 0.2, 0, 7); fillS(g, L.hairCol || '#e8e4dc', 9); } }
  if (L.hair === 'songkok') { g.beginPath(); g.moveTo(-108, -34); g.quadraticCurveTo(0, -76, 108, -34); g.lineTo(98, -142); g.quadraticCurveTo(0, -172, -98, -142); g.closePath(); fillS(g, L.hat || '#22222e'); g.strokeStyle = L.hatTrim || '#e8b83a'; g.lineWidth = 9; g.beginPath(); g.moveTo(-103, -54); g.quadraticCurveTo(0, -96, 103, -54); g.stroke(); }
  if (L.hair === 'belanda') { g.beginPath(); g.ellipse(0, -52, 158, 26, 0, 0, 7); fillS(g, '#3a2a30'); g.beginPath(); g.moveTo(-84, -56); g.quadraticCurveTo(-80, -168, 0, -160); g.quadraticCurveTo(80, -168, 84, -56); g.quadraticCurveTo(0, -34, -84, -56); fillS(g, '#3a2a30'); g.strokeStyle = '#f0c24a'; g.lineWidth = 11; g.beginPath(); g.moveTo(-82, -68); g.quadraticCurveTo(0, -46, 82, -68); g.stroke(); P(g, [[60, -110], [130, -190, 160, -110], [130, -120, 78, -80]]); fillS(g, '#f4f0e6', 8); }
  if (L.hair === 'sorban') { P(g, [[-118, -26], [-140, -150, 0, -156], [140, -150, 118, -26], [0, -84, -118, -26]]); fillS(g, L.hat || '#f6f0e0'); g.strokeStyle = 'rgba(90,70,60,.45)'; g.lineWidth = 6; for (const [x0, x1] of [[-96, 40], [-60, 84], [-14, 108]]) { g.beginPath(); g.moveTo(x0, -58 - (x0 + 96) * 0.12); g.quadraticCurveTo((x0 + x1) / 2, -110, x1, -128 + (x1 - 40) * 0.6); g.stroke(); } }
  if (L.hair === 'mahkota') { P(g, [[-104, -36], [0, -74, 104, -36], [112, -140], [60, -106], [0, -186], [-60, -106], [-112, -140]]); fillS(g, '#f4c23a'); for (const x of [-56, 0, 56]) { g.beginPath(); g.arc(x, -82 + Math.abs(x) * 0.16, 11, 0, 7); fillS(g, '#d8382e', 6); } }
  if (L.hair === 'topi') { g.beginPath(); g.moveTo(-170, -44); g.quadraticCurveTo(0, -240, 170, -44); g.quadraticCurveTo(0, 4, -170, -44); g.closePath(); fillS(g, '#dcae5a'); g.strokeStyle = 'rgba(80,40,10,.5)'; g.lineWidth = 4; for (let k = -3; k <= 3; k++) { g.beginPath(); g.moveTo(0, -140); g.lineTo(k * 44, -34); g.stroke(); } }
  if (L.goggles) { for (const s of [-1, 1]) { g.beginPath(); g.ellipse(lx + s * 40, 6, 42, 40, 0, 0, 7); fillS(g, 'rgba(150,220,240,.55)', 11); } g.beginPath(); g.moveTo(-108, 0); g.lineTo(lx - 80, 4); g.moveTo(lx + 80, 4); g.lineTo(108, 0); stroke(g, 12); }
  // face
  const blink = ((t + (L.seed || 0) * 1.7) % 3.3) < 0.11, E = blink && !['happy', 'closed'].includes(p.eyes) ? 'closed' : p.eyes || 'bar', ey = L.goggles ? 6 : 12 + (p.lookY || 0) * 18;
  g.strokeStyle = g.fillStyle = '#17100f'; g.lineCap = 'round';
  for (const s of [-1, 1]) { const x = lx + s * 36; g.beginPath();
    if (E === 'bar') { g.lineWidth = 15; g.moveTo(x, ey - 17); g.lineTo(x, ey + 17); g.stroke(); }
    if (E === 'closed') { g.lineWidth = 9; g.moveTo(x - 16, ey + 4); g.lineTo(x + 16, ey + 4); g.stroke(); }
    if (E === 'happy') { g.lineWidth = 11; g.moveTo(x - 17, ey + 8); g.quadraticCurveTo(x, ey - 22, x + 17, ey + 8); g.stroke(); }
    if (E === 'wide') { g.ellipse(x, ey, 27, 31, 0, 0, 7); g.fillStyle = '#fffdf6'; g.fill(); g.lineWidth = 8; g.stroke(); g.beginPath(); g.fillStyle = '#17100f'; g.arc(x + (p.look || 0) * 9, ey, 10, 0, 7); g.fill(); }
    if (E === 'sad') { g.lineWidth = 14; g.moveTo(x, ey - 10); g.lineTo(x, ey + 16); g.stroke(); }
    const br = p.brow ?? (E === 'sad' ? 0.8 : E === 'wide' ? 0.3 : 0); if (br || L.brow) { g.beginPath(); g.strokeStyle = L.brow || '#2a1c1a'; g.lineWidth = L.brow ? 12 : 9; const yy = ey - 40 - Math.abs(br) * 6; g.moveTo(x - 18, yy + s * -br * 9 * 1); g.lineTo(x + 18, yy + s * br * 9); g.stroke(); g.strokeStyle = '#17100f'; } }
  const my = 58, mo = p.mouth || 'none'; g.lineWidth = 9; g.beginPath();
  if (mo === 'smile') { g.moveTo(lx - 20, my - 4); g.quadraticCurveTo(lx, my + 14, lx + 20, my - 4); g.stroke(); }
  if (mo === 'flat') { g.moveTo(lx - 15, my); g.lineTo(lx + 15, my); g.stroke(); }
  if (mo === 'sad') { g.moveTo(lx - 18, my + 7); g.quadraticCurveTo(lx, my - 10, lx + 18, my + 7); g.stroke(); }
  if (mo === 'o') { g.ellipse(lx, my + 2, 14, 18, 0, 0, 7); g.fillStyle = '#5a1a1c'; g.fill(); g.lineWidth = 7; g.stroke(); }
  if (mo === 'open' || mo === 'talk') { const op = mo === 'talk' ? 0.35 + 0.65 * Math.abs(Math.sin(t * 11 + (L.seed || 0))) : 1; g.moveTo(lx - 26, my - 8); g.quadraticCurveTo(lx, my - 2, lx + 26, my - 8); g.quadraticCurveTo(lx + 20, my + 24 * op, lx, my + 26 * op); g.quadraticCurveTo(lx - 20, my + 24 * op, lx - 26, my - 8); g.fillStyle = '#6a1c20'; g.fill(); g.lineWidth = 7; g.stroke(); }
  if (mo === 'grin') { g.roundRect(lx - 28, my - 10, 56, 24, 11); g.fillStyle = '#fffdf6'; g.fill(); g.lineWidth = 7; g.stroke(); g.beginPath(); g.moveTo(lx - 26, my + 2); g.lineTo(lx + 26, my + 2); g.lineWidth = 4; g.stroke(); }
  if (p.sweat) { const q = (t * 0.9) % 1; P(g, [[-88, -18 + q * 50], [-108, 14 + q * 50, -88, 18 + q * 50], [-68, 14 + q * 50, -88, -18 + q * 50]]); g.globalAlpha = 1 - q; fillS(g, '#9adcf5', 6); g.globalAlpha = 1; }
  g.restore();
  if (!p.backArms) { arm(-1, aL); arm(1, aR); }
  if (p.front) p.front(g, { shY, hipY, L: [shL[0] + aL[0], shL[1] - aL[1]], R: [shR[0] + aR[0], shR[1] - aR[1]] });
  g.restore();
}
/** goat, side view facing +x. pose: { chew: 0..1 speed, item: 'kertas'|'kardus'|'baju'|null, head: angle, eyes: 'wide', walk, sad } */
export function goat(g, L, p, t) {
  const c = L.col || '#f3ead8', wk = p.walk == null ? 0 : p.walk * 6.283; const bobx = Math.sin(t * 1.7) * 2;
  for (const [x, ph, back] of [[-88, 0, 1], [66, 3.1, 1], [-66, 3.1, 0], [90, 0, 0]]) { const f = p.walk == null ? 0 : Math.sin(wk + ph) * 26; P(g, [[x - 13, -112], [x + 13, -112], [x + 11 + f, -4], [x - 11 + f, -4]]); fillS(g, back ? shade(c, -0.2) : c, 10); P(g, [[x - 13 + f, -16], [x + 13 + f, -16], [x + 15 + f, 0], [x - 14 + f, 0]]); fillS(g, '#3a2c2a', 8); }
  P(g, [[-122, -170], [-160, -200 + Math.sin(t * 9) * 12, -150, -214 + Math.sin(t * 9) * 12], [-120, -214, -104, -188]]); fillS(g, c, 10);
  const body = () => P(g, [[-126, -150], [-134, -218, -60, -218], [40, -226, 104, -206], [130, -150, 100, -108], [0, -84, -92, -100], [-124, -110, -126, -150]]); body(); g.save(); g.fillStyle = c; g.fill(); g.clip(); g.fillStyle = L.spot || '#8a5a3a'; for (const [x, y, r] of [[-70, -190, 40], [20, -130, 34], [80, -196, 26]]) { g.beginPath(); g.ellipse(x, y, r * 1.2, r, 0.4, 0, 7); g.fill(); } const gr = g.createLinearGradient(0, -220, 0, -90); gr.addColorStop(0.4, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(60,20,0,.4)'); g.fillStyle = gr; g.fillRect(-150, -230, 300, 150); g.restore(); body(); stroke(g);
  g.save(); g.translate(98, -200 + bobx); g.rotate((p.head || 0));
  P(g, [[-30, 30], [-10, -60], [40, -70], [44, 24]]); fillS(g, c, 11);
  g.translate(38, -84); const ch = p.chew ? Math.sin(t * 15) : 0;
  for (const s of [-18, 8]) { P(g, [[s - 8, -48], [s - 40, -104, s - 72, -112], [s - 40, -80, s + 12, -46]]); fillS(g, '#6a5648', 9); }
  P(g, [[-44, -30], [-92, -30 + Math.sin(t * 3) * 6, -104, 0], [-70, 6, -38, -8]]); fillS(g, shade(c, -0.12), 9);
  P(g, [[-50, -8], [-52, -62, 6, -60], [60, -50, 92, -10], [104, 16, 80, 26], [30, 34, -20, 34], [-46, 26, -50, -8]]); fillS(g, c, 12);
  // jaw + food
  if (p.item) { g.save(); g.translate(82, 22); g.rotate(ch * 0.09); const q = clamp(p.left ?? 1); if (p.item === 'kertas') { P(g, [[-6, -8], [80 * q + 10, -26], [96 * q + 8, 46], [4, 40]]); fillS(g, '#fdfcf4', 9); g.strokeStyle = '#8a92a8'; g.lineWidth = 5; for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(16, -4 + k * 15); g.lineTo(18 + 58 * q, -14 + k * 15); g.stroke(); } }
    if (p.item === 'kardus') { P(g, [[-10, -40], [120 * q + 4, -52], [126 * q + 4, 58], [-2, 62]]); fillS(g, '#c8935a', 10); g.fillStyle = '#8a5a30'; g.font = '900 30px Inter'; g.save(); g.scale(1, 1); if (q > 0.6) g.fillText('MI INSTAN', 4, 14, 100 * q); g.restore(); }
    if (p.item === 'baju') { const w = Math.sin(t * 5) * 10; P(g, [[-4, -10], [40, -34], [70, -20], [100, -36], [150, 10 + w], [122, 40 + w], [108, 26], [112, 120 + w], [30, 124 - w], [28, 30]]); fillS(g, L.shirt || '#e0483e', 10); g.fillStyle = '#fff'; g.font = '900 44px Inter'; g.fillText('10', 46, 84); } g.restore(); }
  P(g, [[20, 20], [60, 26 + ch * 5, 84, 22], [70, 48 + ch * 9, 40, 44 + ch * 7], [22, 38, 20, 20]]); fillS(g, shade(c, -0.08), 9); P(g, [[34, 44 + ch * 6], [44, 84 + ch * 8], [58, 42 + ch * 6]]); fillS(g, '#e8dcc4', 8);
  g.beginPath(); g.arc(78, 2, 5, 0, 7); g.fillStyle = INK; g.fill();
  if (p.eyes === 'wide') { g.beginPath(); g.arc(14, -24, 21, 0, 7); fillS(g, '#fffdf4', 8); g.beginPath(); g.fillStyle = INK; g.fillRect(6, -28, 16, 8); } else if (p.eyes === 'happy') { g.beginPath(); g.moveTo(-2, -18); g.quadraticCurveTo(14, -42, 30, -18); stroke(g, 10); } else { g.beginPath(); g.moveTo(14, -36); g.lineTo(14, -12); stroke(g, 14); }
  if (p.sad) { g.beginPath(); g.moveTo(-6, -48); g.lineTo(28, -56); stroke(g, 9); }
  g.restore();
}
export function fish(g, L, p, t) { const f = Math.sin(t * 12 + (L.seed || 0)) * 16; P(g, [[-60, 0], [-112, -44 + f], [-100, 0], [-112, 44 + f]]); fillS(g, L.fin || '#f08a2a', 9); P(g, [[-70, 0], [-10, -66, 70, -14], [92, 0, 70, 14], [-10, 66, -70, 0]]); g.save(); g.fillStyle = L.col || '#ffb52e'; g.fill(); g.clip(); g.fillStyle = L.stripe || '#fff4d8'; for (const x of [-30, 14]) g.fillRect(x, -70, 18, 140); g.restore(); stroke(g, 10); g.beginPath(); g.arc(52, -8, 9, 0, 7); g.fillStyle = INK; g.fill(); }

/** cow, side view facing +x */
export function cow(g, L, p, t) {
  const c = L.col || '#a86a3c', d = shade(c, -0.25);
  for (const [x, b] of [[-96, 1], [74, 1], [-70, 0], [100, 0]]) { P(g, [[x - 17, -130], [x + 17, -130], [x + 13, -4], [x - 13, -4]]); fillS(g, b ? d : c, 11); P(g, [[x - 15, -20], [x + 15, -20], [x + 17, 0], [x - 17, 0]]); fillS(g, '#2f2426', 8); }
  g.beginPath(); g.moveTo(-138, -230); g.quadraticCurveTo(-176, -170, -160 + Math.sin(t * 4) * 14, -90); stroke(g, 20); g.strokeStyle = c; g.lineWidth = 8; g.stroke(); g.beginPath(); g.ellipse(-160 + Math.sin(t * 4) * 14, -84, 12, 20, 0, 0, 7); fillS(g, '#2f2426', 6);
  P(g, [[-140, -160], [-150, -256, -60, -252], [60, -262, 126, -244], [156, -170, 118, -122], [0, -92, -104, -112], [-140, -124, -140, -160]]); fillS(g, c);
  g.save(); g.translate(146, -262 + Math.sin(t * 1.6) * 3); g.rotate(p.head || 0);
  for (const s of [-1, 1]) { P(g, [[s * 34, -58], [s * 92, -70, s * 78, -126], [s * 60, -92, s * 18, -72]]); fillS(g, '#f0e6cc', 9); P(g, [[s * 50, -38], [s * 116, -50, s * 112, -10], [s * 80, 0, s * 48, -14]]); fillS(g, d, 9); }
  P(g, [[-58, -50], [0, -90, 58, -50], [64, 20, 40, 56], [0, 74, -40, 56], [-64, 20, -58, -50]]); fillS(g, c); g.beginPath(); g.ellipse(0, 44, 52, 32, 0, 0, 7); fillS(g, '#f2c0a8', 10); g.fillStyle = INK; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(s * 19, 40, 6, 9, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(s * 26, -30); g.lineTo(s * 26, -4); stroke(g, 14); }
  if (p.sad) for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 40, -46); g.lineTo(s * 14, -56); stroke(g, 8); }
  if (L.hias) { for (let k = -4; k <= 4; k++) { g.beginPath(); g.arc(k * 15, -66 - (16 - k * k) * 1.5, 13, 0, 7); fillS(g, ['#f0506a', '#ffd23f', '#fff6e0'][(k + 9) % 3], 6); } for (let k = 0; k < 9; k++) { const a = 0.35 + k * 0.305; g.beginPath(); g.arc(Math.cos(a) * 78, 24 + Math.sin(a) * 88, 14, 0, 7); fillS(g, ['#ffd23f', '#f0506a', '#fff6e0'][k % 3], 6); } } g.restore();
}
/** water buffalo, side view facing +x: grey, wide swept horns. pose.mouth 'talk' | eyes 'wide' */
export function kerbau(g, L, p, t) {
  const c = L.col || '#6a6a78', d = shade(c, -0.25), wk = p.walk == null ? null : p.walk * 6.283;
  for (const [x, b, ph] of [[-100, 1, 0], [80, 1, 3.1], [-72, 0, 3.1], [108, 0, 0]]) { const f = wk == null ? 0 : Math.sin(wk + ph) * 26; P(g, [[x - 21, -130], [x + 21, -130], [x + 15 + f, -4], [x - 15 + f, -4]]); fillS(g, b ? d : c, 11); P(g, [[x - 17 + f, -20], [x + 17 + f, -20], [x + 19 + f, 0], [x - 19 + f, 0]]); fillS(g, '#2f2a32', 8); }
  g.beginPath(); g.moveTo(-146, -230); g.quadraticCurveTo(-184, -170, -164 + Math.sin(t * 4) * 14, -96); stroke(g, 20); g.strokeStyle = c; g.lineWidth = 8; g.stroke();
  P(g, [[-150, -160], [-164, -268, -60, -262], [60, -280, 134, -252], [170, -170, 124, -116], [0, -78, -108, -106], [-150, -122, -150, -160]]); fillS(g, c); g.beginPath(); g.ellipse(-10, -118, 96, 22, 0, 0, 7); g.fillStyle = 'rgba(255,255,255,.12)'; g.fill();
  g.save(); g.translate(156, -262 + Math.sin(t * 1.6) * 3); g.rotate(p.head || 0);
  for (const s of [-1, 1]) { P(g, [[s * 30, -62], [s * 150, -70, s * 168, -150], [s * 110, -118, s * 24, -98]]); fillS(g, '#d8ccb0', 10); P(g, [[s * 52, -38], [s * 118, -34, s * 112, 4], [s * 80, 8, s * 48, -10]]); fillS(g, d, 9); }
  P(g, [[-62, -54], [0, -98, 62, -54], [70, 24, 44, 66], [0, 84, -44, 66], [-70, 24, -62, -54]]); fillS(g, c); g.beginPath(); g.ellipse(0, 50, 56, 34, 0, 0, 7); fillS(g, '#8f8a96', 10); g.fillStyle = INK; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(s * 20, 42, 7, 9, 0, 0, 7); g.fill(); }
  if (p.mouth) { const m = p.mouth === 'talk' ? 4 + 9 * Math.abs(Math.sin(t * 11)) : 10; g.beginPath(); g.ellipse(0, 66, 20, m, 0, 0, 7); g.fillStyle = '#5a1a1c'; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke(); }
  for (const s of [-1, 1]) { if (p.eyes === 'wide') { g.beginPath(); g.arc(s * 27, -20, 19, 0, 7); fillS(g, '#fffdf4', 8); g.beginPath(); g.arc(s * 27 + 3, -18, 7, 0, 7); g.fillStyle = INK; g.fill(); } else if (p.eyes === 'closed') { g.beginPath(); g.moveTo(s * 40, -16); g.lineTo(s * 14, -16); stroke(g, 10); } else { g.beginPath(); g.moveTo(s * 27, -34); g.lineTo(s * 27, -6); stroke(g, 14); } if (p.sad) { g.beginPath(); g.moveTo(s * 44, -44); g.lineTo(s * 12, -60); stroke(g, 9); } }
  if (p.sweat) { const q = (t * 0.9) % 1; P(g, [[70, -40 + q * 50], [52, -10 + q * 50, 70, -4 + q * 50], [88, -10 + q * 50, 70, -40 + q * 50]]); g.globalAlpha = 1 - q; fillS(g, '#9adcf5', 6); g.globalAlpha = 1; } g.restore();
}
/** horse, side view facing +x */
export function kuda(g, L, p, t) {
  const c = L.col || '#f6f2ea', d = shade(c, -0.18), mane = L.mane || '#e8b84a', wk = p.walk == null ? null : p.walk * 6.283;
  for (const [x, b, ph] of [[-96, 1, 0.6], [84, 1, 3.7], [-72, 0, 3.7], [104, 0, 0.6]]) { const f = wk == null ? 0 : Math.sin(wk + ph) * 52; g.beginPath(); g.moveTo(x, -150); g.lineTo(x + f * 0.4, -80); g.lineTo(x + f, -10); stroke(g, 40); g.strokeStyle = b ? d : c; g.lineWidth = 22; g.stroke(); g.beginPath(); g.ellipse(x + f + 4, -6, 20, 12, 0, 0, 7); fillS(g, '#3a2c2a', 8); }
  P(g, [[-118, -210], [-210, -230 + Math.sin(t * 6) * 16, -200, -90 + Math.sin(t * 5) * 14], [-160, -130, -126, -160]]); fillS(g, mane, 11);
  P(g, [[-128, -170], [-140, -250, -50, -240], [40, -236, 104, -260], [150, -190, 110, -130], [0, -112, -96, -122], [-130, -130, -128, -170]]); fillS(g, c);
  P(g, [[60, -224], [108, -330, 128, -388], [190, -396, 178, -330], [160, -240, 124, -160]]); fillS(g, c); P(g, [[64, -236], [90, -330, 128, -404], [96, -400, 78, -360], [40, -300, 36, -236]]); fillS(g, mane, 10);
  P(g, [[122, -392], [170, -420, 206, -372], [262, -330, 262, -296], [246, -272, 212, -290], [160, -300, 128, -340]]); fillS(g, c); P(g, [[132, -396], [126, -444], [160, -408]]); fillS(g, c, 10); g.beginPath(); g.moveTo(184, -372); g.lineTo(184, -350); stroke(g, 13); g.beginPath(); g.arc(246, -304, 5, 0, 7); g.fillStyle = INK; g.fill();
}
/** crocodile, side view facing +x; pose.salute lifts the front leg */
export function buaya(g, L, p, t) {
  const c = L.col || '#5f9a4a', b = '#d8e0a0', sw = Math.sin(t * 3 + (L.seed || 0)) * 12;
  P(g, [[-130, -40], [-250, -50, -300, -70 + sw], [-250, -96, -130, -112]]); fillS(g, c); for (const x of [-90, 60]) { P(g, [[x - 20, -50], [x + 24, -50], [x + 34, -4], [x - 26, -4]]); fillS(g, shade(c, -0.15), 10); }
  P(g, [[-150, -76], [-110, -140, 0, -134], [90, -136, 130, -100], [130, -44, 60, -34], [-60, -26, -130, -36], [-160, -50, -150, -76]]); fillS(g, c); P(g, [[-120, -44], [0, -62, 110, -48], [60, -30, -60, -26]]); g.fillStyle = b; g.fill(); for (let k = 0; k < 6; k++) { P(g, [[-110 + k * 38, -126 - (k % 3) * 3], [-94 + k * 38, -156], [-78 + k * 38, -126]]); fillS(g, shade(c, -0.25), 8); }
  g.save(); g.translate(120, -88); g.rotate(p.head || 0); const m = p.open ? 0.24 : 0.03; g.save(); g.rotate(m); P(g, [[-20, 4], [80, 6, 170, 14], [168, 38, 60, 36], [-10, 34, -20, 4]]); fillS(g, shade(c, -0.08)); g.restore(); g.save(); g.rotate(-m); P(g, [[-30, 6], [-40, -60, 24, -62], [70, -34, 168, -28], [186, -4, 168, 6]]); fillS(g, c); for (let k = 0; k < 6; k++) { P(g, [[40 + k * 22, 5], [48 + k * 22, 20], [57 + k * 22, 5]]); fillS(g, '#fffdf4', 5); } g.beginPath(); g.arc(12, -58, 21, 0, 7); fillS(g, '#fffdf4', 9); g.beginPath(); g.arc(18, -58, 8, 0, 7); g.fillStyle = INK; g.fill(); g.restore(); g.restore();
}
/** a sack with legs and a face; L.label is painted on it */
export function karung(g, L, p, t) {
  const wk = p.walk == null ? null : p.walk * 6.283, bob = wk == null ? 0 : -Math.abs(Math.sin(wk)) * 14; for (const s of [-1, 1]) { const f = wk == null ? s * 40 : Math.sin(wk + (s > 0 ? 3.14 : 0)) * 56, up = wk == null ? 0 : Math.max(0, Math.cos(wk + (s > 0 ? 3.14 : 0))) * 26; limb(g, s * 40, -110 + bob, f + s * 14, -8 - up, 130, 0.3, 16, null); g.beginPath(); g.ellipse(f + s * 14 + 12, -6 - up, 28, 13, 0, 0, 7); fillS(g, '#c8403a', 9); }
  g.save(); g.translate(0, bob); g.rotate(wk == null ? 0 : Math.sin(wk) * 0.05); P(g, [[-104, -380], [0, -352, 104, -380], [150, -330, 158, -210], [160, -100, 100, -84], [0, -66, -100, -84], [-160, -100, -158, -210], [-150, -330, -104, -380]]); fillS(g, L.col || '#e0c890'); P(g, [[-90, -376], [-120, -440, -50, -430], [0, -410, 50, -432], [120, -440, 90, -376], [0, -350, -90, -376]]); fillS(g, L.col || '#e0c890'); g.beginPath(); g.moveTo(-96, -378); g.quadraticCurveTo(0, -350, 96, -378); stroke(g, 22); g.strokeStyle = '#a8562a'; g.lineWidth = 11; g.stroke();
  g.fillStyle = '#8a3a26'; g.textAlign = 'center'; g.font = '900 58px Inter'; g.fillText(L.label || 'PADI', 0, -128, 220); const lx = (p.look || 0) * 22; for (const s of [-1, 1]) { g.beginPath(); if (p.eyes === 'happy') { g.moveTo(lx + s * 44 - 18, -262); g.quadraticCurveTo(lx + s * 44, -292, lx + s * 44 + 18, -262); stroke(g, 12); } else { g.ellipse(lx + s * 44, -268, 26, 30, 0, 0, 7); fillS(g, '#fffdf4', 9); g.beginPath(); g.arc(lx + s * 44 + (p.look || 0) * 9, -268, 10, 0, 7); g.fillStyle = INK; g.fill(); } } g.beginPath(); g.moveTo(lx - 24, -214); g.quadraticCurveTo(lx, -192, lx + 24, -214); stroke(g, 10); g.restore();
}
/** hen / rooster, side view facing +x; pose.peck 0..1 */
export function ayam(g, L, p, t) {
  const c = L.col || '#c8602e', q = p.peck ?? Math.max(0, Math.sin(t * 2.2 + (L.seed || 0))) ** 3, wk = p.walk == null ? 0 : Math.sin(p.walk * 6.283) * 26;
  for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 18, -130); g.lineTo(s * 18 + s * wk, -8); g.lineTo(s * 18 + s * wk + 34, -4); stroke(g, 22); g.strokeStyle = '#f0b03a'; g.lineWidth = 9; g.stroke(); }
  for (const [a, l, k] of [[-0.9, 190, -0.3], [-0.55, 200, -0.15], [-0.2, 170, 0]]) { g.save(); g.translate(-90, -210); g.rotate(a); g.beginPath(); g.ellipse(-l * 0.42, 0, l * 0.5, 30, 0, 0, 7); fillS(g, shade(L.tail || '#2f5a4a', k), 11); g.restore(); }
  g.beginPath(); g.ellipse(0, -200, 136, 98, -0.12, 0, 7); fillS(g, c); P(g, [[-90, -220], [-20, -262, 50, -214], [30, -140, -40, -140], [-90, -160, -90, -220]]); fillS(g, shade(c, -0.18), 10);
  g.save(); g.translate(92, -240); g.rotate(q * 1.5); P(g, [[-44, 24], [-22, -110], [54, -112], [50, 30]]); fillS(g, shade(c, 0.12), 11); g.translate(18, -130); P(g, [[-34, -44], [-30, -92, -8, -60], [4, -104, 20, -62], [44, -92, 44, -40]]); fillS(g, '#d8302e', 9); g.beginPath(); g.arc(0, 0, 60, 0, 7); fillS(g, shade(c, 0.12), 12); P(g, [[52, -18], [106, 4], [52, 22]]); fillS(g, '#f4c23a', 9); g.beginPath(); g.ellipse(44, 44, 14, 26, 0, 0, 7); fillS(g, '#d8302e', 8); g.beginPath(); g.moveTo(18, -20); g.lineTo(18, 6); stroke(g, 13); g.restore();
}
/** sitting cat, front view */
export function cat(g, L, p, t) {
  const c = L.col || '#f0a040', d = shade(c, -0.25), w = Math.sin(t * 2.6) * 26;
  g.beginPath(); g.moveTo(70, -30); g.quadraticCurveTo(170, -30, 140 + w * 0.4, -130 + w * 0.3); stroke(g, 44); g.strokeStyle = c; g.lineWidth = 24; g.stroke();
  P(g, [[-88, 0], [-110, -150, -40, -200], [40, -200, 40, -200], [110, -150, 88, 0]]); fillS(g, c); g.beginPath(); g.ellipse(0, -76, 46, 66, 0, 0, 7); g.fillStyle = '#fff4dc'; g.fill(); for (const s of [-1, 1]) { g.beginPath(); g.ellipse(s * 44, -10, 34, 20, 0, 0, 7); fillS(g, '#fff4dc', 10); }
  g.save(); g.translate(0, -272); g.rotate(Math.sin(t * 1.5) * 0.05); for (const s of [-1, 1]) { P(g, [[s * 104, -20], [s * 112, -136], [s * 28, -84]]); fillS(g, c); P(g, [[s * 88, -58], [s * 92, -104], [s * 52, -78]]); g.fillStyle = '#f2a0a0'; g.fill(); }
  g.beginPath(); g.ellipse(0, 0, 118, 98, 0, 0, 7); fillS(g, c); g.strokeStyle = d; g.lineWidth = 13; g.lineCap = 'round'; for (const x of [-26, 0, 26]) { g.beginPath(); g.moveTo(x, -84); g.lineTo(x * 0.8, -52); g.stroke(); } g.beginPath(); g.ellipse(0, 36, 50, 34, 0, 0, 7); g.fillStyle = '#fff4dc'; g.fill();
  for (const s of [-1, 1]) { g.beginPath(); if (p.eyes === 'happy') { g.moveTo(s * 46 - 19, 4); g.quadraticCurveTo(s * 46, -26, s * 46 + 19, 4); } else { g.moveTo(s * 46, -18); g.lineTo(s * 46, 12); } stroke(g, 13); for (const k of [-1, 1]) { g.beginPath(); g.moveTo(s * 66, 34 + k * 6); g.lineTo(s * 134, 30 + k * 18); stroke(g, 6); } }
  P(g, [[-12, 18], [12, 18], [0, 32]]); fillS(g, '#e06a6a', 6); g.beginPath(); g.moveTo(-24, 40); g.quadraticCurveTo(-10, 54, 0, 36); g.quadraticCurveTo(10, 54, 24, 40); stroke(g, 8); g.restore();
}

// ---------- cards ------------------------------------------------------------------------------------
const CW = 640, CH = 800, PXH = 560; // canvas; PXH px = the figure's height in metres (opt.h)
export function makeCast(scene) {
  const cards = new Map(), used = new Set(), v = new THREE.Vector3();
  const get = (id, rs) => { let c = cards.get(id); if (!c) { const cv = document.createElement('canvas'); cv.width = CW * rs; cv.height = CH * rs; const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.generateMipmaps = true; tex.minFilter = THREE.LinearMipmapLinearFilter; tex.anisotropy = 4;
      const m = ink('#fff', { map: tex, line: 0, basic: true, alphaTest: 0.5, side: THREE.DoubleSide }), mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), m); mesh.castShadow = true; mesh.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: tex, alphaTest: 0.5 }); scene.add(mesh);
      c = { cv, g: cv.getContext('2d'), tex, mesh, key: '' }; cards.set(id, c); } return c; };
  return { mesh: (id) => cards.get(id)?.mesh, begin() { used.clear(); },
    /** put(id, painter, look, pose, [x, y, z], { h, flip, res, t, bright }) — t is stepped to 12 fps here */
    put(id, painter, look, pose, pos, o = {}) {
      const c = get(id, o.res || 1); used.add(id); const t = Math.floor((o.t || 0) * 12 + 1e-4) / 12, rs = o.res || 1; const key = JSON.stringify([look, pose, painter === fish || painter === goat || !o.still ? t : 0]);
      if (key !== c.key || pose.front || pose.mid) { c.key = key; const g = c.g; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, c.cv.width, c.cv.height); g.setTransform(rs, 0, 0, rs, CW / 2 * rs, (CH - 110) * rs); painter(g, look, pose, t); c.tex.needsUpdate = true; }
      const k = (o.h || 1.6) / PXH, m = c.mesh; m.visible = true; m.scale.set(CW * k * (o.flip ? -1 : 1), CH * k * (o.sy || 1), 1); m.userData.p = [pos[0], pos[1] + (CH / 2 - 110) * k * (o.sy || 1), pos[2]]; m.rotation.z = 0; m.userData.roll = o.roll || 0; m.material.color.set(o.tint || '#ffffff');
    },
    end(cam) { for (const [id, c] of cards) { c.mesh.visible = used.has(id); if (!c.mesh.visible) continue; c.mesh.position.set(...c.mesh.userData.p); v.copy(cam.position).sub(c.mesh.position); c.mesh.rotation.set(0, Math.atan2(v.x, v.z), 0); const el = Math.atan2(v.y, Math.hypot(v.x, v.z)); c.mesh.rotateX(-clamp(el, -0.3, 0.3)); if (c.mesh.userData.roll) c.mesh.rotateZ(c.mesh.userData.roll); } },
  };
}
