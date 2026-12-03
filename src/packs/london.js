/* =========================================================================
 * packs/london.js — Victorian London pack (1850s–1880s)
 *   L.thames     hazy sky, hot sun, Palace of Westminster on the bank, murky
 *                river with junk + stink; o: horizon, palace, stink, haze, scroll
 *   L.palace     Gothic Palace of Westminster with clock tower (x, base, s)
 *   L.commons    Commons chamber: green benches, panelling, Gothic windows with
 *                curtains (o.wet darkens + drips)
 *   L.street     brick terrace street, gas lamps, cobbles; o.pump [x, y, s]
 *   L.pump       cast-iron street water pump (o.handle false = handle removed)
 *   L.sewer      brick sewer tunnel in perspective, flowing water (o.flow)
 *   L.map        parchment map: Thames + intercepting sewers drawn by o.p
 *   L.germ       cartoon cholera germ with acting eyes (sneaky villain)
 *                expr: neutral smug sneaky laugh shock cry dizzy
 *   L.stink      wavy green stink lines rising from a point
 *   L.bill       Act of Parliament scroll (o.open, o.stamp)
 *   L.chops      mutton-chop whiskers overlay for a D.char (uses ENG.focus)
 *   L.green      nausea tint over a D.char face
 * Hats added: 'stovepipe' (tall Victorian top hat), 'bonnet2' (lady's bonnet).
 * Story space 1080 x 1920.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, lerp, ease, rnd, noise1 } = root.ENG;
  const D = root.D, INK = D.INK, { ell, poly, fs, line, shade, label } = D;
  const r2 = (i, j = 0) => rnd(i * 13.7 + j * 91.3 + 0.5);
  const TAU = Math.PI * 2;
  const C = {
    stone: '#d9c08a', stoneDark: '#b89c66', stoneLight: '#efdcae', river: '#6f6a3a', riverDark: '#4f4a28', stink: '120,170,60',
    brick: '#9a4a32', brickDark: '#7a3624', bench: '#3f7a4a', benchDark: '#2c5a36', panel: '#7a5434', germ: '#86c45a', germDark: '#5a9a3a',
    sky1: '#c9c08a', sky2: '#e6dcae', sky3: '#f2e8c8',
  };
  const L = { C };

  // ------------------------------------------------------------------ hats
  const baseHat = D.hat;
  D.hat = function (ctx, hat, t) {
    if (hat === 'stovepipe') {
      ell(ctx, 0, -64, 112, 20); fs(ctx, '#1c1a20', INK, 5);
      ctx.beginPath(); ctx.moveTo(-62, -66); ctx.lineTo(-70, -230); ctx.quadraticCurveTo(0, -244, 70, -230); ctx.lineTo(62, -66); ctx.closePath(); fs(ctx, '#2a2830', INK, 5);
      ctx.fillStyle = '#4a3a3a'; ctx.fillRect(-64, -96, 128, 22); ctx.strokeRect(-64, -96, 128, 22);
    } else if (hat === 'bonnet2') {
      ctx.beginPath(); ctx.moveTo(-100, 30); ctx.quadraticCurveTo(-118, -120, 0, -122); ctx.quadraticCurveTo(118, -120, 100, 30); ctx.quadraticCurveTo(84, -50, 0, -60); ctx.quadraticCurveTo(-84, -50, -100, 30); ctx.closePath(); fs(ctx, '#c97aa0', INK, 5);
      line(ctx, -90, 24, -30, 80, '#c97aa0', 8); ell(ctx, 70, -80, 20, 16); fs(ctx, '#f2c94c', INK, 3);
    } else baseHat(ctx, hat, t);
  };

  // ------------------------------------------------------------------ stink + overlays
  L.stink = (ctx, x, y, o = {}) => {
    const t = o.t || 0, a0 = o.alpha ?? 0.85, n = o.n || 3, h = o.h || 260, s = o.s || 1;
    if (a0 <= 0) return;
    ctx.save(); ctx.lineCap = 'round';
    for (let i = 0; i < n; i++) {
      const q = (t * 0.6 + i / n) % 1, a = Math.sin(q * Math.PI) * a0, dx = (i - (n - 1) / 2) * 50 * s;
      ctx.beginPath();
      for (let k = 0; k <= 16; k++) { const yy = y - q * h * 0.3 * s - k * (h / 16) * s, xx = x + dx + Math.sin(k * 0.9 + t * 4 + i) * 18 * s; k ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); }
      ctx.lineWidth = 16 * s; ctx.strokeStyle = `rgba(28,26,32,${a * 0.7})`; ctx.stroke();
      ctx.lineWidth = 9 * s; ctx.strokeStyle = `rgba(${C.stink},${a})`; ctx.stroke();
    }
    ctx.restore();
  };
  const facePt = (o) => { // face centre incl. the D.char lean (rotation about the feet)
    let [fx, fy] = root.ENG.focus(o, 'face');
    if (o.lean) { const dx = fx - o.x, dy = fy - (o.y - (o.jump || 0)), c = Math.cos(o.lean), sn = Math.sin(o.lean); fx = o.x + dx * c - dy * sn; fy = o.y - (o.jump || 0) + dx * sn + dy * c; }
    return [fx, fy];
  };
  L.facePt = facePt;
  L.green = (ctx, o, a = 1) => {
    if (a <= 0) return;
    const [fx, fy] = facePt(o), s = (o.s || 1) * (o.headScale || 1);
    ctx.save(); ell(ctx, fx, fy, 80 * s, 76 * s); ctx.clip();
    const g = ctx.createLinearGradient(0, fy - 70 * s, 0, fy + 80 * s); g.addColorStop(0, `rgba(120,190,70,0)`); g.addColorStop(0.45, `rgba(120,190,70,${0.55 * a})`); g.addColorStop(1, `rgba(90,160,50,${0.8 * a})`);
    ctx.fillStyle = g; ctx.fillRect(fx - 90 * s, fy - 90 * s, 180 * s, 180 * s); ctx.restore();
  };
  L.chops = (ctx, o) => {
    const [fx, fy] = facePt(o), s = (o.s || 1) * (o.headScale || 1);
    for (const sd of [-1, 1]) { // bushy side-whiskers from the ear down to the jaw
      ctx.beginPath(); ctx.moveTo(fx + sd * 76 * s, fy + 2 * s); ctx.quadraticCurveTo(fx + sd * 98 * s, fy + 34 * s, fx + sd * 70 * s, fy + 66 * s);
      ctx.quadraticCurveTo(fx + sd * 50 * s, fy + 58 * s, fx + sd * 58 * s, fy + 24 * s); ctx.closePath(); fs(ctx, '#3a2a22', INK, 4 * s);
    }
  };

  // ------------------------------------------------------------------ palace
  L.palace = (ctx, x, base, s = 1, o = {}) => {
    ctx.save(); ctx.translate(x, base); ctx.scale(s, s);
    const W = 900, H = 260;
    const g = ctx.createLinearGradient(0, -H, 0, 0); g.addColorStop(0, C.stoneLight); g.addColorStop(1, C.stoneDark);
    ctx.beginPath(); ctx.rect(-W / 2, -H, W, H); fs(ctx, g, INK, 6);
    for (let k = 0; k < 22; k++) { const wx = -W / 2 + 20 + k * 40; ctx.beginPath(); ctx.moveTo(wx, -40); ctx.lineTo(wx, -150); ctx.quadraticCurveTo(wx + 10, -170, wx + 20, -150); ctx.lineTo(wx + 20, -40); ctx.closePath(); fs(ctx, o.lit ? '#ffd88a' : '#4a5a6a', INK, 3); }
    for (let k = 0; k <= 22; k++) { const px = -W / 2 + k * 41; poly(ctx, [[px - 7, -H], [px, -H - 40], [px + 7, -H]]); fs(ctx, C.stoneDark, INK, 3); }
    // Victoria tower (left, square)
    ctx.beginPath(); ctx.rect(-W / 2 - 40, -H - 300, 160, 300 + H); fs(ctx, g, INK, 6);
    for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.rect(-W / 2 - 10 + k * 40, -H - 260, 22, 90); fs(ctx, '#4a5a6a', INK, 3); }
    for (const px of [-W / 2 - 40, -W / 2 + 120]) { poly(ctx, [[px - 10, -H - 300], [px, -H - 360], [px + 10, -H - 300]]); fs(ctx, C.stoneDark, INK, 3); }
    // clock tower (right, slender)
    const cx = W / 2 - 40;
    ctx.beginPath(); ctx.rect(cx - 50, -H - 380, 100, 380 + H); fs(ctx, g, INK, 6);
    ctx.beginPath(); ctx.rect(cx - 60, -H - 500, 120, 120); fs(ctx, C.stoneLight, INK, 6);
    ell(ctx, cx, -H - 440, 44, 44); fs(ctx, '#f4f0e0', INK, 5);
    const tt = o.t || 0; line(ctx, cx, -H - 440, cx + Math.cos(tt * 0.5 - 1.6) * 30, -H - 440 + Math.sin(tt * 0.5 - 1.6) * 30, INK, 5); line(ctx, cx, -H - 440, cx + 20, -H - 440, INK, 6);
    poly(ctx, [[cx - 62, -H - 500], [cx, -H - 660], [cx + 62, -H - 500]]); fs(ctx, '#4a5a6a', INK, 6);
    line(ctx, cx, -H - 660, cx, -H - 700, INK, 4);
    ctx.restore();
  };

  // ------------------------------------------------------------------ river scene
  L.thames = (ctx, o = {}) => {
    const t = o.t || 0, hz = o.horizon ?? 1100, sc = o.scroll || 0, st = o.stink ?? 1;
    D.sky(ctx, o.sky || [C.sky1, C.sky2, C.sky3], -500, -500, 2080, hz + 500);
    if (o.sun !== false) D.sun(ctx, o.sunX ?? 820, o.sunY ?? 260, 90, t, '255,210,120');
    if (o.palace !== false) L.palace(ctx, (o.palaceX ?? 560) - sc * 0.3, hz, o.palaceS ?? 0.9, { t });
    ctx.fillStyle = C.stoneDark; ctx.fillRect(-500, hz - 10, 2080, 30); line(ctx, -500, hz - 10, 1580, hz - 10, INK, 5); // embankment
    const g = ctx.createLinearGradient(0, hz + 20, 0, 2400); g.addColorStop(0, C.river); g.addColorStop(1, C.riverDark);
    ctx.fillStyle = g; ctx.fillRect(-500, hz + 20, 2080, 2600);
    for (let r = 0; r < 16; r++) { const q = r / 16, y = hz + 40 + q * q * 1000; for (let k = 0; k < 6; k++) { const x = ((k * 330 + r * 97 + t * 30 * (0.4 + q) - sc) % 2000 + 2000) % 2000 - 460; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 30 + q * 40, y - 8 - q * 8, x + 60 + q * 80, y); ctx.lineWidth = 3 + q * 4; ctx.strokeStyle = 'rgba(200,190,120,.35)'; ctx.stroke(); } }
    // floating junk + bubbles
    for (let k = 0; k < 7; k++) {
      const q = 0.25 + r2(k, 2) * 0.7, y = hz + 40 + q * q * 1000 + Math.sin(t * 2 + k) * 6, x = ((r2(k, 3) * 1700 + t * 25 - sc) % 1800 + 1800) % 1800 - 360, s = 0.4 + q;
      if (k % 3 === 0) { ctx.beginPath(); ctx.ellipse(x, y, 40 * s, 22 * s, 0.2, 0, TAU); fs(ctx, '#7a5a34', INK, 4); line(ctx, x - 30 * s, y, x + 30 * s, y, '#5a3e22', 4); }
      else if (k % 3 === 1) { ell(ctx, x, y, 26 * s, 10 * s); fs(ctx, '#5a5a2a', INK, 3); }
      const bq = (t * 1.3 + k * 0.37) % 1; ell(ctx, x + 50, y - bq * 20, 6 + bq * 8, 6 + bq * 8); fs(ctx, `rgba(200,210,140,${1 - bq})`, `rgba(28,26,32,${0.6 * (1 - bq)})`, 2);
    }
    if (st > 0) for (let k = 0; k < 6; k++) L.stink(ctx, ((k * 300 + 80 - sc * 0.7) % 1800 + 1800) % 1800 - 300, hz + 260 + (k % 2) * 220, { t: t + k * 0.3, alpha: 0.75 * st, h: 360, s: 0.9 + (k % 2) * 0.3 });
    if (o.haze) { ctx.fillStyle = `rgba(${C.stink},${0.18 * o.haze})`; ctx.fillRect(-500, -500, 2080, 3000); }
  };

  // ------------------------------------------------------------------ commons
  L.commons = (ctx, o = {}) => {
    const t = o.t || 0, fy = o.floor ?? 1300, wet = o.wet || 0;
    ctx.fillStyle = C.panel; ctx.fillRect(-500, -500, 2080, fy + 500);
    for (let x = -500; x < 1600; x += 90) line(ctx, x, fy - 420, x, fy, 'rgba(40,20,10,.35)', 5);
    line(ctx, -500, fy - 420, 1580, fy - 420, INK, 6);
    for (const wx of [-60, 400, 860]) {
      ctx.beginPath(); ctx.moveTo(wx, fy - 520); ctx.lineTo(wx, fy - 1000); ctx.quadraticCurveTo(wx + 110, fy - 1140, wx + 220, fy - 1000); ctx.lineTo(wx + 220, fy - 520); ctx.closePath(); fs(ctx, '#c9d8b0', INK, 6);
      line(ctx, wx + 110, fy - 1080, wx + 110, fy - 520, INK, 5); line(ctx, wx, fy - 760, wx + 220, fy - 760, INK, 5);
      for (const sd of [-1, 1]) { // curtains (wet = darker + drips)
        const cx = wx + 110 + sd * 140, col = wet ? shade('#a83a3a', -0.25 * wet) : '#a83a3a';
        ctx.beginPath(); ctx.moveTo(cx - 50, fy - 1060); ctx.lineTo(cx + 50, fy - 1060); ctx.quadraticCurveTo(cx + 20 * sd, fy - 760, cx + 50, fy - 480); ctx.lineTo(cx - 50, fy - 480); ctx.quadraticCurveTo(cx - 20 * sd, fy - 760, cx - 50, fy - 1060); fs(ctx, col, INK, 5);
        for (let k = 0; k < 3; k++) line(ctx, cx - 30 + k * 30, fy - 1040, cx - 30 + k * 30 + sd * 8, fy - 500, 'rgba(0,0,0,.18)', 4);
        if (wet > 0) for (let k = 0; k < 3; k++) { const q = (t * 1.5 + k / 3 + sd) % 1; ell(ctx, cx - 30 + k * 30, fy - 480 + q * 120, 6, 9); fs(ctx, `rgba(200,230,170,${wet * (1 - q)})`, null); }
      }
    }
    const fg = ctx.createLinearGradient(0, fy, 0, 2400); fg.addColorStop(0, '#6a4a2e'); fg.addColorStop(1, '#4a321e');
    ctx.fillStyle = fg; ctx.fillRect(-500, fy, 2080, 2600);
    if (o.benches !== false) for (const [y, s] of [[fy + 40, 0.8], [fy + 260, 1]]) { ctx.beginPath(); ctx.rect(-500, y - 120 * s, 2080, 70 * s); fs(ctx, C.bench, INK, 5); ctx.beginPath(); ctx.rect(-500, y - 50 * s, 2080, 50 * s); fs(ctx, C.benchDark, INK, 5); }
    line(ctx, -500, fy, 1580, fy, INK, 6);
  };

  // ------------------------------------------------------------------ street + pump
  L.pump = (ctx, x, y, s = 1, o = {}) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.beginPath(); ctx.rect(-50, -420, 100, 420); fs(ctx, '#2f3a40', INK, 6);
    ell(ctx, 0, -420, 64, 26); fs(ctx, '#3f4a50', INK, 5); ell(ctx, 0, -460, 30, 30); fs(ctx, '#3f4a50', INK, 5);
    poly(ctx, [[40, -260], [130, -250], [130, -226], [40, -232]]); fs(ctx, '#3f4a50', INK, 5); // spout
    if (o.handle !== false) { const a = o.pumpA || 0; ctx.save(); ctx.translate(-50, -340); ctx.rotate(-0.4 + a); line(ctx, 0, 0, -170, 0, INK, 20); line(ctx, 0, 0, -170, 0, '#4a5a60', 11); ctx.restore(); }
    if (o.water) { const g = ctx.createLinearGradient(0, -230, 0, 0); g.addColorStop(0, 'rgba(150,200,230,.9)'); g.addColorStop(1, 'rgba(150,200,230,.4)'); ctx.fillStyle = g; ctx.fillRect(116, -230, 14, 200); }
    ctx.beginPath(); ctx.rect(-70, -20, 140, 24); fs(ctx, '#5a6066', INK, 5);
    ctx.restore();
  };
  L.street = (ctx, o = {}) => {
    const t = o.t || 0, gy = o.ground ?? 1250, sc = o.scroll || 0;
    D.sky(ctx, o.sky || [C.sky1, C.sky2, C.sky3], -500, -500, 2080, gy + 500);
    for (let i = -2; i < 8; i++) {
      const x = i * 260 - 300 - sc * 0.6, w = 250, h = 560 + r2(i, 3) * 120;
      ctx.beginPath(); ctx.rect(x, gy - h, w, h); fs(ctx, i % 2 ? C.brick : C.brickDark, INK, 5);
      for (let r = 0; r < Math.floor(h / 22); r++) line(ctx, x, gy - h + r * 22, x + w, gy - h + r * 22, 'rgba(40,15,10,.18)', 2);
      for (let f = 0; f < 3; f++) for (let k = 0; k < 2; k++) { const wx = x + 40 + k * 110, wy = gy - h + 50 + f * 160; ctx.beginPath(); ctx.rect(wx, wy, 70, 110); fs(ctx, '#c9d4dc', INK, 4); line(ctx, wx + 35, wy, wx + 35, wy + 110, INK, 3); ctx.fillStyle = '#efe6d0'; ctx.fillRect(wx - 6, wy + 110, 82, 10); }
      ctx.beginPath(); ctx.rect(x + 160, gy - 150, 60, 150); fs(ctx, '#2f3a4a', INK, 4);
      poly(ctx, [[x - 6, gy - h], [x + w + 6, gy - h], [x + w - 10, gy - h - 40], [x + 10, gy - h - 40]]); fs(ctx, '#4a4a5a', INK, 4);
      ctx.beginPath(); ctx.rect(x + 30, gy - h - 80, 26, 50); fs(ctx, C.brickDark, INK, 3);
    }
    const g = ctx.createLinearGradient(0, gy, 0, 2400); g.addColorStop(0, '#9a9488'); g.addColorStop(1, '#6a6458');
    ctx.fillStyle = g; ctx.fillRect(-500, gy, 2080, 2600);
    for (let r = 0; r < 14; r++) { const q = r / 14, y = gy + 20 + q * q * 1100; line(ctx, -500, y, 1580, y, 'rgba(40,35,30,.2)', 2 + q * 4); }
    ctx.fillStyle = 'rgba(40,30,20,.35)'; ctx.fillRect(-500, gy - 4, 2080, 10);
    for (let k = 0; k < 3; k++) { const lx = ((k * 560 + 120 - sc * 0.8) % 1700 + 1700) % 1700 - 300; line(ctx, lx, gy + 10, lx, gy - 340, INK, 10); poly(ctx, [[lx - 24, gy - 340], [lx + 24, gy - 340], [lx + 16, gy - 400], [lx - 16, gy - 400]]); fs(ctx, '#f4e6b0', INK, 4); }
    if (o.pump) L.pump(ctx, o.pump[0], o.pump[1], o.pump[2] || 1, o.pumpOpts || {});
    if (o.haze) { ctx.fillStyle = `rgba(${C.stink},${0.18 * o.haze})`; ctx.fillRect(-500, -500, 2080, 3000); }
  };

  // ------------------------------------------------------------------ sewer
  L.sewer = (ctx, o = {}) => {
    const t = o.t || 0, cx = o.cx ?? 540, cy = o.cy ?? 1000;
    ctx.fillStyle = '#2a1a14'; ctx.fillRect(-500, -500, 2080, 3000);
    for (let k = 9; k >= 0; k--) { // arches receding
      const s = Math.pow(0.72, k), w = 1300 * s, h = 1500 * s, y0 = cy + 520 * s;
      ctx.beginPath(); ctx.moveTo(cx - w / 2, y0); ctx.lineTo(cx - w / 2, y0 - h * 0.55); ctx.quadraticCurveTo(cx, y0 - h * 1.15, cx + w / 2, y0 - h * 0.55); ctx.lineTo(cx + w / 2, y0); ctx.closePath();
      fs(ctx, k % 2 ? C.brick : C.brickDark, INK, Math.max(2, 6 * s));
      ctx.fillStyle = `rgba(0,0,0,${0.06 * k})`; ctx.fill();
    }
    ell(ctx, cx, cy - 80, 90, 120); ctx.fillStyle = '#0e0a08'; ctx.fill();
    // water channel
    poly(ctx, [[cx - 650, cy + 520], [cx + 650, cy + 520], [cx + 60, cy + 30], [cx - 60, cy + 30]]); const g = ctx.createLinearGradient(0, cy, 0, cy + 520); g.addColorStop(0, '#2a3a2a'); g.addColorStop(1, '#4a5a34'); ctx.fillStyle = g; ctx.fill();
    if (o.flow !== false) for (let k = 0; k < 10; k++) { const q = ((t * 0.5 + k / 10) % 1), y = lerp(cy + 40, cy + 510, q * q), hw = lerp(50, 600, q * q); line(ctx, cx - hw * 0.5, y, cx + hw * 0.3, y, 'rgba(190,200,130,.35)', 2 + q * 6); }
    if (o.lamp) { const gg = ctx.createRadialGradient(cx, cy + 200, 20, cx, cy + 200, 700); gg.addColorStop(0, 'rgba(255,200,120,.25)'); gg.addColorStop(1, 'rgba(255,200,120,0)'); ctx.fillStyle = gg; ctx.fillRect(-500, -500, 2080, 3000); }
  };

  // ------------------------------------------------------------------ map
  L.map = (ctx, o = {}) => {
    const p = clamp(o.p ?? 1), t = o.t || 0;
    ctx.fillStyle = '#e8dcb8'; ctx.fillRect(-500, -500, 2080, 3000);
    for (let k = 0; k < 40; k++) { ell(ctx, r2(k, 1) * 1600 - 260, r2(k, 2) * 2400 - 200, 40 + r2(k, 3) * 90, 30 + r2(k, 4) * 60); ctx.fillStyle = 'rgba(160,130,80,.08)'; ctx.fill(); }
    const river = (x) => 1000 + Math.sin(x * 0.006) * 120 + Math.sin(x * 0.013 + 1) * 50;
    // city blocks
    for (let k = 0; k < 60; k++) { const x = 60 + (k % 10) * 100, y = 560 + Math.floor(k / 10) * 160; if (Math.abs(y - river(x)) < 120) continue; ctx.beginPath(); ctx.rect(x, y, 70, 100); fs(ctx, 'rgba(150,120,90,.35)', 'rgba(90,70,50,.4)', 2); }
    ctx.beginPath(); for (let x = -300; x <= 1400; x += 20) ctx.lineTo(x, river(x)); ctx.lineWidth = 90; ctx.strokeStyle = '#7ea6b8'; ctx.stroke(); ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(28,26,32,.5)'; ctx.stroke();
    // intercepting sewers (north + south), drawn west -> east
    const xEnd = lerp(-100, 1250, p);
    for (const off of [-170, 170]) {
      ctx.beginPath(); for (let x = -100; x <= xEnd; x += 20) ctx.lineTo(x, river(x) + off); ctx.lineWidth = 22; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 12; ctx.strokeStyle = '#c8243c'; ctx.stroke();
      for (let x = 100; x < xEnd - 60; x += 260) { const y = river(x) + off, q = (t * 0.8 + x / 520) % 1; const ax = x + q * 120; D.label(ctx, '➜', ax, river(ax) + off - 2, { size: 44, color: '#ffffff', stroke: false }); }
    }
    if (o.labels !== false) { label(ctx, 'LONDON', 540, 430, { size: 80, color: '#5a3a22', stroke: false }); label(ctx, 'THAMES', 300, river(300) + 4, { size: 40, color: '#ffffff', stroke: false }); }
  };

  // ------------------------------------------------------------------ bill
  L.bill = (ctx, x, y, s = 1, o = {}) => {
    const op = ease.outCubic(clamp(o.open ?? 1)), H = 600 * op;
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
    ctx.beginPath(); ctx.rect(-260, -H / 2, 520, H); fs(ctx, '#f1e6c4', INK, 5);
    if (op > 0.5) {
      ctx.globalAlpha = clamp((op - 0.5) * 2);
      label(ctx, o.title || 'UNDANG-UNDANG', 0, -H / 2 + 70, { size: 46, color: '#5a1a1a', stroke: false });
      for (let k = 0; k < 6; k++) line(ctx, -200, -H / 2 + 140 + k * 46, k === 5 ? 40 : 200, -H / 2 + 140 + k * 46, 'rgba(60,40,20,.35)', 7);
      ctx.globalAlpha = 1;
    }
    for (const sy of [-1, 1]) { ell(ctx, 0, sy * H / 2, 280, 26); fs(ctx, '#e0cc98', INK, 5); }
    if (o.stamp) { const k = clamp(o.stamp), sc2 = lerp(2, 1, ease.outCubic(k)); ctx.save(); ctx.translate(0, 120); ctx.rotate(-0.18); ctx.scale(sc2, sc2); ctx.globalAlpha = clamp(k * 2); ctx.beginPath(); ctx.roundRect(-230, -60, 460, 120, 14); ctx.lineWidth = 12; ctx.strokeStyle = '#2f8a3a'; ctx.stroke(); label(ctx, o.stampText || 'DISAHKAN', 0, 4, { size: 72, color: '#2f8a3a', stroke: false }); ctx.restore(); }
    ctx.restore();
  };

  // ------------------------------------------------------------------ germ
  L.germ = (ctx, o) => {
    const t = o.t || 0, s = o.s || 1, ex = o.expr || 'neutral', seed = o.seed || 0;
    ctx.save(); ctx.translate(o.x, o.y - (o.jump || 0)); ctx.scale(s * (o.flip ? -1 : 1), s);
    if (o.shake) ctx.translate(noise1(t * 31 + seed) * o.shake * 10, noise1(t * 29 + seed) * o.shake * 8);
    const sq = (o.squash || 1) * (1 + Math.sin(t * 6 + seed) * 0.04);
    ctx.scale(1 / Math.sqrt(sq), sq);
    // cilia
    for (let k = 0; k < 14; k++) { const a = k / 14 * TAU + Math.sin(t * 5 + k) * 0.12; line(ctx, Math.cos(a) * 70, Math.sin(a) * 64, Math.cos(a) * 100, Math.sin(a) * 92, INK, 7); ell(ctx, Math.cos(a) * 102, Math.sin(a) * 94, 8, 8); fs(ctx, C.germDark, INK, 3); }
    // tail flagellum
    ctx.beginPath(); ctx.moveTo(-70, 20); for (let k = 1; k <= 10; k++) ctx.lineTo(-70 - k * 12, 20 + Math.sin(k * 0.9 - t * 10) * 14); ctx.lineWidth = 9; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 4; ctx.strokeStyle = C.germDark; ctx.stroke();
    ctx.beginPath(); for (let k = 0; k <= 30; k++) { const a = k / 30 * TAU, r = 1 + noise1(k * 0.7 + seed) * 0.05; ctx.lineTo(Math.cos(a) * 80 * r, Math.sin(a) * 72 * r); } ctx.closePath();
    const g = ctx.createRadialGradient(-20, -24, 6, 0, 0, 90); g.addColorStop(0, '#bfe88a'); g.addColorStop(1, C.germ); fs(ctx, g, INK, 6);
    for (const [sx, sy, r] of [[-40, 30, 10], [30, 40, 8], [44, -30, 7], [-50, -20, 6]]) { ell(ctx, sx, sy, r, r); ctx.fillStyle = 'rgba(70,120,40,.45)'; ctx.fill(); }
    // eyes
    const look = clamp(o.look ?? 0.3, -1, 1), es = o.eyeScale || (ex === 'shock' ? 1.4 : 1);
    for (const sd of [-1, 1]) {
      const exx = sd * 26, er = 20 * es;
      if (ex === 'laugh') { ctx.beginPath(); ctx.moveTo(exx - 16, -12); ctx.quadraticCurveTo(exx, -32, exx + 16, -12); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke(); continue; }
      if (ex === 'cry') { ctx.beginPath(); ctx.moveTo(exx - 16, -16); ctx.quadraticCurveTo(exx, -26, exx + 16, -16); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke(); const q = (t * 2 + sd) % 1; ell(ctx, exx + sd * 4, -6 + q * 50, 6, 9); fs(ctx, 'rgba(120,190,255,.9)', null); continue; }
      ell(ctx, exx, -16, er, er * 1.1); fs(ctx, '#ffffff', INK, 5);
      if (ex === 'dizzy') { ctx.beginPath(); for (let k = 0; k < 24; k++) { const a = k * 0.55 + t * 9 * sd, rr = k * 0.6; ctx.lineTo(exx + Math.cos(a) * rr, -16 + Math.sin(a) * rr); } ctx.lineWidth = 3.5; ctx.strokeStyle = INK; ctx.stroke(); continue; }
      const pr = ex === 'shock' ? 5 : 9;
      ell(ctx, exx + look * er * 0.45 + (ex === 'sneaky' ? sd * 0 + er * 0.4 : 0), -14, pr, pr * 1.1); ctx.fillStyle = INK; ctx.fill();
      if (ex === 'sneaky' || ex === 'smug') { ctx.beginPath(); ctx.ellipse(exx, -16, er + 2, er * 1.1 + 2, 0, Math.PI, 0); ctx.closePath(); fs(ctx, C.germDark, INK, 5); }
      if (ex === 'smug' || ex === 'sneaky') line(ctx, exx - 18, -40 + sd * 4, exx + 18, -40 - sd * 4, INK, 6);
    }
    // mouth
    ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.beginPath();
    if (ex === 'laugh') { ctx.moveTo(-28, 12); ctx.quadraticCurveTo(0, 56, 28, 12); ctx.closePath(); fs(ctx, '#5a1420', INK, 5); }
    else if (ex === 'shock') { ell(ctx, 0, 26, 12, 16); fs(ctx, '#5a1420', INK, 5); }
    else if (ex === 'cry' || ex === 'dizzy') { ctx.moveTo(-20, 32); ctx.quadraticCurveTo(0, 16, 20, 32); ctx.stroke(); }
    else if (ex === 'smug' || ex === 'sneaky') { ctx.moveTo(-24, 18); ctx.quadraticCurveTo(4, 34, 30, 10); ctx.stroke(); poly(ctx, [[14, 22], [22, 20], [19, 34]]); fs(ctx, '#ffffff', INK, 2); }
    else { ctx.moveTo(-18, 20); ctx.quadraticCurveTo(0, 32, 18, 20); ctx.stroke(); }
    ctx.restore();
  };

  D.london = L;
})(typeof window !== 'undefined' ? window : globalThis);
