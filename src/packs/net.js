/* =========================================================================
 * packs/net.js — early-90s computer lab pack (Trojan Room coffee pot, 1991)
 *   N.lab        lab interior: institutional wall, whiteboard with scribbles, window,
 *                fluorescent tubes, lino floor; o: floor, desks (bool), t
 *   N.pc         beige tower + CRT + keyboard at (x, y = desk top), s; o.draw(ctx,w,h)
 *                paints the screen, o.on (default true)
 *   N.crt        CRT monitor alone (x, y = base centre, s); o.draw(ctx, w, h), o.t
 *   N.feed       grainy greyscale "webcam" picture of the pot inside a w×h box
 *                (call from a CRT draw callback); o.level 0..1, o.t, o.refresh (s)
 *   N.corridor   long corridor in one-point perspective, doors, stairs at the end
 *   N.kitchen    coffee corner: tiled wall, shelf with mugs, counter; o.floor;
 *                returns { top } = counter-top y
 *   N.machine    generic filter coffee machine (x, y = counter top, s);
 *                returns [x, y] of the hot plate (where the pot stands)
 *   N.pot        the co-star: cartoon glass coffee pot with acting eyes
 *                o: x,y(base) s t level(0..1) expr look jump squash lean shake
 *                   steam armL armR feet flip blush
 *                expr: neutral happy sad smug shock sleepy laugh worried
 *   N.focus(o, part)  framing centre of a pot ('face' | 'body')
 *   N.cam        tiny 90s camera on a clamp stand (x, y = base, s); o.ang, o.rec, o.t
 *   N.world      world map at night with Cambridge + glowing connection arcs; o.p 0..1
 *   N.gavel      auction gavel (o.hit 0..1);  N.tag  price tag with text
 *   N.sign       small wall sign
 * Hats added: 'beanie' (knit cap), 'cap90' (backwards baseball cap).
 * Story space 1080 x 1920.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, lerp, ease, rnd, noise1 } = root.ENG;
  const D = root.D, INK = D.INK, { ell, poly, fs, line, shade, label } = D;
  const r2 = (i, j = 0) => rnd(i * 13.7 + j * 91.3 + 0.5);
  const TAU = Math.PI * 2;
  const C = {
    wall: '#d8dccb', wallDark: '#bfc4b0', floor: '#8c938a', floorDark: '#6f766d', beige: '#e3dbc6', beigeDark: '#c4b99d',
    screen: '#1d2a26', glow: '#7fe0a8', coffee: '#4a2a16', coffeeTop: '#6e4326', glass: 'rgba(205,232,244,.5)', plastic: '#24232a',
    board: '#f7f7f2', tile: '#e9ece4', sky: '#9cc3e0',
  };
  const N = { C };

  // ------------------------------------------------------------------ hats
  const baseHat = D.hat;
  D.hat = function (ctx, hat, t) {
    if (hat === 'beanie') {
      ctx.beginPath(); ctx.moveTo(-82, -42); ctx.quadraticCurveTo(-88, -138, 0, -142); ctx.quadraticCurveTo(88, -138, 82, -42); ctx.closePath(); fs(ctx, '#3f6a9a', INK, 5);
      ctx.beginPath(); ctx.roundRect(-86, -64, 172, 30, 10); fs(ctx, '#2f5582', INK, 5);
      for (let k = -3; k <= 3; k++) line(ctx, k * 22, -62, k * 22, -38, 'rgba(0,0,0,.18)', 4);
      ell(ctx, 0, -146, 20, 18); fs(ctx, '#e8c547', INK, 4);
    } else if (hat === 'cap90') { // backwards baseball cap
      ctx.beginPath(); ctx.ellipse(0, -64, 82, 54, 0, Math.PI, 0); ctx.closePath(); fs(ctx, '#c8324a', INK, 5);
      ctx.beginPath(); ctx.moveTo(-60, -60); ctx.quadraticCurveTo(-120, -56, -132, -40); ctx.quadraticCurveTo(-96, -40, -56, -48); ctx.closePath(); fs(ctx, '#a82438', INK, 5);
      ell(ctx, 0, -116, 8, 6); fs(ctx, '#a82438', INK, 3);
    } else baseHat(ctx, hat, t);
  };

  // ------------------------------------------------------------------ screens
  N.feed = (ctx, x, y, w, h, o = {}) => {
    const t = o.t || 0, step = Math.floor(t / (o.refresh || 0.8)), lv = clamp(o.level ?? 0.6);
    ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
    const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#9a9a9a'); g.addColorStop(1, '#5a5a5a');
    ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
    // counter + machine silhouette + pot
    ctx.fillStyle = '#3a3a3a'; ctx.fillRect(x, y + h * 0.78, w, h * 0.22);
    ctx.fillStyle = '#2a2a2a'; ctx.fillRect(x + w * 0.2, y + h * 0.12, w * 0.6, h * 0.14);
    const px = x + w * 0.5, py = y + h * 0.78, pw = w * 0.28, ph = h * 0.5;
    ctx.beginPath(); ctx.moveTo(px - pw * 0.5, py); ctx.quadraticCurveTo(px - pw * 0.62, py - ph * 0.55, px - pw * 0.32, py - ph * 0.8); ctx.lineTo(px + pw * 0.32, py - ph * 0.8); ctx.quadraticCurveTo(px + pw * 0.62, py - ph * 0.55, px + pw * 0.5, py); ctx.closePath();
    ctx.fillStyle = '#b4b4b4'; ctx.fill();
    ctx.save(); ctx.clip(); ctx.fillStyle = '#1e1e1e'; ctx.fillRect(px - pw, py - ph * 0.75 * lv, pw * 2, ph); ctx.restore();
    ctx.fillStyle = '#202020'; ctx.fillRect(px - pw * 0.36, py - ph, pw * 0.72, ph * 0.22);
    ctx.lineWidth = Math.max(2, w * 0.02); ctx.strokeStyle = '#202020'; ctx.beginPath(); ctx.arc(px - pw * 0.6, py - ph * 0.45, ph * 0.2, Math.PI * 0.5, Math.PI * 1.5); ctx.stroke();
    // grain (re-randomised each refresh), scanlines, rolling bar
    for (let i = 0; i < 260; i++) { const v = Math.floor(r2(i, step) * 255); ctx.fillStyle = `rgba(${v},${v},${v},.35)`; ctx.fillRect(x + r2(i + 9, step) * w, y + r2(i + 31, step) * h, 3, 3); }
    ctx.fillStyle = 'rgba(0,0,0,.18)'; for (let yy = y; yy < y + h; yy += 5) ctx.fillRect(x, yy, w, 2);
    const bar = y + ((t * 0.6) % 1) * h; ctx.fillStyle = 'rgba(255,255,255,.07)'; ctx.fillRect(x, bar, w, h * 0.12);
    if (o.label !== false) { ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.font = `700 ${Math.round(h * 0.075)}px monospace`; ctx.textAlign = 'left'; ctx.textBaseline = 'top'; ctx.fillText(o.label || 'XCOFFEE', x + 6, y + 6); }
    ctx.restore();
  };

  N.crt = (ctx, x, y, s = 1, o = {}) => {
    const t = o.t || 0;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(-60, 0); ctx.lineTo(60, 0); ctx.lineTo(40, -30); ctx.lineTo(-40, -30); ctx.closePath(); fs(ctx, C.beigeDark, INK, 5); // stand
    ctx.beginPath(); ctx.roundRect(-150, -270, 300, 244, 22); fs(ctx, C.beige, INK, 6);
    ctx.fillStyle = 'rgba(0,0,0,.08)'; ctx.fillRect(-150, -60, 300, 30);
    const sw = 236, sh = 172, sx = -sw / 2, sy = -250;
    ctx.beginPath(); ctx.roundRect(sx - 6, sy - 6, sw + 12, sh + 12, 18); fs(ctx, '#7c7562', INK, 4);
    ctx.save(); ctx.beginPath(); ctx.roundRect(sx, sy, sw, sh, 14); ctx.clip();
    ctx.fillStyle = o.on === false ? '#20231f' : C.screen; ctx.fillRect(sx, sy, sw, sh);
    if (o.on !== false) {
      ctx.save(); ctx.translate(sx, sy);
      if (o.draw) o.draw(ctx, sw, sh, t);
      else { ctx.fillStyle = C.glow; ctx.font = '700 18px monospace'; ctx.textAlign = 'left'; ctx.textBaseline = 'top'; for (let k = 0; k < 6; k++) ctx.fillText('> ' + ['login:', 'make all', 'ok', 'ls -l', 'ok', '_'][k], 14, 14 + k * 24); }
      ctx.restore();
      ctx.fillStyle = `rgba(255,255,255,${0.04 + 0.03 * Math.sin(t * 50)})`; ctx.fillRect(sx, sy, sw, sh); // flicker
    }
    const gl = ctx.createLinearGradient(sx, sy, sx + sw, sy + sh); gl.addColorStop(0, 'rgba(255,255,255,.22)'); gl.addColorStop(0.35, 'rgba(255,255,255,0)'); ctx.fillStyle = gl; ctx.fillRect(sx, sy, sw, sh);
    ctx.restore();
    ell(ctx, 118, -46, 7, 7); ctx.fillStyle = o.on === false ? '#555' : '#5fd35f'; ctx.fill();
    ctx.restore();
  };

  N.pc = (ctx, x, y, s = 1, o = {}) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.beginPath(); ctx.roundRect(190, -330, 120, 330, 10); fs(ctx, C.beige, INK, 5); // tower
    ctx.fillStyle = C.beigeDark; ctx.fillRect(204, -300, 92, 18); ctx.fillRect(204, -268, 92, 18);
    line(ctx, 210, -220, 290, -220, 'rgba(0,0,0,.2)', 3); ell(ctx, 280, -40, 6, 6); ctx.fillStyle = '#5fd35f'; ctx.fill();
    ctx.restore();
    N.crt(ctx, x, y, s, o);
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.beginPath(); ctx.moveTo(-170, 30); ctx.lineTo(150, 30); ctx.lineTo(130, 4); ctx.lineTo(-150, 4); ctx.closePath(); fs(ctx, C.beige, INK, 4); // keyboard
    for (let k = 0; k < 12; k++) line(ctx, -140 + k * 24, 12, -128 + k * 24, 12, 'rgba(0,0,0,.25)', 4);
    ctx.beginPath(); ctx.moveTo(250, 0); ctx.bezierCurveTo(250, 60, 120, 40, 60, 80); ctx.lineWidth = 5; ctx.strokeStyle = '#3a3a3a'; ctx.stroke(); // cable
    ctx.restore();
  };

  // ------------------------------------------------------------------ rooms
  N.lab = (ctx, o = {}) => {
    const t = o.t || 0, fy = o.floor ?? 1300;
    ctx.fillStyle = C.wall; ctx.fillRect(-500, -500, 2080, fy + 500);
    ctx.fillStyle = C.wallDark; ctx.fillRect(-500, fy - 160, 2080, 160);
    line(ctx, -500, fy - 160, 1580, fy - 160, 'rgba(0,0,0,.15)', 4);
    for (let k = 0; k < 4; k++) { const lx = -220 + k * 440; ctx.beginPath(); ctx.roundRect(lx, 120, 240, 26, 8); fs(ctx, '#fbfbf2', INK, 4); } // tubes
    // whiteboard
    ctx.beginPath(); ctx.rect(60, 420, 480, 300); fs(ctx, C.board, INK, 6);
    ctx.lineWidth = 5; ctx.strokeStyle = '#3f6ab0'; ctx.beginPath(); ctx.moveTo(100, 480); ctx.bezierCurveTo(160, 450, 220, 520, 290, 470); ctx.stroke();
    ctx.strokeStyle = '#c8324a'; ctx.beginPath(); ctx.rect(330, 470, 150, 90); ctx.stroke(); line(ctx, 290, 470, 330, 510, '#c8324a', 5);
    ctx.fillStyle = '#2a2a2a'; ctx.font = '700 34px monospace'; ctx.textAlign = 'left'; ctx.fillText('TCP/IP ?', 100, 640); ctx.fillText('x = λ.y', 330, 640);
    // window
    ctx.beginPath(); ctx.rect(680, 400, 320, 330); fs(ctx, C.sky, INK, 6);
    ctx.fillStyle = '#c9b48a'; for (let k = 0; k < 4; k++) { ctx.fillRect(690 + k * 80, 600 - (k % 2) * 40, 70, 140); poly(ctx, [[690 + k * 80, 600 - (k % 2) * 40], [725 + k * 80, 560 - (k % 2) * 40], [760 + k * 80, 600 - (k % 2) * 40]]); ctx.fillStyle = '#9a7a5a'; ctx.fill(); ctx.fillStyle = '#c9b48a'; }
    line(ctx, 840, 400, 840, 730, INK, 6); line(ctx, 680, 565, 1000, 565, INK, 6);
    // floor
    const g = ctx.createLinearGradient(0, fy, 0, 2400); g.addColorStop(0, C.floor); g.addColorStop(1, C.floorDark);
    ctx.fillStyle = g; ctx.fillRect(-500, fy, 2080, 2600);
    for (let k = -10; k < 12; k++) line(ctx, 540 + k * 70, fy, 540 + k * 300, 2400, 'rgba(0,0,0,.12)', 3);
    for (let r = 1; r < 10; r++) { const yy = fy + r * r * 14; line(ctx, -500, yy, 1580, yy, 'rgba(0,0,0,.1)', 3); }
    line(ctx, -500, fy, 1580, fy, INK, 5);
    if (o.desks !== false) {
      ctx.beginPath(); ctx.rect(-300, fy - 40, 1680, 40); fs(ctx, '#a68a64', INK, 5);
      for (const lx of [-220, 1240]) { ctx.fillStyle = '#7a6448'; ctx.fillRect(lx, fy, 24, 160); }
    }
  };

  N.corridor = (ctx, o = {}) => {
    const t = o.t || 0, vx = 540, vy = o.vy ?? 880, fy = o.floor ?? 1500;
    ctx.fillStyle = C.wall; ctx.fillRect(-500, -500, 2080, 3000);
    // far end wall with stairs
    const fw = 260, fh = 300, ex0 = vx - fw / 2, ey0 = vy - fh * 0.62;
    ctx.fillStyle = shade(C.wall, -0.08); ctx.fillRect(ex0, ey0, fw, fh);
    for (let k = 0; k < 7; k++) { const sy = ey0 + fh - (k + 1) * 34, sx0 = ex0 + 30 + k * 16; ctx.fillStyle = k % 2 ? '#a7ab9c' : '#b8bcae'; ctx.fillRect(sx0, sy, fw - 60 - k * 16, 34); ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.strokeRect(sx0, sy, fw - 60 - k * 16, 34); }
    line(ctx, ex0 + 30, ey0 + fh, ex0 + 160, ey0 + fh - 240, INK, 5); // rail
    // floor + ceiling planes
    poly(ctx, [[ex0, ey0 + fh], [ex0 + fw, ey0 + fh], [1580, fy + 900], [-500, fy + 900]]); ctx.fillStyle = C.floor; ctx.fill();
    poly(ctx, [[ex0, ey0], [ex0 + fw, ey0], [1580, -500], [-500, -500]]); ctx.fillStyle = '#eceee4'; ctx.fill();
    for (let k = 1; k < 7; k++) { const q = k / 7, yy = lerp(ey0, -400, q * q); line(ctx, lerp(ex0 + fw / 2, 540, q) - lerp(30, 260, q), yy, lerp(ex0 + fw / 2, 540, q) + lerp(30, 260, q), yy, '#fbfbf2', lerp(4, 22, q)); }
    // doors on both walls
    for (const side of [-1, 1]) for (let k = 0; k < 4; k++) {
      const q0 = 0.18 + k * 0.2, q1 = q0 + 0.1, xw = (q) => side < 0 ? lerp(ex0, -500, q) : lerp(ex0 + fw, 1580, q);
      const top = (q) => lerp(ey0 + 20, -100, q), bot = (q) => lerp(ey0 + fh, fy + 600, q);
      poly(ctx, [[xw(q0), top(q0) + (bot(q0) - top(q0)) * 0.22], [xw(q1), top(q1) + (bot(q1) - top(q1)) * 0.22], [xw(q1), bot(q1)], [xw(q0), bot(q0)]]);
      fs(ctx, '#7a5a3e', INK, 4);
    }
    for (let k = 1; k < 9; k++) { const q = k / 9; line(ctx, lerp(ex0, -500, q * q), lerp(ey0 + fh, fy + 900, q * q), lerp(ex0 + fw, 1580, q * q), lerp(ey0 + fh, fy + 900, q * q), 'rgba(0,0,0,.1)', 3); }
    if (o.sign) N.sign(ctx, ex0 + fw / 2, ey0 - 40, 0.8, o.sign);
  };

  N.kitchen = (ctx, o = {}) => {
    const fy = o.floor ?? 1500, top = fy - 360;
    ctx.fillStyle = C.wall; ctx.fillRect(-500, -500, 2080, fy + 500);
    for (let yy = top - 520; yy < top; yy += 60) for (let xx = -500 + ((yy / 60) % 2) * 30; xx < 1600; xx += 60) { ctx.fillStyle = C.tile; ctx.fillRect(xx, yy, 56, 56); }
    ctx.beginPath(); ctx.rect(40, top - 640, 520, 22); fs(ctx, '#a68a64', INK, 4); // shelf
    ['#c8324a', '#3f6ab0', '#e8c547', '#f4f4ee', '#5aa86a', '#e0803a'].forEach((cl, k) => { const mx = 80 + k * 80; ctx.beginPath(); ctx.roundRect(mx, top - 710, 56, 70, 6); fs(ctx, cl, INK, 4); ctx.beginPath(); ctx.arc(mx + 60, top - 676, 14, -1.3, 1.3); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke(); });
    ctx.fillStyle = '#c9c4b0'; ctx.fillRect(-500, top, 2080, 34); ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.strokeRect(-500, top, 2080, 34);
    ctx.fillStyle = '#9a8a6a'; ctx.fillRect(-500, top + 34, 2080, fy - top - 34);
    for (let k = 0; k < 6; k++) { ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = 4; ctx.strokeRect(-460 + k * 340, top + 60, 300, fy - top - 90); }
    ctx.fillStyle = C.floor; ctx.fillRect(-500, fy, 2080, 1000); line(ctx, -500, fy, 1580, fy, INK, 5);
    if (o.sign) N.sign(ctx, 820, top - 640, 0.9, o.sign);
    return { top };
  };

  N.machine = (ctx, x, y, s = 1, o = {}) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.roundRect(-170, -40, 340, 40, 8); fs(ctx, C.plastic, INK, 5); // base
    ctx.beginPath(); ctx.roundRect(90, -470, 90, 440, 12); fs(ctx, C.plastic, INK, 5); // column + tank
    ctx.beginPath(); ctx.roundRect(-170, -480, 350, 120, 18); fs(ctx, '#34333c', INK, 5); // head
    ctx.beginPath(); ctx.roundRect(-140, -380, 210, 50, 10); fs(ctx, '#2a2930', INK, 4); // filter basket
    ctx.beginPath(); ctx.rect(108, -330, 54, 180); fs(ctx, 'rgba(180,215,235,.6)', INK, 3); ctx.fillStyle = 'rgba(120,170,200,.6)'; ctx.fillRect(110, -250, 50, 98);
    ell(ctx, -40, -40, 120, 14); ctx.fillStyle = o.hot === false ? '#555' : '#8a3a2a'; ctx.fill(); // hot plate
    ell(ctx, 136, -60, 9, 9); ctx.fillStyle = o.hot === false ? '#555' : '#ff5a3a'; ctx.fill();
    ctx.restore();
    return [x - 40 * s, y - 42 * s];
  };

  // ------------------------------------------------------------------ the pot
  N.focus = (o, part = 'body') => { const s = o.s || 1, y = o.y - (o.jump || 0); return part === 'face' ? [o.x, y - 150 * s] : [o.x, y - 170 * s]; };

  N.pot = (ctx, o) => {
    const t = o.t || 0, s = o.s || 1, seed = o.seed || 0, ex = o.expr || 'neutral', lv = clamp(o.level ?? 0.7);
    const jump = (o.jump || 0) / s, shK = 1 / (1 + jump / 200);
    ctx.save(); ctx.translate(o.x, o.y); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    if (o.shadow !== false) { ctx.fillStyle = `rgba(20,25,40,${0.22 * shK})`; ell(ctx, 0, 4, 120 * shK, 16 * shK); ctx.fill(); }
    ctx.translate(0, -jump);
    if (o.lean) ctx.rotate(o.lean);
    if (o.flip) ctx.scale(-1, 1);
    const sq = o.squash || 1; if (sq !== 1) ctx.scale(1 / Math.sqrt(sq), sq);
    if (o.shake) ctx.translate(noise1(t * 31 + seed) * o.shake * 10, noise1(t * 29 + seed + 7) * o.shake * 6);
    const bob = Math.sin(t * 2.4 + seed) * 2; ctx.translate(0, bob);
    // feet
    if (o.feet !== false) for (const d of [-1, 1]) { const st = o.walk ? Math.sin(t * 10 + (d > 0 ? Math.PI : 0)) * 14 : 0; ell(ctx, d * 46 + st, -6 - Math.max(0, st) * 0.6, 26, 12); fs(ctx, C.plastic, INK, 4); }
    // arms
    const arm = (side, a) => { const sx = side * 98, sy = -150, L = 70, hx = sx + side * Math.sin(a) * L, hy = sy + Math.cos(a) * L;
      line(ctx, sx, sy, hx, hy, INK, 12); line(ctx, sx, sy, hx, hy, '#3a3940', 6); ell(ctx, hx, hy, 12, 12); fs(ctx, '#3a3940', INK, 4); };
    arm(1, o.armR ?? 0.35);
    // handle (left)
    ctx.beginPath(); ctx.moveTo(-74, -236); ctx.bezierCurveTo(-170, -230, -170, -90, -100, -80); ctx.lineWidth = 30; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 20; ctx.strokeStyle = C.plastic; ctx.stroke();
    // glass body
    const body = () => { ctx.beginPath(); ctx.moveTo(-96, -20); ctx.quadraticCurveTo(-126, -150, -72, -228); ctx.lineTo(72, -228); ctx.quadraticCurveTo(126, -150, 96, -20); ctx.quadraticCurveTo(0, 4, -96, -20); ctx.closePath(); };
    body(); ctx.fillStyle = C.glass; ctx.fill();
    ctx.save(); body(); ctx.clip();
    const top = lerp(-20, -210, lv) + Math.sin(t * 3 + seed) * 3;
    if (lv > 0.01) { ctx.fillStyle = C.coffee; ctx.fillRect(-140, top, 280, 260); ell(ctx, 0, top, 120, 10); ctx.fillStyle = C.coffeeTop; ctx.fill(); }
    else { ell(ctx, 0, -14, 70, 8); ctx.fillStyle = 'rgba(74,42,22,.55)'; ctx.fill(); } // last drops
    ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.beginPath(); ctx.ellipse(-62, -130, 12, 70, 0.1, 0, TAU); ctx.fill();
    ctx.restore();
    body(); fs(ctx, null, INK, 6);
    // collar + lid + spout
    ctx.beginPath(); ctx.roundRect(-82, -262, 164, 42, 12); fs(ctx, C.plastic, INK, 5);
    ctx.beginPath(); ctx.moveTo(78, -262); ctx.lineTo(118, -276); ctx.lineTo(96, -240); ctx.closePath(); fs(ctx, C.plastic, INK, 4);
    ctx.beginPath(); ctx.ellipse(0, -264, 70, 24, 0, Math.PI, 0); ctx.closePath(); fs(ctx, '#3a3940', INK, 5);
    ell(ctx, 0, -290, 16, 10); fs(ctx, C.plastic, INK, 4);
    arm(-1, o.armL ?? 0.35);
    // steam
    const st = o.steam ?? (lv > 0.2 ? 0.8 : 0);
    if (st > 0) for (let k = 0; k < 3; k++) { const q = (t * 0.7 + k / 3) % 1, sx = -30 + k * 30; ctx.beginPath(); for (let i = 0; i <= 10; i++) { const yy = -300 - q * 120 - i * 10; ctx.lineTo(sx + Math.sin(i * 0.8 + t * 3 + k) * 10, yy); } ctx.lineWidth = 6; ctx.strokeStyle = `rgba(255,255,255,${(1 - q) * 0.8 * st})`; ctx.stroke(); }
    // face (on the glass, readable over coffee: white eyes with ink outline)
    ctx.save(); ctx.translate(0, -128); ctx.scale(1.45, 1.45); ctx.translate(0, 128); // big readable face
    const es = o.eyeScale || (ex === 'shock' ? 1.45 : 1), look = clamp(o.look || 0, -1, 1) * 7, ey = -150;
    const blink = ((t + seed * 1.3) % 3.9) < 0.12 && !['laugh', 'happy', 'sleepy', 'shock'].includes(ex);
    for (const side of [-1, 1]) {
      const x0 = side * 34; ctx.save(); ctx.translate(x0, ey - (es - 1) * 8);
      if (ex === 'happy' || ex === 'laugh') { ctx.beginPath(); ctx.moveTo(-15, 4); ctx.quadraticCurveTo(0, -16, 15, 4); ctx.lineWidth = 7; ctx.strokeStyle = '#fff'; ctx.stroke(); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke(); }
      else if (blink || ex === 'sleepy') { line(ctx, -14, 2, 14, 2, '#fff', 8); line(ctx, -14, 2, 14, 2, INK, 4); }
      else {
        ell(ctx, 0, 0, 18 * es, 21 * es); fs(ctx, '#fff', INK, 5);
        const pr = ex === 'shock' ? 4 : 8; ell(ctx, look, 3, pr, pr * 1.1); ctx.fillStyle = INK; ctx.fill();
        ell(ctx, look - 3, -1, 2.5, 2.5); ctx.fillStyle = '#fff'; ctx.fill();
        if (ex === 'smug') { ctx.beginPath(); ctx.ellipse(0, 0, 20 * es, 22 * es, 0, Math.PI, 0); ctx.closePath(); fs(ctx, '#3a3940', INK, 4); }
        if (ex === 'sad' || ex === 'worried') { line(ctx, -16, -26, 14, -30 - side * 0, '#fff', 8); ctx.save(); ctx.rotate(side * 0.35); line(ctx, -16, -28, 14, -28, INK, 5); ctx.restore(); }
      }
      ctx.restore();
    }
    const my = -96;
    ctx.lineWidth = 9; ctx.strokeStyle = '#fff'; const mouth = () => {
      ctx.beginPath();
      if (ex === 'happy' || ex === 'smile') { ctx.moveTo(-24, my); ctx.quadraticCurveTo(0, my + 22, 24, my); }
      else if (ex === 'sad' || ex === 'worried') { ctx.moveTo(-22, my + 12); ctx.quadraticCurveTo(0, my - 8, 22, my + 12); }
      else if (ex === 'smug') { ctx.moveTo(-20, my + 4); ctx.quadraticCurveTo(6, my + 12, 26, my - 8); }
      else if (ex === 'sleepy') { ctx.moveTo(-10, my + 4); ctx.lineTo(10, my + 4); }
      else if (ex !== 'shock' && ex !== 'laugh') { ctx.moveTo(-16, my + 4); ctx.lineTo(16, my + 4); }
    };
    if (ex === 'shock') { ell(ctx, 0, my + 6, 14, 18); fs(ctx, '#5a1420', '#fff', 7); ell(ctx, 0, my + 6, 14, 18); fs(ctx, null, INK, 4); }
    else if (ex === 'laugh') { ctx.beginPath(); ctx.moveTo(-28, my - 4); ctx.quadraticCurveTo(0, my + 34 + Math.abs(Math.sin(t * 18)) * 6, 28, my - 4); ctx.closePath(); fs(ctx, '#5a1420', '#fff', 7); ctx.beginPath(); ctx.moveTo(-28, my - 4); ctx.quadraticCurveTo(0, my + 34, 28, my - 4); ctx.closePath(); fs(ctx, null, INK, 4); }
    else { mouth(); ctx.stroke(); mouth(); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke(); }
    if (o.blush || ex === 'smug') { for (const side of [-1, 1]) { ell(ctx, side * 56, my - 18, 13, 7); ctx.fillStyle = 'rgba(230,90,110,.5)'; ctx.fill(); } }
    if (ex === 'sad' && o.tear !== false) { const q = (t * 1.5) % 1; ctx.beginPath(); ctx.moveTo(48, -130 + q * 60); ctx.quadraticCurveTo(58, -110 + q * 60, 48, -104 + q * 60); ctx.quadraticCurveTo(38, -110 + q * 60, 48, -130 + q * 60); fs(ctx, 'rgba(140,200,255,.95)', INK, 3); }
    ctx.restore();
    ctx.restore();
  };

  // ------------------------------------------------------------------ props
  N.cam = (ctx, x, y, s = 1, o = {}) => {
    const t = o.t || 0;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(-60, 0); ctx.lineTo(60, 0); ctx.lineTo(30, -20); ctx.lineTo(-30, -20); ctx.closePath(); fs(ctx, '#3a3a40', INK, 4);
    line(ctx, 0, -20, 0, -170, INK, 16); line(ctx, 0, -20, 0, -170, '#7a7a82', 9);
    ctx.translate(0, -180); ctx.rotate(o.ang || 0);
    ctx.beginPath(); ctx.roundRect(-70, -44, 120, 80, 12); fs(ctx, '#bdbdb5', INK, 5);
    ctx.beginPath(); ctx.rect(50, -26, 50, 44); fs(ctx, '#3a3a40', INK, 5); ell(ctx, 100, -4, 12, 24); fs(ctx, '#1a2a3a', INK, 4);
    ell(ctx, 97, -10, 4, 7); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fill();
    if (o.rec !== false && Math.floor(t * 2) % 2 === 0) { ell(ctx, -48, -28, 8, 8); ctx.fillStyle = '#ff3a3a'; ctx.fill(); }
    ctx.beginPath(); ctx.moveTo(-70, 10); ctx.bezierCurveTo(-140, 20, -120, 200, -220, 180); ctx.lineWidth = 6; ctx.strokeStyle = '#2a2a2a'; ctx.stroke();
    ctx.restore();
  };

  N.world = (ctx, o = {}) => {
    const t = o.t || 0, p = clamp(o.p ?? 1);
    ctx.fillStyle = '#0d1630'; ctx.fillRect(-500, -500, 2080, 3000);
    for (let i = 0; i < 70; i++) { ctx.fillStyle = `rgba(255,255,255,${0.15 + 0.3 * r2(i, 2)})`; ctx.fillRect(r2(i, 3) * 1080, r2(i, 4) * 1920, 3, 3); }
    // stylised continents on a centred band (x 40..1040, y 650..1250)
    const cont = [
      [[160, 760], [330, 720], [400, 800], [350, 900], [300, 980], [250, 940], [180, 880]], // N America
      [[300, 1000], [370, 1010], [380, 1110], [330, 1230], [300, 1150]], // S America
      [[500, 740], [600, 720], [640, 780], [590, 820], [520, 810]], // Europe
      [[510, 850], [620, 840], [660, 950], [600, 1080], [550, 1000], [500, 920]], // Africa
      [[640, 730], [900, 720], [960, 820], [880, 900], [760, 900], [670, 830]], // Asia
      [[860, 1050], [960, 1040], [980, 1110], [890, 1130]], // Australia
    ];
    for (const c of cont) { ctx.beginPath(); c.forEach(([x, y], k) => (k ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); fs(ctx, '#2f4a7a', '#4a6aa0', 3); }
    const cam = [535, 760];
    const cities = [[240, 820], [330, 1120], [580, 930], [780, 800], [900, 860], [920, 1090], [700, 880], [300, 880], [620, 760], [850, 760]];
    cities.forEach(([x, y], i) => {
      const q = clamp(p * cities.length - i); if (q <= 0) return;
      const mx = (cam[0] + x) / 2, my = Math.min(cam[1], y) - 140;
      ctx.beginPath(); for (let k = 0; k <= 20; k++) { const u = (k / 20) * q; const a = (1 - u) * (1 - u), b = 2 * (1 - u) * u, c = u * u; ctx.lineTo(a * cam[0] + b * mx + c * x, a * cam[1] + b * my + c * y); }
      ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(255,210,80,.85)'; ctx.stroke();
      if (q >= 1) { const pu = 6 + 4 * Math.sin(t * 5 + i); ell(ctx, x, y, pu, pu); ctx.fillStyle = '#ffd23f'; ctx.fill(); }
    });
    const pu = 12 + 5 * Math.sin(t * 4); ell(ctx, cam[0], cam[1], pu, pu); ctx.fillStyle = '#ff5a5a'; ctx.fill(); ell(ctx, cam[0], cam[1], pu + 10, pu + 10); fs(ctx, null, '#ff5a5a', 3);
    if (o.label !== false) label(ctx, o.label || 'CAMBRIDGE', cam[0], cam[1] - 50, { size: 36, color: '#ffffff' });
  };

  N.gavel = (ctx, x, y, s = 1, o = {}) => {
    const hit = clamp(o.hit || 0);
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ell(ctx, 0, 40, 110, 22); fs(ctx, '#6e4a2a', INK, 5); ctx.beginPath(); ctx.rect(-110, 20, 220, 20); fs(ctx, '#8a5a32', INK, 4);
    ctx.save(); ctx.translate(90, -60); ctx.rotate(-0.9 + hit * 0.9);
    line(ctx, 0, 0, -170, 0, INK, 18); line(ctx, 0, 0, -170, 0, '#a8743e', 10);
    ctx.beginPath(); ctx.roundRect(-230, -38, 80, 76, 14); fs(ctx, '#8a5a32', INK, 5);
    ctx.restore(); ctx.restore();
  };

  N.tag = (ctx, x, y, s = 1, text = '£3.350', o = {}) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate((o.rot ?? -0.12) + Math.sin((o.t || 0) * 2) * 0.05); ctx.scale(s, s);
    line(ctx, -150, -40, -230, -120, INK, 4);
    ctx.beginPath(); ctx.moveTo(-150, -70); ctx.lineTo(170, -70); ctx.lineTo(170, 70); ctx.lineTo(-150, 70); ctx.lineTo(-200, 0); ctx.closePath(); fs(ctx, '#ffd23f', INK, 6);
    ell(ctx, -160, 0, 12, 12); fs(ctx, '#ffffff', INK, 4);
    label(ctx, text, 15, 4, { size: o.size || 66, color: '#1c1a20', stroke: false });
    ctx.restore();
  };

  N.sign = (ctx, x, y, s = 1, text = 'TROJAN ROOM') => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.font = '800 34px Inter, sans-serif'; const w = ctx.measureText(text).width + 50;
    ctx.beginPath(); ctx.roundRect(-w / 2, -32, w, 64, 8); fs(ctx, '#1f3a6a', INK, 5);
    ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, 2);
    ctx.restore();
  };

  D.net = N;
})(typeof window !== 'undefined' ? window : globalThis);
