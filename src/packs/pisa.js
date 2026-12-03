/* =========================================================================
 * packs/pisa.js — Leaning Tower of Pisa pack (medieval build → 1990s rescue)
 *   P.tower      tower drawn floor by floor at (x, base): o.floors 1–8, o.lean (rad,
 *                + = leans right), o.banana 0..1 (upper floors bend back), o.s,
 *                o.cut (foundation below ground), o.face {expr}, o.bells, o.scaffold
 *   P.towerH     total height (story units, s = 1) for n floors
 *   P.towerFocus [x, y] centre of the drawn tower (for shots)
 *   P.soil       ground cross-section: topsoil / sand / soft clay; o.dip (depression
 *                under the low side), o.compact 0..1, o.tubes [{x, q}] extraction pipes
 *   P.piazza     Piazza dei Miracoli: sky, lawn, white wall, duomo + baptistery
 *   P.catapult   wooden catapult (o.arm 0..1 throw)
 *   P.banner     Pisa banner (red, white cross) on a pole
 *   P.drill      1990s drilling rig (yellow) with a pipe
 *   P.tape       "DITUTUP" barrier tape; P.protractor angle readout
 * Hats added: 'helmet' (kettle hat), 'hardhat', 'tourist' (cap).
 * Story space 1080 x 1920.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, lerp, ease, rnd, noise1 } = root.ENG;
  const D = root.D, INK = D.INK, { ell, poly, fs, line, shade, label } = D;
  const r2 = (i, j = 0) => rnd(i * 13.7 + j * 91.3 + 0.5);
  const C = { marble: '#fbf8f0', marbleShade: '#d2c9b4', arch: '#8c8577', archDeep: '#6a6458', lawn: '#7cc25a', lawnDark: '#62a548', sky1: '#5ea9e6', sky2: '#bfe2f6', sky3: '#f7ecd2', soil: '#8a6a44', sand: '#d8c08a', clay: '#8f9fae', clayDark: '#6f7f90', red: '#c8243c' };
  const P = { C };

  // ------------------------------------------------------------------ hats
  const baseHat = D.hat;
  D.hat = function (ctx, hat, t) {
    if (hat === 'helmet') { // kettle hat
      ell(ctx, 0, -58, 128, 24); fs(ctx, '#8a9098', INK, 5);
      ctx.beginPath(); ctx.ellipse(0, -62, 80, 66, 0, Math.PI, 0); ctx.closePath(); fs(ctx, '#a8aeb6', INK, 5);
      line(ctx, -40, -110, -20, -80, 'rgba(255,255,255,.6)', 6);
    } else if (hat === 'hardhat') {
      ctx.beginPath(); ctx.ellipse(0, -66, 88, 70, 0, Math.PI, 0); ctx.closePath(); fs(ctx, '#ffcf2a', INK, 5);
      ell(ctx, 10, -62, 112, 16); fs(ctx, '#f0b800', INK, 5);
      line(ctx, 0, -134, 0, -70, 'rgba(0,0,0,.18)', 10);
    } else if (hat === 'tourist') { // baseball cap
      ctx.beginPath(); ctx.ellipse(0, -64, 84, 62, 0, Math.PI, 0); ctx.closePath(); fs(ctx, '#e8493a', INK, 5);
      ctx.beginPath(); ctx.moveTo(30, -66); ctx.quadraticCurveTo(110, -70, 140, -52); ctx.quadraticCurveTo(100, -40, 30, -52); ctx.closePath(); fs(ctx, '#c8382a', INK, 5);
      ell(ctx, 0, -124, 10, 6); fs(ctx, '#c8382a', INK, 3);
    } else baseHat(ctx, hat, t);
  };

  // ------------------------------------------------------------------ tower
  const FH = (k) => (k === 0 ? 170 : k === 7 ? 95 : 105);
  const FW = (k) => (k === 7 ? 220 : 280);
  P.towerH = (n = 8) => { let h = 0; for (let k = 0; k < n; k++) h += FH(k) + 12; return h; };
  P.towerFocus = (x, base, o = {}) => {
    const s = o.s || 1, H = P.towerH(o.floors ?? 8) * s, a = o.lean || 0;
    return [x + Math.sin(a) * H * 0.5, base - Math.cos(a) * H * 0.5];
  };
  const floor = (ctx, k, w, h, t, o) => {
    // cylinder body
    const g = ctx.createLinearGradient(-w / 2, 0, w / 2, 0);
    g.addColorStop(0, '#ffffff'); g.addColorStop(0.45, C.marble); g.addColorStop(1, C.marbleShade);
    ctx.beginPath(); ctx.rect(-w / 2, -h, w, h); fs(ctx, g, INK, 5);
    // arcade: arches with columns
    const n = k === 0 ? 4 : k === 7 ? 4 : 5, aw = w / n;
    for (let i = 0; i < n; i++) {
      const cx = -w / 2 + aw * (i + 0.5), ow = aw * (k === 0 ? 0.62 : 0.56), top = -h + (k === 0 ? 30 : 16), bot = -8;
      const shadeK = 0.55 + 0.45 * Math.abs((i + 0.5) / n - 0.5) * 2; // arches near the edges look narrower
      const oww = ow * (1 - 0.35 * Math.abs((i + 0.5) / n - 0.5) * 2);
      ctx.beginPath(); ctx.moveTo(cx - oww / 2, bot); ctx.lineTo(cx - oww / 2, top + oww / 2); ctx.arc(cx, top + oww / 2, oww / 2, Math.PI, 0); ctx.lineTo(cx + oww / 2, bot); ctx.closePath();
      fs(ctx, k === 0 ? 'rgba(140,133,119,.35)' : (k === 7 && o.bells ? '#3a342c' : C.arch), INK, 3);
      if (k !== 0 && !(k === 7 && o.bells)) { ell(ctx, cx, top + oww * 0.9, oww * 0.25, oww * 0.12); ctx.fillStyle = 'rgba(0,0,0,.15)'; ctx.fill(); }
      void shadeK;
    }
    if (k === 0) { ctx.beginPath(); ctx.moveTo(-26, -6); ctx.lineTo(-26, -84); ctx.arc(0, -84, 26, Math.PI, 0); ctx.lineTo(26, -6); ctx.closePath(); fs(ctx, '#5a4a38', INK, 4); }
    if (k === 7 && o.bells) for (let i = 0; i < 3; i++) { const bx = -60 + i * 60, sw = Math.sin(t * 6 + i) * 0.25 * (o.ring || 0); ctx.save(); ctx.translate(bx, -h + 26); ctx.rotate(sw); ctx.beginPath(); ctx.moveTo(-16, 36); ctx.quadraticCurveTo(-14, 0, 0, 0); ctx.quadraticCurveTo(14, 0, 16, 36); ctx.closePath(); fs(ctx, '#c9a227', INK, 3); ctx.restore(); }
  };
  const towerFace = (ctx, f, t, wFloor) => {
    const ex = f.expr || 'neutral', s = wFloor / 280;
    ctx.save(); ctx.scale(s, s);
    // eyes sit on floor 2 (y ~ -50 in that floor's frame), drawn by caller in floor-2 coords
    for (const sd of [-1, 1]) {
      const x = sd * 58, y = -52;
      if (ex === 'sleepy' || (ex === 'wink' && sd > 0)) { ctx.beginPath(); ctx.moveTo(x - 26, y); ctx.quadraticCurveTo(x, y + 14, x + 26, y); ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.stroke(); continue; }
      const r = ex === 'shock' || ex === 'scared' ? 34 : 28;
      ell(ctx, x, y, r, r * 1.1); fs(ctx, '#ffffff', INK, 6);
      const pr = ex === 'shock' || ex === 'scared' ? 8 : 13, lk = (f.look || 0) * 10 + (ex === 'scared' ? Math.sin(t * 30) * 3 : 0);
      ell(ctx, x + lk, y + 3, pr, pr); ctx.fillStyle = INK; ctx.fill();
      if (ex === 'worried' || ex === 'scared') line(ctx, x - 26, y - 40 + sd * 0, x + 24, y - 40 - sd * 10, INK, 7);
      if (ex === 'relief' || ex === 'smug') line(ctx, x - 24, y - 42, x + 24, y - 42, INK, 7);
    }
    ctx.restore();
  };
  const towerMouth = (ctx, f, t, wFloor) => {
    const ex = f.expr || 'neutral', s = wFloor / 280;
    ctx.save(); ctx.scale(s, s); ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.beginPath();
    const y = -60;
    if (ex === 'relief' || ex === 'smug' || ex === 'wink') { ctx.moveTo(-50, y - 10); ctx.quadraticCurveTo(0, y + 30, 50, y - 10); ctx.stroke(); }
    else if (ex === 'shock' || ex === 'scared') { ell(ctx, 0, y, 26, 32); fs(ctx, '#5a1420', INK, 7); }
    else if (ex === 'worried') { ctx.moveTo(-44, y + 10); ctx.quadraticCurveTo(0, y - 20, 44, y + 10); ctx.stroke(); }
    else if (ex === 'sleepy') { ell(ctx, 0, y, 12, 10); fs(ctx, '#5a1420', INK, 6); }
    else { ctx.moveTo(-36, y); ctx.lineTo(36, y); ctx.stroke(); }
    ctx.restore();
  };
  P.tower = (ctx, x, base, o = {}) => {
    const s = o.s || 1, n = clamp(Math.round(o.floors ?? 8), 0, 8), t = o.t || 0, ban = o.banana || 0;
    ctx.save(); ctx.translate(x, base); ctx.scale(s, s); ctx.lineJoin = 'round';
    if (o.cut) { // foundation below ground (~3 m)
      ctx.beginPath(); ctx.rect(-170, 0, 340, 90); fs(ctx, '#b8ad96', INK, 5);
      for (let k = 1; k < 3; k++) line(ctx, -170, k * 30, 170, k * 30, 'rgba(0,0,0,.2)', 3);
    }
    const LT = D.light;
    if (o.shadow !== false && !o.cut) { ctx.fillStyle = `rgba(${LT ? LT.tint || '20,30,70' : '0,0,0'},${LT ? LT.alpha ?? 0.25 : 0.2})`; ell(ctx, 120 + Math.sin(o.lean || 0) * 300, 6, 320, 26); ctx.fill(); }
    ctx.rotate(o.lean || 0);
    if (o.shake) ctx.translate(noise1(t * 30) * o.shake * 8, 0);
    // pedestal step
    ctx.beginPath(); ctx.rect(-170, -14, 340, 14); fs(ctx, C.marbleShade, INK, 4);
    ctx.translate(0, -14);
    for (let k = 0; k < n; k++) {
      const w = FW(k), h = FH(k) * (k > 0 && k < 7 && o.wedge ? 1 : 1);
      floor(ctx, k, w, h, t, o);
      const ef = n >= 6 ? 4 : Math.min(2, n - 1); // eyes floor (mouth one below): keeps the face near the tower's middle
      if (o.face && k === ef - 1) towerMouth(ctx, o.face, t, w);
      if (o.face && k === ef) towerFace(ctx, o.face, t, w);
      if (o.scaffold && k === n - 1) { // wooden scaffold around the top floor
        for (const sd of [-1, 1]) line(ctx, sd * (w / 2 + 24), 0, sd * (w / 2 + 24), -h - 60, '#8a5a32', 10);
        line(ctx, -w / 2 - 30, -h - 10, w / 2 + 30, -h - 10, '#8a5a32', 9);
      }
      ctx.translate(0, -h);
      // cornice
      ctx.beginPath(); ctx.rect(-w / 2 - 10, -12, w + 20, 12); fs(ctx, '#ffffff', INK, 4);
      ctx.translate(0, -12);
      if (k >= 3 && k < 7) ctx.rotate(-ban * 0.03); // later floors built to compensate → banana
      if (k === 6 && n > 7) ctx.translate(0, 0);
    }
    ctx.restore();
  };

  // ------------------------------------------------------------------ soil
  P.soil = (ctx, x0, y0, w, h, o = {}) => {
    const dip = o.dip || 0, dc = o.dipX ?? (x0 + w * 0.6), dw = o.dipW ?? 260, comp = o.compact || 0, t = o.t || 0;
    const curve = (x, k) => y0 + k + dip * (40 + k * 0.25) * Math.exp(-Math.pow((x - dc) / dw, 2));
    const band = (k0, k1, col) => {
      ctx.beginPath();
      for (let x = x0; x <= x0 + w; x += 20) ctx.lineTo(x, curve(x, k0));
      for (let x = x0 + w; x >= x0; x -= 20) ctx.lineTo(x, k1 >= h ? y0 + h : curve(x, k1));
      ctx.closePath(); ctx.fillStyle = col; ctx.fill();
    };
    band(0, 70, C.soil); band(70, 230, C.sand); band(230, h, C.clay);
    for (const k of [70, 230]) { ctx.beginPath(); for (let x = x0; x <= x0 + w; x += 20) ctx.lineTo(x, curve(x, k)); ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(28,26,32,.6)'; ctx.stroke(); }
    // sand grains
    for (let i = 0; i < 70; i++) { const x = x0 + r2(i, 1) * w, yy = curve(x, 80 + r2(i, 2) * 140); ell(ctx, x, yy, 4, 3); ctx.fillStyle = 'rgba(120,90,40,.45)'; ctx.fill(); }
    // clay: wavy strata that tighten when compacted
    const gap = lerp(70, 34, comp);
    for (let k = 260; k < h; k += gap) { ctx.beginPath(); for (let x = x0; x <= x0 + w; x += 20) ctx.lineTo(x, curve(x, k) + Math.sin(x * 0.02 + k) * 6 * (1 - comp)); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(60,70,90,.35)'; ctx.stroke(); }
    if (comp > 0) for (let i = 0; i < 40 * comp; i++) { const x = x0 + r2(i, 7) * w, yy = curve(x, 260 + r2(i, 8) * (h - 280)); line(ctx, x - 8, yy, x + 8, yy, 'rgba(40,50,70,.4)', 3); }
    if (o.label !== false) {
      label(ctx, o.clayText || 'TANAH LIAT LEMBEK', x0 + w / 2, y0 + 230 + (h - 230) / 2, { size: 44, color: '#ffffff', stroke: false, alpha: 0.85 });
    }
    for (const tb of o.tubes || []) { // soil-extraction pipes on the high side
      const q = clamp(tb.q ?? 1), y1 = curve(tb.x, 300);
      line(ctx, tb.x, y0 - 120, tb.x - 30, y1, INK, 22); line(ctx, tb.x, y0 - 120, tb.x - 30, y1, '#c8c8cc', 14);
      for (let k = 0; k < 4; k++) { const p = ((t * 1.5 + k / 4) % 1) * q, px = lerp(tb.x - 30, tb.x, p), py = lerp(y1, y0 - 120, p); ell(ctx, px, py, 8, 7); fs(ctx, C.clayDark, INK, 2); }
    }
  };

  // ------------------------------------------------------------------ piazza
  P.piazza = (ctx, o = {}) => {
    const t = o.t || 0, gy = o.ground ?? 1250;
    D.sky(ctx, o.sky || [C.sky1, C.sky2, C.sky3], -500, -500, 2080, gy + 500);
    if (o.sun !== false) D.sun(ctx, o.sunX ?? 880, o.sunY ?? 250, 70, t, '255,236,170');
    for (let i = 0; i < 3; i++) D.cloud(ctx, ((i * 600 + 120 + t * 10) % 1900) - 400, 220 + i * 120, 0.8);
    if (o.buildings !== false) {
      // duomo (left)
      const dx = o.duomoX ?? -60;
      ctx.beginPath(); ctx.rect(dx - 260, gy - 420, 520, 420); fs(ctx, C.marble, INK, 6);
      poly(ctx, [[dx - 270, gy - 420], [dx, gy - 560], [dx + 270, gy - 420]]); fs(ctx, '#ffffff', INK, 6);
      for (let r = 0; r < 3; r++) for (let i = 0; i < 7; i++) { const cx = dx - 220 + i * 73, cy = gy - 380 + r * 110; ctx.beginPath(); ctx.moveTo(cx - 16, cy + 70); ctx.lineTo(cx - 16, cy + 16); ctx.arc(cx, cy + 16, 16, Math.PI, 0); ctx.lineTo(cx + 16, cy + 70); ctx.closePath(); fs(ctx, C.arch, INK, 3); }
      ctx.beginPath(); ctx.ellipse(dx + 180, gy - 600, 90, 90, 0, Math.PI, 0); ctx.closePath(); fs(ctx, '#d8d0bc', INK, 5);
      // baptistery (right)
      const bx = o.baptX ?? 1160;
      ctx.beginPath(); ctx.rect(bx - 200, gy - 380, 400, 380); fs(ctx, C.marble, INK, 6);
      ctx.beginPath(); ctx.ellipse(bx, gy - 380, 200, 170, 0, Math.PI, 0); ctx.closePath(); fs(ctx, '#d8a868', INK, 6);
      for (let i = 0; i < 6; i++) { const cx = bx - 170 + i * 68; ctx.beginPath(); ctx.moveTo(cx - 14, gy - 200); ctx.lineTo(cx - 14, gy - 290); ctx.arc(cx, gy - 290, 14, Math.PI, 0); ctx.lineTo(cx + 14, gy - 200); ctx.closePath(); fs(ctx, C.arch, INK, 3); }
    }
    // white wall
    ctx.fillStyle = '#efe7d6'; ctx.fillRect(-500, gy - 70, 2080, 70); line(ctx, -500, gy - 70, 1580, gy - 70, INK, 4);
    const g = ctx.createLinearGradient(0, gy, 0, 2400); g.addColorStop(0, C.lawn); g.addColorStop(1, C.lawnDark);
    ctx.fillStyle = g; ctx.fillRect(-500, gy, 2080, 2600);
    for (let k = 0; k < 8; k++) { const y = gy + 40 + k * k * 22; ctx.fillStyle = k % 2 ? 'rgba(255,255,255,.06)' : 'rgba(0,0,0,.05)'; ctx.fillRect(-500, y, 2080, 18 + k * 8); }
    if (o.path !== false) { poly(ctx, [[480, gy], [600, gy], [900, 2400], [180, 2400]]); ctx.fillStyle = '#e8dcc4'; ctx.fill(); }
  };

  // ------------------------------------------------------------------ war props
  P.banner = (ctx, x, y, s = 1, t = 0) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    line(ctx, 0, 0, 0, -420, '#6e4a2a', 12);
    ctx.beginPath(); ctx.moveTo(0, -410);
    for (let k = 0; k <= 6; k++) ctx.lineTo(k * 34, -410 + Math.sin(t * 6 - k * 0.8) * 10 * (k / 6));
    for (let k = 6; k >= 0; k--) ctx.lineTo(k * 34, -250 + Math.sin(t * 6 - k * 0.8) * 10 * (k / 6));
    ctx.closePath(); fs(ctx, C.red, INK, 5);
    const wv = Math.sin(t * 6 - 2.4) * 5;
    line(ctx, 102, -390 + wv, 102, -270 + wv, '#ffffff', 14); line(ctx, 62, -330 + wv, 142, -330 + wv, '#ffffff', 14);
    ctx.restore();
  };
  P.catapult = (ctx, x, y, s = 1, o = {}) => {
    const a = ease.outBack(clamp(o.arm || 0));
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.beginPath(); ctx.rect(-160, -60, 320, 40); fs(ctx, '#8a5a32', INK, 5);
    for (const wx of [-110, 110]) { ell(ctx, wx, -16, 40, 40); fs(ctx, '#6e4a2a', INK, 5); }
    poly(ctx, [[-30, -60], [0, -200], [30, -60]]); fs(ctx, '#9a6a3c', INK, 5);
    ctx.save(); ctx.translate(0, -180); ctx.rotate(lerp(1.1, -0.5, a));
    line(ctx, 0, 0, -200, 0, INK, 22); line(ctx, 0, 0, -200, 0, '#9a6a3c', 13);
    ctx.beginPath(); ctx.arc(-210, -10, 30, 0, Math.PI); fs(ctx, '#6e4a2a', INK, 4);
    if (a < 0.5) { ell(ctx, -210, -22, 22, 22); fs(ctx, '#8a8a8a', INK, 4); }
    ctx.restore();
    ctx.restore();
  };

  // ------------------------------------------------------------------ 1990s
  P.drill = (ctx, x, y, s = 1, o = {}) => {
    const t = o.t || 0, on = o.on ? 1 : 0;
    ctx.save(); ctx.translate(x + (on ? noise1(t * 40) * 3 : 0), y); ctx.scale(s, s);
    ctx.beginPath(); ctx.roundRect(-150, -150, 300, 130, 14); fs(ctx, '#ffcf2a', INK, 6);
    for (const wx of [-90, 90]) { ell(ctx, wx, -16, 34, 34); fs(ctx, '#2a2a2e', INK, 5); }
    ctx.beginPath(); ctx.rect(-30, -420, 60, 270); fs(ctx, '#f0b800', INK, 5);
    for (let k = 0; k < 5; k++) line(ctx, -30, -400 + k * 52, 30, -370 + k * 52, INK, 4);
    label(ctx, 'RIG', 40, -84, { size: 34, color: '#1c1a20', stroke: false });
    ctx.restore();
  };
  P.tape = (ctx, x0, y0, x1, y1, o = {}) => {
    const n = Math.hypot(x1 - x0, y1 - y0), a = Math.atan2(y1 - y0, x1 - x0);
    ctx.save(); ctx.translate(x0, y0); ctx.rotate(a);
    ctx.beginPath(); ctx.rect(0, -24, n, 48); fs(ctx, '#ffd23f', INK, 4);
    ctx.save(); ctx.beginPath(); ctx.rect(0, -24, n, 48); ctx.clip();
    for (let k = -2; k < n / 60 + 2; k++) poly(ctx, [[k * 60, -24], [k * 60 + 26, -24], [k * 60 - 22, 24], [k * 60 - 48, 24]]), (ctx.fillStyle = '#1c1a20'), ctx.fill();
    ctx.restore();
    ctx.beginPath(); ctx.roundRect(n / 2 - 150, -30, 300, 60, 10); fs(ctx, '#ffd23f', INK, 4);
    label(ctx, o.text || 'DITUTUP', n / 2, 2, { size: 40, color: '#1c1a20', stroke: false });
    ctx.restore();
  };
  P.protractor = (ctx, x, y, r, deg, o = {}) => {
    ctx.save(); ctx.translate(x, y);
    ctx.beginPath(); ctx.arc(0, 0, r, Math.PI, 2 * Math.PI); ctx.closePath(); fs(ctx, 'rgba(255,255,255,.85)', INK, 5);
    for (let k = 0; k <= 18; k++) { const a = Math.PI + k * Math.PI / 18; line(ctx, Math.cos(a) * r * 0.85, Math.sin(a) * r * 0.85, Math.cos(a) * r, Math.sin(a) * r, INK, 3); }
    const a = -Math.PI / 2 + (deg * Math.PI / 180) * (o.exaggerate || 1);
    line(ctx, 0, 0, Math.cos(a) * r * 0.95, Math.sin(a) * r * 0.95, '#d8333a', 8);
    line(ctx, 0, 0, 0, -r * 0.95, 'rgba(28,26,32,.4)', 4);
    label(ctx, o.text || `${deg.toFixed(1).replace('.', ',')}°`, 0, -r * 0.42, { size: r * 0.32, color: '#d8333a', stroke: false });
    ctx.restore();
  };

  D.pisa = P;
})(typeof window !== 'undefined' ? window : globalThis);
