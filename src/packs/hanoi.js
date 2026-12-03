/* =========================================================================
 * packs/hanoi.js — French-colonial Hanoi c.1900 (rat bounty story)
 *   H.street     tropical sky, yellow French villas + Vietnamese tube houses,
 *                trees, dusty road; o: ground, scroll, manholes [{x, open}]
 *   H.sewer      cut-away: street slice on top, brick sewer tunnel below with
 *                flowing water, shaft + ladder; o: top, ty, shaftX
 *   H.rat        the co-star: upright cartoon rat with big acting eyes
 *                o: x,y(feet) s t seed flip run expr look tail(false = stub +
 *                   plaster) armL armR jump squash lean shake hat headScale
 *                expr: neutral smile smug shock laugh side angry cry scream
 *   H.ratFocus   framing helper ('head' | 'body')
 *   H.tail       loose rat tail prop
 *   H.coin       copper cent coin
 *   H.cage       wire cage (o.n rats inside, drawn by caller or simple)
 *   H.poster     bounty poster (o.open, title, lines)
 *   H.counter    office counter / desk with ledger
 *   H.scissors   big cartoon scissors (o.open 0..1)
 * Hats added: 'pith' (colonial pith helmet), 'conical' (nón lá).
 * Story space 1080 x 1920. Facing: right.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, lerp, ease, rnd, noise1 } = root.ENG;
  const D = root.D, INK = D.INK, { ell, poly, fs, line, shade, label } = D;
  const r2 = (i, j = 0) => rnd(i * 13.7 + j * 91.3 + 0.5);
  const TAU = Math.PI * 2;
  const C = {
    sky1: '#5fb0e0', sky2: '#bfe4f0', sky3: '#f8ead0', villa: '#e8b84a', villaDark: '#c9963a', shutter: '#3f7a5a', roof: '#b8573a',
    tube: ['#e8d9b8', '#d8e4c8', '#f0cfc0', '#cfe0e8', '#efe6a8'], road: '#c8a878', roadDark: '#a8885a',
    fur: '#8f8c9c', furDark: '#6d6a7c', belly: '#d6d1dc', pink: '#f0a8b4', pinkDark: '#d8808e', iris: '#3a2a20',
    brick: '#9a5a3e', brickDark: '#6e3e2a', water: '#5a7a6a', copper: '#c87a3a',
  };
  const H = { C };

  // ------------------------------------------------------------------ hats
  const baseHat = D.hat;
  D.hat = function (ctx, hat, t) {
    if (hat === 'pith') { // white colonial pith helmet
      ell(ctx, 0, -60, 122, 24); fs(ctx, '#ece6d4', INK, 5);
      ctx.beginPath(); ctx.moveTo(-78, -64); ctx.quadraticCurveTo(-86, -160, 0, -164); ctx.quadraticCurveTo(86, -160, 78, -64); ctx.closePath(); fs(ctx, '#f6f1e2', INK, 5);
      ctx.fillStyle = '#c9a227'; ctx.fillRect(-78, -84, 156, 14); ctx.strokeRect(-78, -84, 156, 14);
      ell(ctx, 0, -164, 10, 7); fs(ctx, '#ece6d4', INK, 3);
    } else if (hat === 'conical') { // nón lá
      poly(ctx, [[-150, -46], [0, -190], [150, -46]]); fs(ctx, '#e8cf8a', INK, 5);
      for (let k = 1; k < 5; k++) { const y = -190 + k * 30, hw = 150 * k * 30 / 144; line(ctx, -hw, y, hw, y, 'rgba(120,80,20,.35)', 3); }
      ctx.beginPath(); ctx.moveTo(-150, -46); ctx.quadraticCurveTo(0, -30, 150, -46); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke();
      line(ctx, -70, -40, -40, 40, 'rgba(60,40,20,.6)', 3); line(ctx, 70, -40, 40, 40, 'rgba(60,40,20,.6)', 3);
    } else baseHat(ctx, hat, t);
  };

  // ------------------------------------------------------------------ street
  const villa = (ctx, x, base, w, h) => {
    ctx.beginPath(); ctx.rect(x, base - h, w, h); fs(ctx, C.villa, INK, 5);
    poly(ctx, [[x - 20, base - h], [x + 40, base - h - 110], [x + w - 40, base - h - 110], [x + w + 20, base - h]]); fs(ctx, C.roof, INK, 5);
    ctx.fillStyle = '#f4ecd8'; ctx.fillRect(x - 10, base - h - 4, w + 20, 18); ctx.strokeRect(x - 10, base - h - 4, w + 20, 18);
    const fl = 2, fh = (h - 20) / fl;
    for (let f = 0; f < fl; f++) for (let k = 0; k < 3; k++) {
      const wx = x + 26 + k * (w - 52) / 3, ww = (w - 52) / 3 - 20, wy = base - h + 40 + f * fh, wh = fh - 60;
      ctx.beginPath(); ctx.moveTo(wx, wy + wh); ctx.lineTo(wx, wy + 24); ctx.quadraticCurveTo(wx + ww / 2, wy - 10, wx + ww, wy + 24); ctx.lineTo(wx + ww, wy + wh); ctx.closePath(); fs(ctx, '#e8f0f0', INK, 4);
      ctx.fillStyle = C.shutter; ctx.fillRect(wx - 14, wy + 20, 12, wh - 20); ctx.fillRect(wx + ww + 2, wy + 20, 12, wh - 20);
      if (f === 0) { line(ctx, wx - 16, wy + wh + 4, wx + ww + 16, wy + wh + 4, INK, 6); for (let b = 0; b < 5; b++) line(ctx, wx - 10 + b * (ww + 20) / 4, wy + wh + 4, wx - 10 + b * (ww + 20) / 4, wy + wh - 26, INK, 3); }
    }
    line(ctx, x, base - h * 0.5 + 6, x + w, base - h * 0.5 + 6, C.villaDark, 8);
  };
  const tube = (ctx, x, base, w, h, i) => {
    const col = C.tube[i % C.tube.length];
    ctx.beginPath(); ctx.rect(x, base - h, w, h); fs(ctx, col, INK, 5);
    ctx.beginPath(); ctx.moveTo(x - 24, base - h + 10); ctx.lineTo(x + w + 24, base - h + 10); ctx.lineTo(x + w + 6, base - h - 40); ctx.lineTo(x - 6, base - h - 40); ctx.closePath(); fs(ctx, '#8a4a32', INK, 5);
    for (let k = 0; k < 6; k++) line(ctx, x - 10 + k * (w + 20) / 5, base - h + 8, x + k * w / 5, base - h - 38, 'rgba(0,0,0,.2)', 3);
    const floors = Math.max(2, Math.floor(h / 170));
    for (let f = 0; f < floors - 1; f++) { const wy = base - h + 50 + f * 170; ctx.beginPath(); ctx.rect(x + 22, wy, w - 44, 90); fs(ctx, '#6a4a32', INK, 4); line(ctx, x + w / 2, wy, x + w / 2, wy + 90, INK, 3); }
    ctx.beginPath(); ctx.rect(x + 12, base - 150, w - 24, 150); fs(ctx, '#5a3a24', INK, 4); // shop front
    ctx.beginPath(); ctx.rect(x + 8, base - 200, w - 16, 44); fs(ctx, '#c8323a', INK, 4);
    for (let k = 0; k < 3; k++) { ell(ctx, x + w * (0.3 + k * 0.2), base - 178, 10, 10); ctx.fillStyle = '#f2c94c'; ctx.fill(); }
  };
  const tree = (ctx, x, base, s) => {
    ctx.save(); ctx.translate(x, base); ctx.scale(s, s);
    line(ctx, 0, 0, 0, -260, INK, 30); line(ctx, 0, 0, 0, -260, '#6a4a32', 20);
    for (const [cx, cy, r] of [[-70, -300, 90], [70, -310, 95], [0, -370, 110], [-120, -240, 60], [120, -250, 65]]) { ell(ctx, cx, cy, r * 1.15, r * 0.85); fs(ctx, '#5f9a4a', INK, 5); ell(ctx, cx - r * 0.25, cy - r * 0.3, r * 0.5, r * 0.25); ctx.fillStyle = 'rgba(255,255,210,.2)'; ctx.fill(); }
    ctx.restore();
  };
  H.manhole = (ctx, x, y, o = {}) => {
    ell(ctx, x, y, 90, 26); fs(ctx, o.open ? '#1c1a20' : '#5a5a60', INK, 5);
    if (!o.open) for (let k = -2; k <= 2; k++) line(ctx, x - 70 + Math.abs(k) * 6, y + k * 8, x + 70 - Math.abs(k) * 6, y + k * 8, 'rgba(0,0,0,.35)', 3);
    else { ell(ctx, x + 120, y + 6, 88, 24); fs(ctx, '#5a5a60', INK, 5); }
  };
  H.street = (ctx, o = {}) => {
    const t = o.t || 0, gy = o.ground ?? 1250, sc = o.scroll || 0;
    D.sky(ctx, o.sky || [C.sky1, C.sky2, C.sky3], -500, -500, 2080, gy + 500);
    if (o.sun !== false) D.sun(ctx, o.sunX ?? 860, o.sunY ?? 260, 70, t, '255,236,170');
    for (let i = 0; i < 3; i++) D.cloud(ctx, ((i * 560 + 160 + t * 10 - sc * 0.1) % 1900) - 400, 220 + i * 120, 0.8);
    for (let i = -2; i < 8; i++) {
      const x = i * 260 - 260 - sc * 0.6;
      if ((i + 20) % 3 === 0) villa(ctx, x - 20, gy, 300, 520); else tube(ctx, x + 20, gy, 150 + r2(i, 3) * 50, 420 + r2(i, 5) * 160, i + 7);
    }
    for (const tx of o.trees || [60, 980]) tree(ctx, tx - sc * 0.6, gy + 10, 0.8);
    const g = ctx.createLinearGradient(0, gy, 0, 2400); g.addColorStop(0, '#d8bc8a'); g.addColorStop(1, C.roadDark);
    ctx.fillStyle = g; ctx.fillRect(-500, gy, 2080, 2600);
    ctx.fillStyle = 'rgba(60,40,20,.35)'; ctx.fillRect(-500, gy - 4, 2080, 12);
    for (let k = 0; k < 40; k++) { const q = r2(k, 9), y = gy + 40 + q * q * 1000, x = ((r2(k, 2) * 2000 - sc * (0.6 + q)) % 2080 + 2080) % 2080 - 500; ell(ctx, x, y, 14 + q * 30, 4 + q * 8); ctx.fillStyle = 'rgba(120,90,50,.25)'; ctx.fill(); }
    for (const m of o.manholes || []) H.manhole(ctx, m.x - sc, m.y ?? gy + 260, m);
  };

  // ------------------------------------------------------------------ sewer
  H.sewer = (ctx, o = {}) => {
    const t = o.t || 0, top = o.top ?? 620, ty = o.ty ?? 1320, R = o.r ?? 380, sx = o.shaftX ?? 760;
    H.street(ctx, { t, ground: top, sun: false, trees: [80], scroll: o.scroll || 0 });
    const g = ctx.createLinearGradient(0, top + 20, 0, 2400); g.addColorStop(0, '#7a5a3e'); g.addColorStop(1, '#4a3424');
    ctx.fillStyle = g; ctx.fillRect(-500, top + 30, 2080, 2600);
    line(ctx, -500, top + 30, 1580, top + 30, INK, 6);
    for (let k = 0; k < 40; k++) { ell(ctx, r2(k, 1) * 2000 - 460, top + 60 + r2(k, 2) * 1500, 12 + r2(k, 3) * 16, 8 + r2(k, 4) * 10); ctx.fillStyle = 'rgba(30,20,10,.25)'; ctx.fill(); }
    // shaft + ladder
    ctx.fillStyle = '#2a2228'; ctx.fillRect(sx - 70, top + 30, 140, ty - R * 0.7 - top);
    line(ctx, sx - 70, top + 30, sx - 70, ty - R * 0.6, INK, 6); line(ctx, sx + 70, top + 30, sx + 70, ty - R * 0.6, INK, 6);
    for (let y = top + 70; y < ty - R * 0.6; y += 50) line(ctx, sx - 40, y, sx + 40, y, '#9a9aa0', 6);
    line(ctx, sx - 40, top + 50, sx - 40, ty - R * 0.6, '#9a9aa0', 6); line(ctx, sx + 40, top + 50, sx + 40, ty - R * 0.6, '#9a9aa0', 6);
    // brick arch tunnel
    ctx.save();
    ctx.beginPath(); ctx.moveTo(-500, ty + R * 0.55); ctx.lineTo(-500, ty - R * 0.2); ctx.quadraticCurveTo(540, ty - R * 1.25, 1580, ty - R * 0.2); ctx.lineTo(1580, ty + R * 0.55); ctx.closePath();
    const tg = ctx.createLinearGradient(0, ty - R, 0, ty + R); tg.addColorStop(0, '#3a2e34'); tg.addColorStop(1, '#5a4a48'); ctx.fillStyle = tg; ctx.fill();
    ctx.clip();
    for (let y = ty - R; y < ty + R; y += 44) for (let x = -500 + ((y / 44) % 2) * 50; x < 1600; x += 100) { ctx.beginPath(); ctx.rect(x, y, 96, 40); ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = 3; ctx.stroke(); }
    ctx.restore();
    ctx.beginPath(); ctx.moveTo(-500, ty - R * 0.2); ctx.quadraticCurveTo(540, ty - R * 1.25, 1580, ty - R * 0.2); ctx.lineWidth = 40; ctx.strokeStyle = C.brick; ctx.stroke(); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke();
    // walkway + water channel
    ctx.fillStyle = '#7a6a64'; ctx.fillRect(-500, ty + R * 0.35, 2080, 60); line(ctx, -500, ty + R * 0.35, 1580, ty + R * 0.35, INK, 5);
    const wg = ctx.createLinearGradient(0, ty + R * 0.35 + 60, 0, ty + R * 0.55 + 80); wg.addColorStop(0, '#6a8a76'); wg.addColorStop(1, '#3a5a4a');
    ctx.fillStyle = wg; ctx.fillRect(-500, ty + R * 0.35 + 60, 2080, R * 0.2 + 20);
    for (let k = 0; k < 10; k++) { const x = ((k * 220 + t * 120) % 2200) - 560; line(ctx, x, ty + R * 0.45 + 60 + (k % 2) * 16, x + 80, ty + R * 0.45 + 60 + (k % 2) * 16, 'rgba(255,255,255,.35)', 5); }
    ctx.fillStyle = '#4a3424'; ctx.fillRect(-500, ty + R * 0.55 + 80, 2080, 1200);
    return { floor: ty + R * 0.35 }; // walkway surface
  };

  // ------------------------------------------------------------------ rat
  const eye = (ctx, ex0, ey0, sz, ex, o, t, seed) => {
    const es = o.eyeScale || (ex === 'shock' ? 1.45 : ex === 'scream' ? 1.55 : 1), look = o.look ?? 0.3;
    const blink = o.blink ?? (((t + seed * 1.3) % 3.9) < 0.11 && !['laugh', 'shock', 'smug', 'cry', 'scream'].includes(ex));
    const er = 20 * sz * es;
    ctx.save(); ctx.translate(ex0, ey0 - (es - 1) * 8);
    if (ex === 'laugh' || blink) { ctx.beginPath(); ctx.moveTo(-er, 3); ctx.quadraticCurveTo(0, ex === 'laugh' ? -er : er * 0.6, er, 3); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke(); }
    else if (ex === 'cry') { ctx.beginPath(); ctx.moveTo(-er, 3); ctx.quadraticCurveTo(0, -er * 0.7, er, 3); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke(); const q = (t * 2 + sz) % 1; line(ctx, 0, 8, 2, 30 + q * 30, 'rgba(120,190,255,.9)', 7); }
    else {
      ell(ctx, 0, 0, er, er * 1.1); fs(ctx, '#fff', INK, 5);
      const pr = ex === 'shock' || ex === 'scream' ? 5 : 9 * sz, lx = clamp(look, -1, 1) * er * 0.45 + (ex === 'side' ? er * 0.45 : 0);
      ell(ctx, lx, 2, pr * 1.2, pr * 1.25); ctx.fillStyle = C.iris; ctx.fill();
      ell(ctx, lx - pr * 0.4, -pr * 0.4, 3, 3); ctx.fillStyle = '#fff'; ctx.fill();
      if (ex === 'smug' || ex === 'side') { ctx.beginPath(); ctx.ellipse(0, 0, er + 2, er * 1.1 + 2, 0, Math.PI, 0); ctx.closePath(); fs(ctx, C.furDark, INK, 5); }
      if (ex === 'angry') line(ctx, -er, -er * 0.9, er, -er * 0.35, INK, 8);
    }
    ctx.restore();
  };
  H.rat = (ctx, o) => {
    const t = o.t || 0, s = o.s || 1, seed = o.seed || 0, run = o.run || 0, ex = o.expr || 'neutral';
    const ph = t * (9 + run * 9) + seed * 1.7;
    const jump = (o.jump || 0) / s, shK = 1 / (1 + jump / 220);
    ctx.save(); ctx.translate(o.x, o.y); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    const LT = D.light;
    if (o.shadow !== false) { ctx.fillStyle = `rgba(${LT ? LT.tint || '20,30,70' : '0,0,0'},${(LT ? LT.alpha ?? 0.3 : 0.22) * shK})`; ell(ctx, LT ? Math.sign(LT.dx || 1) * 20 : 0, 3, 95 * shK, 14 * shK); ctx.fill(); }
    ctx.translate(0, -jump);
    if (o.flip) ctx.scale(-1, 1);
    const lean = o.lean ?? run * 0.35; if (lean) ctx.rotate(lean);
    const sq = o.squash || 1; if (sq !== 1) ctx.scale(1 / Math.sqrt(sq), sq);
    if (o.shake) ctx.translate(noise1(t * 31 + seed) * o.shake * 10, noise1(t * 29 + seed + 5) * o.shake * 7);
    const bob = run ? -Math.abs(Math.sin(ph)) * 18 : Math.sin(t * 2.6 + seed) * 3;
    // tail
    const wig = Math.sin(t * 5 + seed) * 18 + run * Math.sin(ph * 2) * 14;
    if (o.tail !== false) {
      ctx.beginPath(); ctx.moveTo(-55, -58 + bob); ctx.bezierCurveTo(-150, -20 + wig * 0.3, -210, -10, -250, -80 + wig);
      ctx.lineWidth = 18; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 10; ctx.strokeStyle = C.pink; ctx.stroke();
    } else { // stub with a plaster
      ctx.beginPath(); ctx.moveTo(-55, -58 + bob); ctx.lineTo(-86, -52 + bob); ctx.lineWidth = 18; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 10; ctx.strokeStyle = C.pink; ctx.stroke();
      ctx.save(); ctx.translate(-84, -52 + bob); ctx.rotate(0.6); ctx.beginPath(); ctx.roundRect(-8, -18, 16, 36, 5); fs(ctx, '#f4e2c8', INK, 3); ctx.restore();
      ctx.save(); ctx.translate(-84, -52 + bob); ctx.rotate(-0.6); ctx.beginPath(); ctx.roundRect(-8, -18, 16, 36, 5); fs(ctx, '#f4e2c8', INK, 3); ctx.restore();
    }
    // legs + feet
    for (const [d, back] of [[-1, true], [1, false]]) {
      const p = ph + (back ? Math.PI : 0), sw = run ? Math.sin(p) * 46 : (o.walk ? Math.sin(p) * 22 : 0), lift = run ? Math.max(0, Math.cos(p)) * 26 : 0;
      const hx = d * 26, fx = hx + 14 + sw;
      line(ctx, hx, -50 + bob, fx, -10 - lift, INK, 22); line(ctx, hx, -50 + bob, fx, -10 - lift, back ? C.furDark : C.fur, 13);
      ell(ctx, fx + 12, -8 - lift, 30, 11); fs(ctx, C.pink, INK, 4);
    }
    ctx.translate(0, bob);
    // far arm
    const arm = (side, a, near) => {
      const sx = side * 40, sy = -185, L = 72, hx = sx + side * Math.sin(a) * L, hy = sy + Math.cos(a) * L;
      line(ctx, sx, sy, hx, hy, INK, 22); line(ctx, sx, sy, hx, hy, near ? C.fur : C.furDark, 13);
      ell(ctx, hx, hy, 13, 13); fs(ctx, C.pink, INK, 4);
    };
    arm(-1, o.armL ?? 0.3, false);
    // body
    ell(ctx, 0, -125, 72, 98); const bg = ctx.createLinearGradient(-72, 0, 72, 0); bg.addColorStop(0, shade(C.fur, 0.1)); bg.addColorStop(1, C.furDark); fs(ctx, bg, INK, 6);
    ell(ctx, 18, -112, 44, 68); fs(ctx, C.belly, null);
    arm(1, o.armR ?? 0.3, true);
    // head
    ctx.save(); ctx.translate(18, -262); ctx.rotate((o.tilt || 0) + (ex === 'laugh' ? Math.sin(t * 18) * 0.08 : 0));
    const hs = o.headScale || 1; if (hs !== 1) { ctx.translate(0, 40); ctx.scale(hs, hs); ctx.translate(0, -40); }
    for (const [ex0, ey0, r, back] of [[-56, -56, 36, true], [12, -66, 40, false]]) { ell(ctx, ex0, ey0, r, r * 1.05); fs(ctx, back ? C.furDark : C.fur, INK, 5); ell(ctx, ex0 + 3, ey0 + 2, r * 0.6, r * 0.65); fs(ctx, C.pink, null); }
    ell(ctx, 0, 0, 66, 58); const hg = ctx.createRadialGradient(-14, -18, 8, 0, 0, 70); hg.addColorStop(0, shade(C.fur, 0.22)); hg.addColorStop(1, C.furDark); fs(ctx, hg, INK, 6);
    ell(ctx, 56, 16, 46, 30); fs(ctx, shade(C.fur, 0.12), INK, 5); // snout
    ell(ctx, 98, 8, 12, 10); fs(ctx, C.pinkDark, INK, 4);
    for (const [dy, a] of [[-4, -0.15], [8, 0.05], [18, 0.22]]) line(ctx, 82, 16 + dy * 0.3, 150, 16 + dy + a * 60, 'rgba(28,26,32,.75)', 3);
    // mouth
    const mx = 70, my = 34;
    ctx.lineWidth = 5; ctx.strokeStyle = INK;
    if (ex === 'laugh' || ex === 'scream') {
      const op = ex === 'scream' ? 1.4 : 0.8 + 0.3 * Math.abs(Math.sin(t * 20));
      ctx.beginPath(); ctx.moveTo(mx - 26, my - 4); ctx.quadraticCurveTo(mx, my + 34 * op, mx + 24, my - 6); ctx.closePath(); fs(ctx, '#6a1a2a', INK, 5);
      ctx.fillStyle = '#fff'; ctx.fillRect(mx - 8, my - 6, 16, 12); ell(ctx, mx, my + 16 * op, 12, 7); ctx.fillStyle = C.pink; ctx.fill();
    } else if (ex === 'shock') { ell(ctx, mx, my + 8, 11, 15); fs(ctx, '#6a1a2a', INK, 5); }
    else if (ex === 'cry') { ctx.beginPath(); ctx.moveTo(mx - 20, my + 10); ctx.quadraticCurveTo(mx, my - 6, mx + 20, my + 10); ctx.stroke(); }
    else {
      ctx.beginPath(); ctx.moveTo(mx - 22, my); ctx.quadraticCurveTo(mx, my + (ex === 'smile' || ex === 'smug' ? 14 : 4), mx + 22, my - (ex === 'smug' ? 8 : 0)); ctx.stroke();
      ctx.beginPath(); ctx.rect(mx - 9, my + 2, 18, 16); fs(ctx, '#fffbe8', INK, 3); line(ctx, mx, my + 2, mx, my + 18, INK, 2); // buck teeth
    }
    eye(ctx, 44, -22, 0.85, ex, o, t, seed);
    eye(ctx, 6, -16, 1, ex, o, t, seed);
    if (o.hat) { ctx.save(); ctx.translate(-4, -18); ctx.scale(0.7, 0.7); D.hat(ctx, o.hat, t); ctx.restore(); }
    if (o.sweat) { const q = (t * 1.3) % 1; ctx.beginPath(); ctx.moveTo(-60, -20 + q * 30); ctx.quadraticCurveTo(-50, 0 + q * 30, -60, 6 + q * 30); ctx.quadraticCurveTo(-70, 0 + q * 30, -60, -20 + q * 30); fs(ctx, 'rgba(150,210,255,.9)', INK, 3); }
    ctx.restore();
    ctx.restore();
  };
  /** framing helper for H.rat */
  H.ratFocus = (o, part = 'body') => {
    const s = o.s || 1, d = o.flip ? -1 : 1, y = o.y - (o.jump || 0);
    return part === 'head' ? [o.x + d * 30 * s, y - 262 * s] : [o.x + d * 10 * s, y - 175 * s];
  };

  // ------------------------------------------------------------------ props
  H.tail = (ctx, x, y, s = 1, rot = 0) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-90, 0); ctx.bezierCurveTo(-30, -40, 30, 40, 90, -10);
    ctx.lineWidth = 16; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 9; ctx.strokeStyle = C.pink; ctx.stroke();
    ctx.restore();
  };
  H.coin = (ctx, x, y, s = 1, o = {}) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.spin ? Math.max(0.15, Math.abs(Math.cos(o.spin))) : 1), s);
    ell(ctx, 0, 0, 46, 46); fs(ctx, C.copper, INK, 5); ell(ctx, 0, 0, 34, 34); fs(ctx, shade(C.copper, 0.12), 'rgba(0,0,0,.3)', 3);
    label(ctx, '1', 0, 2, { size: 40, color: '#7a3a14', stroke: false });
    ctx.restore();
  };
  H.cage = (ctx, x, y, s = 1, o = {}) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.beginPath(); ctx.rect(-130, -200, 260, 200); fs(ctx, 'rgba(60,50,40,.15)', INK, 6);
    for (let k = 1; k < 9; k++) line(ctx, -130 + k * 29, -200, -130 + k * 29, 0, 'rgba(40,40,46,.85)', 4);
    line(ctx, -130, -100, 130, -100, 'rgba(40,40,46,.6)', 3);
    ctx.fillStyle = '#8a6a44'; ctx.fillRect(-140, -6, 280, 14); ctx.strokeRect(-140, -6, 280, 14);
    ctx.restore();
  };
  H.poster = (ctx, x, y, s = 1, o = {}) => {
    const op = ease.outCubic(clamp(o.open ?? 1)), Hh = 700 * op;
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(30,20,10,.3)'; ctx.fillRect(-270, -Hh / 2 + 20, 560, Hh);
    ctx.beginPath(); ctx.rect(-280, -Hh / 2, 560, Hh); fs(ctx, '#f6ecd0', INK, 6);
    if (op > 0.5) {
      ctx.globalAlpha = clamp((op - 0.5) * 2);
      ctx.fillStyle = '#c8323a'; ctx.fillRect(-280, -Hh / 2, 560, 110); ctx.strokeRect(-280, -Hh / 2, 560, 110);
      label(ctx, o.title || 'SAYEMBARA', 0, -Hh / 2 + 56, { size: 64, color: '#ffffff', stroke: false });
      (o.lines || []).forEach((l, i) => label(ctx, l, 0, -Hh / 2 + 190 + i * 90, { size: l.length > 10 ? 60 : 84, color: '#1c1a20', stroke: false }));
      if (o.art) { ctx.save(); ctx.translate(0, Hh / 2 - 150); o.art(ctx); ctx.restore(); }
      ctx.globalAlpha = 1;
    }
    ctx.restore();
  };
  H.counter = (ctx, x, y, w = 760, o = {}) => {
    ctx.beginPath(); ctx.rect(x - w / 2, y - 180, w, 180); fs(ctx, '#7a5232', INK, 6);
    for (let k = 1; k < 4; k++) line(ctx, x - w / 2 + k * w / 4, y - 170, x - w / 2 + k * w / 4, y - 10, 'rgba(0,0,0,.25)', 5);
    ctx.beginPath(); ctx.rect(x - w / 2 - 20, y - 200, w + 40, 26); fs(ctx, '#9a6a42', INK, 6);
    if (o.ledger) { ctx.save(); ctx.translate(x + w * 0.22, y - 214); ctx.rotate(-0.06); ctx.beginPath(); ctx.rect(-80, -14, 160, 24); fs(ctx, '#f4ecd8', INK, 4); ctx.restore(); }
    if (o.sign) { ctx.beginPath(); ctx.rect(x - 200, y - 150, 400, 100); fs(ctx, '#f6ecd0', INK, 5); label(ctx, o.sign, x, y - 100, { size: 50, color: '#c8323a', stroke: false }); }
  };
  H.scissors = (ctx, x, y, s = 1, o = {}) => {
    const op = clamp(o.open ?? 0.5) * 0.5;
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
    for (const d of [-1, 1]) {
      ctx.save(); ctx.rotate(d * op);
      poly(ctx, [[0, -8 * d], [170, -2 * d], [170, 6 * d], [0, 12 * d]]); fs(ctx, '#d8dce4', INK, 4);
      ell(ctx, -60, 22 * d, 34, 22); ctx.lineWidth = 16; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 9; ctx.strokeStyle = d > 0 ? '#c8323a' : '#3f7fc4'; ctx.stroke();
      ctx.restore();
    }
    ell(ctx, 0, 0, 8, 8); fs(ctx, '#888', INK, 3);
    ctx.restore();
  };

  D.hanoi = H;
})(typeof window !== 'undefined' ? window : globalThis);
