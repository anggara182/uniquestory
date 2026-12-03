/* =========================================================================
 * packs/hospital.js — 19th-century hospital pack (uses prison.js rooms)
 *   H.bed        hospital bed with a patient's head on the pillow
 *   H.basin      wash stand with bowl + chlorine bottle
 *   H.hands      close-up of hands washing (germs fade with o.wash)
 *   H.people     pictogram grid (o.grey = indices shown as lost)
 *   H.chart      mortality line chart on paper (drop at a marker)
 *   H.microscope microscope view: wiggling germs
 *   H.stamp      red stamp
 *   H.sign       wall sign / poster
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, lerp, ease, rnd } = root.ENG;
  const D = root.D, INK = D.INK, { ell, poly, fs, line, label } = D;
  const NAVY = '#1b1a2f';
  const H = {};

  H.bed = (ctx, x, y, s, o = {}) => {
    const t = o.t || 0;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(20,30,60,.22)'; ell(ctx, 0, 6, 230, 22); ctx.fill();
    for (const lx of [-190, 190]) { ctx.beginPath(); ctx.rect(lx - 10, -160, 20, 160); fs(ctx, '#e8ecef', NAVY, 4); }
    ctx.beginPath(); ctx.roundRect(-200, -190, 400, 40, 14); fs(ctx, '#e8ecef', NAVY, 4); // headboard rail
    ctx.beginPath(); ctx.roundRect(-210, -110, 420, 70, 20); fs(ctx, '#f7f5f0', NAVY, 4); // mattress
    if (o.patient !== false) {
      ctx.save(); ctx.translate(0, -150); ell(ctx, 0, 0, 62, 58); fs(ctx, o.pale ? '#e9efe6' : '#fbf8f0', NAVY, 5);
      D.face(ctx, { expr: o.expr || 'calm', look: o.look || 0 }, t, o.seed || 0);
      ctx.restore();
      ctx.beginPath(); ctx.moveTo(-200, -100); ctx.quadraticCurveTo(0, -150, 200, -100); ctx.lineTo(200, -50); ctx.lineTo(-200, -50); ctx.closePath(); fs(ctx, o.blanket || '#9fbfd9', NAVY, 4);
    }
    ctx.restore();
  };

  H.basin = (ctx, x, y, s, o = {}) => {
    const t = o.t || 0;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(20,30,60,.22)'; ell(ctx, 0, 6, 150, 16); ctx.fill();
    for (const lx of [-90, 90]) line(ctx, lx, 0, lx * 0.7, -330, NAVY, 14), line(ctx, lx, 0, lx * 0.7, -330, '#8a5a34', 8);
    ell(ctx, 0, -340, 150, 40); fs(ctx, '#f4f6f8', NAVY, 6);
    ell(ctx, 0, -345, 120, 28); fs(ctx, '#bfe4f2', NAVY, 4);
    for (let k = 0; k < 3; k++) { const q = (t * 0.8 + k / 3) % 1; ell(ctx, (k - 1) * 40, -345, 20 + q * 50, 6 + q * 12); ctx.strokeStyle = `rgba(255,255,255,${1 - q})`; ctx.lineWidth = 3; ctx.stroke(); }
    // chlorine bottle
    ctx.beginPath(); ctx.roundRect(110, -470, 80, 120, 14); fs(ctx, '#d9efe1', NAVY, 5);
    ctx.beginPath(); ctx.rect(132, -505, 36, 36); fs(ctx, '#8a5a34', NAVY, 4);
    ctx.beginPath(); ctx.rect(116, -440, 68, 46); fs(ctx, '#f7f4ec', NAVY, 3);
    label(ctx, o.label || 'KAPORIT', 150, -417, { size: 15, color: NAVY, stroke: false, weight: 800 });
    ctx.restore();
  };

  /** two hands rubbing; o.wash 0..1 removes germs, adds foam */
  H.hands = (ctx, x, y, s, o = {}) => {
    const t = o.t || 0, w = clamp(o.wash || 0), rub = Math.sin(t * 10) * 18 * (w > 0 && w < 1 ? 1 : 0.2);
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const hand = (sd) => {
      ctx.save(); ctx.translate(sd * (70 + rub * sd), sd * rub * 0.3); ctx.scale(sd, 1);
      ctx.beginPath(); ctx.roundRect(-40, -150, 150, 230, 60); fs(ctx, '#f6dcc4', NAVY, 6); // palm
      for (let f = 0; f < 4; f++) { ctx.beginPath(); ctx.roundRect(-30 + f * 34, -260, 30, 130, 15); fs(ctx, '#f6dcc4', NAVY, 5); }
      ctx.beginPath(); ctx.roundRect(-110, -110, 90, 40, 20); fs(ctx, '#f6dcc4', NAVY, 5); // thumb
      ctx.beginPath(); ctx.rect(-50, 70, 170, 140); fs(ctx, '#2b2b33', NAVY, 5); // sleeve
      ctx.restore();
    };
    hand(-1); hand(1);
    // germs fade as the hands get washed
    for (let k = 0; k < 26; k++) {
      const a = clamp(1 - w * 1.3 + rnd(k) * 0.2); if (a <= 0.02) continue;
      const gx = (rnd(k + 1) - 0.5) * 360, gy = -220 + rnd(k + 7) * 300, wig = Math.sin(t * 6 + k) * 3;
      ell(ctx, gx + wig, gy, 10, 7, rnd(k) * 3); fs(ctx, `rgba(90,170,70,${0.85 * a})`, `rgba(28,40,20,${a})`, 2);
    }
    if (w > 0) for (let k = 0; k < 22; k++) { const q = (t * 0.7 + rnd(k)) % 1, bx = (rnd(k + 3) - 0.5) * 380, by = -40 - rnd(k + 9) * 260 - q * 60, r = 10 + rnd(k) * 18; ell(ctx, bx, by, r, r); fs(ctx, `rgba(255,255,255,${0.75 * Math.min(w * 2, 1) * (1 - q * 0.6)})`, `rgba(150,190,220,${0.6 * Math.min(w * 2, 1)})`, 2); }
    ctx.restore();
  };

  /** pictogram grid: n people, cols per row; o.grey = Set of lost indices, o.p reveal progress */
  H.people = (ctx, x0, y0, n, cols, o = {}) => {
    const sz = o.size || 70, grey = o.grey || new Set(), p = o.p ?? 1;
    for (let i = 0; i < n; i++) {
      const a = clamp(p * n - i); if (a <= 0) continue;
      const cx = x0 + (i % cols) * sz * 1.25, cy = y0 + Math.floor(i / cols) * sz * 1.6;
      const lost = grey.has(i), col = lost ? '#3b3f4a' : (o.color || '#f3a3c8');
      ctx.save(); ctx.translate(cx, cy); ctx.scale(ease.outBack(a), ease.outBack(a));
      ell(ctx, 0, -sz * 0.55, sz * 0.26, sz * 0.26); fs(ctx, col, NAVY, 3);
      ctx.beginPath(); ctx.roundRect(-sz * 0.32, -sz * 0.24, sz * 0.64, sz * 0.7, sz * 0.25); fs(ctx, col, NAVY, 3);
      ctx.restore();
    }
  };

  /** paper chart: values[] (0..1 of max), o.p reveal, o.mark index of the marker line */
  H.chart = (ctx, o) => {
    const x0 = o.x ?? 140, y0 = o.y ?? 620, w = o.w ?? 800, h = o.h ?? 620, v = o.values, p = o.p ?? 1;
    ctx.beginPath(); ctx.rect(x0 - 70, y0 - 110, w + 140, h + 220); fs(ctx, '#f7f4ec', NAVY, 6);
    for (let k = 0; k <= 4; k++) line(ctx, x0, y0 + (h * k) / 4, x0 + w, y0 + (h * k) / 4, 'rgba(27,26,47,.12)', 3);
    line(ctx, x0, y0, x0, y0 + h, NAVY, 5); line(ctx, x0, y0 + h, x0 + w, y0 + h, NAVY, 5);
    if (o.mark != null) { const mx = x0 + (w * o.mark) / (v.length - 1); ctx.setLineDash([14, 10]); line(ctx, mx, y0 - 30, mx, y0 + h, '#2f8a5a', 5); ctx.setLineDash([]); if (o.markText) label(ctx, o.markText, mx, y0 - 60, { size: 34, color: '#2f8a5a', stroke: false }); }
    ctx.beginPath();
    const N = (v.length - 1) * p;
    for (let i = 0; i <= Math.floor(N); i++) { const px = x0 + (w * i) / (v.length - 1), py = y0 + h * (1 - v[i]); i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
    if (N % 1 > 0 && Math.floor(N) + 1 < v.length) { const i = Math.floor(N), f = N % 1; ctx.lineTo(x0 + (w * (i + f)) / (v.length - 1), y0 + h * (1 - lerp(v[i], v[i + 1], f))); }
    ctx.lineWidth = 12; ctx.strokeStyle = '#d0263c'; ctx.stroke();
    if (o.title) label(ctx, o.title, x0 + w / 2, y0 - 70, { size: 40, color: NAVY, stroke: false });
    (o.labels || []).forEach(([txt, i, val, a]) => { if (a > 0) label(ctx, txt, x0 + (w * i) / (v.length - 1), y0 + h * (1 - val) - 50, { size: 54, color: '#d0263c', alpha: a, scale: 0.7 + 0.3 * a }); });
  };

  H.microscope = (ctx, x, y, r, o = {}) => {
    const t = o.t || 0;
    ctx.fillStyle = '#101418'; ctx.fillRect(-400, -400, 1880, 2700);
    ctx.save(); ell(ctx, x, y, r, r); ctx.clip();
    const g = ctx.createRadialGradient(x, y, r * 0.2, x, y, r); g.addColorStop(0, '#f2f7e8'); g.addColorStop(1, '#b9cfa8'); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2);
    for (let k = 0; k < 40; k++) {
      const px = x + (rnd(k) - 0.5) * r * 1.8 + Math.sin(t * 1.3 + k) * 12, py = y + (rnd(k + 5) - 0.5) * r * 1.8 + Math.cos(t * 1.1 + k) * 12;
      if (k % 3) { ell(ctx, px, py, 26, 11, rnd(k + 2) * 3 + t * 0.3); fs(ctx, '#7fbf5a', '#2f5a1f', 4); }
      else { for (let c = 0; c < 4; c++) { ell(ctx, px + c * 18, py + Math.sin(c) * 6, 9, 9); fs(ctx, '#a6d27a', '#2f5a1f', 3); } }
    }
    ctx.restore();
    ell(ctx, x, y, r, r); fs(ctx, null, '#2a2f36', 30);
  };

  H.stamp = (ctx, x, y, s, text, a = 1) => {
    if (a <= 0.01) return;
    ctx.save(); ctx.translate(x, y); ctx.rotate(-0.2); const k = 1 + (1 - a) * 0.8; ctx.scale(s * k, s * k); ctx.globalAlpha = a;
    ctx.beginPath(); ctx.roundRect(-220, -80, 440, 160, 16); ctx.lineWidth = 14; ctx.strokeStyle = '#d0263c'; ctx.stroke();
    label(ctx, text, 0, 4, { size: 96, color: '#d0263c', stroke: false, alpha: a });
    ctx.restore();
  };

  H.sign = (ctx, x, y, s, lines, o = {}) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.beginPath(); ctx.roundRect(-230, -150, 460, 300, 18); fs(ctx, o.bg || '#2f8a5a', NAVY, 6);
    let yy = -150 + 300 / (lines.length + 1);
    for (const [txt, sz] of lines) { label(ctx, txt, 0, yy, { size: sz, color: '#ffffff', stroke: false }); yy += 300 / (lines.length + 1); }
    ctx.restore();
  };

  D.hospital = H;
})(typeof window !== 'undefined' ? window : globalThis);
