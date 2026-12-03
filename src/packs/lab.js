/* =========================================================================
 * packs/lab.js — 1920s–40s science lab pack (Fleming / penicillin)
 *   L.lab        tiled lab wall, window over rooftops, shelves, bench;
 *                o.mess 0..1 piles of dishes/books/papers, o.floor, o.night
 *   L.dish       Petri dish (top view): agar, golden colonies, mould blob with
 *                a clear halo (o.mould {x,y,r} in dish units, o.halo 0..1)
 *   L.stack      stack of dishes          L.microscope   brass microscope
 *   L.bug        cartoon bacterium (Staph): expr smug|happy|laugh|shock|scared|dead
 *   L.mould      mould "hero": fuzzy teal blob with a red cape
 *   L.beach      holiday beach backdrop   L.bin         rubbish bin
 *   L.oxford     Oxford lab: gothic windows, flasks, bubbling glassware
 *   L.factory    steel vats, pipes, conveyor of bottles (o.t moves it)
 *   L.bottle     penicillin vial (o.glow)  L.medal       Nobel medal + ribbon
 *   L.flies      buzzing flies             L.stink       rising stink lines
 *   L.paper      journal page
 * Story space 1080 x 1920.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, lerp, ease, rnd, noise1 } = root.ENG;
  const D = root.D, INK = D.INK, { ell, poly, fs, line, shade, label } = D;
  const r2 = (i, j = 0) => rnd(i * 13.7 + j * 91.3 + 0.5);
  const TAU = Math.PI * 2;
  const C = { tile: '#d3e2d2', tileLine: '#b5c9b6', wood: '#8a5a32', woodDark: '#5e3c20', agar: '#f0d482', agarDark: '#dcb85c', colony: '#e8a52a', mould: '#4fa08a', mouldLight: '#a8dcc8', glass: 'rgba(200,230,245,.55)', steel: '#a9b3bd', steelDark: '#6f7b86' };
  const L = { C };

  // ------------------------------------------------------------------ small props
  L.stack = (ctx, x, y, s = 1, n = 5, seed = 0) => {
    for (let k = 0; k < n; k++) {
      const dx = (r2(k, seed) - 0.5) * 16 * s, yy = y - k * 18 * s;
      ell(ctx, x + dx, yy, 70 * s, 18 * s); fs(ctx, '#e8f2f6', INK, 4 * s);
      ell(ctx, x + dx, yy - 4 * s, 58 * s, 13 * s); ctx.fillStyle = k % 2 ? C.agar : '#dfe8c0'; ctx.fill();
    }
  };
  L.flask = (ctx, x, y, s = 1, color = '#7ac8e8', lvl = 0.5, t = 0) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const body = () => { ctx.beginPath(); ctx.moveTo(-14, -120); ctx.lineTo(-14, -70); ctx.lineTo(-60, 0); ctx.lineTo(60, 0); ctx.lineTo(14, -70); ctx.lineTo(14, -120); ctx.closePath(); };
    body(); ctx.fillStyle = C.glass; ctx.fill();
    ctx.save(); body(); ctx.clip(); ctx.fillStyle = color; ctx.fillRect(-70, -90 * lvl, 140, 100); ctx.restore();
    body(); fs(ctx, null, INK, 5);
    for (let k = 0; k < 3; k++) { const q = (t * 1.3 + k / 3) % 1; ell(ctx, (k - 1) * 18, -q * 60 * lvl - 6, 5, 5); ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.fill(); }
    ctx.restore();
  };
  L.microscope = (ctx, x, y, s = 1) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.beginPath(); ctx.roundRect(-80, -30, 160, 30, 8); fs(ctx, '#3a3a40', INK, 5);
    ctx.beginPath(); ctx.moveTo(-20, -30); ctx.quadraticCurveTo(-70, -120, -10, -200); ctx.lineWidth = 26; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 16; ctx.strokeStyle = '#3a3a40'; ctx.stroke();
    ctx.save(); ctx.translate(10, -170); ctx.rotate(-0.35); ctx.beginPath(); ctx.roundRect(-18, -110, 36, 150, 8); fs(ctx, '#c9a24a', INK, 5); ctx.beginPath(); ctx.rect(-22, -130, 44, 24); fs(ctx, '#3a3a40', INK, 4); ctx.restore();
    ctx.beginPath(); ctx.rect(-40, -96, 110, 14); fs(ctx, '#5a5a62', INK, 4);
    ctx.restore();
  };
  L.bin = (ctx, x, y, s = 1) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.beginPath(); ctx.moveTo(-90, -220); ctx.lineTo(-70, 0); ctx.lineTo(70, 0); ctx.lineTo(90, -220); ctx.closePath(); fs(ctx, '#7f8c96', INK, 6);
    for (let k = -2; k <= 2; k++) line(ctx, k * 30, -200, k * 24, -14, 'rgba(0,0,0,.2)', 6);
    ell(ctx, 0, -220, 96, 20); fs(ctx, '#5f6b74', INK, 6);
    ctx.restore();
  };
  L.bottle = (ctx, x, y, s = 1, o = {}) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.rot || 0);
    if (o.glow) { const g = ctx.createRadialGradient(0, -70, 10, 0, -70, 220); g.addColorStop(0, `rgba(255,240,150,${0.7 * o.glow})`); g.addColorStop(1, 'rgba(255,240,150,0)'); ctx.fillStyle = g; ctx.fillRect(-240, -300, 480, 480); }
    ctx.beginPath(); ctx.roundRect(-46, -150, 92, 150, 14); fs(ctx, 'rgba(220,240,250,.85)', INK, 5);
    ctx.beginPath(); ctx.roundRect(-40, -90, 80, 86, 10); ctx.fillStyle = '#f2c94c'; ctx.fill();
    ctx.beginPath(); ctx.rect(-26, -190, 52, 40); fs(ctx, '#c84a3a', INK, 5);
    ctx.beginPath(); ctx.rect(-40, -130, 80, 34); fs(ctx, '#ffffff', INK, 3);
    label(ctx, o.text || 'PENISILIN', 0, -113, { size: 13, color: '#1c1a20', stroke: false });
    ctx.restore();
  };
  L.medal = (ctx, x, y, s = 1, o = {}) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(Math.sin((o.t || 0) * 2) * 0.06);
    poly(ctx, [[-40, -170], [40, -170], [22, -50], [-22, -50]]); fs(ctx, '#2f5fa8', INK, 5);
    ell(ctx, 0, 0, 70, 70); fs(ctx, '#f2c94c', INK, 6); ell(ctx, 0, 0, 52, 52); fs(ctx, '#e0b23a', INK, 3);
    ell(ctx, -4, -6, 22, 26); ctx.fillStyle = '#c9952a'; ctx.fill(); // profile
    if (o.shine) { ctx.save(); ctx.globalAlpha = o.shine; ctx.rotate((o.t || 0) * 2); for (let k = 0; k < 8; k++) { ctx.rotate(TAU / 8); line(ctx, 80, 0, 110, 0, '#fff6c0', 6); } ctx.restore(); }
    ctx.restore();
  };
  L.flies = (ctx, cx, cy, o = {}) => {
    const t = o.t || 0, n = o.n || 3, r = o.r || 90, s = o.s || 1;
    for (let i = 0; i < n; i++) {
      const a = t * (3 + i) + i * 2.1, x = cx + Math.cos(a) * r * (0.7 + 0.3 * Math.sin(t * 5 + i)), y = cy + Math.sin(a * 1.3) * r * 0.5;
      ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
      const w = Math.sin(t * 60 + i) * 0.5 + 0.5;
      ell(ctx, -6, -8, 9, 5 + w * 4, -0.5); ctx.fillStyle = 'rgba(220,240,255,.85)'; ctx.fill(); ell(ctx, 6, -8, 9, 5 + w * 4, 0.5); ctx.fill();
      ell(ctx, 0, 0, 8, 6); ctx.fillStyle = INK; ctx.fill();
      ctx.restore();
      if (i === 0) line(ctx, x - 20, y - 2, x - 34, y - 6, 'rgba(28,26,32,.4)', 2);
    }
  };
  L.stink = (ctx, x, y, o = {}) => {
    const t = o.t || 0, n = o.n || 3, s = o.s || 1, a0 = o.alpha ?? 0.8;
    for (let k = 0; k < n; k++) {
      const q = (t * 0.7 + k / n) % 1, a = Math.sin(q * Math.PI) * a0, xx = x + (k - (n - 1) / 2) * 40 * s;
      ctx.beginPath();
      for (let j = 0; j <= 12; j++) { const yy = y - q * 120 * s - j * 10 * s; ctx.lineTo(xx + Math.sin(j * 0.9 + t * 6 + k) * 10 * s, yy); }
      ctx.lineWidth = 7 * s; ctx.strokeStyle = `rgba(110,160,60,${a})`; ctx.stroke();
    }
  };
  L.paper = (ctx, x, y, s = 1, o = {}) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(20,20,30,.3)'; ctx.fillRect(-190, -250, 400, 520);
    ctx.beginPath(); ctx.rect(-200, -260, 400, 520); fs(ctx, '#fbf7ec', INK, 5);
    label(ctx, o.head || 'JURNAL 1929', 0, -210, { size: 34, color: '#1f3a6a', stroke: false });
    label(ctx, o.title || 'PENISILIN', 0, -150, { size: 46, color: '#1c1a20', stroke: false });
    for (let k = 0; k < 8; k++) line(ctx, -160, -90 + k * 40, k === 7 ? 40 : 160, -90 + k * 40, 'rgba(30,30,60,.45)', 7);
    ctx.restore();
  };

  // ------------------------------------------------------------------ dish
  L.dish = (ctx, x, y, r, o = {}) => {
    const t = o.t || 0, py = o.persp ?? 1, n = o.colonies ?? 46, m = o.mould, halo = o.halo || 0;
    ctx.save(); ctx.translate(x, y); ctx.scale(1, py);
    ell(ctx, 10, 18, r * 1.04, r * 1.04); ctx.fillStyle = 'rgba(20,20,40,.25)'; ctx.fill();
    ell(ctx, 0, 0, r, r); fs(ctx, '#eaf4f8', INK, Math.max(3, r * 0.018));
    const g = ctx.createRadialGradient(-r * 0.3, -r * 0.3, r * 0.1, 0, 0, r); g.addColorStop(0, C.agar); g.addColorStop(1, C.agarDark);
    ell(ctx, 0, 0, r * 0.92, r * 0.92); ctx.fillStyle = g; ctx.fill();
    const mx = m ? m.x * r : 0, my = m ? m.y * r : 0, hr = m ? (m.r + halo * 0.45) * r : 0;
    if (m && halo > 0) { ell(ctx, mx, my, hr, hr); ctx.fillStyle = 'rgba(255,250,225,.75)'; ctx.fill(); ctx.setLineDash([r * 0.03, r * 0.02]); ctx.lineWidth = r * 0.008; ctx.strokeStyle = 'rgba(160,120,40,.6)'; ctx.stroke(); ctx.setLineDash([]); }
    if (!o.hideColonies) for (let i = 0; i < n; i++) {
      const a = r2(i, 1) * TAU, d = Math.sqrt(r2(i, 2)) * r * 0.82, cx = Math.cos(a) * d, cy = Math.sin(a) * d;
      if (m && Math.hypot(cx - mx, cy - my) < hr) continue;
      const cr = r * (0.025 + r2(i, 3) * 0.03);
      for (let k = 0; k < 4; k++) { ell(ctx, cx + Math.cos(k * 1.9) * cr * 0.7, cy + Math.sin(k * 1.9) * cr * 0.7, cr, cr); ctx.fillStyle = k % 2 ? C.colony : '#f2bf4a'; ctx.fill(); }
    }
    if (m) { // fuzzy mould blob
      const R = m.r * r * (o.mouldGrow ?? 1);
      for (let k = 0; k < 26; k++) { const a = k / 26 * TAU, rr = R * (0.85 + 0.25 * noise1(k * 3.3 + 7)); line(ctx, mx + Math.cos(a) * R * 0.5, my + Math.sin(a) * R * 0.5, mx + Math.cos(a) * rr * 1.12, my + Math.sin(a) * rr * 1.12, 'rgba(240,250,245,.9)', Math.max(2, R * 0.05)); }
      ell(ctx, mx, my, R, R); fs(ctx, C.mould, INK, Math.max(2, r * 0.01));
      for (let k = 0; k < 9; k++) { const a = r2(k, 9) * TAU, d = r2(k, 8) * R * 0.6; ell(ctx, mx + Math.cos(a) * d, my + Math.sin(a) * d, R * 0.22, R * 0.22); ctx.fillStyle = k % 2 ? C.mouldLight : '#3a8a74'; ctx.fill(); }
    }
    ell(ctx, -r * 0.35, -r * 0.45, r * 0.35, r * 0.1, -0.5); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fill(); // glass glint
    ctx.restore();
  };

  // ------------------------------------------------------------------ characters
  L.bug = (ctx, o) => {
    const t = o.t || 0, r = o.r || 40, ex = o.expr || 'happy', seed = o.seed || 0;
    ctx.save(); ctx.translate(o.x, o.y - (o.jump || 0));
    if (o.shake) ctx.translate(noise1(t * 31 + seed) * o.shake * 10, noise1(t * 29 + seed + 4) * o.shake * 6);
    const sq = o.squash || (1 + Math.sin(t * 6 + seed) * 0.04); ctx.scale(1 / Math.sqrt(sq), sq);
    const col = o.color || '#f2b63a';
    for (const [bx, by, br] of [[-r * 0.55, r * 0.35, r * 0.55], [r * 0.55, r * 0.35, r * 0.55], [0, -r * 0.1, r * 0.8]]) { ell(ctx, bx, by, br, br); fs(ctx, col, INK, Math.max(2, r * 0.07)); }
    ell(ctx, -r * 0.25, -r * 0.45, r * 0.25, r * 0.12); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fill();
    const lk = (o.look || 0) * r * 0.12, es = ex === 'shock' || ex === 'scared' ? 1.3 : 1;
    for (const sd of [-1, 1]) {
      const exx = sd * r * 0.3, eyy = -r * 0.18;
      if (ex === 'dead') { line(ctx, exx - r * 0.13, eyy - r * 0.13, exx + r * 0.13, eyy + r * 0.13, INK, r * 0.08); line(ctx, exx - r * 0.13, eyy + r * 0.13, exx + r * 0.13, eyy - r * 0.13, INK, r * 0.08); continue; }
      if (ex === 'laugh') { ctx.beginPath(); ctx.arc(exx, eyy + r * 0.05, r * 0.14, Math.PI * 1.1, Math.PI * 1.9); ctx.lineWidth = r * 0.07; ctx.strokeStyle = INK; ctx.stroke(); continue; }
      ell(ctx, exx, eyy, r * 0.2 * es, r * 0.22 * es); fs(ctx, '#fff', INK, Math.max(2, r * 0.05));
      ell(ctx, exx + lk, eyy + r * 0.02, r * (ex === 'shock' || ex === 'scared' ? 0.05 : 0.09), r * (ex === 'shock' || ex === 'scared' ? 0.05 : 0.1)); ctx.fillStyle = INK; ctx.fill();
      if (ex === 'smug') { ctx.beginPath(); ctx.ellipse(exx, eyy, r * 0.21, r * 0.23, 0, Math.PI, 0); ctx.closePath(); fs(ctx, shade(col, -0.15), INK, Math.max(2, r * 0.05)); }
    }
    ctx.beginPath(); const my = r * 0.25;
    if (ex === 'smug') { ctx.moveTo(-r * 0.2, my); ctx.quadraticCurveTo(r * 0.05, my + r * 0.18, r * 0.28, my - r * 0.08); ctx.lineWidth = r * 0.07; ctx.strokeStyle = INK; ctx.stroke(); }
    else if (ex === 'shock' || ex === 'scared') { ell(ctx, 0, my + r * 0.05, r * 0.13, r * 0.18); fs(ctx, '#5a1420', INK, Math.max(2, r * 0.05)); }
    else if (ex === 'dead') { ctx.moveTo(-r * 0.15, my + r * 0.06); ctx.lineTo(r * 0.15, my + r * 0.06); ctx.lineWidth = r * 0.07; ctx.strokeStyle = INK; ctx.stroke(); }
    else { ctx.moveTo(-r * 0.22, my); ctx.quadraticCurveTo(0, my + r * 0.28, r * 0.22, my); ctx.closePath(); fs(ctx, '#7a2030', INK, Math.max(2, r * 0.05)); }
    if (o.arms) for (const sd of [-1, 1]) line(ctx, sd * r * 0.75, r * 0.05, sd * r * (1.1 + 0.1 * Math.sin(t * 12 + sd)), -r * 0.4 * o.arms, INK, r * 0.09);
    ctx.restore();
  };
  L.mould = (ctx, o) => {
    const t = o.t || 0, r = o.r || 120, ex = o.expr || 'determined';
    ctx.save(); ctx.translate(o.x, o.y - (o.jump || 0)); const sq = o.squash || 1; ctx.scale(1 / Math.sqrt(sq), sq);
    if (o.cape !== false) { // flowing cape
      const w = Math.sin(t * 5) * r * 0.1;
      ctx.beginPath(); ctx.moveTo(-r * 0.6, -r * 0.3); ctx.quadraticCurveTo(-r * 1.4, r * 0.5 + w, -r * 1.1, r * 1.1); ctx.lineTo(r * 1.1, r * 1.1); ctx.quadraticCurveTo(r * 1.4, r * 0.5 - w, r * 0.6, -r * 0.3); ctx.closePath(); fs(ctx, '#d8333a', INK, Math.max(3, r * 0.05));
    }
    for (let k = 0; k < 30; k++) { const a = k / 30 * TAU, rr = r * (1.05 + 0.15 * noise1(k * 2.7 + t * 2)); line(ctx, Math.cos(a) * r * 0.6, Math.sin(a) * r * 0.6, Math.cos(a) * rr, Math.sin(a) * rr, '#eef8f2', r * 0.06); }
    ell(ctx, 0, 0, r * 0.95, r * 0.9); const g = ctx.createRadialGradient(-r * 0.3, -r * 0.3, r * 0.1, 0, 0, r); g.addColorStop(0, C.mouldLight); g.addColorStop(1, C.mould); fs(ctx, g, INK, Math.max(3, r * 0.05));
    for (let k = 0; k < 7; k++) { ell(ctx, (r2(k, 4) - 0.5) * r, (r2(k, 5) - 0.2) * r * 0.9, r * 0.1, r * 0.1); ctx.fillStyle = 'rgba(40,110,90,.5)'; ctx.fill(); }
    for (const sd of [-1, 1]) {
      const exx = sd * r * 0.32, eyy = -r * 0.15;
      ell(ctx, exx, eyy, r * 0.17, r * 0.2); fs(ctx, '#fff', INK, Math.max(2, r * 0.04));
      ell(ctx, exx + (o.look || 0) * r * 0.06, eyy + r * 0.03, r * 0.08, r * 0.09); ctx.fillStyle = INK; ctx.fill();
      if (ex === 'determined' || ex === 'smug') line(ctx, exx - sd * r * 0.2, eyy - r * 0.3, exx + sd * r * 0.18, eyy - r * 0.2, INK, r * 0.07);
    }
    ctx.beginPath(); const my = r * 0.3;
    if (ex === 'happy') { ctx.moveTo(-r * 0.3, my); ctx.quadraticCurveTo(0, my + r * 0.35, r * 0.3, my); ctx.closePath(); fs(ctx, '#7a2030', INK, Math.max(2, r * 0.04)); }
    else { ctx.moveTo(-r * 0.25, my + r * 0.05); ctx.quadraticCurveTo(r * 0.05, my + r * 0.2, r * 0.3, my - r * 0.05); ctx.lineWidth = r * 0.06; ctx.strokeStyle = INK; ctx.stroke(); }
    ctx.restore();
  };

  // ------------------------------------------------------------------ backdrops
  const floorFill = (ctx, fy, c1 = '#a88a6a', c2 = '#6e5440') => {
    const g = ctx.createLinearGradient(0, fy, 0, 2400); g.addColorStop(0, c1); g.addColorStop(1, c2);
    ctx.fillStyle = g; ctx.fillRect(-500, fy, 2080, 2600);
    for (let k = -12; k < 14; k++) line(ctx, 540 + k * 50, fy, 540 + k * 240, 2400, 'rgba(40,25,10,.25)', 4);
    line(ctx, -500, fy, 1580, fy, INK, 6);
  };
  L.lab = (ctx, o = {}) => {
    const t = o.t || 0, fy = o.floor ?? 1300, mess = o.mess ?? 1;
    ctx.fillStyle = o.night ? '#7d8f88' : C.tile; ctx.fillRect(-500, -500, 2080, fy + 500);
    for (let y = -500; y < fy; y += 70) line(ctx, -500, y, 1580, y, C.tileLine, 3);
    for (let x = -500; x < 1580; x += 70) line(ctx, x, -500, x, fy, C.tileLine, 3);
    // window over London rooftops
    const wx = 620, wy = fy - 900;
    ctx.save(); ctx.beginPath(); ctx.rect(wx, wy, 340, 420); ctx.clip();
    D.sky(ctx, o.night ? ['#1a2244', '#3a3f6a', '#5a5070'] : ['#8fb8d8', '#c8dcea', '#e8e4d8'], wx, wy, 340, 420);
    for (let k = 0; k < 5; k++) { const bx = wx - 20 + k * 80, bh = 120 + r2(k, 6) * 120; ctx.fillStyle = o.night ? '#2a2a3a' : '#7a6a6a'; ctx.fillRect(bx, wy + 420 - bh, 74, bh); ctx.fillRect(bx + 14, wy + 420 - bh - 40, 14, 40); }
    ctx.restore();
    ctx.beginPath(); ctx.rect(wx, wy, 340, 420); fs(ctx, null, INK, 10); line(ctx, wx + 170, wy, wx + 170, wy + 420, '#f2eee4', 9); line(ctx, wx, wy + 210, wx + 340, wy + 210, '#f2eee4', 9);
    // shelves with bottles
    for (const sy of [fy - 820, fy - 620]) {
      ctx.beginPath(); ctx.rect(40, sy, 480, 20); fs(ctx, C.wood, INK, 5);
      for (let k = 0; k < 7; k++) { const bx = 70 + k * 64, bh = 60 + r2(k, sy) * 60; ctx.beginPath(); ctx.roundRect(bx, sy - bh, 40, bh, 6); fs(ctx, ['#7ac8e8', '#c86a4a', '#8ac87a', '#e8c86a', '#a87ac8'][k % 5], INK, 4); }
    }
    // bench
    ctx.beginPath(); ctx.rect(-500, fy - 270, 2080, 34); fs(ctx, C.woodDark, INK, 6);
    ctx.beginPath(); ctx.rect(-500, fy - 236, 2080, 236); fs(ctx, C.wood, INK, 6);
    for (let x = -460; x < 1580; x += 260) { ctx.beginPath(); ctx.rect(x, fy - 210, 200, 180); fs(ctx, shade(C.wood, 0.06), INK, 4); ell(ctx, x + 100, fy - 120, 8, 8); ctx.fillStyle = INK; ctx.fill(); }
    // clutter on the bench
    const bt = fy - 270;
    if (mess > 0) {
      const items = [[60, 'stack', 6], [180, 'books'], [300, 'flask'], [430, 'stack', 4], [560, 'micro'], [760, 'stack', 7], [880, 'papers'], [990, 'stack', 5], [-80, 'flask']];
      items.forEach(([ix, kind, n], i) => {
        if (r2(i, 11) > mess + 0.15) return;
        if (kind === 'stack') L.stack(ctx, ix, bt - 6, 0.9, Math.round(n * mess), i);
        else if (kind === 'books') { for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.rect(ix - 60 + (k % 2) * 10, bt - 30 - k * 30, 130, 28); fs(ctx, ['#8e2230', '#2f5fa8', '#3a7a4a', '#c9a227'][k], INK, 4); } }
        else if (kind === 'flask') L.flask(ctx, ix, bt, 0.9, ['#7ac8e8', '#8ac87a'][i % 2], 0.6, t);
        else if (kind === 'micro') L.microscope(ctx, ix, bt, 0.8);
        else if (kind === 'papers') { for (let k = 0; k < 3; k++) { ctx.save(); ctx.translate(ix, bt - 6 - k * 6); ctx.rotate((k - 1) * 0.15); ctx.beginPath(); ctx.rect(-70, -8, 140, 12); fs(ctx, '#fbf7ec', INK, 3); ctx.restore(); } }
      });
      if (o.stink) for (const sx of [60, 760, 990]) L.stink(ctx, sx, bt - 120, { t: t + sx, s: 0.8, alpha: 0.7 * o.stink });
    }
    floorFill(ctx, fy);
    if (mess > 0.5) for (let k = 0; k < 5; k++) { ctx.save(); ctx.translate(100 + k * 230, fy + 60 + (k % 2) * 80); ctx.rotate(r2(k, 7) - 0.5); ctx.beginPath(); ctx.rect(-60, -40, 120, 80); fs(ctx, '#fbf7ec', INK, 3); ctx.restore(); } // papers on the floor
    if (o.night) { ctx.fillStyle = 'rgba(20,25,60,.35)'; ctx.fillRect(-500, -500, 2080, 3000); }
  };
  L.beach = (ctx, o = {}) => {
    const t = o.t || 0, hz = o.horizon ?? 1050;
    D.sky(ctx, ['#4fb0e8', '#a8dcf4', '#f4f0d8'], -500, -500, 2080, hz + 500);
    D.sun(ctx, 820, 300, 90, t, '255,230,140');
    for (let i = 0; i < 3; i++) D.cloud(ctx, ((i * 560 + t * 12) % 1900) - 400, 260 + i * 110, 0.8);
    ctx.fillStyle = '#3f8fc8'; ctx.fillRect(-500, hz, 2080, 260);
    for (let k = 0; k < 6; k++) { const yy = hz + 40 + k * 40; ctx.beginPath(); for (let x = -500; x <= 1580; x += 30) ctx.lineTo(x, yy + Math.sin(x * 0.03 + t * 2 + k) * 6); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.stroke(); }
    const g = ctx.createLinearGradient(0, hz + 260, 0, 2400); g.addColorStop(0, '#f4dca0'); g.addColorStop(1, '#d8b878');
    ctx.fillStyle = g; ctx.fillRect(-500, hz + 260, 2080, 2600);
    line(ctx, 200, hz + 700, 260, hz + 260, INK, 10);
    ctx.beginPath(); ctx.moveTo(40, hz + 330); ctx.quadraticCurveTo(250, hz + 120, 460, hz + 330); ctx.closePath(); fs(ctx, '#d8433a', INK, 6);
    for (let k = 1; k < 4; k++) line(ctx, 250, hz + 200, 40 + k * 105, hz + 330, '#ffffff', 8);
  };
  L.oxford = (ctx, o = {}) => {
    const t = o.t || 0, fy = o.floor ?? 1300;
    ctx.fillStyle = '#c9b48a'; ctx.fillRect(-500, -500, 2080, fy + 500);
    for (let y = -500; y < fy; y += 60) for (let x = -500 + ((y / 60) % 2) * 60; x < 1580; x += 120) { ctx.beginPath(); ctx.rect(x, y, 120, 60); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(120,95,60,.4)'; ctx.stroke(); }
    for (const wx of [120, 700]) {
      ctx.beginPath(); ctx.moveTo(wx, fy - 420); ctx.lineTo(wx, fy - 800); ctx.quadraticCurveTo(wx + 130, fy - 980, wx + 260, fy - 800); ctx.lineTo(wx + 260, fy - 420); ctx.closePath(); fs(ctx, '#bcd6e6', INK, 8);
      line(ctx, wx + 130, fy - 900, wx + 130, fy - 420, INK, 6); line(ctx, wx, fy - 620, wx + 260, fy - 620, INK, 6);
    }
    ctx.beginPath(); ctx.rect(-500, fy - 270, 2080, 34); fs(ctx, '#4a3a2a', INK, 6);
    ctx.beginPath(); ctx.rect(-500, fy - 236, 2080, 236); fs(ctx, '#6e5440', INK, 6);
    const bt = fy - 270;
    for (let k = 0; k < 8; k++) L.flask(ctx, 40 + k * 140, bt, 0.8 + (k % 2) * 0.2, ['#f2c94c', '#e8a83a', '#7ac8e8'][k % 3], 0.4 + (k % 3) * 0.15, t + k);
    // coil + tubing
    ctx.beginPath(); for (let k = 0; k <= 60; k++) { const a = k * 0.5; ctx.lineTo(480 + Math.cos(a) * 40, bt - 360 + k * 4 + Math.sin(a) * 6); } ctx.lineWidth = 7; ctx.strokeStyle = 'rgba(150,200,220,.9)'; ctx.stroke();
    floorFill(ctx, fy, '#9a7a5a', '#5e4430');
  };
  L.factory = (ctx, o = {}) => {
    const t = o.t || 0, fy = o.floor ?? 1300;
    ctx.fillStyle = '#5a6670'; ctx.fillRect(-500, -500, 2080, fy + 500);
    for (let x = -500; x < 1580; x += 180) line(ctx, x, -500, x, fy, 'rgba(0,0,0,.15)', 8);
    line(ctx, -500, fy - 760, 1580, fy - 760, '#8a6a4a', 18);
    for (const [vx, vw] of [[80, 260], [420, 300], [800, 260]]) {
      const top = fy - 700;
      ctx.beginPath(); ctx.rect(vx, top, vw, 640); const g = ctx.createLinearGradient(vx, 0, vx + vw, 0); g.addColorStop(0, '#d6dde3'); g.addColorStop(0.5, C.steel); g.addColorStop(1, C.steelDark); fs(ctx, g, INK, 6);
      ctx.beginPath(); ctx.ellipse(vx + vw / 2, top, vw / 2, 50, 0, Math.PI, 0); ctx.closePath(); fs(ctx, '#c4ccd3', INK, 6);
      for (let k = 1; k < 4; k++) line(ctx, vx, top + k * 160, vx + vw, top + k * 160, 'rgba(0,0,0,.25)', 5);
      ell(ctx, vx + vw / 2, top + 260, 40, 40); fs(ctx, '#f4f0e6', INK, 5); line(ctx, vx + vw / 2, top + 260, vx + vw / 2 + 24 * Math.cos(t * 2 + vx), top + 260 + 24 * Math.sin(t * 2 + vx), INK, 5);
      line(ctx, vx + vw / 2, top - 50, vx + vw / 2, -500, '#7b8590', 22);
    }
    floorFill(ctx, fy, '#7a7f84', '#4a4f54');
    // conveyor of bottles
    const cy = fy + 120;
    ctx.beginPath(); ctx.rect(-500, cy, 2080, 40); fs(ctx, '#3a3f44', INK, 5);
    for (let x = -500; x < 1580; x += 60) ell(ctx, x + ((t * 120) % 60), cy + 20, 12, 12), ctx.fillStyle = '#6a7076', ctx.fill();
    for (let k = 0; k < 12; k++) L.bottle(ctx, ((k * 150 + t * 120) % 1950) - 400, cy, 0.55);
  };

  D.lab = L;
})(typeof window !== 'undefined' ? window : globalThis);
