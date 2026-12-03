/* =========================================================================
 * packs/sixties.js — 1966 London pack (the stolen World Cup trophy & Pickles)
 *   X.street     sky, brick terraced houses (bay windows, chimneys), pavement,
 *                road, hedge, red phone box, lamp post, Mini-style car
 *                o: ground, scroll, phone (x|false), car (x|false), hedge (x|false)
 *   X.hedge      hedge row (x, y, w, h)          X.phonebox   red phone box
 *   X.car        Mini-style car (x, y, s, o.color)
 *   X.hall       exhibition hall interior (panels, stamp frames, columns);
 *                o.case [x, y, s, {trophy, open}]
 *   X.case       glass display case on a plinth; o.trophy bool, o.open 0..1
 *   X.trophy     generic golden winged-figure cup (o.glow)
 *   X.parcel     newspaper-wrapped parcel; o.open 0..1 peels it to show the cup
 *   X.office     police detective office (desk, typewriter, lamp, blinds)
 *   X.note       ransom note with cut-out letters
 *   X.paper      newspaper broadsheet {x, y, s, rot, masthead, headline}
 *   X.stadium    stands with crowd, pitch, floodlights, confetti (o.confetti)
 *   X.banquet    hotel banquet room (+ table unless o.table === false)
 *   X.table      banquet table with 5 plates at x = 80 + k*230 (o.lick index)
 *   X.crate      dog-food crate ("365")       X.medal   medal on ribbon
 *   X.clapper    film clapperboard
 *   X.dog        the co-star: PICKLES, small black-and-white collie mix
 *                o: x,y(feet) s t seed flip walk run sniff(0..1) wag expr look
 *                   jump squash lean shake medal tongue eyeScale headScale
 *                expr: neutral happy sniff proud shock smug angry lick wink sad
 *   X.focus(o, part)  framing helper for X.dog ('head' | 'body')
 * Hats added: 'bobby' (police custodian helmet), 'trilby', 'flatcap'.
 * Story space 1080 x 1920. Facing: right.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, lerp, ease, rnd, noise1 } = root.ENG;
  const D = root.D, INK = D.INK, { ell, poly, fs, line, shade, label } = D;
  const r2 = (i, j = 0) => rnd(i * 13.7 + j * 91.3 + 0.5);
  const TAU = Math.PI * 2;
  const C = {
    sky1: '#7fb8e6', sky2: '#cfe5f4', sky3: '#f3efe2', brick: '#b5523a', brickDark: '#8e3e2c', brickLight: '#cc6a4e',
    stone: '#e9e2d0', slate: '#55606e', pave: '#b9b4aa', road: '#5a5a62', hedge: '#4f8a3e', hedgeDark: '#3a6c2e',
    red: '#d22630', gold: '#f2c23c', goldDark: '#b88a16', goldLight: '#fff0a8', paper: '#efe8d6',
    pitch: '#4ea84a', pitchDark: '#3f9440', white: '#f7f5ef', navy: '#1f2a44',
  };
  const X = { C };

  // ------------------------------------------------------------------ hats
  const baseHat = D.hat;
  D.hat = function (ctx, hat, t) {
    if (hat === 'bobby') { // custodian helmet
      ctx.beginPath(); ctx.moveTo(-74, -50); ctx.quadraticCurveTo(-84, -150, -20, -178); ctx.quadraticCurveTo(0, -192, 20, -178); ctx.quadraticCurveTo(84, -150, 74, -50); ctx.closePath(); fs(ctx, '#1b2238', INK, 5);
      ell(ctx, 0, -52, 92, 16); fs(ctx, '#141a2c', INK, 5);
      ell(ctx, 0, -190, 12, 9); fs(ctx, '#c9cdd6', INK, 3);
      ctx.beginPath(); ctx.moveTo(0, -132); for (let k = 1; k <= 10; k++) { const a = -Math.PI / 2 + (k * Math.PI) / 5, rr = k % 2 ? 9 : 20; ctx.lineTo(Math.cos(a) * rr, -112 + Math.sin(a) * rr); } ctx.closePath(); fs(ctx, '#d8dce4', INK, 2);
      line(ctx, -70, -70, 70, -70, 'rgba(255,255,255,.18)', 4);
    } else if (hat === 'trilby') {
      ell(ctx, 0, -60, 112, 18); fs(ctx, '#5a5448', INK, 5);
      ctx.beginPath(); ctx.moveTo(-62, -62); ctx.quadraticCurveTo(-66, -128, -14, -124); ctx.lineTo(0, -112); ctx.lineTo(14, -124); ctx.quadraticCurveTo(66, -128, 62, -62); ctx.closePath(); fs(ctx, '#6a6456', INK, 5);
      ctx.fillStyle = '#2e2a24'; ctx.fillRect(-62, -82, 124, 16); ctx.strokeRect(-62, -82, 124, 16);
    } else if (hat === 'flatcap') {
      ctx.beginPath(); ctx.moveTo(-86, -48); ctx.quadraticCurveTo(-92, -122, 0, -120); ctx.quadraticCurveTo(80, -118, 96, -70); ctx.quadraticCurveTo(130, -60, 128, -48); ctx.closePath(); fs(ctx, '#6e6656', INK, 5);
      for (let k = 0; k < 5; k++) line(ctx, -70 + k * 34, -110, -76 + k * 36, -54, 'rgba(0,0,0,.12)', 3);
    } else baseHat(ctx, hat, t);
  };

  // ------------------------------------------------------------------ street furniture
  X.hedge = (ctx, x, y, w = 600, h = 180, t = 0) => {
    ctx.beginPath(); ctx.moveTo(x, y);
    const n = Math.max(4, Math.round(w / 70));
    for (let k = 0; k <= n; k++) { const xx = x + (k / n) * w; ctx.quadraticCurveTo(xx - w / n / 2, y - h - 30 - r2(k, 3) * 20, xx, y - h + r2(k, 5) * 18); }
    ctx.lineTo(x + w, y); ctx.closePath(); fs(ctx, C.hedge, INK, 6);
    for (let k = 0; k < n * 3; k++) { const xx = x + 20 + r2(k, 1) * (w - 40), yy = y - 20 - r2(k, 2) * (h - 30); ell(ctx, xx, yy, 18, 12); ctx.fillStyle = k % 2 ? C.hedgeDark : 'rgba(255,255,220,.16)'; ctx.fill(); }
  };
  X.phonebox = (ctx, x, y, s = 1) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.beginPath(); ctx.rect(-70, -440, 140, 440); fs(ctx, C.red, INK, 6);
    ctx.beginPath(); ctx.moveTo(-82, -440); ctx.quadraticCurveTo(0, -500, 82, -440); ctx.closePath(); fs(ctx, C.red, INK, 6);
    ctx.beginPath(); ctx.rect(-60, -420, 120, 30); fs(ctx, '#f4f0e0', INK, 3);
    label(ctx, 'TELEPHONE', 0, -405, { size: 18, color: '#1c1a20', stroke: false });
    for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) { ctx.beginPath(); ctx.rect(-48 + c * 33, -370 + r * 62, 28, 52); fs(ctx, '#bcd8e6', INK, 3); }
    ctx.beginPath(); ctx.rect(-78, -14, 156, 14); fs(ctx, shade(C.red, -0.2), INK, 4);
    ctx.restore();
  };
  X.car = (ctx, x, y, s = 1, o = {}) => {
    const col = o.color || '#3f7fc4';
    ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip ? -1 : 1), s); ctx.lineJoin = 'round';
    ctx.fillStyle = 'rgba(0,0,0,.2)'; ell(ctx, 0, 4, 230, 18); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-220, -50); ctx.quadraticCurveTo(-226, -120, -170, -126); ctx.lineTo(170, -126); ctx.quadraticCurveTo(226, -120, 220, -50); ctx.lineTo(220, -30); ctx.lineTo(-220, -30); ctx.closePath(); fs(ctx, col, INK, 6);
    ctx.beginPath(); ctx.moveTo(-150, -126); ctx.lineTo(-120, -210); ctx.lineTo(120, -210); ctx.lineTo(150, -126); ctx.closePath(); fs(ctx, '#f4f2ea', INK, 6); // white roof
    for (const [a, b] of [[-136, -10], [10, 136]]) { ctx.beginPath(); ctx.moveTo(a, -130); ctx.lineTo(a + (a < 0 ? 22 : 0), -196); ctx.lineTo(b - (b > 0 ? 22 : 0), -196); ctx.lineTo(b, -130); ctx.closePath(); fs(ctx, '#bfe0f0', INK, 4); }
    ell(ctx, 200, -78, 16, 16); fs(ctx, '#fff7c8', INK, 4); ell(ctx, -206, -78, 10, 12); fs(ctx, '#e04040', INK, 3);
    for (const wx of [-140, 140]) { ell(ctx, wx, -30, 42, 42); fs(ctx, '#1f1f22', INK, 5); ell(ctx, wx, -30, 20, 20); fs(ctx, '#c8ccd2', INK, 4); }
    ctx.restore();
  };
  const lamp = (ctx, x, base, h = 520) => {
    line(ctx, x, base, x, base - h, INK, 14); line(ctx, x, base, x, base - h, '#3a4250', 8);
    ctx.beginPath(); ctx.moveTo(x - 30, base - h); ctx.lineTo(x + 30, base - h); ctx.lineTo(x + 20, base - h - 60); ctx.lineTo(x - 20, base - h - 60); ctx.closePath(); fs(ctx, '#fff1b8', INK, 5);
    poly(ctx, [[x - 34, base - h - 60], [x + 34, base - h - 60], [x, base - h - 90]]); fs(ctx, '#3a4250', INK, 4);
  };
  const terrace = (ctx, x, base, w, i) => {
    const h = 560;
    ctx.beginPath(); ctx.rect(x, base - h, w, h); fs(ctx, i % 3 === 1 ? C.brickLight : C.brick, INK, 5);
    ctx.save(); ctx.globalAlpha = 0.18; for (let yy = base - h + 22; yy < base; yy += 22) line(ctx, x, yy, x + w, yy, '#5a2a1a', 2); ctx.restore();
    // roof + chimney
    poly(ctx, [[x - 6, base - h], [x + w + 6, base - h], [x + w - 30, base - h - 80], [x + 30, base - h - 80]]); fs(ctx, C.slate, INK, 5);
    ctx.beginPath(); ctx.rect(x + w * 0.65, base - h - 150, 50, 90); fs(ctx, C.brickDark, INK, 4); ctx.beginPath(); ctx.rect(x + w * 0.65 + 8, base - h - 172, 14, 24); fs(ctx, '#c86a3a', INK, 3); ctx.beginPath(); ctx.rect(x + w * 0.65 + 28, base - h - 168, 14, 20); fs(ctx, '#c86a3a', INK, 3);
    // upstairs windows
    for (const k of [0, 1]) { const wx = x + 28 + k * (w / 2 - 6); ctx.beginPath(); ctx.rect(wx, base - h + 50, w / 2 - 60, 120); fs(ctx, C.stone, INK, 4); ctx.beginPath(); ctx.rect(wx + 8, base - h + 58, w / 2 - 76, 104); fs(ctx, '#9ec4dc', INK, 3); line(ctx, wx + (w / 2 - 60) / 2, base - h + 58, wx + (w / 2 - 60) / 2, base - h + 162, INK, 3); }
    // bay window downstairs + door
    const bx = x + 24, bw = w * 0.52;
    ctx.beginPath(); ctx.moveTo(bx, base - 40); ctx.lineTo(bx, base - 280); ctx.lineTo(bx + bw, base - 280); ctx.lineTo(bx + bw, base - 40); ctx.closePath(); fs(ctx, C.stone, INK, 5);
    for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.rect(bx + 12 + k * (bw - 24) / 3, base - 262, (bw - 24) / 3 - 10, 150); fs(ctx, '#a8cce2', INK, 3); }
    const dx = x + w * 0.66, dcol = ['#2f6a4a', '#1f3a6a', '#8a2a2a', '#e8c547'][i % 4];
    ctx.beginPath(); ctx.rect(dx, base - 250, w * 0.24, 250); fs(ctx, dcol, INK, 5); ell(ctx, dx + w * 0.2, base - 120, 5, 5); fs(ctx, C.gold, INK, 2);
    ctx.beginPath(); ctx.arc(dx + w * 0.12, base - 250, w * 0.12, Math.PI, 0); fs(ctx, '#c8e0ee', INK, 4);
  };
  X.street = (ctx, o = {}) => {
    const t = o.t || 0, gy = o.ground ?? 1250, sc = o.scroll || 0;
    D.sky(ctx, o.sky || [C.sky1, C.sky2, C.sky3], -500, -500, 2080, gy + 500);
    for (let i = 0; i < 3; i++) D.cloud(ctx, ((i * 600 + 150 + t * 10 - sc * 0.1) % 1900) - 400, 200 + i * 110, 0.8);
    for (let i = -2; i < 7; i++) terrace(ctx, i * 300 - 220 - sc * 0.6, gy - 60, 300, i + 6);
    // pavement + kerb + road
    ctx.fillStyle = C.pave; ctx.fillRect(-500, gy - 60, 2080, 240); for (let x = -500 - (sc * 0.6) % 120; x < 1600; x += 120) line(ctx, x, gy - 60, x - 30, gy + 180, 'rgba(0,0,0,.12)', 3);
    ctx.fillStyle = '#8f8a82'; ctx.fillRect(-500, gy + 180, 2080, 22);
    const g = ctx.createLinearGradient(0, gy + 200, 0, 2400); g.addColorStop(0, C.road); g.addColorStop(1, '#3e3e46'); ctx.fillStyle = g; ctx.fillRect(-500, gy + 202, 2080, 2400);
    for (let x = -500 - (sc % 260); x < 1600; x += 260) { ctx.fillStyle = '#f4f2ea'; ctx.fillRect(x, gy + 520, 140, 16); }
    if (o.phone !== false) X.phonebox(ctx, (o.phone ?? 860) - sc * 0.6, gy - 40, 0.9);
    lamp(ctx, (o.lampX ?? 180) - sc * 0.6, gy - 40);
    if (o.hedge !== false) X.hedge(ctx, (o.hedge ?? -200) - sc * 0.6, gy + 40, o.hedgeW || 760, 200, t);
    if (o.car !== false && o.car !== undefined) X.car(ctx, o.car - sc * 0.6, gy + 300, 1, { color: o.carColor });
  };

  // ------------------------------------------------------------------ trophy, case, parcel
  X.trophy = (ctx, x, y, s = 1, o = {}) => {
    const t = o.t || 0;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round';
    if (o.glow) { const g = ctx.createRadialGradient(0, -160, 10, 0, -160, 300); g.addColorStop(0, `rgba(255,230,120,${0.55 * o.glow})`); g.addColorStop(1, 'rgba(255,230,120,0)'); ctx.fillStyle = g; ctx.fillRect(-320, -480, 640, 640); }
    const gold = ctx.createLinearGradient(-90, 0, 90, 0); gold.addColorStop(0, C.goldLight); gold.addColorStop(0.45, C.gold); gold.addColorStop(1, C.goldDark);
    // base (blue-grey stone) + gold band
    ctx.beginPath(); ctx.moveTo(-78, 0); ctx.lineTo(-62, -70); ctx.lineTo(62, -70); ctx.lineTo(78, 0); ctx.closePath(); fs(ctx, '#3f5a7a', INK, 5);
    ctx.beginPath(); ctx.rect(-66, -84, 132, 16); fs(ctx, gold, INK, 4);
    // winged figure holding the cup aloft
    ctx.beginPath(); ctx.moveTo(-34, -84); ctx.quadraticCurveTo(-44, -170, -10, -220); ctx.lineTo(10, -220); ctx.quadraticCurveTo(44, -170, 34, -84); ctx.closePath(); fs(ctx, gold, INK, 5);
    for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sd * 12, -200); ctx.quadraticCurveTo(sd * 90, -230, sd * 74, -330); ctx.quadraticCurveTo(sd * 50, -260, sd * 16, -232); ctx.closePath(); fs(ctx, gold, INK, 5); for (let k = 0; k < 3; k++) line(ctx, sd * (24 + k * 14), -224 - k * 8, sd * (60 + k * 4), -280 - k * 12, 'rgba(120,80,0,.4)', 3); }
    ell(ctx, 0, -236, 16, 16); fs(ctx, gold, INK, 4);
    // octagonal cup
    ctx.beginPath(); ctx.moveTo(-56, -330); ctx.lineTo(56, -330); ctx.lineTo(40, -262); ctx.lineTo(-40, -262); ctx.closePath(); fs(ctx, gold, INK, 5);
    ell(ctx, 0, -330, 56, 12); fs(ctx, C.goldDark, INK, 4);
    ell(ctx, -22, -300, 8, 22); ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.fill();
    if (o.glow) for (let k = 0; k < 4; k++) { const a = t * 2 + k * TAU / 4, rr = 150 + Math.sin(t * 3 + k) * 20; const sx = Math.cos(a) * rr, sy = -180 + Math.sin(a) * rr * 0.8; ctx.save(); ctx.translate(sx, sy); ctx.rotate(t * 3); ctx.beginPath(); for (let j = 0; j < 8; j++) { const aa = j * TAU / 8, q = j % 2 ? 5 : 16; ctx.lineTo(Math.cos(aa) * q, Math.sin(aa) * q); } ctx.closePath(); fs(ctx, '#fff6c8', null); ctx.restore(); }
    ctx.restore();
  };
  X.case = (ctx, x, y, s = 1, o = {}) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.beginPath(); ctx.rect(-130, -260, 260, 260); fs(ctx, '#6a4a32', INK, 6); // plinth
    ctx.beginPath(); ctx.rect(-150, -290, 300, 34); fs(ctx, '#7a5a3e', INK, 5);
    label(ctx, o.plaque || 'JULES RIMET', 0, -140, { size: 26, color: '#f2c23c', stroke: false });
    if (o.trophy) X.trophy(ctx, 0, -290, 0.9, { t: o.t, glow: o.glow });
    // glass box (lid lifts with o.open)
    const lift = (o.open || 0) * 160;
    ctx.save(); ctx.translate(0, -lift);
    ctx.beginPath(); ctx.rect(-130, -650, 260, 360); ctx.fillStyle = 'rgba(200,230,250,.22)'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke();
    line(ctx, -100, -620, -60, -540, 'rgba(255,255,255,.7)', 6); line(ctx, -80, -620, -56, -575, 'rgba(255,255,255,.5)', 4);
    ctx.restore();
    ctx.restore();
  };
  X.parcel = (ctx, x, y, s = 1, o = {}) => {
    const op = clamp(o.open || 0);
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round';
    ctx.fillStyle = 'rgba(0,0,0,.18)'; ell(ctx, 0, 6, 160, 18); ctx.fill();
    if (op > 0) X.trophy(ctx, 0, -10, 0.75 * (0.6 + 0.4 * op), { t: o.t, glow: op });
    // wrapping peels outward
    for (const sd of [-1, 1]) {
      ctx.save(); ctx.translate(sd * 30, 0); ctx.rotate(sd * op * 0.9);
      ctx.beginPath(); ctx.moveTo(-sd * 30 - 120, 0); ctx.lineTo(-sd * 30 - 110, -230); ctx.quadraticCurveTo(-sd * 30, -260, -sd * 30 + 110, -230); ctx.lineTo(-sd * 30 + 120, 0); ctx.closePath();
      if (op < 0.98 || sd > 0) { ctx.save(); ctx.globalAlpha = 1 - op * 0.6; fs(ctx, C.paper, INK, 5); for (let k = 0; k < 6; k++) line(ctx, -sd * 30 - 90, -200 + k * 30, -sd * 30 + (k % 3 === 2 ? 20 : 90), -200 + k * 30, 'rgba(40,40,60,.35)', 6); ctx.restore(); }
      ctx.restore();
      if (op > 0.01) break;
    }
    if (op < 0.05) { line(ctx, -120, -110, 120, -110, '#8a6a3a', 6); label(ctx, 'NEWS', 0, -180, { size: 36, color: '#1c1a20', stroke: false }); }
    ctx.restore();
  };

  // ------------------------------------------------------------------ interiors
  X.hall = (ctx, o = {}) => {
    const fy = o.floor ?? 1320;
    ctx.fillStyle = '#d9c9a4'; ctx.fillRect(-500, -500, 2080, fy + 500);
    for (let x = -500; x < 1600; x += 180) { ctx.beginPath(); ctx.rect(x + 20, fy - 900, 140, 560); fs(ctx, '#cbb88e', 'rgba(60,40,20,.4)', 3); }
    for (const cx of [60, 1020]) { ctx.beginPath(); ctx.rect(cx - 40, -500, 80, fy + 500); fs(ctx, '#e9ddc0', INK, 5); }
    ctx.beginPath(); ctx.moveTo(-500, -150); ctx.quadraticCurveTo(540, -420, 1580, -150); ctx.lineTo(1580, -500); ctx.lineTo(-500, -500); ctx.closePath(); fs(ctx, '#bfa77a', INK, 5); // dome rim
    // stamp frames on the walls
    for (let k = 0; k < 6; k++) { const fx = 120 + (k % 3) * 300, fyy = fy - 820 + Math.floor(k / 3) * 240; ctx.beginPath(); ctx.rect(fx, fyy, 220, 170); fs(ctx, '#f4f0e6', '#6a4a2a', 8); for (let j = 0; j < 6; j++) { ctx.beginPath(); ctx.rect(fx + 16 + (j % 3) * 66, fyy + 16 + Math.floor(j / 3) * 74, 54, 62); fs(ctx, ['#d86a5a', '#5a8ad8', '#e8c547', '#6ab06a'][(j + k) % 4], 'rgba(0,0,0,.4)', 2); } }
    ctx.beginPath(); ctx.rect(300, fy - 1020, 480, 90); fs(ctx, '#1f3a6a', INK, 5); label(ctx, o.banner || 'PAMERAN PERANGKO', 540, fy - 975, { size: 40, color: '#ffffff', stroke: false });
    const g = ctx.createLinearGradient(0, fy, 0, 2400); g.addColorStop(0, '#8a5a3a'); g.addColorStop(1, '#5a3a24'); ctx.fillStyle = g; ctx.fillRect(-500, fy, 2080, 2600);
    for (let k = -10; k < 12; k++) line(ctx, 540 + k * 60, fy, 540 + k * 260, 2400, 'rgba(40,20,10,.25)', 4);
    line(ctx, -500, fy, 1580, fy, INK, 6);
    if (o.case) X.case(ctx, o.case[0], o.case[1], o.case[2] || 1, { t: o.t, ...(o.case[3] || {}) });
  };
  X.office = (ctx, o = {}) => {
    const fy = o.floor ?? 1320;
    ctx.fillStyle = '#8fa4a8'; ctx.fillRect(-500, -500, 2080, fy + 500);
    ctx.fillStyle = '#6f8488'; ctx.fillRect(-500, fy - 360, 2080, 360);
    // window with blinds
    ctx.beginPath(); ctx.rect(560, fy - 1000, 420, 460); fs(ctx, '#d8ecf4', INK, 6);
    for (let k = 0; k < 11; k++) line(ctx, 566, fy - 990 + k * 42, 974, fy - 990 + k * 42, 'rgba(90,80,60,.75)', 14);
    ctx.beginPath(); ctx.rect(100, fy - 900, 320, 100); fs(ctx, C.navy, INK, 5); label(ctx, o.sign || 'POLICE', 260, fy - 850, { size: 52, color: '#ffffff', stroke: false });
    // filing cabinet
    ctx.beginPath(); ctx.rect(-60, fy - 520, 200, 520); fs(ctx, '#7a8088', INK, 5); for (let k = 0; k < 4; k++) { line(ctx, -60, fy - 520 + k * 130, 140, fy - 520 + k * 130, INK, 4); ctx.beginPath(); ctx.rect(10, fy - 470 + k * 130, 60, 16); fs(ctx, '#c9cdd2', INK, 3); }
    const g = ctx.createLinearGradient(0, fy, 0, 2400); g.addColorStop(0, '#6a5a4a'); g.addColorStop(1, '#4a3a2e'); ctx.fillStyle = g; ctx.fillRect(-500, fy, 2080, 2600);
    line(ctx, -500, fy, 1580, fy, INK, 6);
    if (o.desk) { // desk + typewriter + lamp
      const [dx, dy] = o.desk;
      ctx.beginPath(); ctx.rect(dx - 300, dy - 40, 600, 40); fs(ctx, '#7a5232', INK, 6); ctx.beginPath(); ctx.rect(dx - 280, dy, 560, 260); fs(ctx, '#6a4428', INK, 6);
      ctx.beginPath(); ctx.roundRect(dx - 200, dy - 120, 170, 80, 10); fs(ctx, '#3a3e44', INK, 5); ctx.beginPath(); ctx.rect(dx - 180, dy - 170, 130, 60); fs(ctx, '#f4f0e6', INK, 3);
      line(ctx, dx + 160, dy - 40, dx + 200, dy - 200, INK, 8); ctx.beginPath(); ctx.moveTo(dx + 160, dy - 230); ctx.lineTo(dx + 260, dy - 210); ctx.lineTo(dx + 230, dy - 160); ctx.closePath(); fs(ctx, '#2f6a4a', INK, 5);
    }
  };
  X.note = (ctx, x, y, s = 1, o = {}) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || -0.05); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(-230, -290, 480, 600);
    ctx.beginPath(); ctx.rect(-240, -300, 480, 600); fs(ctx, '#f6f2e4', INK, 5);
    const words = o.lines || ['BAYAR', 'ATAU', 'TROFI', 'HILANG'];
    words.forEach((w, i) => { let xx = -((w.length - 1) * 54) / 2; for (let k = 0; k < w.length; k++) { const c = w[k], col = ['#d8433a', '#2f5fa8', '#1c1a20', '#3f8a3a', '#e8a33a'][(i * 3 + k) % 5]; ctx.save(); ctx.translate(xx, -200 + i * 130); ctx.rotate((r2(i * 10 + k) - 0.5) * 0.3); ctx.beginPath(); ctx.rect(-24, -32, 48, 64); fs(ctx, r2(k, i) > 0.5 ? '#ffffff' : '#f0e2b8', 'rgba(0,0,0,.35)', 2); label(ctx, c, 0, 2, { size: 46, color: col, stroke: false }); ctx.restore(); xx += 54; } });
    ctx.restore();
  };
  X.paper = (ctx, o) => {
    const s = o.s || 1;
    ctx.save(); ctx.translate(o.x, o.y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(20,25,60,.3)'; ctx.fillRect(-300, -380, 620, 780);
    ctx.beginPath(); ctx.rect(-310, -400, 620, 780); fs(ctx, C.paper, INK, 5);
    ctx.fillStyle = INK; ctx.font = '900 58px Georgia, "DejaVu Serif", serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(o.masthead || 'THE DAILY NEWS', 0, -330);
    line(ctx, -280, -285, 280, -285, INK, 5); line(ctx, -280, -272, 280, -272, INK, 2);
    ctx.font = '900 54px Inter, "Arial Black", sans-serif';
    const words = (o.headline || '').split(' '); let ln = '', yy = -212; const lines = [];
    for (const w of words) { const tst = ln ? ln + ' ' + w : w; if (ctx.measureText(tst).width > 540) { lines.push(ln); ln = w; } else ln = tst; }
    lines.push(ln); for (const l of lines) { ctx.fillText(l, 0, yy); yy += 60; }
    ctx.save(); ctx.beginPath(); ctx.rect(-280, yy - 10, 560, 280); fs(ctx, '#d8cfba', INK, 4); ctx.clip();
    if (o.picture) { ctx.translate(0, yy + 250); o.picture(ctx); }
    ctx.restore();
    for (let k = 0; k < 4; k++) line(ctx, -280, yy + 300 + k * 22, k === 3 ? 60 : 280, yy + 300 + k * 22, 'rgba(27,26,47,.35)', 8);
    ctx.restore();
  };

  // ------------------------------------------------------------------ celebration
  X.confetti = (ctx, t, o = {}) => {
    const n = o.n || 70, a = o.alpha ?? 1;
    for (let i = 0; i < n; i++) {
      const sp = 0.25 + r2(i, 4) * 0.35, q = (t * sp + r2(i, 1)) % 1;
      const x = r2(i, 2) * 1300 - 110 + Math.sin(t * 2 + i) * 30, y = (o.top ?? -200) + q * (o.h ?? 2300);
      ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.rotate(t * (2 + r2(i, 3) * 4) + i);
      ctx.fillStyle = ['#d22630', '#ffffff', '#2f5fa8', '#f2c23c', '#3fae4a'][i % 5]; ctx.fillRect(-10, -5, 20, 10); ctx.restore();
    }
  };
  X.stadium = (ctx, o = {}) => {
    const t = o.t || 0, hz = o.horizon ?? 1050;
    D.sky(ctx, o.sky || ['#4f8fd0', '#9fc8ec', '#e8f0f4'], -500, -500, 2080, hz + 200);
    // stands (two tiers) with a crowd of dots
    for (const [y0, y1, col] of [[hz - 560, hz - 300, '#5a6270'], [hz - 300, hz, '#4a525e']]) {
      ctx.beginPath(); ctx.moveTo(-500, y1); ctx.lineTo(-500, y0 + 40); ctx.quadraticCurveTo(540, y0 - 40, 1580, y0 + 40); ctx.lineTo(1580, y1); ctx.closePath(); fs(ctx, col, INK, 5);
      for (let i = 0; i < 260; i++) { const x = r2(i, y0) * 2080 - 500, y = lerp(y0 + 50, y1 - 16, r2(i + 9, y0)); const jump = o.cheer ? Math.max(0, Math.sin(t * 9 + i)) * 8 : 0; ell(ctx, x, y - jump, 9, 9); ctx.fillStyle = ['#d22630', '#ffffff', '#2f5fa8', '#f2c88a', '#e8d8b0'][i % 5]; ctx.fill(); }
    }
    ctx.fillStyle = '#2b2f38'; ctx.fillRect(-500, hz - 600, 2080, 44); // roof edge
    for (const lx of [-40, 1120]) { line(ctx, lx, hz - 600, lx, hz - 980, INK, 16); ctx.beginPath(); ctx.rect(lx - 80, hz - 1060, 160, 90); fs(ctx, '#3a3e48', INK, 5); for (let k = 0; k < 6; k++) { ell(ctx, lx - 54 + (k % 3) * 54, hz - 1036 + Math.floor(k / 3) * 40, 18, 14); fs(ctx, '#fff6c8', null); } }
    // pitch
    for (let k = 0; k < 14; k++) { const y0 = hz + k * 90; ctx.fillStyle = k % 2 ? C.pitch : C.pitchDark; ctx.fillRect(-500, y0, 2080, 90); }
    line(ctx, -500, hz + 4, 1580, hz + 4, '#ffffff', 8);
    ctx.beginPath(); ctx.ellipse(540, hz + 520, 380, 130, 0, 0, TAU); ctx.lineWidth = 8; ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.stroke();
    if (o.confetti) X.confetti(ctx, t, { alpha: o.confetti });
  };
  X.banquet = (ctx, o = {}) => {
    const t = o.t || 0, fy = o.floor ?? 1320;
    ctx.fillStyle = '#7a2a3a'; ctx.fillRect(-500, -500, 2080, fy + 500);
    for (let x = -480; x < 1600; x += 160) { ctx.beginPath(); ctx.rect(x, fy - 800, 120, 500); fs(ctx, 'rgba(255,220,150,.08)', 'rgba(255,220,150,.25)', 3); }
    for (const cx of [220, 860]) { line(ctx, cx, -500, cx, 200, INK, 5); for (let k = 0; k < 5; k++) { const a = k / 4 * Math.PI; ell(ctx, cx + Math.cos(a) * 80, 240 + Math.sin(a) * 30, 12, 18); fs(ctx, '#ffd36a', null); } const g = ctx.createRadialGradient(cx, 240, 10, cx, 240, 320); g.addColorStop(0, 'rgba(255,220,150,.3)'); g.addColorStop(1, 'rgba(255,220,150,0)'); ctx.fillStyle = g; ctx.fillRect(cx - 320, -80, 640, 640); }
    ctx.fillStyle = '#5a3a28'; ctx.fillRect(-500, fy, 2080, 2600); line(ctx, -500, fy, 1580, fy, INK, 6);
    if (o.table !== false) X.table(ctx, o.tableY ?? 1560, o);
  };
  /** banquet table with cloth + 5 plates (x 80..1000); o.lick = index of the licked-clean plate */
  X.table = (ctx, ty = 1560, o = {}) => {
    ctx.beginPath(); ctx.rect(-120, ty - 30, 1320, 300); fs(ctx, '#f4f0e6', INK, 6);
    for (let k = 0; k < 8; k++) line(ctx, -100 + k * 170, ty, -110 + k * 170, ty + 260, 'rgba(0,0,0,.08)', 6);
    ctx.beginPath(); ctx.rect(-120, ty - 50, 1320, 26); fs(ctx, '#ffffff', INK, 5);
    for (let k = 0; k < 5; k++) { const px = 80 + k * 230, lick = o.lick === k ? 1 : 0; ell(ctx, px, ty - 40, 70, 18); fs(ctx, '#ffffff', INK, 4); if (!lick) { ell(ctx, px, ty - 44, 34, 9); ctx.fillStyle = ['#c86a3a', '#6ab06a', '#e8c547'][k % 3]; ctx.fill(); } else { ell(ctx, px - 18, ty - 46, 10, 4); ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.fill(); } }
  };
  X.crate = (ctx, x, y, s = 1, o = {}) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.beginPath(); ctx.rect(-150, -220, 300, 220); fs(ctx, '#c89a5a', INK, 6);
    for (let k = 1; k < 3; k++) line(ctx, -150, -220 + k * 73, 150, -220 + k * 73, 'rgba(90,60,20,.5)', 5);
    ctx.beginPath(); ctx.rect(-110, -180, 220, 120); fs(ctx, '#f4f0e6', INK, 4);
    label(ctx, o.text || 'DOG FOOD', 0, -144, { size: 34, color: '#d22630', stroke: false });
    label(ctx, o.sub || '× 365', 0, -94, { size: 40, color: '#1c1a20', stroke: false });
    ctx.restore();
  };
  X.medal = (ctx, x, y, s = 1) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    poly(ctx, [[-20, -70], [20, -70], [10, -16], [-10, -16]]); fs(ctx, '#2f5fa8', INK, 4); line(ctx, 0, -70, 0, -16, '#d22630', 6);
    ell(ctx, 0, 6, 28, 28); fs(ctx, '#d8dce4', INK, 5); ell(ctx, 0, 6, 15, 15); fs(ctx, '#f4f6fa', null);
    ctx.restore();
  };
  X.clapper = (ctx, x, y, s = 1, o = {}) => {
    const op = clamp(o.open ?? 0.5);
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.beginPath(); ctx.rect(-160, -120, 320, 220); fs(ctx, '#2a2a30', INK, 6);
    label(ctx, o.text || 'FILM 1966', 0, -20, { size: 36, color: '#ffffff', stroke: false });
    line(ctx, -140, 40, 140, 40, 'rgba(255,255,255,.5)', 4);
    ctx.save(); ctx.translate(-160, -120); ctx.rotate(-op * 0.5);
    ctx.beginPath(); ctx.rect(0, -50, 320, 50); fs(ctx, '#f4f4f0', INK, 5); for (let k = 0; k < 5; k++) { poly(ctx, [[20 + k * 64, -50], [52 + k * 64, -50], [32 + k * 64, 0], [0 + k * 64, 0]]); ctx.fillStyle = '#2a2a30'; ctx.fill(); }
    ctx.restore(); ctx.restore();
  };

  // ------------------------------------------------------------------ PICKLES
  X.dog = (ctx, o) => {
    const t = o.t || 0, s = o.s || 1, seed = o.seed || 0, ex = o.expr || 'neutral';
    const run = o.run || 0, walk = o.walk ? 1 : 0, mv = Math.max(run, walk * 0.5);
    const ph = t * (7 + run * 9) + seed;
    const jump = (o.jump || 0) / s, shK = 1 / (1 + jump / 200);
    const sniff = clamp(o.sniff || 0);
    ctx.save(); ctx.translate(o.x, o.y); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    const LT = D.light;
    ctx.fillStyle = `rgba(${LT ? LT.tint || '20,30,70' : '0,0,0'},${(LT ? LT.alpha ?? 0.3 : 0.22) * shK})`; ell(ctx, LT ? Math.sign(LT.dx || 1) * 20 : 0, 4, 140 * shK, 16 * shK); ctx.fill();
    ctx.translate(0, -jump);
    if (o.flip) ctx.scale(-1, 1);
    if (o.lean) ctx.rotate(o.lean);
    const sq = o.squash || 1; if (sq !== 1) ctx.scale(1 / Math.sqrt(sq), sq);
    if (o.shake) ctx.translate(noise1(t * 31 + seed) * o.shake * 10, noise1(t * 29 + seed) * o.shake * 6);
    const bob = mv ? -Math.abs(Math.sin(ph)) * 14 * mv : Math.sin(t * 2.6 + seed) * 2;
    const WH = '#f8f6f0', BK = '#24222a';
    // legs (far pair first)
    const leg = (lx, p, col) => { const sw = Math.sin(p) * 26 * mv, lift = Math.max(0, Math.cos(p)) * 18 * mv; line(ctx, lx, -70 + bob, lx + sw, -8 - lift, INK, 26); line(ctx, lx, -70 + bob, lx + sw, -8 - lift, col, 16); ell(ctx, lx + sw + 6, -6 - lift, 17, 10); fs(ctx, col, INK, 4); };
    leg(-58, ph + Math.PI, '#e4e0d6'); leg(66, ph, '#e4e0d6');
    // tail (wags)
    const wag = Math.sin(t * (o.wag ? 18 : 4) + seed) * (o.wag ? 0.55 : 0.18);
    ctx.save(); ctx.translate(-104, -128 + bob); ctx.rotate(-0.4 + wag);
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(-56, -40, -40, -110); ctx.lineWidth = 30; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 20; ctx.strokeStyle = BK; ctx.stroke();
    ell(ctx, -40, -112, 12, 12); ctx.fillStyle = WH; ctx.fill();
    ctx.restore();
    // body
    ctx.save(); ctx.translate(0, bob);
    ell(ctx, 0, -116, 118, 62); fs(ctx, WH, INK, 6);
    ctx.save(); ell(ctx, 0, -116, 118, 62); ctx.clip();
    ctx.beginPath(); ctx.moveTo(-120, -150); ctx.quadraticCurveTo(-30, -200, 60, -168); ctx.quadraticCurveTo(40, -110, -40, -108); ctx.quadraticCurveTo(-100, -104, -120, -120); ctx.closePath(); ctx.fillStyle = BK; ctx.fill(); // black saddle
    ell(ctx, -20, -86, 70, 18); ctx.fillStyle = 'rgba(0,0,0,.06)'; ctx.fill();
    ctx.restore();
    ctx.restore();
    leg(-34, ph, WH); leg(90, ph + Math.PI, WH);
    // collar + medal + head (head dips forward/down when sniffing)
    const hx = lerp(108, 168, sniff), hy = lerp(-196, -70, sniff) + bob;
    ctx.beginPath(); ctx.moveTo(60, -150 + bob); ctx.quadraticCurveTo(lerp(90, 130, sniff), lerp(-190, -120, sniff) + bob, hx - 20, hy + 30); ctx.lineWidth = 64; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 52; ctx.strokeStyle = WH; ctx.stroke(); // neck
    ctx.save(); ctx.translate(lerp(86, 132, sniff), lerp(-170, -100, sniff) + bob); ctx.rotate(-0.6 + sniff * 0.4);
    ctx.beginPath(); ctx.roundRect(-34, -10, 68, 20, 8); fs(ctx, '#d22630', INK, 4);
    ctx.restore();
    if (o.medal) X.medal(ctx, lerp(98, 140, sniff), lerp(-120, -60, sniff) + bob, 0.9);
    ctx.save(); ctx.translate(hx, hy); ctx.rotate((o.tilt || 0) + sniff * 0.55 + (ex === 'happy' || ex === 'lick' ? Math.sin(t * 8) * 0.06 : 0));
    const hs = (o.headScale || 1) * 1.25; ctx.scale(hs, hs);
    // far ear
    ctx.beginPath(); ctx.moveTo(-20, -40); ctx.quadraticCurveTo(-30, -96, -2, -92); ctx.quadraticCurveTo(10, -66, 4, -40); ctx.closePath(); fs(ctx, shade(BK, -0.1), INK, 4);
    // head
    ell(ctx, 0, 0, 58, 52); fs(ctx, WH, INK, 6);
    ctx.save(); ell(ctx, 0, 0, 58, 52); ctx.clip(); ctx.beginPath(); ctx.moveTo(-60, -60); ctx.quadraticCurveTo(-10, -30, 6, -60); ctx.lineTo(-60, -60); ctx.closePath(); ctx.fillStyle = BK; ctx.fill(); ell(ctx, -38, 4, 30, 40); ctx.fillStyle = BK; ctx.fill(); ctx.restore(); // patches
    // near ear (floppy)
    const ef = Math.sin(t * 6 + seed) * 0.08 + (ex === 'shock' ? -0.6 : 0);
    ctx.save(); ctx.translate(-30, -36); ctx.rotate(-0.3 + ef); ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(-46, -30, -40, 30); ctx.quadraticCurveTo(-20, 26, 10, 10); ctx.closePath(); fs(ctx, BK, INK, 5); ctx.restore();
    // muzzle + nose + mouth
    ell(ctx, 50, 18, 36, 26); fs(ctx, WH, INK, 5);
    const sn = ex === 'sniff' || sniff > 0.3 ? Math.sin(t * 22) * 2 : 0;
    ell(ctx, 82 + sn, 10, 13, 11); fs(ctx, BK, INK, 3); ell(ctx, 79 + sn, 6, 4, 3); ctx.fillStyle = '#ffffff'; ctx.fill();
    const open = ex === 'happy' || ex === 'lick' || ex === 'shock' || o.tongue;
    if (open) {
      ctx.beginPath(); ctx.moveTo(40, 30); ctx.quadraticCurveTo(58, ex === 'shock' ? 64 : 52, 76, 30); ctx.closePath(); fs(ctx, '#7a2030', INK, 4);
      if (ex !== 'shock') { const tl = ex === 'lick' ? 18 + Math.abs(Math.sin(t * 12)) * 14 : 10; ctx.beginPath(); ctx.ellipse(62, 40 + tl * 0.5, 11, tl, -0.2, 0, TAU); fs(ctx, '#ef7a8a', INK, 3); }
    } else {
      ctx.beginPath(); ctx.moveTo(48, 32); ctx.quadraticCurveTo(58, ex === 'sad' ? 26 : ex === 'smug' || ex === 'proud' || ex === 'wink' ? 42 : 38, 72, ex === 'smug' ? 26 : 32); ctx.lineWidth = 4.5; ctx.strokeStyle = INK; ctx.stroke();
    }
    if (ex === 'angry') { ctx.fillStyle = '#ffffff'; ctx.fillRect(44, 30, 8, 8); ctx.fillRect(62, 30, 8, 8); }
    // eyes (near + far), big and expressive
    const es = o.eyeScale || (ex === 'shock' ? 1.45 : 1), look = o.look ?? 0.5;
    const blink = ((t + seed * 1.1) % 3.4) < 0.11 && !['shock', 'happy', 'proud', 'wink'].includes(ex);
    for (const [ex0, ey0, sz, far] of [[36, -18, 0.8, true], [8, -14, 1, false]]) {
      const er = 17 * sz * es;
      ctx.save(); ctx.translate(ex0, ey0 - (es - 1) * 8);
      const closed = blink || ex === 'happy' || ex === 'proud' || (ex === 'wink' && !far) || (ex === 'sniff' && sniff > 0.2);
      if (closed) { ctx.beginPath(); ctx.moveTo(-er, 2); ctx.quadraticCurveTo(0, ex === 'happy' || ex === 'proud' || ex === 'wink' ? -er : er * 0.5, er, 2); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke(); }
      else {
        ell(ctx, 0, 0, er, er * 1.1); fs(ctx, '#ffffff', INK, 4.5);
        const pr = ex === 'shock' ? 4.5 : 9 * sz, lx = clamp(look, -1, 1) * er * 0.4;
        ell(ctx, lx, 2, pr * 1.15, pr * 1.2); ctx.fillStyle = '#6a3a1e'; ctx.fill(); ell(ctx, lx, 2, pr * 0.6, pr * 0.65); ctx.fillStyle = INK; ctx.fill();
        ell(ctx, lx - pr * 0.35, -pr * 0.4, 3, 3); ctx.fillStyle = '#ffffff'; ctx.fill();
        if (ex === 'smug' || ex === 'sad') { ctx.beginPath(); ctx.ellipse(0, 0, er + 2, er * 1.12 + 2, 0, Math.PI, 0); ctx.closePath(); fs(ctx, far ? BK : WH, INK, 4); }
        if (ex === 'angry') line(ctx, -er, -er * 1.1, er, -er * 0.5, INK, 6);
      }
      ctx.restore();
    }
    ctx.restore();
    ctx.restore();
  };
  X.focus = (o, part = 'body') => {
    const s = o.s || 1, d = o.flip ? -1 : 1, j = o.jump || 0, sn = clamp(o.sniff || 0);
    return part === 'head' ? [o.x + d * lerp(110, 170, sn) * s, o.y - j - lerp(196, 70, sn) * s] : [o.x + d * 20 * s, o.y - j - 150 * s];
  };

  D.sixties = X;
})(typeof window !== 'undefined' ? window : globalThis);
