/* =========================================================================
 * packs/bubble.js — London 1720: the South Sea Bubble (Newton story)
 *   B.alley      Exchange Alley coffee house: wood panels, street window, price
 *                chalkboard, counter with coffee pots, benches; o.floor, o.sign
 *   B.mint       Royal Mint workshop: stone walls, arched window, furnace glow
 *   B.study      Newton's study: panelling, window (o.night → stars), shelves,
 *                desk with telescope + prism rainbow + apple; o.floor
 *   B.chart      share-price board (x, y, s): Jan ~£128 → summer ~£1,000 → crash.
 *                o.p 0..1 reveals the line along time, o.rocket at the rising tip,
 *                o.mark month index (dot + label), o.title
 *   B.cert       South Sea stock certificate (o.rot)
 *   B.coins      pile of gold coins (o.n)       B.bag   money bag with £
 *   B.press      coin screw-press (o.spin)      B.prism glass prism + rainbow
 *   B.bubble     iridescent soap bubble (x, y, r); o.pop 0..1 bursts it
 *   B.apple      the co-star: cartoon apple with big acting eyes, tiny limbs
 *                o: x,y(bottom) s t expr look jump squash flip tilt armL armR blush
 *                expr: neutral smug shock laugh worried dizzy wink
 *   B.focusApple framing helper ('body')
 *   B.wigFly     a periwig flying off (x, y, s, rot)
 * Hats added: 'periwig' (long curled wig), 'tricorne2' (black tricorne),
 * 'mobcap' (servant's frilled cap). Story space 1080 x 1920.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, lerp, ease, rnd, noise1 } = root.ENG;
  const D = root.D, INK = D.INK, { ell, poly, fs, line, shade, label } = D;
  const r2 = (i, j = 0) => rnd(i * 13.7 + j * 91.3 + 0.5);
  const TAU = Math.PI * 2;
  const C = {
    wood: '#8a5a36', woodDark: '#5e3c22', woodLight: '#b07a4a', plaster: '#e9dcc0', stone: '#a8a29a', stoneDark: '#7e7870',
    gold: '#f2c94c', goldDark: '#c9952a', paper: '#f4ead2', red: '#c8243c', wig: '#ece6da', wigShade: '#cfc6b6', apple: '#d8333a', appleDark: '#a8202c',
  };
  const B = { C };

  // ------------------------------------------------------------------ hats
  const wigCurls = (ctx) => {
    for (const sd of [-1, 1]) for (let k = 0; k < 5; k++) {
      const cx = sd * (78 + (k % 2) * 10), cy = -40 + k * 38;
      ell(ctx, cx, cy, 26, 22); fs(ctx, k % 2 ? C.wigShade : C.wig, INK, 4);
      ctx.beginPath(); ctx.arc(cx, cy, 10, 0.3, 3.6); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(28,26,32,.35)'; ctx.stroke();
    }
  };
  const baseHat = D.hat;
  D.hat = function (ctx, hat, t) {
    if (hat === 'periwig') { // long full-bottomed wig: crown + curls to the shoulders
      wigCurls(ctx);
      ctx.beginPath(); ctx.moveTo(-92, -10); ctx.quadraticCurveTo(-104, -118, 0, -122); ctx.quadraticCurveTo(104, -118, 92, -10);
      ctx.quadraticCurveTo(70, -70, 0, -62); ctx.quadraticCurveTo(-70, -70, -92, -10); ctx.closePath(); fs(ctx, C.wig, INK, 5);
      for (let k = 0; k < 5; k++) { ctx.beginPath(); ctx.arc(-56 + k * 28, -92 + Math.abs(k - 2) * 6, 12, 0.4, 3.4); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(28,26,32,.3)'; ctx.stroke(); }
    } else if (hat === 'tricorne2') {
      ctx.beginPath(); ctx.moveTo(-118, -58); ctx.quadraticCurveTo(-40, -150, 0, -118); ctx.quadraticCurveTo(40, -150, 118, -58);
      ctx.quadraticCurveTo(0, -82, -118, -58); ctx.closePath(); fs(ctx, '#26222a', INK, 5);
      ctx.beginPath(); ctx.moveTo(-112, -60); ctx.quadraticCurveTo(0, -84, 112, -60); ctx.lineWidth = 6; ctx.strokeStyle = C.gold; ctx.stroke();
    } else if (hat === 'mobcap') { // servant's frilled linen cap
      ctx.beginPath(); ctx.ellipse(0, -66, 86, 56, 0, Math.PI, 0); ctx.closePath(); fs(ctx, '#f7f4ec', INK, 5);
      ctx.beginPath(); for (let k = 0; k <= 12; k++) { const x = -96 + k * 16; ctx.lineTo(x, -60 + (k % 2 ? 10 : 0)); } ctx.lineTo(96, -50); ctx.lineTo(-96, -50); ctx.closePath(); fs(ctx, '#ffffff', INK, 4);
      line(ctx, -60, -64, 60, -64, '#c86a7a', 5);
    } else baseHat(ctx, hat, t);
  };

  // ------------------------------------------------------------------ rooms
  const panels = (ctx, y0, y1, col = C.wood) => {
    ctx.fillStyle = col; ctx.fillRect(-500, y0, 2080, y1 - y0);
    for (let x = -480; x < 1600; x += 180) { ctx.beginPath(); ctx.rect(x + 14, y0 + 20, 150, y1 - y0 - 40); fs(ctx, shade(col, 0.06), 'rgba(28,26,32,.45)', 4); }
  };
  const floorBoards = (ctx, fy, col = '#7a4e2e') => {
    const g = ctx.createLinearGradient(0, fy, 0, 2400); g.addColorStop(0, col); g.addColorStop(1, shade(col, -0.35));
    ctx.fillStyle = g; ctx.fillRect(-500, fy, 2080, 2600);
    for (let k = -12; k < 14; k++) line(ctx, 540 + k * 46, fy, 540 + k * 240, 2400, 'rgba(30,15,5,.3)', 4);
    line(ctx, -500, fy, 1580, fy, INK, 6);
  };
  B.alley = (ctx, o = {}) => {
    const t = o.t || 0, fy = o.floor ?? 1300;
    ctx.fillStyle = C.plaster; ctx.fillRect(-500, -500, 2080, fy + 500);
    for (let x = -500; x < 1600; x += 160) line(ctx, x, -500, x, fy - 420, 'rgba(90,60,30,.12)', 5);
    // street window
    ctx.save(); ctx.beginPath(); ctx.rect(560, fy - 900, 380, 420); ctx.clip();
    D.sky(ctx, ['#9cc4e4', '#d8e8f2', '#efe8d8'], 560, fy - 900, 380, 420);
    for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.rect(560 + k * 100, fy - 820 + (k % 2) * 40, 90, 400); fs(ctx, k % 2 ? '#b8574a' : '#c9a07a', INK, 4); for (let j = 0; j < 3; j++) { ctx.beginPath(); ctx.rect(575 + k * 100, fy - 780 + j * 90 + (k % 2) * 40, 26, 40); fs(ctx, '#f2e6c0', INK, 2); } }
    ctx.restore();
    ctx.beginPath(); ctx.rect(560, fy - 900, 380, 420); fs(ctx, null, INK, 10);
    for (const xx of [687, 813]) line(ctx, xx, fy - 900, xx, fy - 480, INK, 6); line(ctx, 560, fy - 690, 940, fy - 690, INK, 6);
    // price chalkboard
    ctx.beginPath(); ctx.rect(110, fy - 900, 360, 300); fs(ctx, '#2c3a30', C.woodDark, 14);
    label(ctx, 'SOUTH SEA', 290, fy - 850, { size: 40, color: '#f4f0e6', stroke: false });
    label(ctx, o.price || '£ ↑↑↑', 290, fy - 760, { size: 70, color: '#ffe08a', stroke: false });
    line(ctx, 150, fy - 700, 430, fy - 700, 'rgba(244,240,230,.5)', 4);
    // hanging sign
    line(ctx, 540, -500, 540, fy - 1010, INK, 5);
    ctx.beginPath(); ctx.roundRect(390, fy - 1010, 300, 80, 10); fs(ctx, C.woodDark, INK, 5);
    label(ctx, o.sign || 'EXCHANGE ALLEY', 540, fy - 970, { size: 34, color: C.gold, stroke: false });
    panels(ctx, fy - 400, fy, C.wood);
    // counter with coffee pots
    ctx.beginPath(); ctx.rect(-500, fy - 230, 2080, 26); fs(ctx, C.woodLight, INK, 5);
    for (const [px, k] of [[150, 0], [260, 1], [880, 2]]) {
      const bx = px, by = fy - 230;
      ctx.beginPath(); ctx.moveTo(bx - 30, by); ctx.lineTo(bx - 22, by - 80); ctx.quadraticCurveTo(bx, by - 104, bx + 22, by - 80); ctx.lineTo(bx + 30, by); ctx.closePath(); fs(ctx, '#c9952a', INK, 4);
      line(ctx, bx + 26, by - 60, bx + 52, by - 76, INK, 6);
      const q = (t * 0.6 + k / 3) % 1; ell(ctx, bx + 4 + noise1(t + k) * 8, by - 120 - q * 90, 10 + q * 16, 10 + q * 14); ctx.fillStyle = `rgba(255,255,255,${0.6 * (1 - q)})`; ctx.fill();
    }
    floorBoards(ctx, fy);
  };
  B.mint = (ctx, o = {}) => {
    const t = o.t || 0, fy = o.floor ?? 1300;
    ctx.fillStyle = C.stone; ctx.fillRect(-500, -500, 2080, fy + 500);
    for (let y = -480, r = 0; y < fy; y += 80, r++) for (let x = -500 + (r % 2) * 70; x < 1600; x += 140) { ctx.beginPath(); ctx.rect(x, y, 134, 74); fs(ctx, r2(x, y) > 0.5 ? C.stone : shade(C.stone, -0.06), 'rgba(28,26,32,.25)', 3); }
    // arched window
    ctx.beginPath(); ctx.moveTo(380, fy - 520); ctx.lineTo(380, fy - 860); ctx.quadraticCurveTo(540, fy - 1010, 700, fy - 860); ctx.lineTo(700, fy - 520); ctx.closePath(); fs(ctx, '#cfe2ee', INK, 8);
    line(ctx, 540, fy - 940, 540, fy - 520, INK, 6); line(ctx, 380, fy - 700, 700, fy - 700, INK, 6);
    // furnace glow at the right
    const g = ctx.createRadialGradient(1000, fy - 160, 20, 1000, fy - 160, 520); g.addColorStop(0, `rgba(255,150,60,${0.55 + 0.1 * Math.sin(t * 7)})`); g.addColorStop(1, 'rgba(255,150,60,0)');
    ctx.fillStyle = g; ctx.fillRect(400, fy - 700, 1100, 900);
    ctx.beginPath(); ctx.moveTo(880, fy); ctx.lineTo(880, fy - 300); ctx.quadraticCurveTo(1000, fy - 380, 1120, fy - 300); ctx.lineTo(1120, fy); ctx.closePath(); fs(ctx, '#5a4a40', INK, 6);
    ctx.beginPath(); ctx.roundRect(930, fy - 200, 140, 120, 30); fs(ctx, `rgb(255,${150 + 40 * Math.sin(t * 9)},60)`, INK, 5);
    floorBoards(ctx, fy, '#6e5a48');
    label(ctx, o.sign || 'ROYAL MINT', 540, fy - 1080, { size: 52, color: '#f4f0e6' });
  };
  B.study = (ctx, o = {}) => {
    const t = o.t || 0, fy = o.floor ?? 1300, night = !!o.night;
    ctx.fillStyle = night ? '#3a2e2a' : '#6e4a30'; ctx.fillRect(-500, -500, 2080, fy + 500);
    panels(ctx, -500, fy - 900, night ? '#3a2e2a' : '#6e4a30');
    // window
    ctx.save(); ctx.beginPath(); ctx.rect(620, fy - 1000, 340, 460); ctx.clip();
    if (night) { ctx.fillStyle = '#141a3a'; ctx.fillRect(620, fy - 1000, 340, 460); D.stars(ctx, t, 40, 7, fy - 500); D.moon(ctx, 860, fy - 900, 40); }
    else D.sky(ctx, ['#6fb0e8', '#cfe6f6', '#f6ead0'], 620, fy - 1000, 340, 460);
    ctx.restore();
    ctx.beginPath(); ctx.rect(620, fy - 1000, 340, 460); fs(ctx, null, INK, 10); line(ctx, 790, fy - 1000, 790, fy - 540, INK, 6); line(ctx, 620, fy - 770, 960, fy - 770, INK, 6);
    // bookshelf
    ctx.beginPath(); ctx.rect(60, fy - 1080, 420, 640); fs(ctx, C.woodDark, INK, 6);
    for (let r = 0; r < 4; r++) {
      line(ctx, 60, fy - 1080 + 160 * (r + 1), 480, fy - 1080 + 160 * (r + 1), INK, 8);
      for (let k = 0, x = 80; x < 460; k++) { const w = 22 + r2(k, r) * 18, h = 100 + r2(k + 9, r) * 40; ctx.beginPath(); ctx.rect(x, fy - 1080 + 160 * (r + 1) - h, w, h); fs(ctx, ['#8e2230', '#2f5a8a', '#3a6a3a', '#c9952a', '#5a3a6a'][(k + r) % 5], INK, 3); x += w + 3; }
    }
    // desk + props
    ctx.beginPath(); ctx.rect(-500, fy - 260, 2080, 30); fs(ctx, C.woodLight, INK, 5);
    B.prism(ctx, 700, fy - 300, 0.9, { t, beam: o.beam ?? 1 });
    // telescope on a tripod
    for (const d of [-1, 0, 1]) line(ctx, 920, fy - 330, 920 + d * 50, fy - 232, INK, 7);
    ctx.save(); ctx.translate(920, fy - 340); ctx.rotate(-0.55); ctx.beginPath(); ctx.roundRect(-40, -18, 220, 36, 10); fs(ctx, C.goldDark, INK, 5); ctx.beginPath(); ctx.roundRect(150, -24, 50, 48, 8); fs(ctx, C.gold, INK, 5); ctx.restore();
    ell(ctx, 330, fy - 278, 32, 30); fs(ctx, C.apple, INK, 4); line(ctx, 330, fy - 306, 334, fy - 324, INK, 5); // apple on the desk
    for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.rect(120 + k * 10, fy - 300 - k * 22, 150, 22); fs(ctx, ['#8e2230', '#2f5a8a', '#c9952a'][k], INK, 3); }
    floorBoards(ctx, fy, night ? '#4a3426' : '#7a4e2e');
  };

  // ------------------------------------------------------------------ props
  const PRICES = [128, 150, 180, 330, 500, 750, 1000, 950, 800, 400, 200, 150];
  B.price = (q) => { const x = clamp(q) * 11, i = Math.floor(x), f = x - i; return lerp(PRICES[i], PRICES[Math.min(11, i + 1)], f); };
  B.chart = (ctx, x, y, s = 1, o = {}) => {
    const p = clamp(o.p ?? 1), W = 820, H = 620;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.rot || 0);
    ctx.fillStyle = 'rgba(28,26,32,.25)'; ctx.fillRect(-W / 2 + 14, -H / 2 + 16, W, H);
    ctx.beginPath(); ctx.rect(-W / 2, -H / 2, W, H); fs(ctx, C.paper, INK, 6);
    label(ctx, o.title || 'SAHAM SOUTH SEA · 1720', 0, -H / 2 + 46, { size: 38, color: INK, stroke: false });
    const x0 = -W / 2 + 90, x1 = W / 2 - 50, y0 = H / 2 - 70, y1 = -H / 2 + 100;
    for (let k = 0; k <= 4; k++) { const yy = lerp(y0, y1, k / 4); line(ctx, x0, yy, x1, yy, 'rgba(47,111,214,.18)', 3); ctx.fillStyle = INK; ctx.font = '600 22px Inter, sans-serif'; ctx.textAlign = 'right'; ctx.textBaseline = 'middle'; ctx.fillText('£' + k * 250, x0 - 12, yy); }
    line(ctx, x0, y0, x1, y0, INK, 5); line(ctx, x0, y0, x0, y1, INK, 5);
    ctx.font = '600 22px Inter, sans-serif'; ctx.textAlign = 'center';
    for (const [m, txt] of [[0, 'JAN'], [5, 'JUN'], [8, 'SEP'], [11, 'DES']]) ctx.fillText(txt, lerp(x0, x1, m / 11), y0 + 30);
    const px = (q) => lerp(x0, x1, q), py = (v) => lerp(y0, y1, v / 1000);
    ctx.beginPath(); const N = 80;
    for (let k = 0; k <= N; k++) { const q = (k / N) * p; const xx = px(q), yy = py(B.price(q)); k ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); }
    ctx.lineWidth = 16; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 9; ctx.strokeStyle = p > 6 / 11 && B.price(p) < B.price(p - 0.02) ? '#d8333a' : '#2f9a4a'; ctx.stroke();
    const tx = px(p), ty = py(B.price(p));
    if (o.rocket && p > 0.02) { // rocket at the tip, pointing along the line
      const dy = py(B.price(Math.min(1, p + 0.01))) - ty, ang = Math.atan2(dy, px(p + 0.01) - tx);
      ctx.save(); ctx.translate(tx, ty); ctx.rotate(ang);
      poly(ctx, [[30, 0], [-10, -16], [-26, -16], [-26, 16], [-10, 16]]); fs(ctx, '#f4f0e6', INK, 4);
      poly(ctx, [[-26, -10], [-44, 0], [-26, 10]]); fs(ctx, '#ff8a2a', INK, 3);
      ctx.restore();
    } else { ell(ctx, tx, ty, 13, 13); fs(ctx, '#ffd23f', INK, 4); }
    if (o.mark !== undefined) { const q = o.mark / 11, xx = px(q), yy = py(B.price(q)); ell(ctx, xx, yy, 20, 20); fs(ctx, '#ffd23f', INK, 5); if (o.markText) { const dx = o.markDx ?? 120; label(ctx, o.markText, xx + dx, yy + (o.markDy ?? 0), { size: 40, color: '#d8333a' }); } }
    ctx.restore();
  };
  B.cert = (ctx, x, y, s = 1, o = {}) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
    ctx.beginPath(); ctx.rect(-170, -115, 340, 230); fs(ctx, C.paper, INK, 5);
    ctx.beginPath(); ctx.rect(-152, -97, 304, 194); fs(ctx, null, '#8a5a2a', 3);
    label(ctx, 'SOUTH SEA', 0, -60, { size: 34, color: '#1f3a6a', stroke: false });
    label(ctx, 'COMPANY', 0, -24, { size: 26, color: '#1f3a6a', stroke: false });
    for (let k = 0; k < 3; k++) line(ctx, -110, 16 + k * 20, k === 2 ? 20 : 110, 16 + k * 20, 'rgba(60,40,20,.4)', 5);
    ell(ctx, 110, 70, 26, 26); fs(ctx, C.red, INK, 4);
    ctx.restore();
  };
  B.coins = (ctx, x, y, s = 1, o = {}) => {
    const n = o.n ?? 12;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    for (let k = 0; k < n; k++) { const row = Math.floor(Math.sqrt(k * 2)), cx = (r2(k, 3) - 0.5) * (120 - row * 18), cy = -row * 22; ell(ctx, cx, cy, 34, 12); fs(ctx, C.gold, INK, 3); ell(ctx, cx, cy - 2, 22, 6); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fill(); }
    ctx.restore();
  };
  B.bag = (ctx, x, y, s = 1) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.beginPath(); ctx.moveTo(-30, -120); ctx.quadraticCurveTo(-100, -40, -80, 10); ctx.quadraticCurveTo(0, 40, 80, 10); ctx.quadraticCurveTo(100, -40, 30, -120); ctx.closePath(); fs(ctx, '#c9a26a', INK, 5);
    ctx.beginPath(); ctx.moveTo(-40, -120); ctx.lineTo(-20, -150); ctx.lineTo(20, -150); ctx.lineTo(40, -120); fs(ctx, '#b08850', INK, 4);
    line(ctx, -36, -122, 36, -122, '#7a3a2a', 8);
    label(ctx, '£', 0, -40, { size: 70, color: '#5a3a1a', stroke: false });
    ctx.restore();
  };
  B.press = (ctx, x, y, s = 1, o = {}) => {
    const sp = o.spin || 0;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.beginPath(); ctx.rect(-140, -60, 280, 60); fs(ctx, '#4a4a52', INK, 5);
    ctx.beginPath(); ctx.moveTo(-120, -60); ctx.lineTo(-90, -420); ctx.lineTo(90, -420); ctx.lineTo(120, -60); ctx.lineTo(70, -60); ctx.lineTo(50, -360); ctx.lineTo(-50, -360); ctx.lineTo(-70, -60); ctx.closePath(); fs(ctx, '#5a5a62', INK, 6);
    line(ctx, 0, -420, 0, -110 + Math.abs(Math.sin(sp)) * 30, INK, 26); line(ctx, 0, -420, 0, -110 + Math.abs(Math.sin(sp)) * 30, '#8a8a92', 14);
    const a = Math.cos(sp) * 260;
    line(ctx, -a, -440, a, -440, INK, 18); line(ctx, -a, -440, a, -440, '#8a8a92', 9);
    for (const sd of [-1, 1]) { ell(ctx, sd * a, -440, 26, 26); fs(ctx, '#5a5a62', INK, 5); }
    ctx.restore();
  };
  B.prism = (ctx, x, y, s = 1, o = {}) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    if (o.beam) {
      line(ctx, -260, -130, 0, -40, 'rgba(255,255,240,.85)', 10);
      ['#e8453a', '#ff9a2a', '#ffd23f', '#4ab84a', '#3f7fc4', '#7a4ab8'].forEach((c, k) => { ctx.beginPath(); ctx.moveTo(20, -40); ctx.lineTo(260, -120 + k * 22); ctx.lineTo(260, -100 + k * 22); ctx.closePath(); ctx.fillStyle = c; ctx.globalAlpha = 0.75; ctx.fill(); ctx.globalAlpha = 1; });
    }
    poly(ctx, [[0, -120], [70, 10], [-70, 10]]); fs(ctx, 'rgba(210,235,255,.8)', INK, 5);
    line(ctx, -10, -90, -40, -10, 'rgba(255,255,255,.8)', 6);
    ctx.restore();
  };
  B.bubble = (ctx, x, y, r, o = {}) => {
    const t = o.t || 0, pop = clamp(o.pop || 0);
    if (pop > 0) { // droplets fly outward, ring fades
      const a = 1 - pop;
      for (let k = 0; k < 18; k++) { const ang = k / 18 * TAU + r2(k, 2), d = r * (1 + pop * 0.8); ell(ctx, x + Math.cos(ang) * d, y + Math.sin(ang) * d, 10 * a + 2, 10 * a + 2); fs(ctx, `rgba(160,210,255,${a})`, `rgba(28,26,32,${a * 0.6})`, 2); }
      return;
    }
    const wob = 1 + Math.sin(t * 3) * 0.02;
    ctx.save(); ctx.translate(x, y); ctx.scale(wob, 2 - wob);
    const g = ctx.createRadialGradient(-r * 0.3, -r * 0.3, r * 0.1, 0, 0, r);
    g.addColorStop(0, 'rgba(255,255,255,.08)'); g.addColorStop(0.8, 'rgba(160,220,255,.12)'); g.addColorStop(1, 'rgba(200,160,255,.35)');
    ell(ctx, 0, 0, r, r); ctx.fillStyle = g; ctx.fill();
    const rg = ctx.createLinearGradient(-r, -r, r, r); ['#ff7aa8', '#ffd23f', '#6fe0a0', '#6fb8ff', '#b88aff'].forEach((c, k) => rg.addColorStop(k / 4, c));
    ell(ctx, 0, 0, r, r); ctx.lineWidth = 8; ctx.strokeStyle = rg; ctx.stroke(); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(28,26,32,.5)'; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(-r * 0.45, -r * 0.45, r * 0.22, r * 0.1, -0.8, 0, TAU); ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.fill();
    ctx.restore();
  };
  B.wigFly = (ctx, x, y, s = 1, rot = 0) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    wigCurls(ctx);
    ctx.beginPath(); ctx.ellipse(0, -66, 96, 58, 0, Math.PI, 0); ctx.closePath(); fs(ctx, C.wig, INK, 5);
    ctx.restore();
  };

  // ------------------------------------------------------------------ apple co-star
  B.apple = (ctx, o) => {
    const t = o.t || 0, s = o.s || 1, ex = o.expr || 'neutral';
    const jump = (o.jump || 0) / s, shK = 1 / (1 + jump / 200);
    ctx.save(); ctx.translate(o.x, o.y); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.fillStyle = `rgba(0,0,0,${0.2 * shK})`; ell(ctx, 0, 4, 70 * shK, 12 * shK); ctx.fill();
    ctx.translate(0, -jump);
    if (o.flip) ctx.scale(-1, 1);
    const sq = o.squash || 1; if (sq !== 1) ctx.scale(1 / Math.sqrt(sq), sq);
    if (o.tilt) ctx.rotate(o.tilt);
    // legs
    const wk = o.walk ? Math.sin(t * 10) * 14 : 0;
    for (const d of [-1, 1]) { line(ctx, d * 26, -40, d * 30 + wk * d, -4, INK, 8); ell(ctx, d * 34 + wk * d, -2, 14, 7); ctx.fillStyle = INK; ctx.fill(); }
    // arms
    for (const [d, a] of [[-1, o.armL ?? 0.5], [1, o.armR ?? 0.5]]) { const sx = d * 74, sy = -120; line(ctx, sx, sy, sx + d * Math.sin(a) * 60, sy + Math.cos(a) * 60, INK, 8); ell(ctx, sx + d * Math.sin(a) * 64, sy + Math.cos(a) * 64, 9, 9); fs(ctx, '#f4f0e6', INK, 3); }
    // body
    ctx.beginPath(); ctx.moveTo(0, -196); ctx.bezierCurveTo(-60, -230, -110, -170, -96, -110); ctx.bezierCurveTo(-86, -50, -40, -24, 0, -40); ctx.bezierCurveTo(40, -24, 86, -50, 96, -110); ctx.bezierCurveTo(110, -170, 60, -230, 0, -196); ctx.closePath();
    const g = ctx.createRadialGradient(-34, -150, 10, 0, -110, 120); g.addColorStop(0, '#ff6a6a'); g.addColorStop(1, C.appleDark); fs(ctx, g, INK, 6);
    ctx.beginPath(); ctx.ellipse(-44, -160, 16, 8, -0.6, 0, TAU); ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.fill();
    line(ctx, 0, -196, 8, -236, INK, 9); line(ctx, 0, -196, 8, -236, '#6a4a2a', 4);
    ctx.save(); ctx.translate(10, -228); ctx.rotate(-0.5 + Math.sin(t * 3) * 0.1); ctx.beginPath(); ctx.ellipse(26, 0, 28, 12, 0, 0, TAU); fs(ctx, '#5aa84a', INK, 4); ctx.restore();
    if (o.blush) for (const d of [-1, 1]) { ell(ctx, d * 54, -96, 14, 8); ctx.fillStyle = 'rgba(255,170,190,.7)'; ctx.fill(); }
    // eyes
    const lk = (o.look || 0) * 6, es = ex === 'shock' ? 1.35 : 1;
    for (const d of [-1, 1]) {
      const exx = d * 30, ey = -128;
      if (ex === 'laugh' || (ex === 'wink' && d === 1)) { ctx.beginPath(); ctx.arc(exx, ey + 4, 13, Math.PI * 1.1, Math.PI * 1.9); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke(); continue; }
      ell(ctx, exx, ey, 17 * es, 20 * es); fs(ctx, '#ffffff', INK, 4);
      if (ex === 'dizzy') { ctx.beginPath(); for (let k = 0; k < 24; k++) { const a = k * 0.55 + t * 8 * d, rr = k * 0.6; ctx.lineTo(exx + Math.cos(a) * rr, ey + Math.sin(a) * rr); } ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke(); continue; }
      const pr = ex === 'shock' ? 4 : 8; ell(ctx, exx + lk, ey + 2, pr, pr + 1); ctx.fillStyle = INK; ctx.fill(); ell(ctx, exx + lk - 2, ey - 2, 2.5, 2.5); ctx.fillStyle = '#fff'; ctx.fill();
      if (ex === 'smug') { ctx.beginPath(); ctx.ellipse(exx, ey, 18, 21, 0, Math.PI, 0); ctx.closePath(); fs(ctx, C.appleDark, INK, 4); }
      if (ex === 'worried') line(ctx, exx - 14, ey - 24 - d * 4, exx + 14, ey - 24 + d * 4, INK, 5);
    }
    // mouth
    const my = -84;
    ctx.lineWidth = 6; ctx.strokeStyle = INK;
    if (ex === 'shock') { ell(ctx, 0, my + 4, 12, 15); fs(ctx, '#3a1418', INK, 4); }
    else if (ex === 'laugh') { ctx.beginPath(); ctx.moveTo(-26, my - 4); ctx.quadraticCurveTo(0, my + 34, 26, my - 4); ctx.closePath(); fs(ctx, '#5a1420', INK, 4); }
    else if (ex === 'worried') { ctx.beginPath(); ctx.moveTo(-16, my + 6); ctx.quadraticCurveTo(0, my - 6, 16, my + 6); ctx.stroke(); }
    else if (ex === 'smug' || ex === 'wink') { ctx.beginPath(); ctx.moveTo(-18, my); ctx.quadraticCurveTo(6, my + 12, 24, my - 8); ctx.stroke(); }
    else if (ex === 'dizzy') { ctx.beginPath(); ctx.moveTo(-18, my); for (let k = 1; k <= 6; k++) ctx.lineTo(-18 + k * 6, my + (k % 2 ? 5 : -5)); ctx.stroke(); }
    else { ctx.beginPath(); ctx.moveTo(-16, my); ctx.quadraticCurveTo(0, my + 12, 16, my); ctx.stroke(); }
    ctx.restore();
  };
  B.focusApple = (o) => [o.x, o.y - (o.jump || 0) - 120 * (o.s || 1)];

  D.bubble = B;
})(typeof window !== 'undefined' ? window : globalThis);
