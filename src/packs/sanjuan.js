/* =========================================================================
 * packs/sanjuan.js — Pig War pack (San Juan Island, Pacific Northwest, 1859)
 *   S.island     sky, strait, distant snowy peaks, pine forest, meadow; o.ground
 *   S.garden     potato rows with plants + potatoes, split-rail fence
 *   S.pig        cartoon pig co-star: o: x,y(feet) s t flip expr chew run jump
 *                ghost (0..1: pale, halo + wings, floats) eyeScale
 *                expr: neutral munch smug shock happy angel
 *   S.tent       army tent;  S.cannon  1850s field gun (o.fire)
 *   S.ship       British sail-and-steam warship (o.t bobs, o.ports)
 *   S.map        disputed islands map with two border lines
 *   S.desk       arbitration desk with decree + seal
 *   S.flag       'us' | 'uk' flag on a pole
 * Hats: 'kepi' (US Army), 'admiral' (fore-aft bicorne), 'farmer' (straw),
 * 'redcoat' (British shako), 'pickel' (Pickelhaube for the Kaiser).
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, lerp, ease, rnd, noise1 } = root.ENG;
  const D = root.D, INK = D.INK, { ell, poly, fs, line, shade, label } = D;
  const r2 = (i, j = 0) => rnd(i * 13.7 + j * 91.3 + 0.5);
  const TAU = Math.PI * 2;
  const C = { sky1: '#6fb4e6', sky2: '#c9e6f4', sea: '#3f7fa8', seaDark: '#2f6488', pine: '#2f5a3e', pineDark: '#22442e', grass: '#8cbc5c', grassDark: '#6a9a44', soil: '#7a5236', pig: '#f4a6b4', pigDark: '#d97f92', us: '#2f3f6a', uk: '#b8262e' };
  const S = { C };

  // ------------------------------------------------------------------ hats
  const baseHat = D.hat;
  D.hat = function (ctx, hat, t) {
    if (hat === 'kepi') { // US Army forage cap
      ctx.beginPath(); ctx.moveTo(-78, -52); ctx.lineTo(-70, -128); ctx.quadraticCurveTo(0, -140, 66, -122); ctx.lineTo(78, -52); ctx.closePath(); fs(ctx, '#2a3558', INK, 5);
      ctx.beginPath(); ctx.moveTo(-6, -58); ctx.quadraticCurveTo(60, -60, 104, -40); ctx.quadraticCurveTo(60, -30, -6, -46); ctx.closePath(); fs(ctx, '#1a1a20', INK, 4);
      line(ctx, -76, -60, 76, -60, '#c9a227', 4);
      ell(ctx, 0, -92, 12, 9); fs(ctx, '#e8c547', INK, 3);
    } else if (hat === 'admiral') { // fore-and-aft bicorne
      ctx.beginPath(); ctx.moveTo(-130, -60); ctx.quadraticCurveTo(0, -150, 130, -60); ctx.quadraticCurveTo(0, -84, -130, -60); ctx.closePath(); fs(ctx, '#1a1a24', INK, 5);
      line(ctx, -120, -64, 120, -64, '#c9a227', 6);
      ell(ctx, 30, -96, 14, 14); fs(ctx, '#f4f0e6', INK, 3);
    } else if (hat === 'farmer') { // straw hat
      ell(ctx, 0, -60, 130, 24); fs(ctx, '#e3c27a', INK, 5);
      ctx.beginPath(); ctx.moveTo(-64, -62); ctx.quadraticCurveTo(-66, -130, 0, -128); ctx.quadraticCurveTo(66, -130, 64, -62); ctx.closePath(); fs(ctx, '#e8cc88', INK, 5);
      ctx.fillStyle = '#8a3a2a'; ctx.fillRect(-64, -84, 128, 14); ctx.strokeRect(-64, -84, 128, 14);
      for (let k = 0; k < 5; k++) line(ctx, -110 + k * 55, -66, -100 + k * 55, -54, 'rgba(120,80,30,.35)', 3);
    } else if (hat === 'redcoat') { // British shako
      ctx.beginPath(); ctx.moveTo(-66, -56); ctx.lineTo(-58, -150); ctx.lineTo(58, -150); ctx.lineTo(66, -56); ctx.closePath(); fs(ctx, '#1a1a20', INK, 5);
      ell(ctx, 0, -150, 58, 12); fs(ctx, '#2a2a30', INK, 4);
      ctx.beginPath(); ctx.moveTo(-4, -58); ctx.quadraticCurveTo(50, -60, 92, -44); ctx.quadraticCurveTo(50, -34, -4, -48); ctx.closePath(); fs(ctx, '#111', INK, 4);
      ell(ctx, 0, -110, 16, 18); fs(ctx, '#e8c547', INK, 3);
      ell(ctx, 0, -166, 10, 12); fs(ctx, '#f4f0e6', INK, 3);
    } else if (hat === 'pickel') { // Pickelhaube
      ctx.beginPath(); ctx.moveTo(-80, -50); ctx.quadraticCurveTo(-90, -132, 0, -134); ctx.quadraticCurveTo(90, -132, 80, -50); ctx.closePath(); fs(ctx, '#1a1a22', INK, 5);
      poly(ctx, [[-10, -132], [0, -190], [10, -132]]); fs(ctx, '#d8b13a', INK, 4);
      ctx.beginPath(); ctx.moveTo(-20, -100); ctx.lineTo(0, -120); ctx.lineTo(20, -100); ctx.lineTo(0, -76); ctx.closePath(); fs(ctx, '#d8b13a', INK, 3);
      ctx.beginPath(); ctx.moveTo(-6, -56); ctx.quadraticCurveTo(50, -58, 90, -42); ctx.quadraticCurveTo(50, -34, -6, -46); ctx.closePath(); fs(ctx, '#111', INK, 4);
    } else baseHat(ctx, hat, t);
  };

  // ------------------------------------------------------------------ landscape
  const pine = (ctx, x, y, s, k) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = '#5a3a24'; ctx.fillRect(-10, -40, 20, 44);
    for (let i = 0; i < 4; i++) { const w = 90 - i * 18, yy = -40 - i * 60; poly(ctx, [[-w, yy], [0, yy - 110], [w, yy]]); fs(ctx, i % 2 ? C.pine : C.pineDark, INK, 4); }
    ctx.restore();
  };
  S.island = (ctx, o = {}) => {
    const t = o.t || 0, gy = o.ground ?? 1200, hz = gy - (o.sea === false ? 0 : 140);
    D.sky(ctx, o.sky || [C.sky1, C.sky2, '#eef6f6'], -500, -500, 2080, gy + 500);
    if (o.sun !== false) D.sun(ctx, o.sunX ?? 820, o.sunY ?? 260, 66, t, '255,240,190');
    for (let i = 0; i < 3; i++) D.cloud(ctx, ((i * 560 + 200 + t * 9) % 1900) - 400, 220 + i * 110, 0.8);
    // distant snowy peaks (Olympics / Cascades)
    for (const [px, ph, pw] of [[150, 420, 380], [520, 520, 460], [930, 400, 360]]) {
      poly(ctx, [[px - pw, hz], [px, hz - ph], [px + pw, hz]]); fs(ctx, '#8aa0b8', null);
      poly(ctx, [[px - pw * 0.28, hz - ph * 0.72], [px, hz - ph], [px + pw * 0.28, hz - ph * 0.72], [px + pw * 0.1, hz - ph * 0.66], [px - pw * 0.08, hz - ph * 0.7]]); fs(ctx, '#f4f8fb', null);
    }
    if (o.sea !== false) {
      const g = ctx.createLinearGradient(0, hz, 0, gy); g.addColorStop(0, C.sea); g.addColorStop(1, C.seaDark);
      ctx.fillStyle = g; ctx.fillRect(-500, hz, 2080, gy - hz + 4);
      for (let k = 0; k < 14; k++) { const wx = ((k * 170 + t * 30) % 2000) - 460, wy = hz + 20 + (k % 4) * 30; line(ctx, wx, wy, wx + 50, wy, 'rgba(255,255,255,.45)', 4); }
    }
    for (let i = 0; i < 16; i++) pine(ctx, -440 + i * 130 + r2(i) * 40, gy + 6, 0.55 + r2(i, 2) * 0.35, i);
    const g2 = ctx.createLinearGradient(0, gy, 0, 2400); g2.addColorStop(0, C.grass); g2.addColorStop(1, C.grassDark);
    ctx.fillStyle = g2; ctx.fillRect(-500, gy, 2080, 2600);
    for (let k = 0; k < 90; k++) { const q = r2(k, 5), y = gy + 30 + q * q * 1100, x = r2(k, 6) * 2000 - 460; line(ctx, x, y, x + 4, y - 12 - q * 18, 'rgba(60,110,40,.5)', 3); }
  };
  S.garden = (ctx, o = {}) => {
    const t = o.t || 0, y0 = o.y ?? 1400, rows = o.rows ?? 4, eaten = o.eaten || 0;
    for (let r = 0; r < rows; r++) {
      const y = y0 + r * 120, w = 1500;
      ctx.beginPath(); ctx.ellipse(540, y, w / 2, 34, 0, 0, TAU); fs(ctx, C.soil, INK, 4);
      for (let k = 0; k < 7; k++) {
        const x = 90 + k * 150 + (r % 2) * 70, gone = r2(k, r) < eaten;
        if (gone) { ell(ctx, x, y + 4, 26, 12); ctx.fillStyle = '#5a3a24'; ctx.fill(); continue; }
        for (const a of [-0.6, 0, 0.6]) { ctx.save(); ctx.translate(x, y - 6); ctx.rotate(a + Math.sin(t * 2 + k) * 0.05); ell(ctx, 0, -34, 16, 30); fs(ctx, '#5f9a3a', INK, 3); ctx.restore(); }
        ell(ctx, x + 26, y + 10, 18, 13); fs(ctx, '#c9a36a', INK, 3);
      }
    }
    if (o.fence !== false) { // split-rail fence behind the garden
      const fy = y0 - 90;
      for (let x = -460; x < 1600; x += 160) { line(ctx, x, fy + 30, x, fy - 70, '#6e4a2a', 12); }
      line(ctx, -460, fy - 50, 1600, fy - 40, '#8a5a32', 12); line(ctx, -460, fy - 10, 1600, fy, '#8a5a32', 12);
    }
  };

  // ------------------------------------------------------------------ pig
  S.pig = (ctx, o) => {
    const t = o.t || 0, s = o.s || 1, seed = o.seed || 0, ex = o.expr || 'neutral', gh = o.ghost || 0;
    const run = o.run || 0, ph = t * (6 + run * 10) + seed;
    ctx.save(); ctx.translate(o.x, o.y); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    const lift = (o.jump || 0) / s + gh * (80 + Math.sin(t * 3) * 14);
    if (o.shadow !== false) { ctx.fillStyle = `rgba(20,40,20,${0.25 * (1 - gh * 0.7)})`; ell(ctx, 0, 4, 120 / (1 + lift / 300), 16); ctx.fill(); }
    ctx.translate(0, -lift);
    if (o.flip) ctx.scale(-1, 1);
    if (o.squash && o.squash !== 1) ctx.scale(1 / Math.sqrt(o.squash), o.squash);
    if (gh) ctx.globalAlpha = 1 - gh * 0.12;
    const body = gh ? '#f6e4ee' : C.pig, dark = gh ? '#dcbccc' : C.pigDark; // ghost: pale pink, still readable on bright backgrounds
    // wings (ghost)
    if (gh > 0.05) for (const sd of [-1, 1]) { ctx.save(); ctx.translate(-10, -150); ctx.rotate(sd * (0.5 + Math.sin(t * 9) * 0.25)); ell(ctx, sd * 60, -30, 60, 28, sd * 0.4); fs(ctx, '#ffffff', INK, 4); ctx.restore(); }
    // legs
    const legs = (front) => { for (const [lx, d] of front ? [[50, 0], [-60, 1]] : [[70, 1], [-40, 0]]) { const sw = run ? Math.sin(ph + d * Math.PI) * 16 : 0; ctx.beginPath(); ctx.roundRect(lx - 14 + sw, -60, 28, 60, 10); fs(ctx, front ? body : dark, INK, 4); ell(ctx, lx + sw, -4, 15, 7); ctx.fillStyle = '#5a3a3a'; ctx.fill(); } };
    legs(false);
    const bob = run ? -Math.abs(Math.sin(ph)) * 12 : Math.sin(t * 2.5 + seed) * 2;
    ctx.translate(0, bob);
    // tail
    ctx.beginPath(); for (let k = 0; k <= 20; k++) { const a = k * 0.6, rr = 6 + k * 0.6; ctx.lineTo(-118 - Math.cos(a) * rr, -110 + Math.sin(a) * rr - k * 0.6); } ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke();
    // body
    ell(ctx, 0, -110, 125, 78); fs(ctx, body, INK, 6);
    ell(ctx, -20, -140, 70, 26); ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.fill();
    legs(true);
    // head
    ctx.save(); ctx.translate(108, -140); ctx.rotate((o.tilt || 0) + (o.chew ? Math.sin(t * 16) * 0.05 : 0));
    for (const ex2 of [[-30, -58, -0.4], [18, -64, 0.3]]) { ctx.save(); ctx.translate(ex2[0], ex2[1]); ctx.rotate(ex2[2]); poly(ctx, [[-20, 10], [0, -34], [22, 10]]); fs(ctx, dark, INK, 4); ctx.restore(); }
    ell(ctx, 0, 0, 72, 64); fs(ctx, body, INK, 6);
    // eyes
    const es = o.eyeScale || (ex === 'shock' ? 1.5 : 1), blink = ((t + seed) % 3.4) < 0.1 && !['happy', 'angel', 'shock'].includes(ex);
    for (const [exx, sz] of [[-6, 1], [34, 0.85]]) {
      const er = 17 * sz * es;
      ctx.save(); ctx.translate(exx, -20 - (es - 1) * 8);
      if (blink || ex === 'happy' || ex === 'angel') { ctx.beginPath(); ctx.moveTo(-er, 4); ctx.quadraticCurveTo(0, -er, er, 4); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke(); }
      else {
        ell(ctx, 0, 0, er, er * 1.1); fs(ctx, '#fff', INK, 4);
        const pr = ex === 'shock' ? 4 : 8 * sz, lx = (o.look ?? 0.5) * er * 0.4;
        ell(ctx, lx, 2, pr, pr * 1.1); ctx.fillStyle = INK; ctx.fill(); ell(ctx, lx - 2, -2, 2.5, 2.5); ctx.fillStyle = '#fff'; ctx.fill();
        if (ex === 'smug' || ex === 'munch') { ctx.beginPath(); ctx.ellipse(0, 0, er + 2, er * 1.1 + 2, 0, Math.PI, 0); ctx.closePath(); fs(ctx, dark, INK, 4); }
      }
      ctx.restore();
    }
    // snout
    const ch = o.chew ? Math.abs(Math.sin(t * 16)) : 0;
    ell(ctx, 58, 18 + ch * 4, 30, 24); fs(ctx, dark, INK, 5);
    for (const nx of [48, 68]) { ell(ctx, nx, 18 + ch * 4, 5, 8); ctx.fillStyle = '#7a3a4a'; ctx.fill(); }
    // mouth
    ctx.beginPath();
    if (ex === 'shock') { ell(ctx, 18, 48, 12, 14); fs(ctx, '#7a2a3a', INK, 4); }
    else if (ex === 'munch' || o.chew) { ctx.moveTo(-6, 44); ctx.quadraticCurveTo(14, 52 + ch * 8, 34, 44); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke(); if (o.food !== false) { ell(ctx, 22, 50 + ch * 6, 14, 10); fs(ctx, '#c9a36a', INK, 3); } }
    else { ctx.moveTo(-8, 42); ctx.quadraticCurveTo(14, 58, 34, 40); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke(); }
    if (gh > 0.05) { ctx.beginPath(); ctx.ellipse(6, -96, 50, 14, 0, 0, TAU); ctx.lineWidth = 9; ctx.strokeStyle = '#f2c94c'; ctx.stroke(); }
    ctx.restore();
    ctx.restore();
  };
  /** framing helper for S.pig */
  S.focus = (o, part = 'body') => { const s = o.s || 1, d = o.flip ? -1 : 1; return part === 'head' ? [o.x + d * 108 * s, o.y - 140 * s] : [o.x + d * 20 * s, o.y - 110 * s]; };

  // ------------------------------------------------------------------ military
  S.tent = (ctx, x, y, s = 1) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    poly(ctx, [[-150, 0], [0, -180], [150, 0]]); fs(ctx, '#e8e0c8', INK, 6);
    poly(ctx, [[-30, 0], [0, -150], [30, 0]]); fs(ctx, '#5a4a3a', INK, 4);
    line(ctx, 0, -180, 0, -230, INK, 6);
    ctx.restore();
  };
  S.cannon = (ctx, x, y, s = 1, o = {}) => {
    const t = o.t || 0;
    ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip ? -1 : 1), s);
    poly(ctx, [[-120, -30], [60, -40], [40, 0], [-120, 0]]); fs(ctx, '#6e4a2a', INK, 5);
    ctx.save(); ctx.translate(-10, -60); ctx.rotate(-0.12 + (o.recoil ? -Math.abs(Math.sin(t * 30)) * 0.03 : 0));
    ctx.beginPath(); ctx.roundRect(-70, -24, 220, 48, 22); fs(ctx, '#2c3133', INK, 5); ell(ctx, 150, 0, 12, 22); fs(ctx, '#111', INK, 4);
    ctx.restore();
    ctx.save(); ctx.translate(-10, -10); ell(ctx, 0, 0, 56, 56); fs(ctx, '#8a5a32', INK, 6);
    for (let k = 0; k < 8; k++) { const a = k * TAU / 8; line(ctx, 0, 0, Math.cos(a) * 52, Math.sin(a) * 52, INK, 5); }
    ctx.restore();
    ctx.restore();
  };
  S.ship = (ctx, x, y, s = 1, o = {}) => {
    const t = o.t || 0, bob = Math.sin(t * 1.5 + x * 0.01) * 6, roll = Math.sin(t * 1.2 + x * 0.02) * 0.02;
    ctx.save(); ctx.translate(x, y + bob); ctx.rotate(roll); ctx.scale(s * (o.flip ? -1 : 1), s);
    // hull
    ctx.beginPath(); ctx.moveTo(-300, -80); ctx.lineTo(300, -80); ctx.quadraticCurveTo(290, 0, 230, 20); ctx.lineTo(-240, 20); ctx.quadraticCurveTo(-300, -10, -300, -80); ctx.closePath(); fs(ctx, '#1f1f26', INK, 6);
    ctx.fillStyle = '#e8e0c8'; ctx.fillRect(-290, -66, 580, 20);
    for (let k = 0; k < 10; k++) { ctx.beginPath(); ctx.rect(-260 + k * 54, -64, 24, 16); fs(ctx, '#1a1a20', null); }
    // funnel (steam frigate) + masts with sails
    ctx.beginPath(); ctx.rect(-30, -170, 40, 90); fs(ctx, '#2a2a30', INK, 4);
    if (o.smoke !== false) for (let k = 0; k < 4; k++) { const q = (t * 0.6 + k / 4) % 1; ell(ctx, -10 - q * 120, -190 - q * 110, 20 + q * 30, 16 + q * 24); fs(ctx, `rgba(120,120,128,${0.7 * (1 - q)})`, null); }
    for (const mx of [-180, 130]) {
      line(ctx, mx, -80, mx, -460, '#5a3a24', 10);
      for (const [yy, ww] of [[-430, 110], [-330, 140], [-220, 160]]) { ctx.beginPath(); ctx.moveTo(mx - ww / 2, yy); ctx.quadraticCurveTo(mx, yy + 30, mx + ww / 2, yy); ctx.lineTo(mx + ww / 2 - 6, yy + 80); ctx.quadraticCurveTo(mx, yy + 100, mx - ww / 2 + 6, yy + 80); ctx.closePath(); fs(ctx, '#f4f0e6', INK, 4); }
    }
    // ensign at the stern
    line(ctx, -290, -80, -310, -200, INK, 5);
    ctx.beginPath(); ctx.rect(-390, -200, 80, 50); fs(ctx, '#b8262e', INK, 3);
    ctx.fillStyle = '#1f2f6a'; ctx.fillRect(-390, -200, 36, 24); line(ctx, -390, -200, -354, -176, '#fff', 3); line(ctx, -354, -200, -390, -176, '#fff', 3);
    ctx.restore();
  };
  S.flag = (ctx, x, y, s = 1, kind = 'us', t = 0) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    line(ctx, 0, 0, 0, -320, INK, 8);
    ctx.save(); ctx.translate(0, -320);
    const wv = (k) => Math.sin(t * 5 - k * 1.3) * 8;
    ctx.beginPath(); ctx.moveTo(0, 0); for (let k = 0; k <= 4; k++) ctx.lineTo(k * 45, wv(k)); for (let k = 4; k >= 0; k--) ctx.lineTo(k * 45, 120 + wv(k)); ctx.closePath();
    if (kind === 'us') { fs(ctx, '#f4f0e6', INK, 4); ctx.save(); ctx.clip(); for (let k = 0; k < 7; k++) { ctx.fillStyle = '#c8243c'; ctx.fillRect(0, k * 18 + 8, 200, 9); } ctx.fillStyle = '#1f2f6a'; ctx.fillRect(0, 0, 80, 62); ctx.restore(); }
    else { fs(ctx, '#1f2f6a', INK, 4); ctx.save(); ctx.clip(); line(ctx, 0, 0, 180, 120, '#fff', 22); line(ctx, 180, 0, 0, 120, '#fff', 22); line(ctx, 0, 0, 180, 120, '#c8243c', 8); line(ctx, 180, 0, 0, 120, '#c8243c', 8); ctx.fillStyle = '#fff'; ctx.fillRect(70, 0, 40, 130); ctx.fillRect(0, 44, 190, 34); ctx.fillStyle = '#c8243c'; ctx.fillRect(80, 0, 20, 130); ctx.fillRect(0, 52, 190, 18); ctx.restore(); }
    ctx.restore(); ctx.restore();
  };

  // ------------------------------------------------------------------ map + desk
  S.map = (ctx, o = {}) => {
    const t = o.t || 0;
    ctx.fillStyle = '#e9dcb8'; ctx.fillRect(-500, -500, 2080, 3000);
    ctx.fillStyle = '#9cc3d8'; ctx.fillRect(-500, 300, 2080, 1400);
    const blob = (pts, col) => { ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); fs(ctx, col, INK, 5); };
    blob([[-500, 300], [260, 300], [180, 700], [60, 1100], [-60, 1500], [-500, 1700]], '#cbd8a0'); // Vancouver Island (left)
    blob([[1580, 300], [800, 300], [880, 700], [960, 1200], [1000, 1700], [1580, 1700]], '#cbd8a0'); // mainland (right)
    blob([[460, 820], [600, 760], [700, 860], [660, 1020], [520, 1060], [430, 960]], o.hl ? '#f2c94c' : '#d9e2b0'); // San Juan Island
    blob([[720, 640], [800, 620], [820, 720], [740, 740]], '#d9e2b0'); blob([[700, 1120], [790, 1100], [800, 1190], [710, 1200]], '#d9e2b0');
    label(ctx, 'SAN JUAN', 565, 1105, { size: 34, color: '#1c1a20', stroke: false });
    const dash = (pts, col, a) => { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.setLineDash([22, 16]); ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.lineWidth = 9; ctx.strokeStyle = col; ctx.stroke(); ctx.restore(); };
    dash([[380, 300], [360, 700], [340, 1100], [300, 1700]], C.uk, o.ukLine ?? 1);   // Haro Strait (US claim)
    dash([[760, 300], [740, 760], [780, 1100], [840, 1700]], C.us, o.usLine ?? 1);   // Rosario Strait (UK claim)
    if (o.question) label(ctx, '?', 720, 700, { size: 130, color: '#d8333a', scale: o.question });
  };
  S.desk = (ctx, x, y, s = 1, o = {}) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.beginPath(); ctx.rect(-320, -40, 640, 60); fs(ctx, '#6e4a2a', INK, 6);
    ctx.beginPath(); ctx.rect(-300, 20, 600, 220); fs(ctx, '#5a3a22', INK, 6);
    ctx.save(); ctx.translate(60, -60); ctx.rotate(-0.05);
    ctx.beginPath(); ctx.rect(-130, -60, 260, 120); fs(ctx, '#f4ead2', INK, 4);
    for (let k = 0; k < 4; k++) line(ctx, -100, -34 + k * 20, 100 - (k === 3 ? 80 : 0), -34 + k * 20, 'rgba(60,40,20,.4)', 5);
    if (o.seal) { ell(ctx, 80, 30, 26 * o.seal, 26 * o.seal); fs(ctx, '#b3262e', INK, 4); }
    ctx.restore();
    ctx.restore();
  };

  D.sanjuan = S;
})(typeof window !== 'undefined' ? window : globalThis);
