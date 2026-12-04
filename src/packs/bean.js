/* =========================================================================
 * packs/bean.js — character rig v3.1 ("bean" style, after the Ricks Clips /
 * KoToons look): tall white egg head sitting straight on a bell-shaped body,
 * long thin noodle legs and arms, tiny face (dot eyes with heavy lids,
 * capsule brows), glossy textured hair, hand-inked plum outline that gets
 * heavier on the shadow side, and painted shading (cylinder gradient, rim
 * light, contact shadow under the head, fabric lines and folds).
 *
 * Loading this pack REPLACES D.char for the story (same option names, so every
 * existing scene keeps working) and keeps the old rig as D.charV2.
 *   o: x,y (feet) s t seed flip tilt lean squash jump shake headScale eyeScale jaw
 *      expr look lookY talk laugh walk armL armR point sweat flush fume
 *      hat (any D.hat) mustache beard stubble glasses shades tie patch
 *      robe (= body colour) trim (= accent: collar/belt) bottom (lower colour)
 *      hair: 'mop' | 'tuft' | 'slick' | 'side' | 'bob' | 'bun' | 'spike' | 'bald'   (hairColor)
 *      outfit: 'shirt' | 'jumpsuit' | 'uniform' | 'suit' | 'tee' | 'dress' | 'robe'
 *      sarung: true (plaid lower body), skin: head colour (default white), feet:false
 *      kerok: 0..1 (back view: red kerokan stripes along the spine), kerokCol
 * Proportions (story units, feet at y = 0): legs 0..−200, body −195..−420
 * (bell: narrow shoulders, wide hem), head centre −515 (egg, 224 w × 232 h).
 * Total height ≈ 630 × s. ENG.focusK is set to match.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, noise1 } = root.ENG;
  const D = root.D, { ell, fs, shade } = D;
  const OUT = '#2b2233';                 // outline: dark plum, not pure black
  const LW = 8.5;                          // outline width (the shadow side gets ~2 px more)
  const HEAD = { rx: 112, ry: 116, cy: -515 };     // egg head, a little taller than wide
  const BODY = { top: -420, bot: -195, wT: 62, wB: 100 }; // bell body: shoulder / hem half-widths
  const D2 = D.charV2 || D.char;

  const line = (ctx, x0, y0, x1, y1, c, w) => { ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.strokeStyle = c; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.stroke(); };
  const noodle = (ctx, x0, y0, x1, y1, bend, w = 8) => { // curved stick limb
    const mx = (x0 + x1) / 2 + bend * (y1 - y0) * 0.18, my = (y0 + y1) / 2 - bend * (x1 - x0) * 0.18;
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(mx, my, x1, y1); ctx.strokeStyle = OUT; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.stroke();
  };
  /** inked shape: a heavier stroke offset toward the shadow side, then the fill (outline is stroked later by the caller) */
  const inkUnder = (ctx, path, side, lw = LW) => { ctx.save(); ctx.translate(side * 2.4, 1.8); path(); ctx.lineWidth = lw + 1.5; ctx.strokeStyle = OUT; ctx.stroke(); ctx.restore(); };
  const inkOver = (ctx, path, lw = LW) => {
    path(); ctx.lineWidth = lw; ctx.strokeStyle = OUT; ctx.stroke();
    ctx.save(); ctx.translate(-1.2, -0.8); path(); ctx.lineWidth = 1.2; ctx.strokeStyle = 'rgba(43,34,51,.35)'; ctx.stroke(); ctx.restore(); // sketchy second pass
  };
  /** a soft light band just inside the edge of `path`, on the side `dir` (−1 left / +1 right) */
  const rim = (ctx, path, dir, w, rgba, reach = 120, alpha = 0.5) => {
    ctx.save(); path(); ctx.clip(); ctx.translate(-dir * w * 0.8, 0); path();
    const g = ctx.createLinearGradient(-dir * reach, 0, dir * reach, 0);
    g.addColorStop(0, rgba.replace('A', '0')); g.addColorStop(0.6, rgba.replace('A', '0')); g.addColorStop(1, rgba.replace('A', String(alpha)));
    ctx.strokeStyle = g; ctx.lineWidth = w; ctx.stroke(); ctx.restore();
  };

  // ---------------------------------------------------------------- body
  function bodyPath(ctx, wT, wB, top, bot) { // bell: rounded shoulders, sides flare to a wide soft hem
    ctx.beginPath(); ctx.moveTo(0, top - 2);
    ctx.bezierCurveTo(wT * 0.75, top - 2, wT, top + 10, wT + 1, top + 44);
    ctx.bezierCurveTo(wT + 4, top + (bot - top) * 0.55, wB + 8, bot - 70, wB, bot - 22);
    ctx.bezierCurveTo(wB - 4, bot + 4, wB * 0.45, bot + 10, 0, bot + 10);
    ctx.bezierCurveTo(-wB * 0.45, bot + 10, -wB + 4, bot + 4, -wB, bot - 22);
    ctx.bezierCurveTo(-wB - 8, bot - 70, -wT - 4, top + (bot - top) * 0.55, -wT - 1, top + 44);
    ctx.bezierCurveTo(-wT, top + 10, -wT * 0.75, top - 2, 0, top - 2);
    ctx.closePath();
  }

  function drawBody(ctx, o, side) {
    const col = o.robe || '#f2f0ea', acc = o.trim || '#3a3240', k = o.wide ? 1.14 : 1;
    const wT = BODY.wT * k, wB = BODY.wB * k, top = BODY.top, bot = BODY.bot, outfit = o.outfit || 'shirt';
    const P = () => bodyPath(ctx, wT, wB, top, bot), ls = -side; // ls = lit side
    inkUnder(ctx, P, side);
    // cylinder shading: bright band toward the light, falloff to both edges
    P(); const g = ctx.createLinearGradient(ls * wB, 0, -ls * wB, 0);
    g.addColorStop(0, shade(col, -0.1)); g.addColorStop(0.16, shade(col, 0.16)); g.addColorStop(0.38, shade(col, 0.05));
    g.addColorStop(0.66, shade(col, -0.1)); g.addColorStop(0.9, shade(col, -0.28)); g.addColorStop(1, shade(col, -0.36));
    ctx.fillStyle = g; ctx.fill();
    ctx.save(); P(); ctx.clip();
    const lowY = bot - (bot - top) * 0.27;
    // fabric weave: faint vertical lines that follow the bell
    ctx.lineWidth = 1.6; ctx.strokeStyle = 'rgba(43,34,51,.07)';
    for (let x = -wB; x <= wB; x += 13) { ctx.beginPath(); ctx.moveTo(x * wT / wB, top); ctx.quadraticCurveTo(x * 0.98, (top + bot) / 2, x * 1.04, bot + 10); ctx.stroke(); }
    // lower garment band (trousers / sarung / skirt)
    if (o.sarung || o.bottom) {
      const bc = o.bottom || '#3f8a8a', bg = ctx.createLinearGradient(ls * wB, 0, -ls * wB, 0);
      bg.addColorStop(0, shade(bc, 0.05)); bg.addColorStop(0.2, shade(bc, 0.15)); bg.addColorStop(0.7, shade(bc, -0.12)); bg.addColorStop(1, shade(bc, -0.35));
      ctx.fillStyle = bg; ctx.fillRect(-200, lowY, 400, 220);
      if (o.sarung) {
        ctx.globalAlpha = 0.3; ctx.fillStyle = '#123c42';
        for (let x = -200; x < 200; x += 28) ctx.fillRect(x, lowY, 10, 220);
        for (let y = lowY + 6; y < bot + 20; y += 24) ctx.fillRect(-200, y, 400, 8);
        ctx.globalAlpha = 0.25; ctx.fillStyle = '#f4f0e0'; for (let x = -186; x < 200; x += 28) ctx.fillRect(x, lowY, 2, 220); for (let y = lowY + 16; y < bot + 20; y += 24) ctx.fillRect(-200, y, 400, 2);
        ctx.globalAlpha = 1;
        // sarung knot + fold
        ctx.beginPath(); ctx.moveTo(-8, lowY + 4); ctx.quadraticCurveTo(-18, lowY + 34, -6, lowY + 56); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(43,34,51,.55)'; ctx.stroke();
        ell(ctx, 4, lowY + 8, 13, 8); fs(ctx, shade(bc, -0.1), OUT, 3);
      }
      ctx.beginPath(); ctx.moveTo(-200, lowY); ctx.quadraticCurveTo(0, lowY + 8, 200, lowY); ctx.lineWidth = 4; ctx.strokeStyle = OUT; ctx.stroke();
    }
    const btn = (x, y) => { ell(ctx, x, y, 5, 5); fs(ctx, shade(col, -0.05), OUT, 2.5); ell(ctx, x - 1, y - 1, 1.6, 1.6); ctx.fillStyle = OUT; ctx.fill(); };
    const belt = (c, buckle = '#d8d4c8') => {
      ctx.beginPath(); ctx.moveTo(-200, lowY - 16); ctx.quadraticCurveTo(0, lowY - 8, 200, lowY - 16); ctx.lineTo(200, lowY + 2); ctx.quadraticCurveTo(0, lowY + 10, -200, lowY + 2); ctx.closePath(); fs(ctx, c, OUT, 3);
      ctx.beginPath(); ctx.roundRect(-13, lowY - 15, 26, 21, 3); fs(ctx, buckle, OUT, 3); ctx.beginPath(); ctx.roundRect(-6, lowY - 9, 12, 9, 2); fs(ctx, c, null);
    };
    if (o.back) { // seen from behind: back collar, centre seam, plain belt
      ctx.beginPath(); ctx.ellipse(0, top + 2, 30, 12, 0, 0.1, Math.PI - 0.1); ctx.lineWidth = 3.5; ctx.strokeStyle = 'rgba(43,34,51,.7)'; ctx.stroke();
      if (outfit !== 'dress' && outfit !== 'tee' && outfit !== 'robe') line(ctx, 0, top + 16, 0, lowY - 14, 'rgba(43,34,51,.22)', 2.5);
      if (outfit === 'suit') line(ctx, 0, bot - 70, 0, bot + 6, 'rgba(43,34,51,.45)', 3);
      if (outfit === 'dress') { ctx.beginPath(); ctx.moveTo(-200, lowY - 34); ctx.quadraticCurveTo(0, lowY - 26, 200, lowY - 34); ctx.lineWidth = 7; ctx.strokeStyle = shade(col, -0.16); ctx.stroke(); }
      if ((outfit === 'shirt' && !o.sarung && !o.bottom) || outfit === 'uniform') { ctx.beginPath(); ctx.moveTo(-200, lowY - 16); ctx.quadraticCurveTo(0, lowY - 8, 200, lowY - 16); ctx.lineTo(200, lowY + 2); ctx.quadraticCurveTo(0, lowY + 10, -200, lowY + 2); ctx.closePath(); fs(ctx, outfit === 'uniform' ? '#1c1a22' : acc, OUT, 3); }
      if (outfit === 'robe') { ctx.beginPath(); ctx.moveTo(-200, lowY - 10); ctx.quadraticCurveTo(0, lowY - 2, 200, lowY - 10); ctx.lineTo(200, lowY + 10); ctx.quadraticCurveTo(0, lowY + 18, -200, lowY + 10); ctx.closePath(); fs(ctx, acc, OUT, 3); }
      if (o.kerok) { // kerokan marks: red herringbone strokes along the spine (o.kerok 0..1 = how far the scraping got)
        const n = 9, done = o.kerok * n, sy = top + 26, ey = lowY - 18, red = o.kerokCol || '#c8283a';
        ctx.lineCap = 'round';
        for (let i = 0; i < n; i++) { const f = clamp(done - i, 0, 1); if (f <= 0) break; const y = sy + (ey - sy) * (i / (n - 1));
          for (const sd of [-1, 1]) { const x0 = sd * 10, x1 = sd * (10 + 52 * f), y1 = y + 30 * f;
            ctx.strokeStyle = 'rgba(200,60,60,.25)'; ctx.lineWidth = 22; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y1); ctx.stroke();
            ctx.strokeStyle = red; ctx.globalAlpha = 0.85; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y1); ctx.stroke(); ctx.globalAlpha = 1; } }
        if (done > 1) { ctx.strokeStyle = red; ctx.globalAlpha = 0.8; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(0, sy - 6); ctx.lineTo(0, sy + (ey - sy) * clamp((done - 1) / (n - 1), 0, 1)); ctx.stroke(); ctx.globalAlpha = 1; }
        ctx.lineCap = 'butt';
      }
    } else {
    if (outfit === 'shirt') {
      for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(0, top + 26); ctx.lineTo(sd * 30, top + 2); ctx.lineTo(sd * 36, top + 22); ctx.closePath(); fs(ctx, shade(col, 0.08), OUT, 3.5); } // collar wings
      line(ctx, 0, top + 28, 0, lowY - 14, 'rgba(43,34,51,.4)', 2.5); for (let i = 0; i < 4; i++) btn(0, top + 48 + i * 30);
      if (!o.sarung && !o.bottom) belt(shade(acc, 0));
    } else if (outfit === 'jumpsuit') {
      ctx.beginPath(); ctx.moveTo(-38, top + 2); ctx.lineTo(0, top + 44); ctx.lineTo(38, top + 2); ctx.closePath(); fs(ctx, '#f4f0e6', OUT, 3.5);
      line(ctx, 0, top + 44, 0, bot, 'rgba(43,34,51,.45)', 2.5); for (let i = 0; i < 4; i++) btn(0, top + 62 + i * 26);
      ctx.beginPath(); ctx.roundRect(-58, top + 58, 30, 24, 3); fs(ctx, null, 'rgba(43,34,51,.6)', 2.5); line(ctx, -58, top + 66, -28, top + 66, 'rgba(43,34,51,.45)', 2);
    } else if (outfit === 'uniform') {
      for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(0, top + 30); ctx.lineTo(sd * 30, top + 2); ctx.lineTo(sd * 40, top + 26); ctx.closePath(); fs(ctx, shade(col, 0.06), OUT, 3.5); }
      line(ctx, 0, top + 30, 0, lowY, OUT, 2.5); for (let i = 0; i < 4; i++) btn(0, top + 50 + i * 28);
      for (const sd of [-1, 1]) { ctx.beginPath(); ctx.roundRect(sd * 46 - 15, top + 62, 30, 26, 3); fs(ctx, null, 'rgba(43,34,51,.55)', 2.5); line(ctx, sd * 46 - 15, top + 70, sd * 46 + 15, top + 70, 'rgba(43,34,51,.5)', 2); } // pockets
      ctx.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? 6 : 13; ctx.lineTo(-46 + Math.cos(a) * rr, top + 48 + Math.sin(a) * rr); } ctx.closePath(); fs(ctx, '#e8c547', OUT, 2);
      belt('#1c1a22', '#c9c4b8');
    } else if (outfit === 'suit') {
      ctx.beginPath(); ctx.moveTo(-24, top); ctx.lineTo(0, top + 76); ctx.lineTo(24, top); ctx.closePath(); fs(ctx, '#f4f0e6', null);
      for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sd * 24, top); ctx.lineTo(sd * 46, top + 10); ctx.lineTo(sd * 28, top + 44); ctx.lineTo(sd * 40, top + 52); ctx.lineTo(sd * 4, top + 100); ctx.lineTo(0, top + 76); ctx.closePath(); fs(ctx, shade(col, sd === ls ? 0.1 : -0.12), OUT, 3.5); } // lapels
      btn(0, top + 116); btn(0, top + 144);
      ctx.beginPath(); ctx.moveTo(0, top + 100); ctx.lineTo(0, bot); ctx.lineWidth = 2.5; ctx.strokeStyle = 'rgba(43,34,51,.45)'; ctx.stroke();
    } else if (outfit === 'tee') {
      ctx.beginPath(); ctx.ellipse(0, top, 32, 20, 0, 0.05, Math.PI - 0.05); ctx.lineWidth = 6; ctx.strokeStyle = shade(col, -0.12); ctx.stroke(); ctx.lineWidth = 3; ctx.strokeStyle = OUT; ctx.stroke(); // ribbed neck
      line(ctx, -wB, top + 88, -wT * 0.6, top + 92, 'rgba(43,34,51,.2)', 2); line(ctx, wB, top + 88, wT * 0.6, top + 92, 'rgba(43,34,51,.2)', 2); // sleeve seams
    } else if (outfit === 'robe') {
      ctx.lineWidth = 18; ctx.strokeStyle = acc; ctx.beginPath(); ctx.moveTo(-44, top); ctx.lineTo(22, lowY); ctx.stroke(); ctx.lineWidth = 3; ctx.strokeStyle = OUT; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-200, lowY - 10); ctx.quadraticCurveTo(0, lowY - 2, 200, lowY - 10); ctx.lineTo(200, lowY + 10); ctx.quadraticCurveTo(0, lowY + 18, -200, lowY + 10); ctx.closePath(); fs(ctx, acc, OUT, 3);
    } else if (outfit === 'dress') {
      ctx.beginPath(); ctx.ellipse(0, top, 36, 24, 0, 0.05, Math.PI - 0.05); ctx.lineWidth = 3.5; ctx.strokeStyle = OUT; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-200, lowY - 34); ctx.quadraticCurveTo(0, lowY - 26, 200, lowY - 34); ctx.lineWidth = 7; ctx.strokeStyle = shade(col, -0.16); ctx.stroke();
      ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(43,34,51,.22)'; for (const x of [-56, -20, 22, 60]) { ctx.beginPath(); ctx.moveTo(x * 0.7, lowY - 26); ctx.quadraticCurveTo(x, lowY + 20, x * 1.12, bot + 8); ctx.stroke(); } // skirt pleats
    }
    if (o.tie) { ctx.beginPath(); ctx.moveTo(0, top + 22); ctx.lineTo(11, top + 34); ctx.lineTo(7, top + 110); ctx.lineTo(0, top + 122); ctx.lineTo(-7, top + 110); ctx.lineTo(-11, top + 34); ctx.closePath(); fs(ctx, o.tie, OUT, 3); line(ctx, -9, top + 36, 9, top + 36, 'rgba(43,34,51,.5)', 2); }
    if (o.patch) { ctx.beginPath(); ctx.rect(-62, top + 56, 46, 26); fs(ctx, '#f4f1ea', OUT, 3); ctx.fillStyle = OUT; ctx.font = '700 15px Inter, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(o.patch, -39, top + 69); }
    } // front details
    // folds: a couple of soft creases at the arm pits and the hem
    ctx.lineWidth = 2.5; ctx.strokeStyle = 'rgba(43,34,51,.28)';
    for (const sd of [-1, 1]) {
      ctx.beginPath(); ctx.moveTo(sd * (wT - 6), top + 64); ctx.quadraticCurveTo(sd * (wT - 22), top + 92, sd * (wT - 14), top + 118); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(sd * (wB - 30), bot - 4); ctx.quadraticCurveTo(sd * (wB - 38), bot - 30, sd * (wB - 30), bot - 52); ctx.stroke();
    }
    // contact shadow where the head sits + darker hem
    const cs = ctx.createRadialGradient(side * 10, top - 4, 10, side * 10, top - 4, 92);
    cs.addColorStop(0, 'rgba(30,20,55,.42)'); cs.addColorStop(0.6, 'rgba(30,20,55,.16)'); cs.addColorStop(1, 'rgba(30,20,55,0)');
    ctx.fillStyle = cs; ctx.fillRect(-200, top - 20, 400, 110);
    const hem = ctx.createLinearGradient(0, bot - 60, 0, bot + 10); hem.addColorStop(0, 'rgba(30,20,55,0)'); hem.addColorStop(1, 'rgba(30,20,55,.18)');
    ctx.fillStyle = hem; ctx.fillRect(-200, bot - 60, 400, 80);
    ctx.restore();
    rim(ctx, P, side, 8, 'rgba(215,228,255,A)', wB, 0.38);      // cool back-light rim on the shadow side
    rim(ctx, P, ls, 4, 'rgba(255,255,255,A)', wB, 0.3);         // thin lit edge
    inkOver(ctx, P);
  }

  // ---------------------------------------------------------------- hair
  function hairShape(ctx, o, t, side) {
    const h = o.hair || (o.hat ? 'none' : 'mop'), c = o.hairColor || (h === 'side' ? '#c9c6cf' : h === 'slick' ? '#1f1c26' : '#6b4226');
    if (h === 'none' || h === 'bald') return;
    const { rx, ry } = HEAD, ls = -side;
    let P;
    if (h === 'mop' || h === 'tuft' || h === 'bob' || h === 'bun') P = () => {
      ctx.beginPath(); ctx.moveTo(-rx - 7, 4); ctx.bezierCurveTo(-rx - 12, -ry * 1.42, rx + 12, -ry * 1.42, rx + 7, 4);
      if (h === 'bob') { ctx.quadraticCurveTo(rx + 12, 40, rx + 4, 52); ctx.quadraticCurveTo(rx - 14, 50, rx - 16, 8); } else ctx.quadraticCurveTo(rx - 4, 18, rx - 14, -4);
      ctx.bezierCurveTo(rx * 0.55, -ry * 0.36, -rx * 0.05, -ry * 0.62, -rx * 0.52, -ry * 0.36); // thick swept fringe
      ctx.quadraticCurveTo(-rx * 0.88, -ry * 0.14, -rx + 12, -2);
      if (h === 'bob') { ctx.quadraticCurveTo(-rx + 14, 50, -rx - 4, 52); ctx.quadraticCurveTo(-rx - 12, 40, -rx - 7, 4); } else ctx.quadraticCurveTo(-rx + 2, 18, -rx - 7, 4);
      ctx.closePath();
    };
    else if (h === 'slick') P = () => { // glossy helmet with a side part
      ctx.beginPath(); ctx.moveTo(-rx - 4, -2); ctx.bezierCurveTo(-rx - 12, -ry * 1.4, rx + 12, -ry * 1.4, rx + 4, -2);
      ctx.quadraticCurveTo(rx * 0.62, -ry * 0.4, -rx * 0.12, -ry * 0.52); ctx.quadraticCurveTo(-rx * 0.62, -ry * 0.5, -rx - 4, -2); ctx.closePath();
    };
    else if (h === 'spike') P = () => {
      ctx.beginPath(); ctx.moveTo(-rx - 2, -14); for (let k = 0; k <= 8; k++) { const a = Math.PI + k * Math.PI / 8, rr = k % 2 ? ry * 1.04 : ry * 1.32; ctx.lineTo(Math.cos(a) * rx * (k % 2 ? 1 : 1.06), -16 + Math.sin(a) * rr * 0.92); }
      ctx.lineTo(rx + 2, -14); ctx.quadraticCurveTo(0, -ry * 0.62, -rx - 2, -14); ctx.closePath();
    };
    if (o.back) { // back of the head: hair covers the crown down to the nape
      if (h === 'side') P = () => { ctx.beginPath(); ctx.moveTo(-rx - 3, -ry * 0.28); ctx.bezierCurveTo(-rx - 4, ry * 0.55, rx + 4, ry * 0.55, rx + 3, -ry * 0.28); ctx.bezierCurveTo(rx - 10, ry * 0.18, -rx + 10, ry * 0.18, -rx - 3, -ry * 0.28); ctx.closePath(); };
      else { const nape = h === 'bob' ? ry * 0.66 : h === 'slick' ? ry * 0.22 : ry * 0.34; P = () => { ctx.beginPath(); ctx.moveTo(-rx - 7, nape - 6); ctx.bezierCurveTo(-rx - 12, -ry * 1.42, rx + 12, -ry * 1.42, rx + 7, nape - 6); ctx.quadraticCurveTo(0, nape + ry * 0.22, -rx - 7, nape - 6); ctx.closePath(); }; }
    }
    const paint = (path, lw = LW - 1) => {
      inkUnder(ctx, path, side, lw);
      path(); const g = ctx.createRadialGradient(ls * rx * 0.3, -ry * 0.95, 6, 0, -ry * 0.4, rx * 1.35);
      g.addColorStop(0, shade(c, 0.22)); g.addColorStop(0.45, c); g.addColorStop(1, shade(c, -0.35)); ctx.fillStyle = g; ctx.fill();
      ctx.save(); path(); ctx.clip();
      // strands fanning from the crown, dark + a few light
      for (let k = -5; k <= 5; k++) {
        ctx.beginPath(); ctx.moveTo(k * rx * 0.05, -ry * 1.12); ctx.quadraticCurveTo(k * rx * 0.2, -ry * 0.8, k * rx * 0.22 - rx * 0.06, -ry * 0.18);
        ctx.lineWidth = k % 2 ? 2.4 : 1.6; ctx.strokeStyle = k % 3 === 0 ? `rgba(255,255,255,.18)` : 'rgba(20,12,24,.32)'; ctx.stroke();
      }
      // sharp highlight arc on the lit side + a glint dot
      const a0 = ls < 0 ? Math.PI * 1.13 : Math.PI * 1.55, a1 = ls < 0 ? Math.PI * 1.45 : Math.PI * 1.87;
      ctx.beginPath(); ctx.arc(0, -ry * 0.12, ry * 0.86, a0, a1); ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(255,255,255,.78)'; ctx.stroke();
      const ad = ls < 0 ? a1 + 0.12 : a0 - 0.12; ell(ctx, Math.cos(ad) * ry * 0.86, -ry * 0.12 + Math.sin(ad) * ry * 0.86, 3.4, 3.4); ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.fill();
      // shadow under the fringe edge
      ctx.lineWidth = 10; ctx.strokeStyle = 'rgba(20,12,24,.22)'; path(); ctx.translate(0, -6); ctx.stroke();
      ctx.restore();
      inkOver(ctx, path, lw);
    };
    ctx.save();
    if (P) paint(P);
    if (h === 'tuft') paint(() => { ctx.beginPath(); ctx.moveTo(-14, -ry * 1.02); ctx.bezierCurveTo(-30, -ry - 52, 6, -ry - 66, 4, -ry - 88); ctx.bezierCurveTo(26, -ry - 56, 24, -ry - 22, 14, -ry * 1.02); ctx.closePath(); });
    if (h === 'bun') paint(() => { ctx.beginPath(); ctx.ellipse(0, -ry * 1.18, 34, 28, 0, 0, Math.PI * 2); });
    if (h === 'side' && !o.back) for (const sd of [-1, 1]) paint(() => { // old man: tufts over the ears only
      ctx.beginPath(); ctx.moveTo(sd * (rx - 4), -ry * 0.6); ctx.bezierCurveTo(sd * (rx + 24), -ry * 0.42, sd * (rx + 18), ry * 0.12, sd * (rx + 2), ry * 0.3);
      ctx.quadraticCurveTo(sd * (rx - 20), ry * 0.05, sd * (rx - 16), -ry * 0.55); ctx.closePath();
    }, LW - 2);
    ctx.restore();
  }

  // ---------------------------------------------------------------- face
  const EXPR_BROWS = { neutral: [0, 0], smile: [-2, -2], laugh: [-6, -6], smirk: [0, 6], smug: [4, -4], calm: [0, 0], frown: [8, 8], worried: [-8, 10], angry: [10, 10], sneer: [10, -6], determined: [12, 12], shock: [-14, -14], scream: [-14, -14], panic: [-12, 12], cry: [-8, 12], dizzy: [0, 0], sleepy: [4, 4], yawn: [-4, -4], talk: [0, 0] };
  const LIDS = { neutral: 0.24, talk: 0.24, smirk: 0.4, smug: 0.52, frown: 0.3, angry: 0.34, determined: 0.3, worried: 0.18, cry: 0.2 };

  function face(ctx, o, t, seed) {
    const ex = o.expr || 'neutral', es = o.eyeScale || 1, jaw = o.jaw || 1, lk = clamp(o.look || 0, -1, 1) * 9, lky = (o.lookY || 0) * 6;
    const blink = ((t + seed * 1.37) % 4.3) < 0.11 && !['laugh', 'shock', 'scream', 'sleepy', 'calm', 'smug', 'dizzy', 'cry', 'panic'].includes(ex);
    const ey = 0, ex0 = 33;
    ctx.lineCap = 'round';
    for (const sd of [-1, 1]) {
      const x = sd * ex0 + lk, y = ey + lky;
      ctx.save(); ctx.translate(x, y);
      if (blink || ex === 'calm' || ex === 'laugh' || ex === 'sleepy') { // closed / happy arcs
        ctx.beginPath(); if (ex === 'laugh' || ex === 'calm') ctx.arc(0, 5, 10, Math.PI * 1.1, Math.PI * 1.9); else { ctx.moveTo(-10, 1); ctx.quadraticCurveTo(0, 4, 10, 1); }
        ctx.lineWidth = 5; ctx.strokeStyle = OUT; ctx.stroke();
      } else if (ex === 'shock' || ex === 'scream' || ex === 'panic') { // big round whites, tiny pupils
        ell(ctx, 0, 0, 14 * es, 16 * es); fs(ctx, '#fff', OUT, 4); ell(ctx, lk * 0.2, 1, 3.8, 4.2); ctx.fillStyle = OUT; ctx.fill();
      } else if (ex === 'dizzy') {
        ctx.beginPath(); for (let k = 0; k < 24; k++) { const a = k * 0.55 + t * 8 * sd, rr = k * 0.42; ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } ctx.lineWidth = 3; ctx.strokeStyle = OUT; ctx.stroke();
      } else { // the signature dot eye under a heavy upper lid
        const w = 7.5 * es, hh = 11.5 * es, lid = (ex === 'sneer' ? (sd > 0 ? 0.5 : 0.2) : LIDS[ex]) || 0;
        const kk = ex === 'angry' || ex === 'determined' || ex === 'sneer' ? -sd * 0.28 : ex === 'worried' || ex === 'cry' ? sd * 0.28 : 0; // lid tilt
        const ly = -hh + lid * 2 * hh;
        ctx.save(); ctx.beginPath(); ctx.moveTo(-20, ly - 20 * kk); ctx.lineTo(20, ly + 20 * kk); ctx.lineTo(20, 30); ctx.lineTo(-20, 30); ctx.closePath(); ctx.clip();
        ell(ctx, 0, 0, w, hh); ctx.fillStyle = OUT; ctx.fill();
        if (lid < 0.3) { ell(ctx, -2.2, -4, 2, 2.4); ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.fill(); }
        ctx.restore();
        if (lid > 0) { ctx.beginPath(); ctx.moveTo(-w - 4, ly - (w + 4) * kk + 1); ctx.quadraticCurveTo(0, ly - 2.5, w + 4, ly + (w + 4) * kk + 1); ctx.lineWidth = 4.5; ctx.strokeStyle = OUT; ctx.stroke(); }
      }
      if (ex === 'cry') { const q = (t * 2 + sd) % 1; ctx.beginPath(); ctx.moveTo(0, 10); ctx.quadraticCurveTo(sd * 8, 26 + q * 14, sd * 3, 44); ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(110,180,255,.9)'; ctx.stroke(); }
      ctx.restore();
      // brows: thick capsules, slightly arched
      const [bl, br] = EXPR_BROWS[ex] || [0, 0], tl = sd < 0 ? bl : br, d = (sd < 0 ? tl : -tl) * 0.45;
      if (!o.shades) { const by = y - 30 + (tl > 0 ? 2 : 0); ctx.beginPath(); ctx.moveTo(x - 13, by - d); ctx.quadraticCurveTo(x, by - 4, x + 13, by + d); ctx.lineWidth = 8.5; ctx.strokeStyle = OUT; ctx.stroke(); }
    }
    if (o.glasses) for (const sd of [-1, 1]) { ell(ctx, sd * ex0 + lk, ey, 19, 17); fs(ctx, 'rgba(255,255,255,.15)', OUT, 4); }
    if (o.shades) { // aviators with a sunset reflection
      for (const sd of [-1, 1]) {
        const cx = sd * ex0 + lk; ctx.beginPath(); ctx.moveTo(cx - 22, ey - 12); ctx.lineTo(cx + 22, ey - 12); ctx.quadraticCurveTo(cx + 22, ey + 18, cx, ey + 16); ctx.quadraticCurveTo(cx - 22, ey + 18, cx - 22, ey - 12); ctx.closePath();
        const g = ctx.createLinearGradient(0, ey - 12, 0, ey + 16); g.addColorStop(0, '#2d4a7a'); g.addColorStop(0.45, '#8fb4d8'); g.addColorStop(0.55, '#e0a060'); g.addColorStop(1, '#5a3a40'); fs(ctx, g, OUT, 3.5);
        line(ctx, cx - 14, ey - 6, cx - 6, ey + 6, 'rgba(255,255,255,.6)', 3);
      }
      line(ctx, -ex0 + 22 + lk, ey - 8, ex0 - 22 + lk, ey - 8, OUT, 4);
    }
    if (o.stubble) { ctx.fillStyle = 'rgba(43,34,51,.5)'; for (let k = 0; k < 46; k++) { const u = (k * 0.618034) % 1, v = (k * 0.414214) % 1, a = Math.PI * (0.1 + 0.8 * u), rr = 48 + v * 36; const sx = Math.cos(a) * rr * 1.02, sy = 16 + Math.sin(a) * rr * 0.6; if (Math.abs(sx) < 22 && sy < 52) continue; ell(ctx, sx, sy, 1.9, 1.9); ctx.fill(); } }
    // mouth
    const my = 44, talkOpen = o.talk ? Math.abs(Math.sin(t * 14 + seed)) : 0;
    ctx.lineWidth = 4.5; ctx.strokeStyle = OUT; ctx.beginPath();
    const openD = (w, h) => { ctx.beginPath(); ctx.moveTo(-w, my - 4); ctx.quadraticCurveTo(0, my - 7, w, my - 4); ctx.quadraticCurveTo(w, my + h, 0, my + h); ctx.quadraticCurveTo(-w, my + h, -w, my - 4); ctx.closePath(); fs(ctx, '#4a1824', OUT, 4); ctx.save(); ctx.clip(); ctx.fillStyle = '#fff'; ctx.fillRect(-w, my - 8, w * 2, Math.min(10, h * 0.32) + 4); ell(ctx, 0, my + h * 0.8, w * 0.55, h * 0.24); ctx.fillStyle = '#d95a70'; ctx.fill(); ctx.restore(); };
    switch (ex) {
      case 'laugh': openD(24 * Math.sqrt(jaw), 26 * jaw); break;
      case 'scream': openD(20 * Math.sqrt(jaw), 34 * jaw); break;
      case 'shock': ell(ctx, 0, my + 6, 9 * Math.sqrt(jaw), 12 * jaw); fs(ctx, '#4a1824', OUT, 4); break;
      case 'smile': case 'calm': ctx.moveTo(-18, my - 4); ctx.quadraticCurveTo(2, my + 14, 20, my - 8); ctx.stroke(); break;
      case 'smirk': case 'smug': ctx.moveTo(-14, my + 2); ctx.quadraticCurveTo(6, my + 9, 20, my - 6); ctx.stroke(); line(ctx, 19, my - 7, 23, my - 9, OUT, 3.5); break;
      case 'frown': case 'cry': ctx.arc(0, my + 14, 15, Math.PI * 1.2, Math.PI * 1.8); ctx.stroke(); break;
      case 'worried': case 'panic': ctx.moveTo(-16, my + 4); for (let k = 1; k <= 6; k++) ctx.lineTo(-16 + k * 5.4, my + 4 + (k % 2 ? -4 : 4)); ctx.stroke(); break;
      case 'angry': case 'determined': ctx.roundRect(-18, my - 4, 36, 12, 4); fs(ctx, '#fff', OUT, 4); line(ctx, -6, my - 4, -6, my + 8, OUT, 2.5); line(ctx, 6, my - 4, 6, my + 8, OUT, 2.5); break;
      case 'sneer': ctx.moveTo(-14, my + 4); ctx.lineTo(16, my - 4); ctx.stroke(); break;
      case 'yawn': ell(ctx, 0, my + 6, 14, 18); fs(ctx, '#4a1824', OUT, 4); break;
      default: if (talkOpen > 0.3) openD(12, 8 + talkOpen * 10); else { ctx.moveTo(-10, my + 2); ctx.quadraticCurveTo(0, my + 4, 10, my + 1); ctx.stroke(); }
    }
    if (o.mustache) { ctx.beginPath(); ctx.moveTo(0, my - 12); ctx.bezierCurveTo(-18, my - 22, -40, my - 6, -42, my + 4); ctx.bezierCurveTo(-26, my, -10, my - 4, 0, my - 6); ctx.bezierCurveTo(10, my - 4, 26, my, 42, my + 4); ctx.bezierCurveTo(40, my - 6, 18, my - 22, 0, my - 12);
      const mc = o.mustacheColor || '#3a3038', g = ctx.createLinearGradient(0, my - 20, 0, my + 4); g.addColorStop(0, shade(mc, 0.25)); g.addColorStop(1, mc); fs(ctx, g, OUT, 3); }
    if (o.beard) { ctx.beginPath(); ctx.moveTo(-60, 20); ctx.quadraticCurveTo(-58, 96, 0, 104); ctx.quadraticCurveTo(58, 96, 60, 20); ctx.quadraticCurveTo(30, 62, 0, 60); ctx.quadraticCurveTo(-30, 62, -60, 20); ctx.closePath(); fs(ctx, o.beardColor || '#5a4636', OUT, 4); }
    if (o.flush) { for (const sd of [-1, 1]) { ell(ctx, sd * 56, 24, 16, 8); ctx.fillStyle = `rgba(240,90,110,${0.45 * o.flush})`; ctx.fill(); } }
  }

  // Indonesian / extra hats for the bean rig (wrap D.hat; coordinates as in draw.js, head r≈84)
  const baseHat = D.hat;
  D.hat = function (ctx, hat, t) {
    if (hat === 'peci') { // black songkok
      ctx.beginPath(); ctx.moveTo(-86, -44); ctx.lineTo(-80, -104); ctx.quadraticCurveTo(0, -116, 80, -104); ctx.lineTo(86, -44); ctx.quadraticCurveTo(0, -56, -86, -44); ctx.closePath();
      const g = ctx.createLinearGradient(-86, 0, 86, 0); g.addColorStop(0, '#3a3644'); g.addColorStop(0.3, '#2a2632'); g.addColorStop(1, '#16141c'); fs(ctx, g, OUT, 5);
      ctx.beginPath(); ctx.moveTo(-58, -96); ctx.quadraticCurveTo(-30, -104, 0, -105); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(255,255,255,.45)'; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-72, -60); ctx.quadraticCurveTo(0, -70, 72, -60); ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(255,255,255,.12)'; ctx.stroke();
    } else if (hat === 'caping') { // farmer's conical hat, woven
      ctx.beginPath(); ctx.moveTo(-140, -44); ctx.lineTo(0, -132); ctx.lineTo(140, -44); ctx.quadraticCurveTo(0, -24, -140, -44); ctx.closePath();
      const g = ctx.createLinearGradient(-140, 0, 140, 0); g.addColorStop(0, '#ecd29a'); g.addColorStop(0.5, '#d8b878'); g.addColorStop(1, '#a8884e'); fs(ctx, g, null);
      ctx.save(); ctx.clip(); ctx.lineWidth = 1.6; ctx.strokeStyle = 'rgba(90,60,20,.35)'; for (let k = -6; k <= 6; k++) { ctx.beginPath(); ctx.moveTo(0, -132); ctx.lineTo(k * 24, -30); ctx.stroke(); } ctx.restore();
      ctx.beginPath(); ctx.moveTo(-140, -44); ctx.lineTo(0, -132); ctx.lineTo(140, -44); ctx.quadraticCurveTo(0, -24, -140, -44); ctx.closePath(); fs(ctx, null, OUT, 5);
    } else if (hat === 'udeng') { // Balinese headcloth: a band around the head with a folded peak at the front-top
      const uc = D._hatCol || '#f2f0ea', ug = ctx.createLinearGradient(-90, -110, 90, -40); ug.addColorStop(0, shade(uc, 0.1)); ug.addColorStop(1, shade(uc, -0.22));
      ctx.beginPath(); ctx.moveTo(-86, -42); ctx.quadraticCurveTo(-90, -96, -40, -104); ctx.quadraticCurveTo(0, -110, 40, -104); ctx.quadraticCurveTo(90, -96, 86, -42); ctx.quadraticCurveTo(0, -62, -86, -42); ctx.closePath(); fs(ctx, ug, OUT, 5);
      ctx.beginPath(); ctx.moveTo(-14, -98); ctx.lineTo(0, -138); ctx.lineTo(16, -98); ctx.closePath(); fs(ctx, ug, OUT, 4); // the peak (ujung udeng)
      ctx.lineWidth = 2.5; ctx.strokeStyle = 'rgba(43,34,51,.35)'; for (const y of [-70, -84]) { ctx.beginPath(); ctx.moveTo(-80, y + 6); ctx.quadraticCurveTo(0, y - 14, 80, y + 6); ctx.stroke(); }
    } else if (hat === 'kerudung') { // headscarf wrapping the head
      ctx.beginPath(); ctx.moveTo(-96, 60); ctx.bezierCurveTo(-120, -130, 120, -130, 96, 60); ctx.quadraticCurveTo(70, -30, 0, -46); ctx.quadraticCurveTo(-70, -30, -96, 60); ctx.closePath();
      { const kc = D._hatCol || '#5a8a6a', kg = ctx.createLinearGradient(-110, -100, 110, 60); kg.addColorStop(0, shade(kc, 0.15)); kg.addColorStop(0.5, kc); kg.addColorStop(1, shade(kc, -0.25)); fs(ctx, kg, OUT, 5); }
      ctx.beginPath(); ctx.moveTo(-60, -84); ctx.quadraticCurveTo(-20, -104, 30, -100); ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.stroke();
    } else baseHat(ctx, hat, t);
  };

  // ---------------------------------------------------------------- figure
  D.bean = function (ctx, o) {
    if (root.ANIM) o = root.ANIM.apply(o);   // animation bank (src/anim.js): o.anim / auto idle variety
    if (D.beat) o = root.ENG.hypePose(o, D.beat, true);
    const t = o.t || 0, s = o.s || 1, seed = o.seed || 0;
    ctx.save(); ctx.translate(o.x, o.y); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    const LT = D.light, sideW = LT ? Math.sign(LT.dx || 1) : 1, side = sideW * (o.flip ? -1 : 1); // side = shadow side (+1 right)
    const jump = (o.jump || 0) / s, shK = 1 / (1 + jump / 260);
    if (o.shadow !== false) {
      const sg = ctx.createRadialGradient(0, 2, 4, 0, 2, 96 * shK), a = (LT ? LT.alpha ?? 0.3 : 0.26) * shK, tn = LT ? LT.tint || '20,30,70' : '20,15,40';
      sg.addColorStop(0, `rgba(${tn},${a})`); sg.addColorStop(0.7, `rgba(${tn},${a * 0.7})`); sg.addColorStop(1, `rgba(${tn},0)`);
      ctx.save(); ctx.scale(1, 0.17); ctx.fillStyle = sg; ell(ctx, 0, 12, 96 * shK, 96 * shK); ctx.fill(); ctx.restore();
    }
    ctx.translate(0, -jump); if (o.lean) ctx.rotate(o.lean); if (o.flip) ctx.scale(-1, 1);
    const sq = o.squash || 1; if (sq !== 1) ctx.scale(1 / Math.sqrt(sq), sq);
    if (o.shake) ctx.translate(noise1(t * 31 + seed) * o.shake * 12, noise1(t * 29 + seed + 50) * o.shake * 8);
    // legs: long thin noodles with a soft knee bend, tiny feet. Rig v3.2 (animation bank, 2026-12-04): o.hip drops the
    // whole upper body (sit / squat / kneel) while the feet stay planted; footL/footR = [dx, dy] move a foot (dy < 0 = up),
    // kneeL/kneeR = [dx, dy] push that knee away from the hip–foot midpoint (two-segment leg); walkSpeed / stride / lift
    // tune the walk cycle. L / R = screen left / right (same as armL / armR).
    const hip = o.hip || 0, ph = t * 9 * (o.walkSpeed || 1) + seed, sw = o.walk ? Math.sin(ph) * 36 * (o.stride ?? 1) : 0;
    if (!o.noLegs) for (const [lx, d] of [[-32, 1], [32, -1]]) {
      const k = d > 0 ? 'L' : 'R', fo = o['foot' + k] || null, ko = o['knee' + k] || null;
      const fx = lx * 1.3 + sw * d + (fo ? fo[0] : 0), fy = (o.walk ? -Math.max(0, Math.sin(ph * (d > 0 ? 1 : -1))) * 16 * (o.lift ?? 1) : 0) + (fo ? fo[1] : 0);
      const hx = lx, hy = BODY.bot - 4 + hip;
      if (ko || hip > 4) {
        const kx = (hx + fx) / 2 + (ko ? ko[0] : Math.sign(lx) * hip * 0.42), ky = (hy + fy - 4) / 2 + (ko ? ko[1] : -hip * 0.12);
        ctx.beginPath(); ctx.moveTo(hx, hy); ctx.quadraticCurveTo(hx + (kx - hx) * 0.9, hy + (ky - hy) * 1.1, kx, ky); ctx.quadraticCurveTo(kx + (fx - kx) * 0.1, ky + (fy - 4 - ky) * 0.6, fx, fy - 4);
        ctx.strokeStyle = OUT; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke();
      } else noodle(ctx, hx, hy, fx, fy - 4, d * (o.walk ? 0.6 : 0.18), 9);
      if (o.feet !== false) { ctx.beginPath(); ctx.ellipse(fx + 6, fy - 3, 13, 6, 0, 0, Math.PI * 2); ctx.fillStyle = o.shoe || OUT; ctx.fill(); }
    }
    const bob = o.walk ? -Math.abs(Math.sin(ph)) * 10 * (o.lift ?? 1) : Math.sin(t * 2.2 + seed) * 2.5, jig = o.laugh ? Math.sin(t * 38 + seed) * 3 : 0;
    ctx.translate(jig, bob + hip);
    // back arm, body, front arm — arms hang from the shoulder line and reach the hem
    const wT = BODY.wT * (o.wide ? 1.14 : 1);
    // things held in a hand: 'note' (banknote), 'half' (left half of a cut note), 'halfR', 'scissors', 'ember' (bucket), 'paper'
    const held = (ctx, k, hx, hy, sd, o) => {
      ctx.save(); ctx.translate(hx, hy); ctx.lineJoin = 'round';
      const note = (w, cut) => { ctx.rotate(sd * -0.25); ctx.beginPath(); if (cut) { ctx.moveTo(-w / 2, -32); ctx.lineTo(w / 2 - 4, -32); for (let i = 0; i <= 6; i++) ctx.lineTo(w / 2 + (i % 2 ? 5 : -4), -32 + i * 64 / 6); ctx.lineTo(-w / 2, 32); ctx.closePath(); } else ctx.rect(-w / 2, -32, w, 64);
        ctx.fillStyle = o.noteCol || '#c8a86a'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = OUT; ctx.stroke(); ctx.strokeStyle = 'rgba(70,50,20,.55)'; ctx.lineWidth = 3; ctx.strokeRect(-w / 2 + 9, -23, w - (cut ? 14 : 18), 46);
        ctx.fillStyle = 'rgba(70,50,20,.75)'; ctx.font = '900 30px Arial'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(o.noteVal || '10', cut ? -6 : 0, 2); };
      if (k === 'note') note(120, false);
      else if (k === 'half') { ctx.translate(sd * 18, 0); note(64, true); }
      else if (k === 'halfR') { ctx.translate(sd * 18, 0); ctx.scale(-1, 1); note(64, true); }
      else if (k === 'scissors') { ctx.rotate(sd * 0.6); const op = 0.25 + Math.abs(Math.sin((o.t || 0) * 9)) * 0.25 * (o.snip ? 1 : 0);
        for (const r of [op, -op]) { ctx.save(); ctx.rotate(r); ctx.beginPath(); ctx.moveTo(-9, 0); ctx.lineTo(9, 0); ctx.lineTo(3, -100); ctx.closePath(); ctx.fillStyle = '#7a828c'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = OUT; ctx.stroke(); ctx.fillStyle = '#d8dee6'; ctx.fillRect(-2, -80, 4, 70); ctx.restore(); }
        for (const dx of [-15, 15]) { ctx.beginPath(); ctx.ellipse(dx, 22, 14, 17, 0, 0, Math.PI * 2); ctx.lineWidth = 12; ctx.strokeStyle = OUT; ctx.stroke(); ctx.lineWidth = 6; ctx.strokeStyle = '#e8323a'; ctx.stroke(); } }
      else if (k === 'ember') { ctx.beginPath(); ctx.moveTo(-34, 6); ctx.lineTo(34, 6); ctx.lineTo(26, 70); ctx.lineTo(-26, 70); ctx.closePath(); ctx.fillStyle = o.emberCol || '#2a8ae8'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = OUT; ctx.stroke();
        ctx.beginPath(); ctx.ellipse(0, 6, 34, 8, 0, 0, Math.PI * 2); ctx.fillStyle = '#1a3a5a'; ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(0, 6, 30, Math.PI, 0); ctx.lineWidth = 4; ctx.stroke(); }
      else if (k === 'hp') { ctx.rotate(sd * -0.2); ctx.fillStyle = '#1a1a20'; ctx.beginPath(); ctx.roundRect(-24, -46, 48, 88, 9); ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = OUT; ctx.stroke(); const gg = ctx.createLinearGradient(0, -40, 0, 36); gg.addColorStop(0, o.hpCol || '#6ab8f2'); gg.addColorStop(1, '#2a6ab8'); ctx.fillStyle = gg; ctx.fillRect(-19, -39, 38, 72); }
      else if (k === 'paper') { ctx.rotate(sd * -0.15); ctx.fillStyle = '#f4f0e4'; ctx.fillRect(-40, -54, 80, 108); ctx.lineWidth = 5; ctx.strokeStyle = OUT; ctx.strokeRect(-40, -54, 80, 108); ctx.fillStyle = 'rgba(40,40,50,.5)'; for (let i = 0; i < 6; i++) ctx.fillRect(-28, -38 + i * 15, i % 3 === 2 ? 34 : 56, 5); }
      else if (k === 'sikat') { ctx.rotate(sd * -0.5); ctx.fillStyle = o.sikatCol || '#2a8ae8'; ctx.beginPath(); ctx.roundRect(-7, -10, 14, 110, 7); ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = OUT; ctx.stroke(); // toothbrush (bristles up) with a blob of striped paste
        ctx.fillStyle = '#f4f4f0'; ctx.fillRect(-9, -46, 18, 36); ctx.strokeRect(-9, -46, 18, 36); for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-6 + i * 4, -46); ctx.lineTo(-6 + i * 4, -12); ctx.lineWidth = 1.5; ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.stroke(); }
        if (o.paste !== false) { ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.ellipse(-16, -46, 16, 9, 0, 0, Math.PI * 2); ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = OUT; ctx.stroke(); ctx.strokeStyle = '#5ab8f2'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-28, -46); ctx.lineTo(-4, -46); ctx.stroke(); } }
      else if (k === 'botol') { ctx.rotate(sd * -0.15); ctx.fillStyle = 'rgba(170,215,245,.92)'; ctx.beginPath(); ctx.moveTo(-22, 50); ctx.lineTo(-22, -30); ctx.quadraticCurveTo(-22, -50, -9, -58); ctx.lineTo(-9, -70); ctx.lineTo(9, -70); ctx.lineTo(9, -58); ctx.quadraticCurveTo(22, -50, 22, -30); ctx.lineTo(22, 50); ctx.closePath(); ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = OUT; ctx.stroke(); // water bottle
        ctx.fillStyle = o.botolCap || '#2a6ae8'; ctx.fillRect(-11, -82, 22, 13); ctx.strokeRect(-11, -82, 22, 13); ctx.fillStyle = '#f4f8ff'; ctx.fillRect(-22, -8, 44, 28); ctx.strokeRect(-22, -8, 44, 28); ctx.fillStyle = '#1a5ac8'; ctx.font = '900 13px Arial'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(o.botolText || 'AIR', 0, 7); }
      else if (k === 'sign') { // hand-written paper placard held in front of the chest with both hands; o.signText ('|' = line break), o.signUp lifts it
        const lines = String(o.signText || 'OM TELOLET OM').split('|'), w = 300, h = 70 + lines.length * 62; ctx.translate(-hx, -hy + BODY.top + 125 - (o.signUp || 0)); ctx.rotate(Math.sin((o.t || 0) * 6 + sd) * 0.04 - 0.03);
        ctx.fillStyle = o.signCol || '#fbf8ee'; ctx.beginPath(); ctx.moveTo(-w / 2, -h / 2); ctx.lineTo(w / 2, -h / 2 + 5); ctx.lineTo(w / 2 - 4, h / 2); ctx.lineTo(-w / 2 + 3, h / 2 - 4); ctx.closePath(); ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = OUT; ctx.stroke();
        ctx.fillStyle = o.signInk || '#1a2a8a'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; lines.forEach((ln, i) => { let sz = 58; ctx.font = `900 ${sz}px "Comic Sans MS", "Chalkboard", Arial`; while (ctx.measureText(ln).width > w - 30 && sz > 26) { sz -= 2; ctx.font = `900 ${sz}px "Comic Sans MS", "Chalkboard", Arial`; } ctx.fillText(ln, 0, -h / 2 + 66 + i * 62 - (lines.length - 1) * 0); });
        for (const sx of [-1, 1]) { ell(ctx, sx * (w / 2 - 6), 8, 15, 16); ctx.fillStyle = OUT; ctx.fill(); } }
      ctx.restore();
    };
    // elbowL / elbowR (rad): forearm angle relative to the upper arm (0 / unset = the classic one-curve noodle arm).
    // Same convention as the arm angle: forearm angle a + e, measured from straight down, + = outward/up.
    const arm = (sd, a) => {
      const sx = sd * (wT - 6), sy = BODY.top + 48, L = 158, e = sd === 1 ? o.elbowR : o.elbowL;
      let hx, hy;
      if (e) { const rr = (sd === 1 ? o.reachR : o.reachL) || 1, L1 = 82 * rr, L2 = 80 * rr, ex = sx + sd * Math.sin(a) * L1, ey = sy + Math.cos(a) * L1; hx = ex + sd * Math.sin(a + e) * L2; hy = ey + Math.cos(a + e) * L2;
        ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo((sx + ex) / 2 - sd * 4, (sy + ey) / 2 + 3, ex, ey); ctx.quadraticCurveTo((ex + hx) / 2, (ey + hy) / 2, hx, hy);
        ctx.strokeStyle = OUT; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(); }
      else { hx = sx + sd * Math.sin(a) * L; hy = sy + Math.cos(a) * L; noodle(ctx, sx, sy, hx, hy, -sd * 0.45, 9); }
      ell(ctx, hx, hy, 9, 9.5); ctx.fillStyle = OUT; ctx.fill();
      if (o.point === sd) { const pa = a + ((sd === 1 ? o.elbowR : o.elbowL) || 0), fx = hx + sd * Math.sin(pa) * 22, fy = hy + Math.cos(pa) * 22; line(ctx, hx, hy, fx, fy, OUT, 5.5); }
      { const hk = sd === 1 ? o.hold : o.holdL; if (hk) held(ctx, hk, hx, hy, sd, o); }
      if (o.staff && sd === 1) { const sa = o.staffAngle ?? 0.1, L2 = -hy / Math.cos(sa) + 146; ctx.save(); ctx.translate(hx, hy); ctx.rotate(sa); ctx.beginPath(); ctx.moveTo(0, -150); ctx.lineTo(0, L2 - 150); ctx.lineWidth = 15; ctx.strokeStyle = OUT; ctx.stroke(); ctx.lineWidth = 8; ctx.strokeStyle = o.staffColor || '#8a5a2a'; ctx.stroke(); ell(ctx, 0, -158, 16, 16); fs(ctx, '#c9a24a', OUT, 4); if (o.staffGlow) { const gg = ctx.createRadialGradient(0, L2 - 150, 2, 0, L2 - 150, 70); gg.addColorStop(0, `rgba(255,240,170,${0.9 * o.staffGlow})`); gg.addColorStop(1, 'rgba(255,220,120,0)'); ctx.fillStyle = gg; ctx.fillRect(-70, L2 - 220, 140, 140); } ctx.restore(); }
      return [hx, hy];
    };
    const aL = o.armL ?? 0.4, aR = o.armR ?? 0.4;
    const bL = !o.frontL && (o.behindL ?? aL > 2.2), bR = !o.frontR && (o.behindR ?? aR > 2.2);   // behindL / behindR: arm behind the body (default: arm raised past 2.2 rad)
    if (bL) arm(-1, aL);
    if (bR) arm(1, aR);
    drawBody(ctx, o, side);
    if (!bL && !o.frontL) arm(-1, aL);
    if (!bR && !o.frontR) arm(1, aR);
    // head straight on the body (headX / headY nudge it: nod, peek, recoil)
    ctx.save(); ctx.translate(o.headX || 0, HEAD.cy + (o.headY || 0));
    ctx.rotate((o.tilt || 0) + (o.laugh ? -0.06 + Math.sin(t * 19 + seed) * 0.05 : 0));
    const hs = o.headScale || 1; if (hs !== 1) { ctx.translate(0, 90); ctx.scale(hs, hs); ctx.translate(0, -90); }
    const { rx, ry } = HEAD, ls = -side;
    const headPath = () => { // egg: squarish crown, narrower chin
      ctx.beginPath(); ctx.moveTo(0, -ry);
      ctx.bezierCurveTo(rx * 0.62, -ry, rx, -ry * 0.68, rx, -ry * 0.1);
      ctx.bezierCurveTo(rx, ry * 0.48, rx * 0.6, ry * 0.92, 0, ry * 0.92);
      ctx.bezierCurveTo(-rx * 0.6, ry * 0.92, -rx, ry * 0.48, -rx, -ry * 0.1);
      ctx.bezierCurveTo(-rx, -ry * 0.68, -rx * 0.62, -ry, 0, -ry); ctx.closePath();
    };
    inkUnder(ctx, headPath, side);
    headPath();
    const sk = o.skin || '#ffffff', hg = ctx.createRadialGradient(ls * 30, -ry * 0.42, 6, ls * 8, -ry * 0.1, rx * 1.32);
    hg.addColorStop(0, sk); hg.addColorStop(0.5, shade(sk, -0.03)); hg.addColorStop(0.76, shade(sk, -0.11)); hg.addColorStop(1, LT && LT.shade ? LT.shade : shade(sk, -0.27));
    ctx.fillStyle = hg; ctx.fill();
    ctx.save(); headPath(); ctx.clip();
    const cg = ctx.createLinearGradient(0, ry * 0.3, 0, ry * 0.95); cg.addColorStop(0, 'rgba(60,60,110,0)'); cg.addColorStop(1, 'rgba(60,60,110,.14)'); ctx.fillStyle = cg; ctx.fillRect(-rx, ry * 0.3, rx * 2, ry); // chin falloff
    ctx.translate(ls * rx * 0.32, -ry * 0.66); ctx.rotate(ls * -0.45); ell(ctx, 0, 0, rx * 0.3, ry * 0.085); ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.fill(); // gloss
    ctx.restore();
    rim(ctx, headPath, side, 9, 'rgba(215,228,255,A)', rx, 0.55); // cool back-light rim
    if (o.flush) { headPath(); ctx.fillStyle = `rgba(200,50,90,${0.18 * o.flush})`; ctx.fill(); }
    inkOver(ctx, headPath);
    if (!o.back) { ctx.save(); ctx.translate(0, 6); ctx.scale(1.22, 1.22); face(ctx, o, t, seed); ctx.restore(); } // reference faces are bold: big brows, wide-set eyes
    hairShape(ctx, o, t, side);
    if (o.back && o.hat === 'kerudung') { // headscarf from behind: covers the whole head and drapes onto the shoulders
      const kc = o.hatColor || '#5a8a6a', P2 = () => { ctx.beginPath(); ctx.moveTo(0, -ry - 10); ctx.bezierCurveTo(rx * 0.7, -ry - 10, rx + 12, -ry * 0.6, rx + 10, ry * 0.2); ctx.bezierCurveTo(rx + 22, ry * 0.8, rx + 18, ry * 1.12, rx * 0.5, ry * 1.2); ctx.quadraticCurveTo(0, ry * 1.3, -rx * 0.5, ry * 1.2); ctx.bezierCurveTo(-rx - 18, ry * 1.12, -rx - 22, ry * 0.8, -rx - 10, ry * 0.2); ctx.bezierCurveTo(-rx - 12, -ry * 0.6, -rx * 0.7, -ry - 10, 0, -ry - 10); ctx.closePath(); };
      inkUnder(ctx, P2, side); P2(); const kg = ctx.createRadialGradient(ls * rx * 0.3, -ry * 0.5, 10, 0, 0, rx * 1.5); kg.addColorStop(0, shade(kc, 0.18)); kg.addColorStop(0.55, kc); kg.addColorStop(1, shade(kc, -0.3)); ctx.fillStyle = kg; ctx.fill();
      ctx.save(); P2(); ctx.clip(); ctx.lineWidth = 2.5; ctx.strokeStyle = 'rgba(30,20,40,.18)'; for (const x of [-40, 0, 40]) { ctx.beginPath(); ctx.moveTo(x * 0.5, -ry * 0.2); ctx.quadraticCurveTo(x, ry * 0.6, x * 1.3, ry * 1.25); ctx.stroke(); } ctx.restore();
      inkOver(ctx, P2);
    } else if (o.hat) { ctx.save(); ctx.translate(0, -14); ctx.scale(rx / 84, ry / 82); D._hatCol = o.hatColor; D.hat(ctx, o.hat, t); D._hatCol = null; ctx.restore(); }
    if (o.phones) { // DJ headphones: band over the head + two ear cups
      ctx.beginPath(); ctx.arc(0, -6, rx + 8, Math.PI * 1.08, Math.PI * 1.92); ctx.lineWidth = 16; ctx.strokeStyle = OUT; ctx.stroke(); ctx.lineWidth = 9; ctx.strokeStyle = o.phonesCol || '#e8323a'; ctx.stroke();
      for (const sd of [-1, 1]) { ell(ctx, sd * (rx + 4), 0, 20, 30); fs(ctx, o.phonesCol || '#e8323a', OUT, 5); ell(ctx, sd * (rx + 4), 0, 9, 16); ctx.fillStyle = '#1a1a22'; ctx.fill(); } }
    if (o.sweat) { const q = (t * 1.2) % 1; ctx.beginPath(); ctx.moveTo(rx * 0.8, -30 + q * 40 - 14); ctx.quadraticCurveTo(rx * 0.8 + 11, -30 + q * 40 + 8, rx * 0.8, -30 + q * 40 + 12); ctx.quadraticCurveTo(rx * 0.8 - 11, -30 + q * 40 + 8, rx * 0.8, -30 + q * 40 - 14); fs(ctx, `rgba(150,210,255,${0.9 * o.sweat})`, OUT, 3); }
    if (o.fume) for (const sd of [-1, 1]) for (let k = 0; k < 3; k++) { const q = (t * 1.6 + k / 3) % 1; ell(ctx, sd * (rx + 10 + q * 40), -10 - q * 90, 10 + q * 18, 9 + q * 16); fs(ctx, `rgba(245,245,250,${(1 - q) * 0.9 * o.fume})`, `rgba(43,34,51,${(1 - q) * 0.8 * o.fume})`, 3); }
    ctx.restore();
    if (o.frontL) arm(-1, aL);            // frontL / frontR: that hand goes over the face (facepalm, phone call, shush, eating)
    if (o.frontR) arm(1, aR);
    ctx.restore();
  };

  root.ENG.focusK = { face: 515, bust: 415, body: 310 }; // framing offsets for this rig's proportions
  D.charV2 = D2;
  D.char = D.bean;            // stories that load this pack get the new rig everywhere
  D.beanFace = face;
})(typeof window !== 'undefined' ? window : globalThis);
