/* =========================================================================
 * packs/toon.js — exaggerated cartoon FX (topic-agnostic)
 *   T.speedLines   radial anime focus lines around a point (shock / reveal)
 *   T.sunburst     full-frame two-tone radial stripes ("take" background)
 *   T.motion       horizontal speed streaks behind a moving thing
 *   T.burst        spiky impact star, optional text ("DOR!", "KLIK")
 *   T.emanata      floating !, ?, ?!, … above a head (pops in with overshoot)
 *   T.vein         anger vein mark
 *   T.dust         dust puff that expands/fades with q 0..1
 *   T.dizzy        stars orbiting a head
 *   T.spray        sweat drops flying off a head
 *   T.smoke        drifting grey smoke puffs (jammed gun, engine)
 *   T.shake(t,amp) helper → [dx, dy] deterministic jitter
 * All deterministic (t-driven), drawn in story space (1080 x 1920).
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, ease, rnd, noise1 } = root.ENG;
  const r2 = (i, j = 0) => rnd(i * 13.7 + j * 91.3 + 0.5);
  const D = root.D, INK = D.INK, { ell, fs, line } = D;
  const T = {};
  const TAU = Math.PI * 2;

  T.shake = (t, amp = 1, seed = 0) => [noise1(t * 37 + seed) * 14 * amp, noise1(t * 33 + seed + 9) * 10 * amp];

  T.speedLines = (ctx, cx, cy, o = {}) => {
    const n = o.n || 46, rIn = o.rIn || 330, rOut = o.rOut || 1700, t = o.t || 0, a = o.alpha ?? 0.9;
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = o.color || INK;
    const f = Math.floor(t * 12); // re-randomise 12x/s like hand-drawn lines
    for (let i = 0; i < n; i++) {
      const ang = (i / n) * TAU + r2(i, f) * 0.12, w = 0.006 + r2(i + 7, f) * 0.016;
      const r0 = rIn * (0.85 + r2(i + 3, f) * 0.5);
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
      ctx.lineTo(cx + Math.cos(ang - w) * rOut, cy + Math.sin(ang - w) * rOut);
      ctx.lineTo(cx + Math.cos(ang + w) * rOut, cy + Math.sin(ang + w) * rOut);
      ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  };

  T.sunburst = (ctx, cx, cy, o = {}) => {
    const n = o.n || 18, t = o.t || 0, rot = t * (o.spin ?? 0.25);
    ctx.fillStyle = o.c1 || '#ffcf3f'; ctx.fillRect(-500, -500, 2080, 2920);
    ctx.fillStyle = o.c2 || '#ffb21f';
    for (let i = 0; i < n; i++) {
      const a0 = rot + (i / n) * TAU, a1 = a0 + TAU / n / 2;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, 3000, a0, a1); ctx.closePath(); ctx.fill();
    }
  };

  T.motion = (ctx, x, y, o = {}) => {
    const n = o.n || 6, len = o.len || 260, h = o.h || 240, dir = o.dir || -1, t = o.t || 0;
    ctx.save(); ctx.lineCap = 'round';
    for (let i = 0; i < n; i++) {
      const yy = y - h / 2 + (i + 0.5) * (h / n) + noise1(i * 3.1 + t * 4) * 10;
      const q = (t * 3 + r2(i, 4)) % 1, l = len * (0.5 + r2(i, 9) * 0.6);
      const x0 = x + dir * (30 + q * 60);
      line(ctx, x0, yy, x0 + dir * l, yy, o.color || 'rgba(255,255,255,.85)', o.w || 8);
    }
    ctx.restore();
  };

  T.burst = (ctx, x, y, r, o = {}) => {
    const sc = o.scale ?? 1, a = o.alpha ?? 1;
    if (sc <= 0 || a <= 0) return;
    ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(sc, sc);
    const n = o.n || 12;
    ctx.beginPath();
    for (let i = 0; i < n * 2; i++) {
      const rr = i % 2 ? r * 0.55 : r * (0.9 + r2(i, 5) * 0.25), ang = (i / (n * 2)) * TAU;
      ctx.lineTo(Math.cos(ang) * rr, Math.sin(ang) * rr);
    }
    ctx.closePath(); fs(ctx, o.color || '#ffd23f', INK, 8);
    if (o.inner !== false) {
      ctx.beginPath();
      for (let i = 0; i < n * 2; i++) { const rr = i % 2 ? r * 0.3 : r * 0.55, ang = (i / (n * 2)) * TAU + 0.1; ctx.lineTo(Math.cos(ang) * rr, Math.sin(ang) * rr); }
      ctx.closePath(); ctx.fillStyle = o.inner || '#ffffff'; ctx.fill();
    }
    if (o.text) D.label(ctx, o.text, 0, 4, { size: o.size || r * 0.55, color: o.textColor || '#e0303a' });
    ctx.restore();
  };

  /** kind: '!', '?', '?!', '!!', '...'; q = pop-in progress (0..1, overshoots) */
  T.emanata = (ctx, x, y, kind, o = {}) => {
    const q = o.q ?? 1, s = (o.s || 1) * ease.outBack(clamp(q)), t = o.t || 0;
    if (s <= 0.01) return;
    ctx.save(); ctx.translate(x, y + Math.sin(t * 7) * 6); ctx.rotate(Math.sin(t * 5) * 0.08); ctx.scale(s, s);
    ctx.font = '900 150px Inter, "Arial Black", Impact, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round'; ctx.lineWidth = 22; ctx.strokeStyle = INK; ctx.strokeText(kind, 0, 0);
    ctx.fillStyle = o.color || (kind.includes('?') ? '#5fc8ff' : '#ff3b3b'); ctx.fillText(kind, 0, 0);
    ctx.restore();
  };

  T.vein = (ctx, x, y, o = {}) => {
    const s = (o.s || 1) * (1 + 0.15 * Math.sin((o.t || 0) * 14));
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineCap = 'round';
    for (let k = 0; k < 4; k++) {
      ctx.save(); ctx.rotate(k * Math.PI / 2 + 0.6);
      ctx.beginPath(); ctx.moveTo(6, 6); ctx.quadraticCurveTo(26, 4, 30, 22);
      ctx.lineWidth = 15; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 8; ctx.strokeStyle = '#e8343c'; ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
  };

  T.dust = (ctx, x, y, q, o = {}) => {
    if (q <= 0 || q >= 1) return;
    const s = o.s || 1, n = o.n || 7, a = (1 - q) * (o.alpha ?? 0.95);
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    for (let i = 0; i < n; i++) {
      const ang = Math.PI + (i / (n - 1)) * Math.PI * (o.up ? -1 : 1) * -1, d = 40 + ease.outCubic(q) * (110 + r2(i, 2) * 70);
      const px = Math.cos(ang) * d * 1.4, py = -Math.abs(Math.sin(ang)) * d * 0.6 - q * 30;
      const r = 28 + q * 40 + r2(i, 3) * 16;
      ell(ctx, px, py, r, r * 0.85); fs(ctx, `rgba(${o.color || '226,196,150'},${a})`, `rgba(28,26,32,${a * 0.6})`, 4);
    }
    ctx.restore();
  };

  T.dizzy = (ctx, x, y, o = {}) => {
    const t = o.t || 0, r = o.r || 110, n = o.n || 4;
    for (let i = 0; i < n; i++) {
      const a = t * 5 + (i / n) * TAU, px = x + Math.cos(a) * r, py = y + Math.sin(a) * r * 0.3;
      ctx.save(); ctx.translate(px, py); ctx.rotate(t * 6 + i);
      ctx.beginPath();
      for (let k = 0; k < 10; k++) { const rr = k % 2 ? 9 : 22, aa = (k / 10) * TAU - Math.PI / 2; ctx.lineTo(Math.cos(aa) * rr, Math.sin(aa) * rr); }
      ctx.closePath(); fs(ctx, '#ffd23f', INK, 4); ctx.restore();
    }
  };

  T.spray = (ctx, x, y, o = {}) => {
    const t = o.t || 0, s = o.s || 1, n = o.n || 6;
    for (let i = 0; i < n; i++) {
      const q = (t * 2.2 + r2(i, 1)) % 1, side = i % 2 ? 1 : -1, ang = -Math.PI / 2 + side * (0.5 + r2(i, 6) * 0.9);
      const px = x + Math.cos(ang) * (60 + q * 170) * s, py = y + Math.sin(ang) * (60 + q * 120) * s + q * q * 160 * s;
      ctx.save(); ctx.translate(px, py); ctx.rotate(ang + Math.PI / 2); ctx.scale(s, s);
      ctx.beginPath(); ctx.moveTo(0, -18); ctx.quadraticCurveTo(12, 6, 0, 12); ctx.quadraticCurveTo(-12, 6, 0, -18);
      fs(ctx, `rgba(150,210,255,${1 - q})`, `rgba(28,26,32,${0.8 * (1 - q)})`, 3); ctx.restore();
    }
  };

  T.smoke = (ctx, x, y, o = {}) => {
    const t = o.t || 0, s = o.s || 1, n = o.n || 6, a0 = o.alpha ?? 0.9;
    for (let i = 0; i < n; i++) {
      const q = (t * (o.speed || 0.8) + i / n) % 1, a = (1 - q) * a0;
      const px = x + (noise1(i * 2 + t) * 30 + q * (o.drift ?? 40)) * s, py = y - q * 220 * s, r = (18 + q * 50) * s;
      ell(ctx, px, py, r, r * 0.9); fs(ctx, `rgba(${o.color || '200,200,205'},${a})`, `rgba(28,26,32,${a * 0.5})`, 3);
    }
  };

  /**
   * Dance pose generator for D.char: returns {armL, armR, jump, lean, squash, tilt, walk, flip?}.
   * style: 'jig' (hops, arms pumping), 'flail' (windmill arms, wobbly), 'twist' (side-to-side, spins)
   * or omit to pick by seed. e = energy 0..1.5 (tired dancers ~0.4, frenzy 1.3).
   */
  T.dance = (t, seed = 0, e = 1, style) => {
    const st = style || ['jig', 'flail', 'twist'][seed % 3], ph = t + seed * 0.37, b = Math.abs(Math.sin(ph * 7));
    if (st === 'jig') return { armL: 2.4 + Math.sin(ph * 7) * 0.6 * e, armR: 2.4 - Math.sin(ph * 7) * 0.6 * e, jump: b * 70 * e, squash: 1 + (b - 0.5) * 0.18 * e, lean: Math.sin(ph * 3.5) * 0.12 * e, tilt: Math.sin(ph * 7) * 0.12, walk: true };
    if (st === 'flail') return { armL: 1.6 + Math.sin(ph * 9) * 1.3 * e, armR: 1.6 + Math.sin(ph * 9 + Math.PI) * 1.3 * e, jump: b * 30 * e, squash: 1 + Math.sin(ph * 14) * 0.08 * e, lean: Math.sin(ph * 4.5) * 0.22 * e, tilt: Math.sin(ph * 9) * 0.25, shake: 0.2 * e, walk: true };
    return { armL: 2.0 + Math.sin(ph * 5) * 0.9 * e, armR: 0.6 + Math.sin(ph * 5) * 0.5 * e, jump: b * 25 * e, squash: 1 + Math.sin(ph * 10) * 0.07 * e, lean: Math.sin(ph * 5) * 0.3 * e, tilt: -Math.sin(ph * 5) * 0.2, flip: Math.sin(ph * 2.5) > 0, walk: true };
  };

  D.toon = T;
})(typeof window !== 'undefined' ? window : globalThis);
