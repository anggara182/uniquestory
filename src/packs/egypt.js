/* =========================================================================
 * packs/egypt.js — ancient Egypt / geometry pack
 *   E.desert      sky, sun, dunes, pyramids, palms, optional Nile
 *   E.library     library interior with scroll shelves + sun patch
 *   E.scroll      papyrus scroll with text lines
 *   E.well        cut-away well; o.sun 0..1 lights the water at the bottom
 *   E.stick       vertical stick (gnomon) + shadow at angle o.ang (radians)
 *   E.earth       blueprint Earth: circle, two sticks, parallel rays, centre wedge
 *   E.flat        blueprint flat ground with two sticks + equal shadows
 *   E.pie         circle split into n slices, one highlighted
 *   E.map         Egypt map: Nile, Alexandria, Syene, dashed route, walker
 *   E.globe       blue globe with continents
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, lerp, ease, rnd } = root.ENG;
  const D = root.D, INK = D.INK, { ell, poly, fs, line, label } = D;
  const NAVY = '#1b1a2f';
  const E = {};
  const BP = { line: '#9fd0ff', hot: '#ffd76a', bg: '#12243c' };

  E.desert = (ctx, o = {}) => {
    const t = o.t || 0, hz = o.horizon ?? 1150, sc = o.scroll || 0;
    D.sky(ctx, ['#4fa3e0', '#a9d7f2', '#f7e6c2'], -500, -400, 2080, hz + 500);
    if (o.sun !== false) D.sun(ctx, o.sunX ?? 760, o.sunY ?? 360, 75, t, '255,220,140');
    if (o.pyramids !== false) {
      for (const [x, w, h] of [[200, 360, 260], [470, 260, 190], [-80, 220, 150]]) {
        const X = x - sc * 0.1;
        poly(ctx, [[X - w / 2, hz], [X, hz - h], [X + w / 2, hz]]); fs(ctx, '#e0b878', NAVY, 4);
        poly(ctx, [[X, hz - h], [X + w / 2, hz], [X + w * 0.12, hz]]); fs(ctx, '#c4955a', null);
      }
    }
    for (let k = 0; k < 3; k++) {
      const y = hz + 40 + k * 160, c = ['#ecc98e', '#e3b877', '#d9a862'][k];
      ctx.beginPath(); ctx.moveTo(-500, 2300);
      for (let x = -500; x <= 1600; x += 40) ctx.lineTo(x, y - Math.sin((x + sc * (0.3 + k * 0.4)) * 0.004 + k) * 40);
      ctx.lineTo(1600, 2300); ctx.closePath(); ctx.fillStyle = c; ctx.fill();
    }
    if (o.nile) { ctx.beginPath(); ctx.moveTo(-200, hz + 120); ctx.bezierCurveTo(300, hz + 60, 700, hz + 260, 1300, hz + 140); ctx.lineWidth = 60; ctx.strokeStyle = '#3f8fc0'; ctx.stroke(); ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(255,255,255,.4)'; ctx.stroke(); }
    if (o.palms !== false) for (let i = 0; i < 4; i++) {
      const x = ((i * 330 + 640 - sc * 0.5) % 1700 + 1700) % 1700 - 300, y = hz + 70 + (i % 2) * 30, h = 180;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 16, y - h / 2, x + 6, y - h); ctx.lineWidth = 12; ctx.strokeStyle = '#7a5530'; ctx.stroke();
      for (let f = 0; f < 6; f++) { const a = -Math.PI / 2 + (f - 2.5) * 0.55 + Math.sin(t * 1.4 + i + f) * 0.04; ctx.beginPath(); ctx.moveTo(x + 6, y - h); ctx.quadraticCurveTo(x + 6 + Math.cos(a) * 60, y - h + Math.sin(a) * 60 - 20, x + 6 + Math.cos(a) * 110, y - h + Math.sin(a) * 110 + 30); ctx.lineWidth = 10; ctx.strokeStyle = '#4f8a3a'; ctx.stroke(); }
    }
  };

  E.library = (ctx, o = {}) => {
    ctx.fillStyle = '#d9b98a'; ctx.fillRect(-400, -400, 1880, 2700);
    for (let y = -400; y < 1300; y += 60) line(ctx, -400, y, 1480, y, 'rgba(90,60,30,.15)', 3);
    // shelves of scroll cubbies
    for (const sx of [-260, 700]) for (let r = 0; r < 7; r++) for (let c = 0; c < 4; c++) {
      const x = sx + c * 150, y = 200 + r * 140;
      ctx.beginPath(); ctx.rect(x, y, 140, 130); fs(ctx, '#7a5530', NAVY, 4);
      for (let k = 0; k < 3; k++) { ell(ctx, x + 35 + k * 35, y + 95, 16, 16); fs(ctx, '#f0e0b8', NAVY, 3); ell(ctx, x + 35 + k * 35, y + 95, 5, 5); fs(ctx, '#c9a26a', null); }
    }
    for (const cx of [380, 700]) { ctx.beginPath(); ctx.rect(cx - 40, 0, 80, 1320); fs(ctx, '#efe0c0', NAVY, 5); for (let k = 0; k < 5; k++) line(ctx, cx - 30 + k * 15, 10, cx - 30 + k * 15, 1310, 'rgba(90,60,30,.2)', 3); }
    ctx.fillStyle = '#c9a26a'; ctx.fillRect(-400, 1300, 1880, 1100);
    if (D.lit) D.lit.patch(ctx, [[300, 1310], [780, 1310], [980, 1900], [140, 1900]], { bars: 2, alpha: 0.3 });
  };

  E.scroll = (ctx, x, y, s, o = {}) => {
    const open = clamp(o.open ?? 1), w = 520 * open + 40;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(40,25,10,.25)'; ctx.fillRect(-w / 2 + 14, -300, w, 640);
    ctx.beginPath(); ctx.rect(-w / 2, -310, w, 620); fs(ctx, '#f1e2bc', NAVY, 5);
    if (open > 0.5) { let yy = -230; for (const [txt, sz, c] of o.lines || []) { label(ctx, txt, 0, yy, { size: sz, color: c || '#5a3a1a', stroke: false, weight: 800, alpha: (open - 0.5) * 2 }); yy += sz * 1.5; } }
    for (const sd of [-1, 1]) { ctx.beginPath(); ctx.roundRect(sd * w / 2 - 26, -340, 52, 680, 26); fs(ctx, '#c9a26a', NAVY, 5); }
    ctx.restore();
  };

  /** cut-away well; o.sun 0..1 = sunlight reaching the water */
  E.well = (ctx, x, y, s, o = {}) => {
    const t = o.t || 0, sun = clamp(o.sun ?? 0);
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = '#b8874f'; ctx.fillRect(-700, 0, 1400, 1400); // ground cut
    for (let k = 0; k < 7; k++) line(ctx, -700, 120 + k * 160, 700, 120 + k * 160 + (k % 2 ? 20 : -10), 'rgba(80,50,20,.25)', 5);
    ctx.fillStyle = '#2a1d12'; ctx.fillRect(-110, 0, 220, 1040); // shaft
    for (let k = 0; k < 14; k++) { line(ctx, -110, k * 75, -80, k * 75, '#6b4a2e', 6); line(ctx, 110, k * 75, 80, k * 75, '#6b4a2e', 6); }
    ell(ctx, 0, 1040, 110, 26); fs(ctx, sun > 0 ? `rgb(${Math.round(lerp(40, 255, sun))},${Math.round(lerp(70, 245, sun))},${Math.round(lerp(110, 200, sun))})` : '#2f4a6a', NAVY, 4);
    if (sun > 0) {
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      const g = ctx.createLinearGradient(0, -900, 0, 1040); g.addColorStop(0, `rgba(255,240,190,${0.0})`); g.addColorStop(1, `rgba(255,240,190,${0.55 * sun})`);
      ctx.fillStyle = g; ctx.fillRect(-100, -900, 200, 1940); ctx.restore();
      if (D.lit) D.lit.bloom(ctx, 0, 1030, 260 * sun, { alpha: 0.9 * sun });
    }
    ctx.beginPath(); ctx.rect(-170, -70, 60, 70); fs(ctx, '#d9c29a', NAVY, 5); ctx.beginPath(); ctx.rect(110, -70, 60, 70); fs(ctx, '#d9c29a', NAVY, 5);
    ctx.restore();
  };

  E.stick = (ctx, x, y, s, o = {}) => {
    const ang = o.ang || 0, h = o.h ?? 400, L = Math.tan(ang) * h;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    if (L > 1) { const ex = L * 0.85, ey = L * 0.32; poly(ctx, [[-16, 2], [16, 2], [ex + 22, ey], [ex - 22, ey]]); fs(ctx, 'rgba(80,45,15,.55)', null); } // shadow on the ground plane (foreshortened toward the viewer)
    ell(ctx, 0, 4, 26, 8); ctx.fillStyle = 'rgba(90,55,20,.35)'; ctx.fill();
    line(ctx, 0, 0, 0, -h, NAVY, 20); line(ctx, 0, 0, 0, -h, '#a8763e', 11);
    if (o.label && L > 1) label(ctx, o.label, L * 0.45, L * 0.16 + 60, { size: 44, color: '#ffd23f' });
    ctx.restore();
  };

  const rays = (ctx, x0, x1, y0, y1, ang, n, col, a) => {
    for (let k = 0; k < n; k++) { const x = lerp(x0, x1, k / (n - 1)); line(ctx, x, y0, x + Math.tan(ang) * (y1 - y0), y1, col.replace('A', a), 4); }
  };
  /** blueprint Earth: o.p reveal; stick A at top (Syene), stick B rotated by o.deg */
  E.earth = (ctx, x, y, r, o = {}) => {
    const deg = (o.deg ?? 7.2) * Math.PI / 180 * (o.exag ?? 3), p = o.p ?? 1;
    ctx.save(); ctx.translate(x, y);
    ell(ctx, 0, 0, r, r); fs(ctx, 'rgba(159,208,255,.08)', BP.line, 6);
    const stickAt = (a, label2) => { const sx = Math.sin(a) * r, sy = -Math.cos(a) * r; line(ctx, sx, sy, sx + Math.sin(a) * 90, sy - Math.cos(a) * 90, BP.hot, 10); if (label2) label(ctx, label2, sx + Math.sin(a) * 150, sy - Math.cos(a) * 150, { size: 34, color: BP.line, stroke: false }); };
    stickAt(0, o.labelA); stickAt(-deg, o.labelB);
    if (o.rays !== false) for (let k = -4; k <= 4; k++) line(ctx, k * 60, -r - 500, k * 60, -r + (Math.abs(k) < 2 ? 0 : 60), 'rgba(255,215,106,.45)', 4);
    if (p > 0.3) {
      const q = clamp((p - 0.3) / 0.7);
      line(ctx, 0, 0, 0, -r, `rgba(159,208,255,${q})`, 3); line(ctx, 0, 0, Math.sin(-deg) * r, -Math.cos(-deg) * r, `rgba(159,208,255,${q})`, 3);
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r * 0.3, -Math.PI / 2 - deg, -Math.PI / 2); ctx.closePath(); ctx.fillStyle = `rgba(255,215,106,${0.5 * q})`; ctx.fill();
      if (o.angleText) label(ctx, o.angleText, -60, -r * 0.42, { size: 48, color: BP.hot, alpha: q });
    }
    ctx.restore();
  };

  E.flat = (ctx, x, y, w, o = {}) => {
    ctx.save(); ctx.translate(x, y);
    line(ctx, -w / 2, 0, w / 2, 0, BP.line, 6);
    for (let k = -5; k <= 5; k++) line(ctx, k * 70 - 80, -700, k * 70 + 80, 0, 'rgba(255,215,106,.4)', 4);
    for (const sx of [-w / 4, w / 4]) { line(ctx, sx, 0, sx, -200, BP.hot, 10); poly(ctx, [[sx, 0], [sx + 46, 0], [sx + 46, 6], [sx, 6]]); fs(ctx, 'rgba(159,208,255,.7)', null); }
    if (o.equal) label(ctx, '=', 0, -60, { size: 90, color: '#7fe0a0' });
    ctx.restore();
  };

  E.pie = (ctx, x, y, r, o = {}) => {
    const n = o.n || 50, hl = clamp(o.highlight ?? 1), p = o.p ?? 1;
    ctx.save(); ctx.translate(x, y);
    for (let k = 0; k < n * p; k++) {
      const a0 = -Math.PI / 2 + (k / n) * Math.PI * 2, a1 = a0 + Math.PI * 2 / n;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r, a0, a1); ctx.closePath();
      ctx.fillStyle = k === 0 ? `rgba(255,215,106,${0.3 + 0.7 * hl})` : 'rgba(159,208,255,.12)'; ctx.fill();
      ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(159,208,255,.5)'; ctx.stroke();
    }
    ell(ctx, 0, 0, r, r); fs(ctx, null, BP.line, 5);
    if (o.text) label(ctx, o.text, 0, -r - 90, { size: 72, color: BP.hot });
    ctx.restore();
  };

  /** Egypt map: o.route 0..1 dashed line Syene→Alexandria; o.walker 0..1 position */
  E.map = (ctx, o = {}) => {
    ctx.fillStyle = '#efe0bd'; ctx.fillRect(-400, -400, 1880, 2700);
    for (let k = 0; k < 30; k++) { ell(ctx, rnd(k) * 1080, rnd(k + 9) * 1920, 40 + rnd(k + 3) * 90, 30 + rnd(k + 5) * 60); ctx.fillStyle = 'rgba(160,110,50,.06)'; ctx.fill(); }
    ctx.fillStyle = '#9fc6dd'; ctx.fillRect(-400, -400, 1880, 520); label(ctx, 'LAUT TENGAH', 540, 0, { size: 40, color: '#4a7a9a', stroke: false });
    const NILE = [[600, 1720], [620, 1500], [560, 1300], [600, 1080], [540, 860], [560, 640], [500, 380], [430, 250]];
    D.smooth(ctx, NILE); ctx.lineWidth = 22; ctx.strokeStyle = '#3f8fc0'; ctx.stroke();
    poly(ctx, [[500, 380], [330, 130], [700, 130]]); fs(ctx, 'rgba(110,170,90,.5)', null); // delta
    const A = [360, 170], Sy = [600, 1700];
    const rp = clamp(o.route ?? 0);
    if (rp > 0) { ctx.setLineDash([24, 18]); line(ctx, Sy[0], Sy[1], lerp(Sy[0], A[0], rp), lerp(Sy[1], A[1], rp), '#c8243c', 8); ctx.setLineDash([]); }
    for (const [p, name] of [[A, 'ALEKSANDRIA'], [Sy, 'SYENE']]) { ell(ctx, p[0], p[1], 18, 18); fs(ctx, '#c8243c', NAVY, 4); label(ctx, name, p[0] + (name === 'SYENE' ? 0 : 60), p[1] + 60, { size: 40, color: NAVY, stroke: false }); }
    if (o.walker != null) {
      const q = clamp(o.walker), wx = lerp(Sy[0], A[0], q), wy = lerp(Sy[1], A[1], q);
      D.char(ctx, { robe: '#efe6cf', trim: '#8a5a34', x: wx + 60, y: wy, s: 0.42, t: o.t || 0, walk: 1, expr: 'neutral', seed: 91 });
      if (o.steps != null) label(ctx, `${Math.floor(o.steps).toLocaleString('id-ID')} langkah`, wx + 60, wy - 230, { size: 34, color: '#ffffff' });
    }
    return { A, Sy };
  };

  E.globe = (ctx, x, y, r, o = {}) => {
    const t = o.t || 0;
    if (D.lit) D.lit.bloom(ctx, x, y, r * 1.6, { alpha: 0.35, color: '140,200,255' });
    ell(ctx, x, y, r, r); const g = ctx.createRadialGradient(x - r * 0.4, y - r * 0.4, r * 0.1, x, y, r); g.addColorStop(0, '#6fc1f0'); g.addColorStop(1, '#1f5f9a'); fs(ctx, g, NAVY, 7);
    ctx.save(); ell(ctx, x, y, r, r); ctx.clip();
    for (let k = 0; k < 7; k++) { const cx = x + ((rnd(k) * 2.4 - 1.2 + t * 0.08) % 2.4 - 1.2) * r, cy = y + (rnd(k + 4) - 0.5) * r * 1.5; ell(ctx, cx, cy, r * (0.18 + rnd(k + 2) * 0.22), r * (0.12 + rnd(k + 8) * 0.18), rnd(k)); fs(ctx, '#6fbf4e', '#2f6a2a', 4); }
    ctx.restore();
    ell(ctx, x, y, r, r); fs(ctx, null, NAVY, 7);
    if (o.ring) { ctx.beginPath(); ctx.ellipse(x, y, r * 1.08, r * 0.28, 0, 0, Math.PI * 2 * clamp(o.ring)); ctx.lineWidth = 10; ctx.strokeStyle = '#ffd23f'; ctx.stroke(); }
  };

  D.egypt = E;
})(typeof window !== 'undefined' ? window : globalThis);
