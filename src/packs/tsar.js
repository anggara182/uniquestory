/* =========================================================================
 * packs/tsar.js — Petrine Russia pack (late 1600s – early 1700s)
 *   T.moscow     winter Moscow: Kremlin wall + towers, onion-dome cathedral,
 *                log izbas, snowy street, falling snow; o: ground, snow, scroll
 *   T.hall       Kremlin (Terem) hall: painted vaults, tiled stove, benches
 *   T.shipyard   Dutch shipyard (Grand Embassy): canal, windmill, hull on slip
 *   T.gate       wooden town gate with toll barrier
 *   T.beard      the CO-STAR: a beard with personality, drawn over a D.char
 *                o: x,y = head centre (use T.head(charOpts)), s, t, len (0..2),
 *                   w (width), color, expr ('none' | calm | proud | shock |
 *                   scared | cry | smug | angry | squint), tremble 0..1,
 *                   off {x,y,rot} (detached), legs (runs when detached)
 *   T.head(o)    [x, y, s] head centre + scale of a D.char drawn with opts o
 *   T.beardOn(ctx, charOpts, beardOpts)   convenience: beard on a character
 *   T.stubble    shaved-chin patch (x, y, s) head centre
 *   T.razor      giant straight razor (x, y, s, o.open 0..1, o.gleam)
 *   T.token      copper beard token; o.side 0 (beard relief) | 1 (inscription),
 *                o.spin 0..1 flips it, o.text [lines]
 *   T.desk       tax-collector desk: ledger, quill, abacus, coin stacks
 *   T.ukaz       decree scroll with wax seal (o.open, o.title, o.lines)
 *   T.coins      falling / piled coins
 * Hats added: 'boyar' (tall fur gorlatnaya hat), 'peter' (Western tricorne
 * with gold edge), 'ushanka' (fur cap with ear flaps).
 * Story space 1080 x 1920.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, lerp, ease, rnd, noise1 } = root.ENG;
  const D = root.D, INK = D.INK, { ell, poly, fs, line, shade, label } = D;
  const r2 = (i, j = 0) => rnd(i * 13.7 + j * 91.3 + 0.5);
  const TAU = Math.PI * 2;
  const C = {
    sky1: '#9fb8d6', sky2: '#d6e2ee', sky3: '#f1f1ec', snow: '#f4f7fb', snowShade: '#cfdbe8', brick: '#b8433a', brickDark: '#8f2f2a',
    roofGreen: '#3f7a5a', log: '#8a5a34', logDark: '#6a4224', gold: '#e3b23c', copper: '#c27a3a', copperDark: '#8f5226',
  };
  const T = { C };

  // ------------------------------------------------------------------ hats
  const baseHat = D.hat;
  D.hat = function (ctx, hat, t) {
    if (hat === 'boyar') { // tall cylindrical fur hat (gorlatnaya shapka)
      ctx.beginPath(); ctx.moveTo(-70, -60); ctx.lineTo(-78, -200); ctx.quadraticCurveTo(0, -222, 78, -200); ctx.lineTo(70, -60); ctx.closePath(); fs(ctx, '#4a3324', INK, 5);
      for (let k = 0; k < 9; k++) line(ctx, -60 + k * 15, -70, -64 + k * 16, -195, 'rgba(255,240,220,.16)', 4);
      ell(ctx, 0, -200, 78, 16); fs(ctx, '#5a3e2c', INK, 5);
      ctx.beginPath(); ctx.roundRect(-86, -78, 172, 26, 12); fs(ctx, '#7a1f2c', INK, 5); // velvet band
      ell(ctx, 0, -66, 9, 9); fs(ctx, C.gold, INK, 3);
    } else if (hat === 'peter') { // Western tricorne, gold edge
      ctx.beginPath(); ctx.moveTo(-118, -50); ctx.quadraticCurveTo(-60, -150, 0, -128); ctx.quadraticCurveTo(60, -150, 118, -50); ctx.quadraticCurveTo(0, -84, -118, -50); ctx.closePath(); fs(ctx, '#1f1c22', INK, 5);
      ctx.beginPath(); ctx.moveTo(-112, -54); ctx.quadraticCurveTo(0, -88, 112, -54); ctx.lineWidth = 6; ctx.strokeStyle = C.gold; ctx.stroke();
    } else if (hat === 'ushanka') { // fur cap with ear flaps
      ctx.beginPath(); ctx.moveTo(-88, -40); ctx.quadraticCurveTo(-96, -140, 0, -142); ctx.quadraticCurveTo(96, -140, 88, -40); ctx.closePath(); fs(ctx, '#6a4a32', INK, 5);
      ctx.beginPath(); ctx.roundRect(-96, -74, 192, 34, 16); fs(ctx, '#8a6a4a', INK, 5);
      for (const sd of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sd * 86, -10, 22, 40, sd * 0.15, 0, TAU); fs(ctx, '#8a6a4a', INK, 5); }
    } else baseHat(ctx, hat, t);
  };

  // ------------------------------------------------------------------ helpers
  const snowfall = (ctx, t, n = 70, seed = 3, h = 2000) => {
    for (let i = 0; i < n; i++) {
      const x = ((r2(i, seed) * 1300 - 100 + noise1(t * 0.6 + i) * 40) % 1300 + 1300) % 1300 - 110;
      const y = ((r2(i + 40, seed) * h + t * (60 + r2(i, 7) * 60)) % h) - 100, r = 3 + r2(i, 9) * 5;
      ell(ctx, x, y, r, r); ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.fill();
    }
  };
  T.snowfall = snowfall;
  const onion = (ctx, x, base, w, h, colA, colB, stripes = 6) => {
    ctx.save(); ctx.translate(x, base);
    ctx.beginPath(); ctx.rect(-w * 0.34, -h * 0.55, w * 0.68, h * 0.55); fs(ctx, '#f0e6d2', INK, 5); // drum
    const dome = () => { ctx.beginPath(); ctx.moveTo(-w * 0.36, -h * 0.55); ctx.bezierCurveTo(-w * 0.75, -h * 0.75, -w * 0.3, -h * 0.95, 0, -h * 1.12); ctx.bezierCurveTo(w * 0.3, -h * 0.95, w * 0.75, -h * 0.75, w * 0.36, -h * 0.55); ctx.closePath(); };
    dome(); ctx.save(); ctx.clip(); ctx.fillStyle = colA; ctx.fillRect(-w, -h * 1.2, w * 2, h);
    ctx.fillStyle = colB; for (let k = 0; k < stripes; k++) { ctx.beginPath(); const x0 = -w + k * (w * 2 / stripes); ctx.moveTo(x0, -h * 0.5); ctx.quadraticCurveTo(x0 + w * 0.3, -h * 0.85, x0 + w * 0.15, -h * 1.15); ctx.lineTo(x0 + w * 0.15 + w / stripes * 0.9, -h * 1.15); ctx.quadraticCurveTo(x0 + w * 0.3 + w / stripes, -h * 0.85, x0 + w / stripes, -h * 0.5); ctx.closePath(); ctx.fill(); }
    ctx.restore(); dome(); fs(ctx, null, INK, 5);
    line(ctx, 0, -h * 1.12, 0, -h * 1.3, C.gold, 6); line(ctx, -14, -h * 1.24, 14, -h * 1.24, C.gold, 5);
    ctx.restore();
  };
  const izba = (ctx, x, base, w, h, seed) => {
    ctx.save(); ctx.translate(x, base);
    ctx.beginPath(); ctx.rect(-w / 2, -h, w, h); fs(ctx, C.log, INK, 5);
    for (let k = 1; k < 7; k++) line(ctx, -w / 2, -h + k * h / 7, w / 2, -h + k * h / 7, C.logDark, 4);
    poly(ctx, [[-w / 2 - 24, -h], [0, -h - w * 0.55], [w / 2 + 24, -h]]); fs(ctx, '#6a4a3a', INK, 5);
    poly(ctx, [[-w / 2 - 28, -h + 4], [0, -h - w * 0.55 - 10], [w / 2 + 28, -h + 4], [w / 2 + 10, -h - 16], [0, -h - w * 0.5], [-w / 2 - 10, -h - 16]]); fs(ctx, C.snow, INK, 4); // snow cap
    ctx.beginPath(); ctx.rect(-w * 0.18, -h * 0.72, w * 0.36, h * 0.34); fs(ctx, '#ffd88a', INK, 4);
    ctx.beginPath(); ctx.moveTo(-w * 0.26, -h * 0.76); ctx.lineTo(0, -h * 0.9); ctx.lineTo(w * 0.26, -h * 0.76); ctx.lineWidth = 7; ctx.strokeStyle = '#f4efe2'; ctx.stroke(); // carved frame
    ctx.restore();
  };

  // ------------------------------------------------------------------ backgrounds
  T.moscow = (ctx, o = {}) => {
    const t = o.t || 0, gy = o.ground ?? 1250, sc = o.scroll || 0;
    D.sky(ctx, o.sky || [C.sky1, C.sky2, C.sky3], -500, -500, 2080, gy + 500);
    D.sun(ctx, 820, 320, 60, t, '255,240,210');
    // Kremlin wall with towers
    const wy = gy - 120;
    ctx.fillStyle = C.brick; ctx.fillRect(-500, wy - 160, 2080, 170);
    for (let x = -500 - (sc * 0.3) % 60; x < 1600; x += 60) { ctx.fillRect(x, wy - 196, 34, 40); }
    line(ctx, -500, wy - 160, 1580, wy - 160, INK, 4);
    for (const tx of [60, 1000]) {
      const X = tx - sc * 0.3;
      ctx.beginPath(); ctx.rect(X - 60, wy - 380, 120, 390); fs(ctx, C.brick, INK, 5);
      poly(ctx, [[X - 70, wy - 380], [X, wy - 560], [X + 70, wy - 380]]); fs(ctx, C.roofGreen, INK, 5);
      ell(ctx, X, wy - 590, 16, 16); fs(ctx, '#e0303a', INK, 3);
      ctx.beginPath(); ctx.rect(X - 22, wy - 300, 44, 70); fs(ctx, '#2a2030', INK, 4);
    }
    // onion-dome cathedral
    const cx = 560 - sc * 0.4, cb = wy - 150;
    ctx.beginPath(); ctx.rect(cx - 230, cb - 20, 460, 190); fs(ctx, '#d8735a', INK, 5);
    for (let k = 0; k < 5; k++) { ctx.beginPath(); ctx.moveTo(cx - 200 + k * 95, cb + 170); ctx.lineTo(cx - 200 + k * 95, cb + 70); ctx.quadraticCurveTo(cx - 170 + k * 95, cb + 30, cx - 140 + k * 95, cb + 70); ctx.lineTo(cx - 140 + k * 95, cb + 170); ctx.closePath(); fs(ctx, '#f3e6c4', INK, 4); }
    onion(ctx, cx - 160, cb - 20, 130, 190, '#3f8a5a', '#f2c94c');
    onion(ctx, cx + 160, cb - 20, 130, 190, '#3f6fb8', '#ffffff');
    onion(ctx, cx - 70, cb - 40, 110, 170, '#d8433a', '#2f8a5a');
    onion(ctx, cx + 70, cb - 40, 110, 170, '#f2c94c', '#d8433a');
    ctx.beginPath(); ctx.rect(cx - 40, cb - 330, 80, 310); fs(ctx, '#e8a87a', INK, 5);
    poly(ctx, [[cx - 50, cb - 330], [cx, cb - 470], [cx + 50, cb - 330]]); fs(ctx, '#3f8a5a', INK, 5);
    onion(ctx, cx, cb - 470, 70, 90, C.gold, '#f8e08a', 4);
    // snow ground
    const g = ctx.createLinearGradient(0, gy, 0, 2400); g.addColorStop(0, C.snow); g.addColorStop(1, C.snowShade);
    ctx.fillStyle = g; ctx.fillRect(-500, gy - 120, 2080, 2600);
    for (let k = 0; k < 6; k++) line(ctx, -500, gy + 40 + k * k * 30, 1580, gy + 60 + k * k * 30, 'rgba(120,150,190,.18)', 4);
    // izbas on both sides of the street
    if (o.izbas !== false) { izba(ctx, 70 - sc * 0.7, gy + 40, 260, 230, 1); izba(ctx, 1010 - sc * 0.7, gy + 40, 260, 230, 2); }
    if (o.snow !== false) snowfall(ctx, t);
  };
  T.hall = (ctx, o = {}) => {
    const t = o.t || 0, fy = o.floor ?? 1300;
    ctx.fillStyle = '#c9553e'; ctx.fillRect(-500, -500, 2080, fy + 500);
    // painted vaults
    for (let k = -2; k < 5; k++) {
      const x = k * 300 + 90;
      ctx.beginPath(); ctx.moveTo(x - 150, fy - 520); ctx.quadraticCurveTo(x, fy - 900, x + 150, fy - 520); ctx.lineWidth = 26; ctx.strokeStyle = '#e8c547'; ctx.stroke(); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke();
      for (let j = 0; j < 5; j++) { const a = Math.PI + (j + 0.5) / 5 * Math.PI, rx = x + Math.cos(a) * 110, ry = fy - 600 + Math.sin(a) * 160; ell(ctx, rx, ry, 18, 12); fs(ctx, j % 2 ? '#3f8a5a' : '#f3e6c4', INK, 3); }
      ctx.beginPath(); ctx.rect(x - 150, fy - 520, 22, 520); fs(ctx, '#a83a2c', INK, 4);
    }
    // small mica windows
    for (const wx of [250, 830]) { ctx.beginPath(); ctx.moveTo(wx - 60, fy - 300); ctx.lineTo(wx - 60, fy - 440); ctx.quadraticCurveTo(wx, fy - 500, wx + 60, fy - 440); ctx.lineTo(wx + 60, fy - 300); ctx.closePath(); fs(ctx, '#e8d8a8', INK, 5); for (let k = 1; k < 4; k++) line(ctx, wx - 60, fy - 300 - k * 40, wx + 60, fy - 300 - k * 40, 'rgba(60,40,20,.4)', 3); }
    // tiled stove
    ctx.beginPath(); ctx.roundRect(470, fy - 620, 160, 620, 10); fs(ctx, '#f4f0e6', INK, 6);
    for (let y = fy - 600; y < fy - 20; y += 50) for (let x = 485; x < 620; x += 45) { ctx.beginPath(); ctx.rect(x, y, 36, 40); fs(ctx, (x + y) % 3 ? '#3f6fb8' : '#3f8a5a', null); ell(ctx, x + 18, y + 20, 8, 8); ctx.fillStyle = '#f4f0e6'; ctx.fill(); }
    // floor + carpet
    const g = ctx.createLinearGradient(0, fy, 0, 2400); g.addColorStop(0, '#8a5a34'); g.addColorStop(1, '#5a3a20');
    ctx.fillStyle = g; ctx.fillRect(-500, fy, 2080, 2600);
    poly(ctx, [[250, fy + 30], [830, fy + 30], [1100, 2000], [-20, 2000]]); fs(ctx, '#8a2a3a', INK, 4);
    poly(ctx, [[300, fy + 60], [780, fy + 60], [1000, 1980], [80, 1980]]); fs(ctx, null, '#e8c547', 6);
    line(ctx, -500, fy, 1580, fy, INK, 6);
    // warm glow
    const gl = ctx.createRadialGradient(540, fy - 300, 50, 540, fy - 300, 900); gl.addColorStop(0, 'rgba(255,220,150,.18)'); gl.addColorStop(1, 'rgba(255,220,150,0)'); ctx.fillStyle = gl; ctx.fillRect(-500, -500, 2080, 2700);
  };
  T.shipyard = (ctx, o = {}) => {
    const t = o.t || 0, gy = o.ground ?? 1250;
    D.sky(ctx, ['#7fb0e0', '#cfe3f2', '#f2efe4'], -500, -500, 2080, gy + 500);
    for (let i = 0; i < 3; i++) D.cloud(ctx, ((i * 560 + 150 + t * 12) % 1900) - 400, 220 + i * 110, 0.9);
    // windmill
    const mx = 900, my = gy - 120;
    poly(ctx, [[mx - 70, my], [mx - 40, my - 330], [mx + 40, my - 330], [mx + 70, my]]); fs(ctx, '#6a5a4a', INK, 5);
    ctx.save(); ctx.translate(mx, my - 330); ctx.rotate(t * 0.8);
    for (let k = 0; k < 4; k++) { ctx.rotate(Math.PI / 2); ctx.beginPath(); ctx.rect(10, -18, 230, 36); fs(ctx, '#f4efe2', INK, 4); for (let j = 1; j < 6; j++) line(ctx, 10 + j * 38, -18, 10 + j * 38, 18, INK, 2); }
    ell(ctx, 0, 0, 16, 16); fs(ctx, '#3a2a1a', INK, 3); ctx.restore();
    // canal
    ctx.fillStyle = '#5f8fb4'; ctx.fillRect(-500, gy - 120, 2080, 120);
    for (let k = 0; k < 8; k++) line(ctx, -400 + k * 220 + Math.sin(t + k) * 20, gy - 70 + (k % 2) * 30, -320 + k * 220 + Math.sin(t + k) * 20, gy - 70 + (k % 2) * 30, 'rgba(255,255,255,.55)', 5);
    // quay + slipway
    ctx.fillStyle = '#a8845a'; ctx.fillRect(-500, gy, 2080, 2600); for (let x = -500; x < 1600; x += 70) line(ctx, x, gy, x - 200, 2400, 'rgba(60,40,20,.25)', 3);
    line(ctx, -500, gy, 1580, gy, INK, 6);
    // hull under construction (ribs)
    ctx.save(); ctx.translate(380, gy - 10);
    ctx.beginPath(); ctx.moveTo(-330, -260); ctx.quadraticCurveTo(-300, 0, -120, 0); ctx.lineTo(220, 0); ctx.quadraticCurveTo(380, -40, 420, -300); ctx.closePath(); fs(ctx, '#8a5a34', INK, 6);
    ctx.save(); ctx.clip(); for (let k = 0; k < 6; k++) line(ctx, -340, -230 + k * 44, 440, -230 + k * 44, 'rgba(40,20,10,.35)', 4); ctx.restore();
    for (let k = 0; k < 7; k++) { const x = -260 + k * 100; ctx.beginPath(); ctx.moveTo(x, -260); ctx.quadraticCurveTo(x + 10, -420, x + 30, -470); ctx.lineWidth = 16; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 9; ctx.strokeStyle = '#b8844a'; ctx.stroke(); }
    for (const x of [-300, 360]) line(ctx, x, 0, x - 40, -520, '#6a4a2a', 14); // scaffold poles
    line(ctx, -340, -380, 400, -380, '#6a4a2a', 12);
    ctx.restore();
  };
  T.gate = (ctx, x, y, s = 1, o = {}) => {
    const t = o.t || 0, open = o.open ?? 0;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    for (const sd of [-1, 1]) { ctx.beginPath(); ctx.rect(sd * 260 - 50, -520, 100, 520); fs(ctx, C.log, INK, 6); for (let k = 1; k < 8; k++) line(ctx, sd * 260 - 50, -520 + k * 65, sd * 260 + 50, -520 + k * 65, C.logDark, 4); }
    poly(ctx, [[-340, -520], [0, -720], [340, -520]]); fs(ctx, '#5a3e2c', INK, 6);
    poly(ctx, [[-350, -514], [0, -728], [350, -514], [320, -540], [0, -700], [-320, -540]]); fs(ctx, C.snow, INK, 4);
    ctx.beginPath(); ctx.rect(-210, -480, 420, 70); fs(ctx, '#7a1f2c', INK, 5); label(ctx, 'GERBANG KOTA', 0, -444, { size: 34, color: '#f2c94c', stroke: false });
    // barrier pole (lifts with open)
    ctx.save(); ctx.translate(-210, -170); ctx.rotate(-open * 1.2);
    ctx.beginPath(); ctx.rect(0, -14, 440, 28); fs(ctx, '#f4f0e6', INK, 5); for (let k = 0; k < 6; k++) { ctx.fillStyle = '#d8333a'; ctx.fillRect(20 + k * 72, -14, 36, 28); }
    ctx.restore();
    ctx.restore();
  };

  // ------------------------------------------------------------------ the beard (co-star)
  /** head centre + scale of a D.char drawn with opts o (matches D.char's headScale pivot) */
  T.head = (o) => { // mirrors D.char's transform chain: jump → lean → squash → shake → bob/jig → head pivot
    const s = o.s || 1, hs = o.headScale || 1, sq = o.squash || 1, t = o.t || 0, seed = o.seed || 0;
    const bob = o.walk ? -Math.abs(Math.sin(t * 9 + seed)) * 10 : Math.sin(t * 2.2 + seed) * 3;
    const jig = o.laugh ? Math.sin(t * 38 + seed) * 4 : 0, lb = o.laugh ? -Math.abs(Math.sin(t * 19 + seed)) * 6 : 0;
    const shx = o.shake ? noise1(t * 31 + seed) * o.shake * 12 : 0, shy = o.shake ? noise1(t * 29 + seed + 50) * o.shake * 8 : 0;
    let px = shx + jig, py = shy + bob + lb + (-268 - 60 * hs);
    px /= Math.sqrt(sq); py *= sq;
    const ln = o.lean || 0, x = px * Math.cos(ln) - py * Math.sin(ln), y = px * Math.sin(ln) + py * Math.cos(ln);
    const rot = ln + (o.tilt || 0) + (o.laugh ? -0.07 + Math.sin(t * 19 + seed) * 0.05 : 0);
    return [o.x + s * x, o.y - (o.jump || 0) + s * y, s * hs, rot];
  };
  T.beard = (ctx, o) => {
    const t = o.t || 0, s = o.s || 1, len = o.len ?? 1, w = o.w ?? 1, col = o.color || '#6a4a2e', ex = o.expr || 'none', seed = o.seed || 0;
    const off = o.off || { x: 0, y: 0, rot: 0 }, tr = o.tremble || 0;
    ctx.save(); ctx.translate(o.x + off.x, o.y + off.y); ctx.rotate((o.rot || 0) + (off.rot || 0)); ctx.scale(s, s);
    if (tr) ctx.translate(noise1(t * 40 + seed) * 6 * tr, noise1(t * 37 + seed + 9) * 3 * tr);
    const bot = 80 + len * 150, half = 82 * w, sway = Math.sin(t * 2.2 + seed) * 6 * len + (tr ? Math.sin(t * 50) * 4 * tr : 0);
    const path = () => {
      ctx.beginPath(); ctx.moveTo(-half, 4);
      ctx.quadraticCurveTo(-70 * w, 50, -30, 50); ctx.quadraticCurveTo(0, 58, 30, 50); ctx.quadraticCurveTo(70 * w, 50, half, 4); // top edge under the mouth
      ctx.bezierCurveTo(half + 14, 60, half * 0.85, bot * 0.7, 26 * w + sway, bot - 10);
      for (let k = 0; k <= 6; k++) { const q = k / 6, xx = lerp(26 * w, -26 * w, q) + sway, yy = bot + (k % 2 ? 18 : -2) + Math.sin(t * 3 + k) * 2; ctx.lineTo(xx, yy); } // wavy tip
      ctx.bezierCurveTo(-half * 0.85, bot * 0.7, -half - 14, 60, -half, 4); ctx.closePath();
    };
    path(); const g = ctx.createLinearGradient(-half, 0, half, 0); g.addColorStop(0, shade(col, 0.12)); g.addColorStop(1, shade(col, -0.2)); fs(ctx, g, INK, 6);
    ctx.save(); path(); ctx.clip();
    for (let k = 0; k < 9; k++) { const x0 = -half * 0.7 + k * half * 0.18; ctx.beginPath(); ctx.moveTo(x0, 40); ctx.quadraticCurveTo(x0 + 6 + sway * 0.4, bot * 0.55, x0 * 0.4 + sway, bot - 6); ctx.lineWidth = 4; ctx.strokeStyle = k % 2 ? shade(col, 0.22) : shade(col, -0.3); ctx.stroke(); }
    ctx.restore();
    // eyes: the beard is a character
    if (ex !== 'none') {
      const ey = 70 + len * 70, es = ex === 'shock' || ex === 'scared' ? 1.35 : 1;
      for (const sd of [-1, 1]) {
        const x = sd * 20 * w + sway * 0.6;
        if (ex === 'calm' || ex === 'proud') { ctx.beginPath(); ctx.moveTo(x - 9, ey); ctx.quadraticCurveTo(x, ey + (ex === 'proud' ? -9 : 6), x + 9, ey); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke(); continue; }
        if (ex === 'squint') { line(ctx, x - 10, ey, x + 10, ey - sd * 2, INK, 5); continue; }
        ell(ctx, x, ey, 11 * es, 12 * es); fs(ctx, '#ffffff', INK, 3.5);
        const pr = ex === 'shock' || ex === 'scared' ? 2.8 : 4.5, jx = ex === 'scared' ? Math.sin(t * 30) * 2 : 0;
        ell(ctx, x + jx + (ex === 'smug' ? 4 : 0), ey + 1, pr, pr); ctx.fillStyle = INK; ctx.fill();
        if (ex === 'smug') { ctx.beginPath(); ctx.ellipse(x, ey, 12, 13, 0, Math.PI, 0); ctx.closePath(); fs(ctx, shade(col, -0.25), INK, 3); }
        if (ex === 'angry') line(ctx, x - 12, ey - 14 + sd * 0, x + 12, ey - 8 - sd * 0, INK, 5), line(ctx, x - sd * 12, ey - 16, x + sd * 12, ey - 8, INK, 5);
        if (ex === 'cry') { const q = (t * 2 + sd) % 1; ell(ctx, x, ey + 14 + q * 40, 4, 6); ctx.fillStyle = `rgba(120,190,255,${1 - q})`; ctx.fill(); }
      }
      if (ex === 'shock' || ex === 'scared') { ell(ctx, sway * 0.6, ey + 30, 7, 9); fs(ctx, '#3a1418', INK, 3); }
      if (ex === 'smug' || ex === 'proud') { ctx.beginPath(); ctx.moveTo(-10 + sway * 0.6, ey + 26); ctx.quadraticCurveTo(sway * 0.6, ey + 34, 12 + sway * 0.6, ey + 24); ctx.lineWidth = 3.5; ctx.strokeStyle = INK; ctx.stroke(); }
    }
    // little legs when detached and running away
    if (o.legs) {
      const ph = t * 18;
      for (const sd of [-1, 1]) { const sw = Math.sin(ph + (sd > 0 ? Math.PI : 0)) * 18; line(ctx, sd * 14 + sway, bot + 6, sd * 14 + sway + sw, bot + 50, INK, 7); ell(ctx, sd * 14 + sway + sw + 6, bot + 52, 11, 6); ctx.fillStyle = INK; ctx.fill(); }
    }
    ctx.restore();
  };
  T.beardOn = (ctx, ch, b = {}) => { const [x, y, s, rot] = T.head(ch); T.beard(ctx, { x, y, s, rot, t: ch.t, seed: ch.seed || 0, ...b }); };
  T.stubble = (ctx, x, y, s = 1) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.beginPath(); ctx.moveTo(-70, 20); ctx.quadraticCurveTo(-60, 74, 0, 80); ctx.quadraticCurveTo(60, 74, 70, 20); ctx.quadraticCurveTo(40, 52, 0, 54); ctx.quadraticCurveTo(-40, 52, -70, 20); ctx.closePath();
    ctx.fillStyle = 'rgba(90,110,140,.28)'; ctx.fill();
    for (let k = 0; k < 26; k++) { ell(ctx, -54 + r2(k, 4) * 108, 34 + r2(k, 6) * 38, 1.6, 1.6); ctx.fillStyle = 'rgba(40,40,50,.5)'; ctx.fill(); }
    ctx.restore();
  };

  // ------------------------------------------------------------------ props
  T.razor = (ctx, x, y, s = 1, o = {}) => {
    const op = clamp(o.open ?? 1), t = o.t || 0;
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
    ctx.beginPath(); ctx.roundRect(-20, -14, 230, 28, 14); fs(ctx, '#2a2024', INK, 5); // handle
    for (let k = 0; k < 3; k++) ell(ctx, 30 + k * 70, 0, 5, 5), ctx.fillStyle = C.gold, ctx.fill();
    ctx.save(); ctx.rotate(-Math.PI * 0.95 * op);
    ctx.beginPath(); ctx.moveTo(-10, -12); ctx.lineTo(-230, -22); ctx.quadraticCurveTo(-262, 0, -230, 24); ctx.lineTo(-10, 12); ctx.closePath(); fs(ctx, '#dfe6ee', INK, 5);
    line(ctx, -20, 10, -228, 20, '#ffffff', 4);
    if (o.gleam) { const q = (t * 1.5) % 1; ctx.save(); ctx.translate(-60 - q * 160, -6); ctx.rotate(t * 3); ctx.beginPath(); for (let k = 0; k < 8; k++) { const rr = k % 2 ? 6 : 26, a = k * Math.PI / 4; ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } ctx.closePath(); ctx.fillStyle = `rgba(255,255,255,${1 - q * 0.5})`; ctx.fill(); ctx.restore(); }
    ctx.restore();
    ell(ctx, 0, 0, 12, 12); fs(ctx, C.gold, INK, 4);
    ctx.restore();
  };
  T.token = (ctx, x, y, s = 1, o = {}) => {
    const spin = o.spin || 0, sx = Math.cos(spin * Math.PI), side = (o.side || 0) ^ (sx < 0 ? 1 : 0);
    ctx.save(); ctx.translate(x, y); ctx.scale(s * Math.max(0.04, Math.abs(sx)), s);
    ell(ctx, 6, 8, 120, 120); ctx.fillStyle = 'rgba(40,20,10,.25)'; ctx.fill();
    ell(ctx, 0, 0, 120, 120); const g = ctx.createRadialGradient(-40, -40, 10, 0, 0, 130); g.addColorStop(0, '#f0b070'); g.addColorStop(1, C.copperDark); fs(ctx, g, INK, 7);
    ell(ctx, 0, 0, 100, 100); fs(ctx, null, 'rgba(60,30,10,.55)', 5);
    if (side === 0) { // relief: nose, mustache and a big beard
      ctx.strokeStyle = 'rgba(60,30,10,.75)'; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(0, -60); ctx.lineTo(-10, -22); ctx.lineTo(4, -18); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-6, -8); ctx.quadraticCurveTo(-30, -14, -46, 4); ctx.moveTo(6, -8); ctx.quadraticCurveTo(30, -14, 46, 4); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-50, 6); ctx.quadraticCurveTo(-46, 70, 0, 84); ctx.quadraticCurveTo(46, 70, 50, 6); ctx.stroke();
      for (let k = -2; k <= 2; k++) { ctx.beginPath(); ctx.moveTo(k * 16, 20); ctx.quadraticCurveTo(k * 18, 50, k * 10, 72); ctx.stroke(); }
      label(ctx, o.year || '1705', 0, -82, { size: 26, color: 'rgba(60,30,10,.85)', stroke: false });
    } else {
      const lines = o.text || ['JANGGUT', 'ADALAH', 'BEBAN'];
      lines.forEach((l, i) => label(ctx, l, 0, -38 + i * 38 - (lines.length - 3) * 19, { size: 30, color: 'rgba(60,30,10,.9)', stroke: false }));
    }
    ell(ctx, -46, -56, 26, 12, -0.6); ctx.fillStyle = 'rgba(255,240,220,.35)'; ctx.fill();
    ctx.restore();
  };
  T.coins = (ctx, x, y, s = 1, o = {}) => {
    const n = o.n || 6, t = o.t || 0;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    for (let k = 0; k < n; k++) { const yy = -k * 12; ell(ctx, (k % 2) * 4, yy, 46, 14); fs(ctx, k === n - 1 ? '#f0c060' : C.gold, INK, 4); }
    ctx.restore();
  };
  T.desk = (ctx, x, y, s = 1, o = {}) => {
    const t = o.t || 0;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.beginPath(); ctx.rect(-320, -10, 640, 230); fs(ctx, '#6a4224', INK, 6);
    for (const sd of [-1, 1]) { ctx.beginPath(); ctx.rect(sd * 250 - 40, 30, 80, 150); fs(ctx, '#5a3820', INK, 4); }
    ctx.beginPath(); ctx.rect(-340, -40, 680, 40); fs(ctx, '#8a5a34', INK, 6);
    // ledger
    poly(ctx, [[-260, -42], [-40, -52], [-40, -12], [-260, -6]]); fs(ctx, '#f4ead2', INK, 4);
    poly(ctx, [[-40, -52], [170, -42], [170, -6], [-40, -12]]); fs(ctx, '#efe2c4', INK, 4);
    for (let k = 0; k < 3; k++) { line(ctx, -240, -36 + k * 9, -60, -44 + k * 9, 'rgba(60,40,20,.45)', 3); line(ctx, -20, -44 + k * 9, 150, -36 + k * 9, 'rgba(60,40,20,.45)', 3); }
    // quill + inkpot
    ell(ctx, 220, -50, 26, 16); fs(ctx, '#1c1a20', INK, 3);
    ctx.beginPath(); ctx.moveTo(214, -58); ctx.quadraticCurveTo(250, -150, 300, -190); ctx.quadraticCurveTo(268, -120, 222, -56); ctx.closePath(); fs(ctx, '#f4f4f0', INK, 3);
    // abacus (schoty)
    ctx.save(); ctx.translate(-150, -150);
    ctx.beginPath(); ctx.rect(-80, -60, 160, 110); fs(ctx, null, '#5a3820', 10);
    for (let r = 0; r < 4; r++) { line(ctx, -76, -38 + r * 26, 76, -38 + r * 26, '#8a6a4a', 3); for (let b = 0; b < 6; b++) { const bx = -60 + b * 18 + (b > 2 ? Math.sin(t * 2 + r) * 10 + 20 : 0); ell(ctx, bx, -38 + r * 26, 8, 9); fs(ctx, b === 2 || b === 3 ? '#2f2a2a' : '#e8dcc0', INK, 2); } }
    ctx.restore();
    if (o.coins !== false) T.coins(ctx, 90, -48, 1, { n: o.coins || 5 });
    ctx.restore();
  };
  T.ukaz = (ctx, x, y, s = 1, o = {}) => {
    const op = ease.outCubic(clamp(o.open ?? 1)), H = 620 * op;
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(40,20,10,.3)'; ctx.fillRect(-250, -H / 2 + 20, 520, H);
    ctx.beginPath(); ctx.rect(-260, -H / 2, 520, H); fs(ctx, '#f1e2bc', INK, 5);
    if (op > 0.5) {
      ctx.globalAlpha = clamp((op - 0.5) * 2);
      label(ctx, o.title || 'UKAZ', 0, -H / 2 + 80, { size: 60, color: '#7a1f2c', stroke: false });
      (o.lines || []).forEach((l, i) => label(ctx, l, 0, -H / 2 + 170 + i * 62, { size: 42, color: '#3a2a1a', stroke: false }));
      for (let k = 0; k < 2; k++) line(ctx, -200, H / 2 - 170 + k * 34, k ? 60 : 200, H / 2 - 170 + k * 34, 'rgba(60,40,20,.35)', 7);
      ell(ctx, 150, H / 2 - 70, 48, 48); fs(ctx, '#b3262e', INK, 5); label(ctx, 'П', 150, H / 2 - 68, { size: 44, color: '#f2c94c', stroke: false }); // Peter's seal
      ctx.globalAlpha = 1;
    }
    for (const sy of [-1, 1]) { ell(ctx, 0, sy * H / 2, 280, 26); fs(ctx, '#e2cc98', INK, 5); }
    ctx.restore();
  };

  D.tsar = T;
})(typeof window !== 'undefined' ? window : globalThis);
