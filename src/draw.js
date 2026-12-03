/* =========================================================================
 * draw.js — reusable vector "asset library" drawn with Canvas2D paths.
 *   Characters, the dragon jar, backgrounds, props and effects.
 *   All functions take (ctx, opts). Units: story space (1080 x 1920).
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, lerp, ease, rnd, noise1 } = root.ENG;
  const D = {};
  const INK = '#1c1a20';
  const SKIN = '#fbf8f0';
  const TAU = Math.PI * 2;
  D.INK = INK;

  // ---------- primitives ---------------------------------------------------
  const ell = (ctx, x, y, rx, ry, rot = 0) => {
    ctx.beginPath();
    ctx.ellipse(x, y, Math.max(0.01, rx), Math.max(0.01, ry), rot, 0, TAU);
  };
  const poly = (ctx, pts, close = true) => {
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    if (close) ctx.closePath();
  };
  /** smooth closed/open path through points using quadratic midpoints */
  const smooth = (ctx, pts, close = false) => {
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length - 1; i++) {
      const mx = (pts[i][0] + pts[i + 1][0]) / 2, my = (pts[i][1] + pts[i + 1][1]) / 2;
      ctx.quadraticCurveTo(pts[i][0], pts[i][1], mx, my);
    }
    const l = pts[pts.length - 1];
    ctx.lineTo(l[0], l[1]);
    if (close) ctx.closePath();
  };
  const fs = (ctx, fill, stroke = INK, lw = 6) => {
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.lineWidth = lw; ctx.strokeStyle = stroke; ctx.stroke(); }
  };
  const line = (ctx, x1, y1, x2, y2, color = INK, lw = 6) => {
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
    ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.stroke();
  };
  /** lighten (amt>0) or darken (amt<0) a #rrggbb colour */
  const shade = (hex, amt) => {
    const n = parseInt(hex.slice(1), 16);
    let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    const tgt = amt > 0 ? 255 : 0, k = Math.abs(amt);
    r = Math.round(lerp(r, tgt, k)); g = Math.round(lerp(g, tgt, k)); b = Math.round(lerp(b, tgt, k));
    return `rgb(${r},${g},${b})`;
  };
  Object.assign(D, { ell, poly, smooth, fs, line, shade });

  // ======================================================================
  //  CHARACTER  — round-head "stick-doodle" figure with expressions
  //  opts: x,y (feet), s, t, seed, robe, trim, hat, expr, look, talk,
  //        armL, armR (radians, 0 = down, +out/up, -across body),
  //        walk, laugh, flip, tilt, beard, mustache, noLegs, shadow, wide
  // ======================================================================
  D.char = function (ctx, o) {
    if (D.beat) o = root.ENG.hypePose(o, D.beat, true); // hype mode: bounce, gesture and react on every spoken word
    const t = o.t || 0, s = o.s || 1, seed = o.seed || 0;
    const robe = o.robe || '#3b5ba5', trim = o.trim || '#e8c547';
    ctx.save();
    ctx.translate(o.x, o.y);
    ctx.scale(s, s);
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    // scene light (D.light = { dx, len, alpha, tint }) → cast shadow away from the light
    const LT = D.light, sideW = LT ? Math.sign(LT.dx || 1) : 0, side = sideW * (o.flip ? -1 : 1);
    const jump = (o.jump || 0) / s, shK = 1 / (1 + jump / 260); // shadow stays on the ground, shrinks when airborne
    if (o.shadow !== false) {
      if (LT) {
        const L = (LT.len ?? 0.6) * 300 * shK, a = (LT.alpha ?? 0.3) * shK, tint = LT.tint || '20,30,70';
        ctx.fillStyle = `rgba(${tint},${a})`;
        ell(ctx, 0, 2, 70 * shK, 14 * shK); ctx.fill(); // contact shadow
        ell(ctx, sideW * L * 0.5, 4, L * 0.5 + 40 * shK, 15 * shK); ctx.fill(); // long shadow away from the key light
      } else { ctx.fillStyle = `rgba(0,0,0,${0.22 * shK})`; ell(ctx, 0, 2, 100 * shK, 17 * shK); ctx.fill(); }
    }
    // rig v2: jump, lean (pivot at the feet), squash & stretch (volume-preserving), tremble
    ctx.translate(0, -jump);
    if (o.lean) ctx.rotate(o.lean);
    if (o.flip) ctx.scale(-1, 1);
    const sq = o.squash || 1;
    if (sq !== 1) ctx.scale(1 / Math.sqrt(sq), sq);
    if (o.shake) ctx.translate(noise1(t * 31 + seed) * o.shake * 12, noise1(t * 29 + seed + 50) * o.shake * 8);
    const ph = t * 9 + seed;
    const sw = o.walk ? Math.sin(ph) * 22 : 0;
    if (!o.noLegs) {
      for (const [lx, d] of [[-24, 1], [24, -1]]) {
        line(ctx, lx, -60, lx + sw * d, -10, INK, 12);
        ctx.fillStyle = INK; ell(ctx, lx + sw * d + 5, -7, 19, 9); ctx.fill();
      }
    }
    const bob = o.walk ? -Math.abs(Math.sin(ph)) * 10 : Math.sin(t * 2.2 + seed) * 3;
    const jig = o.laugh ? Math.sin(t * 38 + seed) * 4 : 0;
    ctx.translate(jig, bob + (o.laugh ? -Math.abs(Math.sin(t * 19 + seed)) * 6 : 0));

    // robe
    const rw = o.wide ? 1.15 : 1;
    const robePath = () => {
      ctx.beginPath();
      ctx.moveTo(-50 * rw, -245);
      ctx.quadraticCurveTo(-70 * rw, -150, -92 * rw, -50);
      ctx.quadraticCurveTo(0, -36, 92 * rw, -50);
      ctx.quadraticCurveTo(70 * rw, -150, 50 * rw, -245);
      ctx.quadraticCurveTo(0, -262, -50 * rw, -245);
      ctx.closePath();
    };
    robePath();
    const g = ctx.createLinearGradient(-90, 0, 90, 0);
    g.addColorStop(0, shade(robe, 0.12)); g.addColorStop(1, shade(robe, -0.28));
    ctx.fillStyle = g; ctx.fill();
    ctx.save(); robePath(); ctx.clip();
    ctx.fillStyle = trim; ctx.fillRect(-130, -78, 260, 30); ctx.fillRect(-130, -165, 260, 17);
    if (o.armor) { // lamellar armour plates for guards
      ctx.fillStyle = 'rgba(0,0,0,.18)';
      for (let yy = -235; yy < -170; yy += 16) for (let xx = -80; xx < 80; xx += 22) { ell(ctx, xx + (yy % 32 ? 11 : 0), yy, 9, 6); ctx.fill(); }
    }
    ctx.restore();
    robePath(); fs(ctx, null, INK, 6);
    // crossed collar
    ctx.lineWidth = 18; ctx.strokeStyle = INK;
    ctx.beginPath(); ctx.moveTo(-30, -250); ctx.lineTo(16, -186); ctx.moveTo(30, -250); ctx.lineTo(6, -222); ctx.stroke();
    ctx.lineWidth = 9; ctx.strokeStyle = trim; ctx.stroke();
    if (o.patch) { // chest patch with text (inmate number, badge…)
      ctx.beginPath(); ctx.rect(-58, -205, 44, 26); fs(ctx, '#f4f1ea', INK, 3);
      ctx.fillStyle = INK; ctx.font = '700 15px Inter, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(o.patch, -36, -191);
    }
    if (o.tie) { // necktie (scientist / office)
      ctx.beginPath(); ctx.moveTo(0, -240); ctx.lineTo(14, -226); ctx.lineTo(8, -150); ctx.lineTo(0, -138); ctx.lineTo(-8, -150); ctx.lineTo(-14, -226); ctx.closePath(); fs(ctx, o.tie, INK, 4);
    }

    // arms (wide sleeves)
    const arm = (side, a) => {
      const sx = side * 48, sy = -225, L = 118;
      const hx = sx + side * Math.sin(a) * L, hy = sy + Math.cos(a) * L;
      ctx.lineWidth = 46; ctx.strokeStyle = INK;
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(hx, hy); ctx.stroke();
      ctx.lineWidth = 34; ctx.strokeStyle = shade(robe, side < 0 ? 0.05 : -0.18); ctx.stroke();
      ell(ctx, hx + side * Math.sin(a) * 10, hy + Math.cos(a) * 10, 14, 14); fs(ctx, SKIN, INK, 5);
      if (o.point === side) { // index finger
        const fx = hx + side * Math.sin(a) * 34, fy = hy + Math.cos(a) * 34;
        line(ctx, hx + side * Math.sin(a) * 18, hy + Math.cos(a) * 18, fx, fy, INK, 12);
        line(ctx, hx + side * Math.sin(a) * 18, hy + Math.cos(a) * 18, fx, fy, SKIN, 5);
      }
    };
    arm(-1, o.armL ?? 0.12);
    arm(1, o.armR ?? 0.12);

    // head
    ctx.save();
    ctx.translate(0, -328);
    ctx.rotate((o.tilt || 0) + (o.laugh ? -0.07 + Math.sin(t * 19 + seed) * 0.05 : 0));
    if (o.headScale && o.headScale !== 1) { ctx.translate(0, 60); ctx.scale(o.headScale, o.headScale); ctx.translate(0, -60); }
    ell(ctx, 0, 0, 84, 80);
    // key-lit side bright, far side cool (v2 lighting) — or the classic soft top-left look
    const lx = LT ? -side * 30 : -25;
    const hg = ctx.createRadialGradient(lx, -30, 10, lx * 0.4, 0, 96);
    hg.addColorStop(0, '#ffffff'); hg.addColorStop(LT ? 0.55 : 1, LT ? '#f4f1ea' : '#e6dfcf');
    if (LT) hg.addColorStop(1, LT.shade || '#c9cfe0');
    fs(ctx, hg, INK, 6);
    if (o.flush) { ell(ctx, 0, 0, 82, 78); ctx.fillStyle = `rgba(170,40,90,${0.55 * o.flush})`; ctx.fill(); ell(ctx, 0, 0, 84, 80); fs(ctx, null, INK, 6); }
    D.face(ctx, o, t, seed);
    D.hat(ctx, o.hat, t);
    if (o.fume) { // steam puffs from the ears (anger)
      for (const sd of [-1, 1]) for (let k = 0; k < 3; k++) {
        const q = (t * 1.6 + k / 3) % 1;
        ell(ctx, sd * (92 + q * 40), -10 - q * 90, 10 + q * 18, 9 + q * 16);
        fs(ctx, `rgba(245,245,250,${(1 - q) * 0.9 * o.fume})`, `rgba(28,26,32,${(1 - q) * 0.8 * o.fume})`, 3);
      }
    }
    if (o.sweat) { // sweat drops
      for (const [sx, sy, ph] of [[70, -40, 0], [-74, -10, 0.5]]) {
        const q = (t * 1.2 + ph) % 1;
        ctx.beginPath(); ctx.moveTo(sx, sy + q * 40 - 14); ctx.quadraticCurveTo(sx + 10, sy + q * 40 + 6, sx, sy + q * 40 + 10); ctx.quadraticCurveTo(sx - 10, sy + q * 40 + 6, sx, sy + q * 40 - 14);
        fs(ctx, `rgba(150,210,255,${0.9 * o.sweat})`, `rgba(28,26,32,${0.8 * o.sweat})`, 3);
      }
    }
    ctx.restore();
    ctx.restore();
  };

  /**
   * Framing helper: the story-space point a shot should centre on for a character
   * drawn with the same opts. part: 'face' (close-up), 'bust' (head + chest, default),
   * 'body' (full figure). Use it as the shot target: { t, ...at(D.focus(o, 'bust')), zoom }.
   */
  D.focus = root.ENG.focus;

  D.face = function (ctx, o, t, seed) {
    const ex = o.expr || 'neutral';
    const lk = (o.look || 0) * 9, lkY = (o.lookY || 0) * 6;
    ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.fillStyle = INK; ctx.lineCap = 'round';
    const es = o.eyeScale || 1, jaw = o.jaw ?? 1;
    const blink = ((t + seed * 1.37) % 4.1) < 0.12 && !['laugh', 'shock', 'calm', 'yawn', 'sleepy', 'scream', 'panic', 'dizzy', 'cry', 'smug'].includes(ex);
    // eyes
    for (const side of [-1, 1]) {
      const ex0 = side * 27 + lk, ey = -6 + lkY;
      ctx.beginPath();
      if (ex === 'laugh') { ctx.moveTo(ex0 - 11, ey + 2); ctx.quadraticCurveTo(ex0, ey - 14, ex0 + 11, ey + 2); ctx.stroke(); }
      else if (ex === 'calm' || ex === 'yawn' || ex === 'sleepy' || blink) { ctx.moveTo(ex0 - 11, ey); ctx.quadraticCurveTo(ex0, ey + 8, ex0 + 11, ey); ctx.stroke(); }
      else if (ex === 'shock' || ex === 'scream') { const e2 = ex === 'scream' ? es * 1.2 : es; ell(ctx, ex0, ey - (e2 - 1) * 6, 14 * e2, 15 * e2); fs(ctx, '#fff', INK, 5); ell(ctx, ex0 + lk * 0.3, ey - (e2 - 1) * 6, 6, 6); ctx.fillStyle = INK; ctx.fill(); }
      else if (ex === 'panic') { const j = Math.sin(t * 40 + side) * 1.5; ell(ctx, ex0, ey - (es - 1) * 8, 17 * es, 18 * es); fs(ctx, '#fff', INK, 5); ell(ctx, ex0 + j, ey - (es - 1) * 8, 3.5, 3.5); ctx.fillStyle = INK; ctx.fill(); }
      else if (ex === 'smug') { ctx.beginPath(); ctx.ellipse(ex0, ey + 1, 9 * es, 9 * es, 0, 0, Math.PI); ctx.fillStyle = INK; ctx.fill(); ctx.beginPath(); ctx.moveTo(ex0 - 13, ey); ctx.lineTo(ex0 + 13, ey - side * 2); ctx.lineWidth = 7; ctx.stroke(); ctx.lineWidth = 6; }
      else if (ex === 'dizzy') { ctx.beginPath(); for (let k = 0; k < 40; k++) { const a = k * 0.45 + t * 8 * side, rr = k * 0.32; ctx.lineTo(ex0 + Math.cos(a) * rr, ey + Math.sin(a) * rr); } ctx.lineWidth = 4; ctx.stroke(); ctx.lineWidth = 6; }
      else if (ex === 'cry') { ctx.moveTo(ex0 - 11, ey + 2); ctx.quadraticCurveTo(ex0, ey - 8, ex0 + 11, ey + 2); ctx.stroke(); const q = (t * 2 + side) % 1; ctx.beginPath(); ctx.moveTo(ex0, ey + 6); ctx.quadraticCurveTo(ex0 + side * 10, ey + 30 + q * 20, ex0 + side * 4, ey + 60); ctx.lineWidth = 7; ctx.strokeStyle = 'rgba(120,190,255,.9)'; ctx.stroke(); ctx.strokeStyle = INK; ctx.lineWidth = 6; }
      else { ell(ctx, ex0, ey, 7 * es, 9.5 * es); ctx.fillStyle = INK; ctx.fill(); }
    }
    // brows
    const brow = {
      neutral: [-31, -31], frown: [-37, -25], angry: [-38, -22], worried: [-25, -37], shock: [-44, -46],
      laugh: [-40, -40], calm: [-30, -30], smile: [-33, -33], smirk: [-31, -31], sneer: [-38, -24],
      scream: [-52, -56], panic: [-30, -50], smug: [-33, -27], determined: [-42, -16], dizzy: [-36, -36], cry: [-24, -42],
    }[ex] || [-31, -31];
    ctx.lineWidth = 6;
    for (const side of [-1, 1]) {
      let [outer, inner] = brow;
      if (ex === 'smirk' && side === 1) { outer -= 12; inner -= 8; }
      ctx.beginPath(); ctx.moveTo(side * 42 + lk * 0.5, outer + lkY); ctx.lineTo(side * 14 + lk * 0.5, inner + lkY); ctx.stroke();
    }
    if (o.laugh || ex === 'laugh') { ctx.fillStyle = 'rgba(240,120,120,.35)'; ell(ctx, -48, 18, 14, 8); ctx.fill(); ell(ctx, 48, 18, 14, 8); ctx.fill(); }
    if (o.glasses) {
      ctx.lineWidth = 5; ctx.strokeStyle = INK;
      for (const sd of [-1, 1]) { ell(ctx, sd * 27 + lk, -6 + lkY, 19, 16); ctx.fillStyle = 'rgba(200,230,255,.25)'; ctx.fill(); ctx.stroke(); }
      ctx.beginPath(); ctx.moveTo(-8 + lk, -8 + lkY); ctx.lineTo(8 + lk, -8 + lkY); ctx.stroke();
    }
    // mustache / beard
    if (o.mustache) {
      ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(-3, 17); ctx.quadraticCurveTo(-22, 12, -34, 30); ctx.moveTo(3, 17); ctx.quadraticCurveTo(22, 12, 34, 30); ctx.stroke();
    }
    if (o.beard) {
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(-6, 58); ctx.quadraticCurveTo(-8, 80, -3, 100); ctx.moveTo(0, 60); ctx.quadraticCurveTo(2, 85, 2, 108); ctx.moveTo(6, 58); ctx.quadraticCurveTo(10, 78, 8, 98); ctx.stroke();
    }
    // mouth
    const my = 32;
    ctx.lineWidth = 6; ctx.strokeStyle = INK;
    let mode = ex;
    if (o.talk) mode = Math.abs(Math.sin(t * 13 + seed)) > 0.35 ? 'talk' : 'neutral';
    ctx.beginPath();
    switch (mode) {
      case 'smile': case 'calm': ctx.moveTo(-18, my - 4); ctx.quadraticCurveTo(0, my + 12, 18, my - 4); ctx.stroke(); break;
      case 'laugh': {
        const open = 0.7 + 0.3 * Math.abs(Math.sin(t * 19 + seed));
        ctx.moveTo(-30, my - 10); ctx.lineTo(30, my - 10); ctx.quadraticCurveTo(0, my + 52 * open, -30, my - 10);
        fs(ctx, '#7a1f2b', INK, 5);
        ell(ctx, 0, my + 14 * open, 12, 6); ctx.fillStyle = '#e46a7c'; ctx.fill();
        break;
      }
      case 'frown': case 'worried': ctx.moveTo(-17, my + 6); ctx.quadraticCurveTo(0, my - 8, 17, my + 6); ctx.stroke(); break;
      case 'angry': case 'sneer': ctx.moveTo(-20, my + 4); ctx.lineTo(-6, my - 2); ctx.lineTo(8, my + 2); ctx.lineTo(22, my - 6); ctx.stroke(); break;
      case 'shock': ell(ctx, 0, my + 4 + (jaw - 1) * 14, 12 * Math.sqrt(jaw), 16 * jaw); fs(ctx, '#3a1418', INK, 5); break;
      case 'scream': { // huge open mouth: teeth + tongue, size by o.jaw
        const w = 34 * Math.sqrt(jaw), h = 46 * jaw, wob = Math.sin(t * 30) * 2;
        ctx.roundRect(-w, my - 12, w * 2, h + wob, Math.min(w, 22)); fs(ctx, '#5a1420', INK, 5);
        ctx.fillStyle = '#ffffff'; ctx.fillRect(-w + 6, my - 9, w * 2 - 12, 9);
        ell(ctx, 0, my - 12 + h * 0.78 + wob, w * 0.6, h * 0.2); ctx.fillStyle = '#e46a7c'; ctx.fill();
        break;
      }
      case 'panic': ctx.moveTo(-22, my + 4); for (let k = 1; k <= 8; k++) ctx.lineTo(-22 + k * 5.5, my + 4 + (k % 2 ? -5 : 5) + Math.sin(t * 30) * 1.5); ctx.stroke(); break;
      case 'determined': ctx.roundRect(-24, my - 8, 48, 18, 6); fs(ctx, '#ffffff', INK, 5); line(ctx, -8, my - 8, -8, my + 10, INK, 3); line(ctx, 8, my - 8, 8, my + 10, INK, 3); break;
      case 'dizzy': ctx.moveTo(-20, my); for (let k = 1; k <= 8; k++) ctx.lineTo(-20 + k * 5, my + Math.sin(k * 1.6 + t * 6) * 5); ctx.stroke(); break;
      case 'cry': { const open = 0.6 + 0.4 * Math.abs(Math.sin(t * 9)); ctx.moveTo(-22, my + 14); ctx.quadraticCurveTo(0, my - 14 * open, 22, my + 14); ctx.quadraticCurveTo(0, my + 2, -22, my + 14); fs(ctx, '#5a1420', INK, 5); break; }
      case 'smug': ctx.moveTo(-18, my + 4); ctx.quadraticCurveTo(4, my + 10, 24, my - 10); ctx.stroke(); break;
      case 'yawn': ell(ctx, 0, my + 10, 20, 28); fs(ctx, '#3a1418', INK, 5); ell(ctx, 0, my + 26, 10, 7); ctx.fillStyle = '#e46a7c'; ctx.fill(); break;
      case 'sleepy': ctx.moveTo(-10, my + 2); ctx.quadraticCurveTo(0, my + 8, 10, my + 2); ctx.stroke(); break;
      case 'talk': ell(ctx, 0, my, 13, 6 + 6 * Math.abs(Math.sin(t * 13 + seed))); fs(ctx, '#3a1418', INK, 5); break;
      case 'smirk': ctx.moveTo(-16, my + 2); ctx.quadraticCurveTo(6, my + 6, 22, my - 8); ctx.stroke(); break;
      default: ctx.moveTo(-12, my); ctx.lineTo(12, my); ctx.stroke();
    }
  };

  D.hat = function (ctx, hat, t) {
    if (!hat) return;
    ctx.lineWidth = 5; ctx.strokeStyle = INK;
    if (hat === 'scholar') {
      ell(ctx, 0, -84, 34, 26); fs(ctx, '#222', INK, 5);
      ctx.fillStyle = '#c9a227'; ctx.fillRect(-30, -70, 60, 7);
      line(ctx, -56, -88, 56, -82, INK, 9); line(ctx, -56, -88, 56, -82, '#e3be4f', 4);
      ell(ctx, 58, -82, 6, 6); fs(ctx, '#3fa37a', INK, 3);
    } else if (hat === 'emperor') {
      ctx.fillStyle = '#1f1f24'; ctx.fillRect(-40, -114, 80, 40); ctx.strokeRect(-40, -114, 80, 40);
      ctx.fillStyle = '#d4a93a'; ctx.fillRect(-40, -96, 80, 8);
      ctx.save(); ctx.rotate(-0.05);
      ctx.fillStyle = '#1f1f24'; ctx.fillRect(-122, -130, 244, 18); ctx.strokeRect(-122, -130, 244, 18);
      line(ctx, -118, -114, 118, -114, '#d4a93a', 4);
      // bead strings (mian liu)
      for (const bx of [-112, -94, -76, 76, 94, 112]) {
        ctx.save(); ctx.translate(bx, -112); ctx.rotate(Math.sin(t * 2.6 + bx) * 0.06);
        line(ctx, 0, 0, 0, 72, '#3a3a3a', 2);
        for (let k = 0; k < 5; k++) { ell(ctx, 0, 12 + k * 14, 5, 5); ctx.fillStyle = k % 2 ? '#2f9e6e' : '#d63b3b'; ctx.fill(); }
        ctx.restore();
      }
      ctx.restore();
    } else if (hat === 'official') {
      poly(ctx, [[-62, -60], [62, -60], [50, -132], [-28, -150]]); fs(ctx, '#232328', INK, 5);
      ctx.fillStyle = '#8a1d1d'; ctx.fillRect(-62, -74, 124, 12);
    } else if (hat === 'guard') {
      ctx.beginPath(); ctx.arc(0, -8, 92, Math.PI * 1.06, Math.PI * 1.94); ctx.closePath();
      const g = ctx.createLinearGradient(-80, -90, 80, -10); g.addColorStop(0, '#c9ced6'); g.addColorStop(1, '#6d7480');
      fs(ctx, g, INK, 5);
      line(ctx, -92, -22, 92, -22, INK, 10); line(ctx, -92, -22, 92, -22, '#a0a6b0', 4);
      ell(ctx, 0, -104, 14, 22); fs(ctx, '#d63b3b', INK, 4);
    } else if (hat === 'police') { // peaked officer cap with badge
      ctx.beginPath(); ctx.moveTo(-86, -56); ctx.quadraticCurveTo(-96, -120, 0, -126); ctx.quadraticCurveTo(96, -120, 86, -56); ctx.closePath(); fs(ctx, '#23304a', INK, 5);
      ctx.fillStyle = '#121a2c'; ctx.fillRect(-84, -70, 168, 16);
      ell(ctx, 0, -54, 92, 18); fs(ctx, '#111827', INK, 5);
      ctx.beginPath(); ctx.moveTo(0, -112); for (let k = 1; k <= 10; k++) { const a = -Math.PI / 2 + (k * Math.PI) / 5, rr = k % 2 ? 7 : 16; ctx.lineTo(Math.cos(a) * rr, -96 + Math.sin(a) * rr); } ctx.closePath(); fs(ctx, '#e8c547', INK, 2);
    } else if (hat === 'pilot') { // white-topped captain's cap
      ctx.beginPath(); ctx.moveTo(-86, -56); ctx.quadraticCurveTo(-96, -118, 0, -124); ctx.quadraticCurveTo(96, -118, 86, -56); ctx.closePath(); fs(ctx, '#f4f4f0', INK, 5);
      ctx.fillStyle = '#1f2a44'; ctx.fillRect(-84, -72, 168, 18);
      ell(ctx, 0, -54, 92, 16); fs(ctx, '#111827', INK, 5);
      ctx.fillStyle = '#e8c547'; ctx.fillRect(-26, -96, 52, 14);
    } else if (hat === 'laurel') { // laurel wreath (ancient scholar)
      for (const sd of [-1, 1]) for (let k = 0; k < 6; k++) { const a = Math.PI * (0.95 + k * 0.09) * (sd < 0 ? 1 : -1) + (sd < 0 ? 0 : Math.PI * 2); const x = Math.cos(a) * 80 * -sd, y = -Math.abs(Math.sin(a)) * 70 - 10; ctx.save(); ctx.translate(sd * Math.abs(x), y); ctx.rotate(sd * (0.6 + k * 0.15)); ell(ctx, 0, 0, 18, 8); fs(ctx, '#6aa84f', INK, 3); ctx.restore(); }
    } else if (hat === 'bonnet') { // 19th-century nurse/midwife cap
      ctx.beginPath(); ctx.ellipse(0, -60, 92, 52, 0, Math.PI, 0); ctx.closePath(); fs(ctx, '#f6f3ea', INK, 5);
      line(ctx, -88, -56, 88, -56, INK, 4); for (let k = -3; k <= 3; k++) line(ctx, k * 22, -60, k * 26, -104, 'rgba(28,26,32,.25)', 3);
    } else if (hat === 'engineer') {
      ctx.save(); ctx.beginPath(); ctx.ellipse(0, -66, 74, 46, 0, Math.PI, 0); ctx.closePath(); ctx.fillStyle = '#e8e3d6'; ctx.fill(); ctx.clip();
      for (let x = -80; x < 80; x += 14) { ctx.fillStyle = '#3a5a8c'; ctx.fillRect(x, -120, 6, 60); }
      ctx.restore(); ctx.beginPath(); ctx.ellipse(0, -66, 74, 46, 0, Math.PI, 0); ctx.closePath(); fs(ctx, null, INK, 5);
      ell(ctx, 0, -62, 86, 13); fs(ctx, '#2a3a5c', INK, 4);
    } else if (hat === 'tophat') {
      ctx.save(); ctx.rotate(-0.06);
      ctx.beginPath(); ctx.rect(-50, -190, 100, 122); fs(ctx, '#1e1e24', INK, 5);
      ctx.fillStyle = '#a3241f'; ctx.fillRect(-50, -96, 100, 16);
      ell(ctx, 0, -70, 96, 16); fs(ctx, '#1e1e24', INK, 5); ctx.restore();
    } else if (hat === 'bowler') {
      ctx.beginPath(); ctx.ellipse(0, -70, 62, 56, 0, Math.PI, 0); ctx.closePath(); fs(ctx, '#2a2420', INK, 5);
      ell(ctx, 0, -68, 90, 14); fs(ctx, '#2a2420', INK, 5);
    } else if (hat === 'worker') {
      ctx.beginPath(); ctx.ellipse(0, -70, 80, 36, 0, Math.PI, 0); ctx.closePath(); fs(ctx, '#6b5a45', INK, 5);
      ell(ctx, 18, -64, 76, 12); fs(ctx, '#5a4a38', INK, 4);
    } else if (hat === 'bobby') { // Victorian police custodian helmet (tall dome, badge, rim)
      ctx.beginPath(); ctx.moveTo(-74, -60); ctx.quadraticCurveTo(-80, -150, -30, -186); ctx.quadraticCurveTo(0, -200, 30, -186); ctx.quadraticCurveTo(80, -150, 74, -60); ctx.closePath(); fs(ctx, '#1c2234', INK, 5);
      ell(ctx, 0, -60, 92, 15); fs(ctx, '#141a28', INK, 5); ell(ctx, 0, -196, 10, 9); fs(ctx, '#c9a54a', INK, 3);
      ctx.beginPath(); ctx.moveTo(0, -132); for (let k = 1; k <= 10; k++) { const a = -Math.PI / 2 + (k * Math.PI) / 5, rr = k % 2 ? 9 : 20; ctx.lineTo(Math.cos(a) * rr, -112 + Math.sin(a) * rr); } ctx.closePath(); fs(ctx, '#d8dce4', INK, 3);
    } else if (hat === 'helm') { // motorbike helmet (ojol green), visor up
      ctx.beginPath(); ctx.arc(0, -20, 100, Math.PI * 1.02, Math.PI * 1.98); ctx.closePath(); fs(ctx, '#2fa84a', INK, 5);
      ctx.beginPath(); ctx.moveTo(-70, -92); ctx.quadraticCurveTo(0, -118, 70, -92); ctx.lineTo(74, -70); ctx.quadraticCurveTo(0, -94, -74, -70); ctx.closePath(); fs(ctx, '#1a1a20', INK, 4);
    } else if (hat === 'rider') {
      ctx.beginPath(); ctx.moveTo(-125, -48); ctx.lineTo(0, -138); ctx.lineTo(125, -48); ctx.quadraticCurveTo(0, -30, -125, -48); fs(ctx, '#c9a15b', INK, 5);
    }
  };

  // ======================================================================
  //  THE DRAGON JAR (seismoscope)  — pseudo-3D, can rotate around its axis
  //  opts: x,y,s,t, rot, balls[8] (1 = ball held by dragon), inToad[8],
  //        jaw[8] (0..1), drop {i,p}, glowDragons, glowToads, cutaway, pend
  //  Direction convention (rot = 0): i*45°, 0 = South (facing viewer),
  //  2 = East (screen right), 4 = North (back), 6 = West (screen left).
  // ======================================================================
  const PROF = [[0, 150], [-25, 168], [-80, 198], [-170, 214], [-280, 205], [-370, 178], [-440, 148], [-470, 140], [-482, 158], [-496, 152]];
  const LID = [[-520, 146], [-555, 120], [-585, 80], [-604, 35], [-610, 0]];
  const rAt = (y) => {
    for (let i = 1; i < PROF.length; i++) {
      if (y >= PROF[i][0]) {
        const [y0, r0] = PROF[i - 1], [y1, r1] = PROF[i];
        return lerp(r0, r1, (y - y0) / (y1 - y0));
      }
    }
    return PROF[PROF.length - 1][1];
  };
  const jarOutline = (() => {
    const right = PROF.concat(LID).map(([y, r]) => [r, y]);
    return right.concat(right.slice(0, -1).reverse().map(([x, y]) => [-x, y]));
  })();
  const jarPath = (ctx) => { smooth(ctx, jarOutline, true); };

  const dirInfo = (i, rot) => {
    const th = i * (Math.PI / 4) + rot;
    const sx = Math.sin(th), cz = Math.cos(th);
    return { i, sx, cz, dir: sx >= 0 ? 1 : -1, fx: 0.28 + 0.72 * Math.abs(sx), ps: 0.84 + 0.16 * cz };
  };
  const DR_Y = -462, DR_R = 150, TOAD_R = 250;
  const dragonAnchor = (d) => [d.sx * DR_R, DR_Y + d.cz * 14];
  const toadAnchor = (d) => [d.sx * TOAD_R, d.cz * 18];
  // positions in jar-local units
  const mouthLocal = (d) => { const [ax, ay] = dragonAnchor(d); return [ax + d.dir * d.fx * d.ps * 104, ay + d.ps * 76]; };
  const toadMouthLocal = (d) => { const [ax, ay] = toadAnchor(d); return [ax + d.dir * d.fx * d.ps * 46, ay - d.ps * 92]; };
  /** world position of dragon i's ball (for camera targeting) */
  D.jarMouth = (o, i) => { const [x, y] = mouthLocal(dirInfo(i, o.rot || 0)); return [o.x + x * (o.s || 1), o.y + y * (o.s || 1)]; };
  D.jarToad = (o, i) => { const [x, y] = toadMouthLocal(dirInfo(i, o.rot || 0)); return [o.x + x * (o.s || 1), o.y + y * (o.s || 1)]; };

  const bronze = (cz, glow = 0) => {
    const k = 0.55 + 0.45 * clamp((cz + 1) / 2);
    const r = Math.round(lerp(70, 212, k) + glow * 40), g = Math.round(lerp(52, 165, k) + glow * 40), b = Math.round(lerp(22, 70, k) + glow * 20);
    return `rgb(${Math.min(255, r)},${Math.min(255, g)},${Math.min(255, b)})`;
  };

  function drawBall(ctx, x, y, r = 17) {
    ell(ctx, x, y, r, r);
    const g = ctx.createRadialGradient(x - r * 0.4, y - r * 0.4, 1, x, y, r);
    g.addColorStop(0, '#fff3c4'); g.addColorStop(0.4, '#e2b54a'); g.addColorStop(1, '#7a5418');
    fs(ctx, g, INK, 4);
  }

  function drawDragon(ctx, d, o) {
    const [ax, ay] = dragonAnchor(d);
    const glow = o.glowDragons || 0;
    const col = bronze(d.cz, glow), dark = shade('#6a4a1a', -0.2 + 0.2 * d.cz);
    const jaw = (o.jaw && o.jaw[d.i]) || 0;
    ctx.save();
    ctx.translate(ax, ay);
    ctx.scale(d.dir * d.fx * d.ps, d.ps);
    ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    // serpentine neck hugging the jar
    ctx.beginPath(); ctx.moveTo(-26, -78); ctx.bezierCurveTo(40, -122, 92, -44, 64, 10);
    ctx.lineWidth = 46; ctx.strokeStyle = INK; ctx.stroke();
    ctx.lineWidth = 34; ctx.strokeStyle = col; ctx.stroke();
    ctx.lineWidth = 8; ctx.strokeStyle = 'rgba(255,240,190,.45)';
    ctx.beginPath(); ctx.moveTo(-20, -88); ctx.bezierCurveTo(40, -128, 86, -60, 70, -8); ctx.stroke();
    // dorsal spikes
    for (const k of [0.2, 0.4, 0.6, 0.8]) {
      const u = 1 - k;
      const bx = u * u * u * -26 + 3 * u * u * k * 40 + 3 * u * k * k * 92 + k * k * k * 64;
      const by = u * u * u * -78 + 3 * u * u * k * -122 + 3 * u * k * k * -44 + k * k * k * 10;
      poly(ctx, [[bx - 9, by - 14], [bx + 6, by - 40], [bx + 12, by - 12]]); fs(ctx, col, INK, 4);
    }
    // lower jaw (hinged)
    ctx.save(); ctx.translate(58, 42); ctx.rotate(jaw * 0.55);
    poly(ctx, [[0, 0], [40, 32], [32, 44], [-6, 18]]); fs(ctx, col, INK, 5);
    ctx.restore();
    // upper head
    poly(ctx, [[34, -4], [76, -10], [98, 8], [124, 50], [114, 64], [86, 56], [58, 42], [38, 30]]);
    fs(ctx, col, INK, 5);
    line(ctx, 112, 62, 88, 56, '#fff', 4); // teeth glint
    // horn
    poly(ctx, [[48, -6], [12, -46], [32, -4]]); fs(ctx, shade('#e8c56a', -0.1 + 0.1 * d.cz), INK, 4);
    // eye
    ell(ctx, 72, 14, 8, 6, 0.3); fs(ctx, '#fff6d0', INK, 3);
    ell(ctx, 74, 14, 3, 4); ctx.fillStyle = INK; ctx.fill();
    // whisker
    ctx.beginPath(); ctx.moveTo(116, 56); ctx.quadraticCurveTo(150, 70, 148, 104); ctx.lineWidth = 4; ctx.strokeStyle = dark; ctx.stroke();
    ctx.restore();
    if (glow > 0) { const [mx, my] = mouthLocal(d); ctx.fillStyle = `rgba(255,220,120,${0.35 * glow})`; ell(ctx, mx, my - 30, 70, 70); ctx.fill(); }
    if (o.balls[d.i]) { const [mx, my] = mouthLocal(d); drawBall(ctx, mx, my - jaw * 6, 17 * d.ps); }
  }

  function drawToad(ctx, d, o) {
    const [ax, ay] = toadAnchor(d);
    const col = shade('#8a7440', -0.35 + 0.35 * clamp((d.cz + 1) / 2) + (o.glowToads || 0) * 0.3);
    ctx.save();
    ctx.translate(ax, ay);
    ctx.scale(d.dir * d.fx * d.ps, d.ps);
    ctx.fillStyle = 'rgba(0,0,0,.25)'; ell(ctx, 0, 2, 70, 12); ctx.fill();
    ell(ctx, -40, -26, 32, 26); fs(ctx, col, INK, 5); // haunch
    ell(ctx, 0, -40, 64, 40); fs(ctx, col, INK, 5); // body
    ctx.beginPath(); ctx.moveTo(30, -16); ctx.lineTo(56, 0); ctx.lineTo(70, -2); ctx.lineWidth = 12; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 6; ctx.strokeStyle = col; ctx.stroke();
    ell(ctx, 32, -72, 38, 28, -0.35); fs(ctx, col, INK, 5); // head
    ell(ctx, 12, -94, 11, 11); fs(ctx, col, INK, 4); ell(ctx, 12, -95, 4, 5); ctx.fillStyle = INK; ctx.fill(); // eye
    ell(ctx, 46, -92, 24, 12, -0.4); fs(ctx, '#2a190b', INK, 4); // gaping mouth
    ctx.restore();
    if (o.inToad && o.inToad[d.i]) {
      const [mx, my] = toadMouthLocal(d);
      drawBall(ctx, mx, my + 4, 16 * d.ps);
      ctx.save(); ctx.translate(ax, ay); ctx.scale(d.dir * d.fx * d.ps, d.ps);
      ctx.beginPath(); ctx.ellipse(46, -92, 24, 12, -0.4, 0.1, Math.PI - 0.1); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 3; ctx.strokeStyle = col; ctx.stroke();
      ctx.restore();
    }
    if (o.flash && o.flash.i === d.i && o.flash.p < 1) { // impact ring
      const [mx, my] = toadMouthLocal(d), p = o.flash.p;
      ctx.strokeStyle = `rgba(255,236,170,${1 - p})`; ctx.lineWidth = 8 * (1 - p) + 1;
      ell(ctx, mx, my, 20 + p * 120, (20 + p * 120) * 0.45); ctx.stroke();
    }
  }

  function drawJarBody(ctx, o) {
    const rot = o.rot || 0, cut = o.cutaway || 0;
    // body
    jarPath(ctx);
    const g = ctx.createLinearGradient(-220, 0, 220, 0);
    g.addColorStop(0, '#3a2c12'); g.addColorStop(0.22, '#9a7533'); g.addColorStop(0.36, '#f0d68a');
    g.addColorStop(0.5, '#b88b3c'); g.addColorStop(0.8, '#6a4e1e'); g.addColorStop(1, '#2e220d');
    ctx.globalAlpha = 1 - cut * 0.72;
    ctx.fillStyle = g; ctx.fill();
    ctx.fillStyle = 'rgba(50,130,110,.14)'; ctx.fill(); // patina
    ctx.save(); jarPath(ctx); ctx.clip();
    // ornamental bands: ellipses that follow the cylinder + rotating motifs
    for (const by of [-458, -250, -62]) {
      const r = rAt(by) + 2;
      ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(40,25,5,.75)';
      for (const off of [-16, 16]) { ctx.beginPath(); ctx.ellipse(0, by + off, r, r * 0.12, 0, 0, Math.PI); ctx.stroke(); }
      for (let k = 0; k < 18; k++) {
        const ph = k * (TAU / 18) + rot, c = Math.cos(ph);
        if (c < 0.08) continue;
        const x = Math.sin(ph) * r, yy = by + c * r * 0.12;
        ctx.save(); ctx.translate(x, yy); ctx.scale(c, 1);
        ctx.beginPath(); ctx.arc(0, 0, 8, 0, Math.PI * 1.5); ctx.lineTo(0, -12); ctx.lineWidth = 3.5; ctx.strokeStyle = 'rgba(40,25,5,.7)'; ctx.stroke();
        ctx.restore();
      }
    }
    // vertical flanges (strong rotation cue)
    for (let k = 0; k < 8; k++) {
      const ph = k * (Math.PI / 4) + Math.PI / 8 + rot, c = Math.cos(ph);
      if (c < 0) continue;
      ctx.beginPath();
      for (let y = -430; y <= -90; y += 20) { const x = Math.sin(ph) * rAt(y); y === -430 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
      ctx.lineWidth = 7 * c + 1; ctx.strokeStyle = `rgba(40,25,5,${0.55 * c})`; ctx.stroke();
      ctx.lineWidth = 2.5 * c; ctx.strokeStyle = `rgba(255,235,170,${0.4 * c})`; ctx.stroke();
    }
    ctx.restore();
    ctx.globalAlpha = 1;
    jarPath(ctx); fs(ctx, null, INK, 7);
    // knob
    ell(ctx, 0, -632, 24, 24); fs(ctx, '#d9b25a', INK, 5);
    ell(ctx, -7, -640, 7, 6); ctx.fillStyle = 'rgba(255,250,220,.7)'; ctx.fill();
  }

  function drawMechanism(ctx, o) {
    const cut = o.cutaway || 0;
    if (cut <= 0) return;
    ctx.save();
    ctx.globalAlpha = cut;
    jarPath(ctx); ctx.save(); ctx.clip();
    ctx.fillStyle = 'rgba(15,12,8,.55)'; ctx.fillRect(-300, -700, 600, 720);
    ctx.restore();
    const a = o.pend || 0, px = 0, py = -560, L = 400;
    const bx = px + Math.sin(a) * L, by = py + Math.cos(a) * L;
    // guide channels (8 tracks in a ring)
    ctx.strokeStyle = 'rgba(255,215,120,.5)'; ctx.lineWidth = 4;
    ell(ctx, 0, -150, 150, 22); ctx.stroke();
    // levers from the pendulum column to the side dragons
    const lever = (side) => {
      const push = clamp((side < 0 ? -a : a) / 0.18);
      const sx = px + Math.sin(a) * 250, sy = py + Math.cos(a) * 250;
      const ex = side * (DR_R - 10 - (1 - push) * 22);
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, sy - 10); ctx.lineTo(ex, DR_Y + 50);
      ctx.lineWidth = 12; ctx.strokeStyle = INK; ctx.stroke();
      ctx.lineWidth = 6; ctx.strokeStyle = push > 0.6 ? '#ffd76a' : '#b98d3f'; ctx.stroke();
    };
    lever(-1); lever(1);
    // front/back levers hinted
    ctx.setLineDash([10, 10]);
    line(ctx, px + Math.sin(a) * 250, py + Math.cos(a) * 250, 0, -150, 'rgba(255,215,120,.45)', 4);
    ctx.setLineDash([]);
    // pendulum
    line(ctx, px, py, bx, by, INK, 18); line(ctx, px, py, bx, by, '#c9a04a', 9);
    ell(ctx, px, py, 14, 14); fs(ctx, '#d9b25a', INK, 4);
    ell(ctx, bx, by, 56, 56);
    const g = ctx.createRadialGradient(bx - 18, by - 18, 4, bx, by, 60);
    g.addColorStop(0, '#fff0b8'); g.addColorStop(0.5, '#c9973c'); g.addColorStop(1, '#5a3d12');
    fs(ctx, g, INK, 6);
    ctx.restore();
  }

  D.jar = function (ctx, o) {
    const s = o.s || 1, rot = o.rot || 0;
    o = { balls: [1, 1, 1, 1, 1, 1, 1, 1], inToad: [0, 0, 0, 0, 0, 0, 0, 0], ...o };
    ctx.save();
    ctx.translate(o.x, o.y);
    ctx.scale(s, s);
    ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    if (o.glow) {
      const g = ctx.createRadialGradient(0, -320, 50, 0, -320, 560);
      g.addColorStop(0, `rgba(255,214,120,${0.45 * o.glow})`); g.addColorStop(1, 'rgba(255,214,120,0)');
      ctx.fillStyle = g; ctx.fillRect(-600, -900, 1200, 1000);
    }
    ctx.fillStyle = 'rgba(0,0,0,.3)'; ell(ctx, 0, 10, 320, 44); ctx.fill();
    const items = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => dirInfo(i, rot)).sort((a, b) => a.cz - b.cz);
    const back = items.filter((d) => d.cz < -0.05), front = items.filter((d) => d.cz >= -0.05);
    back.forEach((d) => drawToad(ctx, d, o));
    back.forEach((d) => drawDragon(ctx, d, o));
    drawJarBody(ctx, o);
    drawMechanism(ctx, o);
    front.forEach((d) => drawToad(ctx, d, o));
    front.forEach((d) => drawDragon(ctx, d, o));
    if (o.drop && o.drop.p > 0 && o.drop.p < 1) {
      const d = dirInfo(o.drop.i, rot);
      const [x0, y0] = mouthLocal(d), [x1, y1] = toadMouthLocal(d);
      const p = o.drop.p;
      drawBall(ctx, lerp(x0, x1, p), lerp(y0, y1, ease.inQuad(p)), 17 * d.ps);
    }
    ctx.restore();
  };

  // ======================================================================
  //  BACKGROUNDS
  // ======================================================================
  D.sky = (ctx, stops, x0 = -500, y0 = -400, w = 2080, h = 2800) => {
    const g = ctx.createLinearGradient(0, y0, 0, y0 + h * 0.6);
    stops.forEach((c, i) => g.addColorStop(i / (stops.length - 1), c));
    ctx.fillStyle = g; ctx.fillRect(x0, y0, w, h);
  };

  D.stars = (ctx, t, n = 90, seed = 1, h = 1100) => {
    for (let i = 0; i < n; i++) {
      const x = rnd(i * 3 + seed) * 1600 - 260, y = rnd(i * 7 + seed) * h - 200;
      const tw = 0.5 + 0.5 * Math.sin(t * 3 + i);
      ctx.fillStyle = `rgba(255,255,240,${0.35 + 0.5 * tw})`;
      ell(ctx, x, y, 2.5 + rnd(i) * 2, 2.5 + rnd(i) * 2); ctx.fill();
    }
  };

  D.moon = (ctx, x, y, r = 70) => {
    const g = ctx.createRadialGradient(x, y, r * 0.8, x, y, r * 3.5);
    g.addColorStop(0, 'rgba(220,235,255,.35)'); g.addColorStop(1, 'rgba(220,235,255,0)');
    ctx.fillStyle = g; ctx.fillRect(x - r * 4, y - r * 4, r * 8, r * 8);
    ell(ctx, x, y, r, r); ctx.fillStyle = '#f4f1dc'; ctx.fill();
    ctx.fillStyle = 'rgba(180,180,160,.35)'; ell(ctx, x - r * 0.3, y - r * 0.2, r * 0.22, r * 0.18); ctx.fill(); ell(ctx, x + r * 0.25, y + r * 0.3, r * 0.15, r * 0.12); ctx.fill();
  };

  D.sun = (ctx, x, y, r, t, color = '255,200,120') => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(t * 0.05);
    for (let i = 0; i < 18; i++) {
      ctx.rotate(TAU / 18);
      ctx.fillStyle = `rgba(${color},${0.06 + 0.04 * Math.sin(t + i)})`;
      poly(ctx, [[0, 0], [-60, -1800], [60, -1800]]); ctx.fill();
    }
    ctx.restore();
    const g = ctx.createRadialGradient(x, y, r * 0.5, x, y, r * 5);
    g.addColorStop(0, `rgba(${color},.7)`); g.addColorStop(1, `rgba(${color},0)`);
    ctx.fillStyle = g; ctx.fillRect(x - r * 5, y - r * 5, r * 10, r * 10);
    ell(ctx, x, y, r, r); ctx.fillStyle = '#fff3d0'; ctx.fill();
  };

  /** layered mountain ridge, offset scrolls horizontally (parallax) */
  D.mountains = (ctx, { y, color, amp = 160, seed = 1, offset = 0, freq = 0.004, x0 = -600, x1 = 1700, bottom = 2200, snow = false }) => {
    ctx.beginPath();
    ctx.moveTo(x0, bottom);
    const pts = [];
    for (let x = x0; x <= x1; x += 24) {
      const u = (x + offset) * freq;
      const h = (noise1(u + seed * 10) * 0.65 + noise1(u * 2.3 + seed) * 0.25 + noise1(u * 6 + seed * 3) * 0.1) * amp;
      pts.push([x, y - Math.abs(h) - amp * 0.2]);
      ctx.lineTo(x, y - Math.abs(h) - amp * 0.2);
    }
    ctx.lineTo(x1, bottom); ctx.closePath();
    ctx.fillStyle = color; ctx.fill();
    if (snow) {
      ctx.save(); ctx.clip();
      ctx.fillStyle = 'rgba(255,255,255,.55)';
      for (let i = 1; i < pts.length - 1; i++) if (pts[i][1] < pts[i - 1][1] && pts[i][1] < pts[i + 1][1] && pts[i][1] < y - amp * 0.6) {
        poly(ctx, [[pts[i][0] - 40, pts[i][1] + 40], [pts[i][0], pts[i][1] - 2], [pts[i][0] + 40, pts[i][1] + 40]]); ctx.fill();
      }
      ctx.restore();
    }
  };

  D.cloud = (ctx, x, y, s, color = 'rgba(255,255,255,.85)') => {
    ctx.fillStyle = color;
    for (const [dx, dy, r] of [[0, 0, 60], [60, -25, 70], [130, 0, 55], [65, 18, 60]]) { ell(ctx, x + dx * s, y + dy * s, r * s, r * s * 0.8); ctx.fill(); }
  };

  /** Chinese hall with curved, upturned eaves. y = ground line */
  D.hall = (ctx, x, y, w, h, o = {}) => {
    const sil = o.sil;
    const wall = sil || o.wall || '#b5302a', roof = sil || o.roof || '#d9a520', st = sil ? null : INK;
    const lw = o.lw ?? 5;
    // platform
    ctx.beginPath(); ctx.rect(x - w / 2 - 30, y - 34, w + 60, 34); fs(ctx, sil || '#cfc6b5', st, lw);
    // walls + columns
    const wy = y - 34 - h;
    ctx.beginPath(); ctx.rect(x - w / 2, wy, w, h); fs(ctx, wall, st, lw);
    if (!sil) {
      const n = Math.max(3, Math.round(w / 90));
      for (let i = 0; i <= n; i++) { const cx = x - w / 2 + (w * i) / n; ctx.fillStyle = shade(wall, -0.25); ctx.fillRect(cx - 7, wy, 14, h); }
      ctx.strokeStyle = 'rgba(80,40,10,.5)'; ctx.lineWidth = 2;
      for (let i = 0; i < n; i++) for (let k = 1; k < 5; k++) { const cx = x - w / 2 + (w * (i + 0.5)) / n; line(ctx, cx - w / n / 2 + 12, wy + (h * k) / 5, cx + w / n / 2 - 12, wy + (h * k) / 5, 'rgba(80,40,10,.35)', 2); }
    }
    D.roof(ctx, x, wy + 4, w * 1.18, w * 0.3, roof, st, lw, o.tiers || 1);
  };

  D.roof = (ctx, cx, yb, w, rh, color, stroke = INK, lw = 5, tiers = 1) => {
    for (let k = tiers - 1; k >= 0; k--) {
      const ww = w * (1 - k * 0.28), yy = yb - k * rh * 0.85, hh = rh * (1 - k * 0.15);
      ctx.beginPath();
      ctx.moveTo(cx - ww * 0.56, yy - hh * 0.28);
      ctx.quadraticCurveTo(cx - ww * 0.5, yy + hh * 0.06, cx - ww * 0.42, yy + hh * 0.04);
      ctx.quadraticCurveTo(cx - ww * 0.32, yy - hh * 0.4, cx - ww * 0.26, yy - hh);
      ctx.lineTo(cx + ww * 0.26, yy - hh);
      ctx.quadraticCurveTo(cx + ww * 0.32, yy - hh * 0.4, cx + ww * 0.42, yy + hh * 0.04);
      ctx.quadraticCurveTo(cx + ww * 0.5, yy + hh * 0.06, cx + ww * 0.56, yy - hh * 0.28);
      ctx.lineTo(cx + ww * 0.4, yy + hh * 0.14);
      ctx.lineTo(cx - ww * 0.4, yy + hh * 0.14);
      ctx.closePath();
      ctx.fillStyle = color; ctx.fill();
      if (stroke) {
        ctx.save(); ctx.clip();
        for (let x = cx - ww * 0.6; x < cx + ww * 0.6; x += 22) line(ctx, x, yy - hh, x + (x - cx) * 0.12, yy + hh * 0.2, 'rgba(0,0,0,.18)', 4);
        ctx.restore();
        ctx.lineWidth = lw; ctx.strokeStyle = stroke; ctx.stroke();
        line(ctx, cx - ww * 0.28, yy - hh, cx + ww * 0.28, yy - hh, stroke, lw * 2.4);
        line(ctx, cx - ww * 0.28, yy - hh, cx + ww * 0.28, yy - hh, shade(color.startsWith('#') ? color : '#d9a520', -0.2), lw);
      } else {
        line(ctx, cx - ww * 0.28, yy - hh, cx + ww * 0.28, yy - hh, color, lw * 2.4);
      }
    }
  };

  D.lantern = (ctx, x, y, s, t, glow = 1) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(t * 1.3 + x) * 0.04); ctx.scale(s, s);
    line(ctx, 0, -400, 0, 0, '#2a1a10', 3);
    const g = ctx.createRadialGradient(0, 60, 10, 0, 60, 260);
    g.addColorStop(0, `rgba(255,170,80,${0.4 * glow})`); g.addColorStop(1, 'rgba(255,170,80,0)');
    ctx.fillStyle = g; ctx.fillRect(-260, -200, 520, 520);
    ctx.fillStyle = '#c8952e'; ctx.fillRect(-28, 0, 56, 14); ctx.fillRect(-28, 106, 56, 14);
    ell(ctx, 0, 60, 58, 50); fs(ctx, '#d63a2c', INK, 5);
    for (const dx of [-30, 0, 30]) { ctx.beginPath(); ctx.ellipse(0, 60, Math.abs(dx) + 1, 50, 0, 0, TAU); ctx.strokeStyle = 'rgba(90,10,10,.5)'; ctx.lineWidth = 2; ctx.stroke(); }
    line(ctx, 0, 120, 0, 175, '#d63a2c', 6);
    ctx.restore();
  };

  D.throne = (ctx, x, y, s) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    // dais steps
    for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.rect(-300 + k * 40, -40 * (k + 1), 600 - k * 80, 40); fs(ctx, k % 2 ? '#c99a3b' : '#8f1d1d', INK, 5); }
    // screen
    ctx.beginPath(); ctx.rect(-230, -560, 460, 440); fs(ctx, '#d4a93a', INK, 6);
    ctx.beginPath(); ctx.rect(-200, -530, 400, 380); fs(ctx, '#9e1f1f', INK, 4);
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { ctx.beginPath(); ctx.arc(-130 + i * 130, -460 + j * 120, 34, 0, Math.PI * 1.6); ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(232,190,90,.7)'; ctx.stroke(); }
    // chair
    ctx.beginPath(); ctx.rect(-140, -330, 280, 210); fs(ctx, '#e0b443', INK, 6);
    ctx.beginPath(); ctx.rect(-110, -300, 220, 160); fs(ctx, '#b52a24', INK, 4);
    ctx.beginPath(); ctx.rect(-170, -200, 340, 80); fs(ctx, '#c99a3b', INK, 5);
    ctx.restore();
  };

  /** palace interior. opts: t, night (0..1), throne, lanterns */
  D.palace = (ctx, o = {}) => {
    const t = o.t || 0, night = o.night || 0, FY = 1150;
    // back wall
    const g = ctx.createLinearGradient(0, -300, 0, FY);
    g.addColorStop(0, '#5a1414'); g.addColorStop(1, '#a5332b');
    ctx.fillStyle = g; ctx.fillRect(-600, -400, 2280, FY + 400);
    // lattice windows
    for (const wx of [60, 840]) {
      ctx.beginPath(); ctx.rect(wx, 380, 180, 420); fs(ctx, night ? '#203a6a' : '#f3d9a0', INK, 6);
      ctx.strokeStyle = '#5a3415'; ctx.lineWidth = 6;
      for (let k = 1; k < 4; k++) line(ctx, wx + k * 45, 380, wx + k * 45, 800, '#5a3415', 6);
      for (let k = 1; k < 8; k++) line(ctx, wx, 380 + k * 52.5, wx + 180, 380 + k * 52.5, '#5a3415', 6);
    }
    // painted beams
    ctx.fillStyle = '#2d1a10'; ctx.fillRect(-600, 120, 2280, 90);
    for (let x = -600; x < 1700; x += 120) { ctx.fillStyle = (x / 120) % 2 ? '#2f7a6a' : '#2b5a8a'; ctx.fillRect(x + 8, 132, 104, 66); ctx.fillStyle = '#e0b443'; ell(ctx, x + 60, 165, 20, 20); ctx.fill(); }
    ctx.fillStyle = '#e0b443'; ctx.fillRect(-600, 206, 2280, 8);
    // floor
    const fg = ctx.createLinearGradient(0, FY, 0, 2200);
    fg.addColorStop(0, '#4b3229'); fg.addColorStop(1, '#2a1c17');
    ctx.fillStyle = fg; ctx.fillRect(-600, FY, 2280, 1200);
    ctx.save(); ctx.beginPath(); ctx.rect(-600, FY, 2280, 1200); ctx.clip();
    ctx.strokeStyle = 'rgba(0,0,0,.35)'; ctx.lineWidth = 3;
    for (let k = 0; k < 14; k++) { const yy = FY + Math.pow(k / 13, 1.8) * 1000; line(ctx, -600, yy, 1700, yy, 'rgba(0,0,0,.3)', 3); }
    for (let k = -14; k <= 14; k++) line(ctx, 540 + k * 50, FY, 540 + k * 260, 2200, 'rgba(0,0,0,.25)', 3);
    // carpet
    ctx.beginPath(); ctx.moveTo(440, FY); ctx.lineTo(640, FY); ctx.lineTo(820, 2200); ctx.lineTo(260, 2200); ctx.closePath();
    fs(ctx, '#8f1b22', null); ctx.lineWidth = 12; ctx.strokeStyle = '#d4a93a'; ctx.stroke();
    ctx.restore();
    // columns
    for (const [cx, w, top, bot] of [[300, 46, 210, FY], [780, 46, 210, FY], [-40, 110, -400, 2200], [1120, 110, -400, 2200]]) {
      const cg = ctx.createLinearGradient(cx - w, 0, cx + w, 0);
      cg.addColorStop(0, '#6e1410'); cg.addColorStop(0.35, '#d0402f'); cg.addColorStop(1, '#5a0f0c');
      ctx.beginPath(); ctx.rect(cx - w, top, w * 2, bot - top); fs(ctx, cg, INK, 6);
      if (bot === FY) { ctx.beginPath(); ctx.rect(cx - w - 14, FY - 30, w * 2 + 28, 30); fs(ctx, '#c99a3b', INK, 5); }
    }
    if (o.throne) D.throne(ctx, 540, FY, 0.9);
    if (o.lanterns !== false) { D.lantern(ctx, 170, 380, 0.9, t, 1 - night * 0.3); D.lantern(ctx, 910, 380, 0.9, t + 1, 1 - night * 0.3); }
    if (night > 0) {
      ctx.fillStyle = `rgba(8,16,48,${0.62 * night})`;
      ctx.fillRect(-600, -400, 2280, 2700);
      // moonbeam from the right window
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      const mg = ctx.createLinearGradient(900, 400, 500, 1900);
      mg.addColorStop(0, `rgba(120,150,230,${0.28 * night})`); mg.addColorStop(1, 'rgba(120,150,230,0)');
      ctx.fillStyle = mg; poly(ctx, [[840, 380], [1020, 380], [900, 2000], [200, 2000]]); ctx.fill();
      ctx.restore();
    }
  };

  // ======================================================================
  //  PROPS & EFFECTS
  // ======================================================================
  D.table = (ctx, x, y, w = 420) => {
    ctx.beginPath(); ctx.rect(x - w / 2 + 30, y, 26, 120); fs(ctx, '#3a2215', INK, 5);
    ctx.beginPath(); ctx.rect(x + w / 2 - 56, y, 26, 120); fs(ctx, '#3a2215', INK, 5);
    ctx.beginPath(); ctx.rect(x - w / 2, y - 30, w, 34); fs(ctx, '#6b3a1f', INK, 6);
    ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.fillRect(x - w / 2 + 10, y - 26, w - 20, 6);
  };

  D.cup = (ctx, x, y, s = 1, ripple = 0, t = 0) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.beginPath(); ctx.moveTo(-60, -95); ctx.quadraticCurveTo(-55, -20, -14, -10); ctx.lineTo(-10, 18); ctx.lineTo(-38, 30); ctx.lineTo(38, 30); ctx.lineTo(10, 18); ctx.lineTo(14, -10); ctx.quadraticCurveTo(55, -20, 60, -95); ctx.closePath();
    const g = ctx.createLinearGradient(-60, 0, 60, 0); g.addColorStop(0, '#6a4a1a'); g.addColorStop(0.35, '#f0d184'); g.addColorStop(1, '#5a3d12');
    fs(ctx, g, INK, 5);
    ell(ctx, 0, -95, 60, 13); fs(ctx, '#5c1020', INK, 5);
    // wine surface: perfect mirror, optional ripple rings
    ell(ctx, -16, -97, 18, 4); ctx.fillStyle = 'rgba(255,240,220,.55)'; ctx.fill();
    if (ripple > 0) for (let k = 0; k < 3; k++) { const r = ((t * 30 + k * 20) % 60); ctx.strokeStyle = `rgba(255,200,200,${(1 - r / 60) * ripple})`; ctx.lineWidth = 2; ell(ctx, 0, -95, r, r * 0.22); ctx.stroke(); }
    ctx.restore();
  };

  D.horse = (ctx, o) => {
    const t = o.t || 0, s = o.s || 1, ph = t * 13, col = o.color || '#8a5a35';
    ctx.save(); ctx.translate(o.x, o.y); ctx.scale(s, s); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.fillStyle = 'rgba(0,0,0,.2)'; ell(ctx, 0, 0, 150, 18); ctx.fill();
    const leg = (hx, hy, off, front) => {
      const a1 = Math.sin(ph + off) * 0.7, a2 = a1 + (front ? -1 : 1) * Math.max(0, Math.sin(ph + off + 1.2)) * 1.1;
      const kx = hx + Math.sin(a1) * 72, ky = hy + Math.cos(a1) * 72;
      const fx = kx + Math.sin(a2) * 70, fy = ky + Math.cos(a2) * 70;
      ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(kx, ky); ctx.lineTo(fx, fy);
      ctx.lineWidth = 24; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 14; ctx.strokeStyle = shade(col, -0.2); ctx.stroke();
    };
    const by = -Math.abs(Math.sin(ph)) * 14;
    leg(-80, -150 + by, Math.PI + 0.6, false); leg(75, -150 + by, 0.6, true);
    ctx.translate(0, by);
    // tail
    ctx.beginPath(); ctx.moveTo(-112, -190); ctx.quadraticCurveTo(-190, -170 + Math.sin(ph) * 20, -200, -100 + Math.sin(ph * 0.7) * 20); ctx.lineWidth = 22; ctx.strokeStyle = '#2a1a10'; ctx.stroke();
    ell(ctx, 0, -180, 125, 54); fs(ctx, col, INK, 6);
    poly(ctx, [[70, -205], [138, -305], [172, -296], [128, -168]]); fs(ctx, col, INK, 6);
    poly(ctx, [[134, -300], [204, -280], [218, -248], [198, -238], [148, -262]]); fs(ctx, col, INK, 6);
    poly(ctx, [[150, -300], [158, -334], [170, -298]]); fs(ctx, col, INK, 4);
    ell(ctx, 172, -282, 5, 5); ctx.fillStyle = INK; ctx.fill();
    ctx.beginPath(); ctx.moveTo(140, -300); ctx.quadraticCurveTo(110, -260, 90, -200); ctx.lineWidth = 18; ctx.strokeStyle = '#2a1a10'; ctx.stroke();
    ctx.translate(0, -by);
    leg(-60, -150 + by, Math.PI, false); leg(95, -150 + by, 0, true);
    ctx.restore();
  };

  D.dust = (ctx, x, y, t, n = 14, seed = 0, spread = 380) => {
    for (let k = 0; k < n; k++) {
      const age = (t * 1.6 + k / n + rnd(k + seed) * 0.3) % 1;
      const px = x - age * spread - rnd(k * 3 + seed) * 60, py = y - age * (40 + rnd(k) * 90);
      const r = 18 + age * 70;
      ctx.fillStyle = `rgba(214,184,140,${(1 - age) * 0.45})`;
      ell(ctx, px, py, r, r * 0.8); ctx.fill();
    }
  };

  /** expanding ground/seismic rings centred on (x,y) */
  D.ripples = (ctx, x, y, t, o = {}) => {
    const n = o.n || 4, period = o.period || 1.4, max = o.max || 500, sy = o.sy ?? 0.35, color = o.color || '255,220,140';
    for (let k = 0; k < n; k++) {
      const p = ((t / period) + k / n) % 1;
      if (t < (k / n) * period) continue;
      ctx.strokeStyle = `rgba(${color},${(1 - p) * (o.alpha ?? 0.8)})`;
      ctx.lineWidth = (o.lw || 8) * (1 - p) + 1;
      ell(ctx, x, y, p * max, p * max * sy); ctx.stroke();
    }
  };

  D.label = (ctx, text, x, y, o = {}) => {
    const size = o.size || 60, a = o.alpha ?? 1;
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(o.scale || 1, o.scale || 1);
    ctx.font = `${o.weight || 900} ${size}px Inter, "Arial Black", Impact, sans-serif`;
    ctx.textAlign = o.align || 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
    if (o.stroke !== false) { ctx.lineWidth = size * 0.2; ctx.strokeStyle = o.strokeColor || '#111'; ctx.strokeText(text, 0, 0); }
    ctx.fillStyle = o.color || '#fff'; ctx.fillText(text, 0, 0);
    ctx.restore();
  };

  D.motes = (ctx, t, seed = 0, n = 40, box = [0, 300, 1080, 1500], color = '255,230,180') => {
    const [bx, by, bw, bh] = box;
    for (let i = 0; i < n; i++) {
      const x = bx + ((rnd(i + seed) * bw + t * 12 * (rnd(i * 2) - 0.5) * 4) % bw + bw) % bw;
      const y = by + ((rnd(i * 5 + seed) * bh - t * 18 * (0.3 + rnd(i * 9))) % bh + bh) % bh;
      ctx.fillStyle = `rgba(${color},${0.25 + 0.35 * Math.sin(t * 2 + i) ** 2})`;
      ell(ctx, x, y, 3, 3); ctx.fill();
    }
  };

  D.zzz = (ctx, x, y, t) => {
    for (let k = 0; k < 3; k++) {
      const p = (t * 0.5 + k / 3) % 1;
      D.label(ctx, 'z', x + p * 60 + Math.sin(p * 6) * 10, y - p * 150, { size: 40 + p * 30, alpha: Math.sin(p * Math.PI), color: '#cfe0ff' });
    }
  };

  root.D = D;
})(typeof window !== 'undefined' ? window : globalThis);
