/* =========================================================================
 * packs/zoo.js — Edinburgh Zoo + Norwegian King's Guard pack (Sir Nils Olav)
 *   Z.enclosure  penguin enclosure: grey Scottish sky, trees, rock walls, pool,
 *                railing; o: ground, visitors (bool), t
 *   Z.tattoo     Edinburgh castle esplanade at night: castle silhouette, stands,
 *                sweeping spotlights; o: ground, t
 *   Z.parade     zoo lawn parade ground with flags; o: ground, t, bunting
 *   Z.penguin    the star: cartoon king penguin with big acting eyes
 *                o: x,y(feet) s t seed flip expr look waddle(bool) salute(0..1)
 *                   flapL flapR (radians, + = out/up) chest(0..1) jump squash lean
 *                   shake tilt headScale eyeScale sash medal hat blush sweat bronze
 *                expr: neutral happy proud smug shock determined sleepy cry wink
 *   Z.focus(o, part)  framing helper for Z.penguin ('head' | 'body')
 *   Z.rank       rank plate: o.text, o.level (chevrons / stars), o.star
 *   Z.sword      ceremonial sword (x, y, s, ang)
 *   Z.statue     bronze penguin on a granite plinth (x, base, s, o.plaque)
 *   Z.scroll     citation scroll (o.open, title, lines)
 *   Z.card       year / caption card (x, y, s, text)
 *   Z.flag       Nordic-cross flag on a pole (x, base, s, t)
 * Hats: 'guard_no' (guard dress cap with a black tassel), 'zookeeper' (cap).
 * Story space 1080 x 1920.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, lerp, ease, rnd, noise1 } = root.ENG;
  const D = root.D, INK = D.INK, { ell, poly, fs, line, shade, label } = D;
  const r2 = (i, j = 0) => rnd(i * 13.7 + j * 91.3 + 0.5);
  const TAU = Math.PI * 2;
  const C = { navy: '#1c2436', navyDk: '#121827', bk: '#24242e', wh: '#f8f6f0', gold: '#f2a33a', yel: '#ffc93c', bronze: '#a8743a', bronzeDk: '#7a5226', grass: '#7aa95a', stone: '#9a968c', water: '#6fb0cc' };
  const Z = { C };

  // ------------------------------------------------------------------ hats
  const baseHat = D.hat;
  D.hat = function (ctx, hat, t) {
    if (hat === 'guard_no') { // dark dress cap, black tassel falling to one side
      ctx.beginPath(); ctx.moveTo(-82, -56); ctx.quadraticCurveTo(-92, -128, 0, -132); ctx.quadraticCurveTo(92, -128, 82, -56); ctx.closePath(); fs(ctx, C.navy, INK, 5);
      ctx.fillStyle = '#c8282e'; ctx.fillRect(-82, -76, 164, 12);
      ell(ctx, 0, -56, 92, 16); fs(ctx, C.navyDk, INK, 5);
      ell(ctx, 0, -100, 12, 12); fs(ctx, '#e8c547', INK, 3);
      const sw = Math.sin((t || 0) * 3) * 6;
      ctx.beginPath(); ctx.moveTo(30, -128); ctx.quadraticCurveTo(110 + sw, -140, 118 + sw, -40); ctx.quadraticCurveTo(96 + sw, -70, 62 + sw, -64); ctx.quadraticCurveTo(76, -100, 24, -116); ctx.closePath(); fs(ctx, '#15151a', INK, 4);
      for (let k = 0; k < 4; k++) line(ctx, 70 + k * 10 + sw * 0.6, -110 + k * 6, 84 + k * 8 + sw, -54 + k * 4, 'rgba(255,255,255,.18)', 3);
    } else if (hat === 'zookeeper') {
      ctx.beginPath(); ctx.ellipse(0, -68, 78, 50, 0, Math.PI, 0); ctx.closePath(); fs(ctx, '#3f6b3a', INK, 5);
      ctx.beginPath(); ctx.moveTo(10, -66); ctx.quadraticCurveTo(80, -70, 124, -52); ctx.quadraticCurveTo(80, -40, 10, -50); ctx.closePath(); fs(ctx, '#2f5a2c', INK, 5);
      ell(ctx, -6, -90, 16, 12); fs(ctx, '#f2c94c', INK, 3);
    } else baseHat(ctx, hat, t);
  };

  // ------------------------------------------------------------------ backgrounds
  const trees = (ctx, y, sc, col) => { for (let i = 0; i < 14; i++) { const x = i * 130 - 300 - sc, r = 70 + r2(i, 2) * 50; ell(ctx, x, y - r * 0.6, r, r * 0.9); ctx.fillStyle = col; ctx.fill(); } };
  Z.enclosure = (ctx, o = {}) => {
    const t = o.t || 0, gy = o.ground ?? 1250;
    D.sky(ctx, ['#8fb4cf', '#c8dbe6', '#eef2ee'], -500, -500, 2080, gy + 500);
    for (let i = 0; i < 4; i++) D.cloud(ctx, ((i * 480 + t * 12) % 1900) - 400, 220 + (i % 2) * 140, 0.9 + (i % 2) * 0.3, 'rgba(255,255,255,.9)');
    trees(ctx, gy - 330, 0, '#6f9a62'); trees(ctx, gy - 290, 60, '#5d8a52');
    // rock wall
    ctx.fillStyle = '#b8b2a6'; ctx.beginPath(); ctx.moveTo(-500, gy - 300);
    for (let x = -500; x <= 1580; x += 60) ctx.lineTo(x, gy - 300 - noise1(x * 0.01 + 4) * 60 - 40); ctx.lineTo(1580, gy); ctx.lineTo(-500, gy); ctx.closePath(); fs(ctx, '#b8b2a6', INK, 5);
    for (let i = 0; i < 26; i++) { const x = r2(i, 3) * 2000 - 450, y = gy - 260 + r2(i, 4) * 220; ell(ctx, x, y, 40 + r2(i, 5) * 40, 22 + r2(i, 6) * 16); ctx.fillStyle = 'rgba(70,64,56,.16)'; ctx.fill(); }
    // floor: pale rock + pool
    const g = ctx.createLinearGradient(0, gy, 0, 2400); g.addColorStop(0, '#d8d2c4'); g.addColorStop(1, '#a8a294'); ctx.fillStyle = g; ctx.fillRect(-500, gy, 2080, 2600);
    if (o.pool !== false) {
      const px = o.poolX ?? 820, py = gy + 140;
      ell(ctx, px, py, 360, 90); const wg = ctx.createLinearGradient(0, py - 90, 0, py + 90); wg.addColorStop(0, '#8ccbe2'); wg.addColorStop(1, '#4f95b5'); fs(ctx, wg, INK, 5);
      for (let k = 0; k < 4; k++) line(ctx, px - 220 + k * 120 + Math.sin(t * 2 + k) * 10, py - 20 + (k % 2) * 30, px - 160 + k * 120 + Math.sin(t * 2 + k) * 10, py - 20 + (k % 2) * 30, 'rgba(255,255,255,.7)', 5);
    }
    // railing in front (low, so it never covers faces)
    if (o.rail !== false) {
      const ry = o.railY ?? 1880;
      line(ctx, -500, ry - 90, 1580, ry - 90, INK, 12); line(ctx, -500, ry - 90, 1580, ry - 90, '#3f6b3a', 7);
      for (let x = -480; x < 1600; x += 90) { line(ctx, x, ry - 90, x, ry + 40, INK, 10); line(ctx, x, ry - 90, x, ry + 40, '#3f6b3a', 5); }
    }
  };
  Z.tattoo = (ctx, o = {}) => {
    const t = o.t || 0, gy = o.ground ?? 1300;
    D.sky(ctx, ['#0d1430', '#1f2a5a', '#3a3f72'], -500, -500, 2080, gy + 500);
    D.stars(ctx, t, 60, 7, gy - 500);
    // castle silhouette
    ctx.fillStyle = '#2a2a3c'; ctx.beginPath(); ctx.moveTo(-500, gy - 300); ctx.lineTo(-100, gy - 330);
    const cast = [[0, 520], [80, 520], [80, 600], [130, 600], [130, 520], [300, 540], [300, 640], [340, 640], [340, 700], [380, 700], [380, 640], [440, 640], [440, 560], [640, 560], [640, 620], [700, 620], [700, 520], [900, 500], [900, 580], [960, 580], [960, 480], [1180, 470]];
    for (const [x, h] of cast) ctx.lineTo(x, gy - h);
    ctx.lineTo(1580, gy - 360); ctx.lineTo(1580, gy); ctx.lineTo(-500, gy); ctx.closePath(); fs(ctx, '#2a2a3c', INK, 5);
    for (let i = 0; i < 18; i++) { const x = 40 + i * 52; ctx.fillStyle = r2(i, 8) > 0.5 ? '#ffd88a' : '#3a3a52'; ctx.fillRect(x, gy - 470 + (i % 3) * 60, 16, 24); }
    // spotlights
    for (let k = 0; k < 4; k++) {
      const bx = 100 + k * 290, ang = Math.sin(t * 0.9 + k * 1.7) * 0.5;
      const g = ctx.createLinearGradient(bx, gy, bx + Math.sin(ang) * 1500, gy - 1500); g.addColorStop(0, 'rgba(255,248,210,.42)'); g.addColorStop(1, 'rgba(255,248,210,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(bx - 14, gy); ctx.lineTo(bx + Math.sin(ang - 0.08) * 1700, gy - Math.cos(ang - 0.08) * 1700); ctx.lineTo(bx + Math.sin(ang + 0.08) * 1700, gy - Math.cos(ang + 0.08) * 1700); ctx.lineTo(bx + 14, gy); ctx.closePath(); ctx.fill();
    }
    // esplanade + stands
    const g = ctx.createLinearGradient(0, gy, 0, 2400); g.addColorStop(0, '#5a5a6a'); g.addColorStop(1, '#2e2e3a'); ctx.fillStyle = g; ctx.fillRect(-500, gy, 2080, 2600);
    for (const sd of [-1, 1]) {
      const x0 = sd < 0 ? -500 : 1080, w = 500;
      ctx.fillStyle = '#3a3448'; ctx.fillRect(x0, gy - 260, w, 260);
      for (let r = 0; r < 5; r++) for (let i = 0; i < 12; i++) { ell(ctx, x0 + 20 + i * 40 + (r % 2) * 20, gy - 240 + r * 48, 13, 13); ctx.fillStyle = ['#e8c9a0', '#d8a878', '#f4dcc0'][(i + r) % 3]; ctx.fill(); }
    }
    for (let k = 0; k < 9; k++) { const q = (t * 0.3 + k / 9) % 1; ell(ctx, 540 + Math.cos(k * 2.4) * 420 * q, gy + 80 + q * 300, 3 + q * 4, 3 + q * 4); ctx.fillStyle = 'rgba(255,240,200,.4)'; ctx.fill(); }
  };
  Z.flag = (ctx, x, base, s = 1, t = 0) => {
    ctx.save(); ctx.translate(x, base); ctx.scale(s, s);
    line(ctx, 0, 0, 0, -520, INK, 12); line(ctx, 0, 0, 0, -520, '#d8d2c4', 6);
    const wv = (k) => Math.sin(t * 4 - k * 1.6) * 10;
    ctx.beginPath(); ctx.moveTo(4, -510);
    for (let k = 0; k <= 4; k++) ctx.lineTo(4 + k * 55, -510 + wv(k));
    for (let k = 4; k >= 0; k--) ctx.lineTo(4 + k * 55, -360 + wv(k));
    ctx.closePath(); ctx.save(); ctx.clip();
    ctx.fillStyle = '#ba0c2f'; ctx.fillRect(0, -530, 240, 200);
    ctx.fillStyle = '#ffffff'; ctx.fillRect(60, -530, 44, 200); ctx.fillRect(0, -456, 240, 44);
    ctx.fillStyle = '#00205b'; ctx.fillRect(72, -530, 20, 200); ctx.fillRect(0, -444, 240, 20);
    ctx.restore();
    ctx.beginPath(); ctx.moveTo(4, -510); for (let k = 0; k <= 4; k++) ctx.lineTo(4 + k * 55, -510 + wv(k)); for (let k = 4; k >= 0; k--) ctx.lineTo(4 + k * 55, -360 + wv(k)); ctx.closePath(); fs(ctx, null, INK, 5);
    ctx.restore();
  };
  Z.parade = (ctx, o = {}) => {
    const t = o.t || 0, gy = o.ground ?? 1250;
    D.sky(ctx, ['#7fb3d9', '#c4def0', '#f2f2ea'], -500, -500, 2080, gy + 500);
    D.sun(ctx, 860, 260, 70, t, '255,236,170');
    for (let i = 0; i < 3; i++) D.cloud(ctx, ((i * 560 + 160 + t * 10) % 1900) - 400, 240 + i * 120, 0.8);
    trees(ctx, gy - 120, 20, '#6f9a62'); trees(ctx, gy - 80, 90, '#5d8a52');
    // zoo building
    ctx.beginPath(); ctx.rect(560, gy - 360, 520, 300); fs(ctx, '#d8cbb0', INK, 5);
    poly(ctx, [[540, gy - 360], [820, gy - 470], [1100, gy - 360]]); fs(ctx, '#7a4a3a', INK, 5);
    for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.rect(600 + k * 120, gy - 300, 70, 110); fs(ctx, '#9ab8cc', INK, 4); }
    const g = ctx.createLinearGradient(0, gy - 60, 0, 2400); g.addColorStop(0, '#8cbc6a'); g.addColorStop(1, '#5d8a42'); ctx.fillStyle = g; ctx.fillRect(-500, gy - 60, 2080, 2600);
    // paved walkway receding
    ctx.fillStyle = '#d8d2c4'; ctx.beginPath(); ctx.moveTo(420, gy - 60); ctx.lineTo(660, gy - 60); ctx.lineTo(1100, 2400); ctx.lineTo(-20, 2400); ctx.closePath(); ctx.fill();
    for (let k = 1; k < 10; k++) { const q = k / 10, y = lerp(gy - 60, 2400, q * q); line(ctx, lerp(420, -20, q * q), y, lerp(660, 1100, q * q), y, 'rgba(90,80,60,.25)', 3); }
    if (o.flags !== false) { Z.flag(ctx, 150, gy - 40, 0.8, t); Z.flag(ctx, 930, gy - 40, 0.8, t + 1); }
  };

  // ------------------------------------------------------------------ penguin
  Z.penguin = (ctx, o) => {
    const t = o.t || 0, s = o.s || 1, seed = o.seed || 0, ex = o.expr || 'neutral';
    const BK = o.bronze ? C.bronzeDk : C.bk, WH = o.bronze ? '#c8924e' : C.wh, OR = o.bronze ? '#b8843f' : C.gold;
    const jump = (o.jump || 0) / s, shK = 1 / (1 + jump / 220);
    const wad = o.waddle ? 1 : 0, ph = t * 7 + seed;
    ctx.save(); ctx.translate(o.x, o.y); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    if (!o.bronze && o.shadow !== false) { const LT = D.light; ctx.fillStyle = `rgba(${LT ? LT.tint || '20,30,70' : '0,0,0'},${(LT ? LT.alpha ?? 0.3 : 0.22) * shK})`; ell(ctx, LT ? Math.sign(LT.dx || 1) * 20 : 0, 4, 110 * shK, 16 * shK); ctx.fill(); }
    ctx.translate(0, -jump);
    if (o.flip) ctx.scale(-1, 1);
    const rock = wad ? Math.sin(ph) * 0.13 : Math.sin(t * 1.8 + seed) * 0.02;
    ctx.rotate((o.lean || 0) + rock);
    const sq = (o.squash || 1) * (wad ? 1 - Math.abs(Math.sin(ph)) * 0.03 : 1); if (sq !== 1) ctx.scale(1 / Math.sqrt(sq), sq);
    if (o.shake) ctx.translate(noise1(t * 31 + seed) * o.shake * 10, noise1(t * 29 + seed + 4) * o.shake * 6);
    // feet
    for (const [fx, d] of [[-40, 1], [40, -1]]) { const lift = wad ? Math.max(0, Math.sin(ph) * d) * 16 : 0; ell(ctx, fx, -8 - lift, 36, 12); fs(ctx, OR, INK, 4); }
    const chest = clamp(o.chest || 0), bw = 108 + chest * 14;
    // flippers (behind body edge for the far one)
    const flip = (side, a) => {
      ctx.save(); ctx.translate(side * (bw - 8), -250); ctx.rotate(-side * a);
      ctx.beginPath(); ctx.moveTo(-20, 0); ctx.quadraticCurveTo(-24, 100, side * 8, 178); ctx.quadraticCurveTo(26, 100, 20, 0); ctx.closePath();
      fs(ctx, BK, INK, 5);
      ctx.beginPath(); ctx.moveTo(-side * 12, 16); ctx.quadraticCurveTo(-side * 14, 90, side * 4, 160); ctx.lineWidth = 5; ctx.strokeStyle = o.bronze ? 'rgba(255,230,180,.35)' : 'rgba(150,160,190,.45)'; ctx.stroke();
      ctx.restore();
    };
    const fa = (side) => (side < 0 ? (o.flapL ?? 0.22) : (o.salute ? lerp(o.flapR ?? 0.22, 3.3, clamp(o.salute)) : (o.flapR ?? 0.22)));
    // body
    ctx.beginPath(); ctx.ellipse(0, -190, bw, 182, 0, 0, TAU); fs(ctx, BK, INK, 6);
    ctx.beginPath(); ctx.ellipse(6, -170, bw * 0.72, 150, 0, 0, TAU);
    const bg = ctx.createLinearGradient(0, -320, 0, -20); bg.addColorStop(0, o.bronze ? '#d8a65e' : '#fff6d6'); bg.addColorStop(0.35, WH); bg.addColorStop(1, o.bronze ? '#b8843f' : '#e6e2d8'); fs(ctx, bg, INK, 4);
    if (!o.bronze) { ctx.beginPath(); ctx.ellipse(6, -290, bw * 0.5, 40, 0, Math.PI, 0); ctx.fillStyle = 'rgba(255,201,60,.55)'; ctx.fill(); }
    if (o.sash) { ctx.save(); ctx.beginPath(); ctx.ellipse(0, -190, bw, 182, 0, 0, TAU); ctx.clip(); ctx.beginPath(); ctx.moveTo(-bw, -300); ctx.lineTo(-bw + 40, -320); ctx.lineTo(bw, -70); ctx.lineTo(bw - 40, -50); ctx.closePath(); fs(ctx, '#c8282e', INK, 4); ctx.restore(); }
    if (o.medal) { const mx = -36, my = -220; poly(ctx, [[mx - 14, my - 46], [mx + 14, my - 46], [mx + 8, my - 8], [mx - 8, my - 8]]); fs(ctx, '#1f3a8a', INK, 3); ell(ctx, mx, my + 6, 20, 20); fs(ctx, '#f2c94c', INK, 4); poly(ctx, [[mx, my - 6], [mx + 5, my + 4], [mx + 14, my + 5], [mx + 7, my + 12], [mx + 9, my + 21], [mx, my + 16], [mx - 9, my + 21], [mx - 7, my + 12], [mx - 14, my + 5], [mx - 5, my + 4]]); fs(ctx, '#fff1a8', null); }
    for (const side of [-1, 1]) flip(side, fa(side));
    // head
    ctx.save(); ctx.translate(0, -360); ctx.rotate(o.tilt || 0);
    const hs = o.headScale || 1; if (hs !== 1) { ctx.translate(0, 40); ctx.scale(hs, hs); ctx.translate(0, -40); }
    ell(ctx, 0, 0, 82, 74); fs(ctx, BK, INK, 6);
    if (!o.bronze) for (const sd of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sd * 56, 26, 18, 30, sd * 0.4, 0, TAU); ctx.fillStyle = C.yel; ctx.fill(); }
    // beak (points down-right, orange stripe)
    ctx.beginPath(); ctx.moveTo(4, 14); ctx.quadraticCurveTo(70, 18, 112, 52); ctx.quadraticCurveTo(64, 44, 6, 40); ctx.closePath(); fs(ctx, BK, INK, 4);
    ctx.beginPath(); ctx.moveTo(14, 32); ctx.quadraticCurveTo(60, 36, 96, 48); ctx.lineWidth = 7; ctx.strokeStyle = OR; ctx.stroke();
    const open = { shock: 0.8, happy: 0.5, cry: 0.6 }[ex] || 0;
    if (open) { ctx.beginPath(); ctx.moveTo(10, 42); ctx.quadraticCurveTo(60, 52 + open * 34, 96, 52); ctx.quadraticCurveTo(54, 48, 10, 42); fs(ctx, '#b8364a', INK, 4); }
    if (ex === 'smug' || ex === 'proud') { ctx.beginPath(); ctx.moveTo(-10, 44); ctx.quadraticCurveTo(10, 56, 30, 46); ctx.lineWidth = 4; ctx.strokeStyle = '#f8f6f0'; ctx.stroke(); }
    // eyes
    const es = o.eyeScale || (ex === 'shock' ? 1.4 : 1), look = o.look ?? 0.3;
    const blink = ((t + seed * 1.3) % 3.6) < 0.11 && !['shock', 'happy', 'sleepy', 'wink', 'smug', 'proud'].includes(ex);
    for (const [ex0, sd] of [[-28, -1], [24, 1]]) {
      const er = 22 * es;
      ctx.save(); ctx.translate(ex0, -14 - (es - 1) * 8);
      const closed = blink || ex === 'happy' || ex === 'sleepy' || (ex === 'wink' && sd > 0);
      if (closed) { ctx.beginPath(); ctx.moveTo(-er, 2); ctx.quadraticCurveTo(0, ex === 'happy' || ex === 'wink' ? -er : er * 0.5, er, 2); ctx.lineWidth = 6; ctx.strokeStyle = '#f8f6f0'; ctx.stroke(); }
      else {
        ell(ctx, 0, 0, er, er * 1.08); fs(ctx, '#ffffff', INK, 4);
        const pr = ex === 'shock' ? 5 : 10, lx = clamp(look, -1, 1) * er * 0.42;
        ell(ctx, lx, 2, pr, pr * 1.1); ctx.fillStyle = INK; ctx.fill(); ell(ctx, lx - pr * 0.35, -pr * 0.35, 3, 3); ctx.fillStyle = '#fff'; ctx.fill();
        if (ex === 'smug' || ex === 'proud') { ctx.beginPath(); ctx.ellipse(0, 0, er + 2, er * 1.1 + 2, 0, Math.PI, 0); ctx.closePath(); fs(ctx, BK, INK, 4); }
        if (ex === 'determined') line(ctx, -er, -er * (sd < 0 ? 0.5 : 1.1), er, -er * (sd < 0 ? 1.1 : 0.5), '#f8f6f0', 6);
      }
      if (ex === 'cry') { const q = (t * 2 + sd) % 1; ctx.beginPath(); ctx.moveTo(0, er); ctx.quadraticCurveTo(sd * 8, er + 30 + q * 20, sd * 3, er + 56); ctx.lineWidth = 7; ctx.strokeStyle = 'rgba(120,190,255,.95)'; ctx.stroke(); }
      ctx.restore();
    }
    if (o.blush) for (const sd of [-1, 1]) { ell(ctx, sd * 42, 18, 16, 9); ctx.fillStyle = `rgba(255,120,140,${0.6 * o.blush})`; ctx.fill(); }
    if (o.sweat) { const q = (t * 1.2) % 1; ctx.beginPath(); ctx.moveTo(70, -30 + q * 40); ctx.quadraticCurveTo(80, -10 + q * 40, 70, -4 + q * 40); ctx.quadraticCurveTo(60, -10 + q * 40, 70, -30 + q * 40); fs(ctx, 'rgba(150,210,255,.9)', INK, 3); }
    if (o.hat) { ctx.save(); ctx.translate(0, 6); ctx.scale(0.92, 0.92); D.hat(ctx, o.hat, t); ctx.restore(); }
    ctx.restore();
    ctx.restore();
  };
  Z.focus = (o, part = 'body') => {
    const s = o.s || 1, j = o.jump || 0;
    return part === 'head' ? [o.x, o.y - j - 360 * s] : [o.x, o.y - j - 220 * s];
  };

  // ------------------------------------------------------------------ props
  Z.rank = (ctx, x, y, s = 1, o = {}) => {
    const lvl = o.level || 0, txt = o.text || '';
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.rot || 0);
    ctx.font = '900 56px Inter, "Arial Black", sans-serif'; const w = Math.max(360, ctx.measureText(txt).width + 80);
    ctx.beginPath(); ctx.roundRect(-w / 2, -90, w, 180, 20); fs(ctx, C.navy, INK, 6);
    ctx.beginPath(); ctx.roundRect(-w / 2 + 10, -80, w - 20, 160, 14); ctx.lineWidth = 3; ctx.strokeStyle = '#e8c547'; ctx.stroke();
    if (o.star) { for (let k = 0; k < lvl; k++) { const sx = (k - (lvl - 1) / 2) * 56; ctx.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? 9 : 22; ctx.lineTo(sx + Math.cos(a) * rr, -36 + Math.sin(a) * rr); } ctx.closePath(); fs(ctx, '#f2c94c', INK, 3); } }
    else for (let k = 0; k < lvl; k++) { const yy = -54 + k * 14; ctx.beginPath(); ctx.moveTo(-40, yy); ctx.lineTo(0, yy + 16); ctx.lineTo(40, yy); ctx.lineWidth = 9; ctx.strokeStyle = '#f2c94c'; ctx.stroke(); }
    label(ctx, txt, 0, 42, { size: 48, color: '#ffffff', stroke: false });
    ctx.restore();
  };
  Z.sword = (ctx, x, y, s = 1, ang = 0) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s);
    poly(ctx, [[-6, 0], [6, 0], [8, -300], [0, -330], [-8, -300]]); fs(ctx, '#dfe6ee', INK, 4);
    line(ctx, 0, -10, 0, -300, 'rgba(255,255,255,.7)', 2);
    ctx.beginPath(); ctx.roundRect(-46, -4, 92, 16, 6); fs(ctx, '#e8c547', INK, 4);
    ctx.beginPath(); ctx.rect(-8, 12, 16, 60); fs(ctx, '#5a3a24', INK, 4); ell(ctx, 0, 78, 12, 12); fs(ctx, '#e8c547', INK, 3);
    ctx.restore();
  };
  Z.statue = (ctx, x, base, s = 1, o = {}) => {
    ctx.save(); ctx.translate(x, base); ctx.scale(s, s);
    ctx.beginPath(); ctx.rect(-170, -200, 340, 200); fs(ctx, '#8a8a90', INK, 6);
    ctx.beginPath(); ctx.rect(-190, -230, 380, 36); fs(ctx, '#9a9aa0', INK, 5);
    ctx.beginPath(); ctx.rect(-110, -150, 220, 90); fs(ctx, '#b8954a', INK, 4);
    label(ctx, o.plaque || 'SIR NILS OLAV', 0, -105, { size: 26, color: '#3a2a10', stroke: false });
    ctx.restore();
    Z.penguin(ctx, { x, y: base - 230 * s, s: s * 1.05, t: 0, expr: 'proud', bronze: true, chest: 1, hat: 'guard_no', shadow: false, flapR: 0.3 });
    // shine
    ctx.save(); ctx.globalAlpha = 0.5 + 0.3 * Math.sin((o.t || 0) * 3); ell(ctx, x - 40 * s, base - 520 * s, 18 * s, 50 * s); ctx.fillStyle = 'rgba(255,240,200,.5)'; ctx.fill(); ctx.restore();
  };
  Z.scroll = (ctx, x, y, s = 1, o = {}) => {
    const op = ease.outCubic(clamp(o.open ?? 1)), H = 560 * op;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.rot || 0);
    ctx.beginPath(); ctx.rect(-240, -H / 2, 480, H); fs(ctx, '#f4ead0', INK, 5);
    if (op > 0.5) {
      ctx.globalAlpha = clamp((op - 0.5) * 2);
      if (o.title) label(ctx, o.title, 0, -H / 2 + 74, { size: 48, color: '#7a2a1a', stroke: false });
      (o.lines || []).forEach((l, i) => label(ctx, l, 0, -H / 2 + 160 + i * 60, { size: 40, color: '#3a2a1a', stroke: false }));
      ell(ctx, 140, H / 2 - 70, 40, 40); fs(ctx, '#b3262e', INK, 5);
      ctx.globalAlpha = 1;
    }
    for (const sy of [-1, 1]) { ell(ctx, 0, sy * H / 2, 260, 24); fs(ctx, '#e2cc98', INK, 5); }
    ctx.restore();
  };
  Z.card = (ctx, x, y, s = 1, text = '', o = {}) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.rot ?? -0.03);
    ctx.font = '900 80px Inter, "Arial Black", sans-serif'; const w = ctx.measureText(text).width + 80;
    ctx.beginPath(); ctx.roundRect(-w / 2, -64, w, 128, 18); fs(ctx, o.bg || '#ffd23f', INK, 6);
    label(ctx, text, 0, 4, { size: 80, color: o.color || '#1c1a20', stroke: false });
    ctx.restore();
  };

  D.zoo = Z;
})(typeof window !== 'undefined' ? window : globalThis);
