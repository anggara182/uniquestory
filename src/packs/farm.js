/* =========================================================================
 * packs/farm.js — 1920s Iowa farm + "68 years of hiccups" pack (D.farm)
 *   F.land        sky, rolling corn field, red barn, windmill, fence; o.ground, o.barn, o.scroll
 *   F.sty         pigsty pen (fence + mud)
 *   F.pig         heavy cartoon hog co-star: o: x,y(feet) s t flip expr lift(0..1 raised) jump
 *                 expr: neutral smug shock happy
 *   F.hic(t, n)   hiccup helper → { jump, squash, shake, tilt, k } pose offsets; n = hiccups/min
 *   F.hik(ctx, x, y, t, n, o)  little "hik!" bubble synced to the same beat
 *   F.counter     odometer counter (o.value, o.label)
 *   F.office      1920s doctor's office (cabinet, chart, window); F.stetho prop
 *   F.mailbag     mail sack spilling letters (o.n, o.t)
 *   F.remedy      remedy icons: 'bag' | 'water' | 'sugar' | 'upside' | 'scare'
 *   F.portrait    framed family portrait (two parents + eight kids)
 *   F.cert        generic world-record certificate
 *   F.calendar    tear-off calendar (o.year)
 *   F.studio      1980s TV studio (lights, desk, ON AIR)
 * Hats: 'farmcap' (1920s flat cap), 'strawfarm' (straw farm hat).
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, lerp, ease, rnd, noise1 } = root.ENG;
  const D = root.D, INK = D.INK, { ell, poly, fs, line, shade, label } = D;
  const r2 = (i, j = 0) => rnd(i * 13.7 + j * 91.3 + 0.5);
  const F = {};

  // ------------------------------------------------------------------ hats
  const baseHat = D.hat;
  D.hat = function (ctx, hat, t) {
    if (hat === 'farmcap') {
      ctx.beginPath(); ctx.moveTo(-82, -58); ctx.quadraticCurveTo(-92, -128, 6, -130); ctx.quadraticCurveTo(98, -126, 86, -66); ctx.closePath(); fs(ctx, '#7a6a52', INK, 5);
      ctx.beginPath(); ctx.moveTo(30, -66); ctx.quadraticCurveTo(100, -68, 128, -50); ctx.quadraticCurveTo(80, -40, 26, -52); ctx.closePath(); fs(ctx, '#5f513e', INK, 5);
      line(ctx, -40, -120, 20, -70, 'rgba(0,0,0,.18)', 4); ell(ctx, 6, -126, 8, 5); fs(ctx, '#5f513e', INK, 3);
    } else if (hat === 'strawfarm') {
      ell(ctx, 0, -60, 136, 26); fs(ctx, '#e8c76a', INK, 5);
      ctx.beginPath(); ctx.moveTo(-64, -62); ctx.quadraticCurveTo(-66, -136, 0, -134); ctx.quadraticCurveTo(66, -136, 64, -62); ctx.closePath(); fs(ctx, '#f0d27a', INK, 5);
      ctx.fillStyle = '#b8452f'; ctx.fillRect(-64, -82, 128, 16); ctx.strokeRect(-64, -82, 128, 16);
      for (let k = -4; k <= 4; k++) line(ctx, k * 26, -54, k * 30, -66, 'rgba(120,80,20,.35)', 3);
    } else baseHat(ctx, hat, t);
  };

  // ------------------------------------------------------------------ hiccup
  /** pose offsets for a hiccup beat: n hiccups per minute; k = 0..1 spike */
  F.hic = (t, n = 40, amp = 1) => {
    const per = 60 / n, ph = (t % per) / per, k = Math.max(0, 1 - ph / 0.12) * (ph < 0.12 ? 1 : 0);
    const kk = ph < 0.12 ? Math.sin((ph / 0.12) * Math.PI) : 0;
    return { jump: kk * 38 * amp, squash: 1 + kk * 0.1 * amp, tilt: -kk * 0.08 * amp, eyeScale: 1 + kk * 0.35 * amp, k: kk, beat: Math.floor(t / per) };
  };
  F.hik = (ctx, x, y, t, n = 40, o = {}) => {
    const per = 60 / n, ph = (t % per) / per;
    if (ph > 0.45) return;
    const q = ph / 0.45, s = (o.s || 1) * ease.outBack(clamp(q * 3));
    const side = Math.floor(t / per) % 2 ? 1 : -1;
    ctx.save(); ctx.translate(x + side * 40 * (o.s || 1), y - q * 60 * (o.s || 1)); ctx.scale(s, s); ctx.globalAlpha = 1 - clamp((q - 0.6) / 0.4);
    ctx.beginPath(); ctx.roundRect(-78, -40, 156, 80, 34); fs(ctx, '#ffffff', INK, 6);
    poly(ctx, [[-20 * side, 34], [-44 * side, 64], [4 * side, 38]]); fs(ctx, '#ffffff', INK, 6);
    ctx.fillStyle = '#ffffff'; ctx.fillRect(-26, 28, 40, 12);
    label(ctx, o.text || 'HIK!', 0, 3, { size: 46, color: '#e0303a', stroke: false });
    ctx.restore();
  };

  // ------------------------------------------------------------------ landscape
  const barn = (ctx, x, y, s) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    poly(ctx, [[-230, 0], [-230, -260], [-150, -380], [150, -380], [230, -260], [230, 0]]); fs(ctx, '#b8332e', INK, 7);
    poly(ctx, [[-250, -255], [-160, -400], [160, -400], [250, -255], [230, -250], [150, -375], [-150, -375], [-230, -250]]); fs(ctx, '#5a3a2a', INK, 6);
    ctx.beginPath(); ctx.rect(-90, -200, 180, 200); fs(ctx, '#8a2622', INK, 6);
    line(ctx, -90, -200, 90, 0, '#f4ead8', 10); line(ctx, 90, -200, -90, 0, '#f4ead8', 10); ctx.strokeStyle = '#f4ead8'; ctx.lineWidth = 10; ctx.strokeRect(-90, -200, 180, 200);
    ctx.beginPath(); ctx.rect(-40, -330, 80, 70); fs(ctx, '#2a1e1a', INK, 5); line(ctx, -40, -295, 40, -295, '#f4ead8', 6);
    ctx.restore();
  };
  const windmill = (ctx, x, y, s, t) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    for (const d of [-1, 1]) line(ctx, d * 46, 0, d * 8, -340, INK, 8);
    for (let k = 1; k < 5; k++) line(ctx, -46 + k * 9, -k * 68, 46 - k * 9, -k * 68, INK, 5);
    ctx.translate(0, -360); ctx.rotate(t * 1.1);
    for (let k = 0; k < 12; k++) { ctx.rotate(Math.PI / 6); poly(ctx, [[8, -9], [80, -16], [80, 16], [8, 9]]); fs(ctx, k % 2 ? '#d8d8d2' : '#b8bcc0', INK, 3); }
    ell(ctx, 0, 0, 14, 14); fs(ctx, '#888', INK, 4);
    ctx.restore();
  };
  F.land = (ctx, o = {}) => {
    const t = o.t || 0, gy = o.ground ?? 1250, sc = o.scroll || 0;
    D.sky(ctx, o.sky || ['#5aa8e6', '#a8d6f4', '#f4ead0'], -500, -500, 2080, gy + 500);
    if (o.sun !== false) D.sun(ctx, o.sunX ?? 840, o.sunY ?? 300, 70, t, '255,236,170');
    for (let i = 0; i < 3; i++) D.cloud(ctx, ((i * 560 + 160 + t * 9 - sc * 0.1) % 1900) - 400, 230 + i * 120, 0.8);
    // rolling hills of corn
    ctx.fillStyle = '#8fb85a'; ctx.beginPath(); ctx.moveTo(-500, gy - 120);
    for (let x = -500; x <= 1580; x += 40) ctx.lineTo(x, gy - 150 - Math.sin((x + sc * 0.3) * 0.004) * 40); ctx.lineTo(1580, gy); ctx.lineTo(-500, gy); ctx.fill();
    if (o.barn !== false) barn(ctx, (o.barnX ?? 820) - sc * 0.4, gy - 20, o.barnS ?? 0.9);
    if (o.windmill !== false) windmill(ctx, (o.millX ?? 170) - sc * 0.4, gy - 40, 0.55, t);
    const g = ctx.createLinearGradient(0, gy, 0, 2400); g.addColorStop(0, '#c8a96a'); g.addColorStop(1, '#8e6e42');
    ctx.fillStyle = g; ctx.fillRect(-500, gy, 2080, 2600);
    // corn rows in the middle ground
    for (let i = 0; i < 40; i++) {
      const x = ((i * 60 - sc * 0.6) % 2100 + 2100) % 2100 - 500, h = 120 + r2(i, 1) * 40, sw = Math.sin(t * 2 + i) * 6;
      if (x > (o.barnX ?? 820) - 280 && x < (o.barnX ?? 820) + 280 && o.barn !== false) continue;
      line(ctx, x, gy, x + sw, gy - h, '#5d8a3a', 7);
      for (let k = 0; k < 3; k++) { ctx.save(); ctx.translate(x + sw * (k / 3), gy - h * (0.3 + k * 0.22)); ctx.rotate((k % 2 ? 1 : -1) * 0.7); ell(ctx, 18, 0, 22, 6); fs(ctx, '#6fa04a', null); ctx.restore(); }
      ell(ctx, x + sw, gy - h - 6, 7, 16); fs(ctx, '#e8c547', INK, 2);
    }
    if (o.fence !== false) { const fy = gy + 30; line(ctx, -500, fy - 26, 1580, fy - 26, '#7a5a3a', 5); line(ctx, -500, fy - 10, 1580, fy - 10, '#7a5a3a', 5); for (let x = -500 - (sc * 0.6 % 100); x < 1600; x += 100) line(ctx, x, fy + 6, x, fy - 44, '#5a3d28', 9); }
  };
  F.sty = (ctx, x, y, w = 520, o = {}) => {
    ell(ctx, x, y + 10, w / 2 + 40, 60); fs(ctx, '#7a5a3a', null);
    ell(ctx, x - 80, y + 14, 120, 28); ctx.fillStyle = 'rgba(70,45,30,.6)'; ctx.fill();
    for (const yy of [-90, -50]) line(ctx, x - w / 2, y + yy, x + w / 2, y + yy, '#8a6a42', 10);
    for (let k = 0; k <= 4; k++) line(ctx, x - w / 2 + k * w / 4, y + 20, x - w / 2 + k * w / 4, y - 110, '#5a3d28', 12);
  };

  // ------------------------------------------------------------------ pig
  F.pig = (ctx, o) => {
    const t = o.t || 0, s = o.s || 1, ex = o.expr || 'neutral', lift = o.lift || 0;
    ctx.save(); ctx.translate(o.x, o.y); ctx.scale(s * (o.flip ? -1 : 1), s); ctx.lineJoin = 'round';
    if (!lift) { ctx.fillStyle = 'rgba(40,30,20,.22)'; ell(ctx, 0, 4, 190, 22); ctx.fill(); }
    ctx.translate(0, -(o.jump || 0));
    const bob = lift ? Math.sin(t * 10) * 4 : Math.sin(t * 2.2) * 3;
    ctx.translate(0, bob);
    // legs (dangle when lifted)
    for (const [lx, d] of [[-110, 0], [-60, 1], [70, 0], [120, 1]]) {
      const sw = lift ? Math.sin(t * 14 + d * 2) * 18 : 0;
      ctx.beginPath(); ctx.roundRect(lx - 18 + sw, -70, 36, 70, 10); fs(ctx, d ? '#e89aa6' : '#f2b0ba', INK, 5);
      ell(ctx, lx + sw, -2, 20, 8); fs(ctx, '#7a4a52', INK, 4);
    }
    // body
    ell(ctx, 0, -150, 210, 120); const g = ctx.createRadialGradient(-60, -200, 20, 0, -150, 230); g.addColorStop(0, '#ffd0d8'); g.addColorStop(1, '#ec9aaa'); fs(ctx, g, INK, 7);
    ctx.beginPath(); ctx.moveTo(-205, -160); ctx.quadraticCurveTo(-250, -200, -230, -230); ctx.quadraticCurveTo(-210, -200, -232, -180); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke(); // tail
    // head
    ctx.save(); ctx.translate(170, -200);
    for (const ex2 of [-1, 1]) { poly(ctx, [[ex2 * 30 - 10, -66], [ex2 * 60, -120], [ex2 * 66, -56]]); fs(ctx, '#ec9aaa', INK, 5); }
    ell(ctx, 0, 0, 92, 82); fs(ctx, '#f6b6c2', INK, 6);
    ell(ctx, 52, 22, 40, 30); fs(ctx, '#ec8fa0', INK, 5); ell(ctx, 40, 22, 7, 10); fs(ctx, '#7a3a48', null); ell(ctx, 64, 22, 7, 10); fs(ctx, '#7a3a48', null);
    const es = ex === 'shock' ? 1.45 : 1;
    for (const [x0, y0] of [[-10, -26], [32, -32]]) {
      if (ex === 'happy') { ctx.beginPath(); ctx.moveTo(x0 - 12, y0 + 4); ctx.quadraticCurveTo(x0, y0 - 12, x0 + 12, y0 + 4); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke(); continue; }
      ell(ctx, x0, y0, 15 * es, 17 * es); fs(ctx, '#fff', INK, 5);
      ell(ctx, x0 + 3, y0 + 2, ex === 'shock' ? 4 : 7, ex === 'shock' ? 4 : 8); ctx.fillStyle = INK; ctx.fill();
      if (ex === 'smug') { ctx.beginPath(); ctx.ellipse(x0, y0, 17, 19, 0, Math.PI, 0); ctx.closePath(); fs(ctx, '#ec9aaa', INK, 5); }
    }
    if (ex === 'shock') { ell(ctx, 10, 58, 16, 20); fs(ctx, '#7a2a38', INK, 5); }
    else { ctx.beginPath(); ctx.moveTo(-14, 54); ctx.quadraticCurveTo(14, ex === 'smug' ? 66 : 70, 40, 52); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke(); }
    ctx.restore();
    ctx.restore();
  };

  // ------------------------------------------------------------------ props
  F.counter = (ctx, x, y, s = 1, o = {}) => {
    const v = Math.max(0, Math.floor(o.value || 0)), txt = v.toLocaleString('id-ID').padStart(o.pad || 11, ' ');
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const n = txt.length, cw = 62, w = n * cw + 40;
    ctx.beginPath(); ctx.roundRect(-w / 2, -70, w, 140, 20); fs(ctx, '#2a2d34', INK, 7);
    for (let i = 0; i < n; i++) {
      const cx = -w / 2 + 20 + i * cw + cw / 2, ch = txt[i];
      if (ch === '.' || ch === ' ') { if (ch === '.') { ell(ctx, cx, 40, 7, 7); fs(ctx, '#ffd23f', null); } continue; }
      ctx.beginPath(); ctx.roundRect(cx - 26, -50, 52, 100, 8); fs(ctx, '#f4f0e6', INK, 4);
      label(ctx, ch, cx, 4, { size: 74, color: '#1c1a20', stroke: false });
    }
    if (o.label) label(ctx, o.label, 0, -112, { size: 52, color: o.labelColor || '#ffffff' });
    ctx.restore();
  };
  F.office = (ctx, o = {}) => {
    const fy = o.floor ?? 1300;
    ctx.fillStyle = '#d8e0d0'; ctx.fillRect(-500, -500, 2080, fy + 500);
    ctx.fillStyle = '#b8c4b0'; ctx.fillRect(-500, fy - 360, 2080, 360); line(ctx, -500, fy - 360, 1580, fy - 360, '#8a9a84', 8);
    ctx.beginPath(); ctx.rect(560, fy - 960, 360, 420); fs(ctx, '#bfe0f0', INK, 8); line(ctx, 740, fy - 960, 740, fy - 540, INK, 6); line(ctx, 560, fy - 750, 920, fy - 750, INK, 6);
    ctx.beginPath(); ctx.rect(60, fy - 820, 300, 560); fs(ctx, '#f4f4ee', INK, 6); // cabinet
    for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.rect(84, fy - 800 + k * 130, 252, 110); fs(ctx, 'rgba(180,220,240,.5)', INK, 4); for (let b = 0; b < 4; b++) { ctx.beginPath(); ctx.rect(104 + b * 54, fy - 770 + k * 130, 30, 70); fs(ctx, ['#e8c547', '#b8452f', '#3f7fc4', '#7ab85a'][b], INK, 3); } }
    ctx.beginPath(); ctx.rect(430, fy - 1000, 100, 150); fs(ctx, '#fffdf4', INK, 4); label(ctx, 'E', 480, fy - 960, { size: 40, color: '#1c1a20', stroke: false }); label(ctx, 'FP', 480, fy - 915, { size: 26, color: '#1c1a20', stroke: false });
    const g = ctx.createLinearGradient(0, fy, 0, 2400); g.addColorStop(0, '#a88a64'); g.addColorStop(1, '#6e5438'); ctx.fillStyle = g; ctx.fillRect(-500, fy, 2080, 2600);
    for (let k = -10; k < 12; k++) line(ctx, 540 + k * 50, fy, 540 + k * 240, 2400, 'rgba(40,25,10,.3)', 4);
    line(ctx, -500, fy, 1580, fy, INK, 6);
  };
  F.stetho = (ctx, x, y, s = 1, rot = 0) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    ctx.beginPath(); ctx.moveTo(-60, -120); ctx.quadraticCurveTo(-70, 20, 0, 40); ctx.quadraticCurveTo(70, 20, 60, -120); ctx.lineWidth = 16; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 9; ctx.strokeStyle = '#3a3a44'; ctx.stroke();
    line(ctx, 0, 40, 0, 140, INK, 16); line(ctx, 0, 40, 0, 140, '#3a3a44', 9);
    ell(ctx, 0, 160, 34, 34); fs(ctx, '#c8ccd2', INK, 6); ell(ctx, 0, 160, 18, 18); fs(ctx, '#e8eaee', null);
    for (const d of [-1, 1]) { ell(ctx, d * 60, -126, 12, 12); fs(ctx, '#222', INK, 4); }
    ctx.restore();
  };
  F.letter = (ctx, x, y, s = 1, rot = 0, i = 0) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    ctx.beginPath(); ctx.rect(-70, -46, 140, 92); fs(ctx, ['#f4ead8', '#ffffff', '#f2e6c8'][i % 3], INK, 4);
    poly(ctx, [[-70, -46], [0, 8], [70, -46]], false); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke();
    ctx.beginPath(); ctx.rect(36, -38, 24, 28); fs(ctx, '#b8452f', INK, 2);
    ctx.restore();
  };
  F.mailbag = (ctx, x, y, s = 1, o = {}) => {
    const t = o.t || 0, n = o.n ?? 12;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.beginPath(); ctx.moveTo(-150, 0); ctx.quadraticCurveTo(-190, -200, -90, -280); ctx.lineTo(90, -280); ctx.quadraticCurveTo(190, -200, 150, 0); ctx.closePath(); fs(ctx, '#a88a5a', INK, 7);
    label(ctx, 'SURAT', 0, -130, { size: 48, color: '#5a3d22', stroke: false });
    ctx.beginPath(); ctx.ellipse(0, -280, 100, 26, 0, 0, Math.PI * 2); fs(ctx, '#8a6e44', INK, 6);
    for (let k = 0; k < n; k++) {
      const q = (t * 0.9 + k / n) % 1, a = -Math.PI / 2 + (r2(k, 2) - 0.5) * 2.2;
      F.letter(ctx, Math.cos(a) * q * 520, -290 + Math.sin(a) * q * 360 + q * q * 260, 0.9, q * 6 + k, k);
    }
    ctx.restore();
  };
  F.remedy = (ctx, kind, x, y, s = 1, o = {}) => {
    const t = o.t || 0;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ell(ctx, 0, 0, 130, 130); fs(ctx, '#ffffff', INK, 7);
    if (kind === 'bag') { const k = 1 + Math.sin(t * 4) * 0.12; ctx.save(); ctx.scale(k, k); poly(ctx, [[-60, 70], [60, 70], [48, -60], [-48, -60]]); fs(ctx, '#c8a46a', INK, 5); poly(ctx, [[-48, -60], [-30, -80], [30, -80], [48, -60]]); fs(ctx, '#b08a52', INK, 4); ctx.restore(); }
    else if (kind === 'water') { poly(ctx, [[-50, -70], [50, -70], [38, 70], [-38, 70]]); fs(ctx, 'rgba(200,230,250,.7)', INK, 5); ctx.save(); ctx.beginPath(); ctx.rect(-50, -20, 100, 100); ctx.clip(); poly(ctx, [[-46, -20 + Math.sin(t * 5) * 4], [46, -20 - Math.sin(t * 5) * 4], [38, 70], [-38, 70]]); fs(ctx, '#7ac0e8', null); ctx.restore(); }
    else if (kind === 'sugar') { ctx.save(); ctx.rotate(-0.5); ctx.beginPath(); ctx.roundRect(-90, -10, 120, 20, 10); fs(ctx, '#c8ccd2', INK, 4); ell(ctx, 50, 0, 42, 28); fs(ctx, '#c8ccd2', INK, 5); ctx.restore(); for (let k = 0; k < 6; k++) { ctx.fillStyle = '#ffffff'; ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.beginPath(); ctx.rect(20 + (k % 3) * 16, -46 + Math.floor(k / 3) * 14, 14, 14); ctx.fill(); ctx.stroke(); } }
    else if (kind === 'upside') { ctx.save(); ctx.rotate(Math.PI + Math.sin(t * 3) * 0.15); D.char(ctx, { x: 0, y: 70, s: 0.36, t, robe: '#6a7a4a', hat: 'farmcap', expr: 'dizzy', noLegs: false, shadow: false }); ctx.restore(); }
    else if (kind === 'scare') { label(ctx, 'BOO!', 0, 4, { size: 64, color: '#e0303a' }); }
    ctx.restore();
  };
  F.portrait = (ctx, x, y, s = 1, o = {}) => {
    const t = o.t || 0;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.beginPath(); ctx.rect(-400, -300, 800, 560); fs(ctx, '#8a5a32', INK, 8);
    ctx.beginPath(); ctx.rect(-360, -260, 720, 480); fs(ctx, '#e8dcc0', INK, 5);
    ctx.save(); ctx.beginPath(); ctx.rect(-360, -260, 720, 480); ctx.clip();
    const kids = o.kids ?? 8;
    D.char(ctx, { x: -90, y: 120, s: 0.5, t, robe: '#5a6a4a', hat: 'farmcap', expr: 'smile', shadow: false, mustache: true });
    D.char(ctx, { x: 90, y: 120, s: 0.5, t: t + 1, robe: '#7a3a5a', trim: '#f2e6c8', hat: 'bonnet', expr: 'smile', shadow: false });
    for (let k = 0; k < kids; k++) { const kx = -315 + k * 90 + (k > 3 ? 0 : 0); D.char(ctx, { x: kx + (k >= 4 ? 0 : 0), y: 215, s: 0.27 + (k % 3) * 0.02, t: t + k, robe: ['#3f7fc4', '#b8452f', '#e8c547', '#6a9a4a'][k % 4], expr: k % 2 ? 'laugh' : 'smile', shadow: false }); }
    ctx.restore();
    ctx.restore();
  };
  F.cert = (ctx, x, y, s = 1, o = {}) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(30,20,10,.3)'; ctx.fillRect(-330, -220, 680, 470);
    ctx.beginPath(); ctx.rect(-340, -240, 680, 470); fs(ctx, '#fbf6e6', INK, 6);
    ctx.strokeStyle = '#c9a227'; ctx.lineWidth = 8; ctx.strokeRect(-310, -210, 620, 410);
    label(ctx, o.title || 'REKOR DUNIA', 0, -140, { size: 58, color: '#1f3a6a', stroke: false });
    label(ctx, o.l1 || 'CEGUKAN TERLAMA', 0, -60, { size: 40, color: '#1c1a20', stroke: false });
    label(ctx, o.l2 || '68 TAHUN', 0, 20, { size: 84, color: '#c8243c', stroke: false });
    ell(ctx, 200, 130, 54, 54); fs(ctx, '#f2c94c', INK, 5); ell(ctx, 200, 130, 30, 30); fs(ctx, '#ffe58a', null);
    line(ctx, -250, 140, -60, 140, 'rgba(30,30,60,.5)', 4);
    ctx.restore();
  };
  F.calendar = (ctx, x, y, s = 1, o = {}) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
    ctx.beginPath(); ctx.rect(-180, -200, 360, 400); fs(ctx, '#fbf6ea', INK, 6);
    ctx.fillStyle = '#b3262e'; ctx.fillRect(-180, -200, 360, 100); ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.strokeRect(-180, -200, 360, 100);
    label(ctx, 'TAHUN', 0, -150, { size: 50, color: '#ffffff', stroke: false });
    label(ctx, String(o.year ?? 1922), 0, 40, { size: 128, color: '#1c1a20', stroke: false });
    for (const d of [-1, 1]) { ell(ctx, d * 100, -200, 14, 14); fs(ctx, '#888', INK, 3); }
    ctx.restore();
  };
  F.studio = (ctx, o = {}) => {
    const t = o.t || 0, fy = o.floor ?? 1300;
    ctx.fillStyle = '#2a2440'; ctx.fillRect(-500, -500, 2080, fy + 500);
    for (let k = 0; k < 7; k++) { const x = -200 + k * 240; ctx.fillStyle = `hsla(${(k * 50 + t * 20) % 360},70%,60%,.18)`; poly(ctx, [[x, -400], [x + 60, -400], [x + 260, fy], [x - 200, fy]]); ctx.fill(); }
    for (let k = 0; k < 9; k++) { ell(ctx, -100 + k * 160, 150, 26, 26); fs(ctx, '#ffe9a0', INK, 4); }
    ctx.beginPath(); ctx.roundRect(330, fy - 820, 420, 110, 18); fs(ctx, '#c8243c', INK, 6);
    label(ctx, 'ON AIR', 540, fy - 764, { size: 64, color: Math.floor(t * 2) % 2 ? '#ffffff' : '#ffd0d0', stroke: false });
    const g = ctx.createLinearGradient(0, fy, 0, 2400); g.addColorStop(0, '#4a4060'); g.addColorStop(1, '#221c34'); ctx.fillStyle = g; ctx.fillRect(-500, fy, 2080, 2600);
    line(ctx, -500, fy, 1580, fy, INK, 6);
  };

  D.farm = F;
})(typeof window !== 'undefined' ? window : globalThis);
