/* =========================================================================
 * packs/alps.js — Velcro story pack (Swiss Alps 1941 → workshop → space age)
 *   A.meadow     sky, snowy peaks, pines, chalet, alpine meadow; o.ground, scroll, burdock [x,y,s]
 *   A.burdock    burdock plant with burr heads
 *   A.burr       co-star: spiky green burr with acting eyes
 *                o: x,y(centre) s t seed expr look stretch [dx,dy] (clinging pull) jump
 *                expr: grin smug laugh shock cry
 *   A.dog        co-star: scruffy cartoon dog. o: x,y(feet) s t seed flip expr look
 *                burrs (0..1 coverage) scratch (bool) jump squash wag medal walk
 *                expr: neutral happy smug shock grumpy proud
 *   A.dogFocus   [x, y] centre ('head' | 'body')
 *   A.study      1940s study: wallpaper, desk lamp, desk; o.floor, night
 *   A.microscope brass microscope (x, y, s)
 *   A.zoom       magnified circle view: fabric loops + hooks catching them; o.r, o.catch 0..1, o.face
 *   A.workshop   textile workshop: loom, fabric rolls, window; o.floor
 *   A.strip      hook-and-loop strip pair; o.open 0..1 (top strip lifts), o.color, o.fray 0..1 (cotton wear)
 *   A.patent     patent document (o.open, o.stamp)
 *   A.boutique   1950s fashion boutique: pink wall, mirror, mannequins
 *   A.capsule    1960s spacecraft interior: panels, round window with stars
 *   A.floaty     floating item ('pen' | 'pack' | 'book' | 'spoon') that snaps to a strip with o.stick 0..1
 *   A.shoe       modern sneaker with strap (o.open 0..1)
 *   A.bag        bag with flap strap; A.jacket  jacket with strap cuff
 * Hats: 'alpine' (Tyrolean felt hat + feather), 'astro' (space helmet).
 * Story space 1080 x 1920.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, lerp, ease, rnd, noise1 } = root.ENG;
  const D = root.D, INK = D.INK, { ell, poly, fs, line, shade, label } = D;
  const r2 = (i, j = 0) => rnd(i * 13.7 + j * 91.3 + 0.5);
  const TAU = Math.PI * 2;
  const C = {
    sky1: '#6fb6ec', sky2: '#d4ecf9', snow: '#f4f8fc', rock: '#8a96a8', rockDark: '#6a7688', pine: '#2f5a3e', pineDark: '#22442e',
    grass: '#9cc86a', grassDark: '#78a84c', burr: '#7ab048', burrDark: '#4f8030', dog: '#c98a52', dogDark: '#9a6438', dogLight: '#ecc497',
    loop: '#8a6ac8', hook: '#4f9a3a', nylon: '#3a3f4a', loopStrip: '#4a5060',
  };
  const A = { C };

  // ------------------------------------------------------------------ hats
  const baseHat = D.hat;
  D.hat = function (ctx, hat, t) {
    if (hat === 'alpine') { // Tyrolean felt hat with cord and feather
      ell(ctx, 0, -64, 118, 22); fs(ctx, '#3f6a3a', INK, 5);
      ctx.beginPath(); ctx.moveTo(-64, -66); ctx.quadraticCurveTo(-70, -128, -10, -132); ctx.quadraticCurveTo(20, -120, 30, -136); ctx.quadraticCurveTo(70, -126, 64, -66); ctx.closePath(); fs(ctx, '#4a7a44', INK, 5);
      ctx.fillStyle = '#c9a227'; ctx.fillRect(-64, -84, 128, 12); ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.strokeRect(-64, -84, 128, 12);
      ctx.save(); ctx.translate(48, -84); ctx.rotate(-0.7 + Math.sin((t || 0) * 3) * 0.06);
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(14, -50, 4, -96); ctx.quadraticCurveTo(-10, -50, 0, 0); fs(ctx, '#d8433a', INK, 3);
      line(ctx, 0, 0, 4, -92, INK, 2); ctx.restore();
    } else if (hat === 'astro') { // 1960s space helmet: glass dome + neck ring
      ell(ctx, 0, -6, 118, 116); ctx.fillStyle = 'rgba(190,225,255,.22)'; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.stroke();
      ctx.lineWidth = 5; ctx.strokeStyle = '#e8ecf2'; ell(ctx, 0, -6, 112, 110); ctx.stroke();
      ctx.beginPath(); ctx.arc(-40, -50, 48, Math.PI * 1.1, Math.PI * 1.45); ctx.lineWidth = 10; ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.stroke();
      ctx.beginPath(); ctx.roundRect(-96, 92, 192, 30, 12); fs(ctx, '#c8ccd4', INK, 5);
    } else baseHat(ctx, hat, t);
  };

  // ------------------------------------------------------------------ landscape
  const pine = (ctx, x, y, s) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = '#5a3d28'; ctx.fillRect(-10, -40, 20, 40);
    for (let k = 0; k < 3; k++) { poly(ctx, [[-90 + k * 18, -30 - k * 70], [0, -150 - k * 70], [90 - k * 18, -30 - k * 70]]); fs(ctx, k % 2 ? C.pineDark : C.pine, INK, 4); }
    ctx.restore();
  };
  const chalet = (ctx, x, y, s) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.beginPath(); ctx.rect(-130, -170, 260, 170); fs(ctx, '#b07a4a', INK, 5);
    for (let k = 1; k < 6; k++) line(ctx, -130, -170 + k * 28, 130, -170 + k * 28, 'rgba(60,30,10,.35)', 3);
    poly(ctx, [[-170, -160], [0, -290], [170, -160]]); fs(ctx, '#6a3a2a', INK, 5);
    ctx.beginPath(); ctx.rect(-40, -100, 80, 100); fs(ctx, '#5a3a22', INK, 4);
    for (const wx of [-100, 70]) { ctx.beginPath(); ctx.rect(wx, -130, 40, 40); fs(ctx, '#bfe0f0', INK, 4); ctx.fillStyle = '#d8433a'; ctx.fillRect(wx - 4, -92, 48, 10); }
    ctx.beginPath(); ctx.rect(-150, -186, 300, 18); fs(ctx, '#8a5a32', INK, 4);
    for (let k = 0; k < 9; k++) line(ctx, -140 + k * 35, -186, -140 + k * 35, -168, INK, 3);
    ctx.restore();
  };
  A.meadow = (ctx, o = {}) => {
    const t = o.t || 0, gy = o.ground ?? 1250, sc = o.scroll || 0;
    D.sky(ctx, o.sky || [C.sky1, C.sky2, '#f4f8fc'], -500, -500, 2080, gy + 500);
    if (o.sun !== false) D.sun(ctx, o.sunX ?? 820, o.sunY ?? 280, 70, t, '255,240,190');
    for (let i = 0; i < 3; i++) D.cloud(ctx, ((i * 560 + 120 + t * 10 - sc * 0.1) % 1900) - 400, 230 + i * 120, 0.8);
    // peaks with snow caps
    const peaks = [[-200, 560, 520], [260, 380, 620], [700, 470, 560], [1150, 420, 600]];
    for (const [px, ph, pw] of peaks) {
      const x = px - sc * 0.15;
      poly(ctx, [[x - pw / 2, gy - 120], [x, gy - 120 - ph], [x + pw / 2, gy - 120]]); fs(ctx, C.rock, INK, 5);
      poly(ctx, [[x, gy - 120 - ph], [x + pw / 2, gy - 120], [x + pw * 0.1, gy - 120]]); ctx.fillStyle = 'rgba(40,50,70,.18)'; ctx.fill();
      const sw = pw * 0.22, sh = ph * 0.3;
      ctx.beginPath(); ctx.moveTo(x, gy - 120 - ph); ctx.lineTo(x + sw, gy - 120 - ph + sh);
      for (let k = 4; k >= 0; k--) ctx.lineTo(x - sw + (k / 4) * sw * 2, gy - 120 - ph + sh + (k % 2 ? 22 : 0));
      ctx.closePath(); fs(ctx, C.snow, INK, 4);
    }
    // hills + meadow
    ctx.fillStyle = C.grassDark; ctx.beginPath(); ctx.moveTo(-500, gy);
    for (let x = -500; x <= 1580; x += 40) ctx.lineTo(x, gy - 150 - noise1(x * 0.003 + 2 + sc * 0.0006) * 70); ctx.lineTo(1580, gy); ctx.fill();
    const g = ctx.createLinearGradient(0, gy - 60, 0, 2400); g.addColorStop(0, C.grass); g.addColorStop(1, C.grassDark);
    ctx.fillStyle = g; ctx.fillRect(-500, gy - 60, 2080, 2600);
    for (const [px, py, s] of o.pines || [[-60, gy - 90, 0.7], [90, gy - 110, 0.55], [980, gy - 100, 0.65], [1130, gy - 80, 0.75]]) pine(ctx, px - sc * 0.5, py, s);
    if (o.chalet !== false) chalet(ctx, (o.chaletX ?? 830) - sc * 0.5, gy - 70, o.chaletS ?? 0.55);
    // flowers
    for (let i = 0; i < 60; i++) {
      const q = r2(i, 1), y = gy + 20 + q * q * 900, x = ((r2(i, 2) * 2000 - sc * (0.6 + q)) % 2080 + 2080) % 2080 - 500;
      ell(ctx, x, y, 5 + q * 6, 5 + q * 6); ctx.fillStyle = ['#ffffff', '#ffd23f', '#d8433a', '#b07ad8'][i % 4]; ctx.fill();
    }
    if (o.burdock) A.burdock(ctx, o.burdock[0] - sc * 0.8, o.burdock[1], o.burdock[2] || 1, { t });
  };
  A.burdock = (ctx, x, y, s = 1, o = {}) => {
    const t = o.t || 0;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    for (const [lx, ang, len] of [[-30, -2.4, 150], [20, -0.7, 140], [0, -1.9, 120]]) { ctx.save(); ctx.translate(lx, -10); ctx.rotate(ang + Math.PI / 2); ell(ctx, 0, -len / 2, 34, len / 2); fs(ctx, '#5f8a3a', INK, 4); line(ctx, 0, 0, 0, -len, '#3f6a2a', 3); ctx.restore(); }
    for (const [sx, sh] of [[-20, 260], [30, 300], [70, 220]]) {
      const sw = Math.sin(t * 2 + sx) * 6;
      ctx.beginPath(); ctx.moveTo(sx * 0.3, 0); ctx.quadraticCurveTo(sx * 0.6, -sh * 0.5, sx + sw, -sh); ctx.lineWidth = 9; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 5; ctx.strokeStyle = '#6a8a3a'; ctx.stroke();
      if (!o.bare) for (let k = 0; k < 3; k++) spikyBall(ctx, sx + sw + (k - 1) * 26, -sh - (k % 2) * 22, 18, C.burr, C.burrDark);
    }
    ctx.restore();
  };
  function spikyBall(ctx, x, y, r, col, dark) {
    ctx.beginPath();
    const n = 22;
    for (let k = 0; k <= n * 2; k++) { const a = (k / (n * 2)) * TAU, rr = k % 2 ? r : r * 1.35; ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); }
    ctx.closePath(); fs(ctx, col, INK, Math.max(2, r * 0.12));
    for (let k = 0; k < n; k += 2) { const a = (k / n) * TAU; line(ctx, x + Math.cos(a) * r * 1.3, y + Math.sin(a) * r * 1.3, x + Math.cos(a) * r * 1.5 + Math.cos(a + 1.6) * r * 0.18, y + Math.sin(a) * r * 1.5 + Math.sin(a + 1.6) * r * 0.18, dark, Math.max(1.5, r * 0.07)); }
  }
  A.spikyBall = spikyBall;

  // ------------------------------------------------------------------ burr co-star
  A.burr = (ctx, o) => {
    const t = o.t || 0, s = o.s || 1, seed = o.seed || 0, ex = o.expr || 'grin';
    const [sx, sy] = o.stretch || [0, 0];
    ctx.save(); ctx.translate(o.x, o.y - (o.jump || 0)); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    if (sx || sy) { // clinging: hooks still attached behind, body pulled toward (sx, sy)
      ctx.beginPath(); for (let k = -3; k <= 3; k++) { ctx.moveTo(k * 10, 0); ctx.quadraticCurveTo(k * 14 + sx * 0.4, sy * 0.4, sx + k * 8, sy); }
      ctx.lineWidth = 4; ctx.strokeStyle = C.burrDark; ctx.stroke();
      ctx.translate(sx, sy);
    }
    const wob = 1 + Math.sin(t * 8 + seed) * 0.03;
    ctx.scale(wob, 1 / wob);
    spikyBall(ctx, 0, 0, 60, C.burr, C.burrDark);
    ell(ctx, -16, -20, 26, 14); ctx.fillStyle = 'rgba(255,255,220,.25)'; ctx.fill();
    // eyes
    const es = ex === 'shock' ? 1.4 : 1, look = (o.look ?? 0) * 6;
    for (const sd of [-1, 1]) {
      const er = 13 * es;
      if (ex === 'laugh') { ctx.beginPath(); ctx.moveTo(sd * 20 - 11, -6); ctx.quadraticCurveTo(sd * 20, -20, sd * 20 + 11, -6); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke(); continue; }
      ell(ctx, sd * 20, -8, er, er * 1.1); fs(ctx, '#fff', INK, 4);
      const pr = ex === 'shock' ? 3.5 : 6; ell(ctx, sd * 20 + look, -6, pr, pr * 1.1); ctx.fillStyle = INK; ctx.fill();
      if (ex === 'smug' || ex === 'grin') { ctx.beginPath(); ctx.ellipse(sd * 20, -8, er + 1, er * 1.1 + 1, 0, Math.PI, 0); ctx.closePath(); fs(ctx, C.burrDark, INK, 3); }
      if (ex === 'cry') { const q = (t * 2 + (sd > 0 ? 0.5 : 0)) % 1; ell(ctx, sd * 20 + sd * 6, 10 + q * 26, 4, 6); ctx.fillStyle = '#7ac8f0'; ctx.fill(); }
    }
    // mouth
    ctx.beginPath(); ctx.lineWidth = 5; ctx.strokeStyle = INK;
    if (ex === 'shock') { ell(ctx, 0, 22, 8, 11); fs(ctx, '#3a1a1a', INK, 3); }
    else if (ex === 'cry') { ctx.moveTo(-14, 28); ctx.quadraticCurveTo(0, 16, 14, 28); ctx.stroke(); }
    else if (ex === 'laugh') { ctx.moveTo(-20, 12); ctx.quadraticCurveTo(0, 42, 20, 12); ctx.closePath(); fs(ctx, '#7a2a2a', INK, 4); }
    else { ctx.moveTo(-20, 16); ctx.quadraticCurveTo(0, 32, 22, 12); ctx.stroke(); for (let k = -1; k <= 1; k++) { ctx.fillStyle = '#fff'; ctx.fillRect(k * 8 - 3, 18 + Math.abs(k) * -2, 6, 6); } }
    ctx.restore();
  };

  // ------------------------------------------------------------------ dog co-star
  A.dogFocus = (o, part = 'body') => { const s = o.s || 1, d = o.flip ? -1 : 1; return part === 'head' ? [o.x + d * 110 * s, o.y - 250 * s - (o.jump || 0)] : [o.x + d * 30 * s, o.y - 170 * s - (o.jump || 0)]; };
  A.dog = (ctx, o) => {
    const t = o.t || 0, s = o.s || 1, seed = o.seed || 0, ex = o.expr || 'neutral';
    const walk = o.walk ? 1 : 0, ph = t * 9 + seed;
    const lift = (o.jump || 0) / s;
    ctx.save(); ctx.translate(o.x, o.y); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    if (o.shadow !== false) { ctx.fillStyle = 'rgba(30,50,20,.25)'; ell(ctx, 10, 4, 140 / (1 + lift / 300), 18); ctx.fill(); }
    ctx.translate(0, -lift);
    if (o.flip) ctx.scale(-1, 1);
    if (o.squash && o.squash !== 1) ctx.scale(1 / Math.sqrt(o.squash), o.squash);
    if (o.shake) ctx.translate(noise1(t * 31 + seed) * o.shake * 10, 0);
    const legs = (front) => {
      const set = front ? [[60, 0], [-70, 1]] : [[90, 1], [-50, 0]];
      for (const [lx, d] of set) {
        let sw = walk ? Math.sin(ph + d * Math.PI) * 18 : 0;
        if (o.scratch && !front && d === 1) sw = 0;
        ctx.beginPath(); ctx.roundRect(lx - 15 + sw, -80, 30, 80, 12); fs(ctx, front ? C.dog : C.dogDark, INK, 4);
        ell(ctx, lx + sw + 4, -6, 20, 10); fs(ctx, front ? C.dogLight : C.dog, INK, 4);
      }
    };
    legs(false);
    const bob = walk ? -Math.abs(Math.sin(ph)) * 8 : Math.sin(t * 2.4 + seed) * 2;
    ctx.translate(0, bob);
    // tail (wag)
    const wag = Math.sin(t * (o.wag ? 18 : 4)) * (o.wag ? 0.6 : 0.15);
    ctx.save(); ctx.translate(-120, -150); ctx.rotate(-0.9 + wag);
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(-30, -60, -10, -110); ctx.lineWidth = 28; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 19; ctx.strokeStyle = C.dog; ctx.stroke();
    ctx.restore();
    // body (shaggy)
    ctx.beginPath(); const N = 30;
    for (let k = 0; k <= N; k++) { const a = (k / N) * TAU, w = k % 2 ? 1 : 1.07; ctx.lineTo(Math.cos(a) * 140 * w, -140 + Math.sin(a) * 78 * w); }
    ctx.closePath(); fs(ctx, C.dog, INK, 6);
    ell(ctx, 10, -112, 90, 34); ctx.fillStyle = C.dogLight; ctx.fill();
    // scratching hind leg
    if (o.scratch) { const a = Math.sin(t * 30) * 0.4; ctx.save(); ctx.translate(-60, -120); ctx.rotate(-1.6 + a); ctx.beginPath(); ctx.roundRect(-15, 0, 30, 90, 12); fs(ctx, C.dogDark, INK, 4); ctx.restore(); }
    legs(true);
    // medal
    if (o.medal) { line(ctx, 90, -190, 120, -130, '#c8243c', 10); ell(ctx, 124, -118, 20, 20); fs(ctx, '#f2c94c', INK, 4); }
    // head
    ctx.save(); ctx.translate(120, -230); ctx.rotate((o.tilt || 0) + (ex === 'happy' ? Math.sin(t * 6) * 0.06 : 0));
    // ears (floppy)
    for (const [exx, rot] of [[-50, 0.5], [38, -0.3]]) { ctx.save(); ctx.translate(exx, -40); ctx.rotate(rot + Math.sin(t * 5 + exx) * 0.08 + (ex === 'shock' ? -0.8 * Math.sign(rot) : 0)); ell(ctx, 0, 40, 26, 50); fs(ctx, C.dogDark, INK, 4); ctx.restore(); }
    ell(ctx, 0, 0, 78, 70); fs(ctx, C.dog, INK, 6);
    ell(ctx, 44, 26, 52, 34); fs(ctx, C.dogLight, INK, 4); // muzzle
    ell(ctx, 86, 12, 16, 12); ctx.fillStyle = INK; ctx.fill(); // nose
    // eyes
    const es = o.eyeScale || (ex === 'shock' ? 1.45 : 1), blink = ((t + seed) % 3.6) < 0.1 && !['happy', 'shock', 'proud'].includes(ex), look = (o.look ?? 0.4);
    for (const [exx, sz] of [[-14, 1], [34, 0.85]]) {
      const er = 18 * sz * es;
      ctx.save(); ctx.translate(exx, -18 - (es - 1) * 8);
      if (blink || ex === 'happy' || ex === 'proud') { ctx.beginPath(); ctx.moveTo(-er, 4); ctx.quadraticCurveTo(0, -er, er, 4); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke(); }
      else {
        ell(ctx, 0, 0, er, er * 1.1); fs(ctx, '#fff', INK, 4);
        const pr = ex === 'shock' ? 4 : 9 * sz; ell(ctx, look * er * 0.4, 2, pr, pr * 1.1); ctx.fillStyle = INK; ctx.fill(); ell(ctx, look * er * 0.4 - 2, -2, 2.5, 2.5); ctx.fillStyle = '#fff'; ctx.fill();
        if (ex === 'smug' || ex === 'grumpy') { ctx.beginPath(); ctx.ellipse(0, 0, er + 2, er * 1.1 + 2, 0, Math.PI, 0); ctx.closePath(); fs(ctx, C.dogDark, INK, 4); }
      }
      if (ex === 'grumpy') line(ctx, -er, -er - 4, er, -er + 6 * (exx < 0 ? 1 : -1), INK, 6);
      ctx.restore();
    }
    // mouth
    ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.beginPath();
    if (ex === 'shock') { ell(ctx, 40, 52, 12, 16); fs(ctx, '#5a1a2a', INK, 4); }
    else if (ex === 'happy' || ex === 'proud') { ctx.moveTo(14, 44); ctx.quadraticCurveTo(44, 74, 74, 42); ctx.closePath(); fs(ctx, '#7a2a2a', INK, 4); ell(ctx, 44, 66, 12, 9); ctx.fillStyle = '#e46a7c'; ctx.fill(); }
    else if (ex === 'grumpy') { ctx.moveTo(20, 56); ctx.quadraticCurveTo(44, 44, 70, 56); ctx.stroke(); }
    else if (ex === 'smug') { ctx.moveTo(18, 50); ctx.quadraticCurveTo(46, 62, 72, 42); ctx.stroke(); }
    else { ctx.moveTo(20, 50); ctx.quadraticCurveTo(44, 60, 68, 50); ctx.stroke(); }
    if (o.hat) { ctx.save(); ctx.translate(0, 10); ctx.scale(0.75, 0.75); D.hat(ctx, o.hat, t); ctx.restore(); }
    ctx.restore();
    // burrs stuck on the fur (coverage 0..1)
    const nb = Math.round(clamp(o.burrs || 0) * 16);
    const spots = [[-90, -170], [-40, -200], [20, -195], [70, -170], [-110, -120], [-50, -110], [40, -100], [100, -130], [150, -270], [80, -290], [-20, -150], [130, -200], [-80, -80], [60, -70], [160, -220], [0, -230]];
    for (let k = 0; k < nb; k++) spikyBall(ctx, spots[k][0], spots[k][1], 12 + (k % 3) * 2, C.burr, C.burrDark);
    ctx.restore();
  };

  // ------------------------------------------------------------------ interiors
  A.study = (ctx, o = {}) => {
    const t = o.t || 0, fy = o.floor ?? 1300, night = o.night !== false;
    ctx.fillStyle = night ? '#5a4a5a' : '#a8946a'; ctx.fillRect(-500, -500, 2080, fy + 500);
    for (let x = -480; x < 1600; x += 90) for (let y = -460; y < fy; y += 110) { ell(ctx, x + ((y / 110) % 2) * 45, y, 10, 14); ctx.fillStyle = 'rgba(255,230,180,.12)'; ctx.fill(); }
    ctx.beginPath(); ctx.rect(120, fy - 760, 300, 360); fs(ctx, night ? '#1f2a4a' : '#bfe0f0', INK, 8);
    if (night) { D.stars(ctx, t, 12, 5, fy - 460); }
    line(ctx, 270, fy - 760, 270, fy - 400, INK, 6); line(ctx, 120, fy - 580, 420, fy - 580, INK, 6);
    // shelf with jars
    ctx.fillStyle = '#6e4a2a'; ctx.fillRect(560, fy - 640, 420, 18);
    for (let k = 0; k < 5; k++) { ctx.beginPath(); ctx.roundRect(580 + k * 78, fy - 720, 50, 80, 8); fs(ctx, ['#cfe8f0', '#e8d8b0', '#d8e8c8', '#f0d0c8', '#e0e0f0'][k], INK, 4); }
    const g = ctx.createLinearGradient(0, fy, 0, 2400); g.addColorStop(0, '#7a5232'); g.addColorStop(1, '#4a301c');
    ctx.fillStyle = g; ctx.fillRect(-500, fy, 2080, 2600); line(ctx, -500, fy, 1580, fy, INK, 6);
    if (o.desk !== false) { // desk with lamp glow
      const dy = o.deskY ?? fy + 180;
      ctx.beginPath(); ctx.rect(-100, dy, 1280, 50); fs(ctx, '#8a5a32', INK, 6);
      ctx.fillStyle = '#5a3a20'; ctx.fillRect(-100, dy + 50, 1280, 700);
      const lx = o.lampX ?? 160;
      const gl = ctx.createRadialGradient(lx + 60, dy - 120, 10, lx + 60, dy - 120, 520); gl.addColorStop(0, 'rgba(255,220,140,.35)'); gl.addColorStop(1, 'rgba(255,220,140,0)');
      ctx.fillStyle = gl; ctx.fillRect(lx - 500, dy - 700, 1200, 1000);
      line(ctx, lx, dy, lx + 20, dy - 200, INK, 10); line(ctx, lx + 20, dy - 200, lx + 110, dy - 250, INK, 10);
      poly(ctx, [[lx + 80, dy - 280], [lx + 170, dy - 230], [lx + 130, dy - 190], [lx + 60, dy - 230]]); fs(ctx, '#3f6a3a', INK, 5);
      ell(ctx, lx, dy, 50, 14); fs(ctx, '#3a3a3a', INK, 4);
    }
  };
  A.microscope = (ctx, x, y, s = 1) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.roundRect(-110, -30, 220, 34, 10); fs(ctx, '#3a3a40', INK, 5);
    ctx.beginPath(); ctx.moveTo(30, -30); ctx.quadraticCurveTo(90, -150, 40, -260); ctx.lineWidth = 34; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 24; ctx.strokeStyle = '#4a4a52'; ctx.stroke();
    ctx.beginPath(); ctx.rect(-90, -140, 150, 18); fs(ctx, '#5a5a62', INK, 4);
    ctx.save(); ctx.translate(-10, -250); ctx.rotate(-0.35);
    ctx.beginPath(); ctx.roundRect(-26, -150, 52, 190, 10); fs(ctx, '#c9a227', INK, 5);
    ctx.beginPath(); ctx.roundRect(-34, -180, 68, 40, 8); fs(ctx, '#2a2a30', INK, 4);
    ctx.beginPath(); ctx.roundRect(-14, 40, 28, 50, 6); fs(ctx, '#8a8a92', INK, 4);
    ctx.restore();
    ell(ctx, 70, -200, 22, 22); fs(ctx, '#8a8a92', INK, 4);
    ctx.restore();
  };
  A.zoom = (ctx, x, y, o = {}) => {
    const t = o.t || 0, r = o.r || 380, k = clamp(o.catch ?? 1);
    ctx.save();
    ell(ctx, x, y, r + 22, r + 22); fs(ctx, '#2a2a30', INK, 8);
    ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip();
    ctx.fillStyle = '#f2ead8'; ctx.fillRect(x - r, y - r, r * 2, r * 2);
    // fabric loops at the bottom
    for (let i = 0; i < 9; i++) {
      const lx = x - r + 40 + i * (r * 2 - 80) / 8, ly = y + r * 0.35;
      ctx.beginPath(); ctx.ellipse(lx, ly, 34, 54, 0, Math.PI, 0); ctx.lineWidth = 16; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 9; ctx.strokeStyle = C.loop; ctx.stroke();
    }
    ctx.fillStyle = shade(C.loop, -0.25); ctx.fillRect(x - r, y + r * 0.35, r * 2, r);
    // hooks coming down from the top, catching loops as k → 1
    for (let i = 0; i < 9; i++) {
      const hx = x - r + 40 + i * (r * 2 - 80) / 8 + 20, top = y - r, dip = lerp(y - r * 0.15, y + r * 0.3, ease.outCubic(k)) + Math.sin(t * 3 + i) * 4;
      ctx.beginPath(); ctx.moveTo(hx, top); ctx.lineTo(hx, dip); ctx.arc(hx - 22, dip, 22, 0, Math.PI * 0.95); ctx.lineWidth = 14; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 8; ctx.strokeStyle = C.hook; ctx.stroke();
    }
    ctx.fillStyle = C.burrDark; ctx.fillRect(x - r, y - r, r * 2, 50);
    ctx.restore();
    // lens rim highlight
    ctx.beginPath(); ctx.arc(x, y, r + 10, Math.PI * 1.1, Math.PI * 1.4); ctx.lineWidth = 8; ctx.strokeStyle = 'rgba(255,255,255,.4)'; ctx.stroke();
  };
  A.workshop = (ctx, o = {}) => {
    const t = o.t || 0, fy = o.floor ?? 1300;
    ctx.fillStyle = '#c8b48e'; ctx.fillRect(-500, -500, 2080, fy + 500);
    for (let x = -500; x < 1600; x += 160) line(ctx, x, -500, x, fy, 'rgba(90,60,30,.18)', 6);
    ctx.beginPath(); ctx.rect(640, fy - 820, 360, 300); fs(ctx, '#bfe0f0', INK, 8); line(ctx, 820, fy - 820, 820, fy - 520, INK, 6);
    // loom
    ctx.save(); ctx.translate(-20, fy);
    line(ctx, 0, 0, 0, -520, INK, 20); line(ctx, 420, 0, 420, -520, INK, 20); line(ctx, 0, -520, 420, -520, INK, 20);
    line(ctx, 0, 0, 0, -520, '#8a5a32', 12); line(ctx, 420, 0, 420, -520, '#8a5a32', 12); line(ctx, 0, -520, 420, -520, '#8a5a32', 12);
    for (let k = 0; k < 14; k++) line(ctx, 30 + k * 26, -500, 30 + k * 26, -160, k % 2 ? '#e8d8b0' : '#d8433a', 4);
    ctx.beginPath(); ctx.rect(20, -170, 380, 60); fs(ctx, '#e8d8b0', INK, 4);
    ctx.restore();
    // fabric rolls on a shelf
    ctx.fillStyle = '#6e4a2a'; ctx.fillRect(560, fy - 430, 480, 18);
    for (let k = 0; k < 5; k++) { ell(ctx, 600 + k * 90, fy - 470, 40, 40); fs(ctx, ['#3f7fc4', '#d8433a', '#f2c94c', '#7ab048', '#b07ad8'][k], INK, 4); ell(ctx, 600 + k * 90, fy - 470, 12, 12); ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fill(); }
    const g = ctx.createLinearGradient(0, fy, 0, 2400); g.addColorStop(0, '#8a6a4a'); g.addColorStop(1, '#5a4030');
    ctx.fillStyle = g; ctx.fillRect(-500, fy, 2080, 2600); line(ctx, -500, fy, 1580, fy, INK, 6);
    if (o.table) { ctx.beginPath(); ctx.rect(o.table[0] - 330, o.table[1], 660, 40); fs(ctx, '#a07a4a', INK, 6); ctx.fillStyle = '#6e4a2a'; ctx.fillRect(o.table[0] - 300, o.table[1] + 40, 30, 300); ctx.fillRect(o.table[0] + 270, o.table[1] + 40, 30, 300); }
  };
  A.strip = (ctx, x, y, s = 1, o = {}) => {
    const op = clamp(o.open || 0), fray = clamp(o.fray || 0), col = o.color || C.loopStrip, top = o.topColor || C.nylon;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round';
    // bottom (loop) strip
    ctx.beginPath(); ctx.roundRect(-220, 0, 440, 60, 10); fs(ctx, col, INK, 5);
    for (let k = 0; k < 40; k++) { ctx.beginPath(); ctx.arc(-205 + k * 10.5, 4, 5, Math.PI, 0); ctx.lineWidth = 2.5; ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.stroke(); }
    // top (hook) strip, peels from the right end
    ctx.save(); ctx.translate(-220, 0); ctx.rotate(-op * 0.55);
    ctx.beginPath(); ctx.roundRect(0, -60, 440, 60, 10); fs(ctx, top, INK, 5);
    for (let k = 0; k < 40; k++) { const hx = 15 + k * 10.5; line(ctx, hx, -2, hx, 6 + (k % 2) * 3, fray > 0.3 && k % 3 === 0 ? 'rgba(255,255,255,.2)' : 'rgba(255,255,255,.6)', 2.5); }
    if (fray > 0) for (let k = 0; k < 12; k++) { const fx = 30 + r2(k, 2) * 380; line(ctx, fx, 0, fx + (r2(k, 3) - 0.5) * 40, 14 + fray * 30, '#e8e0d0', 3); }
    ctx.restore();
    ctx.restore();
  };
  A.patent = (ctx, x, y, s = 1, o = {}) => {
    const op = ease.outCubic(clamp(o.open ?? 1)), H = 640 * op;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.rot || 0);
    ctx.fillStyle = 'rgba(30,20,10,.3)'; ctx.fillRect(-240, -H / 2 + 20, 500, H);
    ctx.beginPath(); ctx.rect(-250, -H / 2, 500, H); fs(ctx, '#f6f1e2', INK, 5);
    if (op > 0.5) {
      ctx.globalAlpha = clamp((op - 0.5) * 2);
      label(ctx, o.title || 'PATEN', 0, -H / 2 + 80, { size: 60, color: '#1f3a6a', stroke: false });
      label(ctx, o.sub || '1955', 0, -H / 2 + 150, { size: 40, color: '#3a3a4a', stroke: false });
      for (let k = 0; k < 5; k++) line(ctx, -190, -H / 2 + 220 + k * 40, k === 4 ? 40 : 190, -H / 2 + 220 + k * 40, 'rgba(30,30,60,.35)', 7);
      A.strip(ctx, 0, H / 2 - 170, 0.55, { open: 0.25 });
      if (o.stamp) { ctx.save(); ctx.translate(130, H / 2 - 80); ctx.rotate(-0.2); ell(ctx, 0, 0, 70, 70); ctx.lineWidth = 8; ctx.strokeStyle = 'rgba(200,40,50,.85)'; ctx.stroke(); label(ctx, 'RESMI', 0, 2, { size: 30, color: 'rgba(200,40,50,.9)', stroke: false }); ctx.restore(); }
      ctx.globalAlpha = 1;
    }
    ctx.restore();
  };
  A.boutique = (ctx, o = {}) => {
    const t = o.t || 0, fy = o.floor ?? 1300;
    ctx.fillStyle = '#f2c8d4'; ctx.fillRect(-500, -500, 2080, fy + 500);
    for (let x = -480; x < 1600; x += 70) line(ctx, x, -500, x, fy, 'rgba(255,255,255,.35)', 10);
    // mirror
    ell(ctx, 540, fy - 600, 170, 250); fs(ctx, '#d8eef6', INK, 10); ctx.lineWidth = 6; ctx.strokeStyle = '#c9a227'; ell(ctx, 540, fy - 600, 182, 262); ctx.stroke();
    line(ctx, 470, fy - 760, 520, fy - 700, 'rgba(255,255,255,.8)', 10);
    // mannequins with 1950s dresses
    for (const [mx, col] of [[150, '#3f7fc4'], [930, '#d8433a']]) {
      ell(ctx, mx, fy - 640, 34, 40); fs(ctx, '#f4ead8', INK, 5);
      ctx.beginPath(); ctx.moveTo(mx - 50, fy - 590); ctx.lineTo(mx + 50, fy - 590); ctx.lineTo(mx + 30, fy - 470); ctx.lineTo(mx + 120, fy - 230); ctx.lineTo(mx - 120, fy - 230); ctx.lineTo(mx - 30, fy - 470); ctx.closePath(); fs(ctx, col, INK, 6);
      for (let k = 0; k < 6; k++) ell(ctx, mx - 90 + k * 36, fy - 300 + (k % 2) * 30, 8, 8), ctx.fillStyle = '#ffffff', ctx.fill();
      line(ctx, mx, fy - 230, mx, fy, INK, 10); ell(ctx, mx, fy, 60, 12); fs(ctx, '#3a3a40', INK, 4);
    }
    const g = ctx.createLinearGradient(0, fy, 0, 2400); g.addColorStop(0, '#e8e0d8'); g.addColorStop(1, '#bab0a8');
    ctx.fillStyle = g; ctx.fillRect(-500, fy, 2080, 2600);
    for (let k = -10; k < 12; k++) line(ctx, 540 + k * 70, fy, 540 + k * 240, 2400, 'rgba(60,40,40,.15)', 4);
    line(ctx, -500, fy, 1580, fy, INK, 6);
  };
  A.capsule = (ctx, o = {}) => {
    const t = o.t || 0;
    ctx.fillStyle = '#6a7484'; ctx.fillRect(-500, -500, 2080, 3000);
    // curved panels
    for (let k = 0; k < 8; k++) { ctx.beginPath(); ctx.roundRect(-460 + k * 260, -400, 230, 2400, 30); fs(ctx, k % 2 ? '#7a8494' : '#727c8c', 'rgba(28,26,32,.6)', 4); }
    // round window with stars + earth
    const wx = o.winX ?? 540, wy = o.winY ?? 560;
    ell(ctx, wx, wy, 200, 200); fs(ctx, '#0b1530', INK, 12);
    ctx.save(); ctx.beginPath(); ctx.arc(wx, wy, 194, 0, TAU); ctx.clip();
    D.stars(ctx, t, 30, 7, 1400);
    ell(ctx, wx + 90, wy + 160, 160, 160); fs(ctx, '#3f7fc4', null); ell(ctx, wx + 60, wy + 120, 60, 40); ctx.fillStyle = '#7ab048'; ctx.fill();
    ctx.restore();
    ctx.lineWidth = 14; ctx.strokeStyle = '#c8ccd4'; ell(ctx, wx, wy, 210, 210); ctx.stroke();
    for (let k = 0; k < 8; k++) { const a = k * TAU / 8; ell(ctx, wx + Math.cos(a) * 210, wy + Math.sin(a) * 210, 9, 9); fs(ctx, '#8a8a92', INK, 3); }
    // dials + switches
    for (let k = 0; k < 6; k++) { const dx = 120 + k * 170; ell(ctx, dx, 960, 44, 44); fs(ctx, '#e8ecf2', INK, 5); line(ctx, dx, 960, dx + Math.cos(t * (k + 1) * 0.7) * 30, 960 + Math.sin(t * (k + 1) * 0.7) * 30, '#d8333a', 5); }
    for (let k = 0; k < 10; k++) { ctx.beginPath(); ctx.roundRect(110 + k * 90, 1060, 30, 50, 6); fs(ctx, k % 3 ? '#3a3f4a' : '#f2c94c', INK, 3); }
    // wall strips (loop side) where items stick
    for (const [sx, sy] of o.strips || [[230, 1250], [850, 1250]]) { ctx.beginPath(); ctx.roundRect(sx - 120, sy - 22, 240, 44, 8); fs(ctx, C.loopStrip, INK, 4); }
  };
  A.floaty = (ctx, x, y, kind = 'pen', o = {}) => {
    const t = o.t || 0, st = clamp(o.stick || 0), s = o.s || 1;
    const bob = (1 - st) * Math.sin(t * 2 + x * 0.01) * 24, rot = (1 - st) * (t * 0.8 + x * 0.003);
    ctx.save(); ctx.translate(x, y + bob); ctx.rotate(rot); ctx.scale(s, s); ctx.lineJoin = 'round';
    if (kind === 'pen') { ctx.beginPath(); ctx.roundRect(-90, -14, 180, 28, 10); fs(ctx, '#3f7fc4', INK, 5); poly(ctx, [[90, -14], [120, 0], [90, 14]]); fs(ctx, '#e8d8b0', INK, 4); }
    else if (kind === 'pack') { ctx.beginPath(); ctx.roundRect(-70, -90, 140, 180, 16); fs(ctx, '#e8ecf2', INK, 5); label(ctx, 'MAKAN', 0, -20, { size: 26, color: '#d8333a', stroke: false }); ell(ctx, 0, 34, 34, 24); ctx.fillStyle = '#f2c94c'; ctx.fill(); }
    else if (kind === 'book') { ctx.beginPath(); ctx.rect(-80, -100, 160, 200); fs(ctx, '#d8433a', INK, 5); ctx.fillStyle = '#f4ead8'; ctx.fillRect(66, -94, 10, 188); label(ctx, 'LOG', 0, -30, { size: 34, color: '#ffffff', stroke: false }); }
    else { ell(ctx, -40, 0, 34, 24); fs(ctx, '#c8ccd4', INK, 5); ctx.beginPath(); ctx.roundRect(-10, -8, 130, 16, 8); fs(ctx, '#c8ccd4', INK, 5); }
    ctx.beginPath(); ctx.roundRect(-30, kind === 'pen' ? 10 : 80, 60, 16, 4); fs(ctx, C.nylon, INK, 3); // its strip
    ctx.restore();
  };
  A.shoe = (ctx, x, y, s = 1, o = {}) => {
    const op = clamp(o.open || 0);
    ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip ? -1 : 1), s); ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(-230, 0); ctx.lineTo(230, 0); ctx.quadraticCurveTo(250, -40, 200, -70); ctx.lineTo(60, -110); ctx.lineTo(-40, -220); ctx.lineTo(-200, -230); ctx.quadraticCurveTo(-250, -120, -230, 0); ctx.closePath(); fs(ctx, o.color || '#e8433a', INK, 7);
    ctx.beginPath(); ctx.roundRect(-250, -34, 500, 40, 18); fs(ctx, '#f4f4f0', INK, 6);
    ell(ctx, -130, -200, 60, 22); fs(ctx, '#3a2a2a', INK, 4);
    // two straps
    for (let k = 0; k < 2; k++) {
      ctx.save(); ctx.translate(-150 + k * 90, -170 + k * 50); ctx.rotate(0.55 - op * (k === 0 ? 1.4 : 0.3));
      ctx.beginPath(); ctx.roundRect(0, -22, 190, 44, 14); fs(ctx, '#2a2a30', INK, 5);
      for (let j = 0; j < 8; j++) line(ctx, 20 + j * 20, -10, 20 + j * 20, 10, 'rgba(255,255,255,.25)', 3);
      ctx.restore();
    }
    ctx.restore();
  };
  A.bag = (ctx, x, y, s = 1, o = {}) => {
    const op = clamp(o.open || 0);
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(-120, -200); ctx.quadraticCurveTo(0, -330, 120, -200); ctx.lineWidth = 22; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 12; ctx.strokeStyle = '#3f6a8a'; ctx.stroke();
    ctx.beginPath(); ctx.roundRect(-170, -210, 340, 230, 30); fs(ctx, '#4f86b0', INK, 6);
    ctx.save(); ctx.translate(0, -210); ctx.scale(1, lerp(1, -0.4, op)); ctx.beginPath(); ctx.roundRect(-170, 0, 340, 130, 26); fs(ctx, '#3f6a8a', INK, 6); ctx.beginPath(); ctx.roundRect(-40, 96, 80, 26, 6); fs(ctx, '#2a2a30', INK, 3); ctx.restore();
    ctx.restore();
  };
  A.jacket = (ctx, x, y, s = 1) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(-90, -260); ctx.lineTo(-200, -200); ctx.lineTo(-250, 20); ctx.lineTo(-180, 30); ctx.lineTo(-150, -110); ctx.lineTo(-140, 40); ctx.lineTo(140, 40); ctx.lineTo(150, -110); ctx.lineTo(180, 30); ctx.lineTo(250, 20); ctx.lineTo(200, -200); ctx.lineTo(90, -260); ctx.quadraticCurveTo(0, -200, -90, -260); ctx.closePath(); fs(ctx, '#f2c94c', INK, 6);
    line(ctx, 0, -220, 0, 40, INK, 5);
    for (const sx of [-215, 215]) { ctx.beginPath(); ctx.roundRect(sx - 40, -20, 80, 26, 6); fs(ctx, '#2a2a30', INK, 3); }
    ctx.restore();
  };

  D.alps = A;
})(typeof window !== 'undefined' ? window : globalThis);
