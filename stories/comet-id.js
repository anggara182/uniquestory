/* =========================================================================
 * stories/comet-id.js — "Kenapa Jendela Pesawat Bulat" (style v2)
 * Facts: de Havilland Comet, first commercial jetliner (BOAC, 1952). Two broke
 * up in flight in Jan & Apr 1954; fleet grounded. RAE Farnborough tested a
 * whole fuselage (G-ALYU) in a water tank with repeated pressurisation; it
 * failed after 3,057 cycles, the crack starting at the corner of an opening.
 * Cause: metal fatigue from stress concentration at sharp corners → rounded
 * windows ever since. (No victims are shown; radar/newspaper language only.)
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, lerp, seg, ease } = root.ENG;
  const AP = () => root.D.plane;
  const char = (ctx, o) => root.D.char(ctx, o);
  const C = root.STYLE.cast;

  const S = {
    ...root.STYLE.base(),
    id: 'comet-id', lang: 'id', title: 'Kenapa Jendela Pesawat Bulat',
    packs: ['light', 'plane'], voMode: 'continuous', vo: root.VO && root.VO['comet-id'],
    caption: { mode: 'swap', size: 78, y: 0.7, lead: 0.13, chunk: 2, chunkChars: 14, stroke: 0.11, weight: 800 },
    transition: { type: 'fade', dur: 0.2 }, shotOpts: { creep: 0.035, hop: 0.6 }, autoWhoosh: true,
    fadeIn: 0.12, fadeOut: 0, vignette: 0.28,
    pacing: { voOffset: 0.12, cutLead: 0.08, endTail: 0.35 },
    light: { dx: 1, len: 0.45, alpha: 0.22, tint: '30,45,90', shade: '#c6cfe2' },
  };
  S.voice = { ...S.voice, speed: 1.2 };
  S.hype = { ...root.STYLE.hype }; // fast tempo x1.12, characters gesture/react on every word
  S.mix = { ...S.mix, compress: true, threshold: 0.2, ratio: 3 };
  const blueprint = (ctx) => { ctx.fillStyle = '#12243c'; ctx.fillRect(-400, -400, 1880, 2700); for (let x = -400; x < 1500; x += 60) root.D.line(ctx, x, -400, x, 2300, 'rgba(120,170,230,.1)', 2); for (let y = -400; y < 2300; y += 60) root.D.line(ctx, -400, y, 1500, y, 'rgba(120,170,230,.1)', 2); };
  const bob = (lt) => Math.sin(lt * 1.6) * 8;

  S.scenes.push({
    id: 'crash',
    text: 'Tahun 1954, pesawat jet tercanggih di dunia tiba-tiba *pecah* di udara.',
    shots: (sc) => [{ t: 0, x: 540, y: 1000, zoom: 1.0 }, { t: sc.wt('pecah') - 0.1, x: 620, y: 920, zoom: 1.7, shake: 7, hop: 0.3 }],
    draw(ctx, lt, p, sc) {
      AP().sky(ctx, { t: lt });
      const k = seg(lt, sc.wt('pecah') - 0.2, sc.wt('pecah') + 0.5);
      AP().jet(ctx, { x: 560, y: 960 + bob(lt), s: 1.05, round: 0.12, rot: -0.03 + k * 0.05, crack: k });
    },
    overlay(ctx, lt, p, sc) { const k = seg(lt, sc.wt('pecah') - 0.05, sc.wt('pecah') + 0.4); if (k > 0) root.D.lit.grade(ctx, '#ff3040', 0.3 * Math.sin(Math.PI * k), 'multiply'); },
  });
  S.scenes.push({
    id: 'name', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Namanya de Havilland Comet,',
    shots: () => [{ t: 0, x: 600, y: 960, zoom: 1.35, creep: 0.05 }],
    draw(ctx, lt) { AP().sky(ctx, { t: lt + 4 }); AP().jet(ctx, { x: 540, y: 980 + bob(lt), s: 1.1, round: 0.12, text: 'COMET' }); },
  });
  S.scenes.push({
    id: 'first', trans: { type: 'pull', dur: 0.32 },
    text: 'jet penumpang pertama di dunia.',
    shots: () => [{ t: 0, x: 540, y: 960, zoom: 1.0, creep: 0.04 }],
    draw(ctx, lt, p, sc) {
      AP().sky(ctx, { t: lt + 8, scroll: (lt + 8) * 420 });
      AP().jet(ctx, { x: 520 + lt * 20, y: 1050 - lt * 30, s: 0.7, round: 0.12, rot: -0.12 });
      root.D.label(ctx, '1952', 540, 560, { size: 90, color: '#ffd23f', alpha: seg(lt, 0.1, 0.4) });
      root.D.label(ctx, 'JET PENUMPANG PERTAMA', 540, 660, { size: 46, alpha: seg(lt, 0.3, 0.6) });
    },
  });
  S.scenes.push({
    id: 'windows', trans: { type: 'push', dur: 0.34, focus: [540, 960] },
    text: 'Terbang tinggi, cepat, dengan jendela kotak yang lebar.',
    shots: (sc) => [{ t: 0, x: 540, y: 960, zoom: 0.55 }, { t: sc.wt('jendela') - 0.15, x: 540, y: 960, zoom: 0.95 }],
    draw(ctx, lt) {
      ctx.fillStyle = '#d4dbe2'; ctx.fillRect(-1400, -800, 3900, 3600);
      for (let yy = -800; yy < 2800; yy += 120) root.D.line(ctx, -1400, yy, 2500, yy, 'rgba(27,26,47,.12)', 3);
      root.D.lit.patch(ctx, [[-600, 200], [900, 0], [1700, 1700], [-200, 2100]], { bars: 0, alpha: 0.15 });
      for (const x of [-340, 540, 1420]) AP().windowClose(ctx, x, 960, 1, { round: 0.05, bg: false });
    },
  });
  S.scenes.push({
    id: 'love', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Penumpang terpukau.',
    shots: () => [{ t: 0, x: 540, y: 1150, zoom: 1.05, creep: 0.05 }],
    draw(ctx, lt) {
      const g = AP().cabin(ctx, { t: lt, round: 0.05 });
      const [ax, ay] = g.floorAt(0.15, 2.5), [bx, by] = g.floorAt(0.85, 2.3);
      char(ctx, { robe: '#7a4a7a', trim: '#e8dcc0', hat: 'bowler', x: ax, y: ay, s: 0.95, t: lt, expr: 'smile', look: -1, lookY: -0.4, seed: 41 });
      char(ctx, { robe: '#3d7a6a', trim: '#e8dcc0', x: bx, y: by, s: 0.9, t: lt, expr: 'laugh', look: 1, lookY: -0.4, seed: 42 });
    },
  });
  const BLIPS = [[-0.4, -0.3], [0.35, 0.2], [0.1, -0.55], [-0.2, 0.45]];
  S.scenes.push({
    id: 'then', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Tapi dalam waktu tiga bulan,',
    shots: () => [{ t: 0, x: 540, y: 960, zoom: 1.0, creep: 0.05 }],
    draw(ctx, lt) { AP().radar(ctx, { t: lt, blips: BLIPS }); },
  });
  S.scenes.push({
    id: 'two', trans: { type: 'cut' },
    text: 'dua Comet hancur di langit, tanpa peringatan.',
    shots: (sc) => [{ t: 0, x: 540, y: 960, zoom: 1.05 }, { t: sc.wt('hancur') - 0.1, x: 420, y: 800, zoom: 1.5 }],
    draw(ctx, lt, p, sc) {
      const th = sc.wt('hancur');
      AP().radar(ctx, { t: lt + 3, blips: BLIPS, lost: [seg(lt, th - 0.2, th + 0.5), 0, seg(lt, th + 0.6, th + 1.3), 0] });
      root.D.label(ctx, 'JAN 1954', 540 - 0.4 * 380, 960 - 0.3 * 380 - 70, { size: 34, color: '#ff8a7a', alpha: seg(lt, th, th + 0.3) });
      root.D.label(ctx, 'APR 1954', 540 + 0.1 * 380, 960 - 0.55 * 380 - 70, { size: 34, color: '#ff8a7a', alpha: seg(lt, th + 0.8, th + 1.1) });
    },
  });
  S.scenes.push({
    id: 'grounded', trans: { type: 'whipDown', dur: 0.3 },
    text: 'Semua Comet langsung dilarang terbang.',
    shots: (sc) => [{ t: 0, x: 540, y: 1250, zoom: 1.0 }, { t: sc.wt('dilarang') - 0.15, x: 540, y: 1150, zoom: 1.15, shake: 4, hop: 0.3 }],
    draw(ctx) { AP().apron(ctx); },
    overlay(ctx, lt, p, sc) { AP().stamp(ctx, 540, 760, 1, 'DILARANG TERBANG', ease.outBack(seg(lt, sc.wt('dilarang') - 0.1, sc.wt('dilarang') + 0.2))); },
  });
  S.scenes.push({
    id: 'tank', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Para insinyur lalu merendam satu badan pesawat utuh di kolam raksasa,',
    shots: (sc) => [{ t: 0, x: 540, y: 1150, zoom: 1.0 }, { t: sc.wt('kolam') - 0.15, x: 540, y: 1200, zoom: 0.85 }],
    draw(ctx, lt) {
      AP().tank(ctx, { t: lt });
      char(ctx, { ...C.engineerAero, x: 220, y: 740, s: 0.62, t: lt, expr: 'neutral', look: 0.6, seed: 51 });
      char(ctx, { ...C.engineerAero, robe: '#d8d2c2', x: 880, y: 740, s: 0.6, t: lt, expr: 'worried', look: -0.6, seed: 52 });
    },
  });
  const cycles = (lt, sc, t0, t1, a, b) => lerp(a, b, ease.inOut(seg(lt, t0, t1)));
  S.scenes.push({
    id: 'pump', trans: { type: 'cut' },
    text: 'lalu memompanya berulang kali, seolah terbang ribuan kali.',
    shots: () => [{ t: 0, x: 540, y: 1150, zoom: 0.95, creep: 0.04 }],
    draw(ctx, lt) { AP().tank(ctx, { t: lt, pulse: Math.max(0, Math.sin(lt * 9)) }); },
    overlay(ctx, lt, p, sc) { AP().counter(ctx, 540, 360, 1, cycles(lt, sc, 0, sc.dur, 0, 2900), { text: 'SIKLUS TEKANAN' }); },
  });
  S.scenes.push({
    id: 'until', trans: { type: 'cut' },
    text: 'Sampai akhirnya…',
    shots: () => [{ t: 0, x: 540, y: 1000, zoom: 1.25, creep: 0.12 }],
    draw(ctx, lt) { AP().tank(ctx, { t: lt, pulse: Math.max(0, Math.sin(lt * 4)) }); },
    overlay(ctx, lt, p, sc) { AP().counter(ctx, 540, 360, 1.15, cycles(lt, sc, 0, sc.dur, 2900, 3056), { text: 'SIKLUS TEKANAN' }); },
  });
  S.scenes.push({
    id: 'krak', trans: { type: 'cut' },
    text: '*krak*.',
    shots: () => [{ t: 0, x: 540, y: 1000, zoom: 1.35, shake: 10 }],
    draw(ctx, lt) { AP().tank(ctx, { t: lt, pulse: 1 }); },
    overlay(ctx, lt) {
      AP().counter(ctx, 540, 360, 1.15, 3057, { text: 'SIKLUS TEKANAN', color: '#ffd23f' });
      const f = clamp(1 - lt / 0.3); if (f > 0) { ctx.fillStyle = `rgba(255,255,255,${0.7 * f})`; ctx.fillRect(0, 0, 1080, 1920); }
    },
  });
  S.scenes.push({
    id: 'corner', trans: { type: 'push', dur: 0.34, focus: [540, 1300] },
    text: 'Retakan muncul dari *sudut* sebuah jendela.',
    shots: (sc) => [{ t: 0, x: 540, y: 960, zoom: 0.9 }, { t: sc.wt('sudut') - 0.1, x: 760, y: 700, zoom: 1.5 }],
    draw(ctx, lt, p, sc) { AP().windowClose(ctx, 540, 1000, 1, { round: 0.05, crack: ease.outCubic(seg(lt, 0.1, sc.wt('sudut') + 0.5)), stress: 0.4 }); },
  });
  S.scenes.push({
    id: 'stress', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Sudut yang lancip ternyata memusatkan tekanan di satu titik,',
    shots: (sc) => [{ t: 0, x: 540, y: 960, zoom: 1.0 }, { t: sc.wt('titik') - 0.15, x: 700, y: 760, zoom: 1.6 }],
    draw(ctx, lt) { blueprint(ctx); AP().flow(ctx, 540, 960, 1.4, { round: 0 }); root.D.label(ctx, 'TEKANAN', 540, 420, { size: 52, color: '#9fd0ff', stroke: false }); },
  });
  S.scenes.push({
    id: 'fatigue', trans: { type: 'whipRight', dur: 0.3 },
    text: 'dan logam yang ditekuk ribuan kali lama-lama *lelah*, seperti klip kertas.',
    shots: (sc) => [{ t: 0, x: 540, y: 1000, zoom: 1.0 }, { t: sc.wt('klip') - 0.15, x: 540, y: 960, zoom: 1.3 }],
    draw(ctx, lt, p, sc) {
      ctx.fillStyle = '#e9e2d3'; ctx.fillRect(-400, -400, 1880, 2700);
      root.D.lit.patch(ctx, [[-200, 300], [800, 100], [1300, 1600], [0, 1900]], { bars: 3, alpha: 0.2 });
      const tb = sc.wt('lelah'), broken = seg(lt, tb, tb + 0.3);
      AP().clip(ctx, 540, 960, 2.2, { bend: broken ? 0 : Math.sin(lt * 14), broken, heat: seg(lt, 0.2, tb) });
      root.D.label(ctx, 'LELAH LOGAM', 540, 470, { size: 60, color: '#d0263c', alpha: seg(lt, tb, tb + 0.3) });
    },
  });
  S.scenes.push({
    id: 'round', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Sejak itu, jendela pesawat dibuat *membulat*,',
    shots: () => [{ t: 0, x: 540, y: 960, zoom: 1.0, creep: 0.04 }],
    draw(ctx, lt, p, sc) { blueprint(ctx); AP().flow(ctx, 540, 960, 1.4, { round: ease.inOutCubic(seg(lt, sc.wt('membulat') - 0.4, sc.wt('membulat') + 0.5)) }); },
  });
  S.scenes.push({
    id: 'even', trans: { type: 'cut' },
    text: 'supaya tekanannya menyebar rata.',
    shots: () => [{ t: 0, x: 540, y: 960, zoom: 1.05, creep: 0.05 }],
    draw(ctx, lt) { blueprint(ctx); AP().flow(ctx, 540, 960, 1.4, { round: 1 }); root.D.label(ctx, 'MENYEBAR RATA', 540, 420, { size: 52, color: '#7fe0a0', stroke: false, alpha: seg(lt, 0.1, 0.4) }); },
  });
  S.scenes.push({
    id: 'punch', trans: { type: 'push', dur: 0.34, focus: [540, 960] },
    text: 'Jadi jendela bulat itu bukan soal gaya. Itu pelajaran mahal dari langit.',
    shots: (sc) => [{ t: 0, x: 540, y: 1150, zoom: 1.05 }, { t: sc.wt('pelajaran') - 0.15, x: 260, y: 860, zoom: 1.6 }],
    draw(ctx, lt) {
      const g = AP().cabin(ctx, { t: lt, round: 1 });
      const [ax, ay] = g.floorAt(0.15, 2.5);
      char(ctx, { robe: '#5a6e9a', trim: '#e8dcc0', x: ax, y: ay, s: 0.95, t: lt, expr: 'calm', look: -1, lookY: -0.4, seed: 43 });
    },
  });

  S.sfx = [
    { t: 0, type: 'hum', dur: 'all', gain: 0.25 },
    { scene: 'crash', word: 'pecah', type: 'crumble' },
    { scene: 'first', at: 0.1, type: 'pop' },
    { scene: 'two', word: 'hancur', type: 'thump' },
    { scene: 'two', word: 'hancur', offset: 0.8, type: 'thump' },
    { scene: 'grounded', word: 'dilarang', type: 'thump' },
    { scene: 'pump', at: 0, type: 'steps', sceneDur: true, gain: 0.6 },
    { scene: 'until', at: 0, type: 'tick' },
    { scene: 'krak', at: 0, type: 'boom' },
    { scene: 'krak', at: 0, type: 'crumble', gain: 0.7 },
    { scene: 'corner', word: 'sudut', type: 'creak', dur: 0.7 },
    { scene: 'fatigue', word: 'lelah', type: 'clink' },
    { scene: 'round', word: 'membulat', type: 'chime' },
  ];
  S.music.mood = { crash: 'tense', name: 'light', first: 'light', windows: 'light', love: 'light', then: 'tense', two: 'tense', grounded: 'tense', tank: 'calm', pump: 'action', until: 'tense', krak: 'silent', corner: 'tense', stress: 'calm', fatigue: 'calm', round: 'light', even: 'light', punch: 'calm' };

  root.ENG.buildTimeline(S);
  root.STORY = S;
})(typeof window !== 'undefined' ? window : globalThis);
