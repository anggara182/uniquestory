/* =========================================================================
 * packs/airport.js — late-1980s/90s airport pack (D.airport)
 *   A.terminal   terminal hall: big windows with a taxiing jet, CRT departure
 *                board, seat rows, polished floor; o: floor, board, seats, sign,
 *                plane (0..1 position, default follows t), night
 *   A.board      departure board (x, y, s); o.rows [[time, dest, status]], o.flip
 *   A.bench      the red bench + boxes + newspapers (x, y, s); o.boxes, o.papers
 *   A.cart       co-star: luggage trolley with a suitcase face (acting eyes)
 *                o: x,y(wheels) s t flip expr look jump squash lean shake roll
 *                expr: neutral happy sad shock worried smug sleepy
 *   A.cartFocus  framing helper for A.cart
 *   A.booth      passport-control booth (x, y, s); o.inner(ctx) draws the
 *                officer inside (local coords, feet at 0,0) before the counter
 *   A.restroom   tiled restroom with mirrors + sinks; o.splash 0..1
 *   A.cafe       café counter, coffee machine, croissants
 *   A.diary      open diary, o.write 0..1;  A.papers  newspaper stack
 *   A.calendar   tear-off year calendar (o.year, o.flip 0..1)
 *   A.clock      wall clock (o.speed spins the hands)
 *   A.camera     generic film camera on a tripod;  A.clapper  clapperboard (o.clap)
 *   A.document   official form with name field + signature line + pen (o.pen)
 *   A.plane      generic jet, side view (no livery)
 *   A.stamp      rubber stamp (text, o.k slam 0..1)
 * Hats added: 'officer_fr' (képi-style border police cap).
 * Story space 1080 x 1920.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, lerp, ease, rnd, noise1 } = root.ENG;
  const D = root.D, INK = D.INK, { ell, poly, fs, line, shade, label } = D;
  const TAU = Math.PI * 2;
  const C = { wall: '#d8dde4', wallDark: '#b9c1cc', floor: '#c9ced6', floorDark: '#9aa2ae', red: '#c8343c', redDark: '#8f2228',
    board: '#15171d', amber: '#ffb52e', navy: '#22304f', steel: '#a9b1bb', tile: '#e8eef2', brown: '#8a5a32' };
  const A = { C };

  // ------------------------------------------------------------------ hat
  const baseHat = D.hat;
  D.hat = function (ctx, hat, t) {
    if (hat === 'officer_fr') { // képi: tall flat-topped cap, black peak, silver band
      ctx.beginPath(); ctx.moveTo(-70, -60); ctx.lineTo(-62, -150); ctx.lineTo(62, -150); ctx.lineTo(70, -60); ctx.closePath(); fs(ctx, C.navy, INK, 5);
      ell(ctx, 0, -150, 62, 14); fs(ctx, '#2c3d63', INK, 5);
      ctx.fillStyle = '#c9ced6'; ctx.fillRect(-68, -88, 136, 12); ctx.strokeRect(-68, -88, 136, 12);
      ctx.beginPath(); ctx.moveTo(-60, -60); ctx.quadraticCurveTo(10, -52, 96, -36); ctx.quadraticCurveTo(20, -30, -60, -44); ctx.closePath(); fs(ctx, '#111318', INK, 4);
      ell(ctx, 0, -116, 13, 15); fs(ctx, '#e8c547', INK, 3);
    } else baseHat(ctx, hat, t);
  };

  // ------------------------------------------------------------------ plane
  A.plane = (ctx, x, y, s = 1, o = {}) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip ? -1 : 1), s); ctx.lineJoin = 'round';
    poly(ctx, [[-60, 0], [40, 0], [-90, -70], [-130, -70]]); fs(ctx, '#c4cbd4', INK, 5); // far wing
    ctx.beginPath(); ctx.moveTo(-300, -30); ctx.lineTo(220, -36); ctx.quadraticCurveTo(320, -32, 330, 4); ctx.quadraticCurveTo(320, 36, 220, 38); ctx.lineTo(-290, 30); ctx.quadraticCurveTo(-330, 0, -300, -30); ctx.closePath(); fs(ctx, '#f4f6f8', INK, 6);
    ctx.fillStyle = '#3f6fb4'; ctx.fillRect(-290, 6, 520, 9);
    for (let k = 0; k < 14; k++) { ell(ctx, -220 + k * 30, -10, 6, 7); ctx.fillStyle = '#2c3d63'; ctx.fill(); }
    ctx.beginPath(); ctx.moveTo(250, -24); ctx.lineTo(290, -24); ctx.lineTo(300, -10); ctx.lineTo(258, -10); ctx.closePath(); fs(ctx, '#2c3d63', null);
    poly(ctx, [[-240, -28], [-300, -130], [-260, -130], [-190, -30]]); fs(ctx, '#e6eaef', INK, 5); // tail fin
    poly(ctx, [[-20, 10], [70, 10], [-40, 110], [-90, 110]]); fs(ctx, '#e6eaef', INK, 5); // near wing
    ell(ctx, 0, 48, 34, 16); fs(ctx, '#9aa2ae', INK, 4); // engine
    ctx.restore();
  };

  // ------------------------------------------------------------------ board
  A.board = (ctx, x, y, s = 1, o = {}) => {
    const t = o.t || 0, rows = o.rows || [['08:15', 'LONDON', 'BOARDING'], ['08:40', 'ROMA', 'TEPAT'], ['09:05', 'NEW YORK', 'TERTUNDA'], ['09:30', 'TOKYO', 'TEPAT'], ['10:10', 'MADRID', 'TEPAT']];
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    line(ctx, -150, -260, -150, -190, INK, 6); line(ctx, 150, -260, 150, -190, INK, 6);
    ctx.beginPath(); ctx.roundRect(-240, -190, 480, 90 + rows.length * 54, 14); fs(ctx, C.board, INK, 6);
    ctx.fillStyle = '#2b2f3a'; ctx.fillRect(-224, -176, 448, 48);
    ctx.font = '800 30px "JetBrains Mono", ui-monospace, monospace'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    ctx.fillStyle = '#ffffff'; ctx.fillText(o.title || 'KEBERANGKATAN', -210, -152);
    rows.forEach((r, i) => {
      const yy = -94 + i * 54, fl = o.flip !== undefined ? clamp((o.flip - i * 0.12) * 3) : 1;
      for (let k = 0; k < 3; k++) { // split-flap style cells
        const xs = [-218, -120, 96][k], w = [88, 206, 122][k];
        ctx.fillStyle = '#20232c'; ctx.fillRect(xs, yy - 20, w, 40);
        line(ctx, xs, yy, xs + w, yy, 'rgba(0,0,0,.6)', 2);
      }
      ctx.save(); ctx.globalAlpha = fl; ctx.fillStyle = r[2] === 'TERTUNDA' || r[3] ? '#ff5a4e' : C.amber;
      ctx.font = '700 26px "JetBrains Mono", ui-monospace, monospace';
      const scramble = (str) => fl >= 1 ? str : str.split('').map((ch, j) => (ch === ' ' ? ' ' : String.fromCharCode(65 + Math.floor(rnd(j + i * 7 + Math.floor(t * 18)) * 26)))).join('');
      ctx.fillText(scramble(r[0]), -212, yy + 1); ctx.fillText(scramble(r[1]), -112, yy + 1); ctx.fillText(scramble(r[2]).slice(0, 8), 102, yy + 1);
      ctx.restore();
    });
    ctx.restore();
  };

  // ------------------------------------------------------------------ terminal
  A.terminal = (ctx, o = {}) => {
    const t = o.t || 0, fy = o.floor ?? 1300, night = !!o.night;
    ctx.fillStyle = night ? '#9aa3b4' : C.wall; ctx.fillRect(-500, -500, 2080, fy + 500);
    // ceiling slats + lights
    ctx.fillStyle = night ? '#7d8698' : '#c3cad4'; ctx.fillRect(-500, -500, 2080, 560);
    for (let x = -480; x < 1600; x += 120) { line(ctx, x, -500, x + 40, 60, 'rgba(0,0,0,.08)', 6); }
    for (let x = -360; x < 1500; x += 300) { ell(ctx, x, 70, 70, 14); fs(ctx, '#fffbe6', INK, 3); }
    // windows
    const wy0 = 180, wy1 = fy - 330;
    ctx.save(); ctx.beginPath(); ctx.rect(-500, wy0, 2080, wy1 - wy0); ctx.clip();
    D.sky(ctx, night ? ['#1d2547', '#3a3f6a', '#6a5a7a'] : ['#6fb2e6', '#bfe0f4', '#eef5f8'], -500, wy0, 2080, wy1 - wy0 + 200);
    if (night) D.stars(ctx, t, 40, 5, wy1);
    ctx.fillStyle = night ? '#3a3f4e' : '#9aa59a'; ctx.fillRect(-500, wy1 - 110, 2080, 110); // apron
    line(ctx, -500, wy1 - 60, 1580, wy1 - 60, 'rgba(255,230,120,.7)', 5);
    const pq = o.plane ?? ((t * 0.08) % 1.6);
    if (o.plane !== false) A.plane(ctx, lerp(1500, -500, pq), wy1 - 110, 0.9);
    ctx.restore();
    for (let x = -500; x < 1600; x += 200) line(ctx, x, wy0, x, wy1, INK, 10);
    line(ctx, -500, wy0, 1580, wy0, INK, 10); line(ctx, -500, wy1, 1580, wy1, INK, 12);
    line(ctx, -500, (wy0 + wy1) / 2, 1580, (wy0 + wy1) / 2, 'rgba(28,26,32,.5)', 5);
    // lower wall
    ctx.fillStyle = night ? '#8a93a5' : C.wallDark; ctx.fillRect(-500, wy1, 2080, fy - wy1);
    if (o.sign) { // hanging terminal sign
      line(ctx, 380, wy0 - 60, 380, wy0 + 30, INK, 5); line(ctx, 700, wy0 - 60, 700, wy0 + 30, INK, 5);
      ctx.beginPath(); ctx.roundRect(300, wy0 + 30, 480, 100, 12); fs(ctx, '#ffd23f', INK, 6);
      label(ctx, o.sign, 540, wy0 + 82, { size: 52, color: '#1c1a20', stroke: false });
    }
    if (o.board !== false) A.board(ctx, o.boardX ?? 820, o.boardY ?? (wy1 - 40), o.boardS ?? 0.8, { t, flip: o.flip, rows: o.rows });
    // floor
    const g = ctx.createLinearGradient(0, fy, 0, 2400); g.addColorStop(0, night ? '#a6adba' : C.floor); g.addColorStop(1, night ? '#6f7686' : C.floorDark);
    ctx.fillStyle = g; ctx.fillRect(-500, fy, 2080, 2600);
    for (let k = -10; k < 12; k++) line(ctx, 540 + k * 70, fy, 540 + k * 300, 2400, 'rgba(60,70,90,.18)', 3);
    for (let r = 0; r < 8; r++) { const q = r / 8, y = fy + 30 + q * q * 900; line(ctx, -500, y, 1580, y, 'rgba(60,70,90,.14)', 3); }
    ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(-500, fy + 6, 2080, 10);
    line(ctx, -500, fy, 1580, fy, INK, 6);
    if (o.seats !== false) { // grey seat rows against the wall
      for (let k = 0; k < 9; k++) {
        const sx = -260 + k * 150 + (k > 3 ? 120 : 0); if (o.seatGap && Math.abs(sx - o.seatGap) < 220) continue;
        ctx.beginPath(); ctx.roundRect(sx, fy - 120, 120, 70, 14); fs(ctx, '#6f7a8a', INK, 4);
        ctx.beginPath(); ctx.roundRect(sx, fy - 60, 120, 30, 10); fs(ctx, '#5c6676', INK, 4);
        line(ctx, sx + 20, fy - 30, sx + 20, fy, INK, 6); line(ctx, sx + 100, fy - 30, sx + 100, fy, INK, 6);
      }
    }
  };

  // ------------------------------------------------------------------ bench
  A.bench = (ctx, x, y, s = 1, o = {}) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round';
    const n = o.boxes ?? 3;
    for (let k = 0; k < n; k++) { // cardboard boxes behind the bench
      const bx = 230 + (k % 2) * 70, by = -60 - Math.floor(k / 2) * 90, w = 120 - (k % 3) * 10;
      ctx.beginPath(); ctx.rect(bx - w / 2, by - 80, w, 80); fs(ctx, '#c8a06a', INK, 5);
      line(ctx, bx - w / 2, by - 66, bx + w / 2, by - 66, 'rgba(90,60,30,.5)', 4); line(ctx, bx, by - 80, bx, by - 66, 'rgba(90,60,30,.5)', 6);
    }
    // the red bench: three joined seats
    ctx.beginPath(); ctx.roundRect(-300, -210, 520, 120, 26); fs(ctx, C.red, INK, 6);
    for (let k = 1; k < 3; k++) line(ctx, -300 + k * 173, -200, -300 + k * 173, -100, C.redDark, 6);
    ctx.beginPath(); ctx.roundRect(-310, -100, 540, 44, 18); fs(ctx, shade(C.red, -0.08), INK, 6);
    for (const lx of [-270, 190]) { line(ctx, lx, -56, lx, 0, INK, 10); ell(ctx, lx, 0, 26, 7); ctx.fillStyle = INK; ctx.fill(); }
    if (o.papers !== false) A.papers(ctx, -200, -100, 0.7, o.papers || 4);
    if (o.pillow) { ell(ctx, 120, -118, 70, 26); fs(ctx, '#f2f0e8', INK, 5); }
    ctx.restore();
  };
  A.papers = (ctx, x, y, s = 1, n = 4) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    for (let k = 0; k < n; k++) {
      const yy = -k * 16, dx = (k % 2 ? 6 : -6);
      ctx.beginPath(); ctx.rect(-90 + dx, yy - 16, 180, 16); fs(ctx, k % 2 ? '#efe9dc' : '#e4ddcc', INK, 3);
      line(ctx, -70 + dx, yy - 8, 40 + dx, yy - 8, 'rgba(28,26,32,.35)', 3);
    }
    ctx.restore();
  };

  // ------------------------------------------------------------------ co-star: luggage cart
  A.cartFocus = (o) => [o.x, o.y - (o.jump || 0) - 230 * (o.s || 1)];
  A.cart = (ctx, o) => {
    const t = o.t || 0, s = o.s || 1, ex = o.expr || 'neutral', seed = o.seed || 0;
    const jump = (o.jump || 0) / s, shK = 1 / (1 + jump / 200);
    ctx.save(); ctx.translate(o.x, o.y); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    const LT = D.light;
    ctx.fillStyle = `rgba(${LT ? LT.tint || '20,30,70' : '0,0,0'},${(LT ? LT.alpha ?? 0.3 : 0.22) * shK})`; ell(ctx, 0, 4, 150 * shK, 18 * shK); ctx.fill();
    ctx.translate(0, -jump);
    if (o.flip) ctx.scale(-1, 1);
    if (o.lean) ctx.rotate(o.lean);
    const sq = o.squash || 1; if (sq !== 1) ctx.scale(1 / Math.sqrt(sq), sq);
    if (o.shake) ctx.translate(noise1(t * 31 + seed) * o.shake * 10, noise1(t * 29 + seed + 4) * o.shake * 6);
    const roll = o.roll ?? 0;
    // trolley frame
    for (const wx of [-110, 110]) { ctx.save(); ctx.translate(wx, -26); ctx.rotate(roll); ell(ctx, 0, 0, 26, 26); fs(ctx, '#2b2f3a', INK, 5); line(ctx, -14, 0, 14, 0, '#9aa2ae', 4); ctx.restore(); }
    line(ctx, -140, -60, 140, -60, INK, 14); line(ctx, -140, -60, 140, -60, C.steel, 7);
    line(ctx, -140, -60, -170, -330, INK, 12); line(ctx, -140, -60, -170, -330, C.steel, 6);
    line(ctx, -200, -330, -150, -330, INK, 16); line(ctx, -200, -330, -150, -330, '#e04848', 9); // handle grip
    // small bag on top
    ctx.beginPath(); ctx.roundRect(-30, -380, 120, 60, 12); fs(ctx, '#3f6a8a', INK, 5);
    ctx.beginPath(); ctx.moveTo(0, -380); ctx.quadraticCurveTo(30, -410, 60, -380); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke();
    // big suitcase = face
    ctx.beginPath(); ctx.roundRect(-120, -320, 240, 256, 22); fs(ctx, '#9a5f34', INK, 6);
    ctx.fillStyle = 'rgba(255,240,220,.16)'; ctx.fillRect(-108, -308, 40, 230);
    for (const bx of [-72, 72]) { ctx.fillStyle = '#5a3a20'; ctx.fillRect(bx - 9, -320, 18, 256); }
    ell(ctx, 80, -110, 22, 14); fs(ctx, '#f2e6c8', INK, 3); // luggage tag
    // eyes
    const look = (o.look || 0) * 10, blink = ((t + seed) % 3.4) < 0.1 && !['shock', 'sleepy'].includes(ex);
    for (const sd of [-1, 1]) {
      const exx = sd * 46, eyy = -210, er = ex === 'shock' ? 30 : 24;
      if (blink || ex === 'sleepy' || ex === 'happy') {
        ctx.beginPath(); ctx.moveTo(exx - 20, eyy + 2); ctx.quadraticCurveTo(exx, ex === 'happy' ? eyy - 18 : eyy + 12, exx + 20, eyy + 2); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke();
        continue;
      }
      ell(ctx, exx, eyy, er * 0.86, er); fs(ctx, '#ffffff', INK, 5);
      const pr = ex === 'shock' ? 7 : 11;
      ell(ctx, exx + look, eyy + 3, pr, pr); ctx.fillStyle = INK; ctx.fill();
      ell(ctx, exx + look - 3, eyy - 1, 3, 3); ctx.fillStyle = '#fff'; ctx.fill();
      if (ex === 'smug') { ctx.beginPath(); ctx.ellipse(exx, eyy, er * 0.9, er + 2, 0, Math.PI, 0); ctx.closePath(); fs(ctx, '#7a4a28', INK, 5); }
      if (ex === 'worried' || ex === 'sad') line(ctx, exx - 18 * sd, eyy - er - 8, exx + 14 * sd, eyy - er - 18, INK, 6);
    }
    // mouth
    ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.beginPath();
    if (ex === 'shock') { ell(ctx, 0, -146, 16, 20); fs(ctx, '#3a1418', INK, 5); }
    else if (ex === 'sad' || ex === 'worried') { ctx.moveTo(-22, -138); ctx.quadraticCurveTo(0, -156, 22, -138); ctx.stroke(); }
    else if (ex === 'happy') { ctx.moveTo(-30, -156); ctx.quadraticCurveTo(0, -120, 30, -156); ctx.closePath(); fs(ctx, '#5a1420', INK, 5); }
    else if (ex === 'smug') { ctx.moveTo(-20, -148); ctx.quadraticCurveTo(10, -136, 28, -156); ctx.stroke(); }
    else if (ex === 'sleepy') { ctx.moveTo(-14, -146); ctx.lineTo(14, -146); ctx.stroke(); }
    else { ctx.moveTo(-22, -150); ctx.quadraticCurveTo(0, -136, 22, -150); ctx.stroke(); }
    if (ex === 'sad') { const q = (t * 1.5) % 1; ell(ctx, -46, -180 + q * 50, 6, 9); ctx.fillStyle = 'rgba(120,190,255,.9)'; ctx.fill(); }
    ctx.restore();
  };

  // ------------------------------------------------------------------ booth
  A.booth = (ctx, x, y, s = 1, o = {}) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.rect(-230, -560, 460, 560); fs(ctx, '#e9edf2', INK, 6);
    ctx.beginPath(); ctx.rect(-200, -520, 400, 260); fs(ctx, 'rgba(180,215,235,.55)', INK, 5);
    ctx.beginPath(); ctx.roundRect(-210, -620, 420, 70, 10); fs(ctx, C.navy, INK, 5);
    label(ctx, o.title || 'KONTROL PASPOR', 0, -585, { size: 34, color: '#ffffff', stroke: false });
    if (o.inner) { ctx.save(); ctx.beginPath(); ctx.rect(-200, -560, 400, 560); ctx.clip(); o.inner(ctx); ctx.restore(); }
    line(ctx, -200, -390, 200, -390, 'rgba(255,255,255,.6)', 4);
    ctx.beginPath(); ctx.rect(-260, -250, 520, 250); fs(ctx, '#7a8596', INK, 6); // counter
    ctx.beginPath(); ctx.rect(-270, -270, 540, 26); fs(ctx, '#5c6676', INK, 5);
    ctx.restore();
  };

  // ------------------------------------------------------------------ rooms
  A.restroom = (ctx, o = {}) => {
    const fy = o.floor ?? 1300, t = o.t || 0;
    ctx.fillStyle = C.tile; ctx.fillRect(-500, -500, 2080, fy + 500);
    for (let x = -500; x < 1600; x += 80) line(ctx, x, -500, x, fy, 'rgba(90,120,140,.18)', 3);
    for (let y = -500; y < fy; y += 80) line(ctx, -500, y, 1580, y, 'rgba(90,120,140,.18)', 3);
    for (const mx of [80, 540, 1000]) { ctx.beginPath(); ctx.roundRect(mx - 170, 420, 340, 420, 18); fs(ctx, '#cfe4ee', INK, 7); line(ctx, mx - 110, 470, mx - 30, 560, 'rgba(255,255,255,.75)', 10); }
    ctx.beginPath(); ctx.rect(-500, 940, 2080, 70); fs(ctx, '#f4f6f8', INK, 6);
    for (const sx of [80, 540, 1000]) {
      ell(ctx, sx, 975, 120, 24); fs(ctx, '#ffffff', INK, 5); ell(ctx, sx, 975, 90, 14); ctx.fillStyle = '#d6e2ea'; ctx.fill();
      line(ctx, sx, 930, sx, 890, INK, 12); line(ctx, sx, 890, sx + 40, 890, INK, 12); line(ctx, sx, 930, sx, 890, '#c9ced6', 6);
    }
    if (o.splash) for (let k = 0; k < 10; k++) { const q = (t * 2.4 + k / 10) % 1, a = -Math.PI / 2 + (k % 2 ? 1 : -1) * (0.3 + rnd(k) * 0.9); ell(ctx, 540 + Math.cos(a) * q * 220, 930 + Math.sin(a) * q * 180 + q * q * 200, 9, 12); ctx.fillStyle = `rgba(120,190,255,${(1 - q) * o.splash})`; ctx.fill(); }
    ctx.fillStyle = '#b8c2cc'; ctx.fillRect(-500, fy, 2080, 2600);
    for (let k = -10; k < 12; k++) line(ctx, 540 + k * 80, fy, 540 + k * 320, 2400, 'rgba(60,70,90,.18)', 3);
    line(ctx, -500, fy, 1580, fy, INK, 6);
  };
  A.cafe = (ctx, o = {}) => {
    const fy = o.floor ?? 1300, t = o.t || 0;
    A.terminal(ctx, { t, floor: fy, board: false, seats: false, plane: o.plane });
    ctx.beginPath(); ctx.roundRect(-60, 560, 1200, 120, 16); fs(ctx, '#3a2a22', INK, 6);
    label(ctx, o.title || 'CAFÉ', 540, 620, { size: 64, color: '#ffd23f', stroke: false });
    ctx.beginPath(); ctx.rect(-100, fy - 300, 1280, 300); fs(ctx, '#7a4a2e', INK, 6); // counter
    ctx.beginPath(); ctx.rect(-110, fy - 320, 1300, 30); fs(ctx, '#e8dcc6', INK, 5);
    ctx.beginPath(); ctx.roundRect(80, fy - 520, 200, 200, 12); fs(ctx, '#c9ced6', INK, 6); // espresso machine
    line(ctx, 130, fy - 360, 130, fy - 330, INK, 8); line(ctx, 230, fy - 360, 230, fy - 330, INK, 8);
    for (let k = 0; k < 3; k++) { const q = (t * 0.7 + k / 3) % 1; ell(ctx, 180 + noise1(k + t) * 20, fy - 540 - q * 120, 14 + q * 20, 12 + q * 16); ctx.fillStyle = `rgba(255,255,255,${0.7 * (1 - q)})`; ctx.fill(); }
    ctx.beginPath(); ctx.roundRect(720, fy - 470, 330, 150, 14); fs(ctx, 'rgba(200,230,245,.6)', INK, 5);
    for (let k = 0; k < 4; k++) { const cx = 770 + k * 75; ctx.beginPath(); ctx.moveTo(cx - 30, fy - 360); ctx.quadraticCurveTo(cx, fy - 410, cx + 30, fy - 360); ctx.closePath(); fs(ctx, '#e8a84a', INK, 4); }
  };

  // ------------------------------------------------------------------ props
  A.diary = (ctx, x, y, s = 1, o = {}) => {
    const w = clamp(o.write ?? 1);
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(30,20,10,.3)'; ctx.fillRect(-330, -190, 680, 420);
    ctx.beginPath(); ctx.roundRect(-340, -210, 680, 420, 16); fs(ctx, '#6a3a2a', INK, 6);
    for (const sd of [-1, 1]) { ctx.beginPath(); ctx.rect(sd < 0 ? -320 : 6, -192, 314, 384); fs(ctx, '#fbf6ea', INK, 4); }
    line(ctx, 0, -200, 0, 200, INK, 6);
    const n = 14;
    for (let k = 0; k < n; k++) {
      const q = clamp(w * n - k); if (q <= 0) continue;
      const sd = k < 7 ? -1 : 1, row = k % 7, x0 = sd < 0 ? -296 : 30, yy = -150 + row * 48, len = (row === 6 ? 150 : 250) * q;
      ctx.beginPath(); for (let i = 0; i <= 20; i++) { const xx = x0 + len * i / 20; ctx.lineTo(xx, yy + Math.sin(i * 1.7 + k) * 5); }
      ctx.lineWidth = 4; ctx.strokeStyle = '#2b3a6a'; ctx.stroke();
    }
    if (o.title) label(ctx, o.title, -160, -230, { size: 40, color: '#ffffff' });
    ctx.restore();
  };
  A.calendar = (ctx, x, y, s = 1, o = {}) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.rot || 0);
    line(ctx, 0, -270, 0, -210, INK, 6); ell(ctx, 0, -272, 10, 10); fs(ctx, '#888', INK, 3);
    ctx.beginPath(); ctx.rect(-190, -210, 380, 400); fs(ctx, '#fbf6ea', INK, 6);
    ctx.fillStyle = C.red; ctx.fillRect(-190, -210, 380, 90); ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.strokeRect(-190, -210, 380, 90);
    label(ctx, o.head || 'TAHUN', 0, -165, { size: 50, color: '#ffffff', stroke: false });
    label(ctx, String(o.year ?? 1988), 0, 20, { size: o.size || 132, color: '#1c1a20', stroke: false });
    if (o.flip) { const q = clamp(o.flip); ctx.save(); ctx.globalAlpha = 1 - q; ctx.beginPath(); ctx.rect(-190, -120 - q * 220, 380, 310 * (1 - q)); fs(ctx, '#f1ead8', INK, 4); ctx.restore(); }
    ctx.restore();
  };
  A.clock = (ctx, x, y, r = 120, o = {}) => {
    const t = o.t || 0, sp = o.speed ?? 0.05;
    ell(ctx, x, y, r, r); fs(ctx, '#ffffff', INK, 8);
    for (let k = 0; k < 12; k++) { const a = k * TAU / 12; line(ctx, x + Math.cos(a) * r * 0.78, y + Math.sin(a) * r * 0.78, x + Math.cos(a) * r * 0.9, y + Math.sin(a) * r * 0.9, INK, 6); }
    const am = t * sp * TAU - Math.PI / 2, ah = am / 12;
    line(ctx, x, y, x + Math.cos(ah) * r * 0.5, y + Math.sin(ah) * r * 0.5, INK, 10);
    line(ctx, x, y, x + Math.cos(am) * r * 0.75, y + Math.sin(am) * r * 0.75, C.red, 6);
    ell(ctx, x, y, 10, 10); ctx.fillStyle = INK; ctx.fill();
  };
  A.camera = (ctx, x, y, s = 1, o = {}) => {
    const t = o.t || 0;
    ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip ? -1 : 1), s); ctx.lineJoin = 'round';
    for (const d of [-1, 0, 1]) line(ctx, 0, -230, d * 110, 0, INK, 10);
    ctx.beginPath(); ctx.roundRect(-120, -360, 240, 140, 16); fs(ctx, '#2f3338', INK, 6);
    ctx.beginPath(); ctx.rect(120, -330, 80, 80); fs(ctx, '#1f2226', INK, 5); ell(ctx, 200, -290, 26, 40); fs(ctx, '#6fa8d8', INK, 5);
    for (const [rx, rr] of [[-60, 70], [60, 70]]) { ctx.save(); ctx.translate(rx, -430); ctx.rotate(t * 3); ell(ctx, 0, 0, rr, rr); fs(ctx, '#3a3f45', INK, 6); for (let k = 0; k < 3; k++) { ctx.rotate(TAU / 3); ell(ctx, rr * 0.45, 0, 14, 14); ctx.fillStyle = '#1c1a20'; ctx.fill(); } ctx.restore(); }
    ctx.restore();
  };
  A.clapper = (ctx, x, y, s = 1, o = {}) => {
    const q = clamp(o.clap ?? 0);
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.rot || 0); ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.rect(-170, -60, 340, 200); fs(ctx, '#1f2226', INK, 6);
    for (let k = 0; k < 3; k++) line(ctx, -150, -10 + k * 50, 150, -10 + k * 50, '#f2f0e8', 3);
    label(ctx, o.text || 'TAKE 1', 0, 104, { size: 30, color: '#f2f0e8', stroke: false });
    ctx.save(); ctx.translate(-170, -60); ctx.rotate(-0.55 * (1 - q));
    ctx.beginPath(); ctx.rect(0, -46, 340, 46); fs(ctx, '#f2f0e8', INK, 6);
    for (let k = 0; k < 6; k++) { ctx.beginPath(); ctx.moveTo(10 + k * 58, -46); ctx.lineTo(40 + k * 58, -46); ctx.lineTo(20 + k * 58, 0); ctx.lineTo(-10 + k * 58, 0); ctx.closePath(); ctx.fillStyle = INK; ctx.fill(); }
    ctx.restore(); ctx.restore();
  };
  A.document = (ctx, x, y, s = 1, o = {}) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(30,20,10,.3)'; ctx.fillRect(-250, -330, 520, 680);
    ctx.beginPath(); ctx.rect(-260, -350, 520, 680); fs(ctx, '#fbf7ec', INK, 5);
    label(ctx, o.head || 'RÉPUBLIQUE FRANÇAISE', 0, -300, { size: 26, color: '#1f3a6a', stroke: false });
    line(ctx, -220, -275, 220, -275, '#1f3a6a', 3);
    label(ctx, o.title || 'IZIN TINGGAL', 0, -228, { size: 48, color: '#1c1a20', stroke: false });
    ctx.font = '700 30px Inter, sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#5b6474';
    ctx.fillText('NAMA:', -220, -140);
    ctx.fillStyle = o.nameColor || '#1c1a20'; ctx.font = '800 34px Inter, sans-serif'; ctx.fillText(o.name ?? 'M. K. NASSERI', -110, -140);
    if (o.circle) { ctx.beginPath(); ctx.ellipse(40, -140, 210, 44, -0.04, 0, TAU); ctx.lineWidth = 7; ctx.strokeStyle = 'rgba(216,51,58,.9)'; ctx.stroke(); }
    for (let k = 0; k < 4; k++) line(ctx, -220, -50 + k * 52, k === 3 ? 60 : 220, -50 + k * 52, 'rgba(30,30,60,.4)', 6);
    line(ctx, -220, 230, 60, 230, INK, 3); ctx.fillStyle = '#5b6474'; ctx.font = '600 22px Inter, sans-serif'; ctx.fillText('TANDA TANGAN', -220, 258);
    if (o.signed) { ctx.beginPath(); ctx.moveTo(-200, 220); ctx.bezierCurveTo(-150, 160, -120, 250, -60, 200); ctx.lineWidth = 5; ctx.strokeStyle = '#1f3a6a'; ctx.stroke(); }
    if (o.pen) { const [px, py] = o.pen; ctx.save(); ctx.translate(px, py); ctx.rotate(-0.7); ctx.beginPath(); ctx.roundRect(-12, -150, 24, 150, 8); fs(ctx, '#2c3d63', INK, 4); poly(ctx, [[-12, 0], [12, 0], [0, 28]]); fs(ctx, '#c9a227', INK, 3); ctx.restore(); }
    ctx.restore();
  };
  A.stamp = (ctx, x, y, s = 1, text = 'KONON', o = {}) => {
    const k = clamp(o.k ?? 1); if (k <= 0) return;
    const sc = lerp(2, 1, ease.outCubic(k));
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? -0.15); ctx.scale(s * sc, s * sc); ctx.globalAlpha = clamp(k * 2);
    ctx.font = '900 80px Inter, "Arial Black", sans-serif'; const w = ctx.measureText(text).width + 70;
    ctx.beginPath(); ctx.roundRect(-w / 2, -64, w, 128, 16); ctx.lineWidth = 12; ctx.strokeStyle = o.color || '#d8333a'; ctx.stroke();
    label(ctx, text, 0, 4, { size: 80, color: o.color || '#d8333a', stroke: false });
    ctx.restore();
  };

  D.airport = A;
})(typeof window !== 'undefined' ? window : globalThis);
