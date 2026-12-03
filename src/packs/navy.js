/* =========================================================================
 * packs/navy.js — 1950s navy / Korean War sick-bay pack (The Great Impostor)
 *   N.sea        sky + rolling sea; o: horizon, t, night, storm
 *   N.destroyer  grey 1950s destroyer, side view facing right (x, y = waterline
 *                centre, s); o.rock (sway amount), o.t, o.smoke
 *   N.sickbay    ship's sick bay: riveted steel walls, porthole with sea, swinging
 *                lamp, red-cross cabinet; o.floor, o.t
 *   N.cot        hospital cot (x, y = floor, s); o.patient(ctx) draws a lying
 *                figure in cot-local coords (head at x ≈ -150, y ≈ -120)
 *   N.lying      draw a D.char lying on its back (cot helper): (ctx, x, y, s, charOpts)
 *   N.book       giant medical textbook with glowing pages; o.glow 0..1, o.flip
 *                (page flip speed), o.title
 *   N.tray       kidney tray with cartoon instruments; o.bullet 0..1 (bullet drops in)
 *   N.mask       surgical mask over a D.char's face (uses ENG.focus)
 *   N.paper      broadsheet; o: x,y,s,rot, masthead, headline, picture(ctx)
 *   N.living     1950s small-town living room: wallpaper, window, armchair, lamp, rug
 *   N.chair      armchair (x, y = floor, s)
 *   N.card       credentials card; o.name, o.photo(ctx) callback, o.stamp
 *   N.poster     1950s cinema poster; o.title, o.year, o.figure(ctx)
 *   N.base       naval base: sky, harbour wall, flag, recruiting sign
 * Hats: 'navycap' (officer peaked cap), 'sailor' (white sailor cap),
 * 'surgeon' (teal surgical cap), 'monk' (brown hood). Story space 1080 x 1920.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, lerp, ease, rnd, noise1 } = root.ENG;
  const D = root.D, INK = D.INK, { ell, poly, fs, line, shade, label } = D;
  const r2 = (i, j = 0) => rnd(i * 13.7 + j * 91.3 + 0.5);
  const TAU = Math.PI * 2;
  const C = {
    steel: '#8c96a3', steelDark: '#5e6874', steelLight: '#b9c2cc', hull: '#7d8792', sea1: '#2f6f9a', sea2: '#1f4f75', foam: '#e9f4fb',
    sky1: '#7fb7e0', sky2: '#d6ebf6', wall: '#c9d1c7', wallDark: '#a7b1a6', red: '#c8243c', gown: '#bfe0d6', paper: '#f2ead8',
  };
  const N = { C };

  // ------------------------------------------------------------------ hats
  const baseHat = D.hat;
  D.hat = function (ctx, hat, t) {
    if (hat === 'navycap') { // naval officer peaked cap, white top, gold badge
      ctx.beginPath(); ctx.moveTo(-88, -58); ctx.quadraticCurveTo(-102, -128, 0, -134); ctx.quadraticCurveTo(102, -128, 88, -58); ctx.closePath(); fs(ctx, '#f4f4f0', INK, 5);
      ctx.fillStyle = '#1b2236'; ctx.fillRect(-86, -78, 172, 22); ctx.strokeRect(-86, -78, 172, 22);
      ctx.beginPath(); ctx.moveTo(-30, -58); ctx.quadraticCurveTo(50, -62, 112, -44); ctx.quadraticCurveTo(50, -32, -30, -48); ctx.closePath(); fs(ctx, '#11151f', INK, 5);
      ell(ctx, 0, -92, 15, 13); fs(ctx, '#e8c547', INK, 3);
    } else if (hat === 'sailor') { // white round sailor cap
      ctx.beginPath(); ctx.ellipse(0, -72, 78, 34, 0, Math.PI, 0); ctx.closePath(); fs(ctx, '#ffffff', INK, 5);
      ell(ctx, 0, -70, 88, 16); fs(ctx, '#f4f4f0', INK, 5);
      line(ctx, -80, -64, 80, -64, '#1b2236', 5);
    } else if (hat === 'surgeon') { // teal surgical cap
      ctx.beginPath(); ctx.moveTo(-86, -40); ctx.quadraticCurveTo(-96, -126, 0, -128); ctx.quadraticCurveTo(96, -126, 86, -40); ctx.quadraticCurveTo(0, -58, -86, -40); ctx.closePath(); fs(ctx, '#7fc4b0', INK, 5);
      for (let k = -2; k <= 2; k++) line(ctx, k * 26, -112 + Math.abs(k) * 6, k * 30, -54, 'rgba(0,0,0,.12)', 4);
    } else if (hat === 'monk') { // brown hood
      ctx.beginPath(); ctx.moveTo(-100, 50); ctx.quadraticCurveTo(-116, -120, 0, -122); ctx.quadraticCurveTo(116, -120, 100, 50);
      ctx.quadraticCurveTo(88, -40, 0, -64); ctx.quadraticCurveTo(-88, -40, -100, 50); ctx.closePath(); fs(ctx, '#6e4a2e', INK, 5);
    } else baseHat(ctx, hat, t);
  };

  // ------------------------------------------------------------------ sea + ship
  N.sea = (ctx, o = {}) => {
    const t = o.t || 0, hz = o.horizon ?? 1000;
    D.sky(ctx, o.night ? ['#141a33', '#2a3560', '#4a5680'] : o.storm ? ['#4a5868', '#7a8794', '#a9b3bb'] : [C.sky1, C.sky2, '#eef6fa'], -500, -500, 2080, hz + 500);
    if (!o.night && !o.storm && o.sun !== false) D.sun(ctx, o.sunX ?? 820, o.sunY ?? 300, 70, t, '255,240,190');
    if (!o.night) for (let i = 0; i < 3; i++) D.cloud(ctx, ((i * 560 + 160 + t * 12) % 1900) - 400, 230 + i * 120, 0.8, o.storm ? 'rgba(120,130,140,.9)' : undefined);
    const g = ctx.createLinearGradient(0, hz, 0, 2400); g.addColorStop(0, C.sea1); g.addColorStop(1, C.sea2);
    ctx.fillStyle = g; ctx.fillRect(-500, hz, 2080, 2600);
    for (let r = 0; r < 16; r++) {
      const q = r / 16, y = hz + 14 + q * q * 1150, amp = 4 + q * 16, w = 60 + q * 160;
      ctx.beginPath();
      for (let x = -500; x <= 1580; x += 20) ctx.lineTo(x, y + Math.sin(x / w + t * (1.2 + q) + r) * amp);
      ctx.lineWidth = 2 + q * 5; ctx.strokeStyle = `rgba(233,244,251,${0.25 + q * 0.3})`; ctx.stroke();
    }
  };
  N.destroyer = (ctx, x, y, s = 1, o = {}) => {
    const t = o.t || 0, rock = o.rock ?? 0.4;
    ctx.save(); ctx.translate(x, y + Math.sin(t * 1.3) * 8 * rock); ctx.rotate(Math.sin(t * 1.1) * 0.03 * rock); ctx.scale(s, s); ctx.lineJoin = 'round';
    // hull
    ctx.beginPath(); ctx.moveTo(-470, -40); ctx.lineTo(430, -60); ctx.lineTo(500, -110); ctx.lineTo(470, 10); ctx.quadraticCurveTo(0, 60, -440, 30); ctx.closePath();
    const g = ctx.createLinearGradient(0, -110, 0, 60); g.addColorStop(0, C.steelLight); g.addColorStop(1, C.steelDark); fs(ctx, g, INK, 6);
    line(ctx, -450, 8, 460, -6, '#3c4450', 8); // boot-top line
    // deck house + bridge
    ctx.beginPath(); ctx.rect(-160, -120, 300, 72); fs(ctx, C.steel, INK, 5);
    ctx.beginPath(); ctx.moveTo(60, -120); ctx.lineTo(60, -220); ctx.lineTo(190, -220); ctx.lineTo(210, -120); ctx.closePath(); fs(ctx, C.steelLight, INK, 5);
    for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.rect(76 + k * 30, -205, 22, 18); fs(ctx, '#2a3a4a', INK, 3); }
    // mast + radar
    line(ctx, 130, -220, 130, -390, INK, 8); line(ctx, 90, -330, 170, -330, INK, 6);
    ctx.save(); ctx.translate(130, -395); ctx.scale(Math.cos(t * 2), 1); ctx.beginPath(); ctx.rect(-40, -8, 80, 16); fs(ctx, C.steelDark, INK, 4); ctx.restore();
    // funnels
    for (const fx of [-110, -30]) { ctx.beginPath(); ctx.moveTo(fx - 26, -120); ctx.lineTo(fx - 18, -230); ctx.lineTo(fx + 30, -230); ctx.lineTo(fx + 26, -120); ctx.closePath(); fs(ctx, C.steelDark, INK, 5); ctx.fillStyle = '#2a2e36'; ctx.fillRect(fx - 18, -236, 48, 14); }
    if (o.smoke !== false && D.toon) D.toon.smoke(ctx, -60, -250, { t, s: 0.9, n: 5, alpha: 0.6, drift: -60 });
    // gun turrets
    for (const [gx, d] of [[300, 1], [-330, -1]]) {
      ctx.beginPath(); ctx.moveTo(gx - 50, -55); ctx.lineTo(gx - 40, -100); ctx.lineTo(gx + 40, -100); ctx.lineTo(gx + 54, -55); ctx.closePath(); fs(ctx, C.steel, INK, 5);
      line(ctx, gx + d * 30, -86, gx + d * 140, -96, INK, 12); line(ctx, gx + d * 30, -86, gx + d * 140, -96, C.steelDark, 6);
    }
    // portholes + rail
    for (let k = 0; k < 9; k++) { ell(ctx, -380 + k * 90, -18, 9, 9); fs(ctx, '#2a3a4a', INK, 3); }
    for (let k = 0; k < 18; k++) line(ctx, -440 + k * 50, -50 - k * 0.6, -440 + k * 50, -72 - k * 0.6, INK, 3);
    line(ctx, -440, -72, 420, -84, INK, 3);
    // flag
    line(ctx, -440, -40, -440, -140, INK, 5);
    ctx.beginPath(); ctx.moveTo(-440, -140); for (let k = 0; k <= 4; k++) ctx.lineTo(-440 - k * 18, -140 + Math.sin(t * 6 - k) * 4); ctx.lineTo(-512, -100); for (let k = 4; k >= 0; k--) ctx.lineTo(-440 - k * 18, -100 + Math.sin(t * 6 - k) * 4); ctx.closePath(); fs(ctx, '#ffffff', INK, 3);
    ctx.restore();
    // bow wave
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    for (let k = 0; k < 3; k++) { const q = (t * 1.5 + k / 3) % 1; ell(ctx, 480 - q * 220, 26, 30 + q * 50, 8 + q * 6); ctx.fillStyle = `rgba(233,244,251,${(1 - q) * 0.8})`; ctx.fill(); }
    ctx.restore();
  };

  // ------------------------------------------------------------------ interiors
  N.sickbay = (ctx, o = {}) => {
    const t = o.t || 0, fy = o.floor ?? 1300;
    ctx.fillStyle = C.wall; ctx.fillRect(-500, -500, 2080, fy + 500);
    for (let x = -480; x < 1600; x += 180) { line(ctx, x, -500, x, fy, 'rgba(70,80,70,.25)', 5); for (let y = -460; y < fy; y += 70) { ell(ctx, x + 10, y, 4, 4); ctx.fillStyle = 'rgba(70,80,70,.35)'; ctx.fill(); } }
    ctx.fillStyle = C.wallDark; ctx.fillRect(-500, fy - 180, 2080, 180); line(ctx, -500, fy - 180, 1580, fy - 180, INK, 4);
    // porthole with sea
    const px = o.portX ?? 820, py = fy - 640;
    ctx.save(); ell(ctx, px, py, 110, 110); ctx.clip();
    ctx.fillStyle = '#cfe6f2'; ctx.fillRect(px - 120, py - 120, 240, 240);
    ctx.fillStyle = C.sea1; ctx.fillRect(px - 120, py + 10 + Math.sin(t * 1.3) * 24, 240, 200);
    ctx.restore();
    ell(ctx, px, py, 110, 110); fs(ctx, null, INK, 6); ell(ctx, px, py, 128, 128); ctx.lineWidth = 20; ctx.strokeStyle = '#a88a3a'; ctx.stroke(); ell(ctx, px, py, 138, 138); fs(ctx, null, INK, 4);
    // cabinet with red cross
    const cx = o.cabX ?? 140;
    ctx.beginPath(); ctx.rect(cx - 120, fy - 560, 240, 380); fs(ctx, '#e8ece8', INK, 5);
    line(ctx, cx, fy - 560, cx, fy - 180, INK, 4);
    ctx.fillStyle = C.red; ctx.fillRect(cx - 18, fy - 480, 36, 100); ctx.fillRect(cx - 50, fy - 448, 100, 36);
    // swinging lamp
    const sw = Math.sin(t * 1.4) * 0.12;
    ctx.save(); ctx.translate(540, -500); ctx.rotate(sw);
    line(ctx, 0, 0, 0, 560, INK, 5);
    ctx.beginPath(); ctx.moveTo(-70, 560); ctx.lineTo(70, 560); ctx.lineTo(40, 500); ctx.lineTo(-40, 500); ctx.closePath(); fs(ctx, '#3a4a3a', INK, 5);
    ell(ctx, 0, 570, 26, 14); fs(ctx, '#fff6c8', INK, 3);
    const lg = ctx.createRadialGradient(0, 600, 10, 0, 800, 520); lg.addColorStop(0, 'rgba(255,246,200,.35)'); lg.addColorStop(1, 'rgba(255,246,200,0)'); ctx.fillStyle = lg; ctx.fillRect(-600, 560, 1200, 900);
    ctx.restore();
    // floor
    const g = ctx.createLinearGradient(0, fy, 0, 2400); g.addColorStop(0, '#7a8478'); g.addColorStop(1, '#4e574d');
    ctx.fillStyle = g; ctx.fillRect(-500, fy, 2080, 2600); line(ctx, -500, fy, 1580, fy, INK, 6);
    for (let k = -8; k < 10; k++) line(ctx, 540 + k * 70, fy, 540 + k * 300, 2400, 'rgba(20,30,20,.25)', 3);
  };
  N.cot = (ctx, x, y, s = 1, o = {}) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round';
    for (const lx of [-240, 230]) line(ctx, lx, -110, lx, 0, INK, 12);
    ctx.beginPath(); ctx.rect(-260, -140, 520, 40); fs(ctx, '#d8dcd8', INK, 5);
    ctx.beginPath(); ctx.roundRect(-250, -170, 140, 40, 16); fs(ctx, '#ffffff', INK, 4); // pillow
    if (o.patient) { ctx.save(); o.patient(ctx); ctx.restore(); }
    ctx.beginPath(); ctx.moveTo(-120, -150); ctx.quadraticCurveTo(60, -190, 250, -150); ctx.lineTo(250, -104); ctx.lineTo(-120, -104); ctx.closePath(); fs(ctx, o.sheet || '#e6efe9', INK, 5); // blanket
    ctx.restore();
  };
  N.lying = (ctx, x, y, s, co) => { // a D.char on its back, head to the left
    ctx.save(); ctx.translate(x, y); ctx.rotate(-Math.PI / 2);
    D.char(ctx, { ...co, x: 0, y: 0, s, noLegs: true, shadow: false });
    ctx.restore();
  };
  N.living = (ctx, o = {}) => {
    const t = o.t || 0, fy = o.floor ?? 1320;
    ctx.fillStyle = '#e9d9b8'; ctx.fillRect(-500, -500, 2080, fy + 500);
    for (let x = -480; x < 1600; x += 90) for (let y = -460; y < fy - 200; y += 120) { ell(ctx, x + ((y / 120) % 2) * 45, y, 10, 14); ctx.fillStyle = 'rgba(160,90,70,.25)'; ctx.fill(); }
    ctx.fillStyle = '#b07a52'; ctx.fillRect(-500, fy - 200, 2080, 200); line(ctx, -500, fy - 200, 1580, fy - 200, INK, 4);
    // window with curtains + small-town view
    const wx = o.winX ?? 760;
    ctx.save(); ctx.beginPath(); ctx.rect(wx - 170, fy - 820, 340, 420); ctx.clip();
    D.sky(ctx, ['#9fd0f0', '#e6f3fb'], wx - 170, fy - 820, 340, 420);
    for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.rect(wx - 150 + k * 110, fy - 560, 90, 170); fs(ctx, ['#e8d0a0', '#c8d8e0', '#e0b8a8'][k], INK, 3); poly(ctx, [[wx - 160 + k * 110, fy - 560], [wx - 105 + k * 110, fy - 620], [wx - 50 + k * 110, fy - 560]]); fs(ctx, '#8a4a3a', INK, 3); }
    ctx.restore();
    ctx.beginPath(); ctx.rect(wx - 170, fy - 820, 340, 420); fs(ctx, null, INK, 8); line(ctx, wx, fy - 820, wx, fy - 400, '#f4f0e6', 8);
    for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(wx + sd * 150, fy - 850); ctx.quadraticCurveTo(wx + sd * 120, fy - 600, wx + sd * 175, fy - 380); ctx.lineTo(wx + sd * 225, fy - 380); ctx.lineTo(wx + sd * 225, fy - 850); ctx.closePath(); fs(ctx, '#c85a5a', INK, 5); }
    // standing lamp
    const lx = o.lampX ?? 120;
    line(ctx, lx, fy, lx, fy - 520, INK, 8);
    ctx.beginPath(); ctx.moveTo(lx - 80, fy - 520); ctx.lineTo(lx + 80, fy - 520); ctx.lineTo(lx + 50, fy - 640); ctx.lineTo(lx - 50, fy - 640); ctx.closePath(); fs(ctx, '#f2d48a', INK, 5);
    const g = ctx.createLinearGradient(0, fy, 0, 2400); g.addColorStop(0, '#8a5a3a'); g.addColorStop(1, '#5a3a24');
    ctx.fillStyle = g; ctx.fillRect(-500, fy, 2080, 2600); line(ctx, -500, fy, 1580, fy, INK, 6);
    ell(ctx, 540, fy + 260, 460, 110); fs(ctx, '#7a3a4a', INK, 5); ell(ctx, 540, fy + 260, 380, 80); fs(ctx, null, '#d8b06a', 6); // rug
  };
  N.chair = (ctx, x, y, s = 1, o = {}) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const col = o.color || '#5a7a6a';
    ctx.beginPath(); ctx.roundRect(-170, -420, 340, 330, 60); fs(ctx, col, INK, 6); // back
    ctx.beginPath(); ctx.roundRect(-200, -200, 400, 130, 30); fs(ctx, shade(col, 0.08), INK, 6); // seat
    for (const sd of [-1, 1]) { ctx.beginPath(); ctx.roundRect(sd * 150 - 50, -290, 100, 220, 40); fs(ctx, shade(col, -0.08), INK, 6); }
    for (const sd of [-1, 1]) line(ctx, sd * 150, -70, sd * 160, 0, INK, 14);
    ctx.restore();
  };
  N.base = (ctx, o = {}) => {
    const t = o.t || 0, gy = o.ground ?? 1250;
    D.sky(ctx, [C.sky1, C.sky2, '#eef6fa'], -500, -500, 2080, gy + 500);
    D.sun(ctx, 840, 280, 70, t, '255,240,190');
    ctx.fillStyle = C.sea1; ctx.fillRect(-500, gy - 260, 2080, 260);
    for (let k = 0; k < 5; k++) line(ctx, -500, gy - 220 + k * 40, 1580, gy - 220 + k * 40 + Math.sin(t + k) * 3, 'rgba(233,244,251,.35)', 3);
    N.destroyer(ctx, 260, gy - 230, 0.45, { t, rock: 0.3, smoke: false });
    ctx.fillStyle = '#b8b4a8'; ctx.fillRect(-500, gy, 2080, 2600); line(ctx, -500, gy, 1580, gy, INK, 6);
    for (let k = 0; k < 12; k++) line(ctx, -500 + k * 180, gy, -500 + k * 180, 2400, 'rgba(60,60,50,.2)', 3);
    // recruiting hut + flag
    ctx.beginPath(); ctx.rect(560, gy - 380, 460, 380); fs(ctx, '#e8e2d0', INK, 6);
    poly(ctx, [[540, gy - 380], [790, gy - 470], [1040, gy - 380]]); fs(ctx, '#7a3a3a', INK, 6);
    ctx.beginPath(); ctx.rect(620, gy - 330, 340, 90); fs(ctx, '#1b2236', INK, 5);
    label(ctx, o.sign || 'ANGKATAN LAUT', 790, gy - 286, { size: 40, color: '#ffffff', stroke: false });
    ctx.beginPath(); ctx.rect(740, gy - 210, 100, 210); fs(ctx, '#6a4a2e', INK, 5);
    line(ctx, 470, gy, 470, gy - 560, INK, 7);
    ctx.beginPath(); ctx.moveTo(470, gy - 560); for (let k = 0; k <= 5; k++) ctx.lineTo(470 + k * 26, gy - 560 + Math.sin(t * 5 - k) * 6); ctx.lineTo(600, gy - 480); for (let k = 5; k >= 0; k--) ctx.lineTo(470 + k * 26, gy - 480 + Math.sin(t * 5 - k) * 6); ctx.closePath(); fs(ctx, '#d8333a', INK, 4);
    ctx.fillStyle = '#ffffff'; ctx.fillRect(510, gy - 548, 50, 56);
  };

  // ------------------------------------------------------------------ props
  N.book = (ctx, x, y, s = 1, o = {}) => {
    const t = o.t || 0, gl = o.glow ?? 1;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round';
    if (gl > 0) { const g = ctx.createRadialGradient(0, -60, 20, 0, -60, 520); g.addColorStop(0, `rgba(255,236,150,${0.55 * gl})`); g.addColorStop(1, 'rgba(255,236,150,0)'); ctx.fillStyle = g; ctx.fillRect(-560, -600, 1120, 1100); }
    ctx.beginPath(); ctx.moveTo(-380, 40); ctx.lineTo(0, 80); ctx.lineTo(380, 40); ctx.lineTo(380, 70); ctx.lineTo(0, 110); ctx.lineTo(-380, 70); ctx.closePath(); fs(ctx, '#7a2a2a', INK, 6); // cover
    for (const sd of [-1, 1]) {
      ctx.beginPath(); ctx.moveTo(0, 70); ctx.quadraticCurveTo(sd * 180, 30, sd * 360, 40); ctx.lineTo(sd * 360, -340); ctx.quadraticCurveTo(sd * 180, -350, 0, -300); ctx.closePath(); fs(ctx, '#fbf6e6', INK, 6);
      for (let k = 0; k < 9; k++) line(ctx, sd * 40, -260 + k * 34, sd * (k === 8 ? 200 : 320), -262 + k * 34 + sd * 2, 'rgba(60,40,30,.4)', 6);
    }
    // anatomical heart doodle
    ctx.beginPath(); ctx.moveTo(-200, -110); ctx.bezierCurveTo(-280, -190, -200, -250, -160, -190); ctx.bezierCurveTo(-120, -250, -40, -190, -160, -80); ctx.closePath(); fs(ctx, '#e06a6a', INK, 4);
    // a page flipping
    const f = o.flip ? (t * o.flip) % 1 : -1;
    if (f >= 0) {
      const a = f * Math.PI, wx = Math.cos(a) * 360;
      ctx.beginPath(); ctx.moveTo(0, 70); ctx.quadraticCurveTo(wx * 0.5, 30 - Math.sin(a) * 80, wx, 40 - Math.sin(a) * 60); ctx.lineTo(wx, -340 - Math.sin(a) * 60); ctx.quadraticCurveTo(wx * 0.5, -350 - Math.sin(a) * 80, 0, -300); ctx.closePath(); fs(ctx, '#ffffff', INK, 5);
    }
    if (o.title) label(ctx, o.title, 0, -400, { size: 70, color: '#7a2a2a' });
    ctx.restore();
  };
  N.tray = (ctx, x, y, s = 1, o = {}) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.beginPath(); ctx.moveTo(-160, 0); ctx.quadraticCurveTo(-170, -60, -90, -60); ctx.quadraticCurveTo(0, -30, 90, -60); ctx.quadraticCurveTo(170, -60, 160, 0); ctx.quadraticCurveTo(0, 40, -160, 0); ctx.closePath(); fs(ctx, '#d6dde4', INK, 5);
    line(ctx, -110, -20, 30, -40, '#8c96a3', 8); line(ctx, -110, -20, 30, -40, INK, 2); // tweezers
    line(ctx, -80, 0, 80, -18, '#b9c2cc', 10); // scalpel handle
    const b = o.bullet ?? 0;
    if (b > 0) {
      const yy = lerp(-260, -24, ease.outBounce(clamp(b)));
      ctx.save(); ctx.translate(70, yy); ctx.rotate(0.6);
      ctx.beginPath(); ctx.moveTo(-14, 18); ctx.lineTo(-14, -6); ctx.quadraticCurveTo(0, -30, 14, -6); ctx.lineTo(14, 18); ctx.closePath(); fs(ctx, '#c9a227', INK, 4);
      ctx.restore();
    }
    ctx.restore();
  };
  N.mask = (ctx, o) => { // surgical mask over the lower face
    const [fx, fy] = root.ENG.focus(o, 'face'), s = (o.s || 1) * (o.headScale || 1);
    ctx.save(); ctx.translate(fx, fy); ctx.scale(s, s);
    ctx.beginPath(); ctx.moveTo(-62, 8); ctx.quadraticCurveTo(0, -4, 62, 8); ctx.quadraticCurveTo(66, 56, 0, 70); ctx.quadraticCurveTo(-66, 56, -62, 8); ctx.closePath(); fs(ctx, '#bfe0d6', INK, 4);
    for (let k = 0; k < 3; k++) line(ctx, -44, 22 + k * 14, 44, 22 + k * 14, 'rgba(0,0,0,.15)', 3);
    line(ctx, -62, 10, -84, -6, INK, 3); line(ctx, 62, 10, 84, -6, INK, 3);
    ctx.restore();
  };
  N.paper = (ctx, o) => {
    const s = o.s || 1;
    ctx.save(); ctx.translate(o.x, o.y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(20,25,40,.3)'; ctx.fillRect(-300, -380, 620, 780);
    ctx.beginPath(); ctx.rect(-310, -400, 620, 780); fs(ctx, C.paper, INK, 5);
    ctx.fillStyle = INK; ctx.font = '900 58px Georgia, "DejaVu Serif", serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(o.masthead || 'THE DAILY NEWS', 0, -330);
    line(ctx, -280, -285, 280, -285, INK, 5); line(ctx, -280, -272, 280, -272, INK, 2);
    ctx.font = '900 52px Inter, "Arial Black", sans-serif';
    const words = (o.headline || '').split(' '); let ln = '', yy = -212; const lines = [];
    for (const w of words) { const tst = ln ? ln + ' ' + w : w; if (ctx.measureText(tst).width > 540) { lines.push(ln); ln = w; } else ln = tst; }
    lines.push(ln); for (const l of lines) { ctx.fillText(l, 0, yy); yy += 60; }
    ctx.save(); ctx.beginPath(); ctx.rect(-280, yy - 10, 560, 300); fs(ctx, '#ddd4bf', INK, 4); ctx.clip();
    if (o.picture) { ctx.translate(0, yy + 140); o.picture(ctx); }
    ctx.restore();
    for (let k = 0; k < 4; k++) line(ctx, -280, yy + 320 + k * 22, k === 3 ? 60 : 280, yy + 320 + k * 22, 'rgba(27,26,47,.35)', 8);
    ctx.restore();
  };
  N.card = (ctx, x, y, s = 1, o = {}) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(20,25,40,.3)'; ctx.fillRect(-300, -170, 620, 380);
    ctx.beginPath(); ctx.roundRect(-310, -190, 620, 380, 18); fs(ctx, '#f4efe0', INK, 5);
    ctx.fillStyle = '#1b2236'; ctx.fillRect(-310, -190, 620, 70);
    label(ctx, o.head || 'SURAT KETERANGAN DOKTER', 0, -155, { size: 30, color: '#ffffff', stroke: false });
    ctx.beginPath(); ctx.rect(-280, -100, 200, 250); fs(ctx, '#d8dde4', INK, 4);
    if (o.photo) { ctx.save(); ctx.beginPath(); ctx.rect(-280, -100, 200, 250); ctx.clip(); ctx.translate(-180, 150); o.photo(ctx); ctx.restore(); }
    label(ctx, o.name || 'DR. JOSEPH CYR', 110, -60, { size: 40, color: '#1c1a20', stroke: false });
    for (let k = 0; k < 3; k++) line(ctx, -40, 0 + k * 40, 260, 0 + k * 40, 'rgba(30,30,60,.4)', 6);
    if (o.stamp !== false) { ctx.save(); ctx.translate(180, 120); ctx.rotate(-0.2); ell(ctx, 0, 0, 60, 60); ctx.lineWidth = 7; ctx.strokeStyle = 'rgba(200,40,50,.85)'; ctx.stroke(); label(ctx, 'MD', 0, 2, { size: 40, color: 'rgba(200,40,50,.9)', stroke: false }); ctx.restore(); }
    ctx.restore();
  };
  N.poster = (ctx, x, y, s = 1, o = {}) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(20,20,30,.35)'; ctx.fillRect(-250, -370, 520, 780);
    ctx.beginPath(); ctx.rect(-260, -390, 520, 780); fs(ctx, '#1f2a44', INK, 6);
    const g = ctx.createRadialGradient(0, -40, 20, 0, -40, 380); g.addColorStop(0, 'rgba(255,210,80,.55)'); g.addColorStop(1, 'rgba(255,210,80,0)'); ctx.fillStyle = g; ctx.fillRect(-260, -390, 520, 780);
    if (o.figure) { ctx.save(); ctx.beginPath(); ctx.rect(-260, -300, 520, 560); ctx.clip(); o.figure(ctx); ctx.restore(); }
    ctx.fillStyle = '#c8243c'; ctx.fillRect(-260, 200, 520, 190);
    label(ctx, 'THE GREAT', 0, 252, { size: 56, color: '#ffd23f' });
    label(ctx, o.title || 'IMPOSTOR', 0, 320, { size: 78, color: '#ffffff' });
    label(ctx, o.year || '1961', 0, -340, { size: 42, color: '#ffd23f', stroke: false });
    ctx.restore();
  };

  D.navy = N;
})(typeof window !== 'undefined' ? window : globalThis);
