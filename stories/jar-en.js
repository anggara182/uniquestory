/* =========================================================================
 * stories/jar-en.js — "The Jar That Heard the Earth" (English archive, v2: 12 fps + grain)
 * Original script based on the historical record of Zhang Heng's
 * seismoscope (Houfeng Didong Yi, 132 AD) and the Longxi earthquake (138 AD).
 *
 * Each scene: { id, dur, text, draw(ctx, lt, p, sc) }
 *   lt = local time (s), p = 0..1 progress, sc.wt('word') = local time that
 *   word is spoken — use it to sync animation to narration.
 *   Wrap emphasised caption words in *asterisks* (rendered yellow).
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, lerp, seg, ease, keys } = root.ENG;
  const bump = (t, t0, d) => Math.sin(Math.PI * seg(t, t0, t0 + d));

  // ---- cast -------------------------------------------------------------
  const ZHANG = { robe: '#2f5d8a', trim: '#e9d8a6', hat: 'scholar', beard: true, mustache: true, seed: 1 };
  const EMPEROR = { robe: '#e2b13c', trim: '#a3241f', hat: 'emperor', mustache: true, wide: true, seed: 2 };
  const OFFICIAL = (robe, seed) => ({ robe, trim: '#2a2a30', hat: 'official', mustache: true, seed });
  const GUARD = { robe: '#8f2a24', trim: '#4a4f58', hat: 'guard', armor: true, seed: 5 };
  const WEST = 6; // dragon index facing west (screen-left when rot = 0)

  const S = {
    id: 'jar-en',
    lang: 'en',
    title: 'The Jar That Heard the Earth',
    width: 1080,
    height: 1920,
    fps: 24, // 24 so 12 fps scenes hold every drawing exactly 2 frames (even cadence)
    grainSize: 3, // grain particle size in story units (3 px at 1080p: survives platform re-encodes, cheaper than 2)
    grainFps: 12, // grain refresh rate on smooth scenes (12 ≈ half the bitrate of 24); stepped scenes follow their own fps
    transition: 0.3,
    vignette: 0.38,
    caption: { y: 0.76, size: 80, emphColor: '#ffd23f' },
    scenes: [],
    sfx: [],
  };
  const cam = (ctx, lt, o) => root.ENG.camera(ctx, S, o, lt);

  // ---- 1. HOOK ------------------------------------------------------------
  S.scenes.push({
    id: 'hook', dur: 5.2,
    text: 'In 132 AD, a scholar walked into the Han court with a bronze *jar*.',
    draw(ctx, lt, p, sc) {
      const jar = { x: 730, y: 1690, s: 1.05, rot: -0.3 + lt * 0.05, t: lt };
      const [mx, my] = D.jarMouth(jar, 1);
      const k = ease.inOutCubic(seg(lt, 0.5, 4.0));
      cam(ctx, lt, { x: lerp(mx - 30, 540, k), y: lerp(my - 40, 960, k), zoom: lerp(3.6, 1, k) });
      D.palace(ctx, { t: lt, throne: true });
      D.char(ctx, { ...GUARD, x: 150, y: 1260, s: 0.55, t: lt });
      D.char(ctx, { ...GUARD, x: 930, y: 1260, s: 0.55, t: lt, seed: 9 });
      D.char(ctx, { ...EMPEROR, x: 540, y: 1135, s: 0.52, t: lt, expr: 'neutral' });
      D.char(ctx, { ...ZHANG, x: lerp(180, 300, ease.outCubic(seg(lt, 0, 2.5))), y: 1650, s: 0.95, t: lt, walk: lt < 2.5 ? 1 : 0,
        expr: 'smile', look: 0.5, armR: lerp(0.12, 1.25, ease.outBack(seg(lt, 3.6, 4.1))) });
      D.jar(ctx, jar);
    },
  });

  // ---- 2. THE CLAIM -------------------------------------------------------
  S.scenes.push({
    id: 'claim', dur: 5.0,
    text: 'He claimed it could *feel* earthquakes happening hundreds of miles away.',
    draw(ctx, lt, p, sc) {
      const tq = sc.wt('earthquakes');
      cam(ctx, lt, { x: 540, y: lerp(1040, 1000, p), zoom: lerp(1.28, 1.36, p) });
      D.palace(ctx, { t: lt, throne: true });
      D.ripples(ctx, -150, 1420, lt - tq, { max: 1400, sy: 0.22, period: 1.6, n: 3, alpha: 0.6 * (lt > tq ? 1 : 0) });
      D.char(ctx, { ...EMPEROR, x: 540, y: 1140, s: 0.6, t: lt, expr: lt > sc.wt('hundreds') ? 'smirk' : 'neutral', look: -0.4 });
      D.char(ctx, { ...ZHANG, x: 330, y: 1580, s: 0.85, t: lt, talk: true, look: 0.4, armL: 1.6 + Math.sin(lt * 3) * 0.2, armR: 0.3 });
      D.jar(ctx, { x: 760, y: 1620, s: 0.8, t: lt, rot: 0.2, glowDragons: bump(lt, tq + 0.4, 1.4) });
    },
  });

  // ---- 3. HOW IT LOOKED ---------------------------------------------------
  S.scenes.push({
    id: 'show', dur: 6.0,
    text: 'Eight dragons faced eight directions. Under each one, a bronze toad waited with its mouth wide open.',
    draw(ctx, lt, p, sc) {
      const g = ctx.createRadialGradient(540, 900, 100, 540, 1000, 1300);
      g.addColorStop(0, '#2c4f4a'); g.addColorStop(1, '#081214');
      ctx.fillStyle = g; ctx.fillRect(0, 0, 1080, 1920);
      cam(ctx, lt, { x: 540, y: 1000, zoom: lerp(1.0, 1.08, p) });
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      const sg = ctx.createLinearGradient(0, 0, 0, 1400);
      sg.addColorStop(0, 'rgba(255,230,170,.22)'); sg.addColorStop(1, 'rgba(255,230,170,0)');
      ctx.fillStyle = sg; D.poly(ctx, [[440, -100], [640, -100], [960, 1400], [120, 1400]]); ctx.fill();
      ctx.restore();
      D.ell(ctx, 540, 1350, 420, 70); ctx.fillStyle = 'rgba(255,230,170,.12)'; ctx.fill();
      const td = sc.wt('dragons'), tt = sc.wt('toad');
      D.jar(ctx, { x: 540, y: 1340, s: 1.3, t: lt, rot: -0.3 + lt * 0.55, glow: 0.5,
        glowDragons: bump(lt, td - 0.1, 1.6), glowToads: bump(lt, tt - 0.1, 1.6) });
      D.motes(ctx, lt, 3, 40, [100, 200, 880, 1200]);
      const a1 = ease.outBack(seg(lt, sc.wt('eight') - 0.1, sc.wt('eight') + 0.25));
      D.label(ctx, '8 DRAGONS', 540, 300, { size: 84, color: '#ffd23f', scale: a1, alpha: clamp(a1) });
      const a2 = ease.outBack(seg(lt, sc.wt('directions') - 0.1, sc.wt('directions') + 0.25));
      D.label(ctx, '8 DIRECTIONS', 540, 400, { size: 52, scale: a2, alpha: clamp(a2) });
      const a3 = ease.outBack(seg(lt, tt - 0.1, tt + 0.25));
      D.label(ctx, '8 TOADS', 540, 1660, { size: 64, color: '#9fe0b0', scale: a3, alpha: clamp(a3) });
    },
  });

  // ---- 4. THE COURT LAUGHS -----------------------------------------------
  S.scenes.push({
    id: 'laugh', dur: 4.6, fps: 12, // stop-motion choppiness sells the comedy
    text: 'The court *laughed*. A jar that listens to the ground?',
    draw(ctx, lt, p, sc) {
      const tl = sc.wt('laughed');
      const on = lt > tl - 0.15;
      cam(ctx, lt, { x: 540, y: 1000, zoom: 1.12 + 0.06 * ease.outElastic(seg(lt, tl - 0.1, tl + 0.8)), shake: on ? 4 * (1 - seg(lt, tl, tl + 1.5)) : 0 });
      D.palace(ctx, { t: lt, throne: true });
      D.char(ctx, { ...EMPEROR, x: 540, y: 1135, s: 0.55, t: lt, expr: on ? 'laugh' : 'smirk', laugh: on, armL: on ? -0.3 : 0.1, armR: on ? -0.3 : 0.1 });
      const row = [[150, 1330, 0.78, '#5a3a7a', 1], [330, 1280, 0.7, '#2f6a5a', -1], [750, 1280, 0.7, '#7a4a2a', 1], [930, 1330, 0.78, '#3a4a7a', -1]];
      row.forEach(([x, y, s, robe, side], i) => D.char(ctx, { ...OFFICIAL(robe, 10 + i), x, y, s, t: lt, expr: on ? 'laugh' : 'smirk', laugh: on,
        armL: on && side < 0 ? 1.5 : -0.3, armR: on && side > 0 ? 1.5 : -0.3, point: on ? side : 0 }));
      D.char(ctx, { ...ZHANG, x: 230, y: 1700, s: 0.9, t: lt, expr: on ? 'worried' : 'smile', look: 0.6, lookY: -0.4 });
      D.jar(ctx, { x: 770, y: 1730, s: 0.82, t: lt, rot: 0.1 });
      if (on) for (let i = 0; i < 6; i++) {
        const q = (lt - tl + i * 0.37) % 1.6 / 1.6;
        D.label(ctx, i % 2 ? 'HA!' : 'HA HA', 120 + ((i * 197) % 840), 950 - q * 260, { size: 46 + (i % 3) * 8, alpha: Math.sin(q * Math.PI) * 0.9, color: '#ffe9a8' });
      }
    },
  });

  // ---- 5. THE NIGHT THE BALL FELL ----------------------------------------
  S.scenes.push({
    id: 'night', dur: 5.6, grain: 0.5, // low-light film; push-in stays smooth
    text: 'Six years later, on a quiet night... *clink*. One dragon dropped its ball.',
    draw(ctx, lt, p, sc) {
      const tLand = sc.wt('clink'), tDrop = tLand - 0.42;
      const jar = { x: 540, y: 1640, s: 1.12, t: lt, rot: 0 };
      const [tx, ty] = D.jarToad(jar, WEST);
      const k = ease.inOut(seg(lt, 0, tDrop));
      cam(ctx, lt, { x: lerp(540, tx + 120, k), y: lerp(980, ty - 240, k), zoom: lerp(1.0, 1.5, k) });
      D.palace(ctx, { t: lt, night: 1, throne: true });
      const woke = lt > tLand + 0.15;
      D.char(ctx, { ...GUARD, x: 930, y: 1480, s: 0.72, t: lt, expr: woke ? 'shock' : 'calm', tilt: woke ? 0 : 0.18, look: woke ? -1 : 0 });
      if (!woke) D.zzz(ctx, 970, 1080, lt);
      D.jar(ctx, { ...jar,
        balls: [1, 1, 1, 1, 1, 1, lt < tDrop ? 1 : 0, 1],
        inToad: [0, 0, 0, 0, 0, 0, lt >= tLand ? 1 : 0, 0],
        jaw: [0, 0, 0, 0, 0, 0, seg(lt, tDrop - 0.3, tDrop), 0],
        drop: { i: WEST, p: seg(lt, tDrop, tLand) },
        flash: { i: WEST, p: lt < tLand ? 1 : seg(lt, tLand, tLand + 0.7) } });
      const a = ease.outBack(seg(lt, tLand, tLand + 0.25));
      D.label(ctx, 'clink!', tx - 60, ty - 120, { size: 54, color: '#ffe08a', scale: a, alpha: 1 - seg(lt, tLand + 1.2, tLand + 1.8), weight: 800 });
    },
  });

  // ---- 6. NOBODY FELT A THING --------------------------------------------
  S.scenes.push({
    id: 'cup', dur: 5.6,
    text: 'But nobody felt a thing. No shaking. Not a single cup of wine spilled.',
    draw(ctx, lt, p, sc) {
      const z0 = sc.wt('single') - 0.3;
      const k = ease.inOutCubic(seg(lt, z0, z0 + 1.1));
      cam(ctx, lt, { x: lerp(540, 540, k), y: lerp(1080, 1390, k), zoom: lerp(1.08, 3.4, k) });
      D.palace(ctx, { t: lt, throne: true });
      const shrug = bump(lt, sc.wt('shaking') - 0.4, 1.4);
      D.char(ctx, { ...EMPEROR, x: 540, y: 1135, s: 0.52, t: lt, look: Math.sin(lt * 1.7), expr: 'neutral' });
      [[170, 1300, 0.7, '#5a3a7a'], [910, 1300, 0.7, '#3a4a7a']].forEach(([x, y, s, robe], i) =>
        D.char(ctx, { ...OFFICIAL(robe, 20 + i), x, y, s, t: lt, look: Math.sin(lt * 2 + i * 2), expr: shrug > 0.3 ? 'worried' : 'neutral', armL: 0.1 + shrug * 1.1, armR: 0.1 + shrug * 1.1 }));
      D.char(ctx, { ...ZHANG, x: 180, y: 1700, s: 0.9, t: lt, expr: 'calm', look: 1 });
      D.jar(ctx, { x: 890, y: 1720, s: 0.72, t: lt, balls: [1, 1, 1, 1, 1, 1, 0, 1], inToad: [0, 0, 0, 0, 0, 0, 1, 0] });
      D.table(ctx, 540, 1480, 440);
      D.cup(ctx, 540, 1448, 1);
      D.label(ctx, 'perfectly still', 540, 1300, { size: 22, weight: 700, alpha: seg(lt, sc.wt('spilled'), sc.wt('spilled') + 0.4), color: '#fff' });
    },
  });

  // ---- 7. "YOUR JAR IS BROKEN" -------------------------------------------
  S.scenes.push({
    id: 'broken', dur: 5.2, fps: 12, // snap-zoom on "Wait" reads punchier on twos
    text: '“Your jar is broken,” the officials sneered. Zhang Heng only said: “*Wait*.”',
    draw(ctx, lt, p, sc) {
      const tw = sc.wt('wait');
      const k = ease.outCubic(seg(lt, tw - 0.15, tw + 0.25));
      cam(ctx, lt, { x: 540, y: lerp(1020, 1330, k), zoom: lerp(1.1, 1.85, k) });
      D.palace(ctx, { t: lt, throne: true });
      D.char(ctx, { ...EMPEROR, x: 540, y: 1135, s: 0.5, t: lt, expr: 'smirk' });
      const talking = lt < sc.wt('sneered') + 0.5;
      D.char(ctx, { ...OFFICIAL('#7a4a2a', 31), x: 330, y: 1330, s: 0.66, t: lt, expr: 'laugh', laugh: true });
      D.char(ctx, { ...OFFICIAL('#2f6a5a', 32), x: 760, y: 1330, s: 0.66, t: lt, expr: 'sneer' });
      D.char(ctx, { ...OFFICIAL('#5a3a7a', 33), x: 170, y: 1580, s: 0.9, t: lt, expr: 'sneer', talk: talking, armR: 1.45, point: 1 });
      D.char(ctx, { ...OFFICIAL('#3a4a7a', 34), x: 910, y: 1580, s: 0.9, t: lt, expr: 'angry', talk: talking, armL: 1.45, point: -1 });
      const f = ease.outBack(seg(lt, tw - 0.2, tw + 0.15));
      D.char(ctx, { ...ZHANG, x: 540, y: 1640, s: 0.95, t: lt, expr: lt > tw + 0.6 ? 'smile' : 'calm', armR: lerp(0.12, 2.75, f), point: f > 0.3 ? 1 : 0 });
    },
  });

  // ---- 8. THE RIDER -------------------------------------------------------
  const cityWall = (ctx, x0, gy) => {
    const h = 360, w = 1000;
    ctx.beginPath(); ctx.rect(x0, gy - h, w, h); D.fs(ctx, '#b9a98f', D.INK, 6);
    for (let x = x0; x < x0 + w; x += 70) { ctx.beginPath(); ctx.rect(x, gy - h - 40, 40, 40); D.fs(ctx, '#b9a98f', D.INK, 5); }
    ctx.strokeStyle = 'rgba(0,0,0,.15)'; ctx.lineWidth = 3;
    for (let y = gy - h + 40; y < gy; y += 45) D.line(ctx, x0, y, x0 + w, y, 'rgba(0,0,0,.12)', 3);
    ctx.beginPath(); ctx.moveTo(x0 + 120, gy); ctx.lineTo(x0 + 120, gy - 180); ctx.arc(x0 + 220, gy - 180, 100, Math.PI, 0); ctx.lineTo(x0 + 320, gy); D.fs(ctx, '#2a1a12', D.INK, 6);
    D.hall(ctx, x0 + 220, gy - h - 4, 300, 130, { tiers: 2, roof: '#3d4a52' });
  };
  S.scenes.push({
    id: 'rider', dur: 5.6, fps: 12, grain: 0.45, // classic gallop cycle on twos, dusty old film
    text: 'Days later, a rider burst through the gates, covered in dust.',
    draw(ctx, lt, p, sc) {
      cam(ctx, lt, { x: 540, y: 960, zoom: 1, shake: 2.5 });
      D.sky(ctx, ['#7fb2d8', '#f6c58a', '#f3a86b']);
      D.sun(ctx, 880, 860, 70, lt);
      D.mountains(ctx, { y: 1180, color: '#b98a8f', amp: 220, seed: 2, offset: lt * 40, snow: true });
      D.mountains(ctx, { y: 1330, color: '#8a6a7a', amp: 150, seed: 5, offset: lt * 120 });
      D.mountains(ctx, { y: 1480, color: '#5d6b4a', amp: 70, seed: 8, offset: lt * 320, freq: 0.006 });
      const gx = lerp(1250, 700, ease.outCubic(seg(lt, sc.wt('burst') - 1.2, sc.wt('gates') + 0.6)));
      cityWall(ctx, gx, 1500);
      const gr = ctx.createLinearGradient(0, 1480, 0, 2000);
      gr.addColorStop(0, '#c9a77a'); gr.addColorStop(1, '#8e6f4a');
      ctx.fillStyle = gr; ctx.fillRect(-200, 1490, 1500, 600);
      for (let i = 0; i < 12; i++) { const x = ((i * 160 - lt * 900) % 1920 + 1920) % 1920 - 300; D.line(ctx, x, 1700, x + 70, 1700, 'rgba(90,60,30,.35)', 8); }
      const hx = lerp(330, 470, ease.inOut(p)), hy = 1740, hs = 1.45;
      D.dust(ctx, hx - 170, hy - 20, lt, 16, 1, 460);
      const bob = -Math.abs(Math.sin(lt * 13)) * 14 * hs;
      D.char(ctx, { robe: '#6a7a3a', trim: '#3a2a1a', hat: 'rider', x: hx + 5, y: hy - 168 * hs + bob, s: 0.72, t: lt, noLegs: true, shadow: false, expr: 'shock', armR: 1.0, armL: 0.9, seed: 7 });
      D.horse(ctx, { x: hx, y: hy, s: hs, t: lt });
    },
  });

  // ---- 9. THE MAP ---------------------------------------------------------
  const LAND = [[90, 820], [180, 650], [330, 600], [470, 520], [620, 470], [780, 500], [900, 460], [1010, 560], [990, 700], [1040, 860], [960, 1010], [930, 1180], [800, 1290], [620, 1310], [450, 1250], [300, 1160], [170, 1090], [80, 960], [90, 820]];
  const RIVER = [[150, 860], [300, 790], [420, 720], [520, 600], [600, 560], [650, 650], [640, 780], [720, 880], [840, 890], [990, 820]];
  const LONGXI = [270, 930], LUOYANG = [780, 980];
  S.scenes.push({
    id: 'map', dur: 6.2, fps: 12, grain: 0.55, // archival document look
    text: 'A massive earthquake had struck Longxi... over *400 miles* to the west. Exactly where the dragon pointed.',
    draw(ctx, lt, p, sc) {
      const tq = sc.wt('earthquake'), tl = sc.wt('longxi'), to = sc.wt('over'), tw = sc.wt('west'), te = sc.wt('exactly');
      cam(ctx, lt, { x: 540, y: 960, zoom: lerp(1.0, 1.08, p), shake: 8 * bump(lt, tq, 1.0) });
      const pg = ctx.createRadialGradient(540, 960, 300, 540, 960, 1200);
      pg.addColorStop(0, '#f0e1bb'); pg.addColorStop(1, '#b89a68');
      ctx.fillStyle = pg; ctx.fillRect(-200, -200, 1480, 2320);
      for (let i = 0; i < 40; i++) { D.ell(ctx, root.ENG.rnd(i) * 1080, root.ENG.rnd(i + 50) * 1920, 30 + root.ENG.rnd(i + 9) * 80, 20 + root.ENG.rnd(i + 3) * 50); ctx.fillStyle = 'rgba(120,80,30,.05)'; ctx.fill(); }
      D.smooth(ctx, LAND, true); D.fs(ctx, '#dcc48c', '#7d5f33', 6);
      D.smooth(ctx, RIVER); ctx.lineWidth = 9; ctx.strokeStyle = '#5c86a8'; ctx.stroke();
      for (const [mx, my] of [[180, 990], [225, 1020], [150, 1040], [400, 1080], [440, 1110]]) { D.poly(ctx, [[mx - 26, my + 20], [mx, my - 24], [mx + 26, my + 20]]); D.fs(ctx, '#a88a58', '#6a4e2a', 4); }
      // compass
      ctx.save(); ctx.translate(900, 360);
      D.ell(ctx, 0, 0, 70, 70); D.fs(ctx, 'rgba(255,255,255,.3)', '#6a4e2a', 4);
      D.poly(ctx, [[0, -62], [12, 0], [0, 62], [-12, 0]]); D.fs(ctx, '#a3241f', '#6a4e2a', 3);
      ['N', 'E', 'S', 'W'].forEach((c, i) => D.label(ctx, c, Math.sin(i * Math.PI / 2) * 96, -Math.cos(i * Math.PI / 2) * 96, { size: 30, color: '#6a4e2a', stroke: false }));
      ctx.restore();
      D.label(ctx, 'HAN EMPIRE · 138 AD', 540, 300, { size: 46, color: '#6a4e2a', stroke: false, alpha: seg(lt, 0, 0.4) });
      // epicentre ripples
      if (lt > tq) D.ripples(ctx, LONGXI[0], LONGXI[1], lt - tq, { max: 380, sy: 0.75, period: 1.5, n: 4, color: '190,40,30', lw: 10 });
      // distance line
      const lp = ease.inOut(seg(lt, to, tw + 0.3));
      if (lp > 0) {
        ctx.setLineDash([22, 16]); ctx.lineWidth = 7; ctx.strokeStyle = '#a3241f';
        ctx.beginPath(); ctx.moveTo(LUOYANG[0], LUOYANG[1]); ctx.lineTo(lerp(LUOYANG[0], LONGXI[0], lp), lerp(LUOYANG[1], LONGXI[1], lp)); ctx.stroke(); ctx.setLineDash([]);
      }
      const a4 = ease.outBack(seg(lt, sc.wt('400') - 0.1, sc.wt('400') + 0.3));
      D.label(ctx, '≈ 700 km', 525, 880, { size: 56, color: '#ffd23f', scale: a4, alpha: clamp(a4) });
      // cities
      D.ell(ctx, LONGXI[0], LONGXI[1], 16, 16); D.fs(ctx, '#a3241f', D.INK, 4);
      const a2 = ease.outBack(seg(lt, tl - 0.1, tl + 0.25));
      D.label(ctx, 'LONGXI', LONGXI[0], LONGXI[1] + 60, { size: 46, scale: a2, alpha: clamp(a2), color: '#fff' });
      D.poly(ctx, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => { const r = i % 2 ? 12 : 28, a = i * Math.PI / 5 - Math.PI / 2; return [LUOYANG[0] + Math.cos(a) * r, LUOYANG[1] + Math.sin(a) * r]; }));
      D.fs(ctx, '#ffd23f', D.INK, 4);
      D.label(ctx, 'LUOYANG', LUOYANG[0], LUOYANG[1] + 62, { size: 40, color: '#fff' });
      D.label(ctx, '(capital · the jar)', LUOYANG[0], LUOYANG[1] + 106, { size: 26, color: '#6a4e2a', stroke: false, weight: 700 });
      // mini jar + pointing arrow
      const jar = { x: LUOYANG[0] + 10, y: LUOYANG[1] - 50, s: 0.2, t: lt, balls: [1, 1, 1, 1, 1, 1, 0, 1], inToad: [0, 0, 0, 0, 0, 0, 1, 0], glowDragons: bump(lt, te, 1.5) };
      D.jar(ctx, jar);
      const ap = ease.outCubic(seg(lt, te - 0.1, te + 0.6));
      if (ap > 0) {
        const y = LUOYANG[1] - 190, x0 = LUOYANG[0] - 40, x1 = lerp(x0, LONGXI[0] + 60, ap);
        D.line(ctx, x0, y, x1, y, D.INK, 20); D.line(ctx, x0, y, x1, y, '#ffd23f', 10);
        D.poly(ctx, [[x1 - 34, y], [x1 + 4, y - 26], [x1 + 4, y + 26]]); D.fs(ctx, '#ffd23f', D.INK, 5);
      }
    },
  });

  // ---- 10. HOW IT WORKED (cutaway) ---------------------------------------
  S.scenes.push({
    id: 'mech', dur: 6.6,
    text: 'Inside the jar, a heavy pendulum swung toward the shaking, and pushed open a single dragon\'s jaw.',
    draw(ctx, lt, p, sc) {
      const ts = sc.wt('swung'), tp = sc.wt('pushed'), tj = sc.wt('jaw');
      ctx.fillStyle = '#12243c'; ctx.fillRect(0, 0, 1080, 1920);
      cam(ctx, lt, { x: 540, y: lerp(1020, 1060, p), zoom: lerp(1.0, 1.06, p), shake: 3 * bump(lt, sc.wt('shaking') - 0.2, 1.2) });
      for (let x = -300; x < 1400; x += 60) D.line(ctx, x, -300, x, 2300, 'rgba(120,170,230,.12)', 2);
      for (let y = -300; y < 2300; y += 60) D.line(ctx, -300, y, 1400, y, 'rgba(120,170,230,.12)', 2);
      D.ripples(ctx, -120, 1610, lt - ts + 0.6, { max: 900, sy: 0.25, period: 1.3, n: 3, color: '140,200,255', alpha: lt > ts - 0.6 ? 0.6 : 0 });
      const swing = -0.22 * ease.outCubic(seg(lt, ts, ts + 0.7)) + Math.sin(lt * 2.2) * 0.015;
      const tDrop = tj - 0.1, tLand = tj + 0.32;
      const jar = { x: 540, y: 1600, s: 1.5, t: lt, rot: 0, cutaway: ease.inOut(seg(lt, 0.2, 1.0)), pend: swing,
        balls: [1, 1, 1, 1, 1, 1, lt < tDrop ? 1 : 0, 1], inToad: [0, 0, 0, 0, 0, 0, lt >= tLand ? 1 : 0, 0],
        jaw: [0, 0, 0, 0, 0, 0, seg(lt, tp, tp + 0.4), 0], drop: { i: WEST, p: seg(lt, tDrop, tLand) },
        flash: { i: WEST, p: lt < tLand ? 1 : seg(lt, tLand, tLand + 0.7) } };
      D.jar(ctx, jar);
      const bx = 540 + Math.sin(swing) * 400 * 1.5, by = 1600 + (-560 + Math.cos(swing) * 400) * 1.5;
      const al = seg(lt, sc.wt('pendulum') - 0.1, sc.wt('pendulum') + 0.3);
      if (al > 0) { ctx.globalAlpha = al; D.line(ctx, bx + 60, by - 40, 820, by - 200, '#9fd0ff', 4); ctx.globalAlpha = 1; }
      D.label(ctx, 'PENDULUM', 1040, by - 232, { size: 40, color: '#9fd0ff', alpha: al, align: 'right' });
      const ll = seg(lt, tp - 0.1, tp + 0.3);
      D.label(ctx, 'LEVER', 300, 860, { size: 40, color: '#ffd76a', alpha: ll });
      D.label(ctx, 'WEST', 120, 1250, { size: 34, color: '#9fd0ff', alpha: seg(lt, ts, ts + 0.4) });
    },
  });

  // ---- 11. FINALE --------------------------------------------------------
  S.scenes.push({
    id: 'final', dur: 6.8, tail: 1.2, grain: 0.3, // warm, nostalgic film ending
    text: 'Seventeen centuries before modern seismographs, a bronze jar had heard the earth *whisper*.',
    draw(ctx, lt, p, sc) {
      const tw = sc.wt('whisper');
      cam(ctx, lt, { x: 540, y: lerp(1120, 960, ease.inOut(p)), zoom: lerp(1.25, 1.0, ease.inOut(p)) });
      D.sky(ctx, ['#2b2a5a', '#a14e6a', '#f49b5c', '#ffd48a']);
      D.sun(ctx, 540, 1080, 95, lt);
      D.cloud(ctx, 80 + lt * 10, 620, 1.1, 'rgba(255,190,170,.5)');
      D.cloud(ctx, 760 - lt * 8, 480, 0.8, 'rgba(255,190,170,.45)');
      D.mountains(ctx, { y: 1170, color: '#7b4a66', amp: 200, seed: 3 });
      D.mountains(ctx, { y: 1270, color: '#55304f', amp: 110, seed: 11 });
      D.hall(ctx, 200, 1300, 260, 120, { sil: '#3a2340', tiers: 2 });
      D.hall(ctx, 920, 1310, 220, 100, { sil: '#3a2340' });
      const fg = ctx.createLinearGradient(0, 1300, 0, 2000);
      fg.addColorStop(0, '#6a3c52'); fg.addColorStop(1, '#2a1828');
      ctx.fillStyle = fg; ctx.fillRect(-300, 1300, 1700, 900);
      for (let x = -300; x < 1400; x += 90) { ctx.fillStyle = '#4a2a3e'; ctx.fillRect(x, 1340, 22, 70); }
      ctx.fillStyle = '#5a344a'; ctx.fillRect(-300, 1330, 1700, 18);
      if (lt > tw - 0.3) D.ripples(ctx, 650, 1680, lt - tw + 0.3, { max: 900, sy: 0.18, period: 2.2, n: 3, alpha: 0.5 });
      ctx.beginPath(); ctx.rect(510, 1660, 280, 70); D.fs(ctx, '#8a6a5a', D.INK, 5);
      D.jar(ctx, { x: 650, y: 1665, s: 0.92, t: lt, rot: 0.15 + lt * 0.03, glow: 0.6 + 0.3 * Math.sin(lt * 2),
        balls: [1, 1, 1, 1, 1, 1, 0, 1], inToad: [0, 0, 0, 0, 0, 0, 1, 0] });
      D.char(ctx, { ...ZHANG, x: 260, y: 1720, s: 0.92, t: lt, expr: 'smile', look: 0.9, lookY: -0.3 });
      const tt = sc.dur - 2.4;
      const a = ease.outBack(seg(lt, tt, tt + 0.5));
      D.label(ctx, 'ZHANG HENG', 540, 330, { size: 104, color: '#ffd23f', scale: a, alpha: clamp(a) });
      D.label(ctx, '132 AD · the first seismoscope', 540, 445, { size: 44, alpha: seg(lt, tt + 0.3, tt + 0.8) });
    },
  });

  // ---- sound cues (synthesised by tools/audio.mjs) -----------------------
  S.sfx = [
    { t: 0, type: 'swell', dur: 3 },
    { scene: 'hook', word: 'jar', type: 'chime' },
    { scene: 'claim', word: 'earthquakes', type: 'rumble', dur: 1.6, gain: 0.45 },
    { scene: 'show', at: 0, type: 'whoosh' },
    { scene: 'show', word: 'eight', type: 'pop' },
    { scene: 'show', word: 'directions', type: 'pop' },
    { scene: 'show', word: 'toad', type: 'pop' },
    { scene: 'laugh', word: 'laughed', type: 'thump' },
    { scene: 'laugh', word: 'laughed', type: 'chatter', dur: 2.4 },
    { scene: 'night', word: 'clink', type: 'clink' },
    { scene: 'cup', word: 'single', offset: -0.3, type: 'whoosh' },
    { scene: 'broken', word: 'wait', type: 'boom' },
    { scene: 'rider', at: 0, type: 'gallop', dur: 5.6 },
    { scene: 'map', word: 'earthquake', type: 'rumble', dur: 2.6, gain: 1 },
    { scene: 'map', word: '400', type: 'pop' },
    { scene: 'map', word: 'exactly', type: 'chime' },
    { scene: 'mech', word: 'swung', type: 'whoosh' },
    { scene: 'mech', word: 'shaking', type: 'rumble', dur: 1.2, gain: 0.4 },
    { scene: 'mech', word: 'pushed', type: 'tick' },
    { scene: 'mech', word: 'jaw', offset: 0.32, type: 'clink' },
    { scene: 'final', at: 0.05, type: 'gong' },
  ];
  // music intensity per scene (0 = silent .. 1 = full), drums on/off
  S.music = { style: 'guzheng', key: 'D', bpm: 84, mood: { hook: [0.7, 0], claim: [0.7, 0], show: [0.8, 0], laugh: [0.6, 0], night: [0.25, 0], cup: [0.4, 0], broken: [0.5, 0], rider: [0.9, 1], map: [0.9, 1], mech: [0.6, 0], final: [1, 0] } };

  root.ENG.buildTimeline(S);
  root.STORY = S;
})(typeof window !== 'undefined' ? window : globalThis);
