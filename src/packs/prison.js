/* =========================================================================
 * packs/prison.js — prison / institution asset pack (2.5D, v2 lighting)
 *   P.room       box room in one-point perspective (walls, floor, ceiling,
 *                barred window + sun patch + shaft, neon lamp, bench, AO)
 *   P.corridor   cell block corridor (doors on the left, barred windows
 *                with sun on the right, ceiling lamps, one door can be open)
 *   P.bench, P.roller, P.poster, P.bucketTop, P.swatch, P.stopwatch,
 *   P.gauge, P.battery, P.monitor, P.guardRoom, P.usa, P.debris, P.cracks, P.graph
 * Requires packs/light.js (D.lit). Units: story space 1080 x 1920.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, lerp, ease, rnd } = root.ENG;
  const D = root.D, INK = D.INK, { ell, poly, fs, line, shade, label } = D;
  const NAVY = '#1b1a2f';
  const C = {
    navy: NAVY, wall: '#6f8ea6', wallSide: '#5f7f98', floor: '#a9b6c1', ceil: '#c8d2da',
    pink: '#e2589c', pinkSide: '#cf4a8b', pinkFloor: '#eab8cf', pinkCeil: '#f2c7da',
    metal: '#9aa6b2', metalDark: '#5f6b78', door: '#3f5f7d', orange: '#e8742a', coat: '#f3f3ef',
  };
  const P = { C };
  const L2 = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

  // ---------------------------------------------------------------------
  // ROOM — one-point perspective box. o.back = back wall rect, o.pink 0/1
  // returns geometry helpers: floorAt(u, m) (u: 0 left..1 right, m ≥ 1 depth)
  // ---------------------------------------------------------------------
  P.room = (ctx, o = {}) => {
    const B = o.back || { x0: 250, y0: 640, x1: 830, y1: 1180 };
    const vp = [(B.x0 + B.x1) / 2, (B.y0 + B.y1) / 2];
    const S = 7, out = (p) => [vp[0] + (p[0] - vp[0]) * S, vp[1] + (p[1] - vp[1]) * S];
    const TL = [B.x0, B.y0], TR = [B.x1, B.y0], BR = [B.x1, B.y1], BL = [B.x0, B.y1];
    const pk = o.pink ? 1 : 0;
    const col = Object.assign(pk ? { back: C.pink, side: C.pinkSide, floor: C.pinkFloor, ceil: C.pinkCeil, brick: 'rgba(110,20,60,.16)' }
      : { back: C.wall, side: C.wallSide, floor: C.floor, ceil: C.ceil, brick: 'rgba(20,35,60,.18)' }, o.colors || {});
    // surfaces
    poly(ctx, [TL, TR, out(TR), out(TL)]); fs(ctx, col.ceil, null);
    poly(ctx, [BL, BR, out(BR), out(BL)]);
    const fg = ctx.createLinearGradient(0, B.y1, 0, B.y1 + 1000); fg.addColorStop(0, shade(col.floor, -0.12)); fg.addColorStop(1, col.floor);
    fs(ctx, fg, null);
    poly(ctx, [TL, BL, out(BL), out(TL)]); fs(ctx, col.side, null);
    poly(ctx, [TR, BR, out(BR), out(TR)]); fs(ctx, shade(col.side, -0.1), null);
    ctx.beginPath(); ctx.rect(B.x0, B.y0, B.x1 - B.x0, B.y1 - B.y0); fs(ctx, col.back, null);
    // bricks
    ctx.lineWidth = 3; ctx.strokeStyle = col.brick;
    const rowH = o.brick ?? 44;
    for (let y = B.y0 + rowH, r = 0; y < B.y1; y += rowH, r++) {
      line(ctx, B.x0, y, B.x1, y, col.brick, 3);
      for (let x = B.x0 + (r % 2 ? rowH : 0); x < B.x1; x += rowH * 2) line(ctx, x, y - rowH, x, y, col.brick, 3);
      for (const xe of [B.x0, B.x1]) { const a = [xe, y], b = out(a); line(ctx, a[0], a[1], b[0], b[1], col.brick, 3); }
    }
    // floor seams (perspective)
    const fy = (m) => vp[1] + (B.y1 - vp[1]) * m, fx = (u, m) => vp[0] + (lerp(B.x0, B.x1, u) - vp[0]) * m;
    for (const m of [1.35, 1.85, 2.6, 3.8]) line(ctx, fx(0, m), fy(m), fx(1, m), fy(m), 'rgba(20,25,60,.12)', 3);
    for (let u = 0.2; u < 1; u += 0.2) { const a = [lerp(B.x0, B.x1, u), B.y1], b = out(a); line(ctx, a[0], a[1], b[0], b[1], 'rgba(20,25,60,.1)', 3); }
    // edges + AO
    for (const p of [TL, TR, BR, BL]) { const q = out(p); line(ctx, p[0], p[1], q[0], q[1], 'rgba(27,26,47,.55)', 4); }
    ctx.beginPath(); ctx.rect(B.x0, B.y0, B.x1 - B.x0, B.y1 - B.y0); fs(ctx, null, 'rgba(27,26,47,.55)', 4);
    if (D.lit) { D.lit.ao(ctx, [BL, BR], { width: 60, alpha: 0.28 }); D.lit.ao(ctx, [TL, BL], { width: 40, alpha: 0.18 }); D.lit.ao(ctx, [TR, BR], { width: 40, alpha: 0.18 }); }
    const geo = { B, vp, out, TL, TR, BR, BL, floorAt: (u, m) => [fx(u, m), fy(m)], col };
    if (o.vent !== false) { ctx.beginPath(); ctx.rect(B.x1 - 120, B.y0 + 30, 80, 40); fs(ctx, shade(col.back, -0.2), NAVY, 3); for (let k = 1; k < 4; k++) line(ctx, B.x1 - 116, B.y0 + 30 + k * 10, B.x1 - 44, B.y0 + 30 + k * 10, NAVY, 2); }
    if (o.tally) { for (let g = 0; g < o.tally; g++) { const x0 = B.x1 - 210 + g * 46, y0 = B.y0 + 250; for (let k = 0; k < 4; k++) line(ctx, x0 + k * 8, y0, x0 + k * 8 + 2, y0 + 40, 'rgba(27,26,47,.5)', 3); line(ctx, x0 - 4, y0 + 30, x0 + 34, y0 + 8, 'rgba(27,26,47,.5)', 3); } }
    if (o.window) P.window(ctx, geo, o.window, o.light || {});
    if (o.lamp !== false) P.ceilingLamp(ctx, geo, o.lampM ?? 2.1);
    return geo;
  };

  /** barred window on the back wall + sun patch on the floor + shaft */
  P.window = (ctx, g, w, lo = {}) => {
    const { x, y, w: ww, h } = w, bars = w.bars ?? 5;
    if (lo.sun !== false && D.lit) {
      const dx = lo.dx ?? 0.35, k = lo.k ?? 1.25, B = g.B, vp = g.vp;
      const proj = (px, py) => { const pb = [px + dx * (B.y1 - py), B.y1], m = 1 + ((B.y1 - py) / (B.y1 - vp[1])) * k; return [vp[0] + (pb[0] - vp[0]) * m, vp[1] + (pb[1] - vp[1]) * m]; };
      const q = [proj(x, y + h), proj(x + ww, y + h), proj(x + ww, y), proj(x, y)];
      D.lit.shaft(ctx, [[x, y], [x + ww, y], [x + ww, y + h], [x, y + h]], q, { alpha: lo.shaft ?? 0.12 });
      D.lit.patch(ctx, q, { bars, barWidth: 0.07, cross: [0.5], alpha: lo.alpha ?? 0.45 });
      g.sunPatch = q;
    }
    ctx.beginPath(); ctx.rect(x - 12, y - 12, ww + 24, h + 24); fs(ctx, shade(g.col.back, -0.25), NAVY, 4);
    const sky = ctx.createLinearGradient(0, y, 0, y + h); sky.addColorStop(0, '#f4fbff'); sky.addColorStop(1, '#bfe2f5');
    ctx.beginPath(); ctx.rect(x, y, ww, h); fs(ctx, sky, NAVY, 4);
    for (let i = 1; i <= bars; i++) { const bx = x + (ww * i) / (bars + 1); line(ctx, bx, y, bx, y + h, NAVY, 9); line(ctx, bx, y, bx, y + h, C.metal, 4); }
    line(ctx, x, y + h / 2, x + ww, y + h / 2, NAVY, 8);
    if (D.lit) D.lit.bloom(ctx, x + ww / 2, y + h / 2, Math.max(ww, h) * 1.1, { alpha: 0.5 });
  };

  P.ceilingLamp = (ctx, g, m) => {
    const B = g.B, vp = g.vp, y = vp[1] + (B.y0 - vp[1]) * m, half = 120 * (m / 2);
    const x0 = vp[0] - half, x1 = vp[0] + half, h = 22 * (m / 2);
    ctx.beginPath(); ctx.rect(x0, y, x1 - x0, h); fs(ctx, '#e9eef2', NAVY, 4);
    ctx.beginPath(); ctx.rect(x0 + 10, y + h, x1 - x0 - 20, h * 0.6); fs(ctx, '#ffffff', NAVY, 3);
    if (D.lit) D.lit.bloom(ctx, vp[0], y + h, half * 1.8, { alpha: 0.4, color: '235,245,255' });
  };

  // ---------------------------------------------------------------------
  // CORRIDOR — cell block. o.open = index of the open door (0..2), o.openAmt
  // returns { doors: [{quad, center}], floorAt }
  // ---------------------------------------------------------------------
  P.corridor = (ctx, o = {}) => {
    const B = o.back || { x0: 400, y0: 700, x1: 700, y1: 1000 };
    const g = P.room(ctx, { back: B, lamp: false, vent: false, brick: 36, colors: { back: '#7d99ae', side: '#6c8aa2', floor: '#aebbc5', ceil: '#bcc8d1' } });
    const vp = g.vp, wallX = (m) => vp[0] + (B.x0 - vp[0]) * m, rwallX = (m) => vp[0] + (B.x1 - vp[0]) * m;
    const yAt = (yb, m) => vp[1] + (yb - vp[1]) * m;
    // yellow floor line
    const a = g.floorAt(0.12, 1), b = g.floorAt(0.12, 7);
    line(ctx, a[0], a[1], b[0], b[1], '#e9c43a', 10);
    // right wall: high barred windows with sun falling to the floor
    for (const [m1, m2] of [[1.25, 1.55], [1.9, 2.4], [3.0, 3.9]]) {
      const top = B.y0 + 30, bot = B.y0 + 120;
      const q = [[rwallX(m1), yAt(top, m1)], [rwallX(m2), yAt(top, m2)], [rwallX(m2), yAt(bot, m2)], [rwallX(m1), yAt(bot, m1)]];
      poly(ctx, q); fs(ctx, '#eaf7ff', NAVY, 3);
      for (let k = 1; k < 4; k++) { const mm = lerp(m1, m2, k / 4); line(ctx, rwallX(mm), yAt(top, mm), rwallX(mm), yAt(bot, mm), NAVY, 4); }
      if (D.lit) {
        const f = (u, m) => g.floorAt(u, m);
        const pq = [f(0.55, m1 * 1.05), f(0.95, m1 * 1.05), f(0.95, m2 * 1.12), f(0.55, m2 * 1.12)];
        D.lit.patch(ctx, [pq[1], pq[2], pq[3], pq[0]], { bars: 3, barWidth: 0.1, alpha: 0.35 });
        D.lit.shaft(ctx, q, pq, { alpha: 0.08 });
      }
    }
    // ceiling lamps
    for (const m of [1.4, 2.2, 3.5]) {
      const y = yAt(B.y0, m), w2 = 70 * m / 2;
      ctx.beginPath(); ctx.rect(vp[0] - w2, y + 6, w2 * 2, 10 * m / 2); fs(ctx, '#f6fbff', NAVY, 3);
      if (D.lit) D.lit.bloom(ctx, vp[0], y + 14, w2 * 1.6, { alpha: 0.3, color: '235,245,255' });
    }
    // doors on the left wall
    const doors = [];
    const spans = o.spans || [[1.2, 1.55], [1.9, 2.4], [3.0, 3.9]];
    spans.forEach(([m1, m2], i) => {
      const fl = B.y1, top = B.y0 + 60;
      const q = [[wallX(m1), yAt(top, m1)], [wallX(m2), yAt(top, m2)], [wallX(m2), yAt(fl, m2)], [wallX(m1), yAt(fl, m1)]];
      const isOpen = o.open === i, amt = isOpen ? (o.openAmt ?? 1) : 0;
      poly(ctx, q); fs(ctx, isOpen ? C.pink : C.door, NAVY, 4);
      if (isOpen) { // pink interior glow + swung door slab
        if (D.lit) D.lit.bloom(ctx, (q[0][0] + q[2][0]) / 2, (q[0][1] + q[2][1]) / 2, 160, { alpha: 0.35, color: '255,170,210' });
        const hingeT = q[1], hingeB = q[2], sw = amt * 140 * m2 / 2;
        poly(ctx, [hingeT, [hingeT[0] + sw, hingeT[1] + sw * 0.15], [hingeB[0] + sw, hingeB[1] - sw * 0.05], hingeB]); fs(ctx, shade(C.door, 0.1), NAVY, 4);
      } else {
        const wq = [L2(q[0], q[1], 0.3), L2(q[0], q[1], 0.7), L2(L2(q[3], q[2], 0.7), L2(q[0], q[1], 0.7), 0.7), L2(L2(q[3], q[2], 0.3), L2(q[0], q[1], 0.3), 0.7)];
        poly(ctx, wq); fs(ctx, '#2a3f55', NAVY, 2);
      }
      const lab = o.labels ? o.labels[i] : `C-${i + 2}`;
      const lc = L2(q[0], q[1], 0.5);
      label(ctx, lab, lc[0], lc[1] - 26 * (m1 + m2) / 4, { size: 22 * (m1 + m2) / 3.4, color: '#ffffff', strokeColor: NAVY });
      doors.push({ quad: q, center: [(q[0][0] + q[2][0]) / 2, (q[0][1] + q[2][1]) / 2] });
    });
    if (o.sign !== false) { ctx.beginPath(); ctx.rect(vp[0] - 90, B.y0 - 70, 180, 50); fs(ctx, '#2c4a63', NAVY, 4); label(ctx, o.sign || 'BLOK C', vp[0], B.y0 - 45, { size: 30, color: '#ffffff', stroke: false }); }
    return { ...g, doors };
  };

  // ---------------------------------------------------------------------
  // PROPS
  // ---------------------------------------------------------------------
  P.bench = (ctx, x, y, s = 1, o = {}) => {
    const lift = o.lift || 0;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(20,25,60,.25)'; ell(ctx, 0, 6, 200, 18); ctx.fill();
    ctx.translate(0, -lift * 160); ctx.rotate(-lift * 0.35);
    for (const lx of [-140, 140]) { ctx.beginPath(); ctx.rect(lx - 12, -70, 24, 70 + lift * 20); fs(ctx, C.metalDark, NAVY, 4); }
    ctx.beginPath(); ctx.rect(-190, -96, 380, 30); fs(ctx, C.metal, NAVY, 5);
    line(ctx, -184, -90, 184, -90, 'rgba(255,255,255,.6)', 4);
    if (lift > 0) for (const lx of [-140, 140]) { line(ctx, lx - 8, 0 + lift * 20, lx - 14, 18 + lift * 20, NAVY, 5); line(ctx, lx + 8, lift * 20, lx + 14, 20 + lift * 20, NAVY, 5); }
    ctx.restore();
  };

  P.roller = (ctx, x, y, s = 1, rot = 0, color = C.pink) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    line(ctx, 0, 0, 0, 160, NAVY, 14); line(ctx, 0, 0, 0, 160, '#c9a227', 7);
    line(ctx, 0, 0, 50, -20, NAVY, 10); line(ctx, 50, -20, 50, -60, NAVY, 10);
    ctx.beginPath(); ctx.roundRect(-30, -110, 160, 52, 24); fs(ctx, color, NAVY, 5);
    line(ctx, -16, -100, 116, -100, 'rgba(255,255,255,.45)', 5);
    ctx.restore();
  };

  P.poster = (ctx, x, y, s = 1, rot = 0, o = {}) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(20,25,60,.25)'; ctx.fillRect(-156, -196, 320, 410);
    ctx.beginPath(); ctx.rect(-160, -205, 320, 410); fs(ctx, '#f7f4ec', NAVY, 4);
    for (const tx of [-120, 120]) { ctx.save(); ctx.translate(tx, -205); ctx.rotate(tx > 0 ? 0.3 : -0.3); ctx.fillStyle = 'rgba(120,170,220,.7)'; ctx.fillRect(-36, -12, 72, 24); ctx.restore(); }
    if (o.swatch) { ctx.beginPath(); ctx.rect(-110, -170, 220, 90); fs(ctx, o.swatch, NAVY, 3); }
    let yy = -40;
    for (const [txt, sz, c] of o.lines || []) { label(ctx, txt, 0, yy, { size: sz, color: c || NAVY, stroke: false, weight: 800 }); yy += sz * 1.35; }
    if (o.stamp && (o.stampA ?? 1) > 0.01) {
      const a = o.stampA ?? 1;
      ctx.save(); ctx.translate(60, 150); ctx.rotate(-0.22); ctx.scale(1 + (1 - a) * 0.8, 1 + (1 - a) * 0.8); ctx.globalAlpha = a;
      ctx.beginPath(); ctx.roundRect(-110, -32, 220, 64, 10); ctx.lineWidth = 6; ctx.strokeStyle = '#c8243c'; ctx.stroke();
      label(ctx, o.stamp, 0, 2, { size: 40, color: '#c8243c', stroke: false, alpha: clamp(a) });
      ctx.restore();
    }
    ctx.restore();
  };

  /** top-down paint bucket: o.pour 0..1 (red stream), o.mix 0..1 (white → pink swirl) */
  P.bucketTop = (ctx, x, y, s = 1, o = {}) => {
    const t = o.t || 0, mix = clamp(o.mix || 0), pour = o.pour || 0;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(20,25,60,.35)'; ell(ctx, 18, 24, 250, 250); ctx.fill();
    const rim = ctx.createRadialGradient(-80, -80, 40, 0, 0, 260); rim.addColorStop(0, '#eef2f5'); rim.addColorStop(1, '#8c98a4');
    ell(ctx, 0, 0, 240, 240); fs(ctx, rim, NAVY, 6);
    ell(ctx, 0, 0, 212, 212); fs(ctx, '#6b7682', NAVY, 4);
    const base = `rgb(${Math.round(lerp(246, 233, mix))},${Math.round(lerp(244, 120, mix))},${Math.round(lerp(240, 170, mix))})`;
    ell(ctx, 0, 0, 200, 200); fs(ctx, base, null);
    ctx.save(); ell(ctx, 0, 0, 200, 200); ctx.clip();
    // red pool + swirl
    const red = o.red ?? 0;
    if (red > 0) { ell(ctx, 0, 0, 40 + red * 110, 40 + red * 110); ctx.fillStyle = `rgba(200,30,60,${0.85 * (1 - mix * 0.8)})`; ctx.fill(); }
    if (mix > 0) {
      ctx.lineCap = 'round';
      for (let arm = 0; arm < 3; arm++) {
        ctx.beginPath();
        for (let k = 0; k <= 60; k++) { const u = k / 60, a = arm * 2.09 + u * 7 + t * 3, r = u * 190; k ? ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r) : ctx.moveTo(0, 0); }
        ctx.lineWidth = 26; ctx.strokeStyle = `rgba(200,40,90,${0.5 * (1 - mix * 0.6)})`; ctx.stroke();
        ctx.lineWidth = 8; ctx.strokeStyle = `rgba(255,255,255,${0.35 * (1 - mix)})`; ctx.stroke();
      }
    }
    ctx.restore();
    ell(ctx, -70, -70, 60, 26, -0.7); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fill();
    if (pour > 0) { // stream from the can (top-left, off-centre)
      const wob = Math.sin(t * 20) * 6;
      ctx.beginPath(); ctx.moveTo(-420, -520); ctx.quadraticCurveTo(-120, -260 + wob, wob * 0.5, 0);
      ctx.lineWidth = 34 * pour; ctx.strokeStyle = NAVY; ctx.stroke(); ctx.lineWidth = 24 * pour; ctx.strokeStyle = '#d42a4a'; ctx.stroke();
      ctx.lineWidth = 6 * pour; ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.stroke();
      ell(ctx, 0, 0, 30, 30); ctx.fillStyle = '#d42a4a'; ctx.fill();
    }
    ctx.restore();
  };

  P.stopwatch = (ctx, x, y, s = 1, o = {}) => {
    const sec = o.sec || 0;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.beginPath(); ctx.rect(-22, -250, 44, 50); fs(ctx, '#c9d0d8', NAVY, 5);
    ell(ctx, 0, -258, 40, 16); fs(ctx, '#e6ebef', NAVY, 5);
    const g = ctx.createRadialGradient(-60, -60, 20, 0, 0, 220); g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#9aa6b2');
    ell(ctx, 0, 0, 210, 210); fs(ctx, g, NAVY, 7);
    ell(ctx, 0, 0, 180, 180); fs(ctx, '#fbfbf7', NAVY, 4);
    for (let k = 0; k < 60; k++) { const a = (k / 60) * Math.PI * 2, r0 = k % 5 ? 164 : 148; line(ctx, Math.sin(a) * r0, -Math.cos(a) * r0, Math.sin(a) * 174, -Math.cos(a) * 174, NAVY, k % 5 ? 2 : 5); }
    // 15-minute wedge
    if (o.wedge) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 140, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * clamp(o.wedge) * 0.25); ctx.closePath(); ctx.fillStyle = 'rgba(226,88,156,.35)'; ctx.fill(); }
    const a = (sec / 60) * Math.PI * 2;
    line(ctx, 0, 0, Math.sin(a) * 150, -Math.cos(a) * 150, '#c8243c', 7);
    ell(ctx, 0, 0, 14, 14); fs(ctx, '#c8243c', NAVY, 3);
    if (o.text) label(ctx, o.text, 0, 80, { size: 46, color: NAVY, stroke: false });
    ell(ctx, -80, -100, 50, 22, -0.6); ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.fill();
    ctx.restore();
  };

  /** strength gauge (dial) — value 0..1 */
  P.gauge = (ctx, x, y, s = 1, o = {}) => {
    const v = clamp(o.value ?? 0.5);
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.beginPath(); ctx.roundRect(-200, -200, 400, 300, 30); fs(ctx, '#2c3e52', NAVY, 6);
    ell(ctx, 0, 0, 170, 170); fs(ctx, '#f6f3ea', NAVY, 5);
    const arc = (a0, a1, c) => { ctx.beginPath(); ctx.arc(0, 0, 140, Math.PI + a0 * Math.PI, Math.PI + a1 * Math.PI); ctx.lineWidth = 26; ctx.strokeStyle = c; ctx.stroke(); };
    arc(0, 0.33, '#d84a4a'); arc(0.33, 0.66, '#e8c547'); arc(0.66, 1, '#4caf6a');
    const a = Math.PI + v * Math.PI;
    line(ctx, 0, 0, Math.cos(a) * 130, Math.sin(a) * 130, NAVY, 9);
    ell(ctx, 0, 0, 16, 16); fs(ctx, NAVY, null);
    label(ctx, o.text || 'KEKUATAN', 0, 60, { size: 32, color: NAVY, stroke: false });
    ctx.restore();
  };

  P.battery = (ctx, x, y, s = 1, o = {}) => {
    const lv = clamp(o.level ?? 1);
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.beginPath(); ctx.roundRect(-80, -140, 160, 280, 24); fs(ctx, '#f6f3ea', NAVY, 7);
    ctx.beginPath(); ctx.rect(-30, -165, 60, 25); fs(ctx, '#f6f3ea', NAVY, 6);
    const c = lv > 0.5 ? '#4caf6a' : lv > 0.2 ? '#e8c547' : '#d84a4a';
    const n = Math.ceil(lv * 4 - 1e-6);
    for (let k = 0; k < n; k++) { ctx.beginPath(); ctx.rect(-58, 92 - k * 62, 116, 48); fs(ctx, c, NAVY, 3); }
    ctx.restore();
  };

  /** CRT monitor. o.screen(ctx, w, h) draws the feed in a w×h box. Returns screen rect (world) */
  P.monitor = (ctx, x, y, s = 1, o = {}) => {
    const W = 300, H = 230;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.beginPath(); ctx.roundRect(-W / 2 - 40, -H / 2 - 40, W + 80, H + 110, 26); fs(ctx, '#d9d2c2', NAVY, 6);
    ctx.save(); ctx.beginPath(); ctx.roundRect(-W / 2, -H / 2, W, H, 18); ctx.clip();
    ctx.fillStyle = '#1a2230'; ctx.fillRect(-W / 2, -H / 2, W, H);
    if (o.screen) { ctx.save(); ctx.translate(-W / 2, -H / 2); o.screen(ctx, W, H); ctx.restore(); }
    for (let yy = -H / 2; yy < H / 2; yy += 6) { ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.fillRect(-W / 2, yy, W, 2); }
    const gl = ctx.createRadialGradient(-60, -60, 10, 0, 0, 260); gl.addColorStop(0, 'rgba(255,255,255,.18)'); gl.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = gl; ctx.fillRect(-W / 2, -H / 2, W, H);
    ctx.restore();
    ctx.beginPath(); ctx.roundRect(-W / 2, -H / 2, W, H, 18); fs(ctx, null, NAVY, 5);
    ell(ctx, W / 2 + 10, H / 2 + 40, 8, 8); ctx.fillStyle = o.on === false ? '#555' : '#5cff8a'; ctx.fill();
    if (D.lit && o.on !== false) D.lit.bloom(ctx, 0, 0, 340, { alpha: 0.35, color: '150,200,255' });
    ctx.restore();
    return { x: x - (W / 2) * s, y: y - (H / 2) * s, w: W * s, h: H * s, cx: x, cy: y };
  };

  /** night guard room: back wall, desk, wall clock, lamp. Returns {deskY} */
  P.guardRoom = (ctx, o = {}) => {
    ctx.fillStyle = '#5d7690'; ctx.fillRect(-400, -400, 1880, 1700);
    for (let y = -400; y < 1300; y += 50) line(ctx, -400, y, 1480, y, 'rgba(20,35,60,.15)', 3);
    ctx.fillStyle = '#7f95aa'; ctx.fillRect(-400, 1300, 1880, 1100);
    // clock
    ctx.save(); ctx.translate(820, 520); ell(ctx, 0, 0, 90, 90); fs(ctx, '#f6f3ea', NAVY, 6);
    const tm = o.clock ?? 0.1; line(ctx, 0, 0, Math.sin(tm * Math.PI * 2) * 60, -Math.cos(tm * Math.PI * 2) * 60, NAVY, 6); line(ctx, 0, 0, Math.sin(tm * 24) * 40, -Math.cos(tm * 24) * 40, NAVY, 8); ctx.restore();
    // desk
    ctx.beginPath(); ctx.rect(-200, 1180, 1480, 60); fs(ctx, '#8a5a34', NAVY, 6);
    ctx.beginPath(); ctx.rect(-200, 1240, 1480, 500); fs(ctx, '#6e4628', NAVY, 6);
    // desk lamp (warm practical)
    line(ctx, 900, 1180, 930, 1030, NAVY, 10); ctx.beginPath(); ctx.moveTo(880, 1040); ctx.lineTo(990, 1010); ctx.lineTo(1000, 1060); ctx.closePath(); fs(ctx, '#2e7d5b', NAVY, 4);
    if (D.lit) { D.lit.bloom(ctx, 960, 1080, 260, { alpha: 0.6, color: '255,200,120' }); }
    // mug
    ctx.beginPath(); ctx.rect(150, 1110, 70, 70); fs(ctx, '#f6f3ea', NAVY, 4);
    return { deskY: 1180 };
  };

  /** stylised contiguous-USA silhouette with pink pins appearing (o.p 0..1) */
  const US = [[0.02, 0.08], [0.12, 0.02], [0.55, 0.03], [0.58, 0.0], [0.63, 0.06], [0.7, 0.1], [0.74, 0.12], [0.8, 0.1], [0.88, 0.06], [0.93, 0.02], [0.98, 0.07], [0.94, 0.14], [0.9, 0.2], [0.86, 0.26], [0.84, 0.34], [0.86, 0.4], [0.8, 0.5], [0.78, 0.58], [0.8, 0.7], [0.83, 0.82], [0.8, 0.9], [0.76, 0.8], [0.73, 0.66], [0.66, 0.64], [0.6, 0.66], [0.55, 0.7], [0.5, 0.8], [0.46, 0.82], [0.43, 0.74], [0.38, 0.66], [0.3, 0.64], [0.2, 0.6], [0.15, 0.52], [0.08, 0.42], [0.04, 0.3], [0.02, 0.18]];
  const inPoly = (x, y, pts) => { let c = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [xi, yi] = pts[i], [xj, yj] = pts[j]; if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c; } return c; };
  P.usa = (ctx, o = {}) => {
    const x0 = o.x ?? 90, y0 = o.y ?? 700, w = o.w ?? 900, h = o.h ?? 560, p = o.p ?? 0;
    const pts = US.map(([u, v]) => [x0 + u * w, y0 + v * h]);
    ctx.fillStyle = 'rgba(20,30,70,.25)'; poly(ctx, pts.map(([x, y]) => [x + 14, y + 18])); ctx.fill();
    D.smooth(ctx, pts.concat([pts[0]]), true); fs(ctx, '#e7eef3', NAVY, 6);
    const pins = [];
    for (let k = 0; pins.length < (o.n || 46) && k < 2000; k++) { const u = rnd(k * 3.1 + 7), v = rnd(k * 5.7 + 2); if (inPoly(u, v, US)) pins.push([u, v, rnd(k + 99)]); }
    pins.sort((a, b) => a[2] - b[2]);
    pins.forEach(([u, v], i) => {
      const a = clamp((p * pins.length - i) / 2);
      if (a <= 0) return;
      const r = 14 * ease.outBack(a);
      ell(ctx, x0 + u * w, y0 + v * h, r, r); fs(ctx, C.pink, NAVY, 3);
    });
  };

  /** concrete chunks + dust flying from (x,y), te = seconds since impact */
  P.debris = (ctx, x, y, te, o = {}) => {
    if (te < 0) return;
    const n = o.n || 26;
    for (let k = 0; k < n; k++) {
      const a = -Math.PI / 2 + (rnd(k) - 0.5) * 2.6, sp = 500 + rnd(k + 9) * 900;
      const px = x + Math.cos(a) * sp * te, py = y + Math.sin(a) * sp * te + 1400 * te * te;
      const al = clamp(1 - te / 1.4); if (al <= 0) continue;
      ctx.save(); ctx.translate(px, py); ctx.rotate(te * (rnd(k + 3) - 0.5) * 20); ctx.globalAlpha = al;
      const sz = 10 + rnd(k + 5) * 26; poly(ctx, [[-sz, -sz * 0.6], [sz * 0.8, -sz], [sz, sz * 0.5], [-sz * 0.4, sz]]); fs(ctx, k % 3 ? '#b8c0c8' : C.pinkSide, NAVY, 3);
      ctx.restore();
    }
    for (let k = 0; k < 6; k++) { const r = 30 + te * 160 + rnd(k) * 30, al = clamp(0.28 - te * 0.3); if (al <= 0) break; ell(ctx, x + (rnd(k + 1) - 0.5) * 520 * (0.2 + te), y + 10 - te * 60, r, r * 0.55); ctx.fillStyle = `rgba(235,230,235,${al})`; ctx.fill(); }
  };

  /** branching cracks; p 0..1 grows them; o.glow for an angry red glow */
  P.cracks = (ctx, x, y, s = 1, p = 1, o = {}) => {
    if (p <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineCap = 'round';
    const branch = (sx, sy, a, len, depth, seed) => {
      if (depth > 3 || len < 12) return;
      const L = len * clamp(p * 1.6 - depth * 0.25);
      if (L <= 0) return;
      const ex = sx + Math.cos(a) * L, ey = sy + Math.sin(a) * L;
      if (o.glow) { line(ctx, sx, sy, ex, ey, `rgba(255,60,90,${0.35 * o.glow})`, 16 - depth * 3); }
      line(ctx, sx, sy, ex, ey, NAVY, 6 - depth);
      branch(ex, ey, a + (rnd(seed) - 0.5) * 1.2, len * 0.7, depth + 1, seed * 3 + 1);
      if (rnd(seed + 5) > 0.4) branch(ex, ey, a + (rnd(seed + 2) > 0.5 ? 0.8 : -0.8), len * 0.5, depth + 1, seed * 7 + 2);
    };
    for (let k = 0; k < (o.n || 6); k++) branch(0, 0, (k / (o.n || 6)) * Math.PI * 2 + rnd(k), o.len || 140, 0, k + 1);
    ctx.restore();
  };

  /** blueprint graph of an effect over time; o.f(u) → 0..1, o.p draw progress, o.mark (0..1 x) */
  P.graph = (ctx, o = {}) => {
    const x0 = o.x ?? 140, y0 = o.y ?? 640, w = o.w ?? 800, h = o.h ?? 600, p = o.p ?? 1;
    ctx.fillStyle = '#12243c'; ctx.fillRect(-400, -400, 1880, 2700);
    for (let x = -400; x < 1500; x += 60) line(ctx, x, -400, x, 2300, 'rgba(120,170,230,.1)', 2);
    for (let y = -400; y < 2300; y += 60) line(ctx, -400, y, 1500, y, 'rgba(120,170,230,.1)', 2);
    line(ctx, x0, y0 + h, x0 + w, y0 + h, '#9fd0ff', 5); line(ctx, x0, y0, x0, y0 + h, '#9fd0ff', 5);
    if (o.base != null) { ctx.setLineDash([14, 12]); line(ctx, x0, y0 + h * (1 - o.base), x0 + w, y0 + h * (1 - o.base), 'rgba(159,208,255,.6)', 3); ctx.setLineDash([]); }
    if (o.mark != null) { ctx.setLineDash([10, 10]); line(ctx, x0 + w * o.mark, y0 - 20, x0 + w * o.mark, y0 + h, '#ffd76a', 4); ctx.setLineDash([]); }
    ctx.beginPath();
    const N = 120;
    for (let k = 0; k <= N * p; k++) { const u = k / N, v = o.f(u); const px = x0 + u * w, py = y0 + h * (1 - v); k ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
    ctx.lineWidth = 16; ctx.strokeStyle = 'rgba(226,88,156,.35)'; ctx.stroke();
    ctx.lineWidth = 8; ctx.strokeStyle = C.pink; ctx.stroke();
    return { x0, y0, w, h };
  };

  D.prison = P;
})(typeof window !== 'undefined' ? window : globalThis);
