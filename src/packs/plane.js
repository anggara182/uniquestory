/* =========================================================================
 * packs/plane.js — aviation asset pack
 *   A.sky          sky gradient + parallax clouds (+ altitude feel)
 *   A.jet          side-view 1950s jetliner (window corner radius o.round 0..1)
 *   A.cabin        cabin interior in perspective, windows with clouds
 *   A.radar        green CRT radar with blips (o.lost → blips vanish)
 *   A.apron        airport apron with parked jets (grounded)
 *   A.tank         water-tank fatigue test: fuselage section inside a pool
 *   A.counter      digital cycle counter
 *   A.windowClose  close-up of a window cut-out in the skin (stress, crack)
 *   A.flow         blueprint stress-flow lines around an opening
 *   A.clip         paper clip bent back and forth (metal fatigue analogy)
 *   A.stamp        red rubber stamp
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, lerp, ease, rnd } = root.ENG;
  const D = root.D, INK = D.INK, { ell, poly, fs, line, shade, label } = D;
  const NAVY = '#1b1a2f';
  const A = {};
  const rrect = (ctx, x, y, w, h, r) => { ctx.beginPath(); ctx.roundRect(x, y, w, h, Math.max(0, Math.min(r, w / 2, h / 2))); };

  A.sky = (ctx, o = {}) => {
    const t = o.t || 0, sc = o.scroll ?? t * 260;
    D.sky(ctx, o.colors || ['#3d8fd6', '#8cc7f0', '#e4f4ff']);
    if (o.sun !== false) D.sun(ctx, o.sunX ?? 860, o.sunY ?? 380, 60, t);
    for (let layer = 0; layer < 3; layer++) {
      const sp = [0.25, 0.6, 1.4][layer], y0 = [700, 1250, 1750][layer], s = [0.7, 1.1, 1.8][layer], a = [0.55, 0.75, 0.9][layer];
      for (let k = 0; k < 5; k++) { const x = (((k * 420 + layer * 130) - sc * sp) % 2200 + 2200) % 2200 - 500; D.cloud(ctx, x, y0 + ((k * 97) % 160) - 80, s, `rgba(255,255,255,${a})`); }
    }
  };

  /** side-view jetliner facing right. o.round: window corner radius (0 square → 1 round) */
  A.jet = (ctx, o) => {
    const s = o.s || 1, rd = clamp(o.round ?? 0.15);
    ctx.save(); ctx.translate(o.x, o.y); ctx.rotate(o.rot || 0); ctx.scale(s, s); ctx.lineJoin = 'round';
    // far wing + tailplane
    poly(ctx, [[-60, 10], [60, 10], [-140, -120], [-200, -120]]); fs(ctx, '#aeb7c2', NAVY, 5);
    // fuselage
    ctx.beginPath(); ctx.moveTo(-430, -46); ctx.lineTo(330, -60); ctx.quadraticCurveTo(470, -55, 480, 6); ctx.quadraticCurveTo(470, 60, 330, 62); ctx.lineTo(-420, 46); ctx.quadraticCurveTo(-470, 0, -430, -46); ctx.closePath();
    const g = ctx.createLinearGradient(0, -60, 0, 62); g.addColorStop(0, '#ffffff'); g.addColorStop(0.55, '#e6ebf0'); g.addColorStop(1, '#9aa6b2');
    fs(ctx, g, NAVY, 6);
    ctx.fillStyle = '#2f5d9a'; ctx.fillRect(-420, 4, 760, 12); // cheatline
    poly(ctx, [[-430, -46], [-470, -170], [-420, -175], [-330, -50]]); fs(ctx, '#e6ebf0', NAVY, 5); // fin
    ctx.fillStyle = '#2f5d9a'; poly(ctx, [[-455, -128], [-420, -132], [-388, -84], [-436, -84]]); ctx.fill();
    // cockpit windows
    poly(ctx, [[400, -40], [440, -32], [452, -14], [396, -18]]); fs(ctx, '#2a3f55', NAVY, 3);
    // cabin windows
    for (let k = 0; k < 14; k++) {
      const x = -330 + k * 46, w = 26, h = 26;
      rrect(ctx, x, -34, w, h, 2 + rd * 13); fs(ctx, '#2a3f55', NAVY, 3);
      if (o.crack && k === 6) { ctx.strokeStyle = '#ff5a3c'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x + w, -34); ctx.lineTo(x + w + 10 * o.crack, -44 * o.crack - 34 + 34 * (1 - o.crack)); ctx.lineTo(x + w + 20 * o.crack, -58 * o.crack); ctx.stroke(); }
    }
    // near wing with buried engines
    poly(ctx, [[-80, 20], [120, 20], [-60, 190], [-150, 190]]); fs(ctx, '#c3cbd4', NAVY, 6);
    for (const ex of [-20, 40]) { ell(ctx, ex + 30, 26, 22, 14); fs(ctx, '#3a4552', NAVY, 4); }
    ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(-380, -52, 700, 6);
    if (o.text) label(ctx, o.text, -100, -88 + 140, { size: 22, color: '#2f5d9a', stroke: false });
    ctx.restore();
  };

  A.cabin = (ctx, o = {}) => {
    const t = o.t || 0, rd = clamp(o.round ?? 0.15), sc = o.scroll ?? t * 500;
    const vp = [540, 930];
    ctx.fillStyle = '#efe9dd'; ctx.fillRect(-400, -400, 1880, 2700);
    // ceiling + floor + side walls (curved feel via bands)
    poly(ctx, [[-400, -400], [1480, -400], [700, 780], [380, 780]]); fs(ctx, '#f7f4ee', null);
    poly(ctx, [[-400, 2300], [1480, 2300], [700, 1080], [380, 1080]]); fs(ctx, '#3d5a80', null);
    for (let k = 1; k < 8; k++) { const m = 1 + k * 0.7, y = vp[1] + (1080 - vp[1]) * m; line(ctx, -400, y, 1480, y, 'rgba(255,255,255,.08)', 3); }
    ctx.beginPath(); ctx.rect(380, 780, 320, 300); fs(ctx, '#d9d2c3', NAVY, 4); // bulkhead
    ctx.beginPath(); ctx.rect(470, 820, 140, 260); fs(ctx, '#c6bda9', NAVY, 4);
    // windows on both walls at several depths
    for (const side of [-1, 1]) for (const m of [1.25, 1.8, 2.6, 3.8]) {
      const xw = vp[0] + side * 200 * m, yw = vp[1] - 40 * m, w = 46 * m, h = 60 * m;
      ctx.save(); rrect(ctx, xw - w / 2, yw - h / 2, w, h, (4 + rd * 22) * m); ctx.clip();
      const sk = ctx.createLinearGradient(0, yw - h / 2, 0, yw + h / 2); sk.addColorStop(0, '#5aa7e6'); sk.addColorStop(1, '#d9efff'); ctx.fillStyle = sk; ctx.fillRect(xw - w, yw - h, w * 2, h * 2);
      const cx = ((xw + (sc * side * 0.15 * m)) % (w * 2) + w * 2) % (w * 2) - w; ell(ctx, xw + cx * 0.6, yw + h * 0.2, w * 0.45, h * 0.18); ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.fill();
      ctx.restore();
      rrect(ctx, xw - w / 2, yw - h / 2, w, h, (4 + rd * 22) * m); fs(ctx, null, NAVY, 3 + m);
      rrect(ctx, xw - w / 2 - 8 * m, yw - h / 2 - 8 * m, w + 16 * m, h + 16 * m, (8 + rd * 26) * m); fs(ctx, null, 'rgba(27,26,47,.25)', 2 * m);
      if (D.lit) D.lit.bloom(ctx, xw, yw, w * 1.6, { alpha: 0.25 });
    }
    // seat rows
    for (const m of [3.6, 2.6, 1.8]) for (const side of [-1, 1]) {
      const x0 = vp[0] + side * 60 * m, x1 = vp[0] + side * 190 * m, y = vp[1] + 130 * m, h = 110 * m / 2;
      rrect(ctx, Math.min(x0, x1), y - h, Math.abs(x1 - x0), h, 14 * m / 2); fs(ctx, '#2f6a8a', NAVY, 4);
      ctx.beginPath(); ctx.rect(Math.min(x0, x1), y - h, Math.abs(x1 - x0), h * 0.25); fs(ctx, '#f4f1ea', null);
    }
    return { vp, floorAt: (u, m) => [vp[0] + (lerp(380, 700, u) - vp[0]) * m, vp[1] + (1080 - vp[1]) * m] };
  };

  A.radar = (ctx, o = {}) => {
    const t = o.t || 0, x = o.x ?? 540, y = o.y ?? 960, r = o.r ?? 380;
    ctx.fillStyle = '#0a1a12'; ctx.fillRect(-400, -400, 1880, 2700);
    ell(ctx, x, y, r + 40, r + 40); fs(ctx, '#20302a', NAVY, 10);
    ell(ctx, x, y, r, r); fs(ctx, '#062312', null);
    for (let k = 1; k <= 3; k++) { ell(ctx, x, y, (r * k) / 3, (r * k) / 3); ctx.strokeStyle = 'rgba(80,255,140,.25)'; ctx.lineWidth = 3; ctx.stroke(); }
    line(ctx, x - r, y, x + r, y, 'rgba(80,255,140,.2)', 2); line(ctx, x, y - r, x, y + r, 'rgba(80,255,140,.2)', 2);
    const a = t * 2.2;
    ctx.save(); ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, r, a - 0.6, a); ctx.closePath(); const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, 'rgba(80,255,140,.05)'); g.addColorStop(1, 'rgba(80,255,140,.35)'); ctx.fillStyle = g; ctx.fill(); ctx.restore();
    (o.blips || []).forEach((b, i) => {
      const lost = (o.lost || [])[i] || 0; if (lost >= 1) return;
      const bx = x + b[0] * r, by = y + b[1] * r, bl = 0.5 + 0.5 * Math.cos(Math.atan2(by - y, bx - x) - a);
      ell(ctx, bx, by, 12, 12); ctx.fillStyle = `rgba(120,255,170,${(0.4 + 0.6 * bl) * (1 - lost)})`; ctx.fill();
      if (lost > 0) { ctx.strokeStyle = `rgba(255,90,80,${1 - lost})`; ctx.lineWidth = 4; ell(ctx, bx, by, 20 + lost * 60, 20 + lost * 60); ctx.stroke(); }
    });
  };

  A.apron = (ctx, o = {}) => {
    D.sky(ctx, ['#9fb6c8', '#d4dde4', '#eef2f4']);
    ctx.fillStyle = '#8b939b'; ctx.fillRect(-400, 1150, 1880, 1200);
    for (let k = 0; k < 6; k++) line(ctx, -400, 1250 + k * 140, 1480, 1250 + k * 140, 'rgba(255,255,255,.15)', 4);
    poly(ctx, [[-300, 1150], [-300, 820], [200, 760], [700, 820], [700, 1150]]); fs(ctx, '#6d7883', NAVY, 5); // hangar
    ctx.beginPath(); ctx.rect(-100, 900, 600, 250); fs(ctx, '#3b4651', NAVY, 4);
    A.jet(ctx, { x: 620, y: 1240, s: 0.75, round: 0.15 });
    A.jet(ctx, { x: 340, y: 1560, s: 1.0, round: 0.15 });
  };

  A.tank = (ctx, o = {}) => {
    const t = o.t || 0, pulse = o.pulse || 0;
    ctx.fillStyle = '#5c6670'; ctx.fillRect(-400, -400, 1880, 2700);
    for (let x = -400; x < 1500; x += 140) line(ctx, x, -400, x, 900, 'rgba(0,0,0,.12)', 6);
    ctx.beginPath(); ctx.rect(-100, 760, 1280, 1000); fs(ctx, '#35424f', NAVY, 8); // pool wall
    const wg = ctx.createLinearGradient(0, 820, 0, 1740); wg.addColorStop(0, '#5fb2d9'); wg.addColorStop(1, '#1f5f8a');
    ctx.fillStyle = wg; ctx.fillRect(-90, 820, 1260, 930);
    // fuselage section inside
    const sw = 1 + pulse * 0.025;
    ctx.save(); ctx.translate(540, 1260); ctx.scale(1, sw);
    ctx.beginPath(); ctx.roundRect(-520, -170, 1040, 340, 170); fs(ctx, '#d8dee4', NAVY, 6);
    for (let k = 0; k < 9; k++) { rrect(ctx, -380 + k * 90, -60, 40, 40, 4); fs(ctx, '#2a3f55', NAVY, 3); }
    ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.fillRect(-480, -150, 960, 14);
    ctx.restore();
    // pipes + bubbles
    line(ctx, 540, 400, 540, 1090, '#c9a227', 26); line(ctx, 540, 400, 540, 1090, NAVY, 4);
    for (let k = 0; k < 16; k++) { const q = (t * 0.6 + k / 16) % 1; ell(ctx, 100 + ((k * 137) % 880), 1700 - q * 860, 8 + (k % 3) * 4, 8 + (k % 3) * 4); ctx.strokeStyle = `rgba(255,255,255,${0.6 * (1 - q)})`; ctx.lineWidth = 3; ctx.stroke(); }
    // surface shimmer
    for (let k = 0; k < 6; k++) line(ctx, -90 + k * 220 + Math.sin(t * 2 + k) * 20, 830, 60 + k * 220 + Math.sin(t * 2 + k) * 20, 830, 'rgba(255,255,255,.5)', 5);
    ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.fillRect(-90, 820, 1260, 930);
  };

  A.counter = (ctx, x, y, s, value, o = {}) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.beginPath(); ctx.roundRect(-230, -80, 460, 160, 20); fs(ctx, '#111418', '#c9d0d8', 6);
    ctx.fillStyle = o.color || '#ff5a3c'; ctx.font = '800 96px "JetBrains Mono", monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(String(Math.floor(value)).padStart(4, '0'), 0, 6);
    if (o.text) label(ctx, o.text, 0, 125, { size: 34, color: '#ffffff', stroke: false });
    ctx.restore();
  };

  /** window cut-out close-up: o.round 0..1, o.crack 0..1, o.stress 0..1 (red heat at corners) */
  A.windowClose = (ctx, x, y, s, o = {}) => {
    const rd = clamp(o.round ?? 0), w = 420, h = 520, r = 10 + rd * 200;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    if (o.bg !== false) { ctx.fillStyle = '#d4dbe2'; ctx.fillRect(-900, -1100, 1800, 2200); for (let yy = -1100; yy < 1100; yy += 120) line(ctx, -900, yy, 900, yy, 'rgba(27,26,47,.12)', 3); }
    for (let k = 0; k < 28; k++) { const a = (k / 28) * Math.PI * 2; ell(ctx, Math.cos(a) * (w / 2 + 70), Math.sin(a) * (h / 2 + 70), 7, 7); ctx.fillStyle = '#8a95a1'; ctx.fill(); }
    if (o.stress) for (const [cx, cy] of [[w / 2, -h / 2], [-w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]]) {
      const ix = cx - Math.sign(cx) * r * 0.3, iy = cy - Math.sign(cy) * r * 0.3, R = 150 + (1 - rd) * 60;
      const g = ctx.createRadialGradient(ix, iy, 0, ix, iy, R); g.addColorStop(0, `rgba(255,60,40,${o.stress * (1 - rd * 0.85) * 0.8})`); g.addColorStop(1, 'rgba(255,60,40,0)');
      ctx.fillStyle = g; ctx.fillRect(ix - R, iy - R, R * 2, R * 2);
    }
    rrect(ctx, -w / 2 - 30, -h / 2 - 30, w + 60, h + 60, r + 30); fs(ctx, '#b9c3cd', NAVY, 6);
    ctx.save(); rrect(ctx, -w / 2, -h / 2, w, h, r); ctx.clip();
    const sk = ctx.createLinearGradient(0, -h / 2, 0, h / 2); sk.addColorStop(0, '#4f9fe2'); sk.addColorStop(1, '#dff2ff'); ctx.fillStyle = sk; ctx.fillRect(-w, -h, w * 2, h * 2);
    D.cloud(ctx, -150, 80, 1.2); ctx.restore();
    rrect(ctx, -w / 2, -h / 2, w, h, r); fs(ctx, null, NAVY, 8);
    if (o.crack > 0) { // zig-zag from the top-right corner outward
      const pts = [[w / 2 - 6, -h / 2 + 6]], n = 8;
      for (let k = 1; k <= n * o.crack; k++) pts.push([w / 2 + k * 34 + (k % 2 ? 10 : -6), -h / 2 - k * 30 + (k % 2 ? -8 : 8)]);
      ctx.beginPath(); pts.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)));
      ctx.lineWidth = 14; ctx.strokeStyle = 'rgba(255,80,60,.35)'; ctx.stroke(); ctx.lineWidth = 6; ctx.strokeStyle = NAVY; ctx.stroke();
    }
    ctx.restore();
  };

  /** blueprint stress-flow lines around an opening (round 0 → crowd at sharp corners) */
  A.flow = (ctx, x, y, s, o = {}) => {
    const rd = clamp(o.round ?? 0), w = 300, h = 380, r = 8 + rd * 150, n = 9;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    for (let k = 0; k < n; k++) {
      const off = 26 + k * k * 7.5 * (0.6 + rd * 0.4), ww = w / 2 + off, hh = h / 2 + off, rr = r + off * (0.25 + rd * 0.9);
      const hot = 1 - k / n, a = 0.25 + 0.6 * hot;
      rrect(ctx, -ww, -hh, ww * 2, hh * 2, rr);
      ctx.lineWidth = 3 + hot * (1 - rd) * 6; ctx.strokeStyle = rd < 0.5 && k < 3 ? `rgba(255,90,70,${a})` : `rgba(159,208,255,${a})`; ctx.stroke();
    }
    rrect(ctx, -w / 2, -h / 2, w, h, r); fs(ctx, '#0d1b2e', '#9fd0ff', 6);
    if (rd < 0.5) for (const [cx, cy] of [[w / 2, -h / 2], [-w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]]) { ell(ctx, cx, cy, 26, 26); ctx.fillStyle = `rgba(255,70,50,${0.7 * (1 - rd * 2)})`; ctx.fill(); }
    ctx.restore();
  };

  /** paper clip: o.bend -1..1 (wiggle), o.broken → snapped in two */
  A.clip = (ctx, x, y, s, o = {}) => {
    const b = o.bend || 0, br = o.broken || 0;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const path = () => { ctx.beginPath(); ctx.moveTo(-40, 160); ctx.lineTo(-40, -120); ctx.arc(0, -120, 40, Math.PI, 0); ctx.lineTo(40, 120); ctx.arc(10, 120, 30, 0, Math.PI); ctx.lineTo(-20, -60); };
    for (const sd of br ? [-1, 1] : [0]) {
      ctx.save();
      if (br) { ctx.translate(sd * 30 * br, sd * 20 * br); ctx.rotate(sd * 0.25 * br); ctx.beginPath(); ctx.rect(-200, sd < 0 ? -400 : 0, 400, 400); ctx.clip(); }
      else ctx.rotate(b * 0.5);
      path(); ctx.lineWidth = 22; ctx.strokeStyle = NAVY; ctx.stroke(); ctx.lineWidth = 12; ctx.strokeStyle = '#c9d0d8'; ctx.stroke();
      ctx.restore();
    }
    if (o.heat) { ell(ctx, 0, 0, 40, 40); ctx.fillStyle = `rgba(255,90,60,${0.5 * o.heat})`; ctx.fill(); }
    ctx.restore();
  };

  A.stamp = (ctx, x, y, s, text, a = 1) => {
    if (a <= 0.01) return;
    ctx.save(); ctx.translate(x, y); ctx.rotate(-0.18); const k = 1 + (1 - a) * 0.8; ctx.scale(s * k, s * k); ctx.globalAlpha = a;
    ctx.beginPath(); ctx.roundRect(-330, -70, 660, 140, 16); ctx.lineWidth = 12; ctx.strokeStyle = '#d0263c'; ctx.stroke();
    label(ctx, text, 0, 4, { size: 72, color: '#d0263c', stroke: false, alpha: a });
    ctx.restore();
  };

  D.plane = A;
})(typeof window !== 'undefined' ? window : globalThis);
