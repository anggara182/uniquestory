/* =========================================================================
 * packs/office.js — 1960s–80s office / lab pack (the sticky-note story)
 *   F.lab        3M-style chemistry lab: tiled wall, shelves with beakers, long
 *                bench with glue pots, window; o.floor, o.scrap (yellow paper pile)
 *   F.seminar    corporate seminar room: wood panels, projector screen with
 *                o.slide [[text, size, color], …], projector beam
 *   F.chairs     foreground row of seminar chair backs (draw after characters)
 *   F.church     church interior: stained-glass windows, light beams, choir benches
 *   F.shop       1970s stationery shop: shelves of boxes, o.notes = note-pad display
 *   F.town       1970s small-town main street: shopfronts, awnings, o.banner
 *   F.office     1980 office: corkboard covered in sticky notes, beige computer
 *                o.n notes, o.hole [x, y, r] keeps an area free for the co-star
 *   F.note       one sticky note (o.color, o.rot, o.peel 0..1 curl, o.text)
 *   F.pad        stack of sticky notes        F.strip   two glued test strips (o.peel)
 *   F.beaker     lab beaker (o.color, o.lvl)   F.glue    glue pot (o.label, o.glow)
 *   F.bulb       idea light bulb (o.on)        F.bookmark paper bookmark
 *   F.hymnal     open hymn book with staves    F.box     free-sample box "GRATIS!"
 *   F.buddy      the co-star: a sticky note with big acting eyes and tiny limbs
 *                o: x,y(feet) s t seed expr look eyeScale jump squash lean tilt flip
 *                   armL armR walk peel color shake sweat blush
 *                expr: neutral happy laugh smug shock sad cry determined sleepy
 *   F.focus(o)   framing helper for F.buddy (centre of the note body)
 * Story space 1080 x 1920.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, lerp, ease, rnd, noise1 } = root.ENG;
  const D = root.D, INK = D.INK, { ell, poly, fs, line, shade, label } = D;
  const r2 = (i, j = 0) => rnd(i * 13.7 + j * 91.3 + 0.5);
  const TAU = Math.PI * 2;
  const C = {
    note: '#ffe14a', pink: '#ff9ec0', blue: '#94d8ff', green: '#bdf08e', orange: '#ffb760',
    wood: '#9a6a3c', woodDark: '#6e4a2a', lab: '#dde9e3', labDark: '#b6cac1', ink: '#2a3a8a',
  };
  const NOTE_COLORS = [C.note, C.note, C.pink, C.blue, C.green, C.orange];
  const F = { C, NOTE_COLORS };
  const HAND = '700 {s}px "Comic Sans MS", "Segoe Print", "Chalkboard SE", Inter, sans-serif';

  // ------------------------------------------------------------------ small props
  F.note = (ctx, x, y, s = 1, o = {}) => {
    const col = o.color || C.note, pe = clamp(o.peel || 0), w = 200, cr = 16 + pe * 120;
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s); ctx.lineJoin = 'round';
    if (o.shadow !== false) { ctx.fillStyle = 'rgba(20,20,30,.16)'; ctx.fillRect(-w / 2 + 8, -w / 2 + 10, w, w); }
    ctx.beginPath(); ctx.moveTo(-w / 2, -w / 2); ctx.lineTo(w / 2, -w / 2); ctx.lineTo(w / 2, w / 2 - cr); ctx.lineTo(w / 2 - cr, w / 2); ctx.lineTo(-w / 2, w / 2); ctx.closePath();
    fs(ctx, col, INK, 4);
    ctx.fillStyle = 'rgba(0,0,0,.06)'; ctx.fillRect(-w / 2 + 2, -w / 2 + 2, w - 4, 30); // adhesive band
    poly(ctx, [[w / 2, w / 2 - cr], [w / 2 - cr, w / 2], [w / 2 - cr * 0.96, w / 2 - cr * 0.96]]); fs(ctx, shade(col, -0.18), INK, 3);
    if (o.text) {
      const sz = o.size || 40; ctx.fillStyle = C.ink; ctx.font = HAND.replace('{s}', sz); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      const ls = o.text.split('\n'); ls.forEach((l, i) => ctx.fillText(l, 0, 6 + (i - (ls.length - 1) / 2) * sz * 1.15));
    } else if (o.lines !== false) for (let k = 0; k < 3; k++) line(ctx, -w / 2 + 30, -14 + k * 36, k === 2 ? 20 : w / 2 - 30, -14 + k * 36, 'rgba(42,58,138,.5)', 6);
    ctx.restore();
  };
  F.pad = (ctx, x, y, s = 1, o = {}) => {
    const col = o.color || C.note;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.rot || 0);
    ctx.fillStyle = 'rgba(20,20,30,.18)'; ctx.fillRect(-92, -84, 200, 230);
    for (let k = 6; k >= 0; k--) { ctx.beginPath(); ctx.rect(-100, -100 + k * 6, 200, 200); fs(ctx, k ? shade(col, -0.1) : col, INK, 3); }
    ctx.fillStyle = 'rgba(0,0,0,.06)'; ctx.fillRect(-98, -98, 196, 28);
    ctx.restore();
  };
  F.strip = (ctx, x, y, s = 1, o = {}) => { // two paper strips glued together; o.peel lifts the top one (hinge on the left)
    const pe = clamp(o.peel || 0);
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.rect(-220, -30, 440, 60); fs(ctx, '#f4efe2', INK, 4);
    ctx.fillStyle = `rgba(120,200,255,${0.35 + pe * 0.2})`; ctx.fillRect(-200, -22, 400, 44); // glue film stays clean
    if (pe > 0.05) for (let k = 0; k < 4; k++) { const gx = -150 + k * 100; line(ctx, gx, -30, gx + 10, -30 - pe * 40 * (k % 2 ? 0.6 : 1), 'rgba(120,200,255,.7)', 5); } // stringy glue
    ctx.save(); ctx.translate(-220, -30); ctx.rotate(-pe * 0.55);
    ctx.beginPath(); ctx.rect(0, -56, 440, 56); fs(ctx, '#fffaf0', INK, 4);
    for (let k = 0; k < 3; k++) line(ctx, 30, -40 + k * 14, 300 - k * 60, -40 + k * 14, 'rgba(60,60,80,.25)', 4);
    ctx.restore();
    ctx.restore();
  };
  F.beaker = (ctx, x, y, s = 1, o = {}) => {
    const t = o.t || 0, col = o.color || '#7ac8e8', lv = clamp(o.lvl ?? 0.55);
    const path = () => { ctx.beginPath(); ctx.moveTo(-40, -120); ctx.lineTo(-40, -6); ctx.quadraticCurveTo(-40, 6, -28, 6); ctx.lineTo(28, 6); ctx.quadraticCurveTo(40, 6, 40, -6); ctx.lineTo(40, -120); };
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round';
    path(); ctx.closePath(); ctx.fillStyle = 'rgba(230,245,255,.55)'; ctx.fill();
    ctx.save(); path(); ctx.closePath(); ctx.clip();
    const ly = 6 - 126 * lv; ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-45, ly);
    for (let k = 0; k <= 6; k++) ctx.lineTo(-45 + k * 15, ly + Math.sin(t * 3 + k) * 2); ctx.lineTo(45, 10); ctx.lineTo(-45, 10); ctx.closePath(); ctx.fill();
    if (o.bubble) for (let k = 0; k < 4; k++) { const q = (t * 0.8 + k / 4) % 1; ell(ctx, -18 + k * 12, ly + (1 - q) * 100 * lv, 4 + k % 2 * 2, 4 + k % 2 * 2); ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.fill(); }
    ctx.restore();
    path(); fs(ctx, null, INK, 5); line(ctx, -50, -120, 50, -120, INK, 6);
    line(ctx, -26, -100, -26, -20, 'rgba(255,255,255,.7)', 6);
    ctx.restore();
  };
  F.glue = (ctx, x, y, s = 1, o = {}) => {
    const t = o.t || 0, g = clamp(o.glow || 0);
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round';
    if (g > 0) { const gr = ctx.createRadialGradient(0, -70, 10, 0, -70, 220); gr.addColorStop(0, `rgba(255,240,140,${0.75 * g})`); gr.addColorStop(1, 'rgba(255,240,140,0)'); ctx.fillStyle = gr; ctx.fillRect(-230, -300, 460, 460); }
    ctx.beginPath(); ctx.roundRect(-70, -130, 140, 130, 16); fs(ctx, '#d8e6ef', INK, 5);
    ctx.beginPath(); ctx.rect(-70, -96, 140, 56); fs(ctx, '#f4f0e6', INK, 4);
    label(ctx, o.label || 'LEM', 0, -67, { size: 28, color: '#c8243c', stroke: false });
    ell(ctx, 0, -130, 70, 18); fs(ctx, '#bfe4ff', INK, 5); // goo
    for (const dx of [-40, 18]) { const q = (t * 0.6 + (dx > 0 ? 0.5 : 0)) % 1; ctx.beginPath(); ctx.moveTo(dx - 9, -124); ctx.quadraticCurveTo(dx, -110 + q * 40, dx + 9, -124); fs(ctx, '#bfe4ff', INK, 3); }
    ctx.restore();
  };
  F.bulb = (ctx, x, y, s = 1, o = {}) => {
    const on = clamp(o.on ?? 1), t = o.t || 0;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round';
    if (on > 0) {
      const gr = ctx.createRadialGradient(0, -20, 10, 0, -20, 190); gr.addColorStop(0, `rgba(255,236,120,${0.8 * on})`); gr.addColorStop(1, 'rgba(255,236,120,0)'); ctx.fillStyle = gr; ctx.fillRect(-200, -220, 400, 400);
      for (let k = 0; k < 8; k++) { const a = k * TAU / 8 - Math.PI / 2 + Math.sin(t * 6) * 0.04; line(ctx, Math.cos(a) * 92, -20 + Math.sin(a) * 92, Math.cos(a) * (130 + on * 20), -20 + Math.sin(a) * (130 + on * 20), INK, 9); line(ctx, Math.cos(a) * 92, -20 + Math.sin(a) * 92, Math.cos(a) * (130 + on * 20), -20 + Math.sin(a) * (130 + on * 20), '#ffd23f', 4); }
    }
    ctx.beginPath(); ctx.arc(0, -24, 64, Math.PI * 0.78, Math.PI * 2.22); ctx.lineTo(26, 40); ctx.lineTo(-26, 40); ctx.closePath(); fs(ctx, on > 0.5 ? '#fff6a8' : '#e8eef2', INK, 6);
    ctx.beginPath(); ctx.moveTo(-14, 34); ctx.lineTo(-14, -6); ctx.lineTo(-6, -22); ctx.lineTo(2, -6); ctx.lineTo(10, -22); ctx.lineTo(14, -6); ctx.lineTo(14, 34); ctx.lineWidth = 4; ctx.strokeStyle = on > 0.5 ? '#e8a020' : '#8a8a8a'; ctx.stroke();
    ctx.beginPath(); ctx.roundRect(-28, 40, 56, 44, 8); fs(ctx, '#a9b0b8', INK, 5);
    for (let k = 0; k < 3; k++) line(ctx, -28, 52 + k * 11, 28, 52 + k * 11, INK, 3);
    ctx.restore();
  };
  F.bookmark = (ctx, x, y, s = 1, rot = 0, col = '#d8433a') => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    ctx.beginPath(); ctx.moveTo(-20, -110); ctx.lineTo(20, -110); ctx.lineTo(20, 110); ctx.lineTo(0, 90); ctx.lineTo(-20, 110); ctx.closePath(); fs(ctx, col, INK, 4);
    ctx.restore();
  };
  F.hymnal = (ctx, x, y, s = 1, o = {}) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round';
    ctx.fillStyle = 'rgba(20,10,10,.25)'; ctx.fillRect(-330, -190, 680, 400);
    ctx.beginPath(); ctx.roundRect(-340, -200, 680, 400, 18); fs(ctx, '#7a2a3a', INK, 6); // cover
    for (const sd of [-1, 1]) {
      ctx.beginPath(); ctx.moveTo(0, -176); ctx.quadraticCurveTo(sd * 150, -196, sd * 316, -180); ctx.lineTo(sd * 316, 178); ctx.quadraticCurveTo(sd * 150, 166, 0, 186); ctx.closePath(); fs(ctx, '#f8f2e2', INK, 4);
      for (let st = 0; st < 3; st++) { // music staves
        for (let k = 0; k < 5; k++) { const yy = -120 + st * 110 + k * 12; line(ctx, sd * 30, yy, sd * 290, yy, 'rgba(40,30,30,.45)', 2); }
        for (let n = 0; n < 6; n++) { const nx = sd * (60 + n * 38), ny = -120 + st * 110 + ((n * 7 + st * 3) % 5) * 12; ell(ctx, nx, ny, 9, 7, -0.4); ctx.fillStyle = '#2a2020'; ctx.fill(); line(ctx, nx + 8, ny, nx + 8, ny - 34, '#2a2020', 3); }
      }
    }
    line(ctx, 0, -176, 0, 186, 'rgba(0,0,0,.25)', 6);
    ctx.restore();
  };
  F.box = (ctx, x, y, s = 1, o = {}) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round';
    for (let k = 0; k < 5; k++) F.pad(ctx, -120 + k * 60, -150 - (k % 2) * 30, 0.45, { color: NOTE_COLORS[k % NOTE_COLORS.length], rot: (k - 2) * 0.12 });
    ctx.beginPath(); ctx.rect(-170, -150, 340, 170); fs(ctx, '#c9925a', INK, 6);
    poly(ctx, [[-170, -150], [-210, -200], [-130, -200], [-100, -150]]); fs(ctx, '#b07c48', INK, 5);
    poly(ctx, [[170, -150], [210, -200], [130, -200], [100, -150]]); fs(ctx, '#b07c48', INK, 5);
    label(ctx, o.text || 'GRATIS!', 0, -64, { size: 56, color: '#e0303a' });
    ctx.restore();
  };

  // ------------------------------------------------------------------ backgrounds
  F.lab = (ctx, o = {}) => {
    const t = o.t || 0, fy = o.floor ?? 1300;
    const g = ctx.createLinearGradient(0, -400, 0, fy); g.addColorStop(0, '#e6efe9'); g.addColorStop(1, C.lab); ctx.fillStyle = g; ctx.fillRect(-500, -500, 2080, fy + 500);
    for (let y = -400; y < fy; y += 70) line(ctx, -500, y, 1580, y, 'rgba(90,120,110,.12)', 2);
    for (let x = -500; x < 1600; x += 70) line(ctx, x, -400, x, fy, 'rgba(90,120,110,.12)', 2);
    // window
    ctx.beginPath(); ctx.rect(680, 230, 320, 420); const sky = ctx.createLinearGradient(0, 230, 0, 650); sky.addColorStop(0, '#8fc8ee'); sky.addColorStop(1, '#dff0fa'); fs(ctx, sky, INK, 8);
    for (let k = 0; k < 4; k++) { ctx.fillStyle = '#9fb0bc'; ctx.fillRect(700 + k * 76, 520 - (k % 2) * 60, 60, 130 + (k % 2) * 60); }
    line(ctx, 840, 230, 840, 650, INK, 7); line(ctx, 680, 440, 1000, 440, INK, 7);
    // wall clock
    ell(ctx, 420, 260, 66, 66); fs(ctx, '#ffffff', INK, 7); line(ctx, 420, 260, 420, 214, INK, 6); line(ctx, 420, 260, 452, 272, INK, 6);
    // shelves with beakers
    for (const sy of [520, 760]) {
      ctx.fillStyle = C.woodDark; ctx.fillRect(-80, sy, 640, 18); ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.strokeRect(-80, sy, 640, 18);
      for (let k = 0; k < 6; k++) F.beaker(ctx, -20 + k * 100, sy, 0.62 + (k % 3) * 0.12, { color: ['#7ac8e8', '#f2a3c0', '#b5e07a', '#ffd36a'][(k + sy) % 4], lvl: 0.3 + r2(k, sy) * 0.5, t });
    }
    // bench
    const bench = fy - 150;
    ctx.beginPath(); ctx.rect(-500, bench, 2080, 26); fs(ctx, '#2f3a40', INK, 5);
    ctx.beginPath(); ctx.rect(-500, bench + 26, 2080, fy - bench - 26); fs(ctx, '#8aa098', INK, 5);
    for (let x = -460; x < 1580; x += 210) { ctx.beginPath(); ctx.rect(x, bench + 46, 180, fy - bench - 64); fs(ctx, '#9db4ab', INK, 4); ell(ctx, x + 90, bench + 70, 9, 9); fs(ctx, '#c9a227', INK, 3); }
    if (o.props !== false) {
      F.glue(ctx, 120, bench, 0.75, { t, label: 'LEM A' }); F.glue(ctx, 300, bench, 0.6, { t, label: 'LEM B' });
      F.beaker(ctx, 860, bench, 0.8, { color: '#7ac8e8', lvl: 0.6, t, bubble: true }); F.beaker(ctx, 960, bench, 0.6, { color: '#ffd36a', lvl: 0.4, t });
    }
    if (o.scrap) for (let k = 0; k < 9; k++) F.note(ctx, 640 + (k % 3) * 70 + r2(k) * 30, bench - 30 - Math.floor(k / 3) * 40, 0.55, { color: k % 4 ? '#ffe14a' : '#fff2a0', rot: (r2(k, 3) - 0.5) * 0.8, lines: false, shadow: false });
    const fg = ctx.createLinearGradient(0, fy, 0, 2400); fg.addColorStop(0, '#c4ccc4'); fg.addColorStop(1, '#8a958c'); ctx.fillStyle = fg; ctx.fillRect(-500, fy, 2080, 2600);
    for (let r = 0; r < 12; r++) for (let k = -6; k < 12; k++) if ((r + k) % 2) { const q = r / 12; ctx.fillStyle = 'rgba(40,60,50,.12)'; ctx.fillRect(540 + (k - 3) * (80 + q * 160), fy + q * q * 900, 80 + q * 160, 20 + q * 90); }
    line(ctx, -500, fy, 1580, fy, INK, 6);
  };
  F.seminar = (ctx, o = {}) => {
    const t = o.t || 0, fy = o.floor ?? 1300;
    const g = ctx.createLinearGradient(-500, 0, 1580, 0); g.addColorStop(0, '#7a5a3e'); g.addColorStop(1, '#5e4430'); ctx.fillStyle = g; ctx.fillRect(-500, -500, 2080, fy + 500);
    for (let x = -480; x < 1600; x += 120) line(ctx, x, -500, x, fy, 'rgba(30,15,5,.28)', 4);
    ctx.fillStyle = '#3a2a1e'; ctx.fillRect(-500, -500, 2080, 640);
    for (let k = 0; k < 4; k++) { ell(ctx, 100 + k * 300, 90, 70, 14); fs(ctx, '#fff7d8', INK, 3); }
    // screen
    line(ctx, 540, 140, 540, 210, INK, 6);
    ctx.beginPath(); ctx.rect(150, 210, 780, 560); fs(ctx, '#f8f8f4', INK, 7);
    ctx.fillStyle = '#c9c9c0'; ctx.fillRect(150, 770, 780, 18); ctx.strokeRect(150, 770, 780, 18);
    if (o.slide) o.slide.forEach(([tx, sz, col], i, a) => label(ctx, tx, 540, 490 + (i - (a.length - 1) / 2) * 110, { size: sz || 72, color: col || '#1c1a20', stroke: false }));
    if (o.beam !== false) { const bg = ctx.createLinearGradient(0, 1250, 0, 300); bg.addColorStop(0, 'rgba(255,250,220,.30)'); bg.addColorStop(1, 'rgba(255,250,220,0)'); poly(ctx, [[500, 1260], [580, 1260], [930, 760], [150, 760]]); ctx.fillStyle = bg; ctx.fill(); }
    const fg = ctx.createLinearGradient(0, fy, 0, 2400); fg.addColorStop(0, '#4f5d6e'); fg.addColorStop(1, '#2f3a48'); ctx.fillStyle = fg; ctx.fillRect(-500, fy, 2080, 2600);
    line(ctx, -500, fy, 1580, fy, INK, 6);
  };
  F.chairs = (ctx, y, o = {}) => {
    for (let x = (o.x0 ?? -40); x < 1180; x += o.step || 230) {
      ctx.beginPath(); ctx.roundRect(x - 90, y - 170, 180, 190, 26); fs(ctx, o.color || '#2f3f62', INK, 6);
      ctx.beginPath(); ctx.roundRect(x - 70, y - 150, 140, 60, 18); ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.fill();
    }
  };
  F.church = (ctx, o = {}) => {
    const t = o.t || 0, fy = o.floor ?? 1300;
    ctx.fillStyle = '#e8dcc2'; ctx.fillRect(-500, -500, 2080, fy + 500);
    for (let y = -400; y < fy; y += 90) line(ctx, -500, y, 1580, y, 'rgba(120,90,60,.12)', 3);
    for (const [wx, ww] of [[90, 200], [440, 200], [790, 200]]) {
      const top = 230, bot = 860;
      ctx.save(); ctx.beginPath(); ctx.moveTo(wx, bot); ctx.lineTo(wx, top + ww / 2); ctx.arc(wx + ww / 2, top + ww / 2, ww / 2, Math.PI, 0); ctx.lineTo(wx + ww, bot); ctx.closePath(); ctx.clip();
      const cols = ['#d8433a', '#3f7fc4', '#f2c94c', '#4f9a5a', '#8a4ab0'];
      for (let r = 0; r < 12; r++) for (let c = 0; c < 4; c++) { ctx.fillStyle = cols[(r * 3 + c * 2 + wx) % 5]; ctx.fillRect(wx + c * ww / 4, top + r * 54, ww / 4, 54); }
      for (let c = 1; c < 4; c++) line(ctx, wx + c * ww / 4, top, wx + c * ww / 4, bot, INK, 4);
      for (let r = 1; r < 12; r++) line(ctx, wx, top + r * 54, wx + ww, top + r * 54, INK, 4);
      ctx.restore();
      ctx.beginPath(); ctx.moveTo(wx, bot); ctx.lineTo(wx, top + ww / 2); ctx.arc(wx + ww / 2, top + ww / 2, ww / 2, Math.PI, 0); ctx.lineTo(wx + ww, bot); ctx.closePath(); fs(ctx, null, INK, 8);
      const bg = ctx.createLinearGradient(0, top, 0, fy + 400); bg.addColorStop(0, 'rgba(255,240,200,.22)'); bg.addColorStop(1, 'rgba(255,240,200,0)');
      poly(ctx, [[wx, top + 80], [wx + ww, top + 80], [wx + ww + 280, fy + 400], [wx + 160, fy + 400]]); ctx.fillStyle = bg; ctx.fill();
    }
    // choir benches along the back
    for (const [by, h] of [[fy - 120, 30], [fy - 60, 30]]) { ctx.beginPath(); ctx.rect(-500, by, 2080, h); fs(ctx, C.wood, INK, 5); }
    for (let x = -460; x < 1580; x += 240) { ctx.beginPath(); ctx.rect(x, fy - 120, 24, 120); fs(ctx, C.woodDark, INK, 4); }
    const fg = ctx.createLinearGradient(0, fy, 0, 2400); fg.addColorStop(0, '#a87a4c'); fg.addColorStop(1, '#6e4a2a'); ctx.fillStyle = fg; ctx.fillRect(-500, fy, 2080, 2600);
    for (let k = -12; k < 14; k++) line(ctx, 540 + k * 40, fy, 540 + k * 220, 2400, 'rgba(50,30,15,.3)', 4);
    line(ctx, -500, fy, 1580, fy, INK, 6);
  };
  F.shop = (ctx, o = {}) => {
    const t = o.t || 0, fy = o.floor ?? 1300;
    ctx.fillStyle = '#f2e2c4'; ctx.fillRect(-500, -500, 2080, fy + 500);
    ctx.beginPath(); ctx.rect(140, 140, 800, 110); fs(ctx, '#2f6a5a', INK, 6);
    label(ctx, o.sign || 'TOKO ALAT TULIS', 540, 196, { size: 58, color: '#ffe9b0', stroke: false });
    for (const sy of [430, 640, 850, 1060]) {
      ctx.fillStyle = C.woodDark; ctx.fillRect(-60, sy, 1200, 20); ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.strokeRect(-60, sy, 1200, 20);
      for (let k = 0; k < 11; k++) {
        const bx = -30 + k * 104, bh = 90 + (k * 37 + sy) % 60;
        if (o.notes && sy === 640 && k >= 3 && k <= 7) { F.pad(ctx, bx + 46, sy - 62, 0.42, { color: NOTE_COLORS[k % NOTE_COLORS.length] }); continue; }
        ctx.beginPath(); ctx.rect(bx, sy - bh, 88, bh); fs(ctx, ['#c86a4a', '#4a7ac8', '#e8c547', '#7aa85a', '#b06ac8'][(k + sy) % 5], INK, 4);
        ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.fillRect(bx + 14, sy - bh + 18, 60, 14);
      }
    }
    if (o.notes) { ctx.save(); ctx.translate(820, 520); ctx.rotate(0.08); ctx.beginPath(); ctx.rect(-80, -34, 160, 68); fs(ctx, '#ffffff', INK, 4); label(ctx, o.tag || 'BARU!', 0, 2, { size: 40, color: '#e0303a', stroke: false }); ctx.restore(); }
    const fg = ctx.createLinearGradient(0, fy, 0, 2400); fg.addColorStop(0, '#d8cbb0'); fg.addColorStop(1, '#a8987c'); ctx.fillStyle = fg; ctx.fillRect(-500, fy, 2080, 2600);
    for (let r = 0; r < 10; r++) for (let k = -6; k < 12; k++) if ((r + k) % 2) { const q = r / 10; ctx.fillStyle = 'rgba(60,40,20,.16)'; ctx.fillRect(540 + (k - 3) * (80 + q * 160), fy + q * q * 900, 80 + q * 160, 20 + q * 90); }
    line(ctx, -500, fy, 1580, fy, INK, 6);
  };
  F.town = (ctx, o = {}) => {
    const t = o.t || 0, gy = o.ground ?? 1250;
    D.sky(ctx, ['#6fb6ea', '#bfe2f6', '#f4ead2'], -500, -500, 2080, gy + 500);
    if (o.sun !== false) D.sun(ctx, 860, 250, 70, t, '255,236,170');
    for (let i = 0; i < 3; i++) D.cloud(ctx, ((i * 560 + 160 + t * 9) % 1900) - 400, 230 + i * 110, 0.8);
    const fronts = [['#b8573a', 'TOKO'], ['#e8c547', 'KAFE'], ['#4a7ac8', 'APOTEK'], ['#7aa85a', 'BUKU'], ['#c86a8a', 'RADIO'], ['#8a6a4a', 'BANK']];
    for (let i = -1; i < 6; i++) {
      const [col, nm] = fronts[(i + 6) % 6], x = i * 240 - 120, h = 520 + (i % 2) * 90;
      ctx.beginPath(); ctx.rect(x, gy - h, 230, h); fs(ctx, col, INK, 5);
      ctx.beginPath(); ctx.rect(x + 20, gy - h + 30, 190, 60); fs(ctx, '#f8f2e2', INK, 4); label(ctx, nm, x + 115, gy - h + 61, { size: 34, color: INK, stroke: false });
      for (let w = 0; w < 2; w++) { ctx.beginPath(); ctx.rect(x + 28 + w * 96, gy - h + 120, 78, 90); fs(ctx, '#bfe0f0', INK, 4); }
      ctx.beginPath(); ctx.rect(x + 20, gy - 230, 130, 170); fs(ctx, '#cfe6f2', INK, 4);
      ctx.beginPath(); ctx.rect(x + 160, gy - 200, 54, 200); fs(ctx, shade(col, -0.3), INK, 4);
      for (let k = 0; k < 5; k++) { poly(ctx, [[x + k * 46, gy - 260], [x + (k + 1) * 46, gy - 260], [x + (k + 1) * 46 + 6, gy - 220], [x + k * 46 + 6, gy - 220]]); fs(ctx, k % 2 ? '#ffffff' : '#d8433a', INK, 3); }
    }
    if (o.banner) { line(ctx, 60, gy - 640, 1020, gy - 640, INK, 4); ctx.beginPath(); ctx.rect(200, gy - 640, 680, 90); fs(ctx, '#fff7d8', INK, 5); label(ctx, o.banner, 540, gy - 594, { size: 48, color: '#c8243c', stroke: false }); }
    ctx.fillStyle = '#b8b0a2'; ctx.fillRect(-500, gy, 2080, 160); line(ctx, -500, gy, 1580, gy, INK, 5); line(ctx, -500, gy + 160, 1580, gy + 160, INK, 5);
    ctx.fillStyle = '#5a5e64'; ctx.fillRect(-500, gy + 160, 2080, 2400);
    for (let x = -480; x < 1600; x += 220) { ctx.fillStyle = '#f2e8c8'; ctx.fillRect(x, gy + 420, 120, 18); }
  };
  F.office = (ctx, o = {}) => {
    const t = o.t || 0, fy = o.floor ?? 1300, n = o.n ?? 26;
    ctx.fillStyle = '#e8dfc8'; ctx.fillRect(-500, -500, 2080, fy + 500);
    // window with blinds
    ctx.beginPath(); ctx.rect(-120, 240, 260, 520); fs(ctx, '#bfe0f0', INK, 7);
    for (let k = 0; k < 14; k++) line(ctx, -120, 262 + k * 36, 140, 262 + k * 36, '#d8d0bc', 14);
    // corkboard
    ctx.beginPath(); ctx.rect(170, 220, 860, 760); fs(ctx, '#c49a62', '#7a5634', 16);
    for (let k = 0; k < 60; k++) { ell(ctx, 190 + r2(k, 7) * 820, 240 + r2(k, 8) * 720, 4, 3); ctx.fillStyle = 'rgba(90,60,30,.35)'; ctx.fill(); }
    const hole = o.hole;
    for (let k = 0; k < n; k++) {
      const x = 230 + (k % 6) * 140 + (r2(k, 1) - 0.5) * 40, y = 290 + Math.floor(k / 6) * 150 + (r2(k, 2) - 0.5) * 40;
      if (hole && Math.hypot(x - hole[0], y - hole[1]) < hole[2]) continue;
      if (x > 1000 || y > 960) continue;
      const fl = Math.sin(t * 3 + k) * 0.03;
      F.note(ctx, x, y, 0.55, { color: NOTE_COLORS[k % NOTE_COLORS.length], rot: (r2(k, 3) - 0.5) * 0.4 + fl, text: o.words ? o.words[k % o.words.length] : null, size: 46 });
    }
    // desk + beige computer
    ctx.beginPath(); ctx.rect(-500, fy - 140, 2080, 24); fs(ctx, '#8a6a4a', INK, 5);
    ctx.beginPath(); ctx.rect(-500, fy - 116, 2080, 116); fs(ctx, '#a8845a', INK, 5);
    ctx.beginPath(); ctx.roundRect(830, fy - 380, 230, 200, 14); fs(ctx, '#e8e0c8', INK, 6);
    ctx.beginPath(); ctx.roundRect(856, fy - 356, 178, 140, 10); fs(ctx, '#2a4a3a', INK, 5);
    ctx.fillStyle = '#7aff9a'; ctx.font = '700 22px monospace'; ctx.textAlign = 'left'; ctx.fillText('C:\\>_', 872, fy - 320);
    ctx.beginPath(); ctx.rect(860, fy - 180, 170, 40); fs(ctx, '#d8d0b8', INK, 5);
    F.note(ctx, 840, fy - 360, 0.3, { rot: -0.3, lines: false, shadow: false }); F.note(ctx, 1050, fy - 300, 0.3, { color: C.pink, rot: 0.3, lines: false, shadow: false });
    // plant
    ctx.beginPath(); ctx.moveTo(-10, fy - 140); ctx.lineTo(10, fy - 250); ctx.lineTo(110, fy - 250); ctx.lineTo(130, fy - 140); ctx.closePath(); fs(ctx, '#c86a4a', INK, 5);
    for (let k = 0; k < 6; k++) { const a = -Math.PI / 2 + (k - 2.5) * 0.4 + Math.sin(t * 1.5 + k) * 0.04; ell(ctx, 60 + Math.cos(a) * 80, fy - 260 + Math.sin(a) * 80, 22, 50, a + Math.PI / 2); fs(ctx, '#5a9a4a', INK, 4); }
    const fg = ctx.createLinearGradient(0, fy, 0, 2400); fg.addColorStop(0, '#7a8a9a'); fg.addColorStop(1, '#4a5a6a'); ctx.fillStyle = fg; ctx.fillRect(-500, fy, 2080, 2600);
    line(ctx, -500, fy, 1580, fy, INK, 6);
  };

  // ------------------------------------------------------------------ co-star: the sticky note
  F.focus = (o, part = 'body') => [o.x, o.y - (o.jump || 0) - (part === 'face' ? 195 : 180) * (o.s || 1)];
  F.buddy = (ctx, o) => {
    const t = o.t || 0, s = o.s || 1, ex = o.expr || 'neutral', seed = o.seed || 0, col = o.color || C.note;
    const jump = (o.jump || 0) / s, shK = 1 / (1 + jump / 240);
    ctx.save(); ctx.translate(o.x, o.y); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    const LT = D.light;
    ctx.fillStyle = `rgba(${LT ? LT.tint || '20,30,70' : '0,0,0'},${(LT ? LT.alpha ?? 0.28 : 0.22) * shK})`;
    ell(ctx, LT ? Math.sign(LT.dx || 1) * 26 : 0, 4, 110 * shK, 16 * shK); ctx.fill();
    ctx.translate(0, -jump);
    if (o.lean) ctx.rotate(o.lean);
    if (o.flip) ctx.scale(-1, 1);
    const sq = o.squash || 1; if (sq !== 1) ctx.scale(1 / Math.sqrt(sq), sq);
    if (o.shake) ctx.translate(noise1(t * 31 + seed) * o.shake * 12, noise1(t * 29 + seed + 5) * o.shake * 8);
    // legs
    const wk = o.walk ? Math.sin(t * 11 + seed) * 20 : 0;
    for (const d of [-1, 1]) { line(ctx, d * 42, -62, d * 42 + wk * d, -12, INK, 13); ell(ctx, d * 42 + wk * d + d * 6, -8, 20, 10); ctx.fillStyle = INK; ctx.fill(); }
    const bob = o.walk ? -Math.abs(Math.sin(t * 11 + seed)) * 10 : Math.sin(t * 2.4 + seed) * 4;
    ctx.translate(0, bob);
    if (o.tilt) { ctx.translate(0, -180); ctx.rotate(o.tilt); ctx.translate(0, 180); }
    // arms (behind the body edge)
    const arm = (side, a) => {
      const sx = side * 112, sy = -190, L = 92, hx = sx + side * Math.sin(a) * L, hy = sy + Math.cos(a) * L;
      line(ctx, sx, sy, hx, hy, INK, 14);
      ell(ctx, hx, hy, 15, 15); fs(ctx, '#ffffff', INK, 5);
    };
    arm(-1, o.armL ?? 0.35); arm(1, o.armR ?? 0.35);
    // body: the note, with a peeling corner
    const pe = clamp(o.peel || 0), cr = 26 + pe * 100;
    ctx.beginPath(); ctx.moveTo(-122, -302); ctx.lineTo(122, -302); ctx.lineTo(122, -58 - cr); ctx.lineTo(122 - cr, -58); ctx.lineTo(-122, -58); ctx.closePath();
    const bg = ctx.createLinearGradient(-120, -300, 120, -60); bg.addColorStop(0, shade(col, 0.12)); bg.addColorStop(1, shade(col, -0.08)); fs(ctx, bg, INK, 7);
    ctx.fillStyle = 'rgba(0,0,0,.07)'; ctx.fillRect(-118, -298, 236, 34); // adhesive band
    poly(ctx, [[122, -58 - cr], [122 - cr, -58], [122 - cr * 0.96, -58 - cr * 0.96]]); fs(ctx, shade(col, -0.2), INK, 5);
    // face
    const es = o.eyeScale || (ex === 'shock' ? 1.45 : 1), look = clamp(o.look ?? 0, -1, 1), ey = -205, my = -142;
    const blink = ((t + seed * 1.3) % 3.6) < 0.11 && ['neutral', 'determined', 'smug'].includes(ex);
    if (o.blush || ex === 'happy' || ex === 'laugh') for (const sd of [-1, 1]) { ell(ctx, sd * 78, -160, 20, 11); ctx.fillStyle = 'rgba(255,110,120,.45)'; ctx.fill(); }
    for (const sd of [-1, 1]) {
      const ex0 = sd * 44, er = 25 * es;
      ctx.save(); ctx.translate(ex0, ey - (es - 1) * 10);
      ctx.lineWidth = 7; ctx.strokeStyle = INK;
      if (ex === 'happy' || ex === 'laugh' || blink) { ctx.beginPath(); ctx.moveTo(-er * 0.8, 4); ctx.quadraticCurveTo(0, blink ? 10 : -er, er * 0.8, 4); ctx.stroke(); }
      else if (ex === 'cry') { ctx.beginPath(); ctx.moveTo(-er * 0.8, -2); ctx.quadraticCurveTo(0, 10, er * 0.8, -2); ctx.stroke(); const q = (t * 2 + (sd > 0 ? 0.5 : 0)) % 1; ctx.beginPath(); ctx.moveTo(0, 10); ctx.quadraticCurveTo(sd * 8, 40 + q * 30, sd * 4, 80); ctx.lineWidth = 9; ctx.strokeStyle = 'rgba(110,180,255,.9)'; ctx.stroke(); }
      else if (ex === 'sleepy') { ctx.beginPath(); ctx.moveTo(-er * 0.8, 2); ctx.lineTo(er * 0.8, 2); ctx.stroke(); }
      else {
        ell(ctx, 0, 0, er, er * 1.1); fs(ctx, '#ffffff', INK, 6);
        const pr = ex === 'shock' ? 7 : 12;
        ell(ctx, look * er * 0.4 + (ex === 'smug' ? sd * 2 : 0), 3, pr, pr * 1.1); ctx.fillStyle = INK; ctx.fill();
        ell(ctx, look * er * 0.4 - pr * 0.35, -pr * 0.4, 3.5, 3.5); ctx.fillStyle = '#fff'; ctx.fill();
        if (ex === 'smug') { ctx.beginPath(); ctx.ellipse(0, 0, er + 3, er * 1.1 + 3, 0, Math.PI, 0); ctx.closePath(); fs(ctx, shade(col, -0.12), INK, 6); }
      }
      ctx.restore();
      // brows
      const br = { sad: [-12, 10], cry: [-12, 10], determined: [12, -8], shock: [-2, -2], smug: [6, -2] }[ex];
      if (br) { const by = ey - 36 * es - 8; line(ctx, sd * 20, by + br[0] * (sd > 0 ? 1 : 1) * 0.5 + (sd > 0 ? 0 : 0), sd * 66, by + br[1] * 0.5, INK, 8); }
    }
    ctx.lineWidth = 7; ctx.strokeStyle = INK;
    switch (ex) {
      case 'happy': ctx.beginPath(); ctx.moveTo(-34, my); ctx.quadraticCurveTo(0, my + 34, 34, my); ctx.stroke(); break;
      case 'laugh': { const op = 0.7 + 0.3 * Math.abs(Math.sin(t * 20)); ctx.beginPath(); ctx.moveTo(-40, my - 6); ctx.quadraticCurveTo(0, my + 54 * op, 40, my - 6); ctx.closePath(); fs(ctx, '#7a1e2a', INK, 6); ell(ctx, 0, my + 18 * op, 16, 9); ctx.fillStyle = '#ff8a9a'; ctx.fill(); break; }
      case 'smug': ctx.beginPath(); ctx.moveTo(-30, my + 4); ctx.quadraticCurveTo(6, my + 14, 34, my - 12); ctx.stroke(); break;
      case 'shock': ell(ctx, 0, my + 10, 18, 24); fs(ctx, '#7a1e2a', INK, 6); break;
      case 'sad': ctx.beginPath(); ctx.moveTo(-30, my + 14); ctx.quadraticCurveTo(0, my - 10, 30, my + 14); ctx.stroke(); break;
      case 'cry': { const op = 0.6 + 0.4 * Math.abs(Math.sin(t * 9)); ctx.beginPath(); ctx.moveTo(-32, my + 18); ctx.quadraticCurveTo(0, my - 16 * op, 32, my + 18); ctx.quadraticCurveTo(0, my + 4, -32, my + 18); fs(ctx, '#7a1e2a', INK, 6); break; }
      case 'determined': ctx.beginPath(); ctx.roundRect(-30, my - 6, 60, 22, 7); fs(ctx, '#ffffff', INK, 6); break;
      case 'sleepy': ell(ctx, 0, my + 6, 10, 8); fs(ctx, '#7a1e2a', INK, 5); break;
      default: ctx.beginPath(); ctx.moveTo(-24, my + 2); ctx.quadraticCurveTo(0, my + 16, 24, my + 2); ctx.stroke();
    }
    if (o.sweat) { const q = (t * 1.2) % 1; ctx.beginPath(); ctx.moveTo(102, -260 + q * 50); ctx.quadraticCurveTo(114, -238 + q * 50, 102, -230 + q * 50); ctx.quadraticCurveTo(90, -238 + q * 50, 102, -260 + q * 50); fs(ctx, 'rgba(150,210,255,.95)', INK, 3); }
    ctx.restore();
  };

  D.office = F;
})(typeof window !== 'undefined' ? window : globalThis);
