/* =========================================================================
 * packs/outback.js — 1930s Western Australia wheatbelt pack (Emu War)
 *   O.land       sky, sun, red earth, wheat field (full / eaten), fence,
 *                windmill, gum trees, optional dam pond
 *   O.wheatFG    tall foreground wheat stalks (depth, hides feet)
 *   O.emu        the star: fluffy cartoon emu with run cycle, big acting eyes
 *                o: x,y(feet) s t seed flip run(0..1) expr look neck beak wing
 *                   peck jump squash lean shake blink
 *                expr: neutral smug shock laugh angry side determined dizzy
 *   O.truck      1930s flatbed truck; o.bounce shakes the body; o.cargo(ctx)
 *                draws riders in body-local coords before the bed side panel
 *   O.gun        Lewis gun (pan magazine, fat shroud); o.fire flash, o.jam smoke
 *   O.dam        farm dam pond with reeds
 *   O.C          palette
 * Also adds hats: 'slouch' (Australian army), 'cap' (officer peaked cap),
 * 'akubra' (farmer brim). Facing: right. Story space 1080 x 1920.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, lerp, ease, rnd, noise1 } = root.ENG;
  const D = root.D, INK = D.INK, { ell, poly, fs, line, shade } = D;
  const r2 = (i, j = 0) => rnd(i * 13.7 + j * 91.3 + 0.5);
  const TAU = Math.PI * 2;
  const C = {
    sky1: '#3f9be0', sky2: '#9fd3f2', sky3: '#f6e2b8', earth: '#c8643a', earthDark: '#a24e2c', earthLight: '#df8a55',
    wheat: '#f0c24a', wheatDark: '#d49a2a', wheatLight: '#ffe08a', gum: '#7f9a6a', gumDark: '#5d7a4e', bark: '#e8dccb',
    emu: '#5b4636', emuDark: '#3e2f25', emuLight: '#86705c', emuSkin: '#7d97bd', emuSkinDark: '#5d77a0', emuLeg: '#7b8494',
    iris: '#d9792a', khaki: '#9a8a58', khakiDark: '#6f6340', truck: '#3f5d4a', truckDark: '#2b4134', wood: '#8a5a32',
  };
  const O = { C };

  // ------------------------------------------------------------------ hats
  const baseHat = D.hat;
  D.hat = function (ctx, hat, t) {
    if (hat === 'slouch') { // Australian slouch hat, left brim pinned up
      ctx.beginPath(); ctx.ellipse(0, -66, 78, 52, 0, Math.PI, 0); ctx.closePath(); fs(ctx, C.khaki, INK, 5);
      ctx.fillStyle = '#4a3b26'; ctx.fillRect(-76, -78, 152, 14);
      ctx.beginPath(); ctx.moveTo(-40, -60); ctx.quadraticCurveTo(60, -50, 142, -66); ctx.quadraticCurveTo(70, -36, -40, -46); ctx.closePath(); fs(ctx, shade(C.khaki, -0.1), INK, 5);
      ctx.beginPath(); ctx.moveTo(-40, -50); ctx.quadraticCurveTo(-96, -70, -88, -150); ctx.quadraticCurveTo(-70, -96, -40, -66); ctx.closePath(); fs(ctx, shade(C.khaki, 0.06), INK, 5);
      ell(ctx, -66, -92, 13, 13); fs(ctx, '#d8b13a', INK, 3); // rising-sun badge
    } else if (hat === 'cap') { // officer peaked cap, red band
      ctx.beginPath(); ctx.moveTo(-90, -58); ctx.quadraticCurveTo(-104, -128, 0, -134); ctx.quadraticCurveTo(104, -128, 90, -58); ctx.closePath(); fs(ctx, C.khaki, INK, 5);
      ctx.fillStyle = '#b8262e'; ctx.fillRect(-88, -76, 176, 20);
      ctx.beginPath(); ctx.moveTo(-20, -60); ctx.quadraticCurveTo(60, -62, 116, -42); ctx.quadraticCurveTo(60, -30, -20, -48); ctx.closePath(); fs(ctx, '#3a2a1c', INK, 5);
      ell(ctx, 0, -98, 13, 13); fs(ctx, '#e8c547', INK, 3);
    } else if (hat === 'akubra') { // farmer brim hat
      ctx.beginPath(); ctx.moveTo(-60, -60); ctx.quadraticCurveTo(-62, -132, 0, -128); ctx.quadraticCurveTo(62, -132, 60, -60); ctx.closePath(); fs(ctx, '#8a6a44', INK, 5);
      ctx.beginPath(); ctx.moveTo(-8, -128); ctx.lineTo(8, -128); ctx.lineTo(4, -100); ctx.lineTo(-4, -100); ctx.closePath(); ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fill();
      ctx.fillStyle = '#3e2e1e'; ctx.fillRect(-60, -78, 120, 14);
      ell(ctx, 0, -60, 140, 22); fs(ctx, '#9a7a52', INK, 5);
    } else baseHat(ctx, hat, t);
  };

  // ------------------------------------------------------------------ landscape
  const gum = (ctx, x, y, s, seed) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.lineCap = 'round';
    line(ctx, 0, 0, -6, -220, INK, 30); line(ctx, 0, 0, -6, -220, C.bark, 20);
    line(ctx, -4, -150, -70, -250, INK, 18); line(ctx, -4, -150, -70, -250, C.bark, 10);
    line(ctx, -5, -190, 60, -280, INK, 16); line(ctx, -5, -190, 60, -280, C.bark, 9);
    for (const [cx, cy, r] of [[-80, -270, 70], [60, -300, 75], [-10, -330, 85], [-110, -220, 50], [100, -240, 55]]) {
      ell(ctx, cx, cy, r * 1.25, r * 0.8); fs(ctx, C.gum, INK, 5);
      ell(ctx, cx - r * 0.2, cy - r * 0.25, r * 0.7, r * 0.35); ctx.fillStyle = 'rgba(255,255,220,.18)'; ctx.fill();
    }
    ctx.restore();
  };
  const windmill = (ctx, x, y, s, t) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    for (const d of [-1, 1]) line(ctx, d * 50, 0, d * 8, -360, INK, 8);
    for (let k = 1; k < 5; k++) line(ctx, -50 + k * 9.5, -k * 72, 50 - k * 9.5, -k * 72, INK, 5);
    ctx.translate(0, -380); ctx.rotate(t * 1.2);
    for (let k = 0; k < 12; k++) { ctx.rotate(TAU / 12); poly(ctx, [[8, -10], [86, -18], [86, 18], [8, 10]]); fs(ctx, k % 2 ? '#d8d8d2' : '#b8bcc0', INK, 3); }
    ell(ctx, 0, 0, 16, 16); fs(ctx, '#888', INK, 4);
    ctx.restore();
  };
  O.land = (ctx, o = {}) => {
    const t = o.t || 0, hz = o.horizon ?? 1050, sc = o.scroll || 0;
    D.sky(ctx, o.sky || [C.sky1, C.sky2, C.sky3], -500, -500, 2080, hz + 500);
    if (o.sun !== false) D.sun(ctx, o.sunX ?? 820, o.sunY ?? 300, 80, t, '255,230,150');
    for (let i = 0; i < 3; i++) D.cloud(ctx, ((i * 520 + 200 - sc * 0.1 + t * 8) % 1900) - 400, 260 + i * 120, 0.8 + (i % 2) * 0.3);
    // distant flat ranges
    ctx.fillStyle = '#b98a8a'; ctx.beginPath(); ctx.moveTo(-500, hz);
    for (let x = -500; x <= 1580; x += 40) ctx.lineTo(x, hz - 40 - noise1(x * 0.004 + 3 + sc * 0.0006) * 40); ctx.lineTo(1580, hz); ctx.fill();
    // ground
    const g = ctx.createLinearGradient(0, hz, 0, 2400);
    g.addColorStop(0, C.earthLight); g.addColorStop(0.4, C.earth); g.addColorStop(1, C.earthDark);
    ctx.fillStyle = g; ctx.fillRect(-500, hz, 2080, 2500);
    // wheat field (perspective rows)
    const wf = o.wheat ?? 'full';
    if (wf) {
      const top = hz + 4, bot = o.fieldBottom ?? hz + 520;
      for (let r = 0; r < 26; r++) {
        const q0 = r / 26, q1 = (r + 1) / 26, y0 = lerp(top, bot, q0 * q0), y1 = lerp(top, bot, q1 * q1);
        ctx.fillStyle = r % 2 ? C.wheat : C.wheatDark; ctx.fillRect(-500, y0, 2080, y1 - y0 + 1);
        if (wf === 'eaten') { // bare red patches + flattened gaps
          for (let k = 0; k < 7; k++) {
            const px = ((r2(k, r) * 2000 - 400 - sc * (0.3 + q1)) % 2100 + 2100) % 2100 - 500, w = (60 + r2(k + 5, r) * 160) * (0.4 + q1);
            if (r2(k + 11, r) < 0.55) { ctx.fillStyle = r % 2 ? C.earthLight : C.earth; ctx.fillRect(px, y0, w, y1 - y0 + 1); }
          }
        }
      }
      // stalk ticks on the near rows
      ctx.strokeStyle = 'rgba(160,100,20,.5)'; ctx.lineWidth = 3;
      for (let i = 0; i < 120; i++) {
        const q = 0.35 + r2(i, 2) * 0.65, y = lerp(top, bot, q * q), x = ((r2(i, 3) * 2000 - sc * (0.3 + q)) % 2080 + 2080) % 2080 - 500;
        if (wf === 'eaten' && r2(i, 8) < 0.5) continue;
        const h = 14 + q * 34, sw = Math.sin(t * 2 + x * 0.01) * 4 * q;
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + sw, y - h); ctx.stroke();
      }
    }
    if (o.fence !== false) {
      const fy = o.fenceY ?? hz + 40;
      line(ctx, -500, fy - 30, 1580, fy - 30, 'rgba(70,45,30,.8)', 3); line(ctx, -500, fy - 14, 1580, fy - 14, 'rgba(70,45,30,.8)', 3);
      for (let x = -500 - (sc * 0.5 % 90); x < 1600; x += 90) line(ctx, x, fy, x, fy - 44, '#5a3d28', 7);
    }
    if (o.windmill) windmill(ctx, o.windmill[0] - sc * 0.4, o.windmill[1] ?? hz + 20, o.windmill[2] || 0.6, t);
    for (const [x, y, s, sd] of o.gums || []) gum(ctx, x - sc * 0.5, y, s, sd || 1);
    if (o.dam) O.dam(ctx, o.dam);
  };
  O.dam = (ctx, o) => {
    const { x, y, w = 600, h = 140 } = o;
    ell(ctx, x, y, w / 2 + 30, h / 2 + 18); ctx.fillStyle = '#9a5a35'; ctx.fill();
    ell(ctx, x, y, w / 2, h / 2); const g = ctx.createLinearGradient(0, y - h / 2, 0, y + h / 2);
    g.addColorStop(0, '#7fb4c9'); g.addColorStop(1, '#4f8aa3'); fs(ctx, g, INK, 5);
    for (let k = 0; k < 4; k++) line(ctx, x - w * 0.3 + k * w * 0.18, y - 8 + (k % 2) * 20, x - w * 0.22 + k * w * 0.18, y - 8 + (k % 2) * 20, 'rgba(255,255,255,.6)', 5);
    for (let k = 0; k < 9; k++) { const rx = x - w / 2 + 10 + k * 18; line(ctx, rx, y + 10, rx + (k % 3 - 1) * 8, y - 40 - (k % 2) * 20, '#5d7a4e', 6); }
  };
  O.wheatFG = (ctx, y, o = {}) => {
    const t = o.t || 0, n = o.n || 34, sc = o.scroll || 0, h = o.h || 260;
    for (let i = 0; i < n; i++) {
      const x = ((i / n) * 1500 - 200 - sc + 1600 * 4) % 1600 - 260, hh = h * (0.7 + r2(i, 1) * 0.5);
      const sw = Math.sin(t * 2.4 + i * 0.7) * 16 + (o.wind || 0);
      ctx.beginPath(); ctx.moveTo(x, y + 40); ctx.quadraticCurveTo(x + sw * 0.4, y - hh * 0.5, x + sw, y - hh);
      ctx.lineWidth = 10; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 5; ctx.strokeStyle = C.wheatDark; ctx.stroke();
      ctx.save(); ctx.translate(x + sw, y - hh); ctx.rotate(sw * 0.02);
      ell(ctx, 0, -26, 13, 34); fs(ctx, C.wheat, INK, 4);
      for (let k = 0; k < 4; k++) line(ctx, 0, -10 - k * 14, (k % 2 ? 1 : -1) * 16, -22 - k * 14, INK, 3);
      ctx.restore();
    }
  };

  // ------------------------------------------------------------------ emu
  O.emu = (ctx, o) => {
    const t = o.t || 0, s = o.s || 1, seed = o.seed || 0, run = o.run || 0, ex = o.expr || 'neutral';
    const ph = t * (8 + run * 10) + seed * 1.7;
    const jump = (o.jump || 0) / s, shK = 1 / (1 + jump / 260);
    ctx.save(); ctx.translate(o.x, o.y); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    const LT = D.light;
    // ground shadow
    ctx.fillStyle = `rgba(${LT ? LT.tint || '20,30,70' : '0,0,0'},${(LT ? LT.alpha ?? 0.3 : 0.22) * shK})`;
    ell(ctx, (LT ? Math.sign(LT.dx || 1) * 40 : 0), 4, 130 * shK, 18 * shK); ctx.fill();
    ctx.translate(0, -jump);
    if (o.flip) ctx.scale(-1, 1);
    if (o.lean ?? run * 0.18) ctx.rotate(o.lean ?? run * 0.18);
    const sq = o.squash || 1; if (sq !== 1) ctx.scale(1 / Math.sqrt(sq), sq);
    if (o.shake) ctx.translate(noise1(t * 31 + seed) * o.shake * 12, noise1(t * 29 + seed + 5) * o.shake * 8);
    // legs
    const hipY = -235;
    const bob = run ? -Math.abs(Math.sin(ph)) * 26 * run : Math.sin(t * 2.4 + seed) * 3;
    const legs = (front) => {
      for (const d of [0, 1]) {
        if ((d === 1) !== front) continue;
        const p = ph + d * Math.PI, stride = run * 95 + (o.walk ? 40 : 0);
        const fx = 10 + Math.sin(p) * stride, lift = Math.max(0, Math.cos(p)) * (run * 70 + (o.walk ? 25 : 0));
        const fy = -lift, hx = d ? 14 : -10;
        const kx = (hx + fx) / 2 - 38 - lift * 0.3, ky = (hipY + bob + fy) / 2 + 10;
        const col = d ? C.emuLeg : shade(C.emuLeg, -0.18);
        for (const [w, c] of [[24, INK], [15, col]]) {
          ctx.beginPath(); ctx.moveTo(hx, hipY + bob); ctx.lineTo(kx, ky); ctx.lineTo(fx, fy - 8); ctx.lineWidth = w; ctx.strokeStyle = c; ctx.stroke();
        }
        // three toes
        for (const a of [-0.5, 0, 0.5]) { line(ctx, fx, fy - 8, fx + Math.cos(a) * 42, fy - 4 + Math.sin(a) * 6, INK, 11); line(ctx, fx, fy - 8, fx + Math.cos(a) * 42, fy - 4 + Math.sin(a) * 6, col, 5); }
      }
    };
    legs(false);
    ctx.translate(0, bob);
    // body: shaggy ellipse
    const bx = -20, by = -330, rx = 160, ry = 115;
    const shag = (r0, col, k0) => {
      ctx.beginPath();
      const N = 34;
      for (let k = 0; k <= N; k++) {
        const a = (k / N) * TAU, w = k % 2 ? 1 : 1.09 + 0.04 * Math.sin(t * 6 + k + seed);
        const droop = Math.sin(a) > 0.3 ? 1 + (Math.sin(a) - 0.3) * 0.25 : 1; // shaggy skirt hangs low
        ctx.lineTo(bx + Math.cos(a) * rx * r0 * w, by + Math.sin(a) * ry * r0 * w * droop);
      }
      ctx.closePath(); fs(ctx, col, k0 ? INK : null, 6);
    };
    shag(1, C.emu, true);
    ctx.save(); ell(ctx, bx, by, rx, ry * 1.2); ctx.clip();
    ell(ctx, bx - 30, by - 50, rx * 0.7, ry * 0.4); ctx.fillStyle = 'rgba(255,240,220,.14)'; ctx.fill();
    for (let k = 0; k < 16; k++) { // feather strands
      const fx0 = bx - rx * 0.8 + r2(k, seed) * rx * 1.6, fy0 = by - ry * 0.5 + r2(k + 3, seed) * ry;
      line(ctx, fx0, fy0, fx0 - 26, fy0 + 30, k % 2 ? C.emuLight : C.emuDark, 5);
    }
    ctx.restore();
    // wing tuft (flaps)
    const wg = o.wing || 0, wa = -0.3 - wg * (1.2 + 0.4 * Math.sin(t * 30));
    ctx.save(); ctx.translate(bx + 40, by - 10); ctx.rotate(wa);
    ell(ctx, -40, 0, 56, 26); fs(ctx, C.emuLight, INK, 5);
    for (let k = 0; k < 3; k++) line(ctx, -80 - k * 4, -8 + k * 9, -100 - k * 6, -2 + k * 12, INK, 5);
    ctx.restore();
    // neck
    const nk = o.neck || 1, peck = o.peck || 0;
    const n0x = bx + rx * 0.72, n0y = by - ry * 0.45;
    const hx = n0x + 50 + peck * 120, hy = n0y - 210 * nk + peck * 330;
    const cx1 = n0x + 70 - peck * 40, cy1 = lerp(n0y, hy, 0.5);
    ctx.beginPath(); ctx.moveTo(n0x - 20, n0y + 20); ctx.quadraticCurveTo(cx1, cy1, hx, hy);
    ctx.lineWidth = 50; ctx.strokeStyle = INK; ctx.stroke();
    ctx.lineWidth = 38; ctx.strokeStyle = C.emuSkin; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(n0x - 20, n0y + 20); ctx.quadraticCurveTo(lerp(n0x, cx1, 0.6), lerp(n0y, cy1, 0.6), lerp(n0x, hx, 0.45), lerp(n0y, hy, 0.45));
    ctx.lineWidth = 46; ctx.strokeStyle = C.emuDark; ctx.stroke(); // feathered lower neck
    // head
    ctx.save(); ctx.translate(hx, hy); ctx.rotate((o.tilt || 0) + peck * 0.9 + (ex === 'laugh' ? Math.sin(t * 20) * 0.12 : 0));
    const hs = (o.headScale || 1) * 1.45; ctx.scale(hs, hs); // big cartoon head
    // crown fluff
    for (let k = 0; k < 6; k++) { const a = -2.4 + k * 0.32; line(ctx, 0, -20, Math.cos(a) * 58, -20 + Math.sin(a) * 50, INK, 9); line(ctx, 0, -20, Math.cos(a) * 54, -20 + Math.sin(a) * 46, C.emuDark, 4); }
    ell(ctx, 0, 0, 52, 44); const hg = ctx.createRadialGradient(-10, -16, 6, 0, 0, 56);
    hg.addColorStop(0, '#a9c0e0'); hg.addColorStop(1, C.emuSkinDark); fs(ctx, hg, INK, 6);
    // beak
    const bo = o.beak ?? ({ shock: 0.7, laugh: 0.9, scream: 1, angry: 0.25 }[ex] || 0);
    const bw = bo * 34 * (ex === 'laugh' ? 0.7 + 0.3 * Math.abs(Math.sin(t * 22)) : 1);
    ctx.beginPath(); ctx.moveTo(34, -10); ctx.quadraticCurveTo(80, -14, 104, 2 - bw * 0.15); ctx.lineTo(40, 8 - bw * 0.25); ctx.closePath(); fs(ctx, '#3b3a40', INK, 5);
    ctx.beginPath(); ctx.moveTo(38, 10); ctx.quadraticCurveTo(76, 14 + bw * 0.6, 96, 10 + bw); ctx.lineTo(38, 20 + bw * 0.3); ctx.closePath(); fs(ctx, '#55545c', INK, 5);
    if (bo > 0.3) { ctx.beginPath(); ctx.moveTo(42, 6); ctx.lineTo(90, 6 + bw * 0.4); ctx.lineTo(44, 14 + bw * 0.2); ctx.closePath(); ctx.fillStyle = '#b8364a'; ctx.fill(); }
    if (ex === 'smug') { ctx.beginPath(); ctx.moveTo(40, 16); ctx.quadraticCurveTo(54, 30, 70, 18); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke(); }
    // eyes: far + near (big cartoon eyes)
    const es = o.eyeScale || (ex === 'shock' ? 1.45 : ex === 'scream' ? 1.5 : 1), look = o.look ?? 0.4;
    const blink = o.blink ?? (((t + seed * 1.3) % 3.7) < 0.11 && !['laugh', 'shock', 'dizzy', 'smug'].includes(ex));
    for (const [ex0, ey0, sz] of [[30, -14, 0.82], [4, -8, 1]]) {
      const er = 21 * sz * es;
      ctx.save(); ctx.translate(ex0, ey0 - (es - 1) * 10);
      if (ex === 'laugh' || blink) {
        ctx.beginPath(); ctx.moveTo(-er, 3); ctx.quadraticCurveTo(0, ex === 'laugh' ? -er : er * 0.6, er, 3); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke();
      } else if (ex === 'dizzy') {
        ell(ctx, 0, 0, er, er * 1.08); fs(ctx, '#fff', INK, 5);
        ctx.beginPath(); for (let k = 0; k < 30; k++) { const a = k * 0.5 + t * 9, rr = k * 0.6 * sz; ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } ctx.lineWidth = 3.5; ctx.strokeStyle = INK; ctx.stroke();
      } else {
        ell(ctx, 0, 0, er, er * 1.08); fs(ctx, '#fff', INK, 5);
        const pr = ex === 'shock' || ex === 'scream' ? 5 : 10 * sz, lx = clamp(look, -1, 1) * er * 0.45 + (ex === 'side' ? er * 0.45 : 0);
        ell(ctx, lx, 2, pr * 1.2, pr * 1.25); ctx.fillStyle = C.iris; ctx.fill();
        ell(ctx, lx, 2, pr * 0.6, pr * 0.65); ctx.fillStyle = INK; ctx.fill();
        ell(ctx, lx - pr * 0.4, -pr * 0.4, 3, 3); ctx.fillStyle = '#fff'; ctx.fill();
        if (ex === 'smug' || ex === 'side') { // heavy lid
          ctx.beginPath(); ctx.ellipse(0, 0, er + 2, er * 1.1 + 2, 0, Math.PI, 0); ctx.closePath(); fs(ctx, C.emuSkinDark, INK, 5);
        }
        if (ex === 'angry' || ex === 'determined') line(ctx, -er, -er * 0.9, er, -er * 0.4, INK, 8);
      }
      ctx.restore();
    }
    if (o.hat) { ctx.save(); ctx.translate(-6, -10); ctx.scale(0.64, 0.64); D.hat(ctx, o.hat, t); ctx.restore(); }
    ctx.restore();
    if (o.medal) { // medal on the chest
      const mx = bx + rx * 0.62, my = by + 10;
      poly(ctx, [[mx - 16, my - 50], [mx + 16, my - 50], [mx + 8, my - 10], [mx - 8, my - 10]]); fs(ctx, '#c8243c', INK, 4);
      ell(ctx, mx, my + 6, 22, 22); fs(ctx, '#f2c94c', INK, 5); ell(ctx, mx, my + 6, 11, 11); fs(ctx, '#ffe58a', null);
    }
    // front leg drawn after body so it overlaps
    ctx.translate(0, -bob);
    legs(true);
    ctx.restore();
  };

  // ------------------------------------------------------------------ truck
  O.truck = (ctx, o) => {
    const t = o.t || 0, s = o.s || 1, b = o.bounce || 0;
    ctx.save(); ctx.translate(o.x, o.y); ctx.scale(s * (o.flip ? -1 : 1), s); ctx.lineJoin = 'round';
    const LT = D.light;
    ctx.fillStyle = `rgba(${LT ? LT.tint || '20,30,70' : '0,0,0'},${LT ? LT.alpha ?? 0.3 : 0.22})`; ell(ctx, 0, 6, 400, 26); ctx.fill();
    const spin = o.spin ?? t * 8;
    const wheelHop = (k) => Math.max(0, noise1(t * 7 + k * 3)) * b * 26;
    const wheel = (x, k) => {
      ctx.save(); ctx.translate(x, -62 - wheelHop(k)); ctx.rotate(spin);
      ell(ctx, 0, 0, 64, 64); fs(ctx, '#1f1f22', INK, 6); ell(ctx, 0, 0, 36, 36); fs(ctx, '#c8b48a', INK, 5);
      for (let i = 0; i < 8; i++) { const a = i * TAU / 8; line(ctx, 0, 0, Math.cos(a) * 34, Math.sin(a) * 34, INK, 5); }
      ell(ctx, 0, 0, 10, 10); fs(ctx, '#888', INK, 3); ctx.restore();
    };
    // body (bounces on the springs)
    ctx.save();
    ctx.translate(0, -Math.abs(noise1(t * 6.3)) * b * 34); ctx.rotate(noise1(t * 5.1 + 2) * b * 0.06);
    // chassis
    ctx.fillStyle = INK; ctx.fillRect(-340, -120, 700, 22);
    // cab
    ctx.beginPath(); ctx.moveTo(70, -118); ctx.lineTo(70, -330); ctx.lineTo(230, -330); ctx.lineTo(250, -230); ctx.lineTo(250, -118); ctx.closePath(); fs(ctx, C.truck, INK, 6);
    ctx.beginPath(); ctx.moveTo(100, -300); ctx.lineTo(205, -300); ctx.lineTo(222, -232); ctx.lineTo(100, -232); ctx.closePath(); fs(ctx, '#bfe0f0', INK, 5);
    line(ctx, 120, -290, 150, -245, 'rgba(255,255,255,.7)', 6);
    // hood + grill
    ctx.beginPath(); ctx.moveTo(250, -118); ctx.lineTo(250, -232); ctx.lineTo(370, -214); ctx.lineTo(380, -118); ctx.closePath(); fs(ctx, C.truck, INK, 6);
    for (let k = 0; k < 4; k++) line(ctx, 280 + k * 20, -205 + k * 2, 280 + k * 20, -140, C.truckDark, 6);
    ctx.beginPath(); ctx.rect(370, -214, 22, 96); fs(ctx, '#c9c4b8', INK, 5);
    ell(ctx, 358, -230, 18, 18); fs(ctx, '#fff7c8', INK, 5); // headlamp
    // fenders
    for (const fx of [-220, 240]) { ctx.beginPath(); ctx.arc(fx, -62, 82, Math.PI * 1.05, Math.PI * 1.95); ctx.lineWidth = 26; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 16; ctx.strokeStyle = C.truckDark; ctx.stroke(); }
    // bed floor
    ctx.beginPath(); ctx.rect(-350, -160, 420, 40); fs(ctx, C.wood, INK, 5);
    if (o.cargo) { ctx.save(); o.cargo(ctx); ctx.restore(); }
    // bed side panel (slats)
    ctx.beginPath(); ctx.rect(-350, -236, 420, 80); fs(ctx, shade(C.wood, 0.08), INK, 6);
    for (let k = 1; k < 3; k++) line(ctx, -350, -236 + k * 26, 70, -236 + k * 26, 'rgba(40,20,10,.45)', 4);
    for (const px of [-350, -140, 70]) line(ctx, px, -244, px, -150, INK, 12);
    ctx.restore();
    wheel(-220, 0); wheel(240, 1);
    if (o.dust) for (let k = 0; k < 3; k++) { const q = (t * 2.2 + k / 3) % 1; ell(ctx, -360 - q * 260, -40 - q * 60, 30 + q * 60, 26 + q * 50); fs(ctx, `rgba(226,170,120,${(1 - q) * 0.8 * o.dust})`, null); }
    ctx.restore();
  };

  // ------------------------------------------------------------------ Lewis gun
  O.gun = (ctx, o) => {
    const t = o.t || 0, s = o.s || 1;
    ctx.save(); ctx.translate(o.x, o.y); ctx.scale(s * (o.flip ? -1 : 1), s); ctx.rotate(o.ang || 0); ctx.lineJoin = 'round';
    if (o.recoil) ctx.translate(-Math.abs(Math.sin(t * 60)) * 10 * o.recoil, 0);
    // stock
    ctx.beginPath(); ctx.moveTo(-60, -14); ctx.lineTo(-190, -4); ctx.lineTo(-196, 34); ctx.lineTo(-60, 16); ctx.closePath(); fs(ctx, C.wood, INK, 5);
    // grip
    ctx.beginPath(); ctx.moveTo(-50, 14); ctx.lineTo(-64, 66); ctx.lineTo(-38, 66); ctx.lineTo(-26, 14); ctx.closePath(); fs(ctx, C.wood, INK, 5);
    // receiver
    ctx.beginPath(); ctx.roundRect(-64, -22, 100, 42, 6); fs(ctx, '#3a3f42', INK, 5);
    // fat cooling shroud
    ctx.beginPath(); ctx.roundRect(30, -30, 210, 56, 18); fs(ctx, '#2c3133', INK, 6);
    for (let k = 0; k < 7; k++) line(ctx, 52 + k * 26, -26, 52 + k * 26, 22, 'rgba(255,255,255,.12)', 5);
    ctx.beginPath(); ctx.rect(240, -9, 46, 16); fs(ctx, '#2c3133', INK, 5);
    // pan magazine
    ell(ctx, -10, -44, 70, 18); fs(ctx, '#4b5154', INK, 5);
    ctx.beginPath(); ctx.rect(-80, -44, 140, 14); fs(ctx, '#3a3f42', null); ell(ctx, -10, -30, 70, 18); fs(ctx, null, INK, 5);
    ell(ctx, -10, -46, 70, 18); fs(ctx, '#5b6266', INK, 5);
    for (let k = 0; k < 10; k++) { const a = k * TAU / 10 + (o.fire ? t * 20 : 0); line(ctx, -10 + Math.cos(a) * 26, -46 + Math.sin(a) * 7, -10 + Math.cos(a) * 62, -46 + Math.sin(a) * 16, 'rgba(0,0,0,.35)', 3); }
    ell(ctx, -10, -46, 14, 5); fs(ctx, '#888', INK, 2);
    // muzzle flash (flickers 24x/s, deterministic)
    if (o.fire) {
      const f = Math.floor(t * 24), on = r2(f, 7) < 0.75 * o.fire;
      if (on) {
        ctx.save(); ctx.translate(300, -1); ctx.rotate(r2(f, 3) * 0.6 - 0.3);
        const R = 60 + r2(f, 5) * 50; ctx.beginPath();
        for (let i = 0; i < 14; i++) { const rr = i % 2 ? R * 0.35 : R * (0.7 + r2(f + i, 9) * 0.5), a = i * TAU / 14; ctx.lineTo(Math.cos(a) * rr * 1.4 + R * 0.3, Math.sin(a) * rr * 0.8); }
        ctx.closePath(); fs(ctx, '#ffd23f', INK, 5); ell(ctx, R * 0.3, 0, R * 0.4, R * 0.25); ctx.fillStyle = '#fffbe0'; ctx.fill();
        ctx.restore();
      }
    }
    ctx.restore();
    if (o.jam && D.toon) D.toon.smoke(ctx, o.x + 10 * s, o.y - 20 * s, { t, s: s * 0.9, n: 5, alpha: 0.85 * o.jam });
  };

  /** framing helper for O.emu: 'head' | 'body' (whole bird, default) */
  O.focus = (o, part = 'body') => {
    const s = o.s || 1, d = o.flip ? -1 : 1;
    return part === 'head' ? [o.x + d * 175 * s, o.y - 600 * s * (o.neck || 1)] : [o.x + d * 40 * s, o.y - 330 * s];
  };
  D.outback = O;
})(typeof window !== 'undefined' ? window : globalThis);
