/* =========================================================================
 * packs/radar.js — 1940s radar lab → microwave oven pack (Percy Spencer)
 *   R.lab        1940s lab: institutional green walls, window, tube shelves,
 *                workbench, hanging lamps; o: floor, t, night
 *   R.magnetron  copper magnetron with cooling fins; o.on 0..1 glows the core
 *   R.waves      wavy microwave rings spreading from a point (o.n, o.r, o.alpha)
 *   R.dish       radar dish on a tripod, slowly turning (o.t)
 *   R.choco      the co-star: chocolate bar with acting eyes; o: x,y(feet) s t
 *                expr look melt(0..1) armL armR jump squash lean shake flip
 *                expr: neutral happy smug shock scared worried cry laugh dizzy
 *   R.chocoFocus [x, y] centre of the bar (for shots)
 *   R.popcorn    kernel → popped puff (x, y, s, o.pop 0..1, o.face)
 *   R.egg        egg; o.wobble shakes it, o.burst 0..1 explodes it (yolk splat)
 *   R.eggFace    yolk splat over a D.char face (charOpts, alpha)
 *   R.radarange  the 1947 Radarange cabinet (≈1.8 m at s = 1); o.on, o.t
 *   R.microwave  modern countertop microwave; o.on, o.t, o.ding (0..1)
 *   R.kitchen    modern kitchen backdrop with counter; o.counter (y)
 *   R.patent     patent document with drawing + seal (o.open 0..1)
 *   R.cheque     bonus cheque "$2"
 * Hats added: 'trilby40' (1940s brimmed hat), 'garrison' (WWII side cap).
 * Story space 1080 x 1920.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, lerp, ease, rnd, noise1 } = root.ENG;
  const D = root.D, INK = D.INK, { ell, poly, fs, line, shade, label } = D;
  const r2 = (i, j = 0) => rnd(i * 13.7 + j * 91.3 + 0.5);
  const TAU = Math.PI * 2;
  const C = { wall: '#9fb6a8', wallDark: '#7f988a', floor: '#8a7f72', copper: '#c87f45', copperDark: '#8f5228', steel: '#b9c2cc', steelDark: '#7e8894',
    choco: '#6b3f26', chocoDark: '#4a2a18', chocoHi: '#8a5634', wrap: '#c8343c', gold: '#e8c547', glow: '255,170,70' };
  const R = { C };

  // ------------------------------------------------------------------ hats
  const baseHat = D.hat;
  D.hat = function (ctx, hat, t) {
    if (hat === 'trilby40') {
      ell(ctx, 4, -62, 122, 20); fs(ctx, '#4a4f58', INK, 5);
      ctx.beginPath(); ctx.moveTo(-66, -64); ctx.quadraticCurveTo(-74, -136, -16, -132); ctx.quadraticCurveTo(0, -118, 16, -132); ctx.quadraticCurveTo(74, -136, 66, -64); ctx.closePath(); fs(ctx, '#5a606a', INK, 5);
      ctx.fillStyle = '#2a2d33'; ctx.fillRect(-66, -84, 132, 16); ctx.strokeRect(-66, -84, 132, 16);
    } else if (hat === 'garrison') {
      ctx.beginPath(); ctx.moveTo(-74, -58); ctx.lineTo(-66, -104); ctx.quadraticCurveTo(0, -122, 66, -100); ctx.lineTo(74, -58); ctx.closePath(); fs(ctx, '#6f6a48', INK, 5);
      line(ctx, -70, -70, 70, -70, 'rgba(0,0,0,.25)', 4);
    } else baseHat(ctx, hat, t);
  };

  // ------------------------------------------------------------------ face helpers (co-stars)
  function eyes(ctx, x, y, r, ex, t, look = 0, seed = 0) {
    const blink = ((t + seed * 1.3) % 3.9) < 0.1 && !['laugh', 'dizzy', 'shock', 'scared', 'cry'].includes(ex);
    for (const sd of [-1, 1]) {
      const ex0 = x + sd * r * 1.25;
      if (ex === 'laugh' || ex === 'happy' && blink || blink) {
        ctx.beginPath(); ctx.moveTo(ex0 - r * 0.8, y + 2); ctx.quadraticCurveTo(ex0, y - r * (ex === 'laugh' ? 0.9 : -0.3), ex0 + r * 0.8, y + 2); ctx.lineWidth = r * 0.28; ctx.strokeStyle = INK; ctx.stroke(); continue;
      }
      const big = ex === 'shock' || ex === 'scared' ? 1.35 : 1;
      ell(ctx, ex0, y, r * big, r * 1.1 * big); fs(ctx, '#ffffff', INK, r * 0.22);
      if (ex === 'dizzy') {
        ctx.beginPath(); for (let k = 0; k < 26; k++) { const a = k * 0.55 + t * 8 * sd, rr = k * r * 0.03; ctx.lineTo(ex0 + Math.cos(a) * rr, y + Math.sin(a) * rr); }
        ctx.lineWidth = r * 0.16; ctx.strokeStyle = INK; ctx.stroke(); continue;
      }
      const pr = (ex === 'shock' || ex === 'scared' ? 0.32 : 0.5) * r, jit = ex === 'scared' ? Math.sin(t * 40 + sd) * r * 0.08 : 0;
      ell(ctx, ex0 + look * r * 0.35 + jit, y + r * 0.1, pr, pr * 1.1); ctx.fillStyle = INK; ctx.fill();
      ell(ctx, ex0 + look * r * 0.35 - pr * 0.35, y - pr * 0.25, pr * 0.3, pr * 0.3); ctx.fillStyle = '#fff'; ctx.fill();
      if (ex === 'smug') { ctx.beginPath(); ctx.ellipse(ex0, y, r * 1.08, r * 1.18, 0, Math.PI, 0); ctx.closePath(); ctx.fillStyle = 'rgba(40,20,10,.85)'; ctx.fill(); }
      if (ex === 'worried' || ex === 'cry') line(ctx, ex0 - r * 0.9, y - r * 1.25 - sd * r * 0.25, ex0 + r * 0.9, y - r * 1.25 + sd * r * 0.25, INK, r * 0.25);
      if (ex === 'cry') { const q = (t * 1.8 + (sd > 0 ? 0.5 : 0)) % 1; ell(ctx, ex0 + sd * r * 0.4, y + r * (1.3 + q * 2.2), r * 0.25, r * 0.38); fs(ctx, 'rgba(120,190,255,.95)', INK, r * 0.1); }
    }
  }
  function mouth(ctx, x, y, w, ex, t) {
    ctx.lineWidth = w * 0.14; ctx.strokeStyle = INK; ctx.lineCap = 'round';
    ctx.beginPath();
    if (ex === 'shock' || ex === 'scared') { ell(ctx, x, y + w * 0.15, w * 0.35, w * (ex === 'scared' ? 0.55 : 0.45) * (1 + 0.1 * Math.sin(t * 30))); fs(ctx, '#5a1420', INK, w * 0.1); return; }
    if (ex === 'laugh' || ex === 'happy') { ctx.moveTo(x - w * 0.5, y); ctx.quadraticCurveTo(x, y + w * (ex === 'laugh' ? 0.85 : 0.55), x + w * 0.5, y); ctx.closePath(); fs(ctx, '#5a1420', INK, w * 0.1); return; }
    if (ex === 'smug') { ctx.moveTo(x - w * 0.4, y + w * 0.1); ctx.quadraticCurveTo(x + w * 0.1, y + w * 0.25, x + w * 0.5, y - w * 0.15); ctx.stroke(); return; }
    if (ex === 'worried' || ex === 'cry') { ctx.moveTo(x - w * 0.45, y + w * 0.2); for (let k = 1; k <= 6; k++) ctx.lineTo(x - w * 0.45 + k * w * 0.15, y + w * 0.2 + (k % 2 ? -1 : 1) * w * 0.08); ctx.stroke(); return; }
    if (ex === 'dizzy') { ctx.moveTo(x - w * 0.4, y); for (let k = 1; k <= 6; k++) ctx.lineTo(x - w * 0.4 + k * w * 0.13, y + Math.sin(k * 1.7 + t * 6) * w * 0.12); ctx.stroke(); return; }
    ctx.moveTo(x - w * 0.35, y); ctx.quadraticCurveTo(x, y + w * 0.2, x + w * 0.35, y); ctx.stroke();
  }
  R.eyes = eyes; R.mouth = mouth;

  // ------------------------------------------------------------------ lab
  R.lab = (ctx, o = {}) => {
    const t = o.t || 0, fy = o.floor ?? 1300;
    ctx.fillStyle = o.night ? '#5e7268' : C.wall; ctx.fillRect(-500, -500, 2080, fy + 500);
    ctx.fillStyle = C.wallDark; ctx.fillRect(-500, fy - 300, 2080, 300); line(ctx, -500, fy - 300, 1580, fy - 300, INK, 5);
    // window with grid
    ctx.beginPath(); ctx.rect(620, fy - 1020, 380, 480); fs(ctx, o.night ? '#1f2a44' : '#cfe4ee', INK, 8);
    for (let k = 1; k < 3; k++) line(ctx, 620 + k * 127, fy - 1020, 620 + k * 127, fy - 540, INK, 6);
    for (let k = 1; k < 4; k++) line(ctx, 620, fy - 1020 + k * 120, 1000, fy - 1020 + k * 120, INK, 6);
    if (!o.night) { const g = ctx.createLinearGradient(0, fy - 1000, 0, fy + 400); g.addColorStop(0, 'rgba(255,245,210,.22)'); g.addColorStop(1, 'rgba(255,245,210,0)'); poly(ctx, [[620, fy - 1000], [1000, fy - 1000], [820, fy + 400], [380, fy + 400]]); ctx.fillStyle = g; ctx.fill(); }
    // shelves with vacuum tubes
    for (const sy of [fy - 980, fy - 760]) {
      ctx.fillStyle = '#6e4a2a'; ctx.fillRect(-60, sy, 560, 22); ctx.strokeRect(-60, sy, 560, 22);
      for (let k = 0; k < 8; k++) {
        const x = -20 + k * 64, h = 60 + (k % 3) * 22;
        ctx.beginPath(); ctx.moveTo(x - 16, sy); ctx.lineTo(x - 16, sy - h + 16); ctx.quadraticCurveTo(x, sy - h - 10, x + 16, sy - h + 16); ctx.lineTo(x + 16, sy); ctx.closePath();
        fs(ctx, 'rgba(220,235,245,.7)', INK, 4); line(ctx, x, sy - 8, x, sy - h + 20, k % 2 ? '#c87f45' : '#888', 4);
      }
    }
    // hanging lamps
    for (const lx of [200, 860]) {
      line(ctx, lx, -500, lx, fy - 1180, INK, 4);
      ctx.beginPath(); ctx.moveTo(lx - 70, fy - 1110); ctx.quadraticCurveTo(lx, fy - 1210, lx + 70, fy - 1110); ctx.closePath(); fs(ctx, '#3f5a4a', INK, 5);
      const g = ctx.createRadialGradient(lx, fy - 1100, 5, lx, fy - 1100, 360); g.addColorStop(0, 'rgba(255,240,200,.35)'); g.addColorStop(1, 'rgba(255,240,200,0)'); ctx.fillStyle = g; ctx.fillRect(lx - 360, fy - 1460, 720, 720);
    }
    // sign
    ctx.beginPath(); ctx.rect(110, fy - 640, 300, 80); fs(ctx, '#f2ead8', INK, 5); label(ctx, o.sign || 'LAB RADAR', 260, fy - 600, { size: 40, color: '#2a3a30', stroke: false });
    // floor
    const g = ctx.createLinearGradient(0, fy, 0, 2400); g.addColorStop(0, '#9a8f80'); g.addColorStop(1, '#6a6056'); ctx.fillStyle = g; ctx.fillRect(-500, fy, 2080, 2600);
    for (let r = 0; r < 12; r++) { const q = r / 12, y = fy + q * q * 1100 + 10; line(ctx, -500, y, 1580, y, 'rgba(40,30,20,.18)', 2 + q * 4); }
    for (let k = -8; k < 10; k++) line(ctx, 540 + k * 70, fy, 540 + k * 320, 2400, 'rgba(40,30,20,.15)', 3);
    line(ctx, -500, fy, 1580, fy, INK, 6);
    if (o.bench !== false) R.bench(ctx, o.benchX ?? 540, fy + 120, o.benchW ?? 1300, t);
  };
  R.bench = (ctx, x, y, w = 900, t = 0) => {
    ctx.beginPath(); ctx.rect(x - w / 2, y - 150, w, 34); fs(ctx, '#7a5636', INK, 6);
    ctx.beginPath(); ctx.rect(x - w / 2 + 20, y - 116, w - 40, 116); fs(ctx, '#5f4a3a', INK, 5);
    for (let k = 0; k < 4; k++) { const dx = x - w / 2 + 60 + k * (w - 120) / 3; ctx.beginPath(); ctx.rect(dx - 60, y - 96, 120, 70); fs(ctx, '#6e5643', INK, 3); ell(ctx, dx, y - 62, 8, 8); fs(ctx, '#c9a227', INK, 2); }
  };

  // ------------------------------------------------------------------ magnetron + waves
  R.waves = (ctx, x, y, o = {}) => {
    const t = o.t || 0, n = o.n || 5, rMax = o.r || 520, a0 = o.alpha ?? 0.9;
    if (a0 <= 0) return;
    ctx.save(); ctx.lineWidth = o.w || 10; ctx.lineCap = 'round';
    for (let i = 0; i < n; i++) {
      const q = (t * (o.speed || 0.7) + i / n) % 1, rr = 60 + q * rMax, a = (1 - q) * a0;
      ctx.strokeStyle = `rgba(${o.color || C.glow},${a})`;
      ctx.beginPath();
      const a1 = o.a0 ?? -Math.PI, a2 = o.a1 ?? Math.PI;
      for (let k = 0; k <= 60; k++) { const ang = a1 + (a2 - a1) * k / 60, w = Math.sin(ang * 14 + t * 10) * 8; ctx.lineTo(x + Math.cos(ang) * (rr + w), y + Math.sin(ang) * (rr + w)); }
      ctx.stroke();
    }
    ctx.restore();
  };
  R.magnetron = (ctx, x, y, s = 1, o = {}) => {
    const on = o.on ?? 1, t = o.t || 0;
    if (on > 0) { const g = ctx.createRadialGradient(x, y, 10, x, y, 260 * s); g.addColorStop(0, `rgba(${C.glow},${0.5 * on})`); g.addColorStop(1, `rgba(${C.glow},0)`); ctx.fillStyle = g; ctx.fillRect(x - 260 * s, y - 260 * s, 520 * s, 520 * s); }
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    // fins
    for (let k = 0; k < 7; k++) { ctx.beginPath(); ctx.rect(-120, -96 + k * 30, 240, 14); fs(ctx, k % 2 ? C.copper : shade(C.copper, -0.1), INK, 4); }
    // block
    ctx.beginPath(); ctx.roundRect(-80, -110, 160, 230, 18); fs(ctx, C.copperDark, INK, 6);
    ell(ctx, 0, 4, 58, 58); fs(ctx, '#3a2a22', INK, 6);
    const pulse = 0.75 + 0.25 * Math.sin(t * 9);
    ell(ctx, 0, 4, 40, 40); ctx.fillStyle = on > 0 ? `rgba(255,${150 + 60 * pulse},70,${0.4 + 0.6 * on})` : '#2a1f1a'; ctx.fill();
    for (let k = 0; k < 8; k++) { const a = k * TAU / 8; line(ctx, Math.cos(a) * 40, 4 + Math.sin(a) * 40, Math.cos(a) * 56, 4 + Math.sin(a) * 56, INK, 5); }
    // antenna + cables
    ctx.beginPath(); ctx.rect(-14, -170, 28, 62); fs(ctx, C.steel, INK, 4); ell(ctx, 0, -174, 18, 10); fs(ctx, C.steelDark, INK, 3);
    for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sd * 80, 90); ctx.quadraticCurveTo(sd * 150, 150, sd * 140, 240); ctx.lineWidth = 12; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 7; ctx.strokeStyle = sd < 0 ? '#c8343c' : '#2a2a2a'; ctx.stroke(); }
    ctx.restore();
    if (on > 0 && o.waves !== false) R.waves(ctx, x, y + 4 * s, { t, n: 5, r: (o.r || 420) * s, alpha: 0.8 * on, w: 8 * s });
  };
  R.dish = (ctx, x, y, s = 1, o = {}) => {
    const t = o.t || 0, rot = Math.cos(t * (o.speed || 0.8));
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    for (const d of [-1, 0, 1]) line(ctx, 0, -120, d * 110, 140, INK, 10);
    ctx.beginPath(); ctx.rect(-16, -200, 32, 90); fs(ctx, C.steelDark, INK, 4);
    ctx.save(); ctx.translate(0, -260); ctx.scale(Math.max(0.15, Math.abs(rot)), 1);
    ell(ctx, 0, 0, 170, 140); fs(ctx, C.steel, INK, 6);
    for (let k = 1; k < 4; k++) { ell(ctx, 0, 0, 170 * k / 4, 140 * k / 4); fs(ctx, null, 'rgba(0,0,0,.2)', 3); }
    line(ctx, 0, 0, 0, -0, INK, 1); line(ctx, -110, -90, 0, -10, INK, 5); line(ctx, 110, -90, 0, -10, INK, 5); ell(ctx, 0, -10, 16, 16); fs(ctx, '#c8343c', INK, 4);
    ctx.restore(); ctx.restore();
  };

  // ------------------------------------------------------------------ chocolate co-star
  R.chocoFocus = (o) => [o.x, o.y - (o.jump || 0) - 150 * (o.s || 1) * (1 - 0.4 * (o.melt || 0))];
  R.choco = (ctx, o) => {
    const t = o.t || 0, s = o.s || 1, ex = o.expr || 'neutral', m = clamp(o.melt || 0), seed = o.seed || 0;
    const jump = (o.jump || 0) / s;
    ctx.save(); ctx.translate(o.x, o.y); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    // puddle
    if (m > 0) { ell(ctx, 0, 4, 80 + 150 * m, 16 + 28 * m); fs(ctx, C.choco, INK, 5); ell(ctx, -30, -2, 40 + 50 * m, 6 + 8 * m); ctx.fillStyle = 'rgba(255,220,180,.25)'; ctx.fill(); }
    else { ctx.fillStyle = `rgba(0,0,0,${0.22 / (1 + jump / 200)})`; ell(ctx, 0, 4, 80 / (1 + jump / 300), 14); ctx.fill(); }
    ctx.translate(0, -jump);
    if (o.lean) ctx.rotate(o.lean);
    if (o.flip) ctx.scale(-1, 1);
    const sq = (o.squash || 1) * (1 - 0.42 * m), sx = (1 / Math.sqrt(o.squash || 1)) * (1 + 0.32 * m);
    if (o.shake) ctx.translate(noise1(t * 31 + seed) * o.shake * 10, noise1(t * 29 + seed) * o.shake * 6);
    // legs (hidden as it melts)
    if (m < 0.6) for (const sd of [-1, 1]) { const sw = o.walk ? Math.sin(t * 10 + (sd > 0 ? Math.PI : 0)) * 14 : 0; line(ctx, sd * 30, -20, sd * 34 + sw, 0, INK, 10); ell(ctx, sd * 38 + sw, 0, 16, 8); ctx.fillStyle = INK; ctx.fill(); }
    ctx.save(); ctx.scale(sx, sq);
    const W = 150, H = 250, top = -H - 20;
    // wrapper lower half
    ctx.beginPath(); ctx.roundRect(-W / 2, top + H * 0.55, W, H * 0.45, [0, 0, 14, 14]); fs(ctx, C.wrap, INK, 6);
    ctx.fillStyle = C.gold; ctx.fillRect(-W / 2 + 4, top + H * 0.6, W - 8, 10);
    label(ctx, 'COKELAT', 0, top + H * 0.8, { size: 26, color: '#ffffff', stroke: false });
    // chocolate (segments) with drippy top when melting
    ctx.beginPath();
    ctx.moveTo(-W / 2, top + H * 0.58);
    ctx.lineTo(-W / 2, top + 14); ctx.quadraticCurveTo(-W / 2, top, -W / 2 + 14, top);
    for (let k = 0; k <= 6; k++) { const xx = -W / 2 + 14 + k * (W - 28) / 6; ctx.lineTo(xx, top + (m > 0 ? Math.sin(k * 1.9 + t * 3) * 6 * m : 0)); }
    ctx.quadraticCurveTo(W / 2, top, W / 2, top + 14); ctx.lineTo(W / 2, top + H * 0.58);
    // drips over the wrapper edge
    for (let k = 4; k >= 0; k--) { const xx = -W / 2 + 12 + k * (W - 24) / 4, dl = m * (20 + r2(k, 3) * 60) * (0.7 + 0.3 * Math.sin(t * 2 + k)); ctx.lineTo(xx + 10, top + H * 0.58); ctx.quadraticCurveTo(xx + 10, top + H * 0.58 + dl, xx, top + H * 0.58 + dl); ctx.quadraticCurveTo(xx - 10, top + H * 0.58 + dl, xx - 10, top + H * 0.58); }
    ctx.closePath();
    const g = ctx.createLinearGradient(-W / 2, 0, W / 2, 0); g.addColorStop(0, C.chocoHi); g.addColorStop(1, C.chocoDark); fs(ctx, g, INK, 6);
    ctx.globalAlpha = 1 - m * 0.8;
    for (let r = 1; r < 3; r++) line(ctx, -W / 2 + 10, top + r * H * 0.19, W / 2 - 10, top + r * H * 0.19, 'rgba(0,0,0,.25)', 4);
    line(ctx, 0, top + 8, 0, top + H * 0.56, 'rgba(0,0,0,.25)', 4);
    ctx.globalAlpha = 1;
    ctx.restore();
    // face (not squashed so it stays readable)
    const fy = (top + H * 0.3) * sq;
    eyes(ctx, 0, fy, 20, ex, t, o.look || 0, seed);
    mouth(ctx, 0, fy + 44, 50, ex, t);
    if (o.sweat || m > 0.1) { const q = (t * 1.6) % 1; ell(ctx, 62 * sx, fy - 30 + q * 50, 8, 12); fs(ctx, `rgba(150,210,255,${0.9 * (1 - q)})`, INK, 2); }
    // arms
    for (const [sd, a] of [[-1, o.armL ?? 0.4], [1, o.armR ?? 0.4]]) {
      const ax = sd * (W / 2) * sx, ay = (top + H * 0.45) * sq, L = 70;
      const hx = ax + sd * Math.sin(a) * L, hy = ay + Math.cos(a) * L;
      line(ctx, ax, ay, hx, hy, INK, 9); ell(ctx, hx, hy, 12, 12); fs(ctx, '#fff', INK, 4);
    }
    ctx.restore();
  };

  // ------------------------------------------------------------------ popcorn + egg
  R.popcorn = (ctx, x, y, s = 1, o = {}) => {
    const p = clamp(o.pop ?? 1), t = o.t || 0;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.rot || 0);
    if (p < 0.5) { ell(ctx, 0, 0, 16, 20); fs(ctx, '#f0b43a', INK, 4); ell(ctx, -4, -6, 5, 7); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fill(); }
    else {
      const k = ease.outBack(clamp((p - 0.5) * 2));
      ctx.scale(k, k);
      for (let i = 0; i < 6; i++) { const a = i * TAU / 6 + 0.3, rr = 24; ell(ctx, Math.cos(a) * rr, Math.sin(a) * rr, 26, 24); fs(ctx, '#fff8e6', INK, 4); }
      ell(ctx, 0, 0, 30, 28); fs(ctx, '#fffbef', null); ell(ctx, 6, 12, 10, 8); ctx.fillStyle = '#f0b43a'; ctx.fill();
      if (o.face) { eyes(ctx, 0, -4, 7, o.expr || 'happy', t, 0, x); mouth(ctx, 0, 12, 18, o.expr || 'happy', t); }
    }
    ctx.restore();
  };
  R.egg = (ctx, x, y, s = 1, o = {}) => {
    const t = o.t || 0, b = clamp(o.burst || 0), wob = o.wobble || 0;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    if (b <= 0) {
      ctx.rotate(Math.sin(t * 30) * 0.12 * wob); ctx.translate(Math.sin(t * 41) * 6 * wob, 0);
      ctx.fillStyle = 'rgba(0,0,0,.2)'; ell(ctx, 0, 4, 60, 12); ctx.fill();
      ctx.beginPath(); ctx.moveTo(0, -150); ctx.bezierCurveTo(70, -150, 80, -40, 70, -20); ctx.quadraticCurveTo(50, 6, 0, 6); ctx.quadraticCurveTo(-50, 6, -70, -20); ctx.bezierCurveTo(-80, -40, -70, -150, 0, -150); ctx.closePath();
      fs(ctx, '#fbf6ec', INK, 6); ell(ctx, -26, -100, 14, 26); ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.fill();
      if (wob > 0.5) { line(ctx, -20, -90, 0, -70, INK, 4); line(ctx, 0, -70, -10, -50, INK, 4); line(ctx, 0, -70, 20, -60, INK, 4); }
      if (o.face) { eyes(ctx, 0, -70, 13, o.expr || 'scared', t); mouth(ctx, 0, -38, 30, o.expr || 'scared', t); }
    } else {
      const k = ease.outCubic(b);
      // splat
      ctx.beginPath();
      for (let i = 0; i < 18; i++) { const a = i * TAU / 18, rr = (i % 2 ? 90 : 150 + r2(i, 2) * 60) * k; ctx.lineTo(Math.cos(a) * rr, -60 + Math.sin(a) * rr * 0.8); }
      ctx.closePath(); fs(ctx, '#fffaf0', INK, 5);
      ell(ctx, 0, -60, 70 * k, 60 * k); fs(ctx, '#ffc21f', INK, 5); ell(ctx, -20, -76, 18 * k, 12 * k); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fill();
      // shell bits flying
      for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i - 3) * 0.45, d = 60 + k * 260; ctx.save(); ctx.translate(Math.cos(a) * d, -60 + Math.sin(a) * d + k * k * 120); ctx.rotate(i + k * 6); poly(ctx, [[-16, -10], [18, -14], [8, 14]]); fs(ctx, '#fbf6ec', INK, 3); ctx.restore(); }
      if (o.text !== false && b < 0.95 && D.toon) D.toon.burst(ctx, 0, -230, 90, { text: o.text || 'BLAR!', size: 44, scale: ease.outBack(clamp(b * 3)), color: '#ffd23f' });
    }
    ctx.restore();
  };
  R.eggFace = (ctx, co, a = 1) => {
    if (a <= 0) return;
    const [fx, fy] = root.ENG.focus(co, 'face'), s = (co.s || 1) * (co.headScale || 1);
    ctx.save(); ctx.globalAlpha = a; ctx.translate(fx, fy); ctx.scale(s, s);
    ctx.beginPath(); for (let i = 0; i < 16; i++) { const ang = i * TAU / 16, rr = i % 2 ? 46 : 72; ctx.lineTo(Math.cos(ang) * rr, 10 + Math.sin(ang) * rr * 0.8); } ctx.closePath(); fs(ctx, 'rgba(255,250,240,.95)', INK, 4);
    ell(ctx, 14, 4, 30, 26); fs(ctx, '#ffc21f', INK, 4);
    for (const [dx, l] of [[-30, 50], [24, 70], [50, 40]]) { ctx.beginPath(); ctx.moveTo(dx - 8, 50); ctx.quadraticCurveTo(dx - 8, 50 + l, dx, 50 + l); ctx.quadraticCurveTo(dx + 8, 50 + l, dx + 8, 50); ctx.closePath(); fs(ctx, '#ffd84a', null); }
    ctx.restore();
  };

  // ------------------------------------------------------------------ ovens
  R.radarange = (ctx, x, y, s = 1, o = {}) => {
    const t = o.t || 0, on = o.on || 0;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(0,0,0,.25)'; ell(ctx, 0, 6, 170, 22); ctx.fill();
    const g = ctx.createLinearGradient(-140, 0, 140, 0); g.addColorStop(0, '#dfe5ea'); g.addColorStop(1, '#8e98a3');
    ctx.beginPath(); ctx.roundRect(-140, -440, 280, 440, 22); fs(ctx, g, INK, 7);
    ctx.beginPath(); ctx.rect(-118, -420, 236, 70); fs(ctx, '#2f3a48', INK, 5);
    label(ctx, 'RADARANGE', 0, -385, { size: 34, color: '#ffd23f', stroke: false });
    for (let k = 0; k < 3; k++) { ell(ctx, -70 + k * 70, -310, 22, 22); fs(ctx, '#e8e2d0', INK, 5); const a = t * (k + 1) * 0.6 + k; line(ctx, -70 + k * 70, -310, -70 + k * 70 + Math.cos(a) * 16, -310 + Math.sin(a) * 16, INK, 4); }
    ctx.beginPath(); ctx.roundRect(-118, -270, 236, 170, 12); fs(ctx, '#aab4be', INK, 6);
    ctx.beginPath(); ctx.roundRect(-80, -240, 160, 110, 8); fs(ctx, on ? `rgba(255,200,110,${0.6 + 0.3 * Math.sin(t * 6)})` : '#3a4450', INK, 5);
    line(ctx, 90, -240, 90, -130, INK, 10);
    for (let k = 0; k < 5; k++) line(ctx, -100, -70 + k * 14, 100, -70 + k * 14, 'rgba(0,0,0,.35)', 5);
    ctx.restore();
  };
  R.microwave = (ctx, x, y, s = 1, o = {}) => {
    const t = o.t || 0, on = o.on || 0;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(0,0,0,.22)'; ell(ctx, 0, 4, 200, 16); ctx.fill();
    ctx.beginPath(); ctx.roundRect(-190, -210, 380, 210, 18); fs(ctx, '#e9ecef', INK, 6);
    ctx.beginPath(); ctx.roundRect(-170, -190, 250, 170, 10); fs(ctx, '#2c333b', INK, 5);
    if (on) { const g = ctx.createRadialGradient(-45, -100, 10, -45, -100, 150); g.addColorStop(0, `rgba(255,220,140,${0.85 * on})`); g.addColorStop(1, `rgba(255,190,90,${0.35 * on})`); ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(-164, -184, 238, 158, 8); ctx.fill(); }
    ctx.save(); ctx.translate(-45, -50); ctx.scale(Math.cos(t * 2.4 * (on ? 1 : 0)) * 0.4 + 0.6, 0.25); ell(ctx, 0, 0, 80, 80); fs(ctx, 'rgba(240,240,240,.9)', INK, 8); ctx.restore();
    if (o.inside) { ctx.save(); ctx.beginPath(); ctx.roundRect(-164, -184, 238, 158, 8); ctx.clip(); o.inside(ctx, -45, -56); ctx.restore(); }
    ctx.beginPath(); ctx.rect(96, -184, 80, 44); fs(ctx, '#0f2a1c', INK, 4);
    label(ctx, o.time || (on ? '0:30' : '12:00'), 136, -161, { size: 26, color: '#5dff9a', stroke: false });
    for (let k = 0; k < 6; k++) { ctx.beginPath(); ctx.roundRect(100 + (k % 2) * 40, -128 + Math.floor(k / 2) * 34, 32, 24, 5); fs(ctx, '#cfd5db', INK, 3); }
    if (o.ding > 0 && D.toon) D.toon.burst(ctx, 120, -260, 70, { text: 'TING!', size: 34, scale: ease.outBack(clamp(o.ding)), color: '#ffffff', textColor: '#e0303a' });
    ctx.restore();
  };
  R.kitchen = (ctx, o = {}) => {
    const cy = o.counter ?? 1300;
    ctx.fillStyle = '#f2ead8'; ctx.fillRect(-500, -500, 2080, cy + 500);
    for (let y = cy - 420; y < cy; y += 70) for (let x = -500; x < 1600; x += 70) { ctx.strokeStyle = 'rgba(80,120,140,.25)'; ctx.lineWidth = 3; ctx.strokeRect(x + ((y / 70) % 2) * 35, y, 70, 70); }
    ctx.fillStyle = '#d8e8ee'; ctx.fillRect(-500, cy - 420, 2080, 4);
    for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.rect(-40 + k * 300, cy - 1180, 260, 420); fs(ctx, '#7fb3a6', INK, 6); ell(ctx, -40 + k * 300 + (k % 2 ? 30 : 230), cy - 970, 10, 10); fs(ctx, '#e8c547', INK, 3); }
    ctx.beginPath(); ctx.rect(-500, cy - 20, 2080, 40); fs(ctx, '#e8e2d6', INK, 6);
    ctx.fillStyle = '#6fa598'; ctx.fillRect(-500, cy + 20, 2080, 1600);
    for (let k = 0; k < 6; k++) { ctx.beginPath(); ctx.rect(-480 + k * 340, cy + 50, 320, 380); fs(ctx, '#7fb3a6', INK, 5); line(ctx, -480 + k * 340 + 160, cy + 140, -480 + k * 340 + 160, cy + 200, INK, 8); }
    ctx.fillStyle = '#c9b9a0'; ctx.fillRect(-500, cy + 440, 2080, 1600); line(ctx, -500, cy + 440, 1580, cy + 440, INK, 5);
  };

  // ------------------------------------------------------------------ paper props
  R.patent = (ctx, x, y, s = 1, o = {}) => {
    const op = ease.outCubic(clamp(o.open ?? 1));
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s * op);
    ctx.fillStyle = 'rgba(30,20,10,.3)'; ctx.fillRect(-250, -330, 520, 700);
    ctx.beginPath(); ctx.rect(-260, -350, 520, 700); fs(ctx, '#f6f0de', INK, 6);
    label(ctx, 'PATEN', 0, -290, { size: 64, color: '#1f3a6a', stroke: false });
    label(ctx, 'METODE MEMASAK', 0, -230, { size: 30, color: '#1c1a20', stroke: false });
    label(ctx, 'DENGAN GELOMBANG MIKRO', 0, -194, { size: 26, color: '#1c1a20', stroke: false });
    // drawing: box + waves
    ctx.beginPath(); ctx.rect(-130, -130, 260, 170); fs(ctx, null, '#1f3a6a', 4);
    for (let k = 0; k < 3; k++) { ctx.beginPath(); for (let i = 0; i <= 20; i++) ctx.lineTo(-100 + i * 10, -60 + k * 30 + Math.sin(i * 1.2) * 8); ctx.lineWidth = 3; ctx.strokeStyle = '#1f3a6a'; ctx.stroke(); }
    for (let k = 0; k < 4; k++) line(ctx, -210, 100 + k * 40, k === 3 ? 60 : 210, 100 + k * 40, 'rgba(30,30,60,.4)', 6);
    ell(ctx, 160, 280, 50, 50); fs(ctx, '#b3262e', INK, 5); ell(ctx, 160, 280, 28, 28); ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fill();
    ctx.restore();
  };
  R.cheque = (ctx, x, y, s = 1, o = {}) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? -0.05); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(30,20,10,.3)'; ctx.fillRect(-300, -130, 620, 280);
    ctx.beginPath(); ctx.rect(-310, -150, 620, 280); fs(ctx, '#e4f0d8', INK, 6);
    for (let k = 0; k < 8; k++) line(ctx, -310, -150 + k * 40, 310, -150 + k * 40, 'rgba(60,120,60,.12)', 3);
    label(ctx, 'BONUS', -170, -100, { size: 40, color: '#2f6a3a', stroke: false });
    ctx.beginPath(); ctx.roundRect(110, -80, 170, 90, 10); fs(ctx, '#ffffff', INK, 5);
    label(ctx, o.amount || '$2', 195, -34, { size: 64, color: '#c8243c', stroke: false });
    line(ctx, -270, 60, 60, 60, 'rgba(30,30,60,.6)', 4);
    ctx.beginPath(); ctx.moveTo(-250, 50); ctx.bezierCurveTo(-200, 0, -170, 80, -110, 30); ctx.bezierCurveTo(-70, 0, -40, 60, 0, 40); ctx.lineWidth = 5; ctx.strokeStyle = '#1f3a6a'; ctx.stroke();
    ctx.restore();
  };

  D.radar = R;
})(typeof window !== 'undefined' ? window : globalThis);
