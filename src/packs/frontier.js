/* =========================================================================
 * packs/frontier.js — 1830s frontier Illinois + 1860s Washington (Lincoln)
 *   F.village    sky, rolling hills, log cabins, dirt road, split-rail fence,
 *                optional general store; o: ground, scroll, store (bool), storeX, t
 *   F.cabin      log cabin (x, base, w, h, i)
 *   F.store      general store with porch, "TOKO" sign, barrels (x, base, s)
 *   F.fence      zig-zag split-rail fence (x0, x1, y, s)
 *   F.chop       chopping stump + axe; o.split 0..1 flings the two log halves apart
 *   F.ring       trampled dirt clearing for a wrestling match (cx, cy, rx, ry, o.dust)
 *   F.tally      chalk scoreboard: o.win, o.lose (numbers) (x, y, s)
 *   F.whitehouse 1860s White House: lawn, portico, flag; o: ground, t
 *   F.stage      outdoor debate stage with bunting + crowd; o: ground, t
 *   F.podium     wooden podium with a bunting front (x, y, s)
 *   F.plaque     bronze Hall of Fame plaque + medal (x, y, s, o.title/o.sub)
 *   F.medal      gold medal on a ribbon (x, y, s)
 *   F.chinBeard  Lincoln's chin-curtain beard over a D.char (uses ENG.focus)
 *   F.LINCOLN_YOUNG / F.LINCOLN_PRES  character recipes (spread into D.char)
 * Hats: 'stovepipe_lincoln' (tall black stovepipe), 'coonskin', 'frontier'
 * (floppy felt). Story space 1080 x 1920.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, lerp, ease, rnd, noise1 } = root.ENG;
  const D = root.D, INK = D.INK, { ell, poly, fs, line, shade, label } = D;
  const r2 = (i, j = 0) => rnd(i * 13.7 + j * 91.3 + 0.5);
  const C = {
    sky1: '#6fb0e0', sky2: '#c8e4f4', sky3: '#f6ecd2', hill1: '#8fb86a', hill2: '#76a356', grass: '#88b25e', dirt: '#c9a06a', dirtDk: '#a87e4c',
    log: '#9a6a3c', logDk: '#6e4a28', logHi: '#b8885a', roof: '#5a4a3e', stone: '#9a948a', white: '#f4f2ea', fur: '#8a5a34', furDk: '#5a3a20',
  };
  const F = { C };
  F.LINCOLN_YOUNG = { robe: '#b89a68', trim: '#5a3d22', hat: 'frontier', seed: 201 };
  F.LINCOLN_PRES = { robe: '#1f1f26', trim: '#1c1a20', hat: 'stovepipe_lincoln', tie: '#1c1a20', seed: 202 };

  // ------------------------------------------------------------------ hats
  const baseHat = D.hat;
  D.hat = function (ctx, hat, t) {
    if (hat === 'stovepipe_lincoln') { // very tall, slightly flared stovepipe
      ctx.save(); ctx.rotate(-0.04);
      ctx.beginPath(); ctx.moveTo(-46, -66); ctx.lineTo(-52, -250); ctx.quadraticCurveTo(0, -262, 52, -250); ctx.lineTo(46, -66); ctx.closePath(); fs(ctx, '#18181e', INK, 5);
      ctx.fillStyle = '#2c2c34'; ctx.fillRect(-48, -110, 96, 22);
      line(ctx, -20, -230, -18, -130, 'rgba(255,255,255,.12)', 8);
      ell(ctx, 0, -66, 92, 15); fs(ctx, '#18181e', INK, 5);
      ctx.restore();
    } else if (hat === 'coonskin') { // round fur cap + striped tail
      const sw = Math.sin((t || 0) * 3) * 0.08;
      ctx.save(); ctx.translate(70, -70); ctx.rotate(0.9 + sw);
      ctx.beginPath(); ctx.roundRect(-14, 0, 28, 120, 14); fs(ctx, C.fur, INK, 5);
      for (let k = 0; k < 4; k++) { ctx.fillStyle = C.furDk; ctx.fillRect(-13, 18 + k * 26, 26, 11); }
      ctx.restore();
      ctx.beginPath(); ctx.moveTo(-84, -40); ctx.quadraticCurveTo(-92, -120, 0, -124); ctx.quadraticCurveTo(92, -120, 84, -40); ctx.quadraticCurveTo(0, -58, -84, -40); ctx.closePath(); fs(ctx, C.fur, INK, 5);
      for (let k = 0; k < 9; k++) line(ctx, -70 + k * 17, -60 - (k % 2) * 6, -66 + k * 17, -96 - (k % 3) * 6, 'rgba(60,35,15,.5)', 4);
    } else if (hat === 'frontier') { // floppy wide felt hat
      ctx.beginPath(); ctx.moveTo(-62, -60); ctx.quadraticCurveTo(-66, -128, 0, -126); ctx.quadraticCurveTo(66, -128, 62, -60); ctx.closePath(); fs(ctx, '#6e5a42', INK, 5);
      ctx.fillStyle = '#4a3a28'; ctx.fillRect(-62, -78, 124, 14);
      ctx.beginPath(); ctx.moveTo(-138, -44); ctx.quadraticCurveTo(-100, -70, 0, -70); ctx.quadraticCurveTo(100, -70, 140, -40); ctx.quadraticCurveTo(100, -50, 0, -52); ctx.quadraticCurveTo(-100, -52, -138, -44); ctx.closePath(); fs(ctx, '#7a6448', INK, 5);
    } else baseHat(ctx, hat, t);
  };

  // ------------------------------------------------------------------ village
  F.cabin = (ctx, x, base, w, h, i = 0) => {
    const n = Math.max(4, Math.round(h / 34)), lh = h / n;
    for (let k = 0; k < n; k++) {
      const y = base - (k + 1) * lh;
      ctx.beginPath(); ctx.roundRect(x - 10, y, w + 20, lh, lh / 2); fs(ctx, k % 2 ? C.log : shade(C.log, 0.06), INK, 3);
      ell(ctx, x - 6, y + lh / 2, lh * 0.36, lh * 0.42); fs(ctx, C.logHi, INK, 2); ell(ctx, x + w + 6, y + lh / 2, lh * 0.36, lh * 0.42); fs(ctx, C.logHi, INK, 2);
    }
    poly(ctx, [[x - 30, base - h], [x + w / 2, base - h - w * 0.45], [x + w + 30, base - h]]); fs(ctx, C.roof, INK, 5);
    for (let k = 1; k < 4; k++) line(ctx, x - 30 + k * 8, base - h - k * w * 0.1, x + w + 30 - k * 8, base - h - k * w * 0.1, 'rgba(0,0,0,.2)', 4);
    if (i % 2 === 0) { ctx.beginPath(); ctx.rect(x + w * 0.72, base - h - w * 0.42, w * 0.14, w * 0.36); fs(ctx, C.stone, INK, 4); }
    ctx.beginPath(); ctx.rect(x + w * 0.36, base - h * 0.62, w * 0.26, h * 0.62); fs(ctx, C.logDk, INK, 4);
    if (w > 160) { ctx.beginPath(); ctx.rect(x + w * 0.08, base - h * 0.7, w * 0.18, h * 0.26); fs(ctx, '#f2d58a', INK, 4); line(ctx, x + w * 0.17, base - h * 0.7, x + w * 0.17, base - h * 0.44, INK, 3); }
  };
  F.store = (ctx, x, base, s = 1) => {
    ctx.save(); ctx.translate(x, base); ctx.scale(s, s);
    F.cabin(ctx, -220, 0, 440, 300, 1);
    ctx.beginPath(); ctx.rect(-260, -170, 520, 20); fs(ctx, C.logDk, INK, 4); // porch roof
    for (const px of [-250, -80, 80, 250]) line(ctx, px, -150, px, 0, INK, 12), line(ctx, px, -150, px, 0, C.log, 6);
    ctx.beginPath(); ctx.rect(-170, -400, 340, 80); fs(ctx, '#e8d6a8', INK, 5);
    label(ctx, 'TOKO', 0, -360, { size: 54, color: '#5a2a1a', stroke: false });
    for (const bx of [-200, 210]) { ell(ctx, bx, -30, 34, 44); fs(ctx, '#8a5a32', INK, 4); line(ctx, bx - 32, -44, bx + 32, -44, INK, 4); line(ctx, bx - 32, -16, bx + 32, -16, INK, 4); }
    ctx.restore();
  };
  F.fence = (ctx, x0, x1, y, s = 1) => {
    ctx.save(); ctx.lineCap = 'round';
    const step = 120 * s;
    for (let x = x0, k = 0; x < x1; x += step, k++) {
      for (let r = 0; r < 3; r++) {
        const yy = y - (20 + r * 26) * s, d = (k % 2 ? -1 : 1) * 12 * s;
        line(ctx, x, yy + d, x + step + 10 * s, yy - d, INK, 14 * s); line(ctx, x, yy + d, x + step + 10 * s, yy - d, C.log, 8 * s);
      }
    }
    ctx.restore();
  };
  F.village = (ctx, o = {}) => {
    const t = o.t || 0, gy = o.ground ?? 1250, sc = o.scroll || 0;
    D.sky(ctx, o.sky || [C.sky1, C.sky2, C.sky3], -500, -500, 2080, gy + 500);
    if (o.sun !== false) D.sun(ctx, o.sunX ?? 840, o.sunY ?? 280, 70, t, '255,236,170');
    for (let i = 0; i < 3; i++) D.cloud(ctx, ((i * 560 + 160 + t * 10 - sc * 0.1) % 1900) - 400, 230 + i * 110, 0.8);
    for (const [y, col, a, f] of [[gy - 140, C.hill1, 70, 0.003], [gy - 60, C.hill2, 50, 0.005]]) {
      ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-500, gy);
      for (let x = -500; x <= 1580; x += 30) ctx.lineTo(x, y - Math.sin((x + sc * 0.2) * f) * a - a * 0.4); ctx.lineTo(1580, gy); ctx.fill();
    }
    for (let i = -1; i < 6; i++) { const x = i * 300 - 120 - sc * 0.5; if (o.store && Math.abs(x + 110 - (o.storeX ?? 540)) < 330) continue; F.cabin(ctx, x, gy, 220, 200, i); }
    const g = ctx.createLinearGradient(0, gy, 0, 2400); g.addColorStop(0, C.grass); g.addColorStop(1, shade(C.grass, -0.25));
    ctx.fillStyle = g; ctx.fillRect(-500, gy, 2080, 2600);
    ctx.fillStyle = C.dirt; ctx.beginPath(); ctx.moveTo(380, gy); ctx.lineTo(700, gy); ctx.lineTo(1300, 2400); ctx.lineTo(-220, 2400); ctx.closePath(); ctx.fill();
    for (let k = 0; k < 40; k++) { const q = r2(k, 3), y = gy + 20 + q * q * 1000; ell(ctx, ((r2(k, 1) * 1500 - sc) % 1600 + 1600) % 1600 - 260, y, 6 + q * 12, 3 + q * 5); ctx.fillStyle = 'rgba(90,60,30,.25)'; ctx.fill(); }
    if (o.store) F.store(ctx, o.storeX ?? 540, gy, o.storeS ?? 0.9);
    if (o.fence !== false) F.fence(ctx, -500 - (sc * 0.6 % 120), 1580, gy + (o.fenceDy ?? 90), 0.9);
  };

  // ------------------------------------------------------------------ props
  F.chop = (ctx, x, y, s = 1, o = {}) => {
    const sp = clamp(o.split || 0), t = o.t || 0;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ell(ctx, 0, 0, 110, 26); fs(ctx, C.logDk, INK, 5);
    ctx.beginPath(); ctx.rect(-110, -70, 220, 70); fs(ctx, C.log, INK, 5);
    ell(ctx, 0, -70, 110, 26); fs(ctx, C.logHi, INK, 5);
    for (let k = 1; k < 4; k++) { ell(ctx, 0, -70, 110 * k / 4, 26 * k / 4); ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(90,60,30,.5)'; ctx.stroke(); }
    // the log being split: two halves fly apart with sp
    for (const d of [-1, 1]) {
      ctx.save(); ctx.translate(d * sp * 140, -150 - Math.sin(sp * Math.PI) * 90); ctx.rotate(d * sp * 1.2);
      ctx.beginPath(); ctx.moveTo(0, -80); ctx.lineTo(d * 46, -80); ctx.quadraticCurveTo(d * 60, 0, d * 46, 80); ctx.lineTo(0, 80); ctx.closePath(); fs(ctx, d < 0 ? C.log : shade(C.log, -0.1), INK, 5);
      line(ctx, 0, -80, 0, 80, C.logHi, 6);
      ctx.restore();
    }
    if (o.axe !== false) { // axe stuck in the stump when the log is gone
      ctx.save(); ctx.translate(40, -80); ctx.rotate(-0.5 + (o.swing || 0));
      line(ctx, 0, 0, 0, -220, INK, 18); line(ctx, 0, 0, 0, -220, '#a87a4a', 10);
      ctx.beginPath(); ctx.moveTo(-8, -200); ctx.lineTo(-70, -228); ctx.lineTo(-70, -170); ctx.lineTo(-8, -180); ctx.closePath(); fs(ctx, '#a8b0b8', INK, 4);
      ctx.restore();
    }
    ctx.restore();
  };
  F.ring = (ctx, cx = 540, cy = 1560, rx = 470, ry = 150, o = {}) => {
    ell(ctx, cx, cy, rx + 30, ry + 14); ctx.fillStyle = 'rgba(120,80,40,.25)'; ctx.fill();
    ell(ctx, cx, cy, rx, ry); const g = ctx.createRadialGradient(cx, cy, 20, cx, cy, rx); g.addColorStop(0, '#d8b27a'); g.addColorStop(1, C.dirtDk); fs(ctx, g, null);
    for (let k = 0; k < 18; k++) { const a = r2(k, 2) * Math.PI * 2, d = r2(k, 4); ell(ctx, cx + Math.cos(a) * rx * d * 0.9, cy + Math.sin(a) * ry * d * 0.9, 8 + d * 8, 3 + d * 3); ctx.fillStyle = 'rgba(90,60,30,.3)'; ctx.fill(); }
    if (o.dust) for (let k = 0; k < 8; k++) { const q = ((o.t || 0) * 1.3 + k / 8) % 1, a = k * 0.8; ell(ctx, cx + Math.cos(a) * 160 * q, cy - 40 - q * 120, 40 + q * 60, 34 + q * 50); fs(ctx, `rgba(226,196,150,${(1 - q) * 0.8 * o.dust})`, null); }
  };
  F.tally = (ctx, x, y, s = 1, o = {}) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    for (const px of [-200, 200]) line(ctx, px, 0, px, 260, INK, 16), line(ctx, px, 0, px, 260, C.logDk, 8);
    ctx.beginPath(); ctx.roundRect(-250, -230, 500, 260, 12); fs(ctx, '#2a3a30', C.logDk, 14);
    ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.strokeRect(-257, -237, 514, 274);
    label(ctx, 'MENANG', -120, -170, { size: 40, color: '#f4f2ea', stroke: false });
    label(ctx, 'KALAH', 120, -170, { size: 40, color: '#f4f2ea', stroke: false });
    line(ctx, 0, -205, 0, 0, 'rgba(244,242,234,.6)', 4);
    label(ctx, String(o.win ?? 0), -120, -70, { size: 100, color: '#ffd23f', stroke: false });
    label(ctx, String(o.lose ?? 0), 120, -70, { size: 100, color: o.loseHi ? '#ff5a5a' : '#f4f2ea', stroke: false, scale: o.loseScale || 1 });
    ctx.restore();
  };
  F.whitehouse = (ctx, o = {}) => {
    const t = o.t || 0, gy = o.ground ?? 1250;
    D.sky(ctx, o.sky || ['#7ab4e4', '#cfe6f6', '#f4ecdc'], -500, -500, 2080, gy + 500);
    D.sun(ctx, 860, 260, 66, t, '255,236,170');
    for (let i = 0; i < 3; i++) D.cloud(ctx, ((i * 600 + 120 + t * 10) % 1900) - 400, 240 + i * 110, 0.8);
    // trees
    for (const [x, s] of [[-60, 1.1], [1140, 1.1], [80, 0.8], [1000, 0.8]]) { for (const [dx, dy, r] of [[0, -260, 120], [-70, -200, 90], [70, -200, 90]]) { ell(ctx, x + dx * s, gy - 30 + dy * s, r * s, r * 0.85 * s); fs(ctx, '#5f8f4e', INK, 5); } }
    // building
    ctx.beginPath(); ctx.rect(140, gy - 430, 800, 430); fs(ctx, C.white, INK, 6);
    for (let r = 0; r < 2; r++) for (let k = 0; k < 7; k++) { if (k >= 2 && k <= 4) continue; const wx = 175 + k * 112, wy = gy - 380 + r * 190; ctx.beginPath(); ctx.rect(wx, wy, 60, 110); fs(ctx, '#9ab4c8', INK, 4); poly(ctx, [[wx - 8, wy], [wx + 30, wy - 24], [wx + 68, wy]]); fs(ctx, C.white, INK, 3); }
    ctx.beginPath(); ctx.rect(120, gy - 470, 840, 40); fs(ctx, '#e4e0d4', INK, 5);
    // portico
    poly(ctx, [[360, gy - 500], [540, gy - 600], [720, gy - 500]]); fs(ctx, C.white, INK, 6);
    ctx.beginPath(); ctx.rect(350, gy - 500, 380, 30); fs(ctx, '#e4e0d4', INK, 5);
    for (let k = 0; k < 6; k++) { const cx = 375 + k * 66; ctx.beginPath(); ctx.rect(cx - 14, gy - 470, 28, 470); fs(ctx, '#fbfaf4', INK, 4); }
    ctx.beginPath(); ctx.rect(500, gy - 160, 80, 160); fs(ctx, '#3a3a44', INK, 4);
    // flag
    line(ctx, 540, gy - 600, 540, gy - 760, INK, 6);
    const wv = (k) => Math.sin(t * 5 - k) * 6;
    for (let s2 = 0; s2 < 7; s2++) { ctx.beginPath(); ctx.moveTo(542, gy - 760 + s2 * 12 + wv(0)); ctx.lineTo(662, gy - 760 + s2 * 12 + wv(2)); ctx.lineTo(662, gy - 748 + s2 * 12 + wv(2)); ctx.lineTo(542, gy - 748 + s2 * 12 + wv(0)); ctx.closePath(); ctx.fillStyle = s2 % 2 ? '#f4f2ea' : '#c8343a'; ctx.fill(); }
    ctx.fillStyle = '#2a3a7a'; ctx.fillRect(542, gy - 760 + wv(0), 50, 46);
    ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.strokeRect(542, gy - 760, 120, 84);
    // lawn + path
    const g = ctx.createLinearGradient(0, gy, 0, 2400); g.addColorStop(0, '#8cbc62'); g.addColorStop(1, '#5f8f42');
    ctx.fillStyle = g; ctx.fillRect(-500, gy, 2080, 2600);
    ctx.fillStyle = '#e4d8bc'; ctx.beginPath(); ctx.moveTo(490, gy); ctx.lineTo(590, gy); ctx.lineTo(900, 2400); ctx.lineTo(180, 2400); ctx.closePath(); ctx.fill();
  };
  F.podium = (ctx, x, y, s = 1) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    poly(ctx, [[-90, 0], [90, 0], [70, -230], [-70, -230]]); fs(ctx, C.log, INK, 5);
    ctx.beginPath(); ctx.rect(-100, -260, 200, 34); fs(ctx, C.logDk, INK, 5);
    for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(-75 + k * 3, -200 + k * 30); ctx.quadraticCurveTo(0, -170 + k * 30, 75 - k * 3, -200 + k * 30); ctx.lineWidth = 16; ctx.strokeStyle = ['#c8343a', '#f4f2ea', '#2a3a7a'][k]; ctx.stroke(); }
    ctx.restore();
  };
  F.stage = (ctx, o = {}) => {
    const t = o.t || 0, gy = o.ground ?? 1300;
    D.sky(ctx, o.sky || ['#f0b27a', '#f6d6a8', '#f8ecd4'], -500, -500, 2080, gy + 500);
    D.sun(ctx, 200, 560, 80, t, '255,210,140');
    for (let i = -1; i < 6; i++) F.cabin(ctx, i * 300 - 100, gy - 320, 220, 180, i);
    ctx.fillStyle = C.grass; ctx.fillRect(-500, gy - 320, 2080, 2600);
    // platform
    ctx.beginPath(); ctx.rect(-60, gy - 300, 1200, 300); fs(ctx, C.log, INK, 6);
    for (let k = 1; k < 5; k++) line(ctx, -60, gy - 300 + k * 60, 1140, gy - 300 + k * 60, 'rgba(60,35,15,.35)', 4);
    ctx.beginPath(); ctx.rect(-80, gy - 330, 1240, 40); fs(ctx, shade(C.log, 0.12), INK, 6);
    for (let k = 0; k < 14; k++) { const bx = -60 + k * 88; ctx.beginPath(); ctx.moveTo(bx, gy - 290); ctx.quadraticCurveTo(bx + 44, gy - 240 + Math.sin(t * 3 + k) * 3, bx + 88, gy - 290); ctx.lineWidth = 14; ctx.strokeStyle = ['#c8343a', '#f4f2ea', '#2a3a7a'][k % 3]; ctx.stroke(); }
    // crowd heads in front
    for (let k = 0; k < 16; k++) { const hx = -40 + k * 75 + (k % 2) * 20, hy = gy + 120 + (k % 3) * 40; ell(ctx, hx, hy, 46, 44); fs(ctx, '#f4f1ea', INK, 4); ctx.beginPath(); ctx.ellipse(hx, hy - 20, 48, 30, 0, Math.PI, 0); fs(ctx, ['#4a3a28', '#2a2a30', '#6e5a42'][k % 3], INK, 4); }
  };
  F.medal = (ctx, x, y, s = 1) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    poly(ctx, [[-30, -110], [30, -110], [16, -30], [-16, -30]]); fs(ctx, '#2a3a7a', INK, 4);
    poly(ctx, [[-12, -110], [12, -110], [6, -30], [-6, -30]]); ctx.fillStyle = '#c8343a'; ctx.fill();
    ell(ctx, 0, 10, 46, 46); fs(ctx, '#f2c94c', INK, 5); ell(ctx, 0, 10, 28, 28); fs(ctx, '#ffe58a', '#c89a2a', 3);
    ctx.restore();
  };
  F.plaque = (ctx, x, y, s = 1, o = {}) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(30,20,10,.3)'; ctx.beginPath(); ctx.roundRect(-262, -312, 540, 640, 26); ctx.fill();
    ctx.beginPath(); ctx.roundRect(-270, -320, 540, 640, 26); const g = ctx.createLinearGradient(-270, -320, 270, 320); g.addColorStop(0, '#d8a45a'); g.addColorStop(1, '#8a5a26'); fs(ctx, g, INK, 7);
    ctx.beginPath(); ctx.roundRect(-240, -290, 480, 580, 18); ctx.lineWidth = 6; ctx.strokeStyle = '#f2d090'; ctx.stroke();
    label(ctx, o.title || 'HALL OF FAME', 0, -220, { size: 52, color: '#3a2410', stroke: false });
    label(ctx, o.sub || 'GULAT NASIONAL · 1992', 0, -160, { size: 30, color: '#3a2410', stroke: false });
    F.medal(ctx, 0, 40, 1.4);
    label(ctx, o.name || 'ABRAHAM LINCOLN', 0, 210, { size: 38, color: '#3a2410', stroke: false });
    ctx.restore();
  };
  /** chin-curtain beard (no moustache) drawn over a D.char with the same opts */
  F.chinBeard = (ctx, o) => {
    // mirror the rig: feet → jump → squash (sx = 1/√sq, sy = sq) → head at -328 → headScale about (0, 60)
    const s = o.s || 1, hs = o.headScale || 1, sq = o.squash || 1;
    ctx.save(); ctx.translate(o.x, o.y - (o.jump || 0)); ctx.scale(s, s);
    if (o.lean) ctx.rotate(o.lean);
    ctx.scale(1 / Math.sqrt(sq), sq); ctx.translate(0, -328);
    if (o.tilt) ctx.rotate(o.tilt);
    ctx.translate(0, 60); ctx.scale(hs, hs); ctx.translate(0, -60);
    ctx.beginPath(); ctx.moveTo(-82, -6); ctx.quadraticCurveTo(-84, 70, -30, 98); ctx.quadraticCurveTo(0, 112, 30, 98); ctx.quadraticCurveTo(84, 70, 82, -6);
    ctx.quadraticCurveTo(70, 44, 36, 60); ctx.quadraticCurveTo(0, 72, -36, 60); ctx.quadraticCurveTo(-70, 44, -82, -6); ctx.closePath(); fs(ctx, '#2a2420', INK, 4);
    ctx.restore();
  };

  D.frontier = F;
})(typeof window !== 'undefined' ? window : globalThis);
