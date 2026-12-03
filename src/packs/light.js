/* =========================================================================
 * packs/light.js — v2 lighting kit (house style, every topic can use it)
 *   One hard key light (sun through a window) + cool fill:
 *   D.lit.patch   light patch on a surface, with bar/mullion shadows (gobo)
 *   D.lit.shaft   faint volumetric beam from window to patch
 *   D.lit.bloom   glow around a light source
 *   D.lit.grade   full-frame colour grade (multiply / screen / overlay)
 *   D.lit.haze    atmospheric haze band (big rooms, distance)
 *   D.lit.ao      soft dark line in corners / contact edges
 * ========================================================================= */
(function (root) {
  'use strict';
  const D = root.D;
  const L2 = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const quad = (ctx, q) => { ctx.beginPath(); ctx.moveTo(q[0][0], q[0][1]); for (let i = 1; i < q.length; i++) ctx.lineTo(q[i][0], q[i][1]); ctx.closePath(); };

  D.lit = {
    /**
     * q = [farLeft, farRight, nearRight, nearLeft]; bars = number of vertical
     * bars (gaps between them stay lit), cross = horizontal bar fractions.
     */
    patch(ctx, q, o = {}) {
      const color = o.color || '255,240,210', a = o.alpha ?? 0.42, bars = o.bars || 0, bw = o.barWidth ?? 0.08, cross = o.cross || [];
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.fillStyle = `rgba(${color},${a})`;
      const strips = [];
      if (!bars) strips.push([0, 1]);
      else { const n = bars + 1, gap = (1 - bars * bw) / n; let u = 0; for (let i = 0; i < n; i++) { strips.push([u, u + gap]); u += gap + bw; } }
      const cuts = [0, ...cross.flatMap((c) => [c - 0.03, c + 0.03]), 1];
      for (const [u0, u1] of strips) for (let k = 0; k < cuts.length; k += 2) {
        const v0 = cuts[k], v1 = cuts[k + 1];
        const fl = L2(q[0], q[3], v0), fr = L2(q[1], q[2], v0), nl = L2(q[0], q[3], v1), nr = L2(q[1], q[2], v1);
        quad(ctx, [L2(fl, fr, u0), L2(fl, fr, u1), L2(nl, nr, u1), L2(nl, nr, u0)]); ctx.fill();
      }
      ctx.restore();
    },
    /** beam from window quad w (4 pts) to patch quad p (4 pts) */
    shaft(ctx, w, p, o = {}) {
      const color = o.color || '255,240,210', a = o.alpha ?? 0.14;
      const cx0 = (w[0][0] + w[2][0]) / 2, cy0 = (w[0][1] + w[2][1]) / 2, cx1 = (p[0][0] + p[2][0]) / 2, cy1 = (p[0][1] + p[2][1]) / 2;
      const g = ctx.createLinearGradient(cx0, cy0, cx1, cy1);
      g.addColorStop(0, `rgba(${color},${a})`); g.addColorStop(1, `rgba(${color},0)`);
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = g;
      quad(ctx, [w[0], w[1], p[1], p[2], p[3], p[0]]); ctx.fill();
      quad(ctx, [w[3], w[2], p[2], p[3]]); ctx.fill();
      ctx.restore();
    },
    bloom(ctx, x, y, r, o = {}) {
      const color = o.color || '255,245,225', a = o.alpha ?? 0.55;
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, `rgba(${color},${a})`); g.addColorStop(0.35, `rgba(${color},${a * 0.35})`); g.addColorStop(1, `rgba(${color},0)`);
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); ctx.restore();
    },
    /** full-frame grade in SCREEN space (call from a scene overlay) */
    grade(ctx, color, a, mode = 'multiply', W = 1080, H = 1920) {
      ctx.save(); ctx.globalCompositeOperation = mode; ctx.globalAlpha = a; ctx.fillStyle = color; ctx.fillRect(0, 0, W, H); ctx.restore();
    },
    haze(ctx, y0, y1, o = {}) {
      const color = o.color || '210,225,240', a = o.alpha ?? 0.35;
      const g = ctx.createLinearGradient(0, y0, 0, y1);
      g.addColorStop(0, `rgba(${color},0)`); g.addColorStop(0.5, `rgba(${color},${a})`); g.addColorStop(1, `rgba(${color},0)`);
      ctx.fillStyle = g; ctx.fillRect(-600, y0, 2400, y1 - y0);
    },
    /** soft dark line along a polyline (corner ambient occlusion / contact) */
    ao(ctx, pts, o = {}) {
      const w = o.width ?? 40, a = o.alpha ?? 0.22, color = o.color || '20,25,60';
      ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      for (let k = 4; k >= 1; k--) {
        ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
        ctx.lineWidth = (w * k) / 4; ctx.strokeStyle = `rgba(${color},${a / 3})`; ctx.stroke();
      }
      ctx.restore();
    },
  };
})(typeof window !== 'undefined' ? window : globalThis);
