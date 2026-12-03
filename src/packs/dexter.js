/* =========================================================================
 * packs/dexter.js — Federal-era New England (1780–1810) + trade destinations
 *   X.harbour     sky, sea, wharf planks, clapboard houses, masts; o.ground
 *   X.ship        3-mast merchant ship; o.cargo (coal sacks on deck), o.t bob
 *   X.sack        coal sack
 *   X.coaltown    grimy English coal town: brick rows, chimneys + smoke, pit wheel
 *   X.plantation  Caribbean sugar estate: palms, cane, boiling house
 *   X.vat         molasses vat (o.steam)
 *   X.pan         brass bed-warming pan with long handle (x, y, s, ang)
 *   X.money       Continental paper-money bundle (o.gold 0..1 turns it gold)
 *   X.mansion     gaudy mansion with columns + statues
 *   X.book        open book page; o.mode 'plain' (no punctuation) | 'punct'
 *   X.shaker      salt shaker (sprinkles punctuation)
 *   X.sign        protest placard
 * Hats: 'tricorne', 'wigtri' (tricorne + powdered side curls), 'plume'
 * (gaudy gold tricorne with feathers), 'planter' (wide straw).
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, lerp, ease, rnd, noise1 } = root.ENG;
  const D = root.D, INK = D.INK, { ell, poly, fs, line, shade, label } = D;
  const r2 = (i, j = 0) => rnd(i * 13.7 + j * 91.3 + 0.5);
  const TAU = Math.PI * 2;
  const C = { sky1: '#6fb3e6', sky2: '#cfe8f6', sky3: '#f6ecd6', sea: '#3f7fa8', seaDark: '#2f6488', wood: '#9a6a3c', woodDark: '#6e4a2a',
    clap: ['#f2efe6', '#c9d4dc', '#b8473a', '#e8d9b0', '#9aa8a0'], brass: '#d9a441', brassDark: '#a8782a', note: '#e8e2c4', noteInk: '#4a5a3a', gold: '#f2c94c' };
  const X = { C };

  // ------------------------------------------------------------------ hats
  const baseHat = D.hat;
  const tri = (ctx, col, trim) => {
    ctx.beginPath(); ctx.moveTo(-118, -58); ctx.quadraticCurveTo(-60, -150, 0, -132); ctx.quadraticCurveTo(60, -150, 118, -58);
    ctx.quadraticCurveTo(60, -86, 0, -60); ctx.quadraticCurveTo(-60, -86, -118, -58); ctx.closePath(); fs(ctx, col, INK, 5);
    if (trim) { ctx.beginPath(); ctx.moveTo(-112, -62); ctx.quadraticCurveTo(-60, -140, 0, -124); ctx.quadraticCurveTo(60, -140, 112, -62); ctx.lineWidth = 7; ctx.strokeStyle = trim; ctx.stroke(); }
  };
  D.hat = function (ctx, hat, t) {
    if (hat === 'tricorne') tri(ctx, '#2a2428', null);
    else if (hat === 'wigtri') {
      for (const sd of [-1, 1]) for (let k = 0; k < 2; k++) { ell(ctx, sd * 82, -20 + k * 30, 20, 16); fs(ctx, '#f2f2ee', INK, 4); }
      tri(ctx, '#2a2428', null);
    } else if (hat === 'plume') {
      for (const [a, col] of [[-0.5, '#d8333a'], [-0.15, '#f2f0e8'], [0.25, '#3f7fc4']]) {
        ctx.save(); ctx.translate(20, -120); ctx.rotate(a);
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(40, -110, 10, -190); ctx.quadraticCurveTo(-30, -100, 0, 0); fs(ctx, col, INK, 4); ctx.restore();
      }
      tri(ctx, '#5a2a6a', C.gold);
      ell(ctx, 0, -100, 16, 16); fs(ctx, '#e0303a', INK, 4);
    } else if (hat === 'planter') {
      ell(ctx, 0, -60, 140, 24); fs(ctx, '#e6cf8a', INK, 5);
      ctx.beginPath(); ctx.moveTo(-64, -62); ctx.quadraticCurveTo(-60, -130, 0, -128); ctx.quadraticCurveTo(60, -130, 64, -62); ctx.closePath(); fs(ctx, '#ecd896', INK, 5);
      ctx.fillStyle = '#7a4a2a'; ctx.fillRect(-64, -82, 128, 14);
    } else baseHat(ctx, hat, t);
  };

  // ------------------------------------------------------------------ harbour
  const house = (ctx, x, base, w, h, i) => {
    const col = C.clap[i % C.clap.length];
    ctx.beginPath(); ctx.rect(x, base - h, w, h); fs(ctx, col, INK, 5);
    for (let y = base - h + 16; y < base; y += 18) line(ctx, x + 3, y, x + w - 3, y, 'rgba(0,0,0,.1)', 2); // clapboards
    poly(ctx, [[x - 14, base - h], [x + w / 2, base - h - w * 0.45], [x + w + 14, base - h]]); fs(ctx, '#4a4a52', INK, 5);
    ctx.beginPath(); ctx.rect(x + w / 2 - 12, base - h - w * 0.45 - 10, 24, 40); fs(ctx, '#8a4a3a', INK, 3);
    for (let r = 0; r < 2; r++) for (let k = 0; k < 3; k++) {
      const wx = x + 18 + k * (w - 36) / 3, wy = base - h + 26 + r * (h * 0.42);
      ctx.beginPath(); ctx.rect(wx, wy, (w - 36) / 3 - 14, h * 0.26); fs(ctx, '#d6e6ee', INK, 3);
      ctx.fillStyle = '#2f4a3a'; ctx.fillRect(wx - 9, wy, 7, h * 0.26); ctx.fillRect(wx + (w - 36) / 3 - 12, wy, 7, h * 0.26);
    }
    ctx.beginPath(); ctx.rect(x + w / 2 - 20, base - 70, 40, 70); fs(ctx, '#3a2a1e', INK, 4);
  };
  X.harbour = (ctx, o = {}) => {
    const t = o.t || 0, gy = o.ground ?? 1250, sc = o.scroll || 0;
    D.sky(ctx, o.sky || [C.sky1, C.sky2, C.sky3], -500, -500, 2080, gy + 500);
    if (o.sun !== false) D.sun(ctx, o.sunX ?? 860, o.sunY ?? 260, 70, t, '255,236,170');
    for (let i = 0; i < 3; i++) D.cloud(ctx, ((i * 580 + 140 + t * 10) % 1900) - 400, 220 + i * 120, 0.8);
    // sea strip + masts behind the houses (left side), houses on the right
    ctx.fillStyle = C.sea; ctx.fillRect(-500, gy - 300, 2080, 300);
    for (let k = 0; k < 8; k++) line(ctx, -400 + k * 260 + Math.sin(t + k) * 10, gy - 250 + (k % 3) * 70, -320 + k * 260 + Math.sin(t + k) * 10, gy - 250 + (k % 3) * 70, 'rgba(255,255,255,.5)', 4);
    for (let k = 0; k < 4; k++) { const mx = -260 + k * 170 - sc * 0.4; line(ctx, mx, gy - 260, mx, gy - 760 + (k % 2) * 80, INK, 7); line(ctx, mx - 60, gy - 620, mx + 60, gy - 620, INK, 5); }
    for (let i = 0; i < 6; i++) house(ctx, 430 + i * 230 - sc * 0.6 - (o.housesLeft ? 700 : 0), gy, 200, 300 + r2(i, 3) * 120, i);
    // wharf
    const g = ctx.createLinearGradient(0, gy, 0, 2400); g.addColorStop(0, '#b08458'); g.addColorStop(1, '#7a5634');
    ctx.fillStyle = g; ctx.fillRect(-500, gy, 2080, 2600);
    for (let k = 0; k < 16; k++) { const q = k / 16, y = gy + 18 + q * q * 1100; line(ctx, -500, y, 1580, y, 'rgba(60,35,15,.4)', 3 + q * 4); }
    line(ctx, -500, gy, 1580, gy, INK, 6);
    for (let k = 0; k < 5; k++) { const bx = -300 + k * 420 - sc * 0.8; ctx.beginPath(); ctx.rect(bx, gy - 50, 28, 60); fs(ctx, '#5a3a22', INK, 4); } // bollards
  };

  X.ship = (ctx, x, y, s = 1, o = {}) => {
    const t = o.t || 0, bob = Math.sin(t * 2) * 8;
    ctx.save(); ctx.translate(x, y + bob); ctx.rotate(Math.sin(t * 1.6) * 0.02); ctx.scale(s * (o.flip ? -1 : 1), s);
    ctx.beginPath(); ctx.moveTo(-340, -80); ctx.lineTo(360, -80); ctx.lineTo(300, 40); ctx.lineTo(-300, 40); ctx.closePath(); fs(ctx, '#5a3a24', INK, 6);
    ctx.fillStyle = '#e8c547'; ctx.fillRect(-330, -70, 680, 12);
    for (let k = 0; k < 6; k++) { ell(ctx, -220 + k * 90, -30, 12, 12); fs(ctx, '#2a1a10', INK, 3); }
    for (const [mx, mh] of [[-180, 520], [20, 600], [220, 480]]) {
      line(ctx, mx, -80, mx, -80 - mh, INK, 10);
      for (const [yy, ww] of [[0.32, 120], [0.62, 100]]) { const sy = -80 - mh * yy; ctx.beginPath(); ctx.moveTo(mx - ww, sy - 110); ctx.quadraticCurveTo(mx, sy - 130 + Math.sin(t * 3) * 6, mx + ww, sy - 110); ctx.lineTo(mx + ww * 0.9, sy); ctx.quadraticCurveTo(mx, sy + 20, mx - ww * 0.9, sy); ctx.closePath(); fs(ctx, '#f4efe2', INK, 5); }
    }
    ctx.beginPath(); ctx.moveTo(20, -680); ctx.lineTo(90, -660); ctx.lineTo(20, -640); fs(ctx, '#3f6ad8', INK, 3);
    if (o.cargo) for (let k = 0; k < 5; k++) X.sack(ctx, -260 + k * 110, -88, 0.55);
    ctx.restore();
  };
  X.sack = (ctx, x, y, s = 1, txt = 'COAL') => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.beginPath(); ctx.moveTo(-70, 0); ctx.quadraticCurveTo(-90, -110, -40, -140); ctx.lineTo(40, -140); ctx.quadraticCurveTo(90, -110, 70, 0); ctx.closePath(); fs(ctx, '#b89a6a', INK, 5);
    for (let k = 0; k < 4; k++) { ell(ctx, -30 + k * 20, -150 - (k % 2) * 10, 16, 12); fs(ctx, '#1c1a20', INK, 3); }
    label(ctx, txt, 0, -60, { size: 30, color: '#3a2a1a', stroke: false });
    ctx.restore();
  };

  // ------------------------------------------------------------------ Newcastle
  X.coaltown = (ctx, o = {}) => {
    const t = o.t || 0, gy = o.ground ?? 1250;
    D.sky(ctx, ['#7a7f88', '#a8a6a0', '#c9bfa8'], -500, -500, 2080, gy + 500);
    for (let k = 0; k < 5; k++) { // chimneys + smoke
      const cx = -200 + k * 330, top = gy - 620 - (k % 2) * 120;
      ctx.beginPath(); ctx.rect(cx - 26, top, 52, gy - top); fs(ctx, '#7a3a2a', INK, 5);
      for (let j = 0; j < 4; j++) { const q = (t * 0.4 + j / 4 + k * 0.13) % 1; ell(ctx, cx + q * 140, top - q * 300, 40 + q * 70, 30 + q * 50); fs(ctx, `rgba(60,60,66,${0.7 * (1 - q)})`, null); }
    }
    // pit head wheel
    ctx.save(); ctx.translate(880, gy - 360);
    for (const d of [-1, 1]) line(ctx, d * 90, 360, 0, 0, INK, 10);
    ell(ctx, 0, 0, 90, 90); ctx.lineWidth = 10; ctx.strokeStyle = INK; ctx.stroke();
    ctx.rotate(t * 0.8); for (let k = 0; k < 6; k++) { const a = k * TAU / 6; line(ctx, 0, 0, Math.cos(a) * 88, Math.sin(a) * 88, INK, 5); }
    ctx.restore();
    for (let i = -1; i < 6; i++) { // terraced brick rows
      const x = i * 220 - 120, h = 300 + r2(i, 6) * 80;
      ctx.beginPath(); ctx.rect(x, gy - h, 210, h); fs(ctx, '#8a4a36', INK, 5);
      for (let y = gy - h + 20; y < gy; y += 26) line(ctx, x + 3, y, x + 207, y, 'rgba(0,0,0,.15)', 2);
      poly(ctx, [[x - 8, gy - h], [x + 105, gy - h - 80], [x + 218, gy - h]]); fs(ctx, '#3a3a40', INK, 5);
      for (let k = 0; k < 2; k++) { ctx.beginPath(); ctx.rect(x + 30 + k * 100, gy - h + 60, 50, 70); fs(ctx, '#ffd88a', INK, 3); }
    }
    ctx.fillStyle = 'rgba(40,40,50,.18)'; ctx.fillRect(-500, -500, 2080, gy + 500);
    const g = ctx.createLinearGradient(0, gy, 0, 2400); g.addColorStop(0, '#5a5a5e'); g.addColorStop(1, '#2e2e34');
    ctx.fillStyle = g; ctx.fillRect(-500, gy, 2080, 2600); line(ctx, -500, gy, 1580, gy, INK, 6);
    for (let k = 0; k < 30; k++) { ell(ctx, r2(k, 1) * 1880 - 400, gy + 40 + r2(k, 2) * 700, 10 + r2(k, 3) * 14, 6 + r2(k, 4) * 8); ctx.fillStyle = 'rgba(15,15,20,.5)'; ctx.fill(); }
  };

  // ------------------------------------------------------------------ Caribbean
  const palm = (ctx, x, y, s, t) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.beginPath(); ctx.moveTo(-14, 0); ctx.quadraticCurveTo(10, -200, 30, -420); ctx.lineTo(50, -420); ctx.quadraticCurveTo(30, -200, 14, 0); ctx.closePath(); fs(ctx, '#9a7a4a', INK, 5);
    for (let k = 0; k < 6; k++) { const a = -Math.PI + k * Math.PI / 5 + Math.sin(t * 1.5 + k) * 0.05; ctx.save(); ctx.translate(40, -420); ctx.rotate(a); ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(110, -50, 220, 30); ctx.quadraticCurveTo(110, -10, 0, 0); fs(ctx, '#4f9a4a', INK, 4); ctx.restore(); }
    ctx.restore();
  };
  X.plantation = (ctx, o = {}) => {
    const t = o.t || 0, gy = o.ground ?? 1250;
    D.sky(ctx, ['#2f9be0', '#8fd0f2', '#fff0c4'], -500, -500, 2080, gy + 500);
    D.sun(ctx, o.sunX ?? 820, 240, 90, t, '255,220,120');
    ctx.fillStyle = '#4a9a6a'; ctx.beginPath(); ctx.moveTo(-500, gy - 120); for (let x = -500; x <= 1580; x += 60) ctx.lineTo(x, gy - 160 - noise1(x * 0.004 + 2) * 80); ctx.lineTo(1580, gy); ctx.lineTo(-500, gy); ctx.fill();
    for (let k = 0; k < 60; k++) { const cx = -460 + k * 36; line(ctx, cx, gy, cx + Math.sin(t * 2 + k) * 6, gy - 120 - (k % 3) * 20, '#6fb04a', 6); } // cane
    // boiling house
    ctx.beginPath(); ctx.rect(560, gy - 330, 420, 330); fs(ctx, '#e8dcc0', INK, 6);
    poly(ctx, [[540, gy - 330], [770, gy - 470], [1000, gy - 330]]); fs(ctx, '#8a5a3a', INK, 6);
    ctx.beginPath(); ctx.rect(900, gy - 560, 50, 200); fs(ctx, '#9a5a3a', INK, 5);
    for (let j = 0; j < 3; j++) { const q = (t * 0.5 + j / 3) % 1; ell(ctx, 925 + q * 60, gy - 580 - q * 200, 30 + q * 40, 24 + q * 30); fs(ctx, `rgba(240,240,240,${0.8 * (1 - q)})`, null); }
    for (const [px, s] of [[120, 0.9], [-120, 0.7], [1080, 0.8]]) palm(ctx, px, gy + 10, s, t);
    const g = ctx.createLinearGradient(0, gy, 0, 2400); g.addColorStop(0, '#d9b98a'); g.addColorStop(1, '#a8885a');
    ctx.fillStyle = g; ctx.fillRect(-500, gy, 2080, 2600); line(ctx, -500, gy, 1580, gy, INK, 6);
  };
  X.vat = (ctx, x, y, s = 1, o = {}) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.beginPath(); ctx.moveTo(-170, -160); ctx.lineTo(170, -160); ctx.lineTo(140, 0); ctx.lineTo(-140, 0); ctx.closePath(); fs(ctx, '#5a5a62', INK, 6);
    ell(ctx, 0, -160, 170, 34); fs(ctx, '#7a4a1e', INK, 6); ell(ctx, -40, -168, 60, 10); ctx.fillStyle = 'rgba(255,220,160,.35)'; ctx.fill();
    if (o.steam !== false) for (let j = 0; j < 3; j++) { const q = ((o.t || 0) * 0.6 + j / 3) % 1; ell(ctx, -60 + j * 60, -200 - q * 160, 24 + q * 30, 20 + q * 24); fs(ctx, `rgba(255,255,255,${0.7 * (1 - q)})`, null); }
    ctx.restore();
  };

  // ------------------------------------------------------------------ props
  X.pan = (ctx, x, y, s = 1, ang = 0, o = {}) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s);
    line(ctx, 0, 0, 0, 360, INK, 22); line(ctx, 0, 0, 0, 360, '#8a5a32', 13);
    ell(ctx, 0, -70, 80, 80); fs(ctx, C.brass, INK, 6);
    ell(ctx, 0, -70, 60, 60); fs(ctx, shade(C.brass, 0.15), INK, 3);
    if (o.molasses) { ell(ctx, 0, -70, 52, 52); fs(ctx, '#7a4a1e', null); ell(ctx, -16, -84, 18, 8); ctx.fillStyle = 'rgba(255,220,160,.5)'; ctx.fill(); }
    else for (let k = 0; k < 8; k++) { const a = k * TAU / 8; ell(ctx, Math.cos(a) * 34, -70 + Math.sin(a) * 34, 5, 5); ctx.fillStyle = C.brassDark; ctx.fill(); }
    ctx.restore();
  };
  X.money = (ctx, x, y, s = 1, o = {}) => {
    const gq = clamp(o.gold || 0);
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
    for (let k = 0; k < 3; k++) {
      ctx.beginPath(); ctx.rect(-110, -50 - k * 8, 220, 100);
      const c0 = k === 2 ? C.note : shade(C.note, -0.08);
      fs(ctx, gq > 0 ? `rgb(${lerp(232, 242, gq)},${lerp(226, 201, gq)},${lerp(196, 76, gq)})` : c0, INK, 4);
    }
    ctx.strokeStyle = gq > 0.5 ? '#a8782a' : C.noteInk; ctx.lineWidth = 3; ctx.strokeRect(-98, -54, 196, 80);
    label(ctx, gq > 0.5 ? '$$$' : 'CONTINENTAL', 0, -14, { size: gq > 0.5 ? 40 : 24, color: gq > 0.5 ? '#7a5010' : C.noteInk, stroke: false });
    ctx.fillStyle = '#c9a227'; ctx.fillRect(-14, -70, 28, 110);
    ctx.restore();
  };
  X.mansion = (ctx, o = {}) => {
    const t = o.t || 0, gy = o.ground ?? 1300;
    D.sky(ctx, [C.sky1, C.sky2, C.sky3], -500, -500, 2080, gy + 500);
    D.sun(ctx, 860, 240, 70, t, '255,236,170');
    ctx.beginPath(); ctx.rect(80, gy - 560, 920, 560); fs(ctx, '#f4efe2', INK, 6);
    poly(ctx, [[40, gy - 560], [540, gy - 800], [1040, gy - 560]]); fs(ctx, '#3f6a5a', INK, 6);
    ell(ctx, 540, gy - 860, 60, 60); fs(ctx, C.gold, INK, 5); line(ctx, 540, gy - 920, 540, gy - 1000, INK, 6); // golden dome-ish cupola + eagle pole
    poly(ctx, [[500, gy - 1000], [580, gy - 1000], [540, gy - 1040]]); fs(ctx, C.gold, INK, 4);
    for (let k = 0; k < 6; k++) { ctx.beginPath(); ctx.rect(150 + k * 150, gy - 520, 40, 520); fs(ctx, '#ffffff', INK, 4); }
    for (let r = 0; r < 2; r++) for (let k = 0; k < 5; k++) { ctx.beginPath(); ctx.rect(200 + k * 150, gy - 470 + r * 230, 60, 120); fs(ctx, '#bcd6e6', INK, 3); }
    // statues on pedestals along the front fence
    for (let k = 0; k < 5; k++) {
      const sx = -60 + k * 300; ctx.beginPath(); ctx.rect(sx - 40, gy + 30, 80, 120); fs(ctx, '#d8d0c4', INK, 4);
      ell(ctx, sx, gy - 60, 26, 28); fs(ctx, '#ece6dc', INK, 4); ctx.beginPath(); ctx.moveTo(sx - 30, gy + 30); ctx.quadraticCurveTo(sx - 34, gy - 40, sx, gy - 34); ctx.quadraticCurveTo(sx + 34, gy - 40, sx + 30, gy + 30); ctx.closePath(); fs(ctx, '#ece6dc', INK, 4);
    }
    const g = ctx.createLinearGradient(0, gy, 0, 2400); g.addColorStop(0, '#7fb06a'); g.addColorStop(1, '#4f8a4a');
    ctx.fillStyle = g; ctx.fillRect(-500, gy + 150, 2080, 2600); ctx.fillStyle = '#c9b89a'; ctx.fillRect(-500, gy, 2080, 150);
    line(ctx, -500, gy, 1580, gy, INK, 6);
  };
  X.book = (ctx, x, y, s = 1, o = {}) => {
    const t = o.t || 0, mode = o.mode || 'plain';
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(30,20,10,.3)'; ctx.fillRect(-300, -330, 620, 700);
    ctx.beginPath(); ctx.rect(-310, -350, 620, 700); fs(ctx, '#7a2a2a', INK, 6);
    for (const sd of [-1, 1]) { ctx.beginPath(); ctx.rect(sd < 0 ? -295 : 5, -335, 290, 670); fs(ctx, '#fbf5e4', INK, 4); }
    line(ctx, 0, -335, 0, 335, 'rgba(0,0,0,.25)', 6);
    ctx.fillStyle = '#2a2420'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    if (mode === 'plain') {
      ctx.font = '600 21px Georgia, "DejaVu Serif", serif';
      const words = 'iamtheman thatgotrich bythepaper money andnobody canstop me thelord ofnewbury port inamerica theworldsays itiswise iwanta palaceof statues'.split(' ');
      for (let sd = 0; sd < 2; sd++) for (let r = 0; r < 16; r++) { let s2 = ''; for (let k = 0; k < 3; k++) s2 += words[(r * 3 + k + sd * 7) % words.length] + ' '; ctx.fillText(s2, sd ? 20 : -280, -300 + r * 39); }
    } else {
      ctx.font = '900 34px Georgia, "DejaVu Serif", serif';
      const P = '.,;:!?';
      for (let sd = 0; sd < 2; sd++) for (let r = 0; r < 15; r++) { let s2 = ''; for (let k = 0; k < 11; k++) s2 += P[Math.floor(r2(r * 11 + k, sd + 5) * P.length)] + ' '; ctx.fillText(s2, sd ? 24 : -276, -296 + r * 42); }
    }
    ctx.restore();
  };
  X.shaker = (ctx, x, y, s = 1, ang = 0) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s);
    ctx.beginPath(); ctx.moveTo(-50, 80); ctx.lineTo(-60, -60); ctx.quadraticCurveTo(0, -90, 60, -60); ctx.lineTo(50, 80); ctx.closePath(); fs(ctx, '#e8f0f4', INK, 5);
    ctx.beginPath(); ctx.moveTo(-60, -60); ctx.quadraticCurveTo(0, -130, 60, -60); ctx.closePath(); fs(ctx, '#b8bcc4', INK, 5);
    for (let k = 0; k < 5; k++) { ell(ctx, -24 + k * 12, -84, 3, 3); ctx.fillStyle = INK; ctx.fill(); }
    label(ctx, '.,;', 0, 14, { size: 34, color: '#1c1a20', stroke: false });
    ctx.restore();
  };
  X.sign = (ctx, x, y, s = 1, txt = 'MOGOK', o = {}) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
    line(ctx, 0, 0, 0, 260, INK, 16); line(ctx, 0, 0, 0, 260, '#8a5a32', 9);
    ctx.beginPath(); ctx.rect(-130, -120, 260, 120); fs(ctx, '#f4efe2', INK, 6);
    label(ctx, txt, 0, -60, { size: 54, color: '#d8333a', stroke: false });
    ctx.restore();
  };

  D.dexter = X;
})(typeof window !== 'undefined' ? window : globalThis);
