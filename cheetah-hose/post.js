// post.js — 1930s print look for a vertical colour film: gate weave, flicker, warm fade, scratches, dust, hairs, grain, vignette.
// Adapted from Lemo-Opuscar styles/rubber-hose/demo/film.js (MIT): full vertical frame instead of the 4:3 gate, colour-tinted damage + film grain.
import { hash, vnoise, mulberry } from '/core/lib.js';
const W = 1080, H = 1920;
export function makeFilm(main) {
  const g = main.getContext('2d');
  const scene = document.createElement('canvas'); scene.width = W; scene.height = H;
  const grains = [0, 1, 2].map(s => { const c = document.createElement('canvas'); c.width = 540; c.height = 960; const x = c.getContext('2d'), im = x.createImageData(540, 960), r = mulberry(31 + s); for (let i = 0; i < im.data.length; i += 4) { const v = 128 + (r() - .5) * 120; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 255; } x.putImageData(im, 0, 0); return c; });
  return { g, scene, sg: scene.getContext('2d'), grains };
}
// o.jump = extra vertical jump (cuts); o.clean = no damage; o.freeze = hold the weave (freeze frame)
export function post(F, t, o = {}) {
  const g = F.g, f = Math.floor(t * 24 + 1e-6);
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
  g.fillStyle = '#140C08'; g.fillRect(0, 0, W, H);
  const wt = o.freeze ? o.freeze : t, wf = Math.floor(wt * 24);
  const wx = (vnoise(wt * 1.3) - .5) * 2.4 + (hash(wf * 7.1) > .985 ? (hash(wf) - .5) * 5 : 0);
  const wy = (vnoise(wt * 1.1 + 40) - .5) * 2.8 + (hash(wf * 3.3) > .985 ? (hash(wf + 9) - .5) * 6 : 0) + (o.jump || 0);
  g.save();
  g.filter = 'blur(0.5px) contrast(1.08) saturate(0.9) sepia(0.14)';
  g.drawImage(F.scene, wx - 3, wy - 3, W + 6, H + 6);
  g.filter = 'none';
  if (!o.clean) {
    // grain (one of three plates, shifted every frame)
    g.globalCompositeOperation = 'overlay'; g.globalAlpha = .22;
    const gi = F.grains[f % 3], gx = (hash(f * 1.7) * 200) | 0, gy = (hash(f * 2.3) * 200) | 0;
    g.drawImage(gi, -gx, -gy, W * 1.2, H * 1.2); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
    const fl = (hash(f * 1.618) - .5) * .07 + (vnoise(t * 3) - .5) * .04;
    g.fillStyle = fl > 0 ? `rgba(255,244,215,${fl})` : `rgba(30,15,5,${-fl})`; g.fillRect(0, 0, W, H);
    const seg = Math.floor(t * 2.3);
    for (let i = 0; i < 3; i++) {
      if (hash(seg * 13.7 + i * 3.1) < .5) continue;
      const sx = hash(seg * 5.3 + i) * W + Math.sin(t * 7 + i) * 6, light = hash(seg + i * 9) > .4;
      g.strokeStyle = light ? 'rgba(255,246,220,.5)' : 'rgba(40,20,8,.42)'; g.lineWidth = .8 + hash(seg * 2 + i) * 1.4;
      g.beginPath(); const y0 = hash(seg * 3 + i) * H * .5; g.moveTo(sx, y0); g.lineTo(sx + (hash(f + i) - .5) * 3, y0 + H * (.4 + hash(seg + i * 5) * .6)); g.stroke();
    }
    const nd = 3 + Math.floor(hash(f * 2.7) * 7);
    for (let i = 0; i < nd; i++) {
      const dx = hash(f * 11.1 + i * 1.7) * W, dy = hash(f * 17.3 + i * 2.9) * H, rr = .8 + hash(f + i * 4.4) * 3, dark = hash(f * 1.3 + i) > .35;
      g.fillStyle = dark ? 'rgba(36,20,10,.72)' : 'rgba(255,248,228,.7)';
      g.beginPath(); g.ellipse(dx, dy, rr * (1 + hash(i + f) * 1.5), rr, hash(i * 3 + f) * 3, 0, 7); g.fill();
    }
    if (hash(Math.floor(t * 1.5) * 9.9) > .84) {
      const s0 = Math.floor(t * 1.5), hx = hash(s0 * 2.2) * W, hy = hash(s0 * 4.4) * H;
      g.strokeStyle = 'rgba(36,20,10,.55)'; g.lineWidth = 1.4; g.beginPath(); g.moveTo(hx, hy);
      for (let i = 1; i <= 9; i++) g.lineTo(hx + i * 7 + Math.sin(i * 1.3 + s0) * 8, hy + Math.sin(i * .9 + s0 * 2) * 10 + i * 3);
      g.stroke();
    }
  }
  const vg = g.createRadialGradient(540, 960, 520, 540, 960, 1250);
  vg.addColorStop(0, 'rgba(40,20,5,0)'); vg.addColorStop(.7, 'rgba(40,20,5,.16)'); vg.addColorStop(1, 'rgba(25,12,4,.6)');
  g.fillStyle = vg; g.fillRect(0, 0, W, H);
  g.strokeStyle = 'rgba(20,10,4,.6)'; g.lineWidth = 22; g.filter = 'blur(8px)'; g.beginPath(); g.roundRect(2, 2, W - 4, H - 4, 36); g.stroke(); g.filter = 'none';
  g.restore();
}
