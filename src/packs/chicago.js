/* =========================================================================
 * packs/chicago.js — 1870s Chicago pack (Great Chicago Fire, 1871)
 *   K.street     wooden 1870s street (false-front clapboard shops, plank
 *                sidewalk, dirt road, gas lamps); o: ground, night, fire 0..1
 *   K.barn       red barn exterior or o.interior (hay, stool, bucket)
 *   K.lantern    kerosene lantern; o.tip (radians), o.flame
 *   K.flames     toon flame cluster (x, base, w, h)
 *   K.cow        the co-star: cartoon dairy cow with big acting eyes
 *                o: x,y(feet) s t seed flip expr look kick(0..1) jump squash
 *                   lean shake halo walk tail
 *                expr: neutral innocent shock sad smug angry
 *   K.paper      broadsheet (masthead, headline, picture callback)
 *   K.newsroom   1890s newspaper office
 *   K.council    1997 city council chamber (wood panels, Chicago flag, dais)
 *   K.gavel      gavel; o.hit 0..1
 *   K.focus(o, part)  framing helper for K.cow ('head' | 'body')
 * Hats added: 'fireman' (1870s fire helmet). Story space 1080 x 1920.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, lerp, ease, rnd, noise1 } = root.ENG;
  const D = root.D, INK = D.INK, { ell, poly, fs, line, shade, label } = D;
  const r2 = (i, j = 0) => rnd(i * 13.7 + j * 91.3 + 0.5);
  const TAU = Math.PI * 2;
  const C = {
    wood: ['#c9a06a', '#b98a5a', '#d8b47a', '#a8784a', '#c48a5a'], trim: '#6e4a2a', dirt: '#b89a72', dirtDark: '#8e7452', plank: '#9a7448',
    sky1: '#6fb0e8', sky2: '#cfe6f6', sky3: '#f6ead0', night1: '#141a3a', night2: '#2a3366', barn: '#b23a2e', barnDark: '#842a22',
    cow: '#fbf8f0', spot: '#2a2630', snout: '#f2a6b0', hoof: '#3a3034', fire1: '#ffd23f', fire2: '#ff8a2a', fire3: '#e0402a',
  };
  const K = { C };

  // ------------------------------------------------------------------ hats
  const baseHat = D.hat;
  D.hat = function (ctx, hat, t) {
    if (hat === 'fireman') { // 1870s leather fire helmet with long back brim and front shield
      ctx.beginPath(); ctx.moveTo(-120, -50); ctx.quadraticCurveTo(-60, -40, 0, -46); ctx.quadraticCurveTo(80, -40, 150, -30); ctx.quadraticCurveTo(80, -62, 0, -64); ctx.quadraticCurveTo(-70, -66, -120, -50); ctx.closePath(); fs(ctx, '#8e1e22', INK, 5);
      ctx.beginPath(); ctx.moveTo(-78, -58); ctx.quadraticCurveTo(-88, -140, 0, -142); ctx.quadraticCurveTo(88, -140, 78, -58); ctx.closePath(); fs(ctx, '#b22a2e', INK, 5);
      for (let k = -2; k <= 2; k++) line(ctx, k * 26, -138, k * 30, -62, 'rgba(0,0,0,.22)', 4);
      poly(ctx, [[-40, -70], [-36, -130], [36, -130], [40, -70]]); fs(ctx, '#e8c547', INK, 4);
      label(ctx, '1', 0, -100, { size: 34, color: '#8e1e22', stroke: false });
    } else baseHat(ctx, hat, t);
  };

  // ------------------------------------------------------------------ fire
  K.flames = (ctx, x, base, w, h, t, o = {}) => {
    const n = o.n || Math.max(3, Math.round(w / 70)), a = o.alpha ?? 1;
    if (a <= 0 || h <= 0) return;
    ctx.save(); ctx.globalAlpha = a;
    for (const [col, k] of [[C.fire3, 1], [C.fire2, 0.72], [C.fire1, 0.45]]) {
      ctx.beginPath(); ctx.moveTo(x - w / 2, base);
      for (let i = 0; i <= n; i++) {
        const px = x - w / 2 + (i / n) * w, fl = 0.75 + 0.25 * Math.sin(t * 9 + i * 2.3) + 0.15 * noise1(t * 4 + i);
        const tip = h * k * fl * (0.7 + r2(i, 4) * 0.5);
        if (i > 0) ctx.quadraticCurveTo(px - w / n / 2, base - tip * 0.35, px - w / n / 4, base - tip);
        ctx.quadraticCurveTo(px, base - tip * 0.3, px + 1, base - tip * 0.15);
      }
      ctx.lineTo(x + w / 2, base); ctx.closePath(); fs(ctx, col, k === 1 ? INK : null, 5);
    }
    ctx.restore();
  };

  // ------------------------------------------------------------------ street
  const shop = (ctx, x, base, w, h, i, night, burn, t) => {
    const col = C.wood[i % C.wood.length];
    ctx.beginPath(); ctx.rect(x, base - h, w, h); fs(ctx, night ? shade(col, -0.45) : col, INK, 5);
    for (let k = 1; k < h / 26; k++) line(ctx, x, base - k * 26, x + w, base - k * 26, 'rgba(60,35,15,.25)', 2);
    // false front with cornice
    ctx.fillStyle = C.trim; ctx.fillRect(x - 8, base - h - 26, w + 16, 26); ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.strokeRect(x - 8, base - h - 26, w + 16, 26);
    ctx.beginPath(); ctx.rect(x + 18, base - h + 24, w - 36, 44); fs(ctx, '#f2e6c8', INK, 3);
    label(ctx, ['GROCERY', 'SALOON', 'HARDWARE', 'BAKERY', 'DRY GOODS', 'HOTEL'][i % 6], x + w / 2, base - h + 47, { size: 22, color: '#3a2a1a', stroke: false });
    for (let k = 0; k < 2; k++) { const wx = x + 22 + k * (w - 44) / 2, wy = base - h + 100; ctx.beginPath(); ctx.rect(wx, wy, (w - 44) / 2 - 16, 80); fs(ctx, night ? '#ffd88a' : '#9ab8cc', INK, 3); }
    ctx.beginPath(); ctx.rect(x + w / 2 - 34, base - 130, 68, 130); fs(ctx, shade(col, -0.3), INK, 4);
    if (burn > 0) K.flames(ctx, x + w / 2, base - h - 20, w * 0.9, 220 * burn, t + i, { alpha: clamp(burn * 2) });
  };
  K.street = (ctx, o = {}) => {
    const t = o.t || 0, gy = o.ground ?? 1250, sc = o.scroll || 0, night = !!o.night, fire = o.fire || 0;
    D.sky(ctx, night ? [C.night1, C.night2, fire > 0 ? '#b8582a' : '#5a4a7a'] : [C.sky1, C.sky2, C.sky3], -500, -500, 2080, gy + 500);
    if (night) D.stars(ctx, t, 50, 5, gy - 400);
    if (fire > 0) { const g = ctx.createLinearGradient(0, gy - 900, 0, gy); g.addColorStop(0, 'rgba(255,120,40,0)'); g.addColorStop(1, `rgba(255,120,40,${0.55 * fire})`); ctx.fillStyle = g; ctx.fillRect(-500, gy - 900, 2080, 900); }
    // far skyline silhouettes (church spire, warehouses)
    ctx.fillStyle = night ? '#1e2240' : '#b9b0a4';
    for (let i = -3; i < 10; i++) { const x = i * 190 - sc * 0.3, h = 160 + r2(i, 9) * 140; ctx.fillRect(x, gy - 380 - h, 160, h + 10); }
    poly(ctx, [[640 - sc * 0.3, gy - 700], [670 - sc * 0.3, gy - 900], [700 - sc * 0.3, gy - 700]]); ctx.fill(); ctx.fillRect(630 - sc * 0.3, gy - 700, 80, 200);
    for (let i = -2; i < 8; i++) { const w = 220 + r2(i, 2) * 40, burn = fire > 0 ? clamp(fire * 1.6 - r2(i, 6) * 0.8) : 0; shop(ctx, i * 240 - 240 - sc * 0.7, gy - 30, w, 340 + r2(i, 4) * 120, i + 7, night, burn, t); }
    // plank sidewalk + dirt street
    ctx.beginPath(); ctx.rect(-500, gy - 34, 2080, 40); fs(ctx, night ? '#4a3a2a' : C.plank, INK, 4);
    for (let x = -500 - (sc * 0.7 % 60); x < 1600; x += 60) line(ctx, x, gy - 34, x, gy + 6, 'rgba(40,20,10,.4)', 3);
    const g = ctx.createLinearGradient(0, gy, 0, 2400); g.addColorStop(0, night ? '#4a4038' : C.dirt); g.addColorStop(1, night ? '#2a241e' : C.dirtDark);
    ctx.fillStyle = g; ctx.fillRect(-500, gy + 6, 2080, 2600);
    for (let k = 0; k < 40; k++) { const q = r2(k, 3), y = gy + 30 + q * q * 900, x = ((r2(k, 5) * 2000 - sc * (0.7 + q)) % 2100 + 2100) % 2100 - 500; ell(ctx, x, y, 14 + q * 30, 4 + q * 8); ctx.fillStyle = 'rgba(60,40,20,.18)'; ctx.fill(); }
    for (let k = 0; k < 3; k++) { const lx = ((k * 520 + 260 - sc * 0.8) % 1600 + 1600) % 1600 - 260; line(ctx, lx, gy + 10, lx, gy - 330, INK, 10); poly(ctx, [[lx - 24, gy - 330], [lx + 24, gy - 330], [lx + 16, gy - 380], [lx - 16, gy - 380]]); fs(ctx, night ? '#ffe39a' : '#f4ecd0', INK, 4); }
    if (fire > 0) { ctx.fillStyle = `rgba(255,140,60,${0.18 * fire})`; ctx.fillRect(-500, -500, 2080, 3000); }
  };

  // ------------------------------------------------------------------ barn
  K.barn = (ctx, o = {}) => {
    const t = o.t || 0, fy = o.floor ?? 1300;
    if (o.interior) {
      ctx.fillStyle = C.barnDark; ctx.fillRect(-500, -500, 2080, fy + 500);
      for (let x = -500; x < 1600; x += 90) { ctx.fillStyle = (x / 90) % 2 ? '#7a2620' : '#8a2c24'; ctx.fillRect(x, -500, 90, fy + 500); line(ctx, x, -500, x, fy, 'rgba(0,0,0,.3)', 4); }
      for (let k = 0; k < 3; k++) { ctx.fillStyle = '#5a3a22'; ctx.fillRect(-500, 120 + k * 260, 2080, 30); }
      ctx.beginPath(); ctx.rect(780, 380, 220, 200); fs(ctx, o.night ? '#1e2550' : '#bfe0f0', INK, 8); line(ctx, 890, 380, 890, 580, INK, 6); line(ctx, 780, 480, 1000, 480, INK, 6);
      if (o.night) { ell(ctx, 940, 430, 18, 18); ctx.fillStyle = '#f4f1dc'; ctx.fill(); }
      for (let k = 0; k < 9; k++) { const hx = -120 + k * 70; ell(ctx, hx, fy - 40 - (k % 3) * 30, 120, 70); fs(ctx, k % 2 ? '#e8c75a' : '#d8b24a', INK, 4); } // hay pile (left)
      for (let k = 0; k < 30; k++) line(ctx, -200 + r2(k, 1) * 600, fy - 120 + r2(k, 2) * 100, -180 + r2(k, 1) * 600, fy - 160 + r2(k, 2) * 100, '#b8902a', 3);
      const g = ctx.createLinearGradient(0, fy, 0, 2400); g.addColorStop(0, '#a8844e'); g.addColorStop(1, '#6e5432');
      ctx.fillStyle = g; ctx.fillRect(-500, fy, 2080, 2600); line(ctx, -500, fy, 1580, fy, INK, 6);
      for (let k = 0; k < 40; k++) { const y = fy + 20 + r2(k, 7) * 700, x = -400 + r2(k, 8) * 1800; line(ctx, x, y, x + 30, y - 6, 'rgba(232,199,90,.6)', 3); }
      if (o.glow) { const gg = ctx.createRadialGradient(o.glow[0], o.glow[1], 10, o.glow[0], o.glow[1], 500); gg.addColorStop(0, 'rgba(255,210,120,.35)'); gg.addColorStop(1, 'rgba(255,210,120,0)'); ctx.fillStyle = gg; ctx.fillRect(-500, -500, 2080, 3000); }
      return;
    }
    // exterior (x, base, s)
    const x = o.x ?? 540, base = o.base ?? fy, s = o.s ?? 1;
    ctx.save(); ctx.translate(x, base); ctx.scale(s, s);
    ctx.beginPath(); ctx.moveTo(-260, 0); ctx.lineTo(-260, -300); ctx.lineTo(0, -470); ctx.lineTo(260, -300); ctx.lineTo(260, 0); ctx.closePath(); fs(ctx, C.barn, INK, 7);
    for (let k = -4; k <= 4; k++) line(ctx, k * 58, -10, k * 58, -300 - (4 - Math.abs(k)) * 40, 'rgba(0,0,0,.18)', 4);
    poly(ctx, [[-290, -290], [0, -500], [290, -290], [270, -270], [0, -470], [-270, -270]]); fs(ctx, '#f4f0e6', INK, 5);
    ctx.beginPath(); ctx.rect(-110, -230, 220, 230); fs(ctx, C.barnDark, INK, 6);
    line(ctx, -110, -230, 110, 0, '#f4f0e6', 10); line(ctx, 110, -230, -110, 0, '#f4f0e6', 10); ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.strokeRect(-110, -230, 220, 230);
    ctx.beginPath(); ctx.rect(-50, -400, 100, 80); fs(ctx, '#3a2420', INK, 5);
    if (o.fire) K.flames(ctx, 0, -300, 560 * o.fire + 40, 380 * o.fire, t, { alpha: clamp(o.fire * 3) });
    ctx.restore();
  };

  // ------------------------------------------------------------------ props
  K.lantern = (ctx, x, y, s = 1, o = {}) => {
    const t = o.t || 0;
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.tip || 0); ctx.scale(s, s);
    ctx.beginPath(); ctx.arc(0, -150, 34, Math.PI, 0); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke();
    ctx.beginPath(); ctx.rect(-46, -20, 92, 20); fs(ctx, '#8a2a24', INK, 5);
    ctx.beginPath(); ctx.moveTo(-36, -20); ctx.quadraticCurveTo(-52, -70, -30, -120); ctx.lineTo(30, -120); ctx.quadraticCurveTo(52, -70, 36, -20); ctx.closePath(); fs(ctx, 'rgba(255,240,200,.6)', INK, 5);
    if (o.flame !== false) {
      const f = 1 + noise1(t * 10) * 0.2; ctx.beginPath(); ctx.moveTo(0, -40 - 46 * f); ctx.quadraticCurveTo(16, -50, 0, -36); ctx.quadraticCurveTo(-16, -50, 0, -40 - 46 * f); fs(ctx, C.fire1, null);
      const g = ctx.createRadialGradient(0, -70, 4, 0, -70, 150); g.addColorStop(0, 'rgba(255,210,120,.45)'); g.addColorStop(1, 'rgba(255,210,120,0)'); ctx.fillStyle = g; ctx.fillRect(-150, -220, 300, 300);
    }
    ctx.beginPath(); ctx.rect(-40, -132, 80, 14); fs(ctx, '#8a2a24', INK, 4);
    ctx.restore();
  };
  K.gavel = (ctx, x, y, s = 1, o = {}) => {
    const hit = clamp(o.hit || 0);
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ell(ctx, 0, 10, 90, 22); fs(ctx, '#6e4a2a', INK, 5);
    ctx.save(); ctx.translate(60, -30); ctx.rotate(-0.9 + hit * 0.9);
    ctx.beginPath(); ctx.rect(-8, -10, 170, 18); fs(ctx, '#8a5a32', INK, 4);
    ctx.beginPath(); ctx.roundRect(-50, -40, 60, 80, 10); fs(ctx, '#7a4a28', INK, 5);
    ctx.restore(); ctx.restore();
  };
  K.paper = (ctx, o) => {
    const s = o.s || 1;
    ctx.save(); ctx.translate(o.x, o.y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(20,25,60,.3)'; ctx.fillRect(-300, -380, 620, 780);
    ctx.beginPath(); ctx.rect(-310, -400, 620, 780); fs(ctx, '#f2ead8', INK, 5);
    ctx.fillStyle = INK; ctx.font = '900 54px Georgia, "DejaVu Serif", serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(o.masthead || 'CHICAGO TIMES', 0, -335);
    line(ctx, -280, -292, 280, -292, INK, 5); line(ctx, -280, -279, 280, -279, INK, 2);
    ctx.font = '900 52px Inter, "Arial Black", sans-serif';
    const words = (o.headline || '').split(' '); let ln = '', yy = -222; const lines = [];
    for (const w of words) { const tst = ln ? ln + ' ' + w : w; if (ctx.measureText(tst).width > 540) { lines.push(ln); ln = w; } else ln = tst; }
    lines.push(ln); for (const l of lines) { ctx.fillText(l, 0, yy); yy += 60; }
    ctx.save(); ctx.beginPath(); ctx.rect(-280, yy - 10, 560, 300); fs(ctx, '#ddd3be', INK, 4); ctx.clip();
    if (o.picture) { ctx.translate(0, yy + 140); o.picture(ctx); }
    ctx.restore();
    for (let k = 0; k < 4; k++) line(ctx, -280, yy + 320 + k * 22, k === 3 ? 60 : 280, yy + 320 + k * 22, 'rgba(27,26,47,.35)', 8);
    ctx.restore();
  };
  K.newsroom = (ctx, o = {}) => {
    const fy = o.floor ?? 1300;
    ctx.fillStyle = '#5e6a5a'; ctx.fillRect(-500, -500, 2080, fy + 500);
    ctx.fillStyle = '#4a3a2a'; ctx.fillRect(-500, fy - 260, 2080, 260); line(ctx, -500, fy - 260, 1580, fy - 260, INK, 6);
    ctx.beginPath(); ctx.rect(330, fy - 980, 420, 520); fs(ctx, '#cfe0ea', INK, 8); line(ctx, 540, fy - 980, 540, fy - 460, INK, 6); line(ctx, 330, fy - 720, 750, fy - 720, INK, 6);
    label(ctx, 'NEWSROOM', 540, fy - 1060, { size: 50, color: '#f2e6c8', stroke: false });
    for (let k = 0; k < 7; k++) { ctx.save(); ctx.translate(-80 + k * 200, fy - 1150 + (k % 2) * 40); ctx.rotate((k % 3 - 1) * 0.1); ctx.beginPath(); ctx.rect(-50, -60, 100, 120); fs(ctx, '#f4efe0', INK, 3); for (let j = 0; j < 4; j++) line(ctx, -34, -36 + j * 22, 34, -36 + j * 22, 'rgba(0,0,0,.3)', 4); ctx.restore(); }
    const g = ctx.createLinearGradient(0, fy, 0, 2400); g.addColorStop(0, '#7a5a3a'); g.addColorStop(1, '#4a3420');
    ctx.fillStyle = g; ctx.fillRect(-500, fy, 2080, 2600); line(ctx, -500, fy, 1580, fy, INK, 6);
    if (o.desk) { const [dx, dy] = o.desk; ctx.beginPath(); ctx.rect(dx - 260, dy - 40, 520, 40); fs(ctx, '#6e4a2a', INK, 6); ctx.beginPath(); ctx.rect(dx - 240, dy, 40, 160); ctx.rect(dx + 200, dy, 40, 160); fs(ctx, '#5a3a22', INK, 5); for (let k = 0; k < 5; k++) { ctx.save(); ctx.translate(dx - 150 + k * 18, dy - 44 - k * 6); ctx.rotate((k % 2 - 0.5) * 0.15); ctx.beginPath(); ctx.rect(-70, -8, 140, 8); fs(ctx, '#f4efe0', INK, 2); ctx.restore(); } }
  };
  K.council = (ctx, o = {}) => {
    const fy = o.floor ?? 1300;
    ctx.fillStyle = '#7a5434'; ctx.fillRect(-500, -500, 2080, fy + 500);
    for (let x = -500; x < 1600; x += 160) { ctx.beginPath(); ctx.rect(x + 14, -400, 132, fy + 300); fs(ctx, '#8a6240', 'rgba(40,20,10,.5)', 4); }
    // Chicago flag: white, two light-blue stripes, four red six-pointed stars
    ctx.save(); ctx.translate(540, fy - 900);
    ctx.beginPath(); ctx.rect(-230, -140, 460, 280); fs(ctx, '#ffffff', INK, 6);
    ctx.fillStyle = '#7ec4ec'; ctx.fillRect(-228, -88, 456, 36); ctx.fillRect(-228, 52, 456, 36);
    for (let k = 0; k < 4; k++) { const sx = -135 + k * 90; ctx.beginPath(); for (let j = 0; j < 12; j++) { const a = -Math.PI / 2 + j * Math.PI / 6, rr = j % 2 ? 11 : 24; ctx.lineTo(sx + Math.cos(a) * rr, Math.sin(a) * rr); } ctx.closePath(); fs(ctx, '#d8262e', null); }
    ctx.restore();
    label(ctx, 'CITY COUNCIL', 540, fy - 640, { size: 48, color: '#f2e6c8', stroke: false });
    ctx.beginPath(); ctx.rect(-500, fy - 360, 2080, 360); fs(ctx, '#5a3a22', INK, 6); // dais
    for (let x = -500; x < 1600; x += 120) line(ctx, x, fy - 340, x, fy - 20, 'rgba(0,0,0,.25)', 4);
    const g = ctx.createLinearGradient(0, fy, 0, 2400); g.addColorStop(0, '#2f4a6a'); g.addColorStop(1, '#1e3048');
    ctx.fillStyle = g; ctx.fillRect(-500, fy, 2080, 2600); line(ctx, -500, fy, 1580, fy, INK, 6);
  };

  // ------------------------------------------------------------------ cow
  K.focus = (o, part = 'body') => {
    const s = o.s || 1, d = o.flip ? -1 : 1, y = o.y - (o.jump || 0);
    return part === 'head' ? [o.x + d * 200 * s, y - 360 * s] : [o.x + d * 40 * s, y - 280 * s];
  };
  K.cow = (ctx, o) => {
    const t = o.t || 0, s = o.s || 1, seed = o.seed || 0, ex = o.expr || 'neutral';
    const jump = (o.jump || 0) / s, shK = 1 / (1 + jump / 260);
    ctx.save(); ctx.translate(o.x, o.y); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    const LT = D.light;
    ctx.fillStyle = `rgba(${LT ? LT.tint || '20,30,70' : '0,0,0'},${(LT ? LT.alpha ?? 0.3 : 0.22) * shK})`;
    ell(ctx, 20, 6, 240 * shK, 24 * shK); ctx.fill();
    ctx.translate(0, -jump);
    if (o.flip) ctx.scale(-1, 1);
    if (o.lean) ctx.rotate(o.lean);
    const sq = o.squash || 1; if (sq !== 1) ctx.scale(1 / Math.sqrt(sq), sq);
    if (o.shake) ctx.translate(noise1(t * 31 + seed) * o.shake * 12, noise1(t * 29 + seed + 5) * o.shake * 8);
    const ph = t * 8 + seed, walk = o.walk ? 1 : 0, kick = clamp(o.kick || 0);
    const leg = (lx, front, k) => {
      let fx = lx + (walk ? Math.sin(ph + k * Math.PI) * 26 : 0), fy = walk ? -Math.max(0, Math.cos(ph + k * Math.PI)) * 22 : 0;
      if (!front && k === 1 && kick > 0) { fx = lx - 160 * kick; fy = -110 * kick; } // back leg kicks out
      const col = front ? C.cow : shade(C.cow, -0.12);
      ctx.beginPath(); ctx.moveTo(lx, -200); ctx.lineTo(fx, fy - 18); ctx.lineWidth = 46; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 34; ctx.strokeStyle = col; ctx.stroke();
      ctx.beginPath(); ctx.rect(fx - 22, fy - 28, 44, 28); fs(ctx, C.hoof, INK, 5);
    };
    leg(-120, false, 1); leg(110, false, 0);
    // tail
    const sw = Math.sin(t * 4 + seed) * 0.4 + (o.tail || 0);
    ctx.beginPath(); ctx.moveTo(-190, -290); ctx.quadraticCurveTo(-250 - sw * 40, -220, -230 - sw * 70, -130); ctx.lineWidth = 12; ctx.strokeStyle = INK; ctx.stroke();
    ell(ctx, -230 - sw * 70, -120, 18, 26); fs(ctx, C.spot, INK, 4);
    // body
    const bob = walk ? -Math.abs(Math.sin(ph)) * 10 : Math.sin(t * 2.2 + seed) * 3;
    ctx.translate(0, bob);
    ctx.beginPath(); ctx.roundRect(-200, -360, 400, 190, 90); fs(ctx, C.cow, INK, 7);
    ctx.save(); ctx.beginPath(); ctx.roundRect(-200, -360, 400, 190, 90); ctx.clip();
    for (const [sx, sy, rx, ry] of [[-110, -320, 70, 50], [40, -230, 80, 46], [150, -340, 50, 38], [-160, -210, 50, 40]]) { ctx.beginPath(); for (let k = 0; k < 14; k++) { const a = k / 14 * TAU, rr = 1 + 0.18 * Math.sin(k * 2.7 + seed); ctx.lineTo(sx + Math.cos(a) * rx * rr, sy + Math.sin(a) * ry * rr); } ctx.closePath(); ctx.fillStyle = C.spot; ctx.fill(); }
    ctx.restore();
    ctx.beginPath(); ctx.roundRect(-200, -360, 400, 190, 90); fs(ctx, null, INK, 7);
    ell(ctx, -20, -168, 46, 26); fs(ctx, C.snout, INK, 5); // udder
    for (const ux of [-40, -6, 28]) { ell(ctx, ux, -146, 8, 12); fs(ctx, C.snout, INK, 3); }
    ctx.translate(0, -bob);
    leg(-80, true, 0); leg(150, true, 1);
    ctx.translate(0, bob);
    // head
    ctx.save(); ctx.translate(200, -360); ctx.rotate((o.tilt || 0) + (ex === 'smug' ? -0.08 : 0));
    const hs = (o.headScale || 1) * 1.15; ctx.scale(hs, hs);
    // horns + ears
    for (const sd of [-1, 1]) {
      ctx.beginPath(); ctx.moveTo(sd * 40, -60); ctx.quadraticCurveTo(sd * 70, -110, sd * 56, -130); ctx.quadraticCurveTo(sd * 52, -100, sd * 24, -70); ctx.closePath(); fs(ctx, '#f2e6c8', INK, 4);
      ctx.save(); ctx.translate(sd * 86, -40); ctx.rotate(sd * (0.5 + (ex === 'sad' ? 0.6 : 0) + Math.sin(t * 3 + sd) * 0.05)); ell(ctx, sd * 20, 0, 40, 18); fs(ctx, C.cow, INK, 5); ell(ctx, sd * 22, 0, 24, 9); ctx.fillStyle = C.snout; ctx.fill(); ctx.restore();
    }
    ctx.beginPath(); ctx.ellipse(0, 0, 90, 96, 0, 0, TAU); fs(ctx, C.cow, INK, 7);
    ctx.save(); ctx.beginPath(); ctx.ellipse(0, 0, 90, 96, 0, 0, TAU); ctx.clip(); ell(ctx, -50, -60, 46, 40); ctx.fillStyle = C.spot; ctx.fill(); ctx.restore();
    ctx.beginPath(); ctx.ellipse(0, 0, 90, 96, 0, 0, TAU); fs(ctx, null, INK, 7);
    // snout + mouth
    ell(ctx, 6, 56, 74, 46); fs(ctx, C.snout, INK, 6);
    for (const sd of [-1, 1]) { ell(ctx, 6 + sd * 26, 48, 9, 13); ctx.fillStyle = shade(C.snout, -0.4); ctx.fill(); }
    ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.beginPath();
    if (ex === 'shock') { ell(ctx, 6, 82, 16, 14); fs(ctx, '#5a1420', INK, 4); }
    else if (ex === 'sad') { ctx.moveTo(-18, 88); ctx.quadraticCurveTo(6, 74, 30, 88); ctx.stroke(); }
    else if (ex === 'angry') { ctx.moveTo(-18, 82); ctx.lineTo(30, 82); ctx.stroke(); }
    else if (ex === 'smug') { ctx.moveTo(-20, 80); ctx.quadraticCurveTo(10, 92, 36, 72); ctx.stroke(); }
    else { ctx.moveTo(-16, 80); ctx.quadraticCurveTo(6, 92, 28, 80); ctx.stroke(); }
    // eyes (big acting eyes)
    const es = o.eyeScale || (ex === 'shock' ? 1.45 : ex === 'innocent' ? 1.3 : 1), look = clamp(o.look ?? 0.2, -1, 1);
    const blink = ((t + seed * 1.3) % 3.9) < 0.11 && !['shock', 'smug', 'sad'].includes(ex);
    for (const sd of [-1, 1]) {
      const exx = sd * 36, ey = -24, er = 24 * es;
      ctx.save(); ctx.translate(exx, ey - (es - 1) * 10);
      if (blink) { ctx.beginPath(); ctx.moveTo(-er, 2); ctx.quadraticCurveTo(0, er * 0.5, er, 2); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke(); }
      else {
        ell(ctx, 0, 0, er, er * 1.1); fs(ctx, '#fff', INK, 5);
        const pr = ex === 'shock' ? 6 : 12 * es, lx = look * er * 0.4;
        ell(ctx, lx, 3, pr, pr * 1.1); ctx.fillStyle = '#3a2a22'; ctx.fill();
        ell(ctx, lx - pr * 0.35, -pr * 0.35, pr * 0.35, pr * 0.35); ctx.fillStyle = '#fff'; ctx.fill();
        if (ex === 'innocent') { ell(ctx, lx + pr * 0.3, pr * 0.4, pr * 0.18, pr * 0.18); ctx.fillStyle = '#fff'; ctx.fill(); }
        if (ex === 'smug') { ctx.beginPath(); ctx.ellipse(0, 0, er + 2, er * 1.1 + 2, 0, Math.PI, 0); ctx.closePath(); fs(ctx, C.cow, INK, 5); }
        if (ex === 'sad') { line(ctx, -er, -er * 0.7 - sd * 6, er, -er * 0.7 + sd * 6, INK, 6); const q = (t * 1.6 + (sd + 1) * 0.3) % 1; ell(ctx, sd * er * 0.4, er + q * 60, 7, 10); ctx.fillStyle = `rgba(120,190,255,${1 - q})`; ctx.fill(); }
        if (ex === 'angry') line(ctx, -er, -er * 0.4 - sd * 10, er, -er * 0.9 + sd * 10, INK, 7);
      }
      ctx.restore();
    }
    if (o.blush) for (const sd of [-1, 1]) { ell(ctx, sd * 62, 18, 16, 9); ctx.fillStyle = `rgba(240,110,130,${0.5 * o.blush})`; ctx.fill(); }
    ctx.restore();
    if (o.halo) { ctx.save(); ctx.translate(200, -500); ctx.globalAlpha = clamp(o.halo); ell(ctx, 0, 0, 80, 20); ctx.lineWidth = 12; ctx.strokeStyle = '#ffd23f'; ctx.stroke(); ctx.restore(); }
    ctx.restore();
  };

  D.chicago = K;
})(typeof window !== 'undefined' ? window : globalThis);
