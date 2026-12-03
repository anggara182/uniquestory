/* =========================================================================
 * packs/lunar.js — 1830s New York press + "moon hoax" pack (D.lunar)
 *   L.street      1830s New York: red-brick Federal rows, gas lamps, cobbles,
 *                 optional big moon in the sky (o.moon [x,y,r])
 *   L.press       hand/steam printing press, o.speed spins the roller and
 *                 throws printed sheets
 *   L.paper       broadsheet "THE SUN" with headline + picture callback
 *   L.cape        Cape of Good Hope at night: Table Mountain, stars, dome,
 *                 giant telescope (o.ang)
 *   L.scope       telescope eyepiece view: circular vignette onto a lunar
 *                 valley with crater rims, forests and a lake; o.draw(ctx)
 *                 adds creatures inside the circle
 *   L.unicorn     blue one-horned goat (hop)
 *   L.beaver      beaver walking upright on two legs
 *   L.bison       small bison
 *   L.wings       bat wings drawn BEHIND a character (o.flap 0..1)
 *   L.journal     leather-bound journal, o.closed stamps "TUTUP"
 *   L.chart       sales arrow rising
 * Hats: 'newsboy' (flat cap), 'batears' (man-bat ears).
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, lerp, ease, rnd, noise1 } = root.ENG;
  const D = root.D, INK = D.INK, { ell, poly, fs, line, shade, label } = D;
  const r2 = (i, j = 0) => rnd(i * 13.7 + j * 91.3 + 0.5);
  const TAU = Math.PI * 2;
  const C = { brick: '#a8483a', brickDark: '#7e3328', trim: '#efe6d2', night1: '#0f1736', night2: '#24305e', fur: '#7a5a48', furDark: '#563c2e', wing: '#5a3a4a', wingDark: '#3a2432', unicorn: '#6fa6e8', beaver: '#8a5a32' };
  const L = { C };

  // ------------------------------------------------------------------ hats
  const baseHat = D.hat;
  D.hat = function (ctx, hat, t) {
    if (hat === 'newsboy') {
      ctx.beginPath(); ctx.moveTo(-84, -50); ctx.quadraticCurveTo(-92, -126, 0, -128); ctx.quadraticCurveTo(96, -124, 88, -50); ctx.closePath(); fs(ctx, '#6a6a5a', INK, 5);
      ctx.beginPath(); ctx.moveTo(10, -62); ctx.quadraticCurveTo(80, -66, 124, -46); ctx.quadraticCurveTo(70, -34, 10, -48); ctx.closePath(); fs(ctx, '#4e4e40', INK, 5);
      ell(ctx, 0, -120, 12, 8); fs(ctx, '#4e4e40', INK, 3);
      for (let k = -2; k <= 2; k++) line(ctx, k * 30, -120, k * 40, -60, 'rgba(0,0,0,.18)', 3);
    } else if (hat === 'batears') {
      for (const s of [-1, 1]) {
        poly(ctx, [[s * 30, -66], [s * 80, -170], [s * 84, -52]]); fs(ctx, C.fur, INK, 5);
        poly(ctx, [[s * 44, -66], [s * 76, -140], [s * 74, -62]]); fs(ctx, '#d89a9a', null);
      }
      ctx.beginPath(); ctx.ellipse(0, -40, 86, 56, 0, Math.PI, 0); ctx.closePath(); fs(ctx, C.fur, INK, 5); // fur cap
    } else baseHat(ctx, hat, t);
  };

  // ------------------------------------------------------------------ street
  const rowHouse = (ctx, x, base, w, h, i, night) => {
    ctx.beginPath(); ctx.rect(x, base - h, w, h); fs(ctx, night ? shade(C.brick, -0.3) : (i % 2 ? C.brick : C.brickDark), INK, 5);
    ctx.fillStyle = 'rgba(0,0,0,.08)'; for (let y = base - h + 14; y < base; y += 18) ctx.fillRect(x, y, w, 3);
    ctx.beginPath(); ctx.rect(x - 8, base - h - 26, w + 16, 26); fs(ctx, C.trim, INK, 4); // cornice
    poly(ctx, [[x + 10, base - h - 26], [x + w / 2, base - h - 70], [x + w - 10, base - h - 26]]); fs(ctx, '#4a4a58', INK, 4);
    const floors = Math.floor((h - 150) / 120);
    for (let f = 0; f < floors; f++) for (let k = 0; k < 3; k++) {
      const wx = x + 22 + k * (w - 44) / 3, wy = base - h + 30 + f * 120, ww = (w - 44) / 3 - 16;
      ctx.beginPath(); ctx.rect(wx, wy, ww, 74); fs(ctx, night ? (r2(i * 7 + f * 3 + k) > 0.45 ? '#ffd88a' : '#2a3050') : '#b8d0dc', INK, 3);
      ctx.fillStyle = C.trim; ctx.fillRect(wx - 4, wy - 8, ww + 8, 8);
      line(ctx, wx + ww / 2, wy, wx + ww / 2, wy + 74, INK, 2);
    }
    ctx.beginPath(); ctx.moveTo(x + w / 2 - 34, base); ctx.lineTo(x + w / 2 - 34, base - 120); ctx.quadraticCurveTo(x + w / 2, base - 150, x + w / 2 + 34, base - 120); ctx.lineTo(x + w / 2 + 34, base); ctx.closePath(); fs(ctx, '#2f3a2a', INK, 4);
    ctx.beginPath(); ctx.rect(x + w / 2 - 50, base - 6, 100, 10); fs(ctx, C.trim, INK, 3); // stoop
  };
  L.street = (ctx, o = {}) => {
    const t = o.t || 0, gy = o.ground ?? 1250, night = !!o.night, sc = o.scroll || 0;
    D.sky(ctx, night ? [C.night1, C.night2, '#3a3a6a'] : ['#7fb6e0', '#cfe4f0', '#f4ead6'], -500, -500, 2080, gy + 500);
    if (night) D.stars(ctx, t, 70, 7, gy - 300);
    if (o.moon) { const [mx, my, mr] = o.moon; D.moon(ctx, mx, my, mr); }
    else if (!night) for (let i = 0; i < 3; i++) D.cloud(ctx, ((i * 600 + 120 + t * 10) % 1900) - 400, 220 + i * 120, 0.8);
    for (let i = -2; i < 8; i++) { const w = 220 + r2(i, 2) * 60; rowHouse(ctx, i * 240 - 280 - sc * 0.6, gy, w, 520 + r2(i, 4) * 160, i + 3, night); }
    const g = ctx.createLinearGradient(0, gy, 0, 2400); g.addColorStop(0, night ? '#4a4a5a' : '#b0a494'); g.addColorStop(1, night ? '#24242e' : '#7e7262');
    ctx.fillStyle = g; ctx.fillRect(-500, gy, 2080, 2600);
    for (let r = 0; r < 16; r++) { const q = r / 16, y = gy + 16 + q * q * 1150; for (let k = 0; k < 30; k++) { const x = ((k * (20 + q * 60) * 2 + (r % 2) * 30 - sc * (0.6 + q) + 4000) % 2200) - 560; ell(ctx, x, y, 10 + q * 40, 3 + q * 12); ctx.fillStyle = 'rgba(60,50,40,.18)'; ctx.fill(); } }
    ctx.fillStyle = 'rgba(30,20,10,.35)'; ctx.fillRect(-500, gy - 4, 2080, 10);
    for (let k = 0; k < 4; k++) { // gas lamps
      const lx = ((k * 430 + 180 - sc * 0.8) % 1720 + 1720) % 1720 - 320;
      line(ctx, lx, gy + 10, lx, gy - 320, INK, 10);
      poly(ctx, [[lx - 22, gy - 320], [lx + 22, gy - 320], [lx + 16, gy - 370], [lx - 16, gy - 370]]); fs(ctx, night ? '#ffe39a' : '#f4ecd0', INK, 4);
      if (night) { const gg = ctx.createRadialGradient(lx, gy - 345, 4, lx, gy - 345, 120); gg.addColorStop(0, 'rgba(255,220,140,.45)'); gg.addColorStop(1, 'rgba(255,220,140,0)'); ctx.fillStyle = gg; ctx.fillRect(lx - 120, gy - 465, 240, 240); }
    }
  };

  // ------------------------------------------------------------------ press + paper
  L.press = (ctx, x, y, s = 1, o = {}) => {
    const t = o.t || 0, sp = o.speed ?? 1;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(0,0,0,.25)'; ell(ctx, 0, 6, 330, 30); ctx.fill();
    for (const lx of [-250, 250]) { ctx.beginPath(); ctx.rect(lx - 26, -420, 52, 420); fs(ctx, '#3a3a40', INK, 6); }
    ctx.beginPath(); ctx.rect(-280, -440, 560, 50); fs(ctx, '#4a4a52', INK, 6);
    ctx.beginPath(); ctx.rect(-300, -150, 600, 40); fs(ctx, '#8a6a3a', INK, 6); // bed
    // big roller
    ctx.save(); ctx.translate(0, -260); ctx.rotate(t * 6 * sp);
    ell(ctx, 0, 0, 110, 110); fs(ctx, '#5a5a62', INK, 6);
    for (let k = 0; k < 8; k++) { const a = k * TAU / 8; line(ctx, 0, 0, Math.cos(a) * 100, Math.sin(a) * 100, '#2a2a30', 8); }
    ell(ctx, 0, 0, 22, 22); fs(ctx, '#c9a227', INK, 4);
    ctx.restore();
    // crank wheel
    ctx.save(); ctx.translate(250, -260); ctx.rotate(-t * 6 * sp); ell(ctx, 0, 0, 60, 60); ctx.lineWidth = 12; ctx.strokeStyle = INK; ctx.stroke();
    line(ctx, 0, 0, 0, -60, INK, 10); ctx.restore();
    // sheets flying out
    if (sp > 0) for (let k = 0; k < 6; k++) {
      const q = (t * 1.6 * sp + k / 6) % 1, px = -300 - q * 380, py = -140 - Math.sin(q * Math.PI) * 260;
      ctx.save(); ctx.translate(px, py); ctx.rotate(-q * 2 + k);
      ctx.beginPath(); ctx.rect(-50, -34, 100, 68); fs(ctx, '#f4efe2', INK, 3);
      line(ctx, -36, -18, 36, -18, INK, 5); for (let j = 0; j < 3; j++) line(ctx, -36, -2 + j * 12, 30, -2 + j * 12, 'rgba(0,0,0,.3)', 3);
      ctx.restore();
    }
    ctx.restore();
  };
  L.paper = (ctx, o) => {
    const s = o.s || 1;
    ctx.save(); ctx.translate(o.x, o.y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(10,10,30,.3)'; ctx.fillRect(-300, -380, 620, 780);
    ctx.beginPath(); ctx.rect(-310, -400, 620, 780); fs(ctx, '#f2ead8', INK, 5);
    ctx.fillStyle = INK; ctx.font = '900 70px Georgia, "DejaVu Serif", serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(o.masthead || 'THE SUN', 0, -332);
    ell(ctx, -220, -332, 28, 28); fs(ctx, '#f2c94c', INK, 4); ell(ctx, 220, -332, 28, 28); fs(ctx, '#f2c94c', INK, 4);
    line(ctx, -280, -285, 280, -285, INK, 5); line(ctx, -280, -272, 280, -272, INK, 2);
    ctx.font = '900 48px Inter, "Arial Black", sans-serif';
    const words = (o.headline || '').split(' '); let ln = '', yy = -218; const lines = [];
    for (const w of words) { const tst = ln ? ln + ' ' + w : w; if (ctx.measureText(tst).width > 540) { lines.push(ln); ln = w; } else ln = tst; }
    lines.push(ln); for (const l of lines) { ctx.fillText(l, 0, yy); yy += 56; }
    ctx.save(); ctx.beginPath(); ctx.rect(-280, yy - 10, 560, 300); fs(ctx, '#1d2346', INK, 4); ctx.clip();
    if (o.picture) { ctx.translate(0, yy + 140); o.picture(ctx); }
    ctx.restore();
    for (let k = 0; k < 4; k++) line(ctx, -280, yy + 320 + k * 22, k === 3 ? 60 : 280, yy + 320 + k * 22, 'rgba(27,26,47,.35)', 8);
    ctx.restore();
  };

  // ------------------------------------------------------------------ Cape observatory
  L.cape = (ctx, o = {}) => {
    const t = o.t || 0, gy = o.ground ?? 1350;
    D.sky(ctx, [C.night1, C.night2, '#4a3a6a'], -500, -500, 2080, gy + 500);
    D.stars(ctx, t, 110, 11, gy - 200);
    D.moon(ctx, o.moonX ?? 800, o.moonY ?? 330, o.moonR ?? 90);
    // Table Mountain (flat top)
    ctx.beginPath(); ctx.moveTo(-500, gy - 120); ctx.lineTo(-140, gy - 330); ctx.lineTo(560, gy - 360); ctx.lineTo(880, gy - 200); ctx.lineTo(1580, gy - 150); ctx.lineTo(1580, gy); ctx.lineTo(-500, gy); ctx.closePath(); fs(ctx, '#2c2a48', INK, 5);
    const g = ctx.createLinearGradient(0, gy, 0, 2400); g.addColorStop(0, '#3a4a3a'); g.addColorStop(1, '#1e2a20'); ctx.fillStyle = g; ctx.fillRect(-500, gy, 2080, 2600);
    if (o.dome !== false) { // small observatory dome
      const dx = o.domeX ?? 180; ctx.beginPath(); ctx.rect(dx - 120, gy - 160, 240, 160); fs(ctx, '#d8d2c4', INK, 5);
      ctx.beginPath(); ctx.arc(dx, gy - 160, 120, Math.PI, 0); ctx.closePath(); fs(ctx, '#b8b2a4', INK, 5); ctx.fillStyle = INK; ctx.fillRect(dx - 18, gy - 278, 36, 118);
    }
    if (o.scope !== false) L.telescope(ctx, o.scopeX ?? 640, gy + 40, o.scopeS ?? 1, { ang: o.ang ?? -0.7, t });
  };
  L.telescope = (ctx, x, y, s = 1, o = {}) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    for (const d of [-1, 1]) line(ctx, 0, -300, d * 170, 0, INK, 16); line(ctx, 0, -300, 0, 0, INK, 16); // tripod
    ctx.save(); ctx.translate(0, -320); ctx.rotate(o.ang ?? -0.7);
    ctx.beginPath(); ctx.moveTo(-220, -34); ctx.lineTo(560, -60); ctx.lineTo(560, 60); ctx.lineTo(-220, 34); ctx.closePath(); fs(ctx, '#b88a3a', INK, 7);
    for (const bx of [-120, 120, 360]) { ctx.beginPath(); ctx.rect(bx, -50, 26, 100); fs(ctx, '#7a5a24', INK, 4); }
    ell(ctx, 560, 0, 24, 62); fs(ctx, '#2a3a5a', INK, 5); ell(ctx, 556, -16, 8, 20); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fill();
    ctx.beginPath(); ctx.rect(-260, -20, 44, 40); fs(ctx, '#7a5a24', INK, 4); // eyepiece
    ctx.restore();
    ell(ctx, 0, -320, 26, 26); fs(ctx, '#c9a227', INK, 5);
    ctx.restore();
  };

  // ------------------------------------------------------------------ eyepiece view
  L.scope = (ctx, o = {}) => {
    const t = o.t || 0, cx = o.cx ?? 540, cy = o.cy ?? 960, R = o.r ?? 470;
    ctx.fillStyle = '#05060c'; ctx.fillRect(-500, -500, 2080, 3000);
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.clip();
    D.sky(ctx, ['#2a1f4a', '#5a4a8a', '#c8a8c8'], cx - R, cy - R, R * 2, R * 1.4);
    D.stars(ctx, t, 40, 5, cy);
    // crater rims (back), valley, lake, forests
    for (const [px, py, pr, col] of [[cx - 260, cy - 60, 260, '#8a8aa0'], [cx + 240, cy - 80, 300, '#7a7a92']]) { ctx.beginPath(); ctx.ellipse(px, py + pr * 0.4, pr, pr * 0.5, 0, Math.PI, 0); ctx.closePath(); fs(ctx, col, INK, 5); }
    ctx.beginPath(); ctx.rect(cx - R, cy + 40, R * 2, R); fs(ctx, '#6fa86a', null);
    const vg = ctx.createLinearGradient(0, cy + 40, 0, cy + R); vg.addColorStop(0, '#7fb878'); vg.addColorStop(1, '#4a8a50'); ctx.fillStyle = vg; ctx.fillRect(cx - R, cy + 40, R * 2, R);
    ell(ctx, cx + 180, cy + 110, 170, 40); fs(ctx, '#6fb8d8', INK, 4); // lake
    for (let k = 0; k < 9; k++) { // forest blobs on the rims
      const tx = cx - 400 + k * 100, ty = cy + 40 - (k % 3) * 18; line(ctx, tx, ty + 40, tx, ty, '#4a3020', 8);
      ell(ctx, tx, ty - 20, 40, 46); fs(ctx, k % 2 ? '#3f7a44' : '#4f8a4a', INK, 4);
    }
    if (o.draw) o.draw(ctx);
    // lens glare
    const lg = ctx.createRadialGradient(cx - R * 0.4, cy - R * 0.5, 10, cx, cy, R); lg.addColorStop(0, 'rgba(255,255,255,.14)'); lg.addColorStop(0.5, 'rgba(255,255,255,0)'); lg.addColorStop(1, 'rgba(0,0,0,.45)'); ctx.fillStyle = lg; ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
    ctx.restore();
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.lineWidth = 26; ctx.strokeStyle = '#1a1a22'; ctx.stroke(); ctx.lineWidth = 6; ctx.strokeStyle = '#b88a3a'; ctx.stroke();
    line(ctx, cx - R, cy, cx - R + 40, cy, 'rgba(255,255,255,.35)', 3); line(ctx, cx + R - 40, cy, cx + R, cy, 'rgba(255,255,255,.35)', 3);
  };

  // ------------------------------------------------------------------ moon creatures
  L.unicorn = (ctx, x, y, s = 1, o = {}) => {
    const t = o.t || 0, hop = Math.abs(Math.sin(t * 7)) * 24 * (o.hop ?? 1);
    ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip ? -1 : 1), s);
    ctx.fillStyle = 'rgba(0,0,0,.2)'; ell(ctx, 0, 4, 90, 14); ctx.fill();
    ctx.translate(0, -hop);
    for (const [lx, ph] of [[-50, 0], [-20, 1], [30, 2], [56, 3]]) line(ctx, lx, -70, lx + Math.sin(t * 14 + ph) * 8, -4, INK, 12);
    ell(ctx, 0, -100, 90, 46); fs(ctx, C.unicorn, INK, 6);
    ctx.beginPath(); ctx.moveTo(-86, -110); ctx.quadraticCurveTo(-120, -140, -110, -90); ctx.lineWidth = 10; ctx.strokeStyle = INK; ctx.stroke(); // tail
    ell(ctx, 92, -160, 40, 34); fs(ctx, C.unicorn, INK, 6); // head
    line(ctx, 60, -126, 70, -140, INK, 6);
    poly(ctx, [[96, -190], [128, -270], [112, -186]]); fs(ctx, '#f2c94c', INK, 4); // single horn
    ell(ctx, 100, -164, 12, 13); fs(ctx, '#fff', INK, 3); ell(ctx, 104, -164, 5, 6); ctx.fillStyle = INK; ctx.fill();
    ctx.beginPath(); ctx.moveTo(84, -136); ctx.quadraticCurveTo(100, -126, 118, -138); ctx.lineWidth = 4; ctx.stroke();
    line(ctx, 80, -126, 72, -100, '#e8e8f4', 8); // goat beard
    ctx.restore();
  };
  L.beaver = (ctx, x, y, s = 1, o = {}) => {
    const t = o.t || 0, walk = o.walk ?? 1, ph = t * 9;
    ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip ? -1 : 1), s);
    ctx.fillStyle = 'rgba(0,0,0,.2)'; ell(ctx, 0, 4, 70, 12); ctx.fill();
    ell(ctx, -60, -50, 40, 70, 0.9); fs(ctx, '#5a3a20', INK, 5); // flat tail
    for (const d of [-1, 1]) { const sw = Math.sin(ph) * 16 * d * walk; line(ctx, d * 18, -60, d * 18 + sw, -6, INK, 14); ell(ctx, d * 18 + sw + 6, -4, 16, 8); ctx.fillStyle = INK; ctx.fill(); }
    ctx.translate(0, -Math.abs(Math.sin(ph)) * 8 * walk);
    ell(ctx, 0, -130, 56, 80); fs(ctx, C.beaver, INK, 6);
    ell(ctx, 6, -118, 34, 52); ctx.fillStyle = 'rgba(255,230,190,.35)'; ctx.fill();
    const wave = o.wave ? Math.sin(t * 10) * 0.6 : 0;
    line(ctx, 30, -160, 70, -200 - wave * 60, INK, 14); line(ctx, -26, -160, -50, -110, INK, 14);
    ell(ctx, 0, -230, 46, 42); fs(ctx, C.beaver, INK, 6); // head
    ell(ctx, -30, -262, 12, 12); fs(ctx, C.beaver, INK, 4); ell(ctx, 30, -262, 12, 12); fs(ctx, C.beaver, INK, 4);
    for (const d of [-1, 1]) { ell(ctx, d * 16, -238, 10, 11); fs(ctx, '#fff', INK, 3); ell(ctx, d * 16 + 2, -237, 4, 5); ctx.fillStyle = INK; ctx.fill(); }
    ell(ctx, 0, -218, 10, 7); ctx.fillStyle = INK; ctx.fill();
    ctx.beginPath(); ctx.rect(-8, -210, 16, 14); fs(ctx, '#ffffff', INK, 3); line(ctx, 0, -210, 0, -196, INK, 2);
    if (o.hat) { ctx.save(); ctx.translate(0, -230); ctx.scale(0.5, 0.5); D.hat(ctx, o.hat, t); ctx.restore(); }
    ctx.restore();
  };
  L.bison = (ctx, x, y, s = 1, o = {}) => {
    const t = o.t || 0;
    ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip ? -1 : 1), s);
    ctx.fillStyle = 'rgba(0,0,0,.2)'; ell(ctx, 0, 4, 100, 14); ctx.fill();
    for (const lx of [-50, -20, 30, 60]) line(ctx, lx, -60, lx, -4, INK, 14);
    ell(ctx, 0, -90, 100, 52); fs(ctx, '#6a4a30', INK, 6);
    ell(ctx, 50, -110, 60, 58); fs(ctx, '#4a3020', INK, 6); // hump
    ell(ctx, 100, -80, 36, 34); fs(ctx, '#4a3020', INK, 6);
    ctx.beginPath(); ctx.moveTo(90, -108); ctx.quadraticCurveTo(80, -140, 100, -140); ctx.lineWidth = 7; ctx.strokeStyle = '#e8e0cc'; ctx.stroke();
    ell(ctx, 110, -86, 7, 8); fs(ctx, '#fff', INK, 2);
    ctx.restore();
  };
  /** bat wings behind a character standing at (x, y) with scale s */
  L.wings = (ctx, x, y, s = 1, o = {}) => {
    const t = o.t || 0, fl = o.flap ?? 1, a = Math.sin(t * 12) * 0.35 * fl;
    ctx.save(); ctx.translate(x, y - 230 * s); ctx.scale(s, s);
    for (const d of [-1, 1]) {
      ctx.save(); ctx.scale(d, 1); ctx.rotate(-a);
      ctx.beginPath(); ctx.moveTo(20, -10); ctx.lineTo(150, -150); ctx.lineTo(280, -110);
      ctx.quadraticCurveTo(250, -60, 260, -20); ctx.quadraticCurveTo(210, -40, 190, 10); ctx.quadraticCurveTo(140, -10, 120, 40); ctx.quadraticCurveTo(70, 20, 40, 60); ctx.closePath();
      fs(ctx, C.wing, INK, 6);
      for (const [ex, ey] of [[260, -20], [190, 10], [120, 40]]) line(ctx, 150, -150, ex, ey, C.wingDark, 4);
      ctx.restore();
    }
    ctx.restore();
  };

  // ------------------------------------------------------------------ props
  L.journal = (ctx, x, y, s = 1, o = {}) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.fillRect(-190, -250, 400, 520);
    ctx.beginPath(); ctx.roundRect(-210, -270, 420, 520, 14); fs(ctx, '#6a2a24', INK, 6);
    ctx.fillStyle = '#4a1a16'; ctx.fillRect(-210, -270, 40, 520);
    ctx.beginPath(); ctx.rect(-130, -200, 300, 180); fs(ctx, '#e8d8a8', INK, 4);
    label(ctx, 'EDINBURGH', 20, -150, { size: 36, color: '#3a1a10', stroke: false });
    label(ctx, 'JOURNAL OF', 20, -104, { size: 26, color: '#3a1a10', stroke: false });
    label(ctx, 'SCIENCE', 20, -64, { size: 36, color: '#3a1a10', stroke: false });
    for (let k = 0; k < 3; k++) line(ctx, -150, 60 + k * 50, 190, 60 + k * 50, '#c9a227', 4);
    if (o.web) { // cobweb in the corner
      ctx.save(); ctx.globalAlpha = o.web; ctx.translate(210, -270);
      for (let k = 0; k < 6; k++) { const a = Math.PI / 2 + k * Math.PI / 10; line(ctx, 0, 0, Math.cos(a) * -160, Math.sin(a) * 160, 'rgba(240,240,250,.8)', 2); }
      for (let r = 40; r <= 160; r += 40) { ctx.beginPath(); ctx.arc(0, 0, r, Math.PI / 2, Math.PI); ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(240,240,250,.8)'; ctx.stroke(); }
      ctx.restore();
    }
    if (o.closed > 0) {
      const k = clamp(o.closed), sc = lerp(2, 1, ease.outCubic(k));
      ctx.save(); ctx.translate(0, 120); ctx.rotate(-0.2); ctx.scale(sc, sc); ctx.globalAlpha = clamp(k * 2);
      ctx.beginPath(); ctx.roundRect(-190, -60, 380, 120, 14); ctx.lineWidth = 12; ctx.strokeStyle = '#e8343c'; ctx.stroke();
      label(ctx, 'TUTUP', 0, 4, { size: 84, color: '#e8343c', stroke: false }); ctx.restore();
    }
    ctx.restore();
  };
  L.chart = (ctx, x, y, s = 1, o = {}) => {
    const p = clamp(o.p ?? 1);
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.beginPath(); ctx.rect(-220, -300, 440, 340); fs(ctx, 'rgba(255,255,255,.92)', INK, 6);
    line(ctx, -180, 0, 190, 0, INK, 5); line(ctx, -180, 0, -180, -270, INK, 5);
    const pts = [[-160, -30], [-80, -50], [0, -60], [80, -150], [170, -260]];
    ctx.beginPath(); ctx.moveTo(...pts[0]);
    const n = Math.max(1, Math.round(p * (pts.length - 1)));
    for (let k = 1; k <= n; k++) ctx.lineTo(...pts[k]);
    ctx.lineWidth = 14; ctx.strokeStyle = '#2f9a4a'; ctx.stroke();
    if (p > 0.9) { const [ax, ay] = pts[pts.length - 1]; poly(ctx, [[ax + 10, ay - 30], [ax + 30, ay + 20], [ax - 26, ay + 10]]); fs(ctx, '#2f9a4a', INK, 4); }
    ctx.restore();
  };

  D.lunar = L;
})(typeof window !== 'undefined' ? window : globalThis);
