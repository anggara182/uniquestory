/* =========================================================================
 * packs/coldwar.js — Cold War trade pack (1959–1990): soda meets the Soviet navy
 *   K.pavilion   1959 Moscow exhibition: summer park, geodesic dome, banner
 *   K.office     office; o.side 'su' (green wall, big red map, snowy window)
 *                | 'us' (wood panels, skyline window); o.floor
 *   K.table      negotiation room + long table with two desk flags; o.floor, o.tableY
 *   K.flag       flag on a pole (x, base, s, kind 'us' | 'su', t) — generic designs
 *   K.port       naval port backdrop: overcast sky, hills, sea (ships go on top);
 *                o.horizon, o.t   ·   K.dock(ctx, o) concrete pier foreground (o.ground)
 *   K.sub        grey submarine, side view (x, waterY, s, o.t bob, o.surface 0..1)
 *   K.warship    grey warship (x, waterY, s, o.kind 'cruiser'|'frigate'|'destroyer', o.t)
 *   K.scrapyard  shipbreaking yard: cranes, rusty half-cut hulls, sparks; o.t, o.ground
 *   K.line       soda bottling line (o.y belt height, o.speed, o.t)
 *   K.shop       American store: shelves of bottles, counter, banner; o.floor
 *   K.crate      wooden crate of bottles with a stencil (x, y, s, o.text)
 *   K.vodka      clear bottle "VODKA" (x, y, s)
 *   K.contract   contract paper (x, y, s, o.open, o.signed, o.seal)
 *   K.rouble     banknote "RUBEL" (x, y, s, rot)
 *   K.phone      rotary telephone (x, y, s)
 *   K.card       year / caption chip (x, y, s, text)
 *   K.stamp      slam-down rubber stamp (x, y, s, text, k 0..1 progress, rot)
 *   K.soda       the co-star: cartoon cola bottle with a face on its label
 *                o: x,y(feet) s t seed flip expr look armL armR point jump squash
 *                   lean shake tilt fizz(0..1) pop(cap off) hat salute blush sweat
 *                expr: neutral smug shock laugh proud worried determined cry wink
 *   K.focus(o, part)  framing helper for K.soda ('face' | 'body')
 * Hats added: 'ushanka2' (Soviet fur hat), 'admiral_soda' (admiral cap), 'exec'
 * (businessman's hat). Story space 1080 x 1920.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, lerp, ease, rnd, noise1 } = root.ENG;
  const D = root.D, INK = D.INK, { ell, poly, fs, line, shade, label } = D;
  const r2 = (i, j = 0) => rnd(i * 13.7 + j * 91.3 + 0.5);
  const TAU = Math.PI * 2;
  const C = {
    grey: '#7c8590', greyDk: '#5a626d', greyLt: '#a7b0ba', sea: '#4f7a96', seaDk: '#3c6079', sky1: '#9fb4c6', sky2: '#d6dee6',
    red: '#c8243c', redDk: '#9a1a2c', blue: '#2f5fb8', blueDk: '#1f3f80', gold: '#f2c94c', cola: '#4a2516', colaDk: '#2c140b',
    wood: '#8a5a32', woodDk: '#5e3c20', rust: '#b5602f', rustDk: '#7e3f1d', concrete: '#a39e94', green: '#6f8a6a',
  };
  const K = { C };

  // ------------------------------------------------------------------ hats
  const baseHat = D.hat;
  D.hat = function (ctx, hat, t) {
    if (hat === 'ushanka2') { // Soviet fur hat with ear flaps tied up, red star
      ctx.beginPath(); ctx.moveTo(-92, -40); ctx.quadraticCurveTo(-104, -136, 0, -142); ctx.quadraticCurveTo(104, -136, 92, -40); ctx.closePath(); fs(ctx, '#5a4632', INK, 5);
      for (let k = 0; k < 9; k++) line(ctx, -80 + k * 20, -128 + Math.abs(k - 4) * 4, -76 + k * 20, -60, 'rgba(255,255,255,.12)', 5);
      ctx.beginPath(); ctx.roundRect(-96, -74, 192, 40, 16); fs(ctx, '#7a634a', INK, 5);
      for (const s of [-1, 1]) { ctx.beginPath(); ctx.ellipse(s * 92, -40, 22, 40, s * 0.2, 0, TAU); fs(ctx, '#7a634a', INK, 5); }
      ctx.save(); ctx.translate(0, -56); ctx.beginPath();
      for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, rr = k % 2 ? 7 : 16; ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); }
      ctx.closePath(); fs(ctx, C.red, INK, 3); ctx.restore();
    } else if (hat === 'admiral_soda') { // white-topped admiral cap with gold braid
      ctx.beginPath(); ctx.moveTo(-94, -58); ctx.quadraticCurveTo(-110, -132, 0, -138); ctx.quadraticCurveTo(110, -132, 94, -58); ctx.closePath(); fs(ctx, '#f6f6f2', INK, 5);
      ctx.fillStyle = '#1c2436'; ctx.fillRect(-92, -78, 184, 22); ctx.strokeRect(-92, -78, 184, 22);
      line(ctx, -88, -60, 88, -60, C.gold, 5);
      ell(ctx, 0, -98, 22, 18); fs(ctx, C.gold, INK, 3);
      ctx.beginPath(); ctx.moveTo(-60, -56); ctx.quadraticCurveTo(10, -50, 120, -34); ctx.quadraticCurveTo(40, -24, -60, -42); ctx.closePath(); fs(ctx, '#11151f', INK, 5);
      for (let k = 0; k < 5; k++) ell(ctx, -30 + k * 26, -46 + k * 2, 8, 4), ctx.fillStyle = C.gold, ctx.fill();
    } else if (hat === 'exec') { // grey businessman's hat with a black band
      ell(ctx, 0, -62, 124, 22); fs(ctx, '#4a4e58', INK, 5);
      ctx.beginPath(); ctx.moveTo(-70, -64); ctx.quadraticCurveTo(-78, -140, -18, -136); ctx.quadraticCurveTo(0, -122, 18, -136); ctx.quadraticCurveTo(78, -140, 70, -64); ctx.closePath(); fs(ctx, '#5a5f6b', INK, 5);
      ctx.fillStyle = '#1c1a20'; ctx.fillRect(-70, -86, 140, 18);
    } else baseHat(ctx, hat, t);
  };

  // ------------------------------------------------------------------ small props
  K.card = (ctx, x, y, s = 1, text = '') => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.font = '900 58px Inter, "Arial Black", sans-serif'; const w = ctx.measureText(text).width + 60;
    ctx.beginPath(); ctx.roundRect(-w / 2, -44, w, 88, 18); fs(ctx, '#ffd23f', INK, 6);
    label(ctx, text, 0, 3, { size: 58, color: '#1c1a20', stroke: false });
    ctx.restore();
  };
  K.stamp = (ctx, x, y, s = 1, text = 'STEMPEL', k = 1, rot = -0.15) => {
    if (k <= 0) return;
    const sc = lerp(2.1, 1, ease.outCubic(clamp(k)));
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s * sc, s * sc); ctx.globalAlpha = clamp(k * 2);
    ctx.font = '900 84px Inter, "Arial Black", sans-serif'; const w = ctx.measureText(text).width + 70;
    ctx.beginPath(); ctx.roundRect(-w / 2, -68, w, 136, 16); ctx.lineWidth = 13; ctx.strokeStyle = '#d8333a'; ctx.stroke();
    label(ctx, text, 0, 4, { size: 84, color: '#d8333a', stroke: false });
    ctx.restore();
  };
  K.flag = (ctx, x, base, s = 1, kind = 'us', t = 0) => {
    ctx.save(); ctx.translate(x, base); ctx.scale(s, s);
    line(ctx, 0, 0, 0, -420, INK, 12); line(ctx, 0, 0, 0, -420, '#d8d8d2', 6); ell(ctx, 0, -424, 12, 12); fs(ctx, C.gold, INK, 3);
    const W = 240, H = 150, wv = (u) => Math.sin(t * 4 - u * 5) * 10 * u;
    ctx.save(); ctx.beginPath(); ctx.moveTo(4, -410);
    for (let u = 0; u <= 1.001; u += 0.1) ctx.lineTo(4 + u * W, -410 + wv(u));
    for (let u = 1; u >= -0.001; u -= 0.1) ctx.lineTo(4 + u * W, -410 + H + wv(u));
    ctx.closePath(); ctx.clip();
    if (kind === 'us') {
      for (let k = 0; k < 7; k++) { ctx.fillStyle = k % 2 ? '#ffffff' : C.red; ctx.fillRect(0, -414 + k * (H + 8) / 7, W + 10, (H + 8) / 7 + 1); }
      ctx.fillStyle = C.blueDk; ctx.fillRect(0, -414, W * 0.42, H * 0.56);
      for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { ell(ctx, 18 + i * 22, -396 + j * 24, 4, 4); ctx.fillStyle = '#fff'; ctx.fill(); }
    } else {
      ctx.fillStyle = C.red; ctx.fillRect(0, -414, W + 10, H + 10);
      ctx.save(); ctx.translate(40, -380); ctx.beginPath();
      for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, rr = k % 2 ? 8 : 18; ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); }
      ctx.closePath(); ctx.fillStyle = C.gold; ctx.fill();
      ctx.translate(0, 44); ctx.beginPath(); ctx.arc(2, 0, 16, -0.3, Math.PI * 1.1); ctx.lineWidth = 6; ctx.strokeStyle = C.gold; ctx.stroke(); // sickle
      line(ctx, -14, -14, 14, 14, C.gold, 6); line(ctx, 8, -18, 18, -8, C.gold, 8); // hammer
      ctx.restore();
    }
    ctx.restore();
    ctx.beginPath(); ctx.moveTo(4, -410); for (let u = 0; u <= 1.001; u += 0.1) ctx.lineTo(4 + u * W, -410 + wv(u));
    for (let u = 1; u >= -0.001; u -= 0.1) ctx.lineTo(4 + u * W, -410 + H + wv(u)); ctx.closePath(); fs(ctx, null, INK, 5);
    ctx.restore();
  };
  K.vodka = (ctx, x, y, s = 1) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.beginPath(); ctx.moveTo(-34, 0); ctx.lineTo(-34, -150); ctx.quadraticCurveTo(-34, -180, -14, -196); ctx.lineTo(-14, -250); ctx.lineTo(14, -250); ctx.lineTo(14, -196); ctx.quadraticCurveTo(34, -180, 34, -150); ctx.lineTo(34, 0); ctx.closePath();
    fs(ctx, 'rgba(225,240,248,.92)', INK, 5);
    ctx.fillStyle = C.red; ctx.fillRect(-15, -262, 30, 16); ctx.strokeRect(-15, -262, 30, 16);
    ctx.beginPath(); ctx.rect(-34, -120, 68, 70); fs(ctx, '#f4efe0', INK, 4);
    label(ctx, 'VODKA', 0, -86, { size: 18, color: C.redDk, stroke: false });
    line(ctx, -22, -160, -22, -20, 'rgba(255,255,255,.8)', 5);
    ctx.restore();
  };
  K.crate = (ctx, x, y, s = 1, o = {}) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    for (let k = 0; k < 4; k++) { const bx = -105 + k * 70; ctx.beginPath(); ctx.rect(bx - 12, -200, 24, 70); fs(ctx, 'rgba(225,240,248,.95)', INK, 4); ctx.fillStyle = C.red; ctx.fillRect(bx - 13, -212, 26, 14); }
    ctx.beginPath(); ctx.rect(-150, -150, 300, 150); fs(ctx, C.wood, INK, 6);
    for (let k = 1; k < 3; k++) line(ctx, -150, -150 + k * 50, 150, -150 + k * 50, 'rgba(50,25,10,.4)', 4);
    line(ctx, -150, -150, 150, 0, 'rgba(50,25,10,.3)', 6);
    label(ctx, o.text || 'VODKA', 0, -72, { size: 46, color: '#2a1a10', stroke: false });
    ctx.restore();
  };
  K.contract = (ctx, x, y, s = 1, o = {}) => {
    const op = ease.outCubic(clamp(o.open ?? 1)), H = 620 * op;
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(30,20,10,.3)'; ctx.fillRect(-240, -H / 2 + 18, 500, H);
    ctx.beginPath(); ctx.rect(-250, -H / 2, 500, H); fs(ctx, '#fbf7ec', INK, 5);
    if (op > 0.6) {
      ctx.globalAlpha = clamp((op - 0.6) * 2.5);
      label(ctx, o.title || 'KONTRAK', 0, -H / 2 + 70, { size: 54, color: '#1c2436', stroke: false });
      for (let k = 0; k < 6; k++) line(ctx, -190, -H / 2 + 150 + k * 48, k === 5 ? 60 : 190, -H / 2 + 150 + k * 48, 'rgba(30,30,60,.45)', 7);
      if (o.lines) o.lines.forEach((l, i) => label(ctx, l, 0, -H / 2 + 160 + i * 60, { size: 40, color: '#2a2a3a', stroke: false }));
      const sg = clamp(o.signed ?? 1);
      if (sg > 0) {
        for (const sx of [-110, 110]) {
          ctx.save(); ctx.beginPath(); ctx.rect(sx - 90, H / 2 - 170, 180 * sg, 80); ctx.clip();
          ctx.beginPath(); ctx.moveTo(sx - 80, H / 2 - 120); ctx.bezierCurveTo(sx - 40, H / 2 - 170, sx - 10, H / 2 - 80, sx + 30, H / 2 - 130); ctx.bezierCurveTo(sx + 50, H / 2 - 150, sx + 60, H / 2 - 110, sx + 80, H / 2 - 125);
          ctx.lineWidth = 5; ctx.strokeStyle = '#1f3a6a'; ctx.stroke(); ctx.restore();
          line(ctx, sx - 90, H / 2 - 100, sx + 90, H / 2 - 100, INK, 3);
        }
      }
      if (o.seal) { ell(ctx, 0, H / 2 - 50, 34, 34); fs(ctx, C.red, INK, 4); }
      ctx.globalAlpha = 1;
    }
    ctx.restore();
  };
  K.rouble = (ctx, x, y, s = 1, rot = 0) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    ctx.beginPath(); ctx.roundRect(-200, -95, 400, 190, 12); fs(ctx, '#c9d8b0', INK, 6);
    ctx.beginPath(); ctx.roundRect(-182, -78, 364, 156, 8); fs(ctx, null, '#6f8a5a', 4);
    ell(ctx, -110, 0, 50, 50); fs(ctx, '#e6eed8', '#6f8a5a', 4);
    label(ctx, '₽', -110, 4, { size: 64, color: '#4f6a3e', stroke: false });
    label(ctx, 'RUBEL', 50, -18, { size: 50, color: '#3f5a30', stroke: false });
    label(ctx, '100', 50, 38, { size: 40, color: '#3f5a30', stroke: false });
    ctx.restore();
  };
  K.phone = (ctx, x, y, s = 1) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.beginPath(); ctx.moveTo(-90, 0); ctx.lineTo(-70, -80); ctx.lineTo(70, -80); ctx.lineTo(90, 0); ctx.closePath(); fs(ctx, '#2a2a30', INK, 5);
    ell(ctx, 0, -40, 34, 26); fs(ctx, '#e8e2d0', INK, 4);
    for (let k = 0; k < 10; k++) { const a = k * TAU / 10; ell(ctx, Math.cos(a) * 22, -40 + Math.sin(a) * 16, 4, 3); ctx.fillStyle = INK; ctx.fill(); }
    ctx.beginPath(); ctx.roundRect(-96, -112, 192, 32, 16); fs(ctx, '#2a2a30', INK, 5);
    ctx.restore();
  };

  // ------------------------------------------------------------------ backgrounds
  const floorGrad = (ctx, fy, a, b) => { const g = ctx.createLinearGradient(0, fy, 0, 2400); g.addColorStop(0, a); g.addColorStop(1, b); ctx.fillStyle = g; ctx.fillRect(-500, fy, 2080, 2600); line(ctx, -500, fy, 1580, fy, INK, 6); };
  K.pavilion = (ctx, o = {}) => {
    const t = o.t || 0, gy = o.ground ?? 1250;
    D.sky(ctx, ['#6fb0e8', '#bfe0f4', '#f4ead2'], -500, -500, 2080, gy + 500);
    D.sun(ctx, 860, 260, 70, t, '255,236,170');
    for (let i = 0; i < 3; i++) D.cloud(ctx, ((i * 560 + 160 + t * 10) % 1900) - 400, 220 + i * 110, 0.8);
    for (let i = 0; i < 12; i++) { const tx = -420 + i * 170, th = 260 + r2(i) * 120; ell(ctx, tx, gy - th, 110, 120); fs(ctx, i % 2 ? '#5f8f4e' : '#6f9f5a', INK, 5); line(ctx, tx, gy, tx, gy - th + 60, '#5a3d22', 16); }
    // geodesic dome
    const dx = 540, dy = gy - 40, R = 380;
    ctx.save(); ctx.beginPath(); ctx.arc(dx, dy, R, Math.PI, 0); ctx.closePath(); fs(ctx, '#dfe6ec', INK, 7); ctx.clip();
    for (let k = -6; k <= 6; k++) { line(ctx, dx + k * 70, dy, dx + k * 70 + 240, dy - 420, 'rgba(60,80,100,.45)', 4); line(ctx, dx + k * 70, dy, dx + k * 70 - 240, dy - 420, 'rgba(60,80,100,.45)', 4); }
    for (let k = 1; k < 6; k++) line(ctx, dx - R, dy - k * 70, dx + R, dy - k * 70, 'rgba(60,80,100,.45)', 4);
    ctx.restore(); ctx.beginPath(); ctx.arc(dx, dy, R, Math.PI, 0); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke();
    // banner
    ctx.beginPath(); ctx.rect(dx - 330, dy - 520, 660, 110); fs(ctx, '#ffffff', INK, 6);
    label(ctx, o.banner || 'PAMERAN AMERIKA', dx, dy - 465, { size: 58, color: C.blueDk, stroke: false });
    line(ctx, dx - 300, dy - 410, dx - 300, dy - 360, INK, 6); line(ctx, dx + 300, dy - 410, dx + 300, dy - 360, INK, 6);
    floorGrad(ctx, gy, '#d9d0c0', '#a89c88');
    for (let r = 0; r < 12; r++) { const q = r / 12, y = gy + 20 + q * q * 900; line(ctx, -500, y, 1580, y, 'rgba(90,70,50,.18)', 2 + q * 4); }
    if (o.bunting !== false) {
      ctx.beginPath(); for (let x = -400; x <= 1500; x += 20) ctx.lineTo(x, gy - 780 + Math.sin((x + 400) / 1900 * Math.PI) * 90); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
      for (let x = -380, k = 0; x < 1500; x += 70, k++) { const yy = gy - 780 + Math.sin((x + 400) / 1900 * Math.PI) * 90; poly(ctx, [[x, yy], [x + 50, yy], [x + 25, yy + 50 + Math.sin(t * 4 + k) * 4]]); fs(ctx, [C.red, '#ffffff', C.blue][k % 3], INK, 3); }
    }
  };
  K.office = (ctx, o = {}) => {
    const t = o.t || 0, fy = o.floor ?? 1300, su = (o.side || 'su') === 'su';
    ctx.fillStyle = su ? '#8fa38a' : '#9a6a44'; ctx.fillRect(-500, -500, 2080, fy + 500);
    if (!su) for (let x = -500; x < 1600; x += 120) line(ctx, x, -500, x, fy, 'rgba(50,25,10,.3)', 6);
    else { ctx.fillStyle = '#7a8f76'; ctx.fillRect(-500, fy - 360, 2080, 360); line(ctx, -500, fy - 360, 1580, fy - 360, '#5f735c', 8); }
    // window
    const wx = o.windowX ?? 760;
    ctx.save(); ctx.beginPath(); ctx.rect(wx, fy - 900, 300, 420); ctx.clip();
    if (su) { D.sky(ctx, ['#b8c4d0', '#e2e8ee'], wx, fy - 900, 300, 420); for (let i = 0; i < 26; i++) { const q = (t * 0.2 + r2(i)) % 1; ell(ctx, wx + r2(i, 2) * 300, fy - 900 + q * 420, 4, 4); ctx.fillStyle = '#ffffff'; ctx.fill(); } ctx.fillStyle = '#c9a59a'; for (let k = 0; k < 4; k++) ctx.fillRect(wx + k * 80, fy - 620 - k * 30, 60, 300); }
    else { D.sky(ctx, ['#6fb0e8', '#cfe6f6'], wx, fy - 900, 300, 420); ctx.fillStyle = '#8a96a8'; for (let k = 0; k < 6; k++) ctx.fillRect(wx + k * 52, fy - 700 + (k % 3) * 60, 42, 400); }
    ctx.restore(); ctx.beginPath(); ctx.rect(wx, fy - 900, 300, 420); fs(ctx, null, INK, 10); line(ctx, wx + 150, fy - 900, wx + 150, fy - 480, '#f2e6c8', 8);
    // map board
    if (o.map !== false) {
      const mx = o.mapX ?? 80, my0 = o.mapY ?? fy - 940;
      ctx.beginPath(); ctx.rect(mx, my0, 560, 380); fs(ctx, su ? '#e8e2cc' : '#e8e2cc', INK, 7);
      ctx.save(); ctx.beginPath(); ctx.rect(mx, my0, 560, 380); ctx.clip();
      ctx.fillStyle = '#9fc4d8'; ctx.fillRect(mx, my0, 560, 380);
      ctx.beginPath(); ctx.moveTo(mx + 40, (my0 + 180)); ctx.bezierCurveTo(mx + 120, (my0 + 40), mx + 380, (my0 + 20), mx + 520, (my0 + 100)); ctx.bezierCurveTo(mx + 560, (my0 + 180), mx + 470, (my0 + 300), mx + 360, (my0 + 290)); ctx.bezierCurveTo(mx + 240, (my0 + 330), mx + 120, (my0 + 280), mx + 40, (my0 + 180)); ctx.closePath();
      fs(ctx, su ? '#d8636a' : '#c9b48a', INK, 5);
      if (o.pins) for (let k = 0; k < 5; k++) { const px = mx + 120 + k * 70, py = (my0 + 180) + Math.sin(k * 2) * 40; ell(ctx, px, py, 9, 9); fs(ctx, '#1c2436', INK, 3); }
      ctx.restore();
    }
    floorGrad(ctx, fy, su ? '#8a6a4a' : '#7a5a3a', su ? '#5e4430' : '#4e3622');
    for (let k = -10; k < 12; k++) line(ctx, 540 + k * 50, fy, 540 + k * 240, 2400, 'rgba(40,20,10,.3)', 4);
    if (o.desk) { const [dx2, dy2] = o.desk; ctx.beginPath(); ctx.rect(dx2 - 260, dy2 - 30, 520, 40); fs(ctx, C.woodDk, INK, 6); ctx.beginPath(); ctx.rect(dx2 - 240, dy2 + 10, 480, 150); fs(ctx, C.wood, INK, 6); }
  };
  K.table = (ctx, o = {}) => {
    const t = o.t || 0, fy = o.floor ?? 1300, ty = o.tableY ?? 1560;
    if (o.only === 'table') return drawTable(ctx, ty, t);
    ctx.fillStyle = '#c9b89a'; ctx.fillRect(-500, -500, 2080, fy + 500);
    for (let x = -500; x < 1600; x += 160) { ctx.fillStyle = 'rgba(120,90,60,.12)'; ctx.fillRect(x, -500, 80, fy + 500); }
    ctx.fillStyle = '#7a2a2a'; ctx.fillRect(330, -500, 420, fy - 200 + 500); for (let k = 0; k < 6; k++) line(ctx, 350 + k * 76, -500, 350 + k * 76, fy - 200, 'rgba(0,0,0,.18)', 6);
    K.flag(ctx, 200, fy + 10, 0.9, 'us', t); K.flag(ctx, 880, fy + 10, 0.9, 'su', t);
    floorGrad(ctx, fy, '#6e4a2a', '#4a301a');
    if (o.table !== false) drawTable(ctx, ty, t);
  };
  const drawTable = (ctx, ty, t) => {
    {
      ctx.beginPath(); ctx.moveTo(-200, ty); ctx.lineTo(1280, ty); ctx.lineTo(1280, ty + 60); ctx.lineTo(-200, ty + 60); ctx.closePath(); fs(ctx, C.woodDk, INK, 6);
      ctx.beginPath(); ctx.rect(-200, ty - 30, 1480, 34); fs(ctx, C.wood, INK, 6);
      for (const [fx, k] of [[380, 'us'], [700, 'su']]) { ctx.save(); ctx.translate(fx, ty - 30); ctx.scale(0.28, 0.28); K.flag(ctx, 0, 0, 1, k, t); ctx.restore(); }
    }
  };
  K.port = (ctx, o = {}) => {
    const t = o.t || 0, hz = o.horizon ?? 980;
    D.sky(ctx, o.sky || [C.sky1, C.sky2, '#eef0f2'], -500, -500, 2080, hz + 500);
    for (let i = 0; i < 4; i++) D.cloud(ctx, ((i * 480 + 100 + t * 8) % 1900) - 400, 240 + (i % 2) * 140, 1.0, 'rgba(240,244,248,.9)');
    ctx.fillStyle = '#8b97a3'; ctx.beginPath(); ctx.moveTo(-500, hz);
    for (let x = -500; x <= 1580; x += 40) ctx.lineTo(x, hz - 70 - noise1(x * 0.004 + 7) * 70); ctx.lineTo(1580, hz); ctx.fill();
    // cranes on the far shore
    for (const cx of [120, 860]) { line(ctx, cx, hz, cx, hz - 260, '#5a626d', 10); line(ctx, cx - 40, hz - 250, cx + 180, hz - 250, '#5a626d', 10); line(ctx, cx + 150, hz - 250, cx + 150, hz - 160, '#5a626d', 3); }
    const g = ctx.createLinearGradient(0, hz, 0, 2400); g.addColorStop(0, '#6f98b2'); g.addColorStop(1, C.seaDk);
    ctx.fillStyle = g; ctx.fillRect(-500, hz, 2080, 2600);
    for (let r = 0; r < 18; r++) { const q = r / 18, y = hz + 20 + q * q * 1100; for (let k = 0; k < 6; k++) { const x = ((k * 380 + r * 97 + t * 30 * (0.5 + q)) % 2000) - 460; line(ctx, x, y, x + 60 + q * 80, y, 'rgba(255,255,255,.35)', 2 + q * 3); } }
  };
  K.dock = (ctx, o = {}) => {
    const gy = o.ground ?? 1500;
    ctx.fillStyle = C.concrete; ctx.fillRect(-500, gy, 2080, 2600);
    ctx.beginPath(); ctx.rect(-500, gy, 2080, 40); fs(ctx, '#8a857c', INK, 6);
    for (let x = -460; x < 1600; x += 260) { ctx.beginPath(); ctx.roundRect(x, gy - 46, 46, 50, 10); fs(ctx, '#2a2a30', INK, 4); }
    for (let r = 1; r < 8; r++) line(ctx, -500, gy + 40 + r * 70, 1580, gy + 40 + r * 70, 'rgba(60,55,50,.18)', 3);
  };
  K.sub = (ctx, x, y, s = 1, o = {}) => {
    const t = o.t || 0, up = clamp(o.surface ?? 1), bob = Math.sin(t * 1.6 + x * 0.01) * 6;
    ctx.save(); ctx.translate(x, y + bob + (1 - up) * 160 * s); ctx.scale(s * (o.flip ? -1 : 1), s);
    ctx.save(); ctx.beginPath(); ctx.rect(-400, -300, 800, 300 + 4 - (1 - up) * 0); ctx.clip(); // above-water part only
    ctx.beginPath(); ctx.ellipse(0, 10, 290, 62, 0, Math.PI, 0); ctx.closePath(); fs(ctx, C.grey, INK, 6);
    ctx.beginPath(); ctx.moveTo(-70, -40); ctx.lineTo(-50, -140); ctx.lineTo(40, -140); ctx.lineTo(60, -40); ctx.closePath(); fs(ctx, C.greyDk, INK, 6);
    line(ctx, -20, -140, -20, -200, INK, 6); line(ctx, 10, -140, 10, -180, INK, 6);
    line(ctx, -250, -14, 250, -14, 'rgba(0,0,0,.25)', 4);
    if (o.num) label(ctx, o.num, -170, -20, { size: 26, color: '#ffffff', stroke: false });
    ctx.restore();
    line(ctx, -310, 6, 310, 6, 'rgba(255,255,255,.7)', 5);
    ctx.restore();
  };
  K.warship = (ctx, x, y, s = 1, o = {}) => {
    const t = o.t || 0, kind = o.kind || 'destroyer', L = { cruiser: 520, frigate: 360, destroyer: 430 }[kind] || 430;
    const bob = Math.sin(t * 1.3 + x * 0.013) * 5;
    ctx.save(); ctx.translate(x, y + bob); ctx.scale(s * (o.flip ? -1 : 1), s); ctx.rotate(Math.sin(t * 1.1 + x) * 0.012);
    ctx.beginPath(); ctx.moveTo(-L, -70); ctx.lineTo(L * 1.05, -86); ctx.lineTo(L * 0.88, 6); ctx.lineTo(-L * 0.95, 6); ctx.closePath(); fs(ctx, C.grey, INK, 6);
    line(ctx, -L * 0.95, -16, L * 0.92, -16, C.redDk, 8);
    const sup = kind === 'cruiser' ? [[-200, 160, 90], [-40, 120, 150], [100, 140, 80]] : kind === 'frigate' ? [[-80, 160, 100]] : [[-140, 130, 80], [20, 110, 120]];
    for (const [sx, sw, sh] of sup) { ctx.beginPath(); ctx.rect(sx, -70 - sh, sw, sh); fs(ctx, C.greyLt, INK, 5); for (let k = 0; k < Math.floor(sw / 34); k++) { ctx.beginPath(); ctx.rect(sx + 10 + k * 34, -70 - sh + 16, 18, 14); fs(ctx, '#2a3240', null); } }
    const mx = kind === 'frigate' ? 0 : -20; line(ctx, mx, -200, mx, -330, INK, 7); line(ctx, mx - 50, -290, mx + 50, -290, INK, 5);
    for (const gx of kind === 'cruiser' ? [L * 0.6, -L * 0.7, L * 0.35] : [L * 0.6, -L * 0.65]) { ell(ctx, gx, -84, 34, 20); fs(ctx, C.greyDk, INK, 4); line(ctx, gx, -88, gx + (gx > 0 ? 80 : -80), -96, INK, 9); }
    if (o.num) label(ctx, o.num, L * 0.7, -40, { size: 34, color: '#ffffff', stroke: false });
    ctx.restore();
    line(ctx, x - L * s, y + 8, x + L * s * 1.05, y + 8, 'rgba(255,255,255,.7)', 5);
  };
  const sparks = (ctx, x, y, t, n = 14) => {
    const f = Math.floor(t * 18);
    for (let i = 0; i < n; i++) { const a = -Math.PI * (0.15 + r2(i, f) * 0.7), d = 30 + r2(i + 3, f) * 120; line(ctx, x, y, x + Math.cos(a) * d, y + Math.sin(a) * d + d * d * 0.004, i % 3 ? '#ffd23f' : '#ff8a3a', 4); }
    ell(ctx, x, y, 22, 22); ctx.fillStyle = 'rgba(255,240,180,.9)'; ctx.fill();
  };
  K.scrapyard = (ctx, o = {}) => {
    const t = o.t || 0, gy = o.ground ?? 1400;
    D.sky(ctx, ['#a9a49a', '#d4cec2', '#e8e2d6'], -500, -500, 2080, gy + 500);
    for (const [cx, h] of [[60, 700], [880, 620]]) { line(ctx, cx, gy, cx, gy - h, '#c9a227', 16); line(ctx, cx, gy, cx, gy - h, INK, 3); line(ctx, cx - 60, gy - h + 20, cx + 300, gy - h + 20, '#c9a227', 14); line(ctx, cx + 260, gy - h + 20, cx + 260, gy - h + 220, INK, 3); ctx.beginPath(); ctx.rect(cx + 230, gy - h + 220, 60, 30); fs(ctx, C.rustDk, INK, 3); }
    // half-cut rusty hulls
    for (const [hx, w, cut] of [[300, 520, 0.6], [820, 420, 0.4]]) {
      ctx.save(); ctx.beginPath(); ctx.rect(hx - w, gy - 400, w * 2 * cut + w * (1 - cut) * 0.0 + w * 2 * (1 - cut) * 0, 420); ctx.clip();
      ctx.beginPath(); ctx.moveTo(hx - w, gy - 260); ctx.lineTo(hx + w, gy - 280); ctx.lineTo(hx + w * 0.85, gy); ctx.lineTo(hx - w * 0.9, gy); ctx.closePath(); fs(ctx, C.rust, INK, 6);
      for (let k = 0; k < 8; k++) { ell(ctx, hx - w + 60 + k * w / 4, gy - 150 + (k % 2) * 40, 30, 18); ctx.fillStyle = 'rgba(80,30,10,.35)'; ctx.fill(); }
      ctx.beginPath(); ctx.rect(hx - w * 0.3, gy - 380, w * 0.5, 110); fs(ctx, '#9a8a78', INK, 5);
      ctx.restore();
      const ex = hx - w + w * 2 * cut; line(ctx, ex, gy - 290, ex, gy, INK, 5);
      sparks(ctx, ex, gy - 180 + Math.sin(t * 3 + hx) * 60, t + hx);
    }
    const g = ctx.createLinearGradient(0, gy, 0, 2400); g.addColorStop(0, '#7a6a58'); g.addColorStop(1, '#4e4236'); ctx.fillStyle = g; ctx.fillRect(-500, gy, 2080, 2600); line(ctx, -500, gy, 1580, gy, INK, 6);
    for (let i = 0; i < 18; i++) { const px = r2(i) * 1500 - 200, py = gy + 60 + r2(i, 2) * 500; poly(ctx, [[px, py], [px + 60 + r2(i, 3) * 60, py - 20], [px + 90, py + 20], [px + 20, py + 30]]); fs(ctx, i % 2 ? C.rust : '#8a8a8a', INK, 3); }
  };
  K.line = (ctx, o = {}) => {
    const t = o.t || 0, y = o.y ?? 1500, sp = o.speed ?? 1;
    ctx.fillStyle = '#b9c2c8'; ctx.fillRect(-500, -500, 2080, y + 500); // factory wall
    for (let x = -500; x < 1600; x += 220) { ctx.beginPath(); ctx.rect(x + 30, y - 1000, 160, 260); fs(ctx, '#d8e6ee', INK, 6); line(ctx, x + 110, y - 1000, x + 110, y - 740, INK, 5); }
    ctx.fillStyle = '#9aa4ac'; ctx.fillRect(-500, y - 300, 2080, 300); line(ctx, -500, y - 300, 1580, y - 300, '#7a848c', 8);
    for (let k = 0; k < 3; k++) { const px = 100 + k * 380; line(ctx, px, -500, px, y - 560, '#5a626d', 18); ell(ctx, px, y - 560, 60, 30); fs(ctx, '#7a848c', INK, 5); }
    ctx.beginPath(); ctx.rect(-500, y, 2080, 40); fs(ctx, '#4a4e58', INK, 6);
    for (let x = -500; x < 1600; x += 60) ell(ctx, x + ((t * 120 * sp) % 60), y + 20, 12, 12), fs(ctx, '#8a8e98', INK, 3);
    ctx.beginPath(); ctx.rect(-500, y + 40, 2080, 260); fs(ctx, '#6a6e78', INK, 6);
    const fg = ctx.createLinearGradient(0, y + 300, 0, 2400); fg.addColorStop(0, '#8e959c'); fg.addColorStop(1, '#5e646a'); ctx.fillStyle = fg; ctx.fillRect(-500, y + 300, 2080, 2400); line(ctx, -500, y + 300, 1580, y + 300, INK, 5);
    for (let k = 0; k < 14; k++) {
      const x = ((k * 150 + t * 240 * sp) % 2100) - 500;
      ctx.save(); ctx.translate(x, y); ctx.scale(0.42, 0.42); K.soda(ctx, { x: 0, y: 0, s: 1, t, face: false, legs: false, arms: false }); ctx.restore();
    }
    ctx.beginPath(); ctx.rect(-500, y - 520, 300, 520); fs(ctx, '#5a6e88', INK, 6); ell(ctx, -350, y - 360, 60, 60); fs(ctx, '#d0d8e0', INK, 5); line(ctx, -350, y - 360, -320, y - 400, INK, 5);
  };
  K.shop = (ctx, o = {}) => {
    const t = o.t || 0, fy = o.floor ?? 1300;
    ctx.fillStyle = '#e8dcc0'; ctx.fillRect(-500, -500, 2080, fy + 500);
    for (let r = 0; r < 4; r++) { const sy = fy - 820 + r * 170; ctx.beginPath(); ctx.rect(-300, sy, 1680, 22); fs(ctx, C.woodDk, INK, 5); for (let k = 0; k < 16; k++) K.vodka(ctx, -260 + k * 100, sy, 0.55); }
    ctx.beginPath(); ctx.rect(240, -500, 600, 130); fs(ctx, C.blue, INK, 6); label(ctx, o.banner || 'IMPOR · RUSIA', 540, -435, { size: 56, color: '#ffffff', stroke: false });
    floorGrad(ctx, fy, '#bfb3a0', '#8a7e6a');
    for (let k = -10; k < 12; k++) line(ctx, 540 + k * 50, fy, 540 + k * 240, 2400, 'rgba(60,40,20,.2)', 4);
  };

  // ------------------------------------------------------------------ the co-star: soda bottle
  const bodyPath = (ctx) => { // contour-glass bottle, feet at 0, cap top ≈ -470
    ctx.beginPath();
    ctx.moveTo(-74, -10); ctx.bezierCurveTo(-82, -60, -60, -110, -62, -150);
    ctx.bezierCurveTo(-64, -190, -86, -230, -82, -290);
    ctx.bezierCurveTo(-78, -340, -38, -360, -30, -400); ctx.lineTo(-28, -446);
    ctx.lineTo(28, -446); ctx.lineTo(30, -400);
    ctx.bezierCurveTo(38, -360, 78, -340, 82, -290);
    ctx.bezierCurveTo(86, -230, 64, -190, 62, -150);
    ctx.bezierCurveTo(60, -110, 82, -60, 74, -10);
    ctx.quadraticCurveTo(0, 6, -74, -10); ctx.closePath();
  };
  K.focus = (o, part = 'body') => { const s = o.s || 1, y = o.y - (o.jump || 0); return part === 'face' ? [o.x, y - 240 * s] : [o.x, y - 250 * s]; };
  K.soda = (ctx, o) => {
    const t = o.t || 0, s = o.s || 1, seed = o.seed || 0, ex = o.expr || 'neutral';
    const jump = (o.jump || 0) / s, shK = 1 / (1 + jump / 240);
    ctx.save(); ctx.translate(o.x, o.y); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    const LT = D.light;
    if (o.shadow !== false) { ctx.fillStyle = `rgba(${LT ? LT.tint || '20,30,70' : '0,0,0'},${(LT ? LT.alpha ?? 0.3 : 0.22) * shK})`; ell(ctx, LT ? Math.sign(LT.dx || 1) * 30 : 0, 4, 90 * shK, 15 * shK); ctx.fill(); }
    ctx.translate(0, -jump);
    if (o.lean) ctx.rotate(o.lean);
    if (o.flip) ctx.scale(-1, 1);
    const sq = o.squash || 1; if (sq !== 1) ctx.scale(1 / Math.sqrt(sq), sq);
    if (o.shake) ctx.translate(noise1(t * 31 + seed) * o.shake * 12, noise1(t * 29 + seed + 5) * o.shake * 8);
    const bob = Math.sin(t * 2.6 + seed) * 4; ctx.translate(0, bob);
    if (o.legs !== false) for (const d of [-1, 1]) { line(ctx, d * 30, -14, d * 34, 26, INK, 12); ell(ctx, d * 40, 30, 22, 10); ctx.fillStyle = INK; ctx.fill(); }
    if (o.tilt) { ctx.translate(0, -200); ctx.rotate(o.tilt); ctx.translate(0, 200); }
    // glass + cola
    bodyPath(ctx); const g = ctx.createLinearGradient(-80, 0, 80, 0); g.addColorStop(0, '#6a3520'); g.addColorStop(0.5, C.cola); g.addColorStop(1, C.colaDk); fs(ctx, g, INK, 7);
    ctx.save(); bodyPath(ctx); ctx.clip();
    ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.fillRect(-58, -380, 14, 330);
    // label: blue top band, white face panel, red band with SODA
    ctx.fillStyle = C.blue; ctx.fillRect(-100, -318, 200, 34);
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.moveTo(-100, -286); ctx.quadraticCurveTo(0, -300, 100, -286); ctx.lineTo(100, -176); ctx.lineTo(-100, -176); ctx.closePath(); ctx.fill();
    ctx.fillStyle = C.red; ctx.fillRect(-100, -178, 200, 48);
    line(ctx, -100, -178, 100, -178, INK, 4); line(ctx, -100, -130, 100, -130, INK, 4); line(ctx, -100, -286, 100, -286, INK, 4);
    if (o.blush) { ell(ctx, -48, -210, 16, 9); ell(ctx, 48, -210, 16, 9); ctx.fillStyle = `rgba(255,120,140,${0.6 * o.blush})`; ctx.fill(); }
    ctx.restore();
    label(ctx, o.text || 'SODA', 0, -152, { size: 30, color: '#ffffff', stroke: false });
    // cap
    if (!o.pop) { ctx.beginPath(); for (let k = 0; k <= 12; k++) { const xx = -36 + k * 6; ctx.lineTo(xx, -446 + (k % 2 ? -6 : 0)); } ctx.lineTo(36, -470); ctx.lineTo(-36, -470); ctx.closePath(); fs(ctx, C.red, INK, 5); }
    // fizz
    const fz = o.fizz || 0;
    if (fz > 0 || o.pop) for (let i = 0; i < 10; i++) { const q = (t * 1.8 + r2(i, seed)) % 1; const bx = Math.sin(i * 2.3 + t * 3) * 30 * q, by = -470 - q * 200 * (o.pop ? 1.4 : 1); ell(ctx, bx, by, 8 + q * 10, 8 + q * 10); fs(ctx, `rgba(255,255,255,${(1 - q) * (o.pop ? 1 : fz)})`, `rgba(28,26,32,${(1 - q) * 0.6 * (o.pop ? 1 : fz)})`, 3); }
    // face (on the white panel)
    if (o.face !== false) {
      const es = o.eyeScale || (ex === 'shock' ? 1.35 : 1), look = clamp(o.look ?? 0, -1, 1) * 7;
      const blink = ((t + seed * 1.37) % 3.9) < 0.12 && !['laugh', 'shock', 'wink', 'smug', 'cry'].includes(ex);
      for (const sd of [-1, 1]) {
        const x0 = sd * 28, y0 = -240 - (es - 1) * 6, er = 17 * es;
        if (blink || ex === 'laugh' || (ex === 'wink' && sd > 0)) { ctx.beginPath(); ctx.moveTo(x0 - er * 0.8, y0 + 2); ctx.quadraticCurveTo(x0, ex === 'laugh' ? y0 - er : y0 + er * 0.6, x0 + er * 0.8, y0 + 2); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke(); continue; }
        ell(ctx, x0, y0, er, er * 1.1); fs(ctx, '#ffffff', INK, 5);
        const pr = ex === 'shock' ? 4 : 8; ell(ctx, x0 + look, y0 + 2, pr, pr * 1.1); ctx.fillStyle = INK; ctx.fill();
        ell(ctx, x0 + look - 2, y0 - 2, 2.5, 2.5); ctx.fillStyle = '#fff'; ctx.fill();
        if (ex === 'smug' || ex === 'proud') { ctx.beginPath(); ctx.ellipse(x0, y0, er + 2, er * 1.1 + 2, 0, Math.PI, 0); ctx.closePath(); fs(ctx, '#ffffff', INK, 5); }
        if (ex === 'worried' || ex === 'cry') line(ctx, x0 - sd * 16, y0 - er - 6, x0 + sd * 10, y0 - er - 14, INK, 6);
        if (ex === 'determined') line(ctx, x0 - sd * 16, y0 - er - 14, x0 + sd * 12, y0 - er - 4, INK, 7);
        if (ex === 'cry') { const q = (t * 2 + sd) % 1; ctx.beginPath(); ctx.moveTo(x0, y0 + er); ctx.quadraticCurveTo(x0 + sd * 6, y0 + er + 20 + q * 20, x0, y0 + er + 34 + q * 20); ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(110,180,255,.9)'; ctx.stroke(); }
      }
      const my = -200;
      ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.beginPath();
      if (ex === 'shock') { ell(ctx, 0, my + 4, 11, 15); fs(ctx, '#5a1420', INK, 5); }
      else if (ex === 'laugh') { ctx.moveTo(-26, my - 4); ctx.quadraticCurveTo(0, my + 30, 26, my - 4); ctx.closePath(); fs(ctx, '#5a1420', INK, 5); }
      else if (ex === 'smug' || ex === 'proud' || ex === 'wink') { ctx.moveTo(-20, my + 2); ctx.quadraticCurveTo(6, my + 12, 24, my - 8); ctx.stroke(); }
      else if (ex === 'worried' || ex === 'cry') { ctx.moveTo(-18, my + 10); ctx.quadraticCurveTo(0, my - 4, 18, my + 10); ctx.stroke(); }
      else if (ex === 'determined') { ctx.moveTo(-18, my + 4); ctx.lineTo(18, my + 4); ctx.stroke(); }
      else { ctx.moveTo(-18, my); ctx.quadraticCurveTo(0, my + 14, 18, my); ctx.stroke(); }
      if (o.sweat) { const q = (t * 1.2) % 1; ctx.beginPath(); ctx.moveTo(64, -270 + q * 40); ctx.quadraticCurveTo(74, -250 + q * 40, 64, -244 + q * 40); ctx.quadraticCurveTo(54, -250 + q * 40, 64, -270 + q * 40); fs(ctx, 'rgba(150,210,255,.95)', INK, 3); }
    }
    // arms
    if (o.arms !== false) {
      const arm = (sd, a) => {
        const sx = sd * 74, sy = -230, L = 96, hx = sx + sd * Math.sin(a) * L, hy = sy + Math.cos(a) * L;
        line(ctx, sx, sy, hx, hy, INK, 13); ell(ctx, hx, hy, 15, 15); fs(ctx, '#ffffff', INK, 5);
        if (o.point === sd) line(ctx, hx, hy, hx + sd * Math.sin(a) * 26, hy + Math.cos(a) * 26, INK, 9);
      };
      const sal = o.salute || 0;
      arm(-1, o.armL ?? 0.35);
      arm(1, sal > 0 ? lerp(o.armR ?? 0.35, 2.75, sal) : (o.armR ?? 0.35));
    }
    // hat sits on the cap
    if (o.hat) { ctx.save(); ctx.translate(0, -470 + 80 * 0.62); ctx.scale(0.62, 0.62); D.hat(ctx, o.hat, t); ctx.restore(); }
    ctx.restore();
  };

  D.coldwar = K;
})(typeof window !== 'undefined' ? window : globalThis);
