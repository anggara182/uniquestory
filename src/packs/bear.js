/* =========================================================================
 * packs/bear.js — WWII soldier-bear pack (Wojtek, Polish II Corps, 1942–1963)
 *   B.bear       the co-star: upright cartoon brown bear with big acting eyes
 *                o: x,y(feet) s t seed flip cub expr look armL armR walk jump
 *                   squash lean shake tilt headScale eyeScale hat crate bottle
 *                   ('milk'|'beer') salute wet blush sweat
 *                expr: neutral happy laugh shock sad cry smug determined sleepy love
 *   B.focus(o, part)  framing helper ('head' | 'body')
 *   B.persia     1942 Iran mountain road: dry ranges, dusty road, trucks, tents
 *   B.camp       army camp: tents, crates, washing line, pennant
 *   B.dock       harbour quay with a grey troopship and gangway
 *   B.cassino    Italian hills with a hilltop monastery + distant cartoon puffs
 *   B.zoo        Scottish zoo enclosure: stone wall, railings, rocks, pool, sign
 *   B.truck      1940s army lorry   B.tent  army tent   B.crate  ammo crate
 *   B.shower     camp shower (o.on 0..1 water)   B.bottle  milk | beer bottle
 *   B.paybook    soldier's pay book with a paw print (o.stamp 0..1)
 *   B.papers     notice sheet with a stamp line (o.title, o.lines, o.stamp)
 *   B.emblem     round badge: a bear carrying an artillery shell (generic)
 *   B.puff       distant artillery puff (q 0..1)
 * Hats added: 'beret_pl' (khaki beret), 'helmet_brodie' (wide-brim helmet),
 * 'zookeeper' (flat cap). Story space 1080 x 1920. Facing: right.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, lerp, ease, rnd, noise1 } = root.ENG;
  const D = root.D, INK = D.INK, { ell, poly, fs, line, shade, label } = D;
  const r2 = (i, j = 0) => rnd(i * 13.7 + j * 91.3 + 0.5);
  const TAU = Math.PI * 2;
  const C = {
    fur: '#8f5a34', furDark: '#6a3f22', furLight: '#b47a4a', belly: '#c99a6a', nose: '#2a1a14', pad: '#5a3424', iris: '#4a2a14',
    khaki: '#8a8458', khakiDark: '#5f5a3a', olive: '#6b7146', oliveDark: '#4a5032', sand: '#d8b98a', sandDark: '#b8955f',
    sky1: '#7fb6e0', sky2: '#cfe4f0', sky3: '#f6e6c8', grey: '#8a9098', greyDark: '#5f656d', wood: '#9a6a3c',
  };
  const B = { C };

  // ------------------------------------------------------------------ hats
  const baseHat = D.hat;
  D.hat = function (ctx, hat, t) {
    if (hat === 'beret_pl') {
      ctx.beginPath(); ctx.moveTo(-86, -52); ctx.quadraticCurveTo(-110, -128, -10, -132); ctx.quadraticCurveTo(110, -130, 96, -70); ctx.quadraticCurveTo(40, -48, -86, -52); ctx.closePath(); fs(ctx, C.khakiDark, INK, 5);
      ctx.beginPath(); ctx.moveTo(-84, -56); ctx.quadraticCurveTo(0, -40, 90, -62); ctx.lineWidth = 12; ctx.strokeStyle = '#3a3624'; ctx.stroke();
      ell(ctx, -46, -82, 13, 15); fs(ctx, '#c9b46a', INK, 3); // plain brass badge
    } else if (hat === 'helmet_brodie') {
      ell(ctx, 0, -70, 128, 26); fs(ctx, C.oliveDark, INK, 5);
      ctx.beginPath(); ctx.ellipse(0, -76, 78, 52, 0, Math.PI, 0); ctx.closePath(); fs(ctx, C.olive, INK, 5);
      ctx.fillStyle = 'rgba(255,255,255,.12)'; ell(ctx, -26, -104, 30, 10); ctx.fill();
    } else if (hat === 'zookeeper') {
      ctx.beginPath(); ctx.moveTo(-80, -60); ctx.quadraticCurveTo(-84, -120, 0, -122); ctx.quadraticCurveTo(84, -120, 80, -60); ctx.closePath(); fs(ctx, '#3f5a3a', INK, 5);
      ctx.beginPath(); ctx.moveTo(-10, -62); ctx.quadraticCurveTo(60, -64, 112, -46); ctx.quadraticCurveTo(60, -34, -10, -50); ctx.closePath(); fs(ctx, '#2a3a28', INK, 4);
    } else baseHat(ctx, hat, t);
  };

  // ------------------------------------------------------------------ bear
  const eye = (ctx, x, y, sz, ex, o, t, seed) => {
    const es = o.eyeScale || (ex === 'shock' ? 1.5 : 1), look = o.look ?? 0.3;
    const blink = o.blink ?? (((t + seed * 1.7) % 4.1) < 0.11 && !['laugh', 'shock', 'smug', 'cry', 'sleepy', 'love', 'happy'].includes(ex));
    const er = 19 * sz * es;
    ctx.save(); ctx.translate(x, y - (es - 1) * 8);
    if (ex === 'laugh' || ex === 'happy' || blink) { ctx.beginPath(); ctx.moveTo(-er, 3); ctx.quadraticCurveTo(0, (ex === 'laugh' || ex === 'happy') ? -er * 1.1 : er * 0.6, er, 3); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke(); }
    else if (ex === 'sleepy') { line(ctx, -er, 2, er, 2, INK, 6); }
    else if (ex === 'cry' || ex === 'sad') {
      ell(ctx, 0, 2, er, er * 1.05); fs(ctx, '#fff', INK, 5); ell(ctx, look * er * 0.3, 8, 8 * sz, 9 * sz); ctx.fillStyle = INK; ctx.fill();
      ctx.beginPath(); ctx.moveTo(-er - 4, -er * 0.6); ctx.lineTo(er + 4, -er * 1.1); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke();
      if (ex === 'cry') { const q = (t * 2 + sz) % 1; line(ctx, 0, er, 3, er + 18 + q * 34, 'rgba(120,190,255,.9)', 7); }
    } else if (ex === 'love') {
      ctx.beginPath(); ctx.moveTo(0, er * 0.8); ctx.bezierCurveTo(-er * 1.6, -er * 0.2, -er * 0.6, -er * 1.4, 0, -er * 0.4); ctx.bezierCurveTo(er * 0.6, -er * 1.4, er * 1.6, -er * 0.2, 0, er * 0.8); fs(ctx, '#e8344a', INK, 4);
    } else {
      ell(ctx, 0, 0, er, er * 1.1); fs(ctx, '#fff', INK, 5);
      const pr = ex === 'shock' ? 5 : 9 * sz, lx = clamp(look, -1, 1) * er * 0.42;
      ell(ctx, lx, 2, pr * 1.2, pr * 1.25); ctx.fillStyle = C.iris; ctx.fill();
      ell(ctx, lx, 2, pr * 0.62, pr * 0.66); ctx.fillStyle = INK; ctx.fill();
      ell(ctx, lx - pr * 0.4, -pr * 0.4, 3, 3); ctx.fillStyle = '#fff'; ctx.fill();
      if (ex === 'smug') { ctx.beginPath(); ctx.ellipse(0, 0, er + 2, er * 1.1 + 2, 0, Math.PI, 0); ctx.closePath(); fs(ctx, C.furDark, INK, 5); }
      if (ex === 'determined') line(ctx, -er, -er * 1.05, er, -er * 0.55, INK, 7);
    }
    ctx.restore();
  };

  B.crate = (ctx, x, y, s = 1, o = {}) => { // (x, y) = centre
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
    ctx.beginPath(); ctx.rect(-110, -62, 220, 124); fs(ctx, C.wood, INK, 6);
    for (const yy of [-20, 22]) line(ctx, -110, yy, 110, yy, 'rgba(50,28,10,.35)', 4);
    ctx.beginPath(); ctx.rect(-110, -62, 26, 124); fs(ctx, shade(C.wood, -0.15), INK, 4); ctx.beginPath(); ctx.rect(84, -62, 26, 124); fs(ctx, shade(C.wood, -0.15), INK, 4);
    label(ctx, o.text || 'AMUNISI', 0, 2, { size: 30, color: '#2a2418', stroke: false });
    ctx.restore();
  };
  B.bottle = (ctx, x, y, s = 1, kind = 'milk', rot = 0) => { // (x, y) = bottom centre
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    const body = kind === 'beer' ? '#7a4a1a' : '#f6f4ee', neck = kind === 'beer' ? '#6a3e14' : '#f0ece4';
    ctx.beginPath(); ctx.moveTo(-24, 0); ctx.lineTo(-24, -70); ctx.quadraticCurveTo(-24, -92, -10, -100); ctx.lineTo(-10, -128); ctx.lineTo(10, -128); ctx.lineTo(10, -100); ctx.quadraticCurveTo(24, -92, 24, -70); ctx.lineTo(24, 0); ctx.closePath(); fs(ctx, body, INK, 5);
    ctx.beginPath(); ctx.rect(-10, -136, 20, 10); fs(ctx, kind === 'beer' ? '#d8b13a' : '#e8a0b0', INK, 3);
    ctx.beginPath(); ctx.rect(-24, -60, 48, 34); fs(ctx, kind === 'beer' ? '#f2d58a' : '#7fb0e0', INK, 3);
    label(ctx, kind === 'beer' ? 'BIR' : 'SUSU', 0, -42, { size: 16, color: '#1c1a20', stroke: false });
    ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(-16, -90, 6, 80);
    void neck; ctx.restore();
  };

  B.bear = (ctx, o) => {
    const t = o.t || 0, seed = o.seed || 0, ex = o.expr || 'neutral', cub = !!o.cub;
    const s = (o.s || 1) * (cub ? 0.55 : 1), ph = t * 8 + seed * 1.3;
    const jump = (o.jump || 0) / s, shK = 1 / (1 + jump / 240);
    ctx.save(); ctx.translate(o.x, o.y); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    const LT = D.light;
    if (o.shadow !== false) { ctx.fillStyle = `rgba(${LT ? LT.tint || '20,30,70' : '0,0,0'},${(LT ? LT.alpha ?? 0.3 : 0.22) * shK})`; ell(ctx, LT ? Math.sign(LT.dx || 1) * 26 : 0, 4, 130 * shK, 18 * shK); ctx.fill(); }
    ctx.translate(0, -jump);
    if (o.lean) ctx.rotate(o.lean);
    if (o.flip) ctx.scale(-1, 1);
    const sq = o.squash || 1; if (sq !== 1) ctx.scale(1 / Math.sqrt(sq), sq);
    if (o.shake) ctx.translate(noise1(t * 31 + seed) * o.shake * 12, noise1(t * 27 + seed + 5) * o.shake * 8);
    const walk = !!o.walk, bob = walk ? -Math.abs(Math.sin(ph)) * 12 : Math.sin(t * 2.3 + seed) * 3;
    // legs
    for (const [d, back] of [[-1, true], [1, false]]) {
      const sw = walk ? Math.sin(ph + (back ? Math.PI : 0)) * 22 : 0, hx = d * 46;
      ctx.beginPath(); ctx.roundRect(hx - 30 + sw * 0.3, -120 + bob, 60, 112, 28); fs(ctx, back ? C.furDark : C.fur, INK, 6);
      ell(ctx, hx + 12 + sw, -10, 44, 20); fs(ctx, back ? C.furDark : C.fur, INK, 5);
      ell(ctx, hx + 22 + sw, -12, 16, 8); fs(ctx, C.pad, null);
    }
    ctx.translate(0, bob);
    const salute = !!o.salute, crate = !!o.crate, bottle = o.bottle;
    let aL = o.armL ?? 0.35, aR = o.armR ?? 0.35;
    if (crate) { aL = 2.75; aR = 2.75; }
    if (salute) aR = 2.55;
    if (bottle) aR = 2.0;
    const arm = (side, a, near) => {
      const sx = side * 84, sy = -270, L = 118, hx = sx + side * Math.sin(a) * L, hy = sy + Math.cos(a) * L;
      line(ctx, sx, sy, hx, hy, INK, 54); line(ctx, sx, sy, hx, hy, near ? C.fur : C.furDark, 42);
      ell(ctx, hx, hy, 30, 28); fs(ctx, near ? C.fur : C.furDark, INK, 5); ell(ctx, hx + side * 4, hy + 4, 14, 11); fs(ctx, C.pad, null);
      return [hx, hy];
    };
    arm(-1, aL, false);
    // body
    ell(ctx, 0, -220, 118, 140); const bg = ctx.createLinearGradient(-118, 0, 118, 0); bg.addColorStop(0, C.furLight); bg.addColorStop(1, C.furDark); fs(ctx, bg, INK, 7);
    ell(ctx, 14, -196, 72, 96); fs(ctx, C.belly, null);
    for (let k = 0; k < 7; k++) { const a = -2.6 + k * 0.5; line(ctx, Math.cos(a) * 112, -220 + Math.sin(a) * 132, Math.cos(a) * 124, -220 + Math.sin(a) * 146, 'rgba(60,30,14,.35)', 4); }
    if (o.patch) { ell(ctx, -70, -250, 22, 22); fs(ctx, '#c9b46a', INK, 3); }
    arm(1, aR, true);
    // head
    ctx.save(); ctx.translate(18, -380);
    ctx.rotate((o.tilt || 0) + (ex === 'laugh' ? Math.sin(t * 18) * 0.08 : 0));
    const hs = (o.headScale || 1) * (cub ? 1.35 : 1); if (hs !== 1) { ctx.translate(0, 60); ctx.scale(hs, hs); ctx.translate(0, -60); }
    for (const [x, y] of [[-66, -62], [62, -66]]) { ell(ctx, x, y, 34, 32); fs(ctx, C.fur, INK, 6); ell(ctx, x + 2, y + 3, 18, 16); fs(ctx, C.belly, null); }
    ell(ctx, 0, 0, 98, 88); const hg = ctx.createRadialGradient(-20, -26, 10, 0, 0, 104); hg.addColorStop(0, C.furLight); hg.addColorStop(1, C.furDark); fs(ctx, hg, INK, 7);
    if (o.blush || ex === 'love' || ex === 'happy') { ctx.fillStyle = 'rgba(240,110,120,.45)'; ell(ctx, -54, 30, 18, 11); ctx.fill(); ell(ctx, 72, 26, 18, 11); ctx.fill(); }
    ell(ctx, 26, 34, 50, 38); fs(ctx, C.belly, INK, 5); // muzzle
    ell(ctx, 34, 14, 20, 14); fs(ctx, C.nose, INK, 3); ell(ctx, 28, 9, 6, 4); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fill();
    const my = 46; ctx.lineWidth = 5; ctx.strokeStyle = INK;
    if (ex === 'laugh' || ex === 'shock') {
      const op = ex === 'shock' ? 1.1 : 0.8 + 0.3 * Math.abs(Math.sin(t * 20));
      ctx.beginPath(); ctx.moveTo(10, my); ctx.quadraticCurveTo(32, my + 34 * op, 56, my - 2); ctx.closePath(); fs(ctx, '#6a1a2a', INK, 5);
      ell(ctx, 33, my + 16 * op, 12, 6); ctx.fillStyle = '#e46a7c'; ctx.fill();
    } else if (ex === 'sad' || ex === 'cry') { ctx.beginPath(); ctx.moveTo(14, my + 12); ctx.quadraticCurveTo(34, my - 2, 54, my + 12); ctx.stroke(); }
    else if (ex === 'smug') { ctx.beginPath(); ctx.moveTo(12, my + 4); ctx.quadraticCurveTo(36, my + 12, 58, my - 8); ctx.stroke(); }
    else { ctx.beginPath(); ctx.moveTo(34, 26); ctx.lineTo(34, my); ctx.moveTo(12, my - 2); ctx.quadraticCurveTo(34, my + (ex === 'neutral' || ex === 'determined' || ex === 'sleepy' ? 6 : 16), 56, my - 2); ctx.stroke(); }
    eye(ctx, -24, -18, 1, ex, o, t, seed);
    eye(ctx, 38, -22, 0.9, ex, o, t, seed);
    if (o.hat) { ctx.save(); ctx.translate(0, -36); ctx.scale(0.98, 0.98); D.hat(ctx, o.hat, t); ctx.restore(); }
    if (o.sweat) { const q = (t * 1.3) % 1; ctx.beginPath(); ctx.moveTo(-96, -10 + q * 30); ctx.quadraticCurveTo(-84, 12 + q * 30, -96, 18 + q * 30); ctx.quadraticCurveTo(-108, 12 + q * 30, -96, -10 + q * 30); fs(ctx, 'rgba(150,210,255,.9)', INK, 3); }
    ctx.restore();
    if (crate) B.crate(ctx, 0, -560 + Math.sin(t * 8) * 4, 1.15, { rot: Math.sin(t * 4) * 0.04 });
    if (bottle) { // tipped up to the mouth: neck end lands on the muzzle
      const mx = 18 + 34 * hs, my = -380 + 60 - 14 * hs; // muzzle under the head's scale-about-(0,60)
      B.bottle(ctx, mx + 114, my + 58, 1.0, bottle, -1.1);
    }
    if (o.wet) { for (let k = 0; k < 8; k++) { const q = (t * 2 + r2(k, 3)) % 1, x = -110 + r2(k, 1) * 220; line(ctx, x, -330 + q * 300, x, -300 + q * 300, 'rgba(140,200,255,.85)', 5); } }
    ctx.restore();
  };
  /** framing helper: centre of the bear's head or whole body (story units) */
  B.focus = (o, part = 'body') => {
    const s = (o.s || 1) * (o.cub ? 0.55 : 1), d = o.flip ? -1 : 1, y = o.y - (o.jump || 0);
    const hk = o.cub ? 1.35 : 1;
    return part === 'head' ? [o.x + d * 22 * s, y - (380 + 0 * hk) * s] : [o.x, y - 250 * s];
  };

  // ------------------------------------------------------------------ props
  B.tent = (ctx, x, y, s = 1) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    poly(ctx, [[-170, 0], [0, -190], [170, 0]]); fs(ctx, C.olive, INK, 6);
    poly(ctx, [[-30, 0], [0, -150], [30, 0]]); fs(ctx, C.oliveDark, INK, 4);
    line(ctx, 0, -190, 0, -216, INK, 6); line(ctx, -170, 0, -220, 10, INK, 3); line(ctx, 170, 0, 220, 10, INK, 3);
    ctx.restore();
  };
  B.truck = (ctx, x, y, s = 1, o = {}) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip ? -1 : 1), s);
    const b = o.bounce ? Math.abs(Math.sin((o.t || 0) * 9)) * 6 : 0;
    ctx.save(); ctx.translate(0, -b);
    ctx.beginPath(); ctx.rect(-260, -250, 300, 170); fs(ctx, C.olive, INK, 6); // canvas back
    for (let k = 1; k < 4; k++) line(ctx, -260 + k * 75, -250, -260 + k * 75, -80, 'rgba(0,0,0,.18)', 4);
    ctx.beginPath(); ctx.moveTo(50, -80); ctx.lineTo(50, -200); ctx.lineTo(150, -200); ctx.lineTo(180, -140); ctx.lineTo(240, -130); ctx.lineTo(240, -80); ctx.closePath(); fs(ctx, C.oliveDark, INK, 6);
    ctx.beginPath(); ctx.rect(66, -186, 70, 50); fs(ctx, '#bcd8e6', INK, 4);
    ctx.fillStyle = INK; ctx.fillRect(-270, -86, 520, 16);
    ctx.restore();
    for (const wx of [-180, 170]) { ell(ctx, wx, -40, 42, 42); fs(ctx, '#222', INK, 5); ell(ctx, wx, -40, 18, 18); fs(ctx, '#777', INK, 3); }
    ctx.restore();
  };
  B.shower = (ctx, x, y, s = 1, o = {}) => {
    const t = o.t || 0, on = o.on ?? 1;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    line(ctx, -150, 0, -150, -720, INK, 16); line(ctx, -150, -720, 40, -720, INK, 14); line(ctx, -150, -720, 40, -720, '#9aa2aa', 7);
    ell(ctx, 40, -700, 50, 20); fs(ctx, '#7a8088', INK, 4);
    poly(ctx, [[-60, -760], [140, -760], [150, -730], [-70, -730]]); fs(ctx, C.wood, INK, 4); // water barrel lid
    ctx.beginPath(); ctx.rect(-40, -840, 160, 80); fs(ctx, shade(C.wood, -0.1), INK, 5);
    if (on > 0) for (let k = 0; k < 14; k++) { const q = (t * 2.4 + r2(k, 2)) % 1, xx = 40 + (r2(k, 5) - 0.5) * 120 * (0.4 + q); line(ctx, xx, -690 + q * 640, xx, -650 + q * 640, `rgba(140,200,255,${0.85 * on})`, 5); }
    ell(ctx, 40, 6, 170, 26); ctx.fillStyle = 'rgba(120,180,230,.35)'; ctx.fill();
    ctx.restore();
  };
  B.paybook = (ctx, x, y, s = 1, o = {}) => {
    const st = clamp(o.stamp ?? 1);
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(30,20,10,.3)'; ctx.fillRect(-250, -300, 520, 620);
    ctx.beginPath(); ctx.roundRect(-260, -320, 520, 620, 16); fs(ctx, '#d8cfa8', INK, 6);
    ctx.beginPath(); ctx.rect(-260, -320, 520, 90); fs(ctx, C.khakiDark, INK, 5);
    label(ctx, o.head || 'BUKU GAJI PRAJURIT', 0, -274, { size: 34, color: '#f4ecd0', stroke: false });
    const rows = o.rows || [['NAMA', 'WOJTEK'], ['PANGKAT', 'PRAJURIT'], ['NOMOR', '— — —']];
    rows.forEach(([k, v], i) => {
      const yy = -170 + i * 92; label(ctx, k, -150, yy, { size: 26, color: '#6a5a3a', stroke: false });
      label(ctx, v, 70, yy, { size: 40, color: '#1c1a20', stroke: false }); line(ctx, -40, yy + 28, 220, yy + 28, 'rgba(60,50,30,.35)', 3);
    });
    if (st > 0) { // paw-print "signature"
      ctx.save(); ctx.translate(120, 190); ctx.rotate(-0.2); const k = lerp(1.8, 1, ease.outCubic(st)); ctx.scale(k, k); ctx.globalAlpha = st;
      ctx.fillStyle = '#4a2a1a'; ell(ctx, 0, 14, 44, 36); ctx.fill();
      for (const [px, py] of [[-46, -30], [-16, -50], [16, -50], [46, -30]]) { ell(ctx, px, py, 15, 18); ctx.fill(); }
      ctx.restore();
      label(ctx, 'TANDA TANGAN', -110, 230, { size: 22, color: '#6a5a3a', stroke: false });
    }
    ctx.restore();
  };
  B.papers = (ctx, x, y, s = 1, o = {}) => {
    const st = clamp(o.stamp || 0);
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(30,20,10,.3)'; ctx.fillRect(-240, -310, 500, 640);
    ctx.beginPath(); ctx.rect(-250, -330, 500, 640); fs(ctx, '#f4efe0', INK, 5);
    label(ctx, o.title || 'PERATURAN KAPAL', 0, -270, { size: 38, color: '#1c1a20', stroke: false });
    line(ctx, -200, -236, 200, -236, INK, 3);
    (o.lines || []).forEach((l, i) => label(ctx, l, 0, -160 + i * 70, { size: 42, color: '#8a1a1a', stroke: false }));
    for (let k = 0; k < 4; k++) line(ctx, -190, 70 + k * 40, k === 3 ? 60 : 190, 70 + k * 40, 'rgba(40,30,20,.3)', 7);
    if (st > 0) {
      const k = lerp(2, 1, ease.outCubic(st)); ctx.save(); ctx.translate(40, 240); ctx.rotate(-0.18); ctx.scale(k, k); ctx.globalAlpha = clamp(st * 2);
      ctx.beginPath(); ctx.roundRect(-190, -50, 380, 100, 12); ctx.lineWidth = 10; ctx.strokeStyle = '#c8243c'; ctx.stroke();
      label(ctx, o.stampText || 'DILARANG', 0, 2, { size: 62, color: '#c8243c', stroke: false }); ctx.restore();
    }
    ctx.restore();
  };
  B.emblem = (ctx, x, y, r = 200, o = {}) => {
    const t = o.t || 0;
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0);
    ell(ctx, 0, 0, r, r); fs(ctx, '#f2ead0', INK, 8); ell(ctx, 0, 0, r * 0.86, r * 0.86); fs(ctx, '#2f5f8a', INK, 5);
    // bear silhouette carrying a shell
    ctx.fillStyle = '#f2ead0'; const k = r / 200;
    ctx.save(); ctx.scale(k, k);
    ell(ctx, -6, 40, 54, 70); ctx.fill(); ell(ctx, 18, -54, 40, 36); ctx.fill(); ell(ctx, -6, -86, 13, 13); ctx.fill(); ell(ctx, 38, -84, 13, 13); ctx.fill();
    ell(ctx, 50, -48, 22, 15); ctx.fill();
    ctx.beginPath(); ctx.roundRect(-30, 98, 26, 50, 12); ctx.fill(); ctx.beginPath(); ctx.roundRect(10, 98, 26, 50, 12); ctx.fill();
    line(ctx, -40, 0, -74, -100, '#f2ead0', 30); line(ctx, 30, 0, 70, -100, '#f2ead0', 30);
    ctx.save(); ctx.translate(0, -122); ctx.rotate(0.05 * Math.sin(t * 3));
    ctx.beginPath(); ctx.moveTo(-96, -20); ctx.lineTo(60, -20); ctx.quadraticCurveTo(110, -20, 116, 0); ctx.quadraticCurveTo(110, 20, 60, 20); ctx.lineTo(-96, 20); ctx.closePath(); ctx.fillStyle = '#d8b13a'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke();
    ctx.restore(); ctx.restore();
    ctx.restore();
  };
  B.puff = (ctx, x, y, q, s = 1) => {
    if (q <= 0 || q >= 1) return;
    const a = (1 - q) * 0.9;
    for (let k = 0; k < 5; k++) { const ang = k * 1.3, d = q * 60 * s; ell(ctx, x + Math.cos(ang) * d, y - q * 40 * s + Math.sin(ang) * d * 0.6, (20 + q * 40) * s, (18 + q * 34) * s); fs(ctx, `rgba(230,226,216,${a})`, `rgba(60,56,50,${a * 0.6})`, 3); }
    if (q < 0.15) { ell(ctx, x, y, 22 * s, 22 * s); ctx.fillStyle = 'rgba(255,210,90,.9)'; ctx.fill(); }
  };

  // ------------------------------------------------------------------ backgrounds
  const ranges = (ctx, gy, sc, cols) => {
    cols.forEach((col, li) => {
      ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-500, gy);
      for (let x = -500; x <= 1580; x += 30) ctx.lineTo(x, gy - 120 - li * -40 - Math.abs(noise1(x * 0.0035 + li * 7 + sc * 0.0004 * (li + 1))) * (300 - li * 80));
      ctx.lineTo(1580, gy); ctx.closePath(); ctx.fill();
    });
  };
  B.persia = (ctx, o = {}) => {
    const t = o.t || 0, gy = o.ground ?? 1250, sc = o.scroll || 0;
    D.sky(ctx, [C.sky1, C.sky2, C.sky3], -500, -500, 2080, gy + 500);
    if (o.sun !== false) D.sun(ctx, 840, 280, 80, t, '255,230,150');
    ranges(ctx, gy, sc, ['#c9a982', '#b48a62', '#9a7452']);
    const g = ctx.createLinearGradient(0, gy, 0, 2400); g.addColorStop(0, C.sand); g.addColorStop(1, C.sandDark); ctx.fillStyle = g; ctx.fillRect(-500, gy, 2080, 2600);
    ctx.fillStyle = '#c4a272'; ctx.beginPath(); ctx.moveTo(380, gy); ctx.lineTo(700, gy); ctx.lineTo(1500, 2400); ctx.lineTo(-400, 2400); ctx.closePath(); ctx.fill(); // dusty road
    for (let k = 0; k < 30; k++) { const x = r2(k, 1) * 1900 - 400, y = gy + 40 + r2(k, 2) * 700; ell(ctx, x, y, 10 + r2(k, 3) * 16, 5 + r2(k, 4) * 6); ctx.fillStyle = 'rgba(120,90,50,.3)'; ctx.fill(); }
    if (o.tents !== false) { B.tent(ctx, 120 - sc * 0.5, gy + 30, 0.6); B.tent(ctx, 300 - sc * 0.5, gy + 20, 0.5); }
    if (o.trucks) B.truck(ctx, 860 - sc * 0.7, gy + 60, 0.7, { t, bounce: true });
  };
  B.camp = (ctx, o = {}) => {
    const t = o.t || 0, gy = o.ground ?? 1250;
    D.sky(ctx, [C.sky1, C.sky2, C.sky3], -500, -500, 2080, gy + 500);
    ranges(ctx, gy - 40, 0, ['#c9b08a']);
    const g = ctx.createLinearGradient(0, gy, 0, 2400); g.addColorStop(0, '#cdb688'); g.addColorStop(1, '#a88d5e'); ctx.fillStyle = g; ctx.fillRect(-500, gy, 2080, 2600);
    B.tent(ctx, 100, gy + 20, 0.75); B.tent(ctx, 420, gy - 10, 0.55); B.tent(ctx, 960, gy + 30, 0.8);
    line(ctx, 640, gy, 640, gy - 420, INK, 8); poly(ctx, [[640, gy - 420], [740, gy - 400 + Math.sin(t * 4) * 6], [640, gy - 380]]); fs(ctx, '#e8e2d0', INK, 3); // plain pennant
    line(ctx, -200, gy - 260, 1300, gy - 230, '#3a3020', 3); // washing line
    for (let k = 0; k < 6; k++) { const x = -120 + k * 230, y = gy - 255 + k * 4.5; ctx.beginPath(); ctx.rect(x, y, 60, 80 + (k % 2) * 20); fs(ctx, k % 2 ? C.khaki : '#e8e2d0', INK, 3); }
    for (let k = 0; k < 3; k++) B.crate(ctx, 780 + k * 70, gy + 120 - k * 70, 0.5);
  };
  B.dock = (ctx, o = {}) => {
    const t = o.t || 0, hz = o.horizon ?? 1000;
    D.sky(ctx, ['#8fb8d8', '#cfe0ec', '#eef0e8'], -500, -500, 2080, hz + 500);
    for (let i = 0; i < 3; i++) D.cloud(ctx, ((i * 560 + 160 + t * 10) % 1900) - 400, 260 + i * 110, 0.8);
    const sg = ctx.createLinearGradient(0, hz, 0, 1500); sg.addColorStop(0, '#5f8fb0'); sg.addColorStop(1, '#3f6a8a'); ctx.fillStyle = sg; ctx.fillRect(-500, hz, 2080, 600);
    for (let k = 0; k < 10; k++) line(ctx, -400 + k * 200 + Math.sin(t + k) * 20, hz + 60 + (k % 3) * 60, -320 + k * 200 + Math.sin(t + k) * 20, hz + 60 + (k % 3) * 60, 'rgba(255,255,255,.4)', 4);
    // troopship
    const by = Math.sin(t * 1.2) * 4;
    ctx.save(); ctx.translate(0, by);
    ctx.beginPath(); ctx.moveTo(-400, hz + 160); ctx.lineTo(1300, hz + 160); ctx.lineTo(1240, hz + 330); ctx.lineTo(-360, hz + 330); ctx.closePath(); fs(ctx, C.grey, INK, 6);
    for (let k = 0; k < 16; k++) { ell(ctx, -300 + k * 100, hz + 210, 12, 12); fs(ctx, '#d8e6ee', INK, 3); }
    ctx.beginPath(); ctx.rect(200, hz - 60, 520, 220); fs(ctx, '#c8ccd0', INK, 6);
    for (let k = 0; k < 6; k++) { ctx.beginPath(); ctx.rect(230 + k * 80, hz - 30, 50, 40); fs(ctx, '#9fbcd0', INK, 3); }
    ctx.beginPath(); ctx.rect(420, hz - 220, 90, 160); fs(ctx, '#3f454c', INK, 5); ctx.fillStyle = '#c8243c'; ctx.fillRect(420, hz - 220, 90, 30);
    ctx.restore();
    if (D.toon) D.toon.smoke(ctx, 465, hz - 230, { t, s: 0.8, n: 4, alpha: 0.6 });
    // quay
    const g = ctx.createLinearGradient(0, 1330, 0, 2400); g.addColorStop(0, '#9a8a74'); g.addColorStop(1, '#6e6050'); ctx.fillStyle = g; ctx.fillRect(-500, 1330, 2080, 1100);
    line(ctx, -500, 1330, 1580, 1330, INK, 7);
    for (let k = 0; k < 14; k++) line(ctx, -500 + k * 160, 1340, -560 + k * 200, 2400, 'rgba(40,30,20,.25)', 4);
    ctx.beginPath(); ctx.moveTo(700, 1330); ctx.lineTo(820, hz + 170 + by); ctx.lineTo(870, hz + 170 + by); ctx.lineTo(760, 1330); ctx.closePath(); fs(ctx, C.wood, INK, 4); // gangway
    for (const bx of [-60, 1000]) { ctx.beginPath(); ctx.rect(bx, 1270, 50, 70); fs(ctx, '#3a3a3a', INK, 4); }
  };
  B.cassino = (ctx, o = {}) => {
    const t = o.t || 0, gy = o.ground ?? 1300;
    D.sky(ctx, ['#9ab8d0', '#d8e2e6', '#f0e6d2'], -500, -500, 2080, gy + 500);
    // the hill with the monastery
    ctx.fillStyle = '#8a9a6a'; ctx.beginPath(); ctx.moveTo(-500, gy); ctx.quadraticCurveTo(300, gy - 900, 540, gy - 760); ctx.quadraticCurveTo(820, gy - 640, 1580, gy - 120); ctx.lineTo(1580, gy); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(60,70,40,.35)'; ctx.lineWidth = 4; for (let k = 0; k < 6; k++) { ctx.beginPath(); ctx.moveTo(-200 + k * 260, gy); ctx.quadraticCurveTo(200 + k * 120, gy - 400 - k * 30, 540, gy - 740); ctx.stroke(); }
    const mx = 540, my = gy - 760;
    ctx.beginPath(); ctx.rect(mx - 230, my - 110, 460, 110); fs(ctx, '#ece6d6', INK, 5);
    for (let k = 0; k < 9; k++) { ctx.beginPath(); ctx.rect(mx - 210 + k * 48, my - 84, 20, 30); fs(ctx, '#5a5a6a', INK, 2); }
    poly(ctx, [[mx - 250, my - 110], [mx, my - 170], [mx + 250, my - 110]]); fs(ctx, '#b0553a', INK, 4);
    ctx.beginPath(); ctx.rect(mx - 40, my - 230, 80, 120); fs(ctx, '#ece6d6', INK, 4); poly(ctx, [[mx - 48, my - 230], [mx, my - 290], [mx + 48, my - 230]]); fs(ctx, '#b0553a', INK, 4);
    // distant puffs (cartoon artillery)
    if (o.puffs !== false) for (let k = 0; k < 5; k++) { const q = ((t * 0.7 + r2(k, 1)) % 1.6) / 1.6 * 1.25; B.puff(ctx, 140 + r2(k, 2) * 800, gy - 300 - r2(k, 3) * 330, q, 1.2); }
    // foreground road
    const g = ctx.createLinearGradient(0, gy, 0, 2400); g.addColorStop(0, '#a89a74'); g.addColorStop(1, '#7a6c50'); ctx.fillStyle = g; ctx.fillRect(-500, gy, 2080, 2600);
    for (let k = 0; k < 20; k++) { ell(ctx, r2(k, 5) * 1900 - 400, gy + 60 + r2(k, 6) * 600, 26, 9); ctx.fillStyle = 'rgba(70,60,40,.3)'; ctx.fill(); }
    if (o.trucks) B.truck(ctx, 120, gy + 70, 0.6, { t, bounce: true });
  };
  B.zoo = (ctx, o = {}) => {
    const t = o.t || 0, gy = o.ground ?? 1250;
    D.sky(ctx, ['#a8b8c8', '#d6dee4', '#eef0ec'], -500, -500, 2080, gy + 500);
    for (let i = 0; i < 4; i++) D.cloud(ctx, ((i * 480 + 100 + t * 8) % 1900) - 400, 220 + i * 100, 1, 'rgba(255,255,255,.9)');
    ctx.fillStyle = '#6f8a5a'; ctx.beginPath(); ctx.moveTo(-500, gy - 160); for (let x = -500; x <= 1580; x += 60) ctx.lineTo(x, gy - 200 - Math.abs(noise1(x * 0.004)) * 120); ctx.lineTo(1580, gy); ctx.lineTo(-500, gy); ctx.closePath(); ctx.fill();
    const g = ctx.createLinearGradient(0, gy, 0, 2400); g.addColorStop(0, '#8aaa5e'); g.addColorStop(1, '#5f7f40'); ctx.fillStyle = g; ctx.fillRect(-500, gy, 2080, 2600);
    // rocks + pool
    for (const [x, y, r] of [[120, gy + 20, 120], [900, gy - 10, 150]]) { ctx.beginPath(); ctx.moveTo(x - r, y); ctx.quadraticCurveTo(x - r * 0.8, y - r * 1.1, x, y - r); ctx.quadraticCurveTo(x + r * 0.9, y - r * 0.9, x + r, y); ctx.closePath(); fs(ctx, '#9a9890', INK, 5); }
    ell(ctx, 700, gy + 160, 220, 50); fs(ctx, '#7fb0c8', INK, 5);
    // stone wall + railings (front)
    const wy = o.wallY ?? 1820;
    ctx.beginPath(); ctx.rect(-500, wy, 2080, 200); fs(ctx, '#b0a690', INK, 6);
    for (let r = 0; r < 3; r++) for (let k = 0; k < 18; k++) { ctx.beginPath(); ctx.rect(-500 + k * 130 + (r % 2) * 65, wy + r * 66, 130, 66); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(60,50,40,.35)'; ctx.stroke(); }
    if (o.rails !== false) { for (let k = 0; k < 24; k++) line(ctx, -480 + k * 90, wy, -480 + k * 90, wy - 140, '#2a2a2e', 7); line(ctx, -500, wy - 140, 1580, wy - 140, '#2a2a2e', 9); }
    if (o.sign !== false) { ctx.beginPath(); ctx.rect(560, wy - 320, 360, 120); fs(ctx, '#3f5a3a', INK, 5); line(ctx, 740, wy - 200, 740, wy - 140, INK, 8); label(ctx, o.signText || 'KEBUN BINATANG', 740, wy - 260, { size: 34, color: '#f4ecd0', stroke: false }); }
  };

  D.bear = B;
})(typeof window !== 'undefined' ? window : globalThis);
