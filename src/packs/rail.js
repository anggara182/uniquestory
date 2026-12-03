/* =========================================================================
 * packs/rail.js — railway asset pack (2D, v2 lighting-friendly)
 *   R.landscape     sawah + volcano countryside (dry 0..1 → kemarau), sun, palms
 *   R.trackSide     side-view track: ballast, sleepers, rails with joints/gaps
 *   R.trackPersp    track receding to the horizon; lateral buckle (sun kink)
 *   R.perspPoint    screen position/scale of a distance along trackPersp
 *   R.train         side-view steam train (wheels turn with distance, bounce)
 *   R.trainFront    front view locomotive (approaching), headlamp, brake sparks
 *   R.coach         coach interior in perspective (windows with moving scenery)
 *   R.gapCloseup    close-up of a rail joint (gap, joint bar, bolts, dimension)
 *   R.weldSparks, R.newspaper, R.thermo, R.heatHaze, R.stress, R.brakeSparks,
 *   R.railBar, R.arrow, R.stressMeter
 * Units: story space 1080 x 1920. Facing: trains face right.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, lerp, ease, rnd, noise1 } = root.ENG;
  const D = root.D, INK = D.INK, { ell, poly, fs, line, shade, label } = D;
  const NAVY = '#1b1a2f';
  const C = {
    steel: '#a3abb5', steelDark: '#5d646e', steelHi: '#eef1f4', tie: '#6b4a2e', ballast: '#a89a86', ballastDark: '#7d7060',
    loco: '#2d3a3a', locoTrim: '#c9a227', coach: '#8f2a24', coachTrim: '#e8c547', sky1: '#79bff0', sky2: '#d9f0fb',
    green: '#6fbf4e', greenDark: '#4f9a3a', dry: '#c9a95a', dryDark: '#a8873e', heat: '255,140,60',
  };
  const R = { C };
  const mix = (a, b, t) => { const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); const A = p(a), B = p(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], t))).join(',')})`; };

  // ---------------------------------------------------------------------
  R.landscape = (ctx, o = {}) => {
    const t = o.t || 0, dry = clamp(o.dry || 0), hz = o.horizon ?? 1120, sc = o.scroll || 0;
    D.sky(ctx, [mix('#6fb8ee', '#8cc4ea', dry), mix('#d6efff', '#f7e9c8', dry), mix('#eaf7ff', '#fff2d6', dry)], -500, -400, 2080, hz + 500);
    if (o.sun !== false) D.sun(ctx, o.sunX ?? 840, o.sunY ?? 420, 70 + dry * 25, t, dry > 0.4 ? '255,200,110' : '255,236,180');
    // volcano + ridges (far, parallax 0.1)
    ctx.save(); ctx.translate(-sc * 0.08, 0);
    poly(ctx, [[-300, hz], [180, hz - 300], [300, hz - 360], [360, hz - 352], [470, hz - 290], [900, hz - 40], [1500, hz]]); fs(ctx, mix('#7f9fb8', '#b49c88', dry), null);
    poly(ctx, [[262, hz - 340], [300, hz - 360], [360, hz - 352], [398, hz - 330], [360, hz - 318], [320, hz - 330]]); fs(ctx, 'rgba(255,255,255,.55)', null);
    ctx.restore();
    D.mountains(ctx, { y: hz + 10, color: mix('#5f9a6a', '#9c8a5a', dry), amp: 90, seed: 4, offset: sc * 0.25 });
    // fields: perspective bands down to the bottom
    const g1 = mix(C.green, C.dry, dry), g2 = mix(C.greenDark, C.dryDark, dry);
    for (let k = 0; k < 14; k++) {
      const y0 = hz + 20 + Math.pow(k / 14, 1.6) * 1000, y1 = hz + 20 + Math.pow((k + 1) / 14, 1.6) * 1000;
      ctx.fillStyle = k % 2 ? g1 : g2; ctx.fillRect(-500, y0, 2080, y1 - y0 + 1);
      ctx.strokeStyle = 'rgba(255,255,255,.12)'; ctx.lineWidth = 2;
      const off = ((sc * (0.3 + k * 0.08)) % 40 + 40) % 40;
      for (let x = -500 - off; x < 1600; x += 40) line(ctx, x, y0 + 2, x - 6, y1 - 2, 'rgba(30,70,20,.12)', 2);
    }
    // palm trees (mid ground, parallax 0.5)
    for (let i = 0; i < 6; i++) {
      const x = ((i * 310 + 120 - sc * 0.5) % 1900 + 1900) % 1900 - 400, y = hz + 40 + (i % 3) * 18, h = 170 + (i % 2) * 50;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 18, y - h / 2, x + 8, y - h); ctx.lineWidth = 12; ctx.strokeStyle = '#6b4a2e'; ctx.stroke();
      for (let f = 0; f < 6; f++) { const a = -Math.PI / 2 + (f - 2.5) * 0.55 + Math.sin(t * 1.5 + i + f) * 0.04; ctx.beginPath(); ctx.moveTo(x + 8, y - h); ctx.quadraticCurveTo(x + 8 + Math.cos(a) * 60, y - h + Math.sin(a) * 60 - 20, x + 8 + Math.cos(a) * 110, y - h + Math.sin(a) * 110 + 30); ctx.lineWidth = 10; ctx.strokeStyle = mix('#3f8a3a', '#7d7a3a', dry); ctx.stroke(); }
    }
    if (dry > 0 && o.haze !== false) R.heatHaze(ctx, -200, hz - 40, 1480, 260, t, dry);
  };

  // ---------------------------------------------------------------------
  R.trackSide = (ctx, o) => {
    const y = o.y, s = o.s || 1, x0 = o.x0 ?? -400, x1 = o.x1 ?? 1480;
    const seg = (o.segLen ?? 360) * s, gap = o.gap ?? 10 * s, sc = o.scroll || 0, heat = o.heat || 0;
    const rh = 22 * s, tieSp = 70 * s;
    // ballast
    poly(ctx, [[x0, y + rh + 44 * s], [x0, y + rh + 8 * s], [x1, y + rh + 8 * s], [x1, y + rh + 44 * s]]); fs(ctx, C.ballast, null);
    for (let k = 0; k < 60; k++) { const gx = x0 + ((rnd(k) * (x1 - x0) - sc) % (x1 - x0) + (x1 - x0)) % (x1 - x0); ell(ctx, gx, y + rh + 20 * s + rnd(k + 5) * 20 * s, 6 * s, 4 * s); ctx.fillStyle = C.ballastDark; ctx.fill(); }
    line(ctx, x0, y + rh + 8 * s, x1, y + rh + 8 * s, NAVY, 4 * s);
    // sleepers (seen from the side)
    for (let x = x0 - ((sc % tieSp) + tieSp) % tieSp; x < x1; x += tieSp) { ctx.beginPath(); ctx.rect(x - 16 * s, y + rh, 32 * s, 16 * s); fs(ctx, C.tie, NAVY, 3 * s); }
    // rails with joints
    const off = ((sc % seg) + seg) % seg;
    for (let xs = x0 - off - seg; xs < x1 + seg; xs += seg) {
      const a = xs + gap / 2, b = xs + seg - gap / 2;
      ctx.beginPath(); ctx.rect(a, y, b - a, rh * 0.55); fs(ctx, C.steel, null);
      ctx.beginPath(); ctx.rect(a, y + rh * 0.55, b - a, rh * 0.22); fs(ctx, C.steelDark, null);
      ctx.beginPath(); ctx.rect(a - 4 * s, y + rh * 0.77, b - a + 8 * s, rh * 0.23); fs(ctx, C.steel, null);
      ctx.beginPath(); ctx.rect(a, y, b - a, rh); fs(ctx, null, NAVY, 3 * s);
      line(ctx, a + 3, y + 3 * s, b - 3, y + 3 * s, C.steelHi, 3 * s);
      if (heat > 0) { ctx.fillStyle = `rgba(${C.heat},${0.45 * heat})`; ctx.fillRect(a, y, b - a, rh); }
      if (gap > 0.5 && o.joints !== false) { ctx.beginPath(); ctx.rect(xs - 34 * s, y + rh * 0.38, 68 * s, rh * 0.45); fs(ctx, C.steelDark, NAVY, 2 * s); for (const bx of [-22, -8, 8, 22]) { ell(ctx, xs + bx * s, y + rh * 0.6, 3 * s, 3 * s); ctx.fillStyle = '#d7dce2'; ctx.fill(); } }
    }
  };

  // ---------------------------------------------------------------------
  // perspective track: world distance d (0 = near) → screen via z = 1 + d / k
  const PD = (o) => ({ vx: o.vp?.[0] ?? 540, vy: o.vp?.[1] ?? 980, yN: o.yNear ?? 2100, g: o.gauge ?? 520, k: o.k ?? 260, lat: o.lat || (() => 0) });
  R.perspPoint = (o, d, side = 0) => {
    const p = PD(o), z = 1 + d / p.k;
    return [p.vx + (p.lat(d) + side * p.g / 2) / z, p.vy + (p.yN - p.vy) / z, 1 / z];
  };
  R.trackPersp = (ctx, o) => {
    const p = PD(o), dMax = o.dMax ?? 9000, sc = o.scroll || 0, seg = o.segLen ?? 1200, gap = o.gap ?? 30, heat = o.heat || 0;
    const pt = (d, side) => R.perspPoint(o, d, side);
    // ballast bed
    const ds = []; for (let z = 1; z < 1 + dMax / p.k; z *= 1.04) ds.push((z - 1) * p.k);
    const Lb = ds.map((d) => pt(d, -1.45)), Rb = ds.map((d) => pt(d, 1.45));
    poly(ctx, Lb.concat(Rb.reverse()).map(([x, y]) => [x, y])); fs(ctx, C.ballast, null);
    // sleepers far → near
    const tieSp = 160;
    const first = -(((sc % tieSp) + tieSp) % tieSp);
    const ties = []; for (let d = first; d < dMax; d += tieSp) if (d > -60) ties.push(d);
    for (let i = ties.length - 1; i >= 0; i--) {
      const d = ties[i], a = pt(d, -1.2), b = pt(d, 1.2), a2 = pt(d + 50, -1.2), b2 = pt(d + 50, 1.2);
      poly(ctx, [a, b, b2, a2]); fs(ctx, C.tie, a[2] > 0.25 ? NAVY : null, 3 * a[2]);
    }
    // rails (segments, skipping gaps)
    for (const side of [-1, 1]) {
      for (let i = ds.length - 2; i >= 0; i--) {
        const d0 = ds[i], d1 = ds[i + 1];
        if (gap > 0 && ((d0 + sc) % seg + seg) % seg < gap) continue;
        const a = pt(d0, side), b = pt(d1, side), w = 34 * a[2];
        line(ctx, a[0], a[1], b[0], b[1], NAVY, w + 6 * a[2]);
        line(ctx, a[0], a[1], b[0], b[1], heat > 0 ? mix('#a3abb5', '#e07a4a', heat) : C.steel, w);
        line(ctx, a[0] - side * w * 0.2, a[1], b[0] - side * w * 0.2, b[1], C.steelHi, w * 0.25);
      }
    }
  };

  // ---------------------------------------------------------------------
  R.train = (ctx, o) => {
    const s = o.s || 1, dist = o.dist || 0, t = o.t || 0, cars = o.cars ?? 2;
    const bounce = o.bounce || 0;
    ctx.save(); ctx.translate(o.x, o.y - bounce); ctx.scale(s, s); ctx.lineJoin = 'round';
    ctx.fillStyle = 'rgba(20,25,60,.25)'; ell(ctx, -360 * cars / 2 + 60, 6 + bounce / s, 260 + 330 * cars / 2, 16); ctx.fill();
    const wheel = (x, r) => {
      const a = dist / r;
      ell(ctx, x, -r, r, r); fs(ctx, '#2a2d33', NAVY, 5);
      ell(ctx, x, -r, r * 0.78, r * 0.78); fs(ctx, '#b3262b', NAVY, 3);
      for (let k = 0; k < 8; k++) { const aa = a + (k * Math.PI) / 4; line(ctx, x, -r, x + Math.cos(aa) * r * 0.75, -r + Math.sin(aa) * r * 0.75, NAVY, 4); }
      ell(ctx, x, -r, r * 0.18, r * 0.18); fs(ctx, '#e8c547', NAVY, 2);
    };
    // coaches (behind)
    for (let c = cars - 1; c >= 0; c--) {
      const cx = -470 - c * 340;
      ctx.beginPath(); ctx.roundRect(cx - 150, -230, 300, 170, 14); fs(ctx, C.coach, NAVY, 5);
      ctx.beginPath(); ctx.roundRect(cx - 160, -250, 320, 28, 12); fs(ctx, '#5a1d1a', NAVY, 4);
      ctx.fillStyle = C.coachTrim; ctx.fillRect(cx - 150, -98, 300, 8);
      for (let w = 0; w < 4; w++) { ctx.beginPath(); ctx.roundRect(cx - 128 + w * 66, -205, 46, 60, 8); fs(ctx, '#fff1c8', NAVY, 3); }
      ctx.beginPath(); ctx.rect(cx - 150, -66, 300, 14); fs(ctx, '#2a2d33', NAVY, 3);
      wheel(cx - 95, 26); wheel(cx - 45, 26); wheel(cx + 45, 26); wheel(cx + 95, 26);
      line(ctx, cx + 150, -80, cx + 190, -80, NAVY, 8);
    }
    // tender
    ctx.beginPath(); ctx.roundRect(-300, -190, 150, 130, 10); fs(ctx, C.loco, NAVY, 5);
    poly(ctx, [[-296, -190], [-280, -215], [-170, -215], [-154, -190]]); fs(ctx, '#1d1d22', NAVY, 4);
    wheel(-265, 26); wheel(-185, 26);
    // cab + boiler
    ctx.beginPath(); ctx.rect(-170, -270, 120, 210); fs(ctx, C.loco, NAVY, 5);
    ctx.beginPath(); ctx.rect(-182, -290, 144, 26); fs(ctx, '#1d1d22', NAVY, 4);
    ctx.beginPath(); ctx.roundRect(-150, -240, 80, 70, 8); fs(ctx, '#fff1c8', NAVY, 3);
    if (o.driver !== false) { ell(ctx, -110, -200, 22, 21); fs(ctx, '#fbf8f0', NAVY, 3); ell(ctx, -103, -203, 3, 4); ctx.fillStyle = NAVY; ctx.fill(); }
    ctx.beginPath(); ctx.roundRect(-60, -210, 260, 110, 50); fs(ctx, C.loco, NAVY, 5);
    for (const bx of [20, 110]) line(ctx, bx, -208, bx, -102, C.locoTrim, 6);
    ctx.beginPath(); ctx.rect(170, -205, 36, 100); fs(ctx, '#1d1d22', NAVY, 4);
    poly(ctx, [[130, -205], [124, -290], [180, -300], [174, -205]]); fs(ctx, '#1d1d22', NAVY, 4); // chimney
    ell(ctx, 60, -214, 30, 22); fs(ctx, C.locoTrim, NAVY, 4); // dome
    ctx.beginPath(); ctx.rect(200, -190, 26, 26); fs(ctx, '#ffe9a0', NAVY, 3); // lamp
    if (D.lit && o.lamp) D.lit.bloom(ctx, 214, -177, 120, { alpha: 0.5 });
    poly(ctx, [[200, -60], [270, -6], [196, -6]]); fs(ctx, '#b3262b', NAVY, 4); // cowcatcher
    ctx.beginPath(); ctx.rect(-60, -100, 270, 36); fs(ctx, '#2a2d33', NAVY, 4);
    wheel(-20, 46); wheel(80, 46); wheel(165, 28);
    const ca = dist / 46; line(ctx, -20 + Math.cos(ca) * 26, -46 + Math.sin(ca) * 26, 80 + Math.cos(ca) * 26, -46 + Math.sin(ca) * 26, '#c9ced6', 8);
    // smoke
    if (o.smoke !== false) for (let k = 0; k < 9; k++) {
      const age = ((t * 0.9 + k / 9) % 1), drift = o.moving === false ? 0.2 : 1;
      const px = 150 - age * 460 * drift + Math.sin(age * 6 + k) * 12, py = -310 - age * 260;
      ell(ctx, px, py, 26 + age * 70, 22 + age * 60); fs(ctx, `rgba(240,240,245,${(1 - age) * 0.85})`, `rgba(27,26,47,${(1 - age) * 0.5})`, 3);
    }
    if (o.brake) R.brakeSparks(ctx, 60, -2, t, o.brake);
    ctx.restore();
  };

  R.trainFront = (ctx, o) => {
    const s = o.s || 1, t = o.t || 0;
    ctx.save(); ctx.translate(o.x, o.y); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(20,25,60,.3)'; ell(ctx, 0, 6, 260, 26); ctx.fill();
    ctx.beginPath(); ctx.rect(-230, -120, 460, 80); fs(ctx, '#2a2d33', NAVY, 6); // buffer beam
    poly(ctx, [[-200, -40], [200, -40], [140, 0], [-140, 0]]); fs(ctx, '#b3262b', NAVY, 5);
    for (let k = -3; k <= 3; k++) line(ctx, k * 40, -38, k * 30, -2, NAVY, 4);
    ell(ctx, 0, -280, 190, 190); fs(ctx, C.loco, NAVY, 7); // smokebox
    ell(ctx, 0, -280, 140, 140); fs(ctx, '#1d1d22', NAVY, 5);
    ell(ctx, 0, -280, 16, 16); fs(ctx, C.locoTrim, NAVY, 3);
    ctx.beginPath(); ctx.rect(-50, -540, 100, 90); fs(ctx, '#1d1d22', NAVY, 5); // chimney
    ctx.beginPath(); ctx.roundRect(-55, -470, 110, 70, 10); fs(ctx, '#ffe9a0', NAVY, 5); // headlamp
    if (D.lit) D.lit.bloom(ctx, 0, -435, 360, { alpha: 0.7 });
    if (o.brake) { R.brakeSparks(ctx, -170, -10, t, o.brake, -1); R.brakeSparks(ctx, 170, -10, t, o.brake, 1); }
    ctx.restore();
  };

  // ---------------------------------------------------------------------
  R.coach = (ctx, o = {}) => {
    const t = o.t || 0, sc = (o.scroll ?? t * 900);
    const B = { x0: 380, y0: 760, x1: 700, y1: 1110 }, vp = [540, 935];
    const S = 7, out = (p) => [vp[0] + (p[0] - vp[0]) * S, vp[1] + (p[1] - vp[1]) * S];
    const TL = [B.x0, B.y0], TR = [B.x1, B.y0], BR = [B.x1, B.y1], BL = [B.x0, B.y1];
    poly(ctx, [TL, TR, out(TR), out(TL)]); fs(ctx, '#e9dcc4', null);
    poly(ctx, [BL, BR, out(BR), out(BL)]); fs(ctx, '#7a4a2c', null);
    poly(ctx, [TL, BL, out(BL), out(TL)]); fs(ctx, '#b0703c', null);
    poly(ctx, [TR, BR, out(BR), out(TR)]); fs(ctx, '#9c6233', null);
    ctx.beginPath(); ctx.rect(B.x0, B.y0, B.x1 - B.x0, B.y1 - B.y0); fs(ctx, '#c4834a', NAVY, 4);
    ctx.beginPath(); ctx.rect(480, 820, 120, 290); fs(ctx, '#8a5530', NAVY, 4); // end door
    // windows on both side walls with scrolling scenery
    for (const side of [-1, 1]) for (const [m1, m2] of [[1.25, 1.6], [1.95, 2.55], [3.1, 4.2]]) {
      const xe = side < 0 ? B.x0 : B.x1, X = (m) => vp[0] + (xe - vp[0]) * m, Y = (yb, m) => vp[1] + (yb - vp[1]) * m;
      const q = [[X(m1), Y(820, m1)], [X(m2), Y(820, m2)], [X(m2), Y(960, m2)], [X(m1), Y(960, m1)]];
      ctx.save(); poly(ctx, q); ctx.clip();
      const sky = ctx.createLinearGradient(0, q[0][1], 0, q[3][1]); sky.addColorStop(0, '#9fd6f7'); sky.addColorStop(1, '#7cc35a'); ctx.fillStyle = sky; ctx.fillRect(-500, -200, 2100, 2400);
      for (let k = 0; k < 10; k++) { const px = ((k * 260 - sc * side * 0.6) % 2600 + 2600) % 2600 - 800; ell(ctx, px, (q[0][1] + q[3][1]) / 2 + 40, 80, 50); ctx.fillStyle = '#4f9a3a'; ctx.fill(); }
      ctx.restore(); poly(ctx, q); fs(ctx, null, NAVY, 5);
      if (D.lit) { const pq = [[X(m1), Y(1110, m1 * 1.02)], [X(m2), Y(1110, m2 * 1.02)], [vp[0] + (X(m2) - vp[0]) * 0.7, Y(1110, m2 * 1.12)], [vp[0] + (X(m1) - vp[0]) * 0.7, Y(1110, m1 * 1.1)]]; D.lit.patch(ctx, pq, { alpha: 0.22 }); }
    }
    // seat backs (rows)
    for (const m of [3.4, 2.4, 1.6]) for (const side of [-1, 1]) {
      const xIn = vp[0] + side * 60 * m, xOut = vp[0] + (side < 0 ? B.x0 - vp[0] : B.x1 - vp[0]) * m * 0.95, y = vp[1] + (1000 - vp[1]) * m, h = 120 * m / 2;
      ctx.beginPath(); ctx.roundRect(Math.min(xIn, xOut), y - h, Math.abs(xOut - xIn), h, 12 * m / 2); fs(ctx, '#2f6a8a', NAVY, 4);
    }
    return { vp, floorAt: (u, m) => [vp[0] + (lerp(B.x0, B.x1, u) - vp[0]) * m, vp[1] + (B.y1 - vp[1]) * m] };
  };

  // ---------------------------------------------------------------------
  R.gapCloseup = (ctx, o) => {
    const s = o.s || 1, gap = Math.max(0, o.gap ?? 60), heat = o.heat || 0;
    ctx.save(); ctx.translate(o.x, o.y); ctx.scale(s, s);
    for (const tx of [-330, 330]) { ctx.beginPath(); ctx.rect(tx - 110, 70, 220, 70); fs(ctx, C.tie, NAVY, 5); }
    for (const sd of [-1, 1]) {
      const a = sd < 0 ? -900 : gap / 2, b = sd < 0 ? -gap / 2 : 900;
      ctx.beginPath(); ctx.rect(a, -110, b - a, 80); fs(ctx, C.steel, null);
      ctx.beginPath(); ctx.rect(a, -30, b - a, 70); fs(ctx, C.steelDark, null);
      ctx.beginPath(); ctx.rect(a - 20 * sd, 40, b - a + 20 * sd, 30); fs(ctx, C.steel, null);
      ctx.beginPath(); ctx.moveTo(a, -110); ctx.lineTo(b, -110); ctx.moveTo(a, 70); ctx.lineTo(b, 70); ctx.lineWidth = 6; ctx.strokeStyle = NAVY; ctx.stroke();
      const ex = sd < 0 ? b : a; line(ctx, ex, -110, ex, 70, NAVY, 6);
      line(ctx, a, -100, b, -100, C.steelHi, 6);
      if (heat > 0) { ctx.fillStyle = `rgba(${C.heat},${0.5 * heat})`; ctx.fillRect(a, -110, b - a, 180); }
    }
    if (o.joint !== false) { ctx.beginPath(); ctx.roundRect(-230, -40, 460, 66, 10); fs(ctx, '#7b838e', NAVY, 5); for (const bx of [-170, -70, 70, 170]) { ell(ctx, bx, -7, 16, 16); fs(ctx, '#d7dce2', NAVY, 3); } }
    if (o.dim && gap > 4) {
      line(ctx, -gap / 2, -170, gap / 2, -170, '#ffd23f', 6);
      for (const sd of [-1, 1]) poly(ctx, [[sd * gap / 2, -170], [sd * (gap / 2 - 18), -182], [sd * (gap / 2 - 18), -158]]), fs(ctx, '#ffd23f', NAVY, 2);
      label(ctx, o.dim, 0, -220, { size: 48, color: '#ffd23f' });
    }
    ctx.restore();
  };

  R.weldSparks = (ctx, x, y, t, amt = 1) => {
    if (amt <= 0) return;
    if (D.lit) D.lit.bloom(ctx, x, y, 260 * amt, { alpha: 0.9, color: '255,230,160' });
    for (let k = 0; k < 30; k++) {
      const age = (t * 2.2 + rnd(k)) % 1, a = -Math.PI / 2 + (rnd(k + 3) - 0.5) * 2.4, sp = 300 + rnd(k + 7) * 400;
      const px = x + Math.cos(a) * sp * age, py = y + Math.sin(a) * sp * age + 500 * age * age;
      line(ctx, px, py, px - Math.cos(a) * 16, py - Math.sin(a) * 16 - 6, `rgba(255,${200 - age * 120},80,${(1 - age) * amt})`, 4);
    }
    ell(ctx, x, y, 18, 18); ctx.fillStyle = `rgba(255,255,255,${amt})`; ctx.fill();
  };

  R.brakeSparks = (ctx, x, y, t, amt = 1, dir = -1) => {
    for (let k = 0; k < 18; k++) {
      const age = (t * 3 + rnd(k)) % 1, a = Math.PI + dir * 0.3 + (rnd(k + 2) - 0.5) * 0.9, sp = 200 + rnd(k + 9) * 260;
      const px = x + Math.cos(a) * sp * age * (dir < 0 ? 1 : -1), py = y - Math.abs(Math.sin(a)) * sp * age * 0.5 + 300 * age * age;
      line(ctx, px, py, px + 14 * dir, py + 4, `rgba(255,${210 - age * 140},70,${(1 - age) * amt})`, 4);
    }
  };

  R.newspaper = (ctx, o) => {
    const s = o.s || 1;
    ctx.save(); ctx.translate(o.x, o.y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(20,25,60,.3)'; ctx.fillRect(-300, -380, 620, 780);
    ctx.beginPath(); ctx.rect(-310, -400, 620, 780); fs(ctx, '#f2ead8', NAVY, 5);
    ctx.fillStyle = NAVY; ctx.font = '900 64px Georgia, "DejaVu Serif", serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(o.masthead || 'KABAR REL', 0, -330);
    line(ctx, -280, -285, 280, -285, NAVY, 5); line(ctx, -280, -272, 280, -272, NAVY, 2);
    const words = (o.headline || '').split(' '); let lineTxt = '', y = -215; const lines = [];
    ctx.font = '900 56px Inter, "Arial Black", sans-serif';
    for (const w of words) { const tst = lineTxt ? lineTxt + ' ' + w : w; if (ctx.measureText(tst).width > 540) { lines.push(lineTxt); lineTxt = w; } else lineTxt = tst; }
    lines.push(lineTxt); for (const l of lines) { ctx.fillText(l, 0, y); y += 62; }
    ctx.beginPath(); ctx.rect(-280, y - 10, 560, 230); fs(ctx, '#d8cfba', NAVY, 4);
    if (o.picture) { ctx.save(); ctx.translate(0, y + 120); ctx.scale(0.42, 0.42); o.picture(ctx); ctx.restore(); }
    for (let k = 0; k < 6; k++) { line(ctx, -280, y + 250 + k * 22, k % 3 === 2 ? 60 : 280, y + 250 + k * 22, 'rgba(27,26,47,.35)', 8); }
    ctx.restore();
  };

  R.thermo = (ctx, o) => {
    const s = o.s || 1, v = clamp(o.value ?? 0.5);
    ctx.save(); ctx.translate(o.x, o.y); ctx.scale(s, s);
    ctx.beginPath(); ctx.roundRect(-38, -420, 76, 420, 38); fs(ctx, '#f4f8fb', NAVY, 6);
    ell(ctx, 0, 30, 70, 70); fs(ctx, '#e0453a', NAVY, 6);
    ctx.beginPath(); ctx.roundRect(-18, -400 + (1 - v) * 380, 36, 30 + v * 380 + 20, 18); fs(ctx, '#e0453a', null);
    for (let k = 0; k <= 8; k++) line(ctx, 38, -380 + k * 45, 62, -380 + k * 45, NAVY, 4);
    if (o.text) label(ctx, o.text, 0, -470, { size: 56, color: '#ffffff' });
    ctx.restore();
  };

  R.heatHaze = (ctx, x0, y0, w, h, t, amt = 1) => {
    ctx.save(); ctx.globalAlpha = 0.25 * amt; ctx.strokeStyle = '#fff3d6'; ctx.lineWidth = 3;
    for (let k = 0; k < 9; k++) {
      const y = y0 + h - ((t * 60 + k * (h / 9)) % h);
      ctx.beginPath(); for (let x = x0; x <= x0 + w; x += 20) { const yy = y + Math.sin(x * 0.02 + t * 4 + k) * 6; x === x0 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); } ctx.stroke();
    }
    ctx.restore();
  };

  R.stress = (ctx, x, y, t, amt = 1) => {
    if (amt <= 0) return;
    for (let k = 0; k < 4; k++) {
      const a = -Math.PI / 2 + (k - 1.5) * 0.5, j = Math.sin(t * 40 + k) * 4;
      line(ctx, x + Math.cos(a) * 40 + j, y + Math.sin(a) * 40, x + Math.cos(a) * (80 + 30 * amt) + j, y + Math.sin(a) * (80 + 30 * amt), `rgba(255,236,170,${amt})`, 6);
    }
  };

  /** blueprint rail bar (side profile) from x0 to x1 */
  R.railBar = (ctx, x0, x1, y, o = {}) => {
    const h = o.h || 60, col = o.color || '#9fd0ff';
    ctx.beginPath(); ctx.rect(x0, y - h / 2, x1 - x0, h * 0.45); fs(ctx, 'rgba(159,208,255,.25)', col, 4);
    ctx.beginPath(); ctx.rect(x0, y - h / 2 + h * 0.45, x1 - x0, h * 0.25); fs(ctx, 'rgba(159,208,255,.12)', col, 3);
    ctx.beginPath(); ctx.rect(x0 - 8, y + h * 0.2, x1 - x0 + 16, h * 0.3); fs(ctx, 'rgba(159,208,255,.25)', col, 4);
  };

  R.arrow = (ctx, x0, y0, x1, y1, o = {}) => {
    const col = o.color || '#ffd76a', w = o.w || 10, a = Math.atan2(y1 - y0, x1 - x0), hs = w * 2.6;
    ctx.save(); ctx.globalAlpha = o.alpha ?? 1;
    line(ctx, x0, y0, x1 - Math.cos(a) * hs * 0.8, y1 - Math.sin(a) * hs * 0.8, col, w);
    poly(ctx, [[x1, y1], [x1 - Math.cos(a - 0.5) * hs, y1 - Math.sin(a - 0.5) * hs], [x1 - Math.cos(a + 0.5) * hs, y1 - Math.sin(a + 0.5) * hs]]); fs(ctx, col, null);
    ctx.restore();
  };

  /** centre-zero meter: value -1 (tension/tarik) .. 0 .. +1 (compression/tekan) */
  R.stressMeter = (ctx, x, y, s, o = {}) => {
    const v = clamp(o.value ?? 0, -1, 1);
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.beginPath(); ctx.roundRect(-260, -230, 520, 300, 30); fs(ctx, '#1e3350', '#9fd0ff', 5);
    ctx.beginPath(); ctx.arc(0, 0, 190, Math.PI, 2 * Math.PI); ctx.lineWidth = 26; ctx.strokeStyle = 'rgba(159,208,255,.25)'; ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 0, 190, Math.PI * 1.45, Math.PI * 1.55); ctx.strokeStyle = '#4caf6a'; ctx.stroke();
    const a = -Math.PI / 2 + v * (Math.PI / 2);
    line(ctx, 0, 0, Math.cos(a) * 170, Math.sin(a) * 170, '#ffd76a', 10);
    ell(ctx, 0, 0, 16, 16); fs(ctx, '#ffd76a', null);
    label(ctx, 'TARIK', -170, 40, { size: 30, color: '#9fd0ff', stroke: false });
    label(ctx, '0', 0, -215, { size: 34, color: '#4caf6a', stroke: false });
    label(ctx, 'TEKAN', 170, 40, { size: 30, color: '#9fd0ff', stroke: false });
    ctx.restore();
  };

  D.rail = R;
})(typeof window !== 'undefined' ? window : globalThis);
