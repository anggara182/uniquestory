/* =========================================================================
 * packs/medieval.js — late-medieval / Renaissance European town (1400–1600)
 *   M.street     sky, pink-sandstone cathedral spire, half-timbered houses,
 *                cobblestones; o: ground, spireX, scroll, warm, bunting
 *   M.hall       guild-hall interior: beams, tall windows, banners, plank floor
 *   M.stage      wooden stage with steps + bunting
 *   M.drum       side drum (o.hit 0..1 squashes the head)
 *   M.shawm      conical double-reed pipe
 *   M.chapel     grotto shrine: stone arch, saint statue, candles, warm glow
 *   M.decree     parchment with title, text lines and red wax seal (o.open)
 *   M.calendar   hanging day counter page
 * Hats added: 'coif' (linen cap), 'beret' (flat cap + feather), 'hood'
 * (chaperon), 'mitre-ish' none. Story space 1080 x 1920.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, lerp, ease, rnd, noise1 } = root.ENG;
  const D = root.D, INK = D.INK, { ell, poly, fs, line, shade, label } = D;
  const r2 = (i, j = 0) => rnd(i * 13.7 + j * 91.3 + 0.5);
  const C = {
    sky1: '#5aa6e0', sky2: '#bfe0f4', sky3: '#f6ead0', stone: '#c98a7a', stoneDark: '#9c6458', stoneLight: '#e4b0a0',
    timber: '#4a3020', cobble: '#9a8c80', cobbleDark: '#7a6c62', roof: ['#a8432f', '#8a3a2a', '#6f4a3a', '#b5583a'],
    plaster: ['#f2e6c8', '#e9d3a8', '#f4dcd0', '#dfe4c8', '#f0efe6', '#e8c9a0'], wood: '#9a6a3c', woodDark: '#6e4a2a',
  };
  const M = { C };

  // ------------------------------------------------------------------ hats
  const baseHat = D.hat;
  D.hat = function (ctx, hat, t) {
    if (hat === 'coif') { // linen cap framing the face, ties under the chin
      ctx.beginPath(); ctx.moveTo(-88, 20); ctx.quadraticCurveTo(-104, -96, 0, -104); ctx.quadraticCurveTo(104, -96, 88, 20);
      ctx.quadraticCurveTo(80, -40, 0, -52); ctx.quadraticCurveTo(-80, -40, -88, 20); ctx.closePath(); fs(ctx, '#f7f4ec', INK, 5);
      line(ctx, -84, 18, -40, 70, INK, 7); line(ctx, -84, 18, -40, 70, '#f7f4ec', 3);
      line(ctx, -60, -60, 60, -60, 'rgba(0,0,0,.12)', 4);
    } else if (hat === 'beret') { // Renaissance flat cap with a feather
      ell(ctx, 6, -74, 104, 30); fs(ctx, '#2a2230', INK, 5);
      ctx.beginPath(); ctx.ellipse(6, -80, 80, 38, 0, Math.PI, 0); ctx.closePath(); fs(ctx, '#3a2e44', INK, 5);
      ctx.beginPath(); ctx.moveTo(50, -94); ctx.quadraticCurveTo(110, -170, 150, -150); ctx.quadraticCurveTo(110, -128, 58, -86); ctx.closePath(); fs(ctx, '#f2f0e8', INK, 4);
    } else if (hat === 'redcap') { // physician's round cap
      ctx.beginPath(); ctx.moveTo(-80, -50); ctx.quadraticCurveTo(-86, -132, 0, -136); ctx.quadraticCurveTo(86, -132, 80, -50); ctx.closePath(); fs(ctx, '#8e2230', INK, 5);
      ctx.fillStyle = '#5e1420'; ctx.fillRect(-80, -66, 160, 16);
    } else if (hat === 'hood') { // chaperon hood
      ctx.beginPath(); ctx.moveTo(-96, 40); ctx.quadraticCurveTo(-110, -110, 0, -112); ctx.quadraticCurveTo(110, -110, 96, 40);
      ctx.quadraticCurveTo(86, -40, 0, -60); ctx.quadraticCurveTo(-86, -40, -96, 40); ctx.closePath(); fs(ctx, '#5b7a4a', INK, 5);
      ctx.beginPath(); ctx.moveTo(30, -104); ctx.quadraticCurveTo(120, -130, 150, -60); ctx.lineWidth = 22; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 13; ctx.strokeStyle = '#5b7a4a'; ctx.stroke();
    } else baseHat(ctx, hat, t);
  };

  // ------------------------------------------------------------------ street
  const spire = (ctx, x, base, s) => {
    ctx.save(); ctx.translate(x, base); ctx.scale(s, s);
    const g = ctx.createLinearGradient(-140, 0, 140, 0); g.addColorStop(0, C.stoneLight); g.addColorStop(1, C.stoneDark);
    ctx.beginPath(); ctx.rect(-140, -620, 280, 620); fs(ctx, g, INK, 6);
    ctx.beginPath(); ctx.rect(-90, -900, 180, 290); fs(ctx, g, INK, 6);
    poly(ctx, [[-90, -900], [0, -1380], [90, -900]]); fs(ctx, g, INK, 6);
    for (let k = 0; k < 6; k++) line(ctx, -70 + k * 6, -900 - k * 80, 70 - k * 6, -900 - k * 80, 'rgba(60,20,20,.35)', 4);
    ell(ctx, 0, -470, 70, 70); fs(ctx, '#6a3a48', INK, 5); // rose window
    for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; line(ctx, 0, -470, Math.cos(a) * 66, -470 + Math.sin(a) * 66, C.stoneLight, 4); }
    for (const xx of [-100, 100]) { ctx.beginPath(); ctx.moveTo(xx - 22, -180); ctx.lineTo(xx - 22, -300); ctx.quadraticCurveTo(xx, -340, xx + 22, -300); ctx.lineTo(xx + 22, -180); ctx.closePath(); fs(ctx, '#4a2e3a', INK, 4); }
    for (const xx of [-60, 0, 60]) { ctx.beginPath(); ctx.moveTo(xx - 14, -700); ctx.lineTo(xx - 14, -800); ctx.quadraticCurveTo(xx, -824, xx + 14, -800); ctx.lineTo(xx + 14, -700); ctx.closePath(); fs(ctx, '#4a2e3a', INK, 3); }
    ctx.restore();
  };
  const house = (ctx, x, base, w, h, i, warm) => {
    const pl = C.plaster[i % C.plaster.length], rf = C.roof[i % C.roof.length], fl = 3;
    const fh = h / fl;
    for (let f = 0; f < fl; f++) { // each floor jetties out a little
      const o = f * 10, y0 = base - (f + 1) * fh, x0 = x - o, x1 = x + w + o;
      ctx.beginPath(); ctx.rect(x0, y0, x1 - x0, fh); fs(ctx, pl, INK, 5);
      line(ctx, x0, y0 + fh, x1, y0 + fh, C.timber, 12);
      const nV = 3 + (i % 2);
      for (let v = 0; v <= nV; v++) line(ctx, lerp(x0, x1, v / nV), y0, lerp(x0, x1, v / nV), y0 + fh, C.timber, 9);
      for (let v = 0; v < nV; v++) {
        const a = lerp(x0, x1, v / nV), b = lerp(x0, x1, (v + 1) / nV);
        if (f === 0 && v === 1) { // door
          ctx.beginPath(); ctx.moveTo(a + 14, y0 + fh); ctx.lineTo(a + 14, y0 + fh * 0.35); ctx.quadraticCurveTo((a + b) / 2, y0 + fh * 0.12, b - 14, y0 + fh * 0.35); ctx.lineTo(b - 14, y0 + fh); ctx.closePath(); fs(ctx, C.woodDark, INK, 4);
          continue;
        }
        if ((v + f + i) % 3 === 2) { line(ctx, a, y0, b, y0 + fh, C.timber, 7); line(ctx, b, y0, a, y0 + fh, C.timber, 7); continue; }
        const wx = a + (b - a) * 0.22, ww = (b - a) * 0.56, wy = y0 + fh * 0.22, wh = fh * 0.5;
        ctx.beginPath(); ctx.rect(wx, wy, ww, wh); fs(ctx, warm ? '#ffd88a' : '#8fb8d0', INK, 4);
        line(ctx, wx + ww / 2, wy, wx + ww / 2, wy + wh, INK, 3); line(ctx, wx, wy + wh / 2, wx + ww, wy + wh / 2, INK, 3);
        ctx.fillStyle = '#7a8a3a'; ctx.fillRect(wx - 4, wy + wh, ww + 8, 8); // flower box
      }
    }
    const top = base - h, o = fl * 10;
    poly(ctx, [[x - o - 16, top], [x + w / 2, top - w * 0.85], [x + w + o + 16, top]]); fs(ctx, rf, INK, 6);
    for (let k = 1; k < 5; k++) { const yy = top - k * w * 0.17, hw = (w / 2 + o + 16) * (1 - k * 0.2); line(ctx, x + w / 2 - hw, yy, x + w / 2 + hw, yy, 'rgba(0,0,0,.18)', 4); }
  };
  M.street = (ctx, o = {}) => {
    const t = o.t || 0, gy = o.ground ?? 1250, sc = o.scroll || 0;
    D.sky(ctx, o.sky || [C.sky1, C.sky2, C.sky3], -500, -500, 2080, gy + 500);
    if (o.sun !== false) D.sun(ctx, o.sunX ?? 860, o.sunY ?? 260, 70, t, '255,236,170');
    for (let i = 0; i < 3; i++) D.cloud(ctx, ((i * 560 + 120 + t * 10 - sc * 0.1) % 1900) - 400, 200 + i * 110, 0.8);
    spire(ctx, (o.spireX ?? 760) - sc * 0.25, gy - 330, o.spireS ?? 0.95);
    // back row (smaller, hazy) + front row
    for (let i = -2; i < 8; i++) {
      const w = 240 + r2(i, 4) * 60, x = i * 250 - 300 - sc * 0.6 + 20;
      ctx.save(); ctx.globalAlpha = 1; house(ctx, x, gy, w, 520 + r2(i, 7) * 160, i + 9, o.warm); ctx.restore();
    }
    ctx.fillStyle = 'rgba(200,170,150,.12)'; ctx.fillRect(-500, -500, 2080, gy + 500);
    // cobblestones
    const g = ctx.createLinearGradient(0, gy, 0, 2400); g.addColorStop(0, '#b3a597'); g.addColorStop(1, C.cobbleDark);
    ctx.fillStyle = g; ctx.fillRect(-500, gy, 2080, 2600);
    for (let r = 0; r < 22; r++) {
      const q = r / 22, y = gy + 12 + q * q * 1200, sz = 10 + q * 60;
      for (let k = 0; k < 40; k++) {
        const x = ((k * sz * 2.1 + (r % 2) * sz - sc * (0.6 + q) + 4000) % 2200) - 560;
        ell(ctx, x, y, sz * 0.9, sz * 0.32); ctx.fillStyle = (k + r) % 3 ? 'rgba(80,70,60,.22)' : 'rgba(255,245,230,.16)'; ctx.fill();
      }
    }
    ctx.fillStyle = 'rgba(60,40,30,.35)'; ctx.fillRect(-500, gy - 4, 2080, 10); // gutter shadow along the houses
    if (o.bunting) {
      for (const [y0, sag] of [[gy - 560, 80], [gy - 430, 60]]) {
        ctx.beginPath(); for (let x = -400; x <= 1500; x += 20) ctx.lineTo(x, y0 + Math.sin((x + 400) / 1900 * Math.PI) * sag); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
        for (let x = -380, k = 0; x < 1500; x += 70, k++) { const yy = y0 + Math.sin((x + 400) / 1900 * Math.PI) * sag; poly(ctx, [[x, yy], [x + 50, yy], [x + 25, yy + 50 + Math.sin(t * 4 + k) * 4]]); fs(ctx, ['#d8433a', '#f2c94c', '#3f7fc4', '#ffffff'][k % 4], INK, 3); }
      }
    }
  };

  // ------------------------------------------------------------------ hall
  M.hall = (ctx, o = {}) => {
    const t = o.t || 0, fy = o.floor ?? 1300;
    ctx.fillStyle = '#c9a77a'; ctx.fillRect(-500, -500, 2080, fy + 500);
    for (let x = -500; x < 1600; x += 140) line(ctx, x, -500, x, fy, 'rgba(90,60,30,.25)', 6);
    for (const wx of [60, 440, 820]) { // tall windows
      ctx.beginPath(); ctx.moveTo(wx, fy - 380); ctx.lineTo(wx, fy - 820); ctx.quadraticCurveTo(wx + 100, fy - 950, wx + 200, fy - 820); ctx.lineTo(wx + 200, fy - 380); ctx.closePath(); fs(ctx, '#cfe6f2', INK, 6);
      line(ctx, wx + 100, fy - 900, wx + 100, fy - 380, INK, 6); line(ctx, wx, fy - 620, wx + 200, fy - 620, INK, 6);
      const sg = ctx.createLinearGradient(0, fy - 800, 0, fy + 500); sg.addColorStop(0, 'rgba(255,240,200,.22)'); sg.addColorStop(1, 'rgba(255,240,200,0)');
      poly(ctx, [[wx, fy - 800], [wx + 200, fy - 800], [wx + 500, fy + 500], [wx + 240, fy + 500]]); ctx.fillStyle = sg; ctx.fill();
    }
    for (const [bx, col] of [[260, '#a82f2f'], [640, '#2f5fa8']]) { // guild banners
      poly(ctx, [[bx - 60, fy - 900], [bx + 60, fy - 900], [bx + 60, fy - 640], [bx, fy - 600], [bx - 60, fy - 640]]); fs(ctx, col, INK, 5);
      ell(ctx, bx, fy - 760, 30, 30); fs(ctx, '#f2c94c', INK, 4);
    }
    for (let k = 0; k < 4; k++) { ctx.fillStyle = '#5a3a22'; ctx.fillRect(-500, -260 + k * 60 - 500, 2080, 34); }
    const g = ctx.createLinearGradient(0, fy, 0, 2400); g.addColorStop(0, '#a87a4c'); g.addColorStop(1, '#6e4a2a');
    ctx.fillStyle = g; ctx.fillRect(-500, fy, 2080, 2600);
    for (let k = -12; k < 14; k++) line(ctx, 540 + k * 40, fy, 540 + k * 220, 2400, 'rgba(50,30,15,.35)', 4);
    line(ctx, -500, fy, 1580, fy, INK, 6);
  };

  // ------------------------------------------------------------------ props
  M.stage = (ctx, x, y, w = 700, o = {}) => {
    const h = o.h || 130, t = o.t || 0;
    ctx.beginPath(); ctx.rect(x - w / 2, y - h, w, h); fs(ctx, C.wood, INK, 6);
    for (let k = 1; k < 4; k++) line(ctx, x - w / 2, y - h + k * h / 4, x + w / 2, y - h + k * h / 4, 'rgba(60,35,15,.4)', 4);
    poly(ctx, [[x - w / 2, y - h], [x + w / 2, y - h], [x + w / 2 - 40, y - h - 50], [x - w / 2 + 40, y - h - 50]]); fs(ctx, shade(C.wood, 0.12), INK, 6);
    for (let k = 0; k < Math.floor(w / 60); k++) { const bx = x - w / 2 + 10 + k * 60; poly(ctx, [[bx, y - h], [bx + 50, y - h], [bx + 25, y - h + 46 + Math.sin(t * 4 + k) * 3]]); fs(ctx, ['#d8433a', '#f2c94c', '#3f7fc4'][k % 3], INK, 3); }
  };
  M.drum = (ctx, x, y, s = 1, o = {}) => {
    const hit = o.hit || 0;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.beginPath(); ctx.rect(-70, -40, 140, 100); fs(ctx, '#b8452f', INK, 5);
    for (let k = 0; k < 6; k++) { line(ctx, -70 + k * 28, -36, -56 + k * 28, 56, '#f2e6c8', 4); line(ctx, -56 + k * 28, -36, -70 + k * 28, 56, '#f2e6c8', 4); }
    ell(ctx, 0, 60, 70, 16); fs(ctx, '#8a3020', INK, 5);
    ell(ctx, 0, -40 + hit * 4, 70, 16 - hit * 4); fs(ctx, '#f4ead2', INK, 5);
    ctx.restore();
  };
  M.shawm = (ctx, x, y, s = 1, ang = 0.6) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s);
    poly(ctx, [[0, -6], [150, -12], [178, -34], [178, 34], [150, 12], [0, 6]]); fs(ctx, '#7a4a24', INK, 4);
    for (let k = 0; k < 4; k++) ell(ctx, 40 + k * 26, 0, 4, 4), ctx.fillStyle = INK, ctx.fill();
    ctx.restore();
  };
  M.chapel = (ctx, o = {}) => {
    const t = o.t || 0;
    ctx.fillStyle = '#2b2430'; ctx.fillRect(-500, -500, 2080, 3000);
    const g = ctx.createRadialGradient(540, 900, 50, 540, 900, 900); g.addColorStop(0, 'rgba(255,190,110,.55)'); g.addColorStop(1, 'rgba(255,190,110,0)');
    ctx.fillStyle = g; ctx.fillRect(-500, -500, 2080, 3000);
    // stone arch
    ctx.beginPath(); ctx.moveTo(140, 1500); ctx.lineTo(140, 700); ctx.quadraticCurveTo(540, 260, 940, 700); ctx.lineTo(940, 1500);
    ctx.lineWidth = 90; ctx.strokeStyle = '#6a5a5a'; ctx.stroke(); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke();
    for (let k = 0; k < 14; k++) { const a = Math.PI + k * Math.PI / 13; line(ctx, 540 + Math.cos(a) * 360, 760 + Math.sin(a) * 400, 540 + Math.cos(a) * 450, 760 + Math.sin(a) * 490, 'rgba(0,0,0,.3)', 4); }
    // statue on pedestal
    ctx.beginPath(); ctx.rect(450, 1000, 180, 160); fs(ctx, '#8a7a72', INK, 5);
    ctx.beginPath(); ctx.moveTo(480, 1000); ctx.quadraticCurveTo(470, 820, 540, 800); ctx.quadraticCurveTo(610, 820, 600, 1000); ctx.closePath(); fs(ctx, '#d8cfc4', INK, 5);
    ell(ctx, 540, 770, 34, 36); fs(ctx, '#e8e0d4', INK, 5);
    ctx.beginPath(); ctx.arc(540, 765, 52, Math.PI * 1.1, Math.PI * 1.9); ctx.lineWidth = 8; ctx.strokeStyle = '#f2c94c'; ctx.stroke();
    // candles
    for (let k = 0; k < 7; k++) {
      const cx = 250 + k * 97, cy = 1240 + (k % 2) * 30, f = 1 + noise1(t * 9 + k) * 0.25;
      ctx.beginPath(); ctx.rect(cx - 10, cy - 70, 20, 70); fs(ctx, '#f4eedc', INK, 3);
      ctx.beginPath(); ctx.moveTo(cx, cy - 70 - 30 * f); ctx.quadraticCurveTo(cx + 12, cy - 78, cx, cy - 72); ctx.quadraticCurveTo(cx - 12, cy - 78, cx, cy - 70 - 30 * f); fs(ctx, '#ffcf5a', null);
      const gg = ctx.createRadialGradient(cx, cy - 85, 2, cx, cy - 85, 60); gg.addColorStop(0, 'rgba(255,210,120,.5)'); gg.addColorStop(1, 'rgba(255,210,120,0)'); ctx.fillStyle = gg; ctx.fillRect(cx - 60, cy - 145, 120, 120);
    }
    ctx.fillStyle = '#3a3038'; ctx.fillRect(-500, 1500, 2080, 1200);
    line(ctx, -500, 1500, 1580, 1500, INK, 6);
  };
  M.decree = (ctx, x, y, s = 1, o = {}) => {
    const op = ease.outCubic(clamp(o.open ?? 1)), H = 640 * op;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.rot || 0);
    ctx.fillStyle = 'rgba(40,20,10,.3)'; ctx.fillRect(-250, -H / 2 + 20, 520, H);
    ctx.beginPath(); ctx.rect(-260, -H / 2, 520, H); fs(ctx, '#f1e2bc', INK, 5);
    if (op > 0.5) {
      ctx.globalAlpha = clamp((op - 0.5) * 2);
      if (o.title) label(ctx, o.title, 0, -H / 2 + 80, { size: 54, color: '#7a2a1a', stroke: false });
      (o.lines || []).forEach((l, i) => label(ctx, l, 0, -H / 2 + 170 + i * 66, { size: 44, color: '#3a2a1a', stroke: false }));
      for (let k = 0; k < (o.filler ?? 3); k++) line(ctx, -200, H / 2 - 190 + k * 34, k === 2 ? 60 : 200, H / 2 - 190 + k * 34, 'rgba(60,40,20,.35)', 7);
      ell(ctx, 150, H / 2 - 70, 44, 44); fs(ctx, '#b3262e', INK, 5); ell(ctx, 150, H / 2 - 70, 24, 24); ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fill();
      ctx.globalAlpha = 1;
    }
    for (const sy of [-1, 1]) { ell(ctx, 0, sy * H / 2, 280, 26); fs(ctx, '#e2cc98', INK, 5); }
    ctx.restore();
  };
  M.calendar = (ctx, x, y, s = 1, o = {}) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.rot || 0);
    line(ctx, 0, -260, 0, -200, INK, 6); ell(ctx, 0, -262, 10, 10); fs(ctx, '#888', INK, 3);
    ctx.beginPath(); ctx.rect(-170, -200, 340, 380); fs(ctx, '#fbf6ea', INK, 6);
    ctx.fillStyle = '#b3262e'; ctx.fillRect(-170, -200, 340, 90); ctx.strokeRect(-170, -200, 340, 90);
    label(ctx, o.head || 'HARI', 0, -155, { size: 52, color: '#ffffff', stroke: false });
    label(ctx, String(o.text ?? '1'), 0, 20, { size: o.size || 170, color: '#1c1a20', stroke: false });
    if (o.flip) { const q = clamp(o.flip); ctx.save(); ctx.globalAlpha = 1 - q; ctx.beginPath(); ctx.rect(-170, -110 - q * 200, 340, 290 * (1 - q)); fs(ctx, '#f3ecda', INK, 4); ctx.restore(); }
    ctx.restore();
  };

  D.medieval = M;
})(typeof window !== 'undefined' ? window : globalThis);
