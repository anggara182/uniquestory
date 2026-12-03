/* =========================================================================
 * stories/rail-id.js — "Bunyi Tek-Tek yang Disengaja" (style v2)
 * Original Indonesian script. Facts: jointed rail had small expansion gaps
 * (~12 m rails); steel expands ~12 µm/m/°C (≈4 mm per 12 m for +30 °C);
 * gapless rail can buckle in heat ("sun kink"); modern continuous welded rail
 * is laid in tension (stress-free at a high "neutral temperature").
 * The manager is an explicitly hypothetical scenario ("bayangkan…").
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, lerp, seg, ease } = root.ENG;
  const RL = () => root.D.rail; // pack loads after the story file
  const char = (ctx, o) => root.D.char(ctx, o);
  const MANAGER = { robe: '#2b2b33', trim: '#a3241f', hat: 'tophat', mustache: true, wide: true, seed: 3 };
  const WORKER = (seed, robe = '#7a5a3a') => ({ robe, trim: '#3a2a1a', hat: 'worker', seed });
  const PASSENGER = (seed, robe) => ({ robe, trim: '#e8dcc0', seed });
  const SPEED = 700, SEG = 360, TRACK_Y = 1640;

  const S = {
    ...root.STYLE.base(),
    id: 'rail-id',
    lang: 'id',
    title: 'Bunyi Tek-Tek yang Disengaja',
    packs: ['light', 'rail'],
    voMode: 'continuous',
    vo: root.VO && root.VO['rail-id'],
    caption: { mode: 'swap', size: 78, y: 0.7, lead: 0.13, chunk: 2, chunkChars: 14, stroke: 0.11, weight: 800 },
    transition: { type: 'fade', dur: 0.2 },
    shotOpts: { creep: 0.035, hop: 0.6 },
    autoWhoosh: true,
    fadeIn: 0.12,
    fadeOut: 0,
    vignette: 0.28,
    pacing: { voOffset: 0.12, cutLead: 0.08, endTail: 0.35 },
    light: { dx: -1, len: 0.5, alpha: 0.24, tint: '30,45,80', shade: '#c8d0e0' },
  };
  S.voice = { ...S.voice, speed: 1.2 };
  S.hype = { ...root.STYLE.hype }; // fast tempo x1.12, characters gesture/react on every word
  S.mix = { ...S.mix, compress: true, threshold: 0.2, ratio: 3 };

  /** train bounce: a short dip whenever a driving wheel crosses a joint */
  const clack = (trainX, dist, gapOn = 1) => {
    if (!gapOn) return 0;
    let b = 0;
    for (const ax of [-20, 80, 165]) { const ph = (((trainX + ax * 0.9 + dist) % SEG) + SEG) % SEG; b += Math.exp(-((Math.min(ph, SEG - ph) / 16) ** 2)); }
    return b * 5;
  };
  /** "TEK" pops each time the front wheel crosses a joint */
  const tekLabels = (ctx, trainX, dist, y, a = 1) => {
    const ph = (((trainX + 150 + dist) % SEG) + SEG) % SEG, age = ph / SPEED;
    if (age < 0.28) root.D.label(ctx, 'TEK!', trainX + 40, y - 40 - age * 160, { size: 54, color: '#fff3c4', alpha: a * (1 - age / 0.28), scale: 0.8 + age });
  };
  const sideShot = (ctx, lt, o = {}) => {
    const dist = lt * (o.speed ?? SPEED);
    RL().landscape(ctx, { t: lt, scroll: dist, dry: o.dry || 0 });
    RL().trackSide(ctx, { y: TRACK_Y, scroll: dist, gap: o.gap ?? 10, joints: o.gap !== 0, heat: o.heat || 0 });
    const x = o.trainX ?? 640, b = clack(x, dist, o.gap !== 0);
    RL().train(ctx, { x, y: TRACK_Y, s: 0.95, t: lt, dist, bounce: b, cars: 2 });
    if (o.tek && o.gap !== 0) tekLabels(ctx, x, dist, TRACK_Y - 300);
    return { dist };
  };
  const blueprint = (ctx) => {
    ctx.fillStyle = '#12243c'; ctx.fillRect(-400, -400, 1880, 2700);
    for (let x = -400; x < 1500; x += 60) root.D.line(ctx, x, -400, x, 2300, 'rgba(120,170,230,.1)', 2);
    for (let y = -400; y < 2300; y += 60) root.D.line(ctx, -400, y, 1500, y, 'rgba(120,170,230,.1)', 2);
  };
  const PERSP = { vp: [540, 980], yNear: 2150, gauge: 560, k: 260, dMax: 9000 };
  const kinkLat = (amp, t) => (d) => { const u = (d - 1500) / 520; return amp * Math.sin(u * Math.PI) * Math.exp(-u * u * 0.9) * (1 + 0.03 * Math.sin(t * 30)); };

  // ======================================================================
  S.scenes.push({
    id: 'hook',
    text: 'Bunyi *tek-tek* kereta itu bukan tanda rel rusak.',
    shots: (sc) => [{ t: 0, x: 600, y: 1570, zoom: 2.5 }, { t: sc.wt('rusak') - 0.15, x: 560, y: 1450, zoom: 1.7 }],
    draw(ctx, lt) { sideShot(ctx, lt, { tek: true }); },
  });
  S.scenes.push({
    id: 'deliberate', trans: { type: 'pull', dur: 0.32 },
    text: 'Celahnya justru sengaja dibuat.',
    shots: (sc) => [{ t: 0, x: 540, y: 1300, zoom: 1.0 }, { t: sc.wt('sengaja') - 0.1, x: 420, y: 1560, zoom: 1.55 }],
    draw(ctx, lt) { sideShot(ctx, lt + 3, { tek: true }); },
  });
  S.scenes.push({
    id: 'gap', trans: { type: 'push', dur: 0.34, focus: [420, 1250] },
    text: 'Dulu, setiap sambungan rel diberi celah kecil,',
    shots: (sc) => [{ t: 0, x: 540, y: 980, zoom: 1.0 }, { t: sc.wt('celah') - 0.1, x: 540, y: 940, zoom: 1.6 }],
    draw(ctx, lt, p, sc) {
      RL().landscape(ctx, { t: lt, horizon: 520, sun: false });
      RL().gapCloseup(ctx, { x: 540, y: 1000, s: 1.25, gap: 70, dim: lt > sc.wt('celah') - 0.1 ? 'CELAH' : null });
    },
  });
  S.scenes.push({
    id: 'every', trans: { type: 'pull', dur: 0.3 },
    text: 'kira-kira tiap 12 meter.',
    shots: () => [{ t: 0, x: 540, y: 1250, zoom: 1.05 }],
    draw(ctx, lt, p, sc) {
      RL().landscape(ctx, { t: lt });
      RL().trackSide(ctx, { y: TRACK_Y, scroll: 48, gap: 12 });
      const a = ease.outCubic(seg(lt, sc.wt('12') - 0.2, sc.wt('12') + 0.3));
      if (a > 0) {
        const y = TRACK_Y - 90;
        RL().arrow(ctx, 542, y, lerp(542, 344, a), y, { alpha: a }); RL().arrow(ctx, 542, y, lerp(542, 740, a), y, { alpha: a });
        root.D.label(ctx, '± 12 m', 542, y - 70, { size: 64, color: '#ffd23f', alpha: a, scale: 0.7 + 0.3 * a });
      }
    },
  });
  S.scenes.push({
    id: 'hate', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Masalahnya, penumpang benci bunyinya.',
    shots: (sc) => [{ t: 0, x: 540, y: 1150, zoom: 1.05, shake: 3 }, { t: sc.wt('benci') - 0.1, x: 400, y: 1250, zoom: 1.5, shake: 3 }],
    draw(ctx, lt) {
      const g = RL().coach(ctx, { t: lt });
      const tk = (lt % 0.5) < 0.12;
      const [ax, ay] = g.floorAt(0.25, 2.45), [bx, by] = g.floorAt(0.78, 2.25);
      char(ctx, { ...PASSENGER(21, '#5a6e9a'), x: ax, y: ay, s: 0.95, t: lt, expr: 'frown', armL: 2.85, armR: 2.85 });
      char(ctx, { ...PASSENGER(22, '#8a4a7a'), hat: 'bowler', x: bx, y: by, s: 0.85, t: lt, expr: 'angry', talk: true });
      if (tk) root.D.label(ctx, 'TEK!', 300 + (Math.floor(lt * 2) % 2) * 480, 900, { size: 66, color: '#fff3c4' });
    },
  });
  S.scenes.push({
    id: 'boss', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Jadi bayangkan seorang manajer memerintahkan: tutup semua celah!',
    shots: (sc) => [{ t: 0, x: 540, y: 1300, zoom: 1.0 }, { t: sc.wt('manajer') - 0.1, x: 340, y: 1250, zoom: 1.55 }, { t: sc.wt('tutup') - 0.1, x: 560, y: 1330, zoom: 1.15, shake: 4 }],
    draw(ctx, lt, p, sc) {
      RL().landscape(ctx, { t: lt });
      RL().trackSide(ctx, { y: TRACK_Y, gap: 12 });
      const yell = lt > sc.wt('tutup') - 0.15;
      char(ctx, { ...MANAGER, x: 300, y: 1720, s: 1.05, t: lt, expr: yell ? 'angry' : 'smirk', talk: lt > sc.wt('memerintahkan') - 0.1, armR: yell ? 1.6 : 0.4, point: yell ? 1 : 0, flush: yell ? 0.4 : 0 });
      char(ctx, { ...WORKER(31), x: 720, y: 1700, s: 0.9, t: lt, expr: yell ? 'shock' : 'neutral', armR: yell ? 2.7 : 0.2, look: -0.8 });
      char(ctx, { ...WORKER(32, '#5a6e4a'), x: 900, y: 1690, s: 0.85, t: lt, expr: yell ? 'worried' : 'neutral', look: -1 });
    },
  });
  S.scenes.push({
    id: 'weld', trans: { type: 'push', dur: 0.34, focus: [560, 1640] },
    text: 'Rel dilas jadi satu batang panjang, mulus tanpa sambungan.',
    shots: (sc) => [{ t: 0, x: 540, y: 980, zoom: 1.25 }, { t: sc.wt('mulus') - 0.1, x: 540, y: 980, zoom: 0.95 }],
    draw(ctx, lt, p, sc) {
      RL().landscape(ctx, { t: lt, horizon: 520, sun: false });
      const tw = sc.wt('dilas'), k = seg(lt, tw - 0.1, tw + 1.0);
      RL().gapCloseup(ctx, { x: 540, y: 1000, s: 1.25, gap: lerp(70, 0, k), joint: k < 0.5 });
      if (k > 0.98) { root.D.ell(ctx, 540, 960, 22, 120); root.D.fs(ctx, 'rgba(120,128,140,.6)', null); }
      RL().weldSparks(ctx, 540, 900, lt, clamp(Math.sin(Math.PI * k) * 1.3));
      const sw = seg(lt, sc.wt('mulus') - 0.1, sc.wt('mulus') + 0.6);
      if (sw > 0 && sw < 1) { const x = lerp(-200, 1300, sw); ctx.save(); ctx.globalCompositeOperation = 'lighter'; const gr = ctx.createLinearGradient(x - 120, 0, x + 120, 0); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.5, 'rgba(255,255,255,.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = gr; ctx.fillRect(x - 120, 860, 240, 240); ctx.restore(); }
    },
  });
  S.scenes.push({
    id: 'quiet', trans: { type: 'pull', dur: 0.32 },
    text: 'Kereta meluncur senyap,',
    shots: () => [{ t: 0, x: 540, y: 1320, zoom: 1.0 }],
    draw(ctx, lt) { sideShot(ctx, lt, { gap: 0 }); },
  });
  S.scenes.push({
    id: 'praise', trans: { type: 'fade', dur: 0.15 },
    text: 'dan si manajer panen pujian.',
    shots: () => [{ t: 0, x: 540, y: 960, zoom: 1.0, creep: 0.05 }],
    draw(ctx, lt) {
      RL().landscape(ctx, { t: lt });
      const k = ease.outCubic(seg(lt, 0, 0.5));
      RL().newspaper(ctx, { x: 540, y: 960, s: lerp(0.15, 1.15, k), rot: (1 - k) * 9.4 - 0.05, masthead: 'KABAR REL', headline: 'REL MULUS, PENUMPANG SENANG!',
        picture: (c) => { RL().train(c, { x: 200, y: 260, s: 0.9, t: 0, dist: 0, smoke: false, cars: 1, driver: false }); } });
      if (lt > 0.6) char(ctx, { ...MANAGER, x: 860, y: 1800, s: 0.9, t: lt, expr: 'smile', armL: 2.6, armR: -0.3 });
    },
  });
  S.scenes.push({
    id: 'summer', trans: { type: 'whipUp', dur: 0.34 },
    text: 'Sampai musim kemarau tiba.',
    shots: () => [{ t: 0, x: 600, y: 900, zoom: 1.0, creep: 0.05 }],
    light: { dx: -1, len: 0.25, alpha: 0.3, tint: '60,40,20', shade: '#e2c9a6' },
    draw(ctx, lt, p, sc) {
      const dry = ease.inOut(seg(lt, 0, sc.wt('kemarau') + 0.3));
      RL().landscape(ctx, { t: lt, dry, sunX: 800, sunY: 520 });
      RL().trackSide(ctx, { y: TRACK_Y, gap: 0, joints: false, heat: dry * 0.5 });
      RL().thermo(ctx, { x: 200, y: 1300, s: 1.0, value: lerp(0.3, 0.92, dry), text: `${Math.round(lerp(26, 41, dry))}°C` });
    },
  });
  S.scenes.push({
    id: 'expand', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Di bawah terik, setiap batang baja memanjang beberapa milimeter.',
    shots: (sc) => [{ t: 0, x: 540, y: 960, zoom: 1.0 }, { t: sc.wt('milimeter') - 0.1, x: 720, y: 1000, zoom: 1.35 }],
    draw(ctx, lt, p, sc) {
      blueprint(ctx);
      const k = ease.inOutCubic(seg(lt, sc.wt('memanjang') - 0.3, sc.wt('memanjang') + 0.8));
      RL().railBar(ctx, 160, lerp(840, 900, k), 960, { h: 90 });
      root.D.line(ctx, 840, 880, 840, 1050, 'rgba(255,215,106,.7)', 3);
      if (k > 0.05) { RL().arrow(ctx, 120, 960, lerp(120, 40, k), 960, { alpha: k }); RL().arrow(ctx, 920, 960, lerp(920, 1010, k), 960, { alpha: k }); }
      root.D.label(ctx, 'BAJA MEMUAI', 540, 700, { size: 56, color: '#9fd0ff', stroke: false, alpha: seg(lt, 0.1, 0.4) });
      root.D.label(ctx, '+4 mm', 880, 1120, { size: 54, color: '#ffd76a', alpha: seg(lt, sc.wt('milimeter') - 0.2, sc.wt('milimeter') + 0.2) });
      root.D.label(ctx, 'per 12 m, +30°C', 540, 1230, { size: 38, color: '#9fd0ff', stroke: false, alpha: seg(lt, sc.wt('milimeter'), sc.wt('milimeter') + 0.4) });
    },
  });
  const perspScene = (ctx, lt, amp, o = {}) => {
    RL().landscape(ctx, { t: lt, dry: 1, horizon: 980, sunX: 820, sunY: 440 });
    const pc = { ...PERSP, lat: kinkLat(amp, lt) };
    RL().trackPersp(ctx, { ...pc, gap: 0, heat: o.heat ?? 0.5 });
    if (o.stress) for (const d of [700, 1500, 2600]) { const [x, y] = RL().perspPoint(pc, d, 1); RL().stress(ctx, x, y - 30, lt, o.stress); }
    return pc;
  };
  S.scenes.push({
    id: 'push', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Tanpa celah, rel tak punya ruang. Saling dorong, berderit,',
    shots: (sc) => [{ t: 0, x: 540, y: 1150, zoom: 1.0 }, { t: sc.wt('dorong') - 0.1, x: 600, y: 1300, zoom: 1.35, shake: 2 }],
    draw(ctx, lt, p, sc) {
      perspScene(ctx, lt, 0, { stress: seg(lt, sc.wt('dorong') - 0.2, sc.wt('dorong') + 0.3) });
      root.D.label(ctx, 'KRIIIET', 760, 1150, { size: 56, color: '#fff3c4', alpha: seg(lt, sc.wt('berderit') - 0.1, sc.wt('berderit') + 0.2) });
    },
  });
  S.scenes.push({
    id: 'kink', trans: { type: 'cut' },
    text: 'lalu tiba-tiba *melengkung* ke samping seperti ular,',
    shots: (sc) => [{ t: 0, x: 600, y: 1300, zoom: 1.35, shake: 2 }, { t: sc.wt('melengkung') - 0.05, x: 540, y: 1250, zoom: 1.05, shake: 8, hop: 0.3 }],
    draw(ctx, lt, p, sc) {
      const a = ease.outElastic(seg(lt, sc.wt('melengkung') - 0.15, sc.wt('melengkung') + 0.9));
      perspScene(ctx, lt, 300 * a, { stress: 1 - a });
    },
  });
  S.scenes.push({
    id: 'train', trans: { type: 'cut' },
    text: 'tepat saat kereta datang!',
    shots: (sc) => [{ t: 0, x: 540, y: 1250, zoom: 1.05, shake: 3 }, { t: sc.wt('datang') - 0.05, x: 540, y: 1180, zoom: 1.3, shake: 9, hop: 0.3 }],
    draw(ctx, lt, p, sc) {
      const pc = perspScene(ctx, lt, 300);
      const k = ease.outCubic(seg(lt, 0, sc.wt('datang') + 0.4));
      const d = lerp(7000, 2150, k), [x, y, sc2] = RL().perspPoint(pc, d, 0);
      RL().trainFront(ctx, { x, y, s: sc2 * 3.2, t: lt, brake: lt > sc.wt('kereta') - 0.2 ? 1 : 0 });
    },
  });
  S.scenes.push({
    id: 'name', trans: { type: 'fade', dur: 0.15 },
    text: 'Insinyur menyebutnya *sun kink*.',
    say: 'Insinyur menyebutnya san kingk.', // phonetic spelling so the Indonesian voice says the English term as two words
    shots: () => [{ t: 0, x: 540, y: 1200, zoom: 1.1, creep: 0.05 }],
    draw(ctx, lt, p, sc) {
      perspScene(ctx, lt, 300, { heat: 0.3 });
      const a = ease.outBack(seg(lt, sc.wt('sun') - 0.15, sc.wt('sun') + 0.2));
      if (a > 0) {
        ctx.save(); ctx.translate(540, 760); ctx.scale(a, a);
        ctx.beginPath(); ctx.roundRect(-300, -90, 600, 180, 26); root.D.fs(ctx, 'rgba(27,26,47,.88)', '#0d0d12', 6);
        root.D.label(ctx, 'SUN KINK', 0, -18, { size: 84, color: '#ffd23f', stroke: false });
        root.D.label(ctx, '"lekukan matahari"', 0, 52, { size: 34, color: '#ffffff', stroke: false, weight: 700 });
        ctx.restore();
      }
    },
  });
  S.scenes.push({
    id: 'modern', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Rel modern memang dilas tanpa celah, tapi dipasang dalam keadaan *ditarik*,',
    shots: (sc) => [{ t: 0, x: 540, y: 960, zoom: 1.0 }, { t: sc.wt('ditarik') - 0.1, x: 540, y: 1000, zoom: 1.2 }],
    draw(ctx, lt, p, sc) {
      blueprint(ctx);
      const k = ease.inOutCubic(seg(lt, sc.wt('ditarik') - 0.2, sc.wt('ditarik') + 0.5));
      RL().railBar(ctx, lerp(150, 110, k), lerp(930, 970, k), 860, { h: 90 });
      for (const [x0, x1] of [[110, 20], [970, 1060]]) RL().arrow(ctx, lerp(x0, x0, k), 860, lerp(x0, x1, k), 860, { alpha: k, w: 14 });
      root.D.label(ctx, 'DITARIK', 540, 700, { size: 70, color: '#ffd76a', alpha: k, scale: 0.8 + 0.2 * k });
      RL().stressMeter(ctx, 540, 1350, 1.0, { value: lerp(0, -0.8, k) });
    },
  });
  S.scenes.push({
    id: 'zero', trans: { type: 'cut' },
    text: 'supaya saat memuai, tegangannya cuma kembali ke nol.',
    shots: (sc) => [{ t: 0, x: 540, y: 1000, zoom: 1.2 }, { t: sc.wt('nol') - 0.1, x: 540, y: 1280, zoom: 1.55 }],
    draw(ctx, lt, p, sc) {
      blueprint(ctx);
      const k = ease.inOutCubic(seg(lt, sc.wt('memuai') - 0.2, sc.wt('nol') + 0.1));
      RL().railBar(ctx, 110, 970, 860, { h: 90 });
      RL().stressMeter(ctx, 540, 1350, 1.0, { value: lerp(-0.8, 0, k) });
      RL().thermo(ctx, { x: 930, y: 1250, s: 0.6, value: lerp(0.3, 0.9, k) });
      const g = seg(lt, sc.wt('nol'), sc.wt('nol') + 0.3);
      if (g > 0 && root.D.lit) root.D.lit.bloom(ctx, 540, 1135, 160, { alpha: 0.6 * g, color: '120,255,150' });
    },
  });
  S.scenes.push({
    id: 'breathe', trans: { type: 'pull', dur: 0.34 },
    text: 'Jadi bunyi tek-tek itu adalah suara rel yang sedang *bernapas*.',
    // the train passes the joint, then cut to the joint itself, its gap slowly opening and closing
    shots: (sc) => [{ t: 0, x: 540, y: 1320, zoom: 1.0 }, { t: sc.wt('suara') - 0.05, x: 540, y: 1000, zoom: 1.05, hop: 0.01, sfx: false, creep: 0.06 }],
    draw(ctx, lt, p, sc) {
      const ts = sc.wt('suara') - 0.05;
      if (lt < ts) { sideShot(ctx, lt, { tek: true, trainX: lerp(640, 1500, seg(lt, 0, ts)) }); return; }
      RL().landscape(ctx, { t: lt, horizon: 520, sun: false });
      const breath = Math.sin((lt - ts) * 2.6);
      RL().gapCloseup(ctx, { x: 540, y: 1000, s: 1.25, gap: 46 + 22 * breath });
      const a = seg(lt, sc.wt('bernapas') - 0.1, sc.wt('bernapas') + 0.2);
      if (a > 0) { const L = 90 + 60 * (0.5 + 0.5 * breath); RL().arrow(ctx, 470, 800, 470 - L, 800, { alpha: a, w: 16 }); RL().arrow(ctx, 610, 800, 610 + L, 800, { alpha: a, w: 16 }); }
    },
  });

  // ---- sound: auto whoosh on hops/transitions + foley ----
  const clackGap = SEG / SPEED;
  S.sfx = [
    { scene: 'hook', at: 0, type: 'clacks', interval: clackGap, sceneDur: true },
    { scene: 'deliberate', at: 0, type: 'clacks', interval: clackGap, sceneDur: true },
    { scene: 'every', word: '12', type: 'pop' },
    { scene: 'hate', at: 0, type: 'clacks', interval: 0.5, sceneDur: true, gain: 1.2 },
    { scene: 'boss', word: 'tutup', type: 'thump' },
    { scene: 'weld', word: 'dilas', type: 'weld', dur: 1.1 },
    { scene: 'weld', word: 'mulus', type: 'chime' },
    { scene: 'praise', at: 0, type: 'whoosh' },
    { scene: 'summer', at: 0, type: 'cicada', sceneDur: true },
    { scene: 'expand', word: 'memanjang', type: 'creak', dur: 1.2 },
    { scene: 'push', word: 'dorong', type: 'creak', dur: 1.6, gain: 1.2 },
    { scene: 'kink', word: 'melengkung', type: 'boom' },
    { scene: 'kink', word: 'melengkung', type: 'creak', dur: 0.8 },
    { scene: 'train', at: 0, type: 'whistle' },
    { scene: 'train', word: 'kereta', type: 'screech', dur: 1.3 },
    { scene: 'name', word: 'sun', type: 'chime' },
    { scene: 'modern', word: 'ditarik', type: 'tick' },
    { scene: 'zero', word: 'nol', type: 'pop' },
    { scene: 'breathe', at: 0, type: 'clacks', interval: clackGap, dur: 1.6 },
  ];
  S.music.mood = { hook: 'light', deliberate: 'light', gap: 'calm', every: 'calm', hate: 'light', boss: 'light', weld: 'action', quiet: 'calm', praise: 'light', summer: 'tense', expand: 'tense', push: 'tense', kink: 'action', train: 'action', name: 'calm', modern: 'calm', zero: 'calm', breathe: 'light' };

  root.ENG.buildTimeline(S);
  root.STORY = S;
})(typeof window !== 'undefined' ? window : globalThis);
