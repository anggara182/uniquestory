/* =========================================================================
 * packs/napoleon.js — Napoleonic era pack (1800–1815)
 *   N.meadow     sky, forest edge, meadow with tufts/flowers, optional
 *                striped imperial tent (o.tent [x, y, s]); o.horizon, scroll
 *   N.cage       wooden rabbit cage; o.open 0..1 swings the door, o.eyes
 *   N.rabbit     the star: cute cartoon rabbit with big acting eyes
 *                o: x,y(feet) s t seed flip hop(0..1) expr look jump squash
 *                expr: cute | eager | happy | hungry | determined | shock | love | wink
 *   N.bunny      cheap simplified rabbit (crowds)
 *   N.swarm      deterministic crowd of bunnies: {n, x0,x1, y0,y1, s0,s1, t,
 *                toward:[x,y] + q (converge 0..1), hop}
 *   N.carriage   imperial carriage + two horses; o.rider(ctx) is drawn in the
 *                window (clipped), o.bounce, o.flip
 *   N.treaty     parchment treaty with two signatures and seals
 *   N.musket     hunting musket prop
 * Hats: 'bicorne' (worn sideways, cockade), 'bicorneFA' (fore-and-aft, gold
 * edge — staff officers), 'shako' (tall cap with plume). Story space 1080x1920.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, lerp, ease, rnd, noise1 } = root.ENG;
  const D = root.D, INK = D.INK, { ell, poly, fs, line, shade, label } = D;
  const r2 = (i, j = 0) => rnd(i * 13.7 + j * 91.3 + 0.5);
  const TAU = Math.PI * 2;
  const C = {
    sky1: '#6ab4ec', sky2: '#c8e6f8', sky3: '#f4f0d8', grass: '#8cc45a', grassDark: '#6aa040', grassLight: '#b4dc7a',
    forest: '#3f6a3a', forestDark: '#2c4e2c', wood: '#a8784a', woodDark: '#7a5230', coat: '#6f7680', blue: '#1f3a7a',
    fur: ['#f4f0ea', '#d9c2a5', '#a88a72', '#c8c8cc', '#e8dccb', '#7a6a60'],
  };
  const N = { C };

  // ------------------------------------------------------------------ hats
  const baseHat = D.hat;
  D.hat = function (ctx, hat, t) {
    if (hat === 'bicorne') { // Napoleon: half-moon worn sideways ("en bataille")
      ctx.beginPath(); ctx.moveTo(-158, -50); ctx.bezierCurveTo(-150, -150, 150, -150, 158, -50); ctx.quadraticCurveTo(0, -78, -158, -50); ctx.closePath(); fs(ctx, '#1c1a20', INK, 5);
      ctx.beginPath(); ctx.moveTo(-150, -56); ctx.quadraticCurveTo(0, -82, 150, -56); ctx.lineWidth = 6; ctx.strokeStyle = '#3a3640'; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-140, -64); ctx.bezierCurveTo(-130, -138, 130, -138, 140, -64); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,255,255,.12)'; ctx.stroke();
      ell(ctx, 70, -96, 19, 19); fs(ctx, '#2f4fa8', INK, 3); ell(ctx, 70, -96, 12, 12); fs(ctx, '#ffffff', null); ell(ctx, 70, -96, 5, 5); fs(ctx, '#d8333a', null);
    } else if (hat === 'bicorneFA') { // fore-and-aft bicorne with gold edge + white plume
      ctx.beginPath(); ctx.moveTo(-70, -58); ctx.quadraticCurveTo(-90, -140, 0, -156); ctx.quadraticCurveTo(90, -140, 70, -58); ctx.closePath(); fs(ctx, '#1c1a20', INK, 5);
      ctx.beginPath(); ctx.moveTo(-70, -60); ctx.quadraticCurveTo(-90, -140, 0, -154); ctx.quadraticCurveTo(90, -140, 70, -60); ctx.lineWidth = 7; ctx.strokeStyle = '#e8c547'; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-40, -150); ctx.quadraticCurveTo(-10, -200, 40, -190); ctx.quadraticCurveTo(10, -170, -30, -148); ctx.closePath(); fs(ctx, '#ffffff', INK, 4);
    } else if (hat === 'shako') {
      ctx.beginPath(); ctx.moveTo(-66, -60); ctx.lineTo(-74, -190); ctx.lineTo(74, -190); ctx.lineTo(66, -60); ctx.closePath(); fs(ctx, '#1c1a20', INK, 5);
      ctx.fillStyle = '#e8c547'; ctx.fillRect(-72, -186, 144, 12); ctx.fillRect(-66, -72, 132, 10);
      poly(ctx, [[0, -150], [-22, -110], [22, -110]]); fs(ctx, '#e8c547', INK, 3);
      ctx.beginPath(); ctx.moveTo(-8, -190); ctx.quadraticCurveTo(-26, -250, 0, -270); ctx.quadraticCurveTo(26, -250, 8, -190); ctx.closePath(); fs(ctx, '#d8333a', INK, 4);
      ell(ctx, 6, -56, 76, 12); fs(ctx, '#111', INK, 4);
    } else baseHat(ctx, hat, t);
  };

  // ------------------------------------------------------------------ landscape
  const tent = (ctx, x, y, s, t) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.beginPath(); ctx.moveTo(-220, 0); ctx.lineTo(-170, -230); ctx.lineTo(0, -330); ctx.lineTo(170, -230); ctx.lineTo(220, 0); ctx.closePath(); fs(ctx, '#f4f0e6', INK, 6);
    ctx.save(); ctx.clip();
    for (let k = -6; k < 7; k++) { poly(ctx, [[k * 60, 0], [k * 60 + 30, 0], [k * 8 + 4, -330], [k * 8, -330]]); ctx.fillStyle = '#2f4fa8'; ctx.fill(); }
    ctx.restore();
    ctx.beginPath(); ctx.moveTo(-220, 0); ctx.lineTo(-170, -230); ctx.lineTo(0, -330); ctx.lineTo(170, -230); ctx.lineTo(220, 0); ctx.closePath(); fs(ctx, null, INK, 6);
    poly(ctx, [[-60, 0], [0, -200], [60, 0]]); fs(ctx, '#3a2a30', INK, 5);
    line(ctx, 0, -330, 0, -430, INK, 6);
    const w = Math.sin(t * 4) * 8;
    ctx.beginPath(); ctx.moveTo(0, -430); ctx.quadraticCurveTo(50, -420 + w, 100, -425); ctx.lineTo(100, -375); ctx.quadraticCurveTo(50, -370 + w, 0, -380); ctx.closePath(); fs(ctx, '#ffffff', INK, 4);
    ctx.fillStyle = '#2f4fa8'; ctx.fillRect(2, -428, 32, 48); ctx.fillStyle = '#d8333a'; ctx.fillRect(68, -428, 32, 48);
    ctx.restore();
  };
  N.meadow = (ctx, o = {}) => {
    const t = o.t || 0, hz = o.horizon ?? 1080, sc = o.scroll || 0;
    D.sky(ctx, o.sky || [C.sky1, C.sky2, C.sky3], -500, -500, 2080, hz + 500);
    if (o.sun !== false) D.sun(ctx, o.sunX ?? 820, o.sunY ?? 280, 72, t, '255,236,170');
    for (let i = 0; i < 3; i++) D.cloud(ctx, ((i * 580 + 150 + t * 12 - sc * 0.1) % 1900) - 400, 240 + i * 120, 0.85);
    // forest edge
    for (let i = -3; i < 26; i++) {
      const x = ((i * 90 - sc * 0.3) % 2340 + 2340) % 2340 - 600, h = 120 + r2(i, 3) * 120;
      ell(ctx, x, hz - h * 0.5, 80, h * 0.7); fs(ctx, i % 2 ? C.forest : C.forestDark, INK, 4);
    }
    const g = ctx.createLinearGradient(0, hz, 0, 2400); g.addColorStop(0, C.grassLight); g.addColorStop(0.5, C.grass); g.addColorStop(1, C.grassDark);
    ctx.fillStyle = g; ctx.fillRect(-500, hz, 2080, 2600);
    for (let i = 0; i < 90; i++) {
      const q = r2(i, 1), y = hz + 20 + q * q * 1300, x = ((r2(i, 2) * 2100 - sc * (0.4 + q)) % 2100 + 2100) % 2100 - 520, sz = 6 + q * 22;
      ctx.beginPath(); ctx.moveTo(x - sz, y); ctx.lineTo(x - sz * 0.4, y - sz * 1.4); ctx.lineTo(x, y - sz * 0.2); ctx.lineTo(x + sz * 0.5, y - sz * 1.6); ctx.lineTo(x + sz, y); ctx.fillStyle = 'rgba(60,110,40,.45)'; ctx.fill();
      if (i % 5 === 0) { ell(ctx, x + sz * 2, y - 4, sz * 0.35, sz * 0.35); ctx.fillStyle = ['#ffffff', '#ffd23f', '#f28ab0'][i % 3]; ctx.fill(); }
    }
    if (o.tent) tent(ctx, o.tent[0] - sc * 0.5, o.tent[1], o.tent[2] || 1, t);
  };

  // ------------------------------------------------------------------ cage
  N.cage = (ctx, x, y, s = 1, o = {}) => {
    const op = clamp(o.open || 0), t = o.t || 0;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(30,50,20,.25)'; ell(ctx, 0, 6, 190, 22); ctx.fill();
    ctx.beginPath(); ctx.rect(-160, -220, 320, 220); fs(ctx, '#4a3a2a', INK, 6); // dark inside
    if (o.eyes !== false) for (let k = 0; k < 6; k++) { // glinting eyes inside
      const ex = -110 + (k % 3) * 100 + (k > 2 ? 40 : 0), ey = -150 + (k > 2 ? 80 : 0), bl = ((t + k * 0.7) % 2.8) < 0.12;
      for (const d of [-12, 12]) { if (bl) line(ctx, ex + d - 8, ey, ex + d + 8, ey, '#fff', 3); else { ell(ctx, ex + d, ey, 8, 9); fs(ctx, '#ffffff', null); ell(ctx, ex + d + 2, ey + 1, 4, 5); fs(ctx, INK, null); } }
    }
    for (let k = 1; k < 8; k++) line(ctx, -160 + k * 40, -220, -160 + k * 40, 0, C.woodDark, 7);
    ctx.beginPath(); ctx.rect(-170, -236, 340, 26); fs(ctx, C.wood, INK, 5);
    ctx.beginPath(); ctx.rect(-170, -10, 340, 20); fs(ctx, C.wood, INK, 5);
    for (const sx of [-170, 150]) { ctx.beginPath(); ctx.rect(sx, -236, 20, 246); fs(ctx, C.wood, INK, 5); }
    if (op > 0) { // door swings open to the left (drawn as a narrowing panel)
      ctx.save(); ctx.translate(-160, -110); ctx.scale(Math.cos(op * Math.PI * 0.55), 1);
      ctx.beginPath(); ctx.rect(0, -100, 320, 200); ctx.fillStyle = 'rgba(168,120,74,.35)'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke();
      for (let k = 1; k < 8; k++) line(ctx, k * 40, -100, k * 40, 100, C.wood, 8);
      ctx.restore();
    }
    ctx.restore();
  };

  // ------------------------------------------------------------------ rabbit (hero)
  N.rabbit = (ctx, o) => {
    const t = o.t || 0, s = o.s || 1, seed = o.seed || 0, ex = o.expr || 'cute', col = o.color || C.fur[seed % C.fur.length];
    const hop = o.hop || 0, ph = t * 9 + seed * 1.3, up = hop ? Math.abs(Math.sin(ph)) * 46 * hop : 0;
    const jump = ((o.jump || 0) / s) + up, shK = 1 / (1 + jump / 180);
    ctx.save(); ctx.translate(o.x, o.y); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.fillStyle = `rgba(30,50,20,${0.25 * shK})`; ell(ctx, 6, 4, 70 * shK, 13 * shK); ctx.fill();
    ctx.translate(0, -jump);
    if (o.flip) ctx.scale(-1, 1);
    if (o.lean) ctx.rotate(o.lean);
    const land = hop ? Math.max(0, 1 - Math.abs(Math.sin(ph)) * 4) : 0;
    const sq = (o.squash || 1) * (1 - land * 0.12 * hop) * (hop ? 1 + Math.abs(Math.cos(ph)) * 0.06 : 1);
    if (sq !== 1) ctx.scale(1 / Math.sqrt(sq), sq);
    const belly = shade(col, 0.25);
    ell(ctx, -58, -72, 20, 20); fs(ctx, '#ffffff', INK, 5); // tail
    ell(ctx, -18, -10, 44, 15); fs(ctx, col, INK, 5); // back foot
    ell(ctx, 0, -70, 64, 60); fs(ctx, col, INK, 6); // body
    ell(ctx, 16, -60, 32, 40); ctx.fillStyle = belly; ctx.fill();
    for (const px of [26, 48]) { ell(ctx, px, -18, 14, 10); fs(ctx, col, INK, 4); } // front paws
    // head
    ctx.save(); ctx.translate(30, -150); ctx.rotate((o.tilt || 0) + (ex === 'happy' ? Math.sin(t * 14) * 0.06 : 0));
    const hs = (o.headScale || 1) * 1.1; ctx.scale(hs, hs);
    const wig = Math.sin(t * 6 + seed) * 0.06 + (o.ears ?? 0);
    for (const [ex0, rot, w] of [[-14, -0.28 + wig, 0.9], [14, 0.08 - wig, 1]]) { // ears
      ctx.save(); ctx.translate(ex0, -38); ctx.rotate(rot);
      ell(ctx, 0, -62, 20 * w, 62); fs(ctx, col, INK, 5); ell(ctx, 0, -58, 10 * w, 46); ctx.fillStyle = '#f4a6b8'; ctx.fill();
      ctx.restore();
    }
    ell(ctx, 0, 0, 60, 52); fs(ctx, col, INK, 6);
    ell(ctx, 28, 18, 14, 9); ctx.fillStyle = 'rgba(244,120,150,.5)'; ctx.fill(); // cheek
    // eyes (both visible, big)
    const look = clamp(o.look ?? 0.5, -1, 1), es = o.eyeScale || (ex === 'shock' ? 1.25 : 1);
    const blink = ((t + seed * 0.9) % 3.3) < 0.1 && !['happy', 'shock', 'love', 'wink'].includes(ex);
    for (const [cx, cy, r, near] of [[6, -8, 15, false], [34, -6, 18, true]]) {
      const R = r * es;
      if (blink || ex === 'happy' || (ex === 'wink' && near)) { ctx.beginPath(); ctx.moveTo(cx - R, cy + 2); ctx.quadraticCurveTo(cx, cy - R * 1.1, cx + R, cy + 2); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke(); continue; }
      if (ex === 'love') { ctx.save(); ctx.translate(cx, cy); ctx.scale(R / 16, R / 16); ctx.beginPath(); ctx.moveTo(0, 10); ctx.bezierCurveTo(-22, -6, -10, -22, 0, -10); ctx.bezierCurveTo(10, -22, 22, -6, 0, 10); fs(ctx, '#e8344c', INK, 3); ctx.restore(); continue; }
      ell(ctx, cx, cy, R, R * 1.1); fs(ctx, '#ffffff', INK, 4);
      const pr = ex === 'shock' ? R * 0.3 : R * 0.72;
      ell(ctx, cx + look * R * 0.25, cy + 2, pr, pr * 1.05); ctx.fillStyle = '#1c1a20'; ctx.fill();
      ell(ctx, cx + look * R * 0.25 - pr * 0.35, cy - pr * 0.35, pr * 0.32, pr * 0.32); ctx.fillStyle = '#fff'; ctx.fill();
      if (ex !== 'shock') { ell(ctx, cx + look * R * 0.25 + pr * 0.3, cy + pr * 0.3, pr * 0.14, pr * 0.14); ctx.fill(); }
      if (ex === 'determined' || ex === 'eager') line(ctx, cx - R, cy - R * 1.2, cx + R, cy - R * (ex === 'eager' ? 1.5 : 0.85), INK, 5);
      if (ex === 'hungry') { // sparkle
        ctx.save(); ctx.translate(cx + R * 0.9, cy - R * 0.9); ctx.rotate(t * 3);
        poly(ctx, [[0, -9], [2, -2], [9, 0], [2, 2], [0, 9], [-2, 2], [-9, 0], [-2, -2]]); fs(ctx, '#ffd23f', null); ctx.restore();
      }
    }
    // nose, mouth, teeth
    ctx.beginPath(); ctx.moveTo(52, 10); ctx.lineTo(62, 4); ctx.lineTo(62, 16); ctx.closePath(); fs(ctx, '#f28ab0', INK, 3);
    const open = ex === 'shock' || ex === 'eager' || ex === 'hungry' ? 1 : 0;
    if (open) { ell(ctx, 50, 30, 9, 11); fs(ctx, '#7a2a3a', INK, 3); }
    ctx.beginPath(); ctx.moveTo(40, 22); ctx.quadraticCurveTo(48, 30, 56, 22); ctx.quadraticCurveTo(60, 30, 66, 24); ctx.lineWidth = 3.5; ctx.strokeStyle = INK; ctx.stroke();
    ctx.beginPath(); ctx.rect(48, 22, 10, 11); fs(ctx, '#ffffff', INK, 2.5);
    if (o.chew) { const c = Math.abs(Math.sin(t * 16)); line(ctx, 66, 26 + c * 4, 92, 18 + c * 6, '#f08a2a', 9); ell(ctx, 94, 17 + c * 6, 6, 9); fs(ctx, '#5aa040', null); } // carrot
    ctx.restore();
    ctx.restore();
  };

  // ------------------------------------------------------------------ crowds
  N.bunny = (ctx, x, y, s, t, seed = 0, flip = false, hop = 1) => {
    const ph = t * 10 + seed * 1.7, up = Math.abs(Math.sin(ph)) * 34 * hop, col = C.fur[seed % C.fur.length];
    ctx.save(); ctx.translate(x, y); ctx.scale(s * (flip ? -1 : 1), s);
    ctx.fillStyle = 'rgba(30,50,20,.22)'; ell(ctx, 0, 3, 52, 10); ctx.fill();
    ctx.translate(0, -up);
    ell(ctx, -44, -60, 14, 14); fs(ctx, '#fff', INK, 4);
    ell(ctx, 0, -55, 50, 44); fs(ctx, col, INK, 5);
    ctx.save(); ctx.translate(26, -112);
    for (const [ex0, r] of [[-8, -0.3], [10, 0.1]]) { ctx.save(); ctx.translate(ex0, -30); ctx.rotate(r + Math.sin(ph) * 0.1); ell(ctx, 0, -40, 13, 42); fs(ctx, col, INK, 4); ctx.restore(); }
    ell(ctx, 0, 0, 42, 38); fs(ctx, col, INK, 5);
    ell(ctx, 18, -6, 11, 12); fs(ctx, '#fff', INK, 3); ell(ctx, 20, -5, 7, 8); fs(ctx, INK, null); ell(ctx, 18, -8, 2.5, 2.5); fs(ctx, '#fff', null);
    ell(ctx, 40, 6, 6, 5); fs(ctx, '#f28ab0', null);
    ctx.restore();
    ctx.restore();
  };
  /** n bunnies spread over a box; with o.toward + o.q they converge on a point */
  N.swarm = (ctx, o) => {
    const list = [];
    for (let i = 0; i < o.n; i++) {
      let x = lerp(o.x0, o.x1, r2(i, o.seed || 1)), y = lerp(o.y0, o.y1, r2(i + 50, o.seed || 1));
      if (o.toward) { const q = clamp((o.q || 0) * (0.7 + r2(i, 9) * 0.6)); x = lerp(x, o.toward[0] + (r2(i, 4) - 0.5) * (o.spread || 260), q); y = lerp(y, o.toward[1] + (r2(i, 5) - 0.5) * (o.spread || 260) * 0.35, q); }
      if (o.drift) x += o.drift * (0.6 + r2(i, 7) * 0.8);
      const f = o.toward ? o.toward[0] < x : !!o.flip;
      list.push({ x, y, i, f });
    }
    list.sort((a, b) => a.y - b.y);
    for (const b of list) N.bunny(ctx, b.x, b.y, lerp(o.s0, o.s1, clamp((b.y - o.y0) / Math.max(1, o.y1 - o.y0))), o.t + b.i * 0.21, b.i, b.f, o.hop ?? 1);
  };

  // ------------------------------------------------------------------ carriage
  N.carriage = (ctx, o) => {
    const t = o.t || 0, s = o.s || 1, b = o.bounce || 0;
    ctx.save(); ctx.translate(o.x, o.y); ctx.scale(s * (o.flip ? -1 : 1), s); ctx.lineJoin = 'round';
    ctx.fillStyle = 'rgba(30,50,20,.25)'; ell(ctx, 120, 6, 520, 26); ctx.fill();
    if (o.horses !== false) { D.horse(ctx, { x: 420, y: 0, s: 0.95, t: t * (o.gallop ?? 1), color: '#3a2a22' }); D.horse(ctx, { x: 520, y: 20, s: 0.95, t: t * (o.gallop ?? 1) + 0.2, color: '#5a3a2a' }); line(ctx, 160, -150, 380, -180, INK, 8); }
    const spin = (o.spin ?? t * 6);
    const wheel = (x, r) => { ctx.save(); ctx.translate(x, -r); ctx.rotate(spin * (90 / r)); ell(ctx, 0, 0, r, r); fs(ctx, '#c9a227', INK, 6); ell(ctx, 0, 0, r - 14, r - 14); fs(ctx, '#2c4a3a', INK, 4); for (let k = 0; k < 10; k++) { const a = k * TAU / 10; line(ctx, 0, 0, Math.cos(a) * (r - 14), Math.sin(a) * (r - 14), '#c9a227', 5); } ell(ctx, 0, 0, 12, 12); fs(ctx, '#c9a227', INK, 3); ctx.restore(); };
    ctx.save(); ctx.translate(0, -Math.abs(noise1(t * 5)) * b * 30); ctx.rotate(noise1(t * 4 + 3) * b * 0.05);
    // body
    ctx.beginPath(); ctx.moveTo(-200, -120); ctx.lineTo(-210, -380); ctx.quadraticCurveTo(0, -430, 190, -380); ctx.lineTo(180, -120); ctx.quadraticCurveTo(0, -80, -200, -120); ctx.closePath(); fs(ctx, '#2c4a3a', INK, 7);
    ctx.beginPath(); ctx.moveTo(-200, -140); ctx.quadraticCurveTo(0, -100, 180, -140); ctx.lineWidth = 10; ctx.strokeStyle = '#c9a227'; ctx.stroke();
    // window with rider
    ctx.save(); ctx.beginPath(); ctx.roundRect(-150, -350, 170, 150, 20); fs(ctx, '#d7ecf5', INK, 6); ctx.clip();
    if (o.rider) { ctx.save(); o.rider(ctx); ctx.restore(); }
    ctx.restore();
    ctx.beginPath(); ctx.roundRect(-150, -350, 170, 150, 20); fs(ctx, null, INK, 6);
    // door with imperial N
    ctx.beginPath(); ctx.rect(50, -350, 110, 220); fs(ctx, '#355a46', INK, 5);
    ell(ctx, 105, -240, 36, 36); fs(ctx, '#c9a227', INK, 4); label(ctx, 'N', 105, -238, { size: 44, color: '#2c4a3a', stroke: false });
    // roof rail + coachman seat
    ctx.fillStyle = '#c9a227'; ctx.fillRect(-200, -404, 380, 10);
    ctx.beginPath(); ctx.rect(180, -260, 90, 30); fs(ctx, '#2c4a3a', INK, 5);
    if (o.cargo) { ctx.save(); o.cargo(ctx); ctx.restore(); }
    ctx.restore();
    wheel(-150, 92); wheel(140, 68);
    if (o.dust) D.dust(ctx, -260, -20, t, 10, 3, 300);
    ctx.restore();
  };

  // ------------------------------------------------------------------ props
  N.treaty = (ctx, x, y, s = 1, o = {}) => {
    const op = ease.outCubic(clamp(o.open ?? 1)), H = 640 * op;
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(30,20,10,.3)'; ctx.fillRect(-250, -H / 2 + 20, 520, H);
    ctx.beginPath(); ctx.rect(-260, -H / 2, 520, H); fs(ctx, '#f1e2bc', INK, 5);
    if (op > 0.5) {
      ctx.globalAlpha = clamp((op - 0.5) * 2);
      label(ctx, o.title || 'TRAKTAT', 0, -H / 2 + 80, { size: 56, color: '#7a2a1a', stroke: false });
      label(ctx, o.sub || 'TILSIT · 1807', 0, -H / 2 + 150, { size: 40, color: '#3a2a1a', stroke: false });
      for (let k = 0; k < 4; k++) line(ctx, -200, -H / 2 + 220 + k * 40, k === 3 ? 60 : 200, -H / 2 + 220 + k * 40, 'rgba(60,40,20,.35)', 7);
      for (const sx of [-1, 1]) { // two signatures + seals
        ctx.beginPath(); ctx.moveTo(sx * 200 - 60, H / 2 - 150); ctx.bezierCurveTo(sx * 200 - 30, H / 2 - 200, sx * 200, H / 2 - 110, sx * 200 + 40, H / 2 - 160); ctx.lineWidth = 5; ctx.strokeStyle = '#1f3a6a'; ctx.stroke();
        ell(ctx, sx * 120, H / 2 - 70, 34, 34); fs(ctx, '#b3262e', INK, 4);
      }
      ctx.globalAlpha = 1;
    }
    for (const sy of [-1, 1]) { ell(ctx, 0, sy * H / 2, 280, 26); fs(ctx, '#e2cc98', INK, 5); }
    ctx.restore();
  };
  N.musket = (ctx, x, y, s = 1, ang = 0) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s);
    poly(ctx, [[-120, -10], [-40, -14], [-30, 14], [-130, 22]]); fs(ctx, '#7a4a24', INK, 4);
    ctx.beginPath(); ctx.rect(-40, -9, 300, 14); fs(ctx, '#5a5e66', INK, 4);
    ctx.beginPath(); ctx.rect(-40, -4, 160, 14); fs(ctx, '#8a5a32', INK, 3);
    ctx.restore();
  };

  D.napoleon = N;
})(typeof window !== 'undefined' ? window : globalThis);
