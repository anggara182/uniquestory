/* =========================================================================
 * packs/storm.js — Blue Ridge national park + thunderstorm pack (Roy Sullivan)
 *   S.park       hazy Blue Ridge ridges, pine forest, ranger station; o: ground,
 *                storm 0..1 (darkens sky), rain 0..1, scroll, station (bool), night
 *   S.tower      fire lookout tower (x, base, s) — wooden legs + glass cab
 *   S.truck      1960s pickup (side view, faces right); o: x,y,s,t, bounce, flip,
 *                rider(ctx) drawn in the cab window (clipped), smoke 0..1
 *   S.yard       home yard: clapboard house, porch, picket fence, clothesline
 *   S.lake       mountain lake; o.boat [x, y, s] rowboat with fishing rod
 *   S.boat       rowboat (x, y, s, o.t)
 *   S.cloud      the co-star: cartoon storm cloud with acting eyes
 *                o: x,y s t expr look rain charge(0..1 inner glow) flip
 *                expr: neutral smug sneaky laugh angry surprised sleepy
 *   S.bolt       jagged lightning bolt (x0,y0 → x1,y1), re-jitters 24×/s; o.alpha, o.w, o.seed
 *   S.flash      full-frame white flash (a 0..1)
 *   S.sparks     spark burst at a point (x, y, t, o.s)
 *   S.frizz      frizzed, smoking hair over a D.char head (same opts as the char)
 *   S.xray       one-frame cartoon x-ray skeleton at a D.char's position
 *   S.tally      tally board with 7 lightning slots, n filled
 *   S.bucket     bucket of water;  S.cert  record certificate;  S.hatProp  burnt hat on a stand
 * Hats added: 'ranger' (flat-brim campaign hat), 'ranger_burnt'. Story space 1080 x 1920.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, lerp, ease, rnd, noise1 } = root.ENG;
  const D = root.D, INK = D.INK, { ell, poly, fs, line, shade, label } = D;
  const r2 = (i, j = 0) => rnd(i * 13.7 + j * 91.3 + 0.5);
  const TAU = Math.PI * 2;
  const C = { hat: '#8a6a3e', hatBand: '#3e2c1a', ranger: '#7f8458', rangerTrim: '#3e3a26', pine: '#3f6a4a', pineDark: '#2c4e38', ridge1: '#9fb6cc', ridge2: '#7d97b4', ridge3: '#5e7896', cloud: '#5c6474', cloudDark: '#3e4452', truck: '#3f7f8a', wood: '#8a5a32' };
  const S = { C };

  // ------------------------------------------------------------------ hats
  const campaign = (ctx, burnt, t) => {
    const crown = burnt ? '#3a2e24' : C.hat, brim = burnt ? '#2e241c' : shade(C.hat, -0.08);
    ell(ctx, 0, -60, 132, 22); fs(ctx, brim, INK, 5);
    // crown with the "Montana pinch" (four dents → pointed top)
    ctx.beginPath(); ctx.moveTo(-64, -64); ctx.quadraticCurveTo(-58, -110, -22, -132); ctx.lineTo(0, -150); ctx.lineTo(22, -132); ctx.quadraticCurveTo(58, -110, 64, -64); ctx.closePath(); fs(ctx, crown, INK, 5);
    line(ctx, 0, -146, -14, -96, 'rgba(0,0,0,.25)', 5); line(ctx, 0, -146, 14, -96, 'rgba(0,0,0,.25)', 5);
    ctx.fillStyle = burnt ? '#1c1a20' : C.hatBand; ctx.fillRect(-64, -80, 128, 14); ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.strokeRect(-64, -80, 128, 14);
    if (burnt) {
      for (const [hx, hy, r] of [[-30, -110, 9], [24, -96, 7], [90, -62, 8], [-100, -58, 7]]) { ell(ctx, hx, hy, r, r * 0.8); ctx.fillStyle = '#ff9a3a'; ctx.fill(); ell(ctx, hx, hy, r * 0.55, r * 0.45); ctx.fillStyle = INK; ctx.fill(); }
      if (D.toon) D.toon.smoke(ctx, 0, -150, { t: t || 0, s: 0.5, n: 4, alpha: 0.7 });
    }
  };
  const baseHat = D.hat;
  D.hat = function (ctx, hat, t) {
    if (hat === 'ranger') campaign(ctx, false, t);
    else if (hat === 'ranger_burnt') campaign(ctx, true, t);
    else baseHat(ctx, hat, t);
  };

  // ------------------------------------------------------------------ landscape
  const pine = (ctx, x, y, s, k) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = '#5a3d28'; ctx.fillRect(-8, -40, 16, 44);
    for (let i = 0; i < 3; i++) { poly(ctx, [[-70 + i * 14, -30 - i * 60], [0, -120 - i * 60], [70 - i * 14, -30 - i * 60]]); fs(ctx, k % 2 ? C.pine : C.pineDark, INK, 4); }
    ctx.restore();
  };
  const station = (ctx, x, y, s) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.beginPath(); ctx.rect(-170, -200, 340, 200); fs(ctx, '#8a5a3a', INK, 6);
    for (let k = 1; k < 7; k++) line(ctx, -170, -200 + k * 28, 170, -200 + k * 28, 'rgba(40,20,10,.35)', 3);
    poly(ctx, [[-200, -200], [0, -320], [200, -200]]); fs(ctx, '#4a5a3a', INK, 6);
    ctx.beginPath(); ctx.rect(-40, -120, 80, 120); fs(ctx, '#5a3a24', INK, 5);
    for (const wx of [-120, 80]) { ctx.beginPath(); ctx.rect(wx, -150, 60, 56); fs(ctx, '#ffe39a', INK, 4); line(ctx, wx + 30, -150, wx + 30, -94, INK, 3); }
    ctx.beginPath(); ctx.rect(-110, -260, 220, 46); fs(ctx, '#e8dcc0', INK, 4);
    label(ctx, 'RANGER STATION', 0, -237, { size: 26, color: '#3e3a26', stroke: false });
    ctx.restore();
  };
  S.park = (ctx, o = {}) => {
    const t = o.t || 0, gy = o.ground ?? 1250, st = clamp(o.storm || 0), sc = o.scroll || 0;
    const sky = o.night ? ['#141a30', '#2a3456', '#4a4a66'] : st > 0.5 ? ['#4a5466', '#6a7486', '#8a8e98'] : ['#79b8e8', '#bfe0f4', '#eef4f0'];
    D.sky(ctx, sky, -500, -500, 2080, gy + 500);
    if (st < 0.5 && !o.night) D.sun(ctx, 820, 280, 70, t, '255,236,170');
    D.mountains(ctx, { y: gy - 240, color: st > 0.5 ? '#6a7488' : C.ridge1, amp: 160, seed: 4, offset: sc * 0.15, bottom: gy + 10 });
    D.mountains(ctx, { y: gy - 120, color: st > 0.5 ? '#56607a' : C.ridge2, amp: 140, seed: 7, offset: sc * 0.3, bottom: gy + 10 });
    D.mountains(ctx, { y: gy - 20, color: st > 0.5 ? '#46506a' : C.ridge3, amp: 110, seed: 11, offset: sc * 0.5, bottom: gy + 10 });
    const g = ctx.createLinearGradient(0, gy, 0, 2400); g.addColorStop(0, st > 0.5 ? '#5a7a4a' : '#7aa85a'); g.addColorStop(1, st > 0.5 ? '#3a5a32' : '#4f7a3e');
    ctx.fillStyle = g; ctx.fillRect(-500, gy, 2080, 2600);
    for (let i = 0; i < 16; i++) { const x = ((i * 137 + 40 - sc * 0.8) % 1900 + 1900) % 1900 - 400; if (o.station && Math.abs(x - (o.stationX ?? 640)) < 230) continue; pine(ctx, x, gy + 10 + (i % 3) * 14, 0.9 + (i % 4) * 0.12, i); }
    if (o.station) station(ctx, o.stationX ?? 640, gy + 30, o.stationS ?? 0.9);
    if (st > 0) { ctx.fillStyle = `rgba(20,25,45,${0.32 * st})`; ctx.fillRect(-500, -500, 2080, 3000); }
    if (o.rain) S.rain(ctx, t, o.rain);
  };
  S.rain = (ctx, t, a = 1) => {
    ctx.save(); ctx.strokeStyle = `rgba(200,220,255,${0.45 * a})`; ctx.lineWidth = 3;
    for (let i = 0; i < 140; i++) { const x = r2(i, 1) * 1900 - 400, y = ((r2(i, 2) * 2400 + t * 1600) % 2400) - 300; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 14, y + 46); ctx.stroke(); }
    ctx.restore();
  };
  S.tower = (ctx, x, base, s = 1, o = {}) => {
    ctx.save(); ctx.translate(x, base); ctx.scale(s, s);
    for (const d of [-1, 1]) line(ctx, d * 150, 0, d * 70, -620, INK, 16), line(ctx, d * 150, 0, d * 70, -620, '#8a6a42', 9);
    for (let k = 1; k < 6; k++) { const y = -k * 110, w = lerp(150, 70, k / 5.6); line(ctx, -w, y, w, y, '#6a4e30', 8); line(ctx, -w, y, w * 0.9, y - 110, 'rgba(90,60,30,.6)', 5); }
    ctx.beginPath(); ctx.rect(-130, -800, 260, 180); fs(ctx, '#bfe0f0', INK, 7);
    for (let k = 1; k < 4; k++) line(ctx, -130 + k * 65, -800, -130 + k * 65, -620, INK, 5);
    poly(ctx, [[-160, -800], [0, -880], [160, -800]]); fs(ctx, '#5a4a3a', INK, 6);
    line(ctx, 0, -880, 0, -960, INK, 6); // lightning rod
    ctx.beginPath(); ctx.rect(-150, -640, 300, 22); fs(ctx, '#8a6a42', INK, 5);
    if (o.rider) { ctx.save(); ctx.beginPath(); ctx.rect(-128, -798, 256, 176); ctx.clip(); o.rider(ctx); ctx.restore(); }
    ctx.restore();
  };
  S.yard = (ctx, o = {}) => {
    const t = o.t || 0, gy = o.ground ?? 1250, st = clamp(o.storm || 0);
    D.sky(ctx, st > 0.5 ? ['#4a5466', '#6a7486', '#8a8e98'] : ['#79b8e8', '#bfe0f4', '#eef4f0'], -500, -500, 2080, gy + 500);
    D.mountains(ctx, { y: gy - 120, color: st > 0.5 ? '#56607a' : C.ridge2, amp: 120, seed: 9, bottom: gy + 10 });
    ctx.fillStyle = st > 0.5 ? '#557a44' : '#7aa85a'; ctx.fillRect(-500, gy, 2080, 2600);
    // house
    ctx.save(); ctx.translate(o.houseX ?? 250, gy + 20);
    ctx.beginPath(); ctx.rect(-260, -420, 520, 420); fs(ctx, '#f0ead8', INK, 6);
    for (let k = 1; k < 12; k++) line(ctx, -260, -420 + k * 35, 260, -420 + k * 35, 'rgba(90,80,60,.25)', 3);
    poly(ctx, [[-300, -420], [0, -620], [300, -420]]); fs(ctx, '#8a3a2a', INK, 6);
    for (const wx of [-190, 90]) { ctx.beginPath(); ctx.rect(wx, -330, 100, 110); fs(ctx, '#bfe0f0', INK, 5); line(ctx, wx + 50, -330, wx + 50, -220, INK, 4); }
    ctx.beginPath(); ctx.rect(-50, -200, 100, 200); fs(ctx, '#3f6a8a', INK, 5);
    ctx.restore();
    // picket fence + clothesline
    for (let x = -480; x < 1600; x += 70) { poly(ctx, [[x, gy + 150], [x, gy + 40], [x + 22, gy + 20], [x + 44, gy + 40], [x + 44, gy + 150]]); fs(ctx, '#ffffff', INK, 4); }
    ctx.fillStyle = '#ffffff'; ctx.fillRect(-500, gy + 70, 2080, 16); ctx.fillRect(-500, gy + 118, 2080, 16);
    line(ctx, 620, gy - 220, 1040, gy - 240, INK, 3);
    for (const [cx, col] of [[700, '#d8433a'], [820, '#f2c94c'], [940, '#3f7fc4']]) { const sw = Math.sin(t * 3 + cx) * 6; poly(ctx, [[cx - 40, gy - 222], [cx + 40, gy - 226], [cx + 30 + sw, gy - 120], [cx - 30 + sw, gy - 116]]); fs(ctx, col, INK, 4); }
    for (const px of [620, 1040]) line(ctx, px, gy - 240, px, gy + 30, INK, 8);
    if (st > 0) { ctx.fillStyle = `rgba(20,25,45,${0.3 * st})`; ctx.fillRect(-500, -500, 2080, 3000); }
    if (o.rain) S.rain(ctx, t, o.rain);
  };
  S.lake = (ctx, o = {}) => {
    const t = o.t || 0, gy = o.ground ?? 1050, st = clamp(o.storm || 0);
    D.sky(ctx, st > 0.5 ? ['#4a5466', '#6a7486', '#8a8e98'] : ['#79b8e8', '#bfe0f4', '#eef4f0'], -500, -500, 2080, gy + 500);
    D.mountains(ctx, { y: gy - 80, color: st > 0.5 ? '#56607a' : C.ridge2, amp: 160, seed: 3, bottom: gy + 4 });
    for (let i = 0; i < 12; i++) pine(ctx, i * 110 - 160, gy + 6, 0.55 + (i % 3) * 0.1, i);
    const g = ctx.createLinearGradient(0, gy, 0, 2400); g.addColorStop(0, st > 0.5 ? '#4a6a80' : '#6aa8c8'); g.addColorStop(1, st > 0.5 ? '#2a4258' : '#3a6a8a');
    ctx.fillStyle = g; ctx.fillRect(-500, gy, 2080, 2600);
    for (let k = 0; k < 18; k++) { const y = gy + 40 + k * 60, x = ((k * 211 + t * 30) % 1300) - 200; line(ctx, x, y, x + 120, y, 'rgba(255,255,255,.35)', 5); }
    if (o.boat) S.boat(ctx, o.boat[0], o.boat[1], o.boat[2] || 1, { t });
    if (st > 0) { ctx.fillStyle = `rgba(20,25,45,${0.3 * st})`; ctx.fillRect(-500, -500, 2080, 3000); }
    if (o.rain) S.rain(ctx, t, o.rain);
  };
  S.boat = (ctx, x, y, s = 1, o = {}) => {
    const t = o.t || 0, bob = Math.sin(t * 2) * 6;
    ctx.save(); ctx.translate(x, y + bob); ctx.scale(s, s); ctx.rotate(Math.sin(t * 1.6) * 0.03);
    ctx.beginPath(); ctx.moveTo(-300, -60); ctx.lineTo(300, -60); ctx.quadraticCurveTo(280, 40, 200, 50); ctx.lineTo(-220, 50); ctx.quadraticCurveTo(-290, 30, -300, -60); ctx.closePath(); fs(ctx, '#a8603a', INK, 7);
    line(ctx, -290, -40, 290, -40, '#f0ead8', 8);
    ctx.restore();
  };

  // ------------------------------------------------------------------ truck
  S.truck = (ctx, o) => {
    const t = o.t || 0, s = o.s || 1, b = o.bounce || 0;
    ctx.save(); ctx.translate(o.x, o.y); ctx.scale(s * (o.flip ? -1 : 1), s); ctx.lineJoin = 'round';
    ctx.fillStyle = 'rgba(20,30,40,.25)'; ell(ctx, 0, 6, 380, 24); ctx.fill();
    ctx.save(); ctx.translate(0, -Math.abs(noise1(t * 6)) * b * 20);
    // bed + body
    ctx.beginPath(); ctx.moveTo(-360, -70); ctx.lineTo(-360, -210); ctx.lineTo(40, -210); ctx.lineTo(40, -70); ctx.closePath(); fs(ctx, C.truck, INK, 6);
    ctx.beginPath(); ctx.moveTo(40, -70); ctx.lineTo(40, -330); ctx.quadraticCurveTo(50, -350, 80, -350); ctx.lineTo(190, -350); ctx.lineTo(240, -230); ctx.lineTo(360, -220); ctx.quadraticCurveTo(390, -200, 380, -70); ctx.closePath(); fs(ctx, C.truck, INK, 6);
    // window + rider
    ctx.save(); ctx.beginPath(); ctx.moveTo(70, -320); ctx.lineTo(180, -320); ctx.lineTo(220, -238); ctx.lineTo(70, -238); ctx.closePath(); ctx.fillStyle = '#bfe0f0'; ctx.fill(); ctx.clip();
    if (o.rider) o.rider(ctx);
    ctx.restore();
    ctx.beginPath(); ctx.moveTo(70, -320); ctx.lineTo(180, -320); ctx.lineTo(220, -238); ctx.lineTo(70, -238); ctx.closePath(); fs(ctx, null, INK, 6);
    line(ctx, -360, -150, 380, -150, 'rgba(255,255,255,.5)', 6); // chrome stripe
    ctx.beginPath(); ctx.rect(360, -170, 26, 70); fs(ctx, '#d8d4c8', INK, 4);
    ell(ctx, 350, -196, 16, 16); fs(ctx, '#fff7c8', INK, 4);
    ctx.restore();
    for (const wx of [-230, 250]) { ctx.save(); ctx.translate(wx, -56); ctx.rotate(t * 6); ell(ctx, 0, 0, 58, 58); fs(ctx, '#1f1f22', INK, 6); ell(ctx, 0, 0, 30, 30); fs(ctx, '#c9c4b8', INK, 4); line(ctx, -26, 0, 26, 0, INK, 4); ctx.restore(); }
    ctx.restore();
    if (o.smoke && D.toon) D.toon.smoke(ctx, o.x + 140 * s, o.y - 360 * s, { t, s: s * 0.8, alpha: o.smoke });
  };

  // ------------------------------------------------------------------ co-star cloud + lightning
  S.cloud = (ctx, o) => {
    const t = o.t || 0, s = o.s || 1, ex = o.expr || 'neutral', look = o.look || 0, ch = clamp(o.charge || 0);
    ctx.save(); ctx.translate(o.x, o.y + Math.sin(t * 1.8) * 8); ctx.scale(s * (o.flip ? -1 : 1), s);
    if (o.rain) { ctx.strokeStyle = `rgba(160,190,240,${0.7 * o.rain})`; ctx.lineWidth = 5; for (let i = 0; i < 14; i++) { const x = -200 + i * 30, y = 80 + ((t * 600 + i * 47) % 260); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 8, y + 34); ctx.stroke(); } }
    const puffs = [[-150, 20, 90], [-60, -40, 120], [70, -50, 115], [170, 10, 90], [0, 40, 110], [-110, 60, 70], [120, 60, 75]];
    for (const [px, py, r] of puffs) { ell(ctx, px, py + Math.sin(t * 2 + px) * 3, r, r * 0.86); fs(ctx, C.cloudDark, INK, 7); }
    for (const [px, py, r] of puffs) { ell(ctx, px, py - 8 + Math.sin(t * 2 + px) * 3, r - 10, r * 0.86 - 10); ctx.fillStyle = C.cloud; ctx.fill(); }
    if (ch > 0) { const g = ctx.createRadialGradient(0, 0, 10, 0, 0, 220); g.addColorStop(0, `rgba(255,236,120,${0.8 * ch * (0.7 + 0.3 * Math.sin(t * 30))})`); g.addColorStop(1, 'rgba(255,236,120,0)'); ctx.fillStyle = g; ctx.fillRect(-240, -200, 480, 360); }
    // face
    const es = ex === 'surprised' ? 1.4 : 1;
    for (const sd of [-1, 1]) {
      const exx = sd * 52, eyy = -10;
      if (ex === 'laugh' || ex === 'sleepy') { ctx.beginPath(); ctx.moveTo(exx - 20, eyy + 4); ctx.quadraticCurveTo(exx, ex === 'laugh' ? eyy - 18 : eyy + 14, exx + 20, eyy + 4); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke(); continue; }
      ell(ctx, exx, eyy, 24 * es, 28 * es); fs(ctx, '#ffffff', INK, 5);
      ell(ctx, exx + look * 9, eyy + 4, 10, 12); ctx.fillStyle = INK; ctx.fill();
      ell(ctx, exx + look * 9 - 4, eyy - 1, 3.5, 3.5); ctx.fillStyle = '#fff'; ctx.fill();
      if (ex === 'smug' || ex === 'sneaky') { ctx.beginPath(); ctx.ellipse(exx, eyy, 26, 30, 0, Math.PI, 0); ctx.closePath(); fs(ctx, C.cloudDark, INK, 5); }
      if (ex === 'angry') line(ctx, exx - 26, eyy - 36 + (sd < 0 ? -8 : 8) * 0 - sd * 0, exx + 26, eyy - 26 - sd * 10, INK, 9);
      if (ex === 'sneaky') line(ctx, exx - 26, eyy - 30 + sd * 6, exx + 26, eyy - 30 - sd * 6, INK, 8);
    }
    ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.beginPath();
    if (ex === 'laugh') { ctx.moveTo(-50, 40); ctx.quadraticCurveTo(0, 110, 50, 40); ctx.closePath(); fs(ctx, '#5a1420', INK, 6); }
    else if (ex === 'surprised') { ell(ctx, 0, 54, 18, 22); fs(ctx, '#5a1420', INK, 6); }
    else if (ex === 'angry') { ctx.moveTo(-40, 60); ctx.quadraticCurveTo(0, 36, 40, 60); ctx.stroke(); }
    else if (ex === 'sleepy') { ctx.moveTo(-20, 50); ctx.lineTo(20, 50); ctx.stroke(); }
    else { ctx.moveTo(-42, 44); ctx.quadraticCurveTo(10, 80, 50, 34); ctx.stroke(); } // smug/sneaky/neutral grin
    ctx.restore();
  };
  S.bolt = (ctx, x0, y0, x1, y1, o = {}) => {
    const a = o.alpha ?? 1; if (a <= 0) return;
    const f = Math.floor((o.t || 0) * 24) + (o.seed || 0) * 17, n = 9, w = o.w || 26;
    const pts = [[x0, y0]];
    for (let i = 1; i < n; i++) { const q = i / n; pts.push([lerp(x0, x1, q) + (r2(i, f) - 0.5) * 140, lerp(y0, y1, q)]); }
    pts.push([x1, y1]);
    ctx.save(); ctx.globalAlpha = a; ctx.lineJoin = 'miter'; ctx.lineCap = 'round';
    const path = () => { ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); };
    path(); ctx.lineWidth = w * 2.6; ctx.strokeStyle = 'rgba(255,240,150,.35)'; ctx.stroke();
    path(); ctx.lineWidth = w + 10; ctx.strokeStyle = INK; ctx.stroke();
    path(); ctx.lineWidth = w; ctx.strokeStyle = '#ffe14a'; ctx.stroke();
    path(); ctx.lineWidth = w * 0.35; ctx.strokeStyle = '#ffffff'; ctx.stroke();
    // a fork
    const k = 4, [fx, fy] = pts[k]; ctx.beginPath(); ctx.moveTo(fx, fy); ctx.lineTo(fx + 90, fy + 80); ctx.lineTo(fx + 70, fy + 150); ctx.lineWidth = w * 0.5 + 6; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = w * 0.5; ctx.strokeStyle = '#ffe14a'; ctx.stroke();
    ctx.restore();
  };
  S.flash = (ctx, a = 1) => { if (a <= 0) return; ctx.save(); ctx.fillStyle = `rgba(255,255,240,${clamp(a)})`; ctx.fillRect(-600, -600, 2400, 3200); ctx.restore(); };
  S.sparks = (ctx, x, y, t, o = {}) => {
    const s = o.s || 1, f = Math.floor(t * 24);
    for (let i = 0; i < 12; i++) { const a = r2(i, f) * TAU, d = (40 + r2(i + 9, f) * 120) * s; line(ctx, x + Math.cos(a) * d * 0.4, y + Math.sin(a) * d * 0.4, x + Math.cos(a) * d, y + Math.sin(a) * d, i % 2 ? '#ffe14a' : '#ffffff', 7 * s); }
  };
  /** frizzed hair + smoke over a D.char head; pass the same opts as the char */
  S.frizz = (ctx, co, o = {}) => {
    const [fx, fy] = root.ENG.focus(co, 'face'), s = (co.s || 1) * (co.headScale || 1), t = o.t ?? co.t ?? 0, amt = o.amt ?? 1;
    ctx.save(); ctx.translate(fx, fy - 40 * s); ctx.scale(s, s);
    for (let i = 0; i < 13; i++) { const a = -Math.PI + (i / 12) * Math.PI, w = Math.sin(t * 20 + i) * 4; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 66, Math.sin(a) * 50); ctx.lineTo(Math.cos(a) * (110 + (i % 2) * 30) * amt + w, Math.sin(a) * (95 + (i % 2) * 30) * amt); ctx.lineWidth = 12; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 6; ctx.strokeStyle = '#3a2e24'; ctx.stroke(); }
    ctx.restore();
    if (o.smoke !== false && D.toon) D.toon.smoke(ctx, fx, fy - 130 * s, { t, s: s * 0.7, alpha: 0.8 * amt });
  };
  /** one-frame cartoon x-ray at a D.char position */
  S.xray = (ctx, co) => {
    const s = co.s || 1;
    ctx.save(); ctx.translate(co.x, co.y); ctx.scale(s, s);
    ctx.fillStyle = '#1b2a4a'; ctx.beginPath(); ctx.roundRect(-150, -460, 300, 470, 30); ctx.fill();
    const W = '#eaf4ff';
    ell(ctx, 0, -328, 70, 66); fs(ctx, W, null); ell(ctx, -26, -334, 14, 18); ctx.fillStyle = '#1b2a4a'; ctx.fill(); ell(ctx, 26, -334, 14, 18); ctx.fill();
    line(ctx, 0, -260, 0, -70, W, 14);
    for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.ellipse(0, -220 + k * 30, 60 - k * 6, 14, 0, 0, Math.PI); ctx.lineWidth = 8; ctx.strokeStyle = W; ctx.stroke(); }
    for (const d of [-1, 1]) { line(ctx, 0, -240, d * 70, -230, W, 10); line(ctx, d * 70, -230, d * 130, -350, W, 9); line(ctx, d * 24, -70, d * 30, 0, W, 10); }
    ctx.restore();
  };

  // ------------------------------------------------------------------ props
  S.tally = (ctx, x, y, s = 1, n = 0, o = {}) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.beginPath(); ctx.roundRect(-330, -150, 660, 300, 20); fs(ctx, '#2f3a2e', INK, 8);
    label(ctx, o.title || 'SAMBARAN', 0, -100, { size: 44, color: '#f4f0e6', stroke: false });
    for (let i = 0; i < 7; i++) {
      const cx = -270 + i * 90, cy = 30, on = i < n, pop = on && i === n - 1 ? 1 + 0.25 * Math.max(0, 1 - (o.since ?? 1) * 3) : 1;
      ctx.save(); ctx.translate(cx, cy); ctx.scale(pop, pop);
      ctx.beginPath(); ctx.roundRect(-36, -50, 72, 100, 10); fs(ctx, on ? '#ffe14a' : '#3e4a3c', '#f4f0e6', 4);
      if (on) { poly(ctx, [[6, -40], [-18, 4], [0, 4], [-8, 40], [20, -8], [2, -8], [12, -40]]); fs(ctx, '#1c1a20', null); }
      else label(ctx, String(i + 1), 0, 2, { size: 40, color: '#8a9a86', stroke: false });
      ctx.restore();
    }
    ctx.restore();
  };
  S.bucket = (ctx, x, y, s = 1, o = {}) => {
    const t = o.t || 0;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.beginPath(); ctx.arc(0, -150, 110, Math.PI * 1.1, Math.PI * 1.9); ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-100, -120); ctx.lineTo(100, -120); ctx.lineTo(80, 0); ctx.lineTo(-80, 0); ctx.closePath(); fs(ctx, '#a8b0b8', INK, 6);
    ell(ctx, 0, -120, 100, 22); fs(ctx, '#6aa8d8', INK, 5);
    for (let k = 0; k < 3; k++) line(ctx, -60 + k * 40, -122 + Math.sin(t * 4 + k) * 3, -40 + k * 40, -122 + Math.sin(t * 4 + k) * 3, 'rgba(255,255,255,.7)', 4);
    line(ctx, -90, -60, 90, -60, 'rgba(0,0,0,.2)', 6);
    ctx.restore();
  };
  S.cert = (ctx, x, y, s = 1, o = {}) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(20,20,30,.25)'; ctx.fillRect(-300, -200, 620, 430);
    ctx.beginPath(); ctx.rect(-310, -220, 620, 430); fs(ctx, '#fbf6e6', INK, 6);
    ctx.beginPath(); ctx.rect(-286, -196, 572, 382); ctx.lineWidth = 4; ctx.strokeStyle = '#c9a227'; ctx.stroke();
    label(ctx, o.title || 'REKOR DUNIA', 0, -140, { size: 54, color: '#1f3a6a', stroke: false });
    label(ctx, o.line1 || 'PALING SERING', 0, -60, { size: 36, color: '#1c1a20', stroke: false });
    label(ctx, o.line2 || 'DISAMBAR PETIR', 0, -16, { size: 36, color: '#1c1a20', stroke: false });
    label(ctx, o.big || '7×', 0, 70, { size: 90, color: '#c8243c', stroke: false });
    ctx.save(); ctx.translate(210, 120); ell(ctx, 0, 0, 56, 56); fs(ctx, '#e8c547', INK, 4); for (let k = 0; k < 8; k++) { const a = k * TAU / 8; poly(ctx, [[Math.cos(a) * 50, Math.sin(a) * 50], [Math.cos(a + 0.2) * 70, Math.sin(a + 0.2) * 70], [Math.cos(a + 0.4) * 50, Math.sin(a + 0.4) * 50]]); fs(ctx, '#c9a227', null); } ctx.restore();
    ctx.restore();
  };
  S.hatProp = (ctx, x, y, s = 1, o = {}) => {
    const t = o.t || 0;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.beginPath(); ctx.rect(-90, 0, 180, 260); fs(ctx, '#e8e2d4', INK, 6);
    ctx.beginPath(); ctx.rect(-120, -20, 240, 30); fs(ctx, '#c9c2b0', INK, 5);
    ctx.translate(0, 10); campaign(ctx, o.burnt !== false, t);
    ctx.restore();
    if (o.label) label(ctx, o.label, x, y + 210 * s, { size: 30 * s, color: '#3e3a26', stroke: false });
  };

  D.storm = S;
})(typeof window !== 'undefined' ? window : globalThis);
