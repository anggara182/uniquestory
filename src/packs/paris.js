/* =========================================================================
 * packs/paris.js — 1920s Paris pack (con-man stories, Belle Époque / Jazz Age)
 *   P.skyline    sky, Haussmann rows (cream stone, blue-grey mansards), Eiffel
 *                tower; o: ground, eiffelX, eiffelH, scroll, night, rust
 *   P.eiffel     lattice tower (x, base, h); o.rust 0..1, o.sign 'DIJUAL'
 *   P.suite      grand hotel salon: damask walls, tall window with the tower,
 *                chandelier, round table; o.floor
 *   P.letter     official letterhead + stamp; o.write 0..1 (lines appear)
 *   P.suitcase   suitcase, o.open 0..1 reveals stacked banknotes
 *   P.cash       banknote bundle
 *   P.newspaper  broadsheet with masthead/headline/picture callback
 * Hats added: 'fedora', 'cloche'. Story space 1080 x 1920.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, lerp, ease, rnd, noise1 } = root.ENG;
  const D = root.D, INK = D.INK, { ell, poly, fs, line, shade, label } = D;
  const r2 = (i, j = 0) => rnd(i * 13.7 + j * 91.3 + 0.5);
  const C = { stone: '#efe2c4', stoneDark: '#d6c39c', roof: '#6f7f96', roofDark: '#55637a', iron: '#7a5a3e', ironDark: '#5a3e2a', rust: '#c2602c', sky1: '#6fb0e8', sky2: '#cfe6f6', sky3: '#f8ecd6', money: '#9cc48a', moneyDark: '#6f9a5e' };
  const P = { C };

  // ------------------------------------------------------------------ hats
  const baseHat = D.hat;
  D.hat = function (ctx, hat, t) {
    if (hat === 'fedora') {
      ell(ctx, 0, -62, 128, 22); fs(ctx, '#2f2a2a', INK, 5);
      ctx.beginPath(); ctx.moveTo(-70, -64); ctx.quadraticCurveTo(-80, -140, -20, -136); ctx.quadraticCurveTo(0, -120, 20, -136); ctx.quadraticCurveTo(80, -140, 70, -64); ctx.closePath(); fs(ctx, '#3a3434', INK, 5);
      ctx.fillStyle = '#8e2230'; ctx.fillRect(-70, -84, 140, 18); ctx.strokeRect(-70, -84, 140, 18);
    } else if (hat === 'cloche') { // 1920s bell hat
      ctx.beginPath(); ctx.moveTo(-96, -10); ctx.quadraticCurveTo(-104, -128, 0, -128); ctx.quadraticCurveTo(104, -128, 96, -10); ctx.quadraticCurveTo(80, -40, 0, -46); ctx.quadraticCurveTo(-80, -40, -96, -10); ctx.closePath(); fs(ctx, '#7a3a6a', INK, 5);
      ctx.fillStyle = '#e8c547'; ctx.fillRect(-90, -60, 180, 12);
      ell(ctx, 66, -64, 18, 14); fs(ctx, '#e8c547', INK, 3);
    } else baseHat(ctx, hat, t);
  };

  // ------------------------------------------------------------------ tower
  P.eiffel = (ctx, x, base, h = 1000, o = {}) => {
    const w = h * 0.42, rust = o.rust || 0;
    ctx.save(); ctx.translate(x, base);
    const leg = (side) => {
      ctx.beginPath(); ctx.moveTo(side * w / 2, 0); ctx.quadraticCurveTo(side * w * 0.2, -h * 0.25, side * w * 0.09, -h * 0.55);
      ctx.lineTo(side * w * 0.035, -h * 0.9); ctx.lineTo(side * w * 0.015, -h * 0.9); ctx.lineTo(side * w * 0.05, -h * 0.55);
      ctx.quadraticCurveTo(side * w * 0.12, -h * 0.25, side * w * 0.3, 0); ctx.closePath(); fs(ctx, C.iron, INK, Math.max(3, h * 0.006));
    };
    leg(-1); leg(1);
    // arch + platforms
    ctx.beginPath(); ctx.moveTo(-w * 0.3, 0); ctx.quadraticCurveTo(0, -h * 0.26, w * 0.3, 0); ctx.lineWidth = h * 0.012; ctx.strokeStyle = INK; ctx.stroke();
    for (const [yy, ww, th] of [[0.22, 0.62, 0.035], [0.53, 0.25, 0.025], [0.88, 0.09, 0.02]]) { ctx.beginPath(); ctx.rect(-w * ww / 2, -h * yy, w * ww, h * th); fs(ctx, C.ironDark, INK, Math.max(3, h * 0.005)); }
    // lattice cross-hatching
    ctx.save(); ctx.globalAlpha = 0.45;
    for (let k = 0; k < 18; k++) { const y0 = -h * (0.02 + k * 0.05), q = -y0 / h, half = lerp(w / 2, w * 0.03, Math.pow(q / 0.9, 0.6)) * 0.85; line(ctx, -half, y0, half * 0.6, y0 - h * 0.05, INK, Math.max(1.5, h * 0.003)); line(ctx, half, y0, -half * 0.6, y0 - h * 0.05, INK, Math.max(1.5, h * 0.003)); }
    ctx.restore();
    // spire
    ctx.beginPath(); ctx.rect(-w * 0.02, -h, w * 0.04, h * 0.1); fs(ctx, C.ironDark, INK, 3); line(ctx, 0, -h, 0, -h * 1.05, INK, Math.max(2, h * 0.004));
    if (rust > 0) { // rust blotches
      for (let k = 0; k < 14; k++) { const q = r2(k, 3) * 0.85, side = k % 2 ? 1 : -1, hx = side * lerp(w * 0.35, w * 0.04, q) * (0.6 + r2(k, 5) * 0.3); ell(ctx, hx, -h * q, h * 0.02, h * 0.012); ctx.fillStyle = `rgba(194,96,44,${0.9 * rust})`; ctx.fill(); }
    }
    if (o.sign) { // "for sale" placard hanging from the first platform
      const sw = Math.sin((o.t || 0) * 2) * 0.05;
      ctx.save(); ctx.translate(0, -h * 0.64); ctx.rotate(sw); // hangs from the 2nd platform (clear of rooftops)
      const sgw = Math.max(w * 0.5, o.sign.length * h * 0.034);
      line(ctx, -w * 0.08, 0, -sgw * 0.4, h * 0.05, INK, 4); line(ctx, w * 0.08, 0, sgw * 0.4, h * 0.05, INK, 4);
      ctx.beginPath(); ctx.rect(-sgw / 2, h * 0.05, sgw, h * 0.1); fs(ctx, '#ffffff', INK, 6);
      label(ctx, o.sign, 0, h * 0.1, { size: h * 0.06, color: '#d8333a', stroke: false });
      ctx.restore();
    }
    ctx.restore();
  };

  // ------------------------------------------------------------------ skyline
  const building = (ctx, x, base, w, h, i, night) => {
    ctx.beginPath(); ctx.rect(x, base - h, w, h); fs(ctx, night ? '#6a6a7a' : (i % 2 ? C.stone : C.stoneDark), INK, 5);
    const mH = 90;
    poly(ctx, [[x - 6, base - h], [x + 14, base - h - mH], [x + w - 14, base - h - mH], [x + w + 6, base - h]]); fs(ctx, night ? '#3a4458' : C.roof, INK, 5);
    for (let d = 0; d < 3; d++) { const dx = x + 26 + d * (w - 52) / 2 - 14; ctx.beginPath(); ctx.rect(dx, base - h - mH + 26, 28, 40); fs(ctx, night ? '#ffd88a' : '#d9e6f0', INK, 3); }
    for (const cx of [x + 18, x + w - 30]) { ctx.beginPath(); ctx.rect(cx, base - h - mH - 34, 14, 34); fs(ctx, '#b8573a', INK, 3); }
    const floors = Math.floor((h - 40) / 110);
    for (let f = 0; f < floors; f++) for (let k = 0; k < 3; k++) {
      const wx = x + 22 + k * (w - 44) / 3, wy = base - h + 30 + f * 110;
      ctx.beginPath(); ctx.rect(wx, wy, (w - 44) / 3 - 18, 70); fs(ctx, night ? (r2(i * 10 + f * 3 + k) > 0.5 ? '#ffd88a' : '#3a4458') : '#9ab8cc', INK, 3);
      if (f === 1) line(ctx, wx - 6, wy + 74, wx + (w - 44) / 3 - 12, wy + 74, INK, 5); // balcony rail
    }
  };
  P.skyline = (ctx, o = {}) => {
    const t = o.t || 0, gy = o.ground ?? 1250, sc = o.scroll || 0, night = !!o.night;
    D.sky(ctx, o.sky || (night ? ['#141a3a', '#2a3366', '#5a4a7a'] : [C.sky1, C.sky2, C.sky3]), -500, -500, 2080, gy + 500);
    if (night) D.stars(ctx, t, 60, 3, gy - 300);
    else if (o.sun !== false) D.sun(ctx, o.sunX ?? 840, o.sunY ?? 250, 70, t, '255,236,170');
    if (!night) for (let i = 0; i < 3; i++) D.cloud(ctx, ((i * 600 + 100 + t * 10 - sc * 0.1) % 1900) - 400, 230 + i * 120, 0.8);
    if (o.eiffel !== false) P.eiffel(ctx, (o.eiffelX ?? 720) - sc * 0.2, gy - 200, o.eiffelH ?? 900, { rust: o.rust, sign: o.sign, t });
    for (let i = -2; i < 8; i++) { const w = 230 + r2(i, 2) * 50; building(ctx, i * 245 - 260 - sc * 0.6, gy, w, 380 + r2(i, 4) * 140, i + 5, night); }
    const g = ctx.createLinearGradient(0, gy, 0, 2400); g.addColorStop(0, night ? '#4a4a58' : '#c8bca8'); g.addColorStop(1, night ? '#2a2a34' : '#9a8e7c');
    ctx.fillStyle = g; ctx.fillRect(-500, gy, 2080, 2600);
    for (let r = 0; r < 14; r++) { const q = r / 14, y = gy + 20 + q * q * 1100; line(ctx, -500, y, 1580, y, 'rgba(60,50,40,.18)', 2 + q * 4); }
    ctx.fillStyle = 'rgba(40,30,20,.35)'; ctx.fillRect(-500, gy - 4, 2080, 10);
    for (let k = 0; k < 4; k++) { const lx = ((k * 420 + 160 - sc * 0.8) % 1700 + 1700) % 1700 - 300; line(ctx, lx, gy + 10, lx, gy - 300, INK, 10); ell(ctx, lx, gy - 310, 22, 30); fs(ctx, night ? '#ffe39a' : '#f4ecd0', INK, 4); } // street lamps
  };

  // ------------------------------------------------------------------ interior
  P.suite = (ctx, o = {}) => {
    const t = o.t || 0, fy = o.floor ?? 1300;
    ctx.fillStyle = '#7a2a3a'; ctx.fillRect(-500, -500, 2080, fy + 500);
    for (let y = -400; y < fy; y += 120) for (let x = -480 + ((y / 120) % 2) * 60; x < 1600; x += 120) { ell(ctx, x, y, 18, 26); ctx.fillStyle = 'rgba(255,200,120,.12)'; ctx.fill(); }
    ctx.fillStyle = '#f2e6c8'; ctx.fillRect(-500, fy - 140, 2080, 18); // dado rail
    // tall window with the tower outside
    ctx.save(); ctx.beginPath(); ctx.rect(330, fy - 900, 420, 640); ctx.clip();
    D.sky(ctx, [C.sky1, C.sky2, C.sky3], 330, fy - 900, 420, 700);
    P.eiffel(ctx, 560, fy - 260, 560, { t, rust: o.rust, sign: o.sign });
    ctx.restore();
    ctx.beginPath(); ctx.rect(330, fy - 900, 420, 640); fs(ctx, null, INK, 10); line(ctx, 540, fy - 900, 540, fy - 260, '#f2e6c8', 10); line(ctx, 330, fy - 600, 750, fy - 600, '#f2e6c8', 10);
    for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(540 + s * 260, fy - 940); ctx.quadraticCurveTo(540 + s * 200, fy - 600, 540 + s * 250, fy - 240); ctx.lineTo(540 + s * 300, fy - 240); ctx.lineTo(540 + s * 310, fy - 940); ctx.closePath(); fs(ctx, '#c9a227', INK, 5); }
    // chandelier
    line(ctx, 540, -500, 540, 140, INK, 6);
    ctx.beginPath(); ctx.moveTo(420, 160); ctx.quadraticCurveTo(540, 260, 660, 160); ctx.lineWidth = 10; ctx.strokeStyle = '#c9a227'; ctx.stroke();
    for (let k = 0; k < 5; k++) { const cx = 430 + k * 55, cy = 170 + Math.sin(k / 4 * Math.PI) * 40; line(ctx, cx, cy, cx, cy - 40, '#f4eedc', 8); ell(ctx, cx, cy - 52, 7, 12); fs(ctx, '#ffd36a', null); }
    const g = ctx.createRadialGradient(540, 200, 10, 540, 200, 500); g.addColorStop(0, 'rgba(255,220,150,.25)'); g.addColorStop(1, 'rgba(255,220,150,0)'); ctx.fillStyle = g; ctx.fillRect(40, -300, 1000, 1000);
    // floor
    const fg = ctx.createLinearGradient(0, fy, 0, 2400); fg.addColorStop(0, '#8a5a3a'); fg.addColorStop(1, '#5a3a24');
    ctx.fillStyle = fg; ctx.fillRect(-500, fy, 2080, 2600);
    for (let k = -10; k < 12; k++) line(ctx, 540 + k * 50, fy, 540 + k * 260, 2400, 'rgba(40,20,10,.3)', 4);
    line(ctx, -500, fy, 1580, fy, INK, 6);
    if (o.table) { ell(ctx, o.table[0], o.table[1], 260, 50); fs(ctx, '#f4f0e6', INK, 6); ctx.beginPath(); ctx.moveTo(o.table[0] - 250, o.table[1]); ctx.lineTo(o.table[0] - 230, o.table[1] + 120); ctx.lineTo(o.table[0] + 230, o.table[1] + 120); ctx.lineTo(o.table[0] + 250, o.table[1]); ctx.closePath(); fs(ctx, '#f4f0e6', INK, 6); }
  };

  // ------------------------------------------------------------------ props
  P.letter = (ctx, x, y, s = 1, o = {}) => {
    const w = o.write ?? 1;
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(30,20,10,.3)'; ctx.fillRect(-250, -330, 520, 700);
    ctx.beginPath(); ctx.rect(-260, -350, 520, 700); fs(ctx, '#fbf7ec', INK, 5);
    label(ctx, o.head || 'RÉPUBLIQUE FRANÇAISE', 0, -295, { size: 30, color: '#1f3a6a', stroke: false });
    line(ctx, -220, -265, 220, -265, '#1f3a6a', 3);
    label(ctx, o.title || 'KEMENTERIAN POS & TELEGRAF', 0, -225, { size: 26, color: '#1c1a20', stroke: false });
    const n = 7;
    for (let k = 0; k < n; k++) { const q = clamp(w * n - k); if (q > 0) line(ctx, -210, -150 + k * 48, -210 + (k === n - 1 ? 260 : 420) * q, -150 + k * 48, 'rgba(30,30,60,.55)', 7); }
    if (w > 0.95) { // stamp
      ctx.save(); ctx.translate(130, 230); ctx.rotate(-0.2); ell(ctx, 0, 0, 80, 80); ctx.lineWidth = 8; ctx.strokeStyle = 'rgba(200,40,50,.85)'; ctx.stroke();
      label(ctx, o.stamp || 'RESMI', 0, 2, { size: 34, color: 'rgba(200,40,50,.9)', stroke: false }); ctx.restore();
      ctx.beginPath(); ctx.moveTo(-200, 260); ctx.bezierCurveTo(-150, 200, -120, 300, -60, 240); ctx.bezierCurveTo(-20, 210, 0, 270, 40, 250); ctx.lineWidth = 5; ctx.strokeStyle = '#1f3a6a'; ctx.stroke(); // signature
    }
    ctx.restore();
  };
  P.cash = (ctx, x, y, s = 1, rot = 0) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.rect(-80, -40 - k * 6, 160, 80); fs(ctx, k === 2 ? C.money : C.moneyDark, INK, 4); }
    ell(ctx, 0, -52, 22, 22); fs(ctx, '#d9eccc', INK, 3); ctx.fillStyle = '#c9a227'; ctx.fillRect(-14, -94, 28, 84);
    ctx.restore();
  };
  P.suitcase = (ctx, x, y, s = 1, o = {}) => {
    const op = clamp(o.open || 0);
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.beginPath(); ctx.roundRect(-200, -150, 400, 150, 16); fs(ctx, '#8a5a32', INK, 6);
    if (op > 0) { for (let k = 0; k < 6; k++) P.cash(ctx, -130 + (k % 3) * 130, -140 - Math.floor(k / 3) * 34 - op * 20, 0.8, (k % 2 - 0.5) * 0.15); }
    ctx.save(); ctx.translate(0, -150); ctx.scale(1, lerp(1, -0.25, op));
    ctx.beginPath(); ctx.roundRect(-200, -110, 400, 110, 16); fs(ctx, '#9a6a3c', INK, 6);
    ctx.restore();
    ctx.beginPath(); ctx.roundRect(-50, -200 - (op ? 0 : 0), 100, 40, 16); ctx.lineWidth = 12; ctx.strokeStyle = INK; if (op < 0.2) ctx.stroke();
    for (const s2 of [-1, 1]) { ctx.fillStyle = '#c9a227'; ctx.fillRect(s2 * 130 - 12, -160, 24, 30); }
    ctx.restore();
  };
  P.newspaper = (ctx, o) => {
    const s = o.s || 1;
    ctx.save(); ctx.translate(o.x, o.y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(20,25,60,.3)'; ctx.fillRect(-300, -380, 620, 780);
    ctx.beginPath(); ctx.rect(-310, -400, 620, 780); fs(ctx, '#f2ead8', INK, 5);
    ctx.fillStyle = INK; ctx.font = '900 62px Georgia, "DejaVu Serif", serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(o.masthead || 'LE JOURNAL', 0, -330);
    line(ctx, -280, -285, 280, -285, INK, 5); line(ctx, -280, -272, 280, -272, INK, 2);
    ctx.font = '900 50px Inter, "Arial Black", sans-serif';
    const words = (o.headline || '').split(' '); let ln = '', yy = -215; const lines = [];
    for (const w of words) { const tst = ln ? ln + ' ' + w : w; if (ctx.measureText(tst).width > 540) { lines.push(ln); ln = w; } else ln = tst; }
    lines.push(ln); for (const l of lines) { ctx.fillText(l, 0, yy); yy += 58; }
    ctx.save(); ctx.beginPath(); ctx.rect(-280, yy - 10, 560, 300); fs(ctx, '#d8cfba', INK, 4); ctx.clip();
    if (o.picture) { ctx.translate(0, yy + 140); o.picture(ctx); }
    ctx.restore();
    for (let k = 0; k < 4; k++) line(ctx, -280, yy + 320 + k * 22, k === 3 ? 60 : 280, yy + 320 + k * 22, 'rgba(27,26,47,.35)', 8);
    ctx.restore();
  };

  D.paris = P;
})(typeof window !== 'undefined' ? window : globalThis);
