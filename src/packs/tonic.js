/* =========================================================================
 * packs/tonic.js — 1830s–1850s America: patent medicines & the tomato pill craze
 *   K.square     town square: false-front wooden stores, boardwalk, dirt street
 *   K.shop       apothecary interior: shelves of bottles, counter, window
 *   K.wagon      medicine-show wagon with banner + little stage
 *   K.jar        glass jar; o.kind 'mushroom' | 'walnut' | 'fish' | 'tomato' | 'pills'
 *   K.tomato     cartoon TOMATO co-star (acting eyes, tiny limbs, head mirror)
 *                o: x,y(feet) s t expr look armL armR jump squash lean tilt
 *                   mirror(bool) blush sweat shake flip   expr: neutral proud
 *                   smug shock embarrassed laugh worried side
 *   K.pillbox    round pill tin with label; K.pillCut  pill cross-section
 *   K.poster     advertising poster; K.board  checklist board
 *   K.news       newspaper exposé; K.outhouse  wooden outhouse (door slam)
 *   K.fries / K.bottle   modern fries carton + ketchup bottle (the ending)
 *   K.bag        money bag;  K.focus(o, part) framing helper for K.tomato
 * Hats added: 'stovepipe', 'straw'. Story space 1080 x 1920.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, lerp, ease, rnd, noise1 } = root.ENG;
  const D = root.D, INK = D.INK, { ell, poly, fs, line, shade, label } = D;
  const r2 = (i, j = 0) => rnd(i * 13.7 + j * 91.3 + 0.5);
  const TAU = Math.PI * 2;
  const C = {
    sky1: '#7cc0ec', sky2: '#cfe9f7', sky3: '#f7ecd2', dirt: '#c9a06a', dirtDark: '#a07a4a', board: '#9a6a3c', boardDark: '#6e4a2a',
    tomato: '#e2402f', tomatoDark: '#b02a22', leaf: '#4fa34a', leafDark: '#357a32', glass: 'rgba(200,230,240,.55)', paper: '#f4ead2',
  };
  const K = { C };

  // ------------------------------------------------------------------ hats
  const baseHat = D.hat;
  D.hat = function (ctx, hat, t) {
    if (hat === 'stovepipe') { // tall 1830s top hat
      ell(ctx, 0, -62, 118, 22); fs(ctx, '#2a2420', INK, 5);
      ctx.beginPath(); ctx.moveTo(-64, -66); ctx.lineTo(-74, -250); ctx.quadraticCurveTo(0, -262, 74, -250); ctx.lineTo(64, -66); ctx.closePath(); fs(ctx, '#3a322c', INK, 5);
      ctx.fillStyle = '#8e2230'; ctx.fillRect(-66, -104, 132, 24); ctx.strokeRect(-66, -104, 132, 24);
      ell(ctx, 0, -252, 74, 12); fs(ctx, '#4a4038', INK, 4);
    } else if (hat === 'straw') { // farmer's straw hat
      ell(ctx, 0, -62, 140, 26); fs(ctx, '#e8c878', INK, 5);
      ctx.beginPath(); ctx.moveTo(-62, -64); ctx.quadraticCurveTo(-66, -142, 0, -140); ctx.quadraticCurveTo(66, -142, 62, -64); ctx.closePath(); fs(ctx, '#f0d488', INK, 5);
      ctx.fillStyle = '#8a3a2a'; ctx.fillRect(-62, -84, 124, 14);
      for (let k = -4; k <= 4; k++) line(ctx, k * 28, -66, k * 32, -58, 'rgba(120,80,20,.35)', 3);
    } else baseHat(ctx, hat, t);
  };

  // ------------------------------------------------------------------ town
  const store = (ctx, x, base, w, h, i, sign) => {
    const col = ['#c98a5a', '#b8a07a', '#d8b48a', '#a8b8a0', '#c9a0a0'][i % 5];
    // false front
    ctx.beginPath(); ctx.moveTo(x, base); ctx.lineTo(x, base - h); ctx.lineTo(x + w * 0.2, base - h); ctx.lineTo(x + w * 0.2, base - h - 50); ctx.lineTo(x + w * 0.8, base - h - 50); ctx.lineTo(x + w * 0.8, base - h); ctx.lineTo(x + w, base - h); ctx.lineTo(x + w, base); ctx.closePath(); fs(ctx, col, INK, 5);
    for (let k = 1; k < 8; k++) line(ctx, x, base - h + k * (h / 8), x + w, base - h + k * (h / 8), 'rgba(60,35,15,.18)', 3); // clapboard
    ctx.beginPath(); ctx.rect(x + w * 0.12, base - h - 30, w * 0.76, 70); fs(ctx, '#f4ead2', INK, 4);
    label(ctx, sign || ['TOKO', 'APOTEK', 'HOTEL', 'SALOON', 'BANK'][i % 5], x + w / 2, base - h + 5, { size: 34, color: '#5a2a1a', stroke: false });
    // windows + door
    ctx.beginPath(); ctx.rect(x + w * 0.1, base - h * 0.55, w * 0.3, h * 0.3); fs(ctx, '#9ac0d8', INK, 4);
    ctx.beginPath(); ctx.rect(x + w * 0.6, base - h * 0.55, w * 0.3, h * 0.3); fs(ctx, '#9ac0d8', INK, 4);
    ctx.beginPath(); ctx.rect(x + w * 0.4, base - h * 0.42, w * 0.2, h * 0.42); fs(ctx, '#6e4a2a', INK, 4);
    // porch roof
    poly(ctx, [[x - 10, base - h * 0.62], [x + w + 10, base - h * 0.62], [x + w + 30, base - h * 0.52], [x - 30, base - h * 0.52]]); fs(ctx, '#8a5a32', INK, 4);
    for (const px of [x, x + w]) line(ctx, px, base - h * 0.52, px, base, INK, 7);
  };
  K.square = (ctx, o = {}) => {
    const t = o.t || 0, gy = o.ground ?? 1250, sc = o.scroll || 0;
    D.sky(ctx, o.sky || [C.sky1, C.sky2, C.sky3], -500, -500, 2080, gy + 500);
    if (o.sun !== false) D.sun(ctx, o.sunX ?? 860, o.sunY ?? 260, 70, t, '255,236,170');
    for (let i = 0; i < 3; i++) D.cloud(ctx, ((i * 600 + 150 + t * 10 - sc * 0.1) % 1900) - 400, 230 + i * 110, 0.8);
    const signs = o.signs || [];
    for (let i = -2; i < 7; i++) store(ctx, i * 300 - 220 - sc * 0.6, gy, 270, 420 + r2(i, 3) * 120, i + 7, signs[i + 2]);
    // boardwalk + street
    ctx.fillStyle = C.board; ctx.fillRect(-500, gy, 2080, 40); for (let x = -500; x < 1600; x += 46) line(ctx, x - (sc * 0.6 % 46), gy, x - (sc * 0.6 % 46), gy + 40, C.boardDark, 3);
    line(ctx, -500, gy + 40, 1580, gy + 40, INK, 5);
    const g = ctx.createLinearGradient(0, gy + 40, 0, 2400); g.addColorStop(0, '#d8b07a'); g.addColorStop(1, C.dirtDark);
    ctx.fillStyle = g; ctx.fillRect(-500, gy + 40, 2080, 2600);
    for (let k = 0; k < 40; k++) { const q = r2(k, 5), y = gy + 80 + q * q * 900, x = ((r2(k, 6) * 2000 - sc * (0.6 + q)) % 2080 + 2080) % 2080 - 500; ell(ctx, x, y, 8 + q * 30, 3 + q * 8); ctx.fillStyle = 'rgba(110,75,40,.25)'; ctx.fill(); }
  };
  K.shop = (ctx, o = {}) => {
    const t = o.t || 0, fy = o.floor ?? 1300;
    ctx.fillStyle = '#d8c09a'; ctx.fillRect(-500, -500, 2080, fy + 500);
    for (let x = -500; x < 1600; x += 90) line(ctx, x, -500, x, fy, 'rgba(110,70,30,.2)', 5);
    // shelves of bottles
    for (let row = 0; row < 4; row++) {
      const sy = 260 + row * 190;
      ctx.fillStyle = '#7a4a24'; ctx.fillRect(-500, sy, 2080, 22); ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.strokeRect(-500, sy, 2080, 22);
      for (let k = 0; k < 26; k++) {
        const bx = -440 + k * 78 + (row % 2) * 30, h = 70 + r2(k, row) * 60, col = ['#3f7fc4', '#b8452f', '#4fa34a', '#c9a227', '#7a3a6a', '#a8d0e0'][(k + row) % 6];
        ctx.beginPath(); ctx.roundRect(bx - 20, sy - h, 40, h, 8); fs(ctx, col, INK, 3);
        ctx.fillStyle = '#f4ead2'; ctx.fillRect(bx - 14, sy - h * 0.6, 28, h * 0.3);
        ctx.beginPath(); ctx.rect(bx - 8, sy - h - 16, 16, 18); fs(ctx, '#8a5a32', INK, 2);
      }
    }
    // window
    ctx.beginPath(); ctx.rect(760, 1040 - 1040 + fy - 520, 260, 300); fs(ctx, '#bfe0f0', INK, 6); line(ctx, 890, fy - 520, 890, fy - 220, INK, 6); line(ctx, 760, fy - 370, 1020, fy - 370, INK, 6);
    const g = ctx.createLinearGradient(0, fy, 0, 2400); g.addColorStop(0, '#9a6a3c'); g.addColorStop(1, '#5e3a1e');
    ctx.fillStyle = g; ctx.fillRect(-500, fy, 2080, 2600);
    for (let k = -10; k < 12; k++) line(ctx, 540 + k * 50, fy, 540 + k * 240, 2400, 'rgba(40,20,10,.3)', 4);
    line(ctx, -500, fy, 1580, fy, INK, 6);
    if (o.counter) { const [cx, cy, cw] = o.counter; ctx.beginPath(); ctx.rect(cx - cw / 2, cy - 200, cw, 200); fs(ctx, '#7a4a24', INK, 6); ctx.beginPath(); ctx.rect(cx - cw / 2 - 20, cy - 220, cw + 40, 26); fs(ctx, '#9a6a3c', INK, 6); }
  };
  K.wagon = (ctx, x, y, s = 1, o = {}) => {
    const t = o.t || 0;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(60,30,10,.25)'; ell(ctx, 0, 6, 380, 26); ctx.fill();
    for (const wx of [-240, 240]) { ctx.save(); ctx.translate(wx, -70); ell(ctx, 0, 0, 72, 72); fs(ctx, '#c9a227', INK, 6); for (let k = 0; k < 10; k++) { const a = k * TAU / 10; line(ctx, 0, 0, Math.cos(a) * 66, Math.sin(a) * 66, INK, 5); } ell(ctx, 0, 0, 14, 14); fs(ctx, '#8a5a32', INK, 4); ctx.restore(); }
    ctx.beginPath(); ctx.rect(-340, -460, 680, 340); fs(ctx, '#a8323e', INK, 7);
    ctx.beginPath(); ctx.moveTo(-360, -460); ctx.quadraticCurveTo(0, -560, 360, -460); ctx.closePath(); fs(ctx, '#2f4a6a', INK, 7);
    for (let k = 0; k < 9; k++) { const px = -320 + k * 80; ell(ctx, px, -470 + Math.abs(k - 4) * 6, 10, 10); fs(ctx, '#ffd23f', INK, 3); }
    ctx.beginPath(); ctx.rect(-300, -420, 600, 120); fs(ctx, '#f4ead2', INK, 5);
    label(ctx, o.banner || 'OBAT AJAIB!', 0, -358, { size: 72, color: '#a8323e', stroke: false });
    label(ctx, o.sub || 'DR. TOMAT', 0, -230, { size: 52, color: '#ffd23f', stroke: false });
    ctx.beginPath(); ctx.rect(-360, -130, 720, 30); fs(ctx, '#8a5a32', INK, 5); // stage plank
    ctx.restore();
  };
  K.jar = (ctx, x, y, s = 1, o = {}) => {
    const kind = o.kind || 'tomato';
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.rot || 0);
    ctx.beginPath(); ctx.roundRect(-90, -260, 180, 260, 26); fs(ctx, C.glass, INK, 6);
    const fill = { mushroom: '#6a4a32', walnut: '#5a3a24', fish: '#8a9a7a', tomato: '#c8302a', pills: '#f4ead2' }[kind];
    ctx.save(); ctx.beginPath(); ctx.roundRect(-84, -200, 168, 196, 22); ctx.clip();
    ctx.fillStyle = fill; ctx.fillRect(-90, -200, 180, 200);
    if (kind === 'mushroom') for (let k = 0; k < 5; k++) { const mx = -50 + (k % 3) * 50, my = -150 + Math.floor(k / 3) * 70; ctx.beginPath(); ctx.ellipse(mx, my, 30, 20, 0, Math.PI, 0); ctx.closePath(); fs(ctx, '#d8b48a', INK, 3); ctx.fillStyle = '#e8d8b8'; ctx.fillRect(mx - 8, my, 16, 22); }
    if (kind === 'walnut') for (let k = 0; k < 6; k++) { ell(ctx, -50 + (k % 3) * 50, -150 + Math.floor(k / 3) * 70, 24, 20); fs(ctx, '#b88a5a', INK, 3); }
    if (kind === 'fish') for (let k = 0; k < 3; k++) { const fy = -150 + k * 50; ctx.beginPath(); ctx.ellipse(0, fy, 50, 16, 0, 0, TAU); fs(ctx, '#c8d0d8', INK, 3); poly(ctx, [[48, fy], [72, fy - 16], [72, fy + 16]]); fs(ctx, '#c8d0d8', INK, 3); ell(ctx, -32, fy - 3, 4, 4); ctx.fillStyle = INK; ctx.fill(); }
    if (kind === 'tomato') for (let k = 0; k < 5; k++) { ell(ctx, -50 + (k % 3) * 50, -150 + Math.floor(k / 3) * 70, 14, 10); ctx.fillStyle = 'rgba(255,200,180,.4)'; ctx.fill(); }
    if (kind === 'pills') for (let k = 0; k < 14; k++) { ell(ctx, -60 + (k % 5) * 30, -170 + Math.floor(k / 5) * 40, 14, 10); fs(ctx, '#fbf6ea', INK, 2); }
    ctx.restore();
    ctx.beginPath(); ctx.rect(-96, -300, 192, 50); fs(ctx, '#8a5a32', INK, 6);
    ctx.beginPath(); ctx.rect(-70, -140, 140, 70); fs(ctx, C.paper, INK, 4);
    label(ctx, o.text || kind.toUpperCase(), 0, -104, { size: o.textSize || 30, color: '#5a2a1a', stroke: false });
    ell(ctx, -50, -210, 12, 40); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fill();
    ctx.restore();
  };

  // ------------------------------------------------------------------ tomato co-star
  K.focus = (o, part = 'body') => { const s = o.s || 1; return [o.x, o.y - (o.jump || 0) - (part === 'face' ? 210 : 190) * s]; };
  K.tomato = (ctx, o) => {
    const t = o.t || 0, s = o.s || 1, seed = o.seed || 0, ex = o.expr || 'neutral';
    const jump = (o.jump || 0) / s, shK = 1 / (1 + jump / 200);
    ctx.save(); ctx.translate(o.x, o.y); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    const LT = D.light;
    ctx.fillStyle = `rgba(${LT ? LT.tint || '20,30,70' : '0,0,0'},${(LT ? LT.alpha ?? 0.3 : 0.22) * shK})`; ell(ctx, 0, 4, 90 * shK, 14 * shK); ctx.fill();
    ctx.translate(0, -jump);
    if (o.lean) ctx.rotate(o.lean);
    if (o.flip) ctx.scale(-1, 1);
    const sq = o.squash || 1; if (sq !== 1) ctx.scale(1 / Math.sqrt(sq), sq);
    if (o.shake) ctx.translate(noise1(t * 31 + seed) * o.shake * 12, noise1(t * 29 + seed + 5) * o.shake * 8);
    const bob = o.walk ? -Math.abs(Math.sin(t * 10)) * 12 : Math.sin(t * 2.6 + seed) * 3;
    // legs
    const sw = o.walk ? Math.sin(t * 10) * 26 : 0;
    for (const [lx, d] of [[-40, 1], [40, -1]]) { line(ctx, lx, -80, lx + sw * d, -10, INK, 14); line(ctx, lx, -80, lx + sw * d, -10, C.leafDark, 7); ell(ctx, lx + sw * d + 6, -8, 20, 10); fs(ctx, INK, null); }
    ctx.translate(0, bob);
    // arms
    const arm = (side, a) => {
      const sx = side * 108, sy = -190, L = 100, hx = sx + side * Math.sin(a) * L, hy = sy + Math.cos(a) * L;
      line(ctx, sx, sy, hx, hy, INK, 14); line(ctx, sx, sy, hx, hy, C.leafDark, 7);
      ell(ctx, hx, hy, 15, 15); fs(ctx, '#fbf8f0', INK, 5);
      if (o.point === side) { const fx = hx + side * Math.sin(a) * 26, fy = hy + Math.cos(a) * 26; line(ctx, hx, hy, fx, fy, INK, 11); line(ctx, hx, hy, fx, fy, '#fbf8f0', 5); }
    };
    arm(-1, o.armL ?? 0.3); arm(1, o.armR ?? 0.3);
    // body
    ell(ctx, 0, -190, 124, 112);
    const g = ctx.createRadialGradient(-40, -240, 10, 0, -190, 140); g.addColorStop(0, '#ff7a5a'); g.addColorStop(0.6, C.tomato); g.addColorStop(1, C.tomatoDark);
    fs(ctx, g, INK, 7);
    ctx.beginPath(); ctx.moveTo(-60, -290); ctx.quadraticCurveTo(-90, -190, -50, -90); ctx.strokeStyle = 'rgba(120,20,20,.25)'; ctx.lineWidth = 5; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(60, -290); ctx.quadraticCurveTo(90, -190, 50, -90); ctx.stroke();
    ell(ctx, -55, -250, 30, 16, -0.5); ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.fill();
    // leaf cap
    for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + (k - 2) * 0.55; ctx.save(); ctx.translate(0, -296); ctx.rotate(a + Math.PI / 2); ctx.beginPath(); ctx.moveTo(-14, 0); ctx.quadraticCurveTo(0, -60, 14, 0); ctx.closePath(); fs(ctx, C.leaf, INK, 4); ctx.restore(); }
    ctx.beginPath(); ctx.rect(-8, -340, 16, 40); fs(ctx, C.leafDark, INK, 4);
    // head mirror (doctor)
    if (o.mirror) { ctx.beginPath(); ctx.ellipse(0, -256, 122, 30, 0, Math.PI * 1.05, Math.PI * 1.95); ctx.lineWidth = 12; ctx.strokeStyle = '#2a2a30'; ctx.stroke(); ell(ctx, 0, -284, 34, 34); fs(ctx, '#d8dde4', INK, 5); ell(ctx, -8, -292, 12, 12); ctx.fillStyle = '#ffffff'; ctx.fill(); }
    // face
    const look = clamp(o.look ?? 0, -1, 1) * 12, es = o.eyeScale || (ex === 'shock' ? 1.4 : 1);
    const blink = ((t + seed * 1.3) % 3.9) < 0.11 && !['laugh', 'shock', 'embarrassed', 'smug'].includes(ex);
    for (const side of [-1, 1]) {
      const exx = side * 42, eyy = -212;
      if (ex === 'laugh' || blink) { ctx.beginPath(); ctx.moveTo(exx - 22, eyy + 4); ctx.quadraticCurveTo(exx, eyy + (ex === 'laugh' ? -22 : 10), exx + 22, eyy + 4); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke(); continue; }
      const er = 26 * es;
      ell(ctx, exx, eyy - (es - 1) * 8, er, er * 1.1); fs(ctx, '#ffffff', INK, 5);
      const pr = ex === 'shock' ? 6 : 12, lx = ex === 'embarrassed' ? -side * 0 - 14 : ex === 'side' ? 14 : look;
      ell(ctx, exx + lx, eyy + 2 - (es - 1) * 8 + (ex === 'embarrassed' ? 8 : 0), pr, pr * 1.1); ctx.fillStyle = INK; ctx.fill();
      ell(ctx, exx + lx - pr * 0.4, eyy - 3, 3.5, 3.5); ctx.fillStyle = '#fff'; ctx.fill();
      if (ex === 'smug' || ex === 'side') { ctx.beginPath(); ctx.ellipse(exx, eyy, er + 2, er * 1.1 + 2, 0, Math.PI, 0); ctx.closePath(); fs(ctx, C.tomatoDark, INK, 5); }
      const brow = { proud: [-34, -30], smug: [-36, -30], shock: [-52, -52], worried: [-30, -46], embarrassed: [-30, -44], neutral: [-40, -40], laugh: [-46, -46], side: [-38, -34] }[ex] || [-40, -40];
      line(ctx, exx - side * 22, eyy + brow[0], exx + side * 22, eyy + brow[1], INK, 8);
    }
    const my = -150;
    ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.beginPath();
    if (ex === 'shock') { ell(ctx, 0, my + 6, 18, 24); fs(ctx, '#5a1420', INK, 5); }
    else if (ex === 'laugh') { ctx.moveTo(-40, my - 6); ctx.quadraticCurveTo(0, my + 50, 40, my - 6); ctx.closePath(); fs(ctx, '#5a1420', INK, 5); }
    else if (ex === 'proud' || ex === 'smug') { ctx.moveTo(-34, my - 2); ctx.quadraticCurveTo(0, my + 26, 38, my - 10); ctx.stroke(); }
    else if (ex === 'worried' || ex === 'embarrassed') { ctx.moveTo(-26, my + 8); for (let k = 1; k <= 6; k++) ctx.lineTo(-26 + k * 9, my + 8 + (k % 2 ? -5 : 5)); ctx.stroke(); }
    else { ctx.moveTo(-26, my); ctx.quadraticCurveTo(0, my + 16, 26, my); ctx.stroke(); }
    if (o.blush || ex === 'embarrassed') for (const sd of [-1, 1]) { ell(ctx, sd * 74, -168, 22, 12); ctx.fillStyle = 'rgba(255,170,190,.85)'; ctx.fill(); for (let k = 0; k < 3; k++) line(ctx, sd * 74 - 12 + k * 10, -176, sd * 74 - 18 + k * 10, -160, 'rgba(160,30,40,.6)', 3); }
    if (o.sweat) { const q = (t * 1.3) % 1; ctx.beginPath(); ctx.moveTo(110, -260 + q * 50); ctx.quadraticCurveTo(122, -236 + q * 50, 110, -228 + q * 50); ctx.quadraticCurveTo(98, -236 + q * 50, 110, -260 + q * 50); fs(ctx, 'rgba(150,210,255,.9)', INK, 3); }
    ctx.restore();
  };

  // ------------------------------------------------------------------ props
  K.pillbox = (ctx, x, y, s = 1, o = {}) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
    ell(ctx, 0, 40, 110, 30); fs(ctx, o.color || '#2f6a8a', INK, 5);
    ctx.beginPath(); ctx.rect(-110, -40, 220, 80); fs(ctx, o.color || '#2f6a8a', null); line(ctx, -110, -40, -110, 40, INK, 5); line(ctx, 110, -40, 110, 40, INK, 5);
    ell(ctx, 0, -40, 110, 30); fs(ctx, '#f4ead2', INK, 5);
    label(ctx, o.text || 'PIL TOMAT', 0, -42, { size: o.size || 30, color: '#a8323e', stroke: false });
    if (o.sub) label(ctx, o.sub, 0, 10, { size: 24, color: '#ffffff', stroke: false });
    ctx.restore();
  };
  K.pillCut = (ctx, x, y, s = 1, o = {}) => {
    const red = o.red ?? 0.08;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ell(ctx, 0, 0, 260, 170); fs(ctx, '#efe2c4', INK, 8);
    ell(ctx, 0, 0, 220, 136); fs(ctx, '#e2d0a8', null);
    for (let k = 0; k < 40; k++) { ell(ctx, (r2(k, 1) - 0.5) * 380, (r2(k, 2) - 0.5) * 220, 4, 4); ctx.fillStyle = 'rgba(120,90,50,.35)'; ctx.fill(); }
    ell(ctx, 40, -10, 220 * Math.sqrt(red), 136 * Math.sqrt(red)); fs(ctx, '#e2402f', INK, 4);
    ctx.restore();
  };
  K.poster = (ctx, x, y, s = 1, o = {}) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(40,20,10,.3)'; ctx.fillRect(-180, -230, 380, 480);
    ctx.beginPath(); ctx.rect(-190, -240, 380, 480); fs(ctx, o.bg || C.paper, INK, 5);
    label(ctx, o.title || 'OBAT AJAIB!', 0, -170, { size: o.titleSize || 52, color: o.color || '#a8323e', stroke: false });
    (o.lines || []).forEach((l, i) => label(ctx, l, 0, -90 + i * 52, { size: 34, color: '#2a1a10', stroke: false }));
    if (o.tomato) { ell(ctx, 0, 140, 70, 62); fs(ctx, C.tomato, INK, 5); for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + (k - 2) * 0.55; line(ctx, 0, 84, Math.cos(a) * 34, 84 + Math.sin(a) * 30, C.leafDark, 9); } }
    for (const [px, py] of [[-170, -220], [170, -220]]) { ell(ctx, px, py, 8, 8); fs(ctx, '#c9a227', INK, 2); }
    ctx.restore();
  };
  K.board = (ctx, x, y, s = 1, o = {}) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const items = o.items || [];
    ctx.beginPath(); ctx.rect(-300, -60, 600, 90 + items.length * 90); fs(ctx, '#2f3a32', '#7a4a24', 16);
    if (o.title) label(ctx, o.title, 0, -10, { size: 50, color: '#ffffff', stroke: false });
    items.forEach((it, i) => {
      const q = clamp(it.on ?? 0), yy = 80 + i * 90;
      if (q <= 0) return;
      ctx.save(); ctx.globalAlpha = q;
      label(ctx, it.text, -40, yy, { size: 46, color: '#f4f0e6', stroke: false });
      ctx.beginPath(); ctx.moveTo(200, yy); ctx.lineTo(225, yy + 25); ctx.lineTo(270, yy - 30); ctx.lineWidth = 12; ctx.strokeStyle = '#7ad07a'; ctx.stroke();
      ctx.restore();
    });
    ctx.restore();
  };
  K.news = (ctx, o) => {
    const s = o.s || 1;
    ctx.save(); ctx.translate(o.x, o.y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(20,25,60,.3)'; ctx.fillRect(-300, -380, 620, 780);
    ctx.beginPath(); ctx.rect(-310, -400, 620, 780); fs(ctx, '#f2ead8', INK, 5);
    ctx.fillStyle = INK; ctx.font = '900 60px Georgia, "DejaVu Serif", serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(o.masthead || 'KABAR OHIO', 0, -330);
    line(ctx, -280, -285, 280, -285, INK, 5); line(ctx, -280, -272, 280, -272, INK, 2);
    ctx.font = '900 54px Inter, "Arial Black", sans-serif';
    const words = (o.headline || '').split(' '); let ln = '', yy = -215; const lines = [];
    for (const w of words) { const tst = ln ? ln + ' ' + w : w; if (ctx.measureText(tst).width > 540) { lines.push(ln); ln = w; } else ln = tst; }
    lines.push(ln); for (const l of lines) { ctx.fillText(l, 0, yy); yy += 62; }
    ctx.save(); ctx.beginPath(); ctx.rect(-280, yy - 10, 560, 300); fs(ctx, '#d8cfba', INK, 4); ctx.clip();
    if (o.picture) { ctx.translate(0, yy + 140); o.picture(ctx); }
    ctx.restore();
    for (let k = 0; k < 4; k++) line(ctx, -280, yy + 320 + k * 22, k === 3 ? 60 : 280, yy + 320 + k * 22, 'rgba(27,26,47,.35)', 8);
    ctx.restore();
  };
  K.outhouse = (ctx, x, y, s = 1, o = {}) => {
    const door = clamp(o.door ?? 0); // 0 open, 1 slammed shut
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.beginPath(); ctx.rect(-130, -420, 260, 420); fs(ctx, '#9a6a3c', INK, 6);
    for (let k = 1; k < 5; k++) line(ctx, -130 + k * 52, -420, -130 + k * 52, 0, 'rgba(60,35,15,.35)', 4);
    poly(ctx, [[-160, -420], [0, -500], [160, -420]]); fs(ctx, '#6e4a2a', INK, 6);
    ctx.fillStyle = '#2a1a10'; ctx.fillRect(-90, -360, 180, 360);
    ctx.save(); ctx.translate(-90, 0); ctx.scale(lerp(-0.35, 1, door), 1);
    ctx.beginPath(); ctx.rect(0, -360, 180, 360); fs(ctx, '#b07a48', INK, 5);
    ctx.beginPath(); ctx.arc(90, -290, 26, Math.PI * 0.35, Math.PI * 1.65); ctx.arc(100, -290, 20, Math.PI * 1.6, Math.PI * 0.4, true); ctx.closePath(); fs(ctx, '#2a1a10', null);
    ctx.restore();
    ctx.restore();
  };
  K.fries = (ctx, x, y, s = 1, o = {}) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    for (let k = 0; k < 9; k++) { const fx = -90 + k * 22, h = 150 + r2(k, 4) * 80; ctx.save(); ctx.translate(fx, -200); ctx.rotate((k - 4) * 0.06); ctx.beginPath(); ctx.rect(-10, -h, 20, h); fs(ctx, '#f2c94c', INK, 4); ctx.restore(); }
    poly(ctx, [[-130, -260], [130, -260], [100, 0], [-100, 0]]); fs(ctx, '#d8333a', INK, 6);
    ell(ctx, 0, -140, 40, 40); fs(ctx, '#ffd23f', INK, 4);
    ctx.restore();
  };
  K.bottle = (ctx, x, y, s = 1, o = {}) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
    ctx.beginPath(); ctx.moveTo(-80, 0); ctx.lineTo(-90, -280); ctx.quadraticCurveTo(-90, -360, -36, -390); ctx.lineTo(-36, -440); ctx.lineTo(36, -440); ctx.lineTo(36, -390); ctx.quadraticCurveTo(90, -360, 90, -280); ctx.lineTo(80, 0); ctx.closePath(); fs(ctx, '#d8333a', INK, 6);
    ctx.beginPath(); ctx.rect(-40, -500, 80, 64); fs(ctx, '#f4f0e6', INK, 5);
    ctx.beginPath(); ctx.rect(-80, -230, 160, 120); fs(ctx, '#f4f0e6', INK, 5);
    label(ctx, o.text || 'SAUS', 0, -190, { size: 34, color: '#d8333a', stroke: false });
    label(ctx, 'TOMAT', 0, -146, { size: 34, color: '#d8333a', stroke: false });
    ell(ctx, -50, -300, 12, 50); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fill();
    ctx.restore();
  };
  K.bag = (ctx, x, y, s = 1) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.beginPath(); ctx.moveTo(-50, -90); ctx.quadraticCurveTo(-90, -20, -70, 30); ctx.quadraticCurveTo(0, 60, 70, 30); ctx.quadraticCurveTo(90, -20, 50, -90); ctx.closePath(); fs(ctx, '#c9a96a', INK, 5);
    line(ctx, -44, -90, 44, -90, '#7a4a24', 10); label(ctx, '$', 0, -10, { size: 64, color: '#3a5a2a', stroke: false });
    ctx.restore();
  };

  D.tonic = K;
})(typeof window !== 'undefined' ? window : globalThis);
