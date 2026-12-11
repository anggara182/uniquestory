// bg.js — painted backgrounds (painted once, cached as a big image; backgrounds don't boil, thinner and softer lines than the cast)
// wash / withCanvas / makeBG adapted from Lemo-Opuscar styles/rubber-hose/demo/bg.js (MIT): colour instead of grey.
import * as T from './engine/toon.js';
import { C } from './cast.js';
import { mulberry, TAU } from '/core/lib.js';
const { shape, ell, arc, rr, rect, spline } = T;
export const GROUND = 1300, BGW = 4400;

export function wash(pts, col, o = {}) {
  const g = T.g, Pth = shape(pts, { fill: col, stroke: false, boil: 0 });
  const rnd = mulberry(o.seed ?? 7);
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.clip(Pth);
  const bb = pts.map(p => T.tx(p[0], p[1])), xs = bb.map(p => p[0]), ys = bb.map(p => p[1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const n = Math.min(140, Math.max(8, ((x1 - x0) * (y1 - y0)) / 9000 | 0));
  g.filter = 'blur(10px)';
  for (let i = 0; i < n; i++) { const r = 20 + rnd() * 90; g.fillStyle = rnd() > .5 ? `rgba(60,30,10,${.012 + rnd() * .025})` : `rgba(255,250,230,${.03 + rnd() * .05})`; g.beginPath(); g.ellipse(x0 + rnd() * (x1 - x0), y0 + rnd() * (y1 - y0), r, r * (.5 + rnd() * .6), rnd() * 3, 0, 7); g.fill(); }
  if ((o.edge ?? .14) > 0) { g.filter = 'blur(7px)'; g.strokeStyle = `rgba(60,30,12,${o.edge ?? .14})`; g.lineWidth = 26; g.stroke(Pth); }
  g.filter = 'none'; g.restore();
  if (o.line !== false) T.outline(Pth, o.lw ?? 3.4, o.lineCol ?? '#4A2E1E');
  return Pth;
}
function paperGrain(g, w, h, seed = 3) {
  const rnd = mulberry(seed); g.setTransform(1, 0, 0, 1, 0, 0);
  for (let i = 0; i < w * h / 900; i++) { g.fillStyle = rnd() > .5 ? 'rgba(60,30,10,.06)' : 'rgba(255,252,240,.06)'; g.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 2, 1 + rnd() * 2); }
}
function withCanvas(bg, fn) {
  const prev = T.g, oldB = T.BASE.slice(), oldL = T.S.lwScale, { PS, ox, oy } = bg;
  T.init(bg.cv); T.BASE.splice(0, 6, PS, 0, 0, PS, -ox * PS, -oy * PS); T.S.lwScale = PS; T.frame(0, { amp: 0 });
  const raw = () => T.g.setTransform(PS, 0, 0, PS, -ox * PS, -oy * PS);
  fn(T.g, raw); T.g.setTransform(1, 0, 0, 1, 0, 0);
  paperGrain(T.g, bg.cv.width, bg.cv.height, ox + 3);
  T.BASE.splice(0, 6, ...oldB); T.S.lwScale = oldL; T.init(prev.canvas);
}
function makeBG(x0, y0, x1, y1, PS) { const cv = document.createElement('canvas'); cv.width = Math.round((x1 - x0) * PS); cv.height = Math.round((y1 - y0) * PS); return { cv, ox: x0, oy: y0, PS, w: x1 - x0, h: y1 - y0 }; }
// draw a background for camera cam {x,y,z} (world point at the frame centre); scroll = horizontal pan of the painting (wraps)
export function drawBG(sg, bg, cam, scroll = 0) {
  const z = cam.z, ox = 540 - cam.x * z, oy = 960 - cam.y * z;
  sg.save(); sg.setTransform(z, 0, 0, z, ox, oy);
  let x = bg.ox - (scroll % bg.w); if (x > cam.x - 540 / z) x -= bg.w;
  for (; x < cam.x + 540 / z; x += bg.w) sg.drawImage(bg.cv, x, bg.oy, bg.w, bg.h);
  sg.restore();
}
export const camBase = cam => [cam.z, 0, 0, cam.z, 540 - cam.x * cam.z, 960 - cam.y * cam.z];

function acacia(x, y, k, seed) {
  wash([[x - 10 * k, y], [x - 6 * k, y - 150 * k], [x - 40 * k, y - 200 * k], [x - 30 * k, y - 206 * k], [x, y - 170 * k], [x + 34 * k, y - 214 * k], [x + 44 * k, y - 206 * k], [x + 8 * k, y - 150 * k], [x + 12 * k, y]], '#6B4A2E', { seed, edge: 0, lw: 2.6 });
  wash(spline([[x - 150 * k, y - 196 * k], [x - 90 * k, y - 250 * k], [x, y - 262 * k], [x + 110 * k, y - 252 * k], [x + 160 * k, y - 204 * k], [x + 40 * k, y - 188 * k], [x - 60 * k, y - 186 * k]], true, 6), '#6F8A3B', { seed: seed + 1, edge: .2, lw: 2.6 });
}
// Savanna: sky bands, a painted sun halo, purple-teal far hills, acacias, golden grass, earth strip. Seamless horizontally (ends match).
function savanna(g, raw, road, seedBase) {
  const W = BGW, rnd = mulberry(seedBase);
  const sky = ['#F9E9BE', '#F7DFA8', '#F5D293', '#F2C47E'];
  sky.forEach((c, i) => wash(rect(-20, -20 + i * 230, W + 40, 236), c, { line: false, seed: 40 + i, edge: 0 }));
  // clouds (flat cartoon puffs)
  for (let i = 0; i < 7; i++) { const cx = 300 + i * 620 + rnd() * 200, cy = 180 + rnd() * 360, k = .7 + rnd() * .6; wash(spline([[cx - 120 * k, cy + 20 * k], [cx - 90 * k, cy - 30 * k], [cx - 30 * k, cy - 60 * k], [cx + 40 * k, cy - 50 * k], [cx + 110 * k, cy - 20 * k], [cx + 130 * k, cy + 22 * k]], true, 6), '#FFF6DC', { seed: 60 + i, edge: .06, lw: 2.4 }); }
  // far hills: smooth wave, periodic in W
  const hill = (base, amp, col, sd, f) => { const pts = [[-20, GROUND]]; for (let x = -20; x <= W + 20; x += 40) pts.push([x, base - amp * (.55 + .45 * Math.sin(x / W * TAU * f + sd))]); pts.push([W + 20, GROUND]); wash(pts, col, { seed: sd * 10 | 0, edge: .1, lw: 2.6 }); };
  hill(1040, 150, '#B38FA0', 1.3, 3); hill(1120, 110, '#8FA08A', 4.1, 5);
  // golden grass field
  wash(rect(-20, 1110, W + 40, GROUND - 1100), '#E3B85C', { seed: 81, edge: 0, line: false });
  for (let i = 0; i < 9; i++) acacia(200 + i * 480 + rnd() * 160, 1150 + rnd() * 40, .7 + rnd() * .5, 90 + i * 3);
  raw(); g.strokeStyle = 'rgba(120,80,30,.35)'; g.lineWidth = 3;
  for (let i = 0; i < 260; i++) { const x = rnd() * W, y = 1130 + rnd() * 160; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 4, y - 16 - rnd() * 14); g.stroke(); }
  if (road) {
    wash(rect(-20, GROUND - 20, W + 40, 40), '#9C8C6E', { seed: 83, edge: 0 });
    wash(rect(-20, GROUND + 20, W + 40, 300), C.road, { seed: 84, edge: .1, line: false });
    raw(); g.fillStyle = '#F6E9C4'; for (let x = 0; x < W; x += 220) g.fillRect(x, GROUND + 162, 120, 16);
    wash(rect(-20, GROUND + 320, W + 40, 320), '#D6A25E', { seed: 85, edge: 0 });
  } else {
    wash(rect(-20, GROUND - 4, W + 40, 640), C.earth, { seed: 86, edge: .08 });
    raw(); for (let i = 0; i < 140; i++) { g.fillStyle = `rgba(120,70,30,${.15 + rnd() * .2})`; g.beginPath(); g.ellipse(rnd() * W, GROUND + 30 + rnd() * 580, 6 + rnd() * 16, 3 + rnd() * 6, 0, 0, TAU); g.fill(); }
  }
}
export function paintSavanna() { const bg = makeBG(0, 0, BGW, 1920, 1); withCanvas(bg, (g, raw) => savanna(g, raw, false, 5)); return bg; }
export function paintRoad() { const bg = makeBG(0, 0, BGW, 1920, 1); withCanvas(bg, (g, raw) => savanna(g, raw, true, 9)); return bg; }

// Sunburst (drawn live, turns slowly): rays alternate two colours; a floor band below
export function sunburst(sg, cx, cy, t, c1, c2, n = 18) {
  sg.save(); sg.setTransform(1, 0, 0, 1, 0, 0);
  sg.fillStyle = c1; sg.fillRect(0, 0, 1080, 1920);
  sg.fillStyle = c2; const a0 = t * .12;
  for (let i = 0; i < n; i++) { const a = a0 + i / n * TAU, b = a + TAU / n / 2; sg.beginPath(); sg.moveTo(cx, cy); sg.lineTo(cx + Math.cos(a) * 3000, cy + Math.sin(a) * 3000); sg.lineTo(cx + Math.cos(b) * 3000, cy + Math.sin(b) * 3000); sg.closePath(); sg.fill(); }
  const gr = sg.createRadialGradient(cx, cy, 60, cx, cy, 1300); gr.addColorStop(0, 'rgba(255,248,225,.55)'); gr.addColorStop(1, 'rgba(255,248,225,0)');
  sg.fillStyle = gr; sg.fillRect(0, 0, 1080, 1920);
  sg.restore();
}
