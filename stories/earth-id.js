/* =========================================================================
 * stories/earth-id.js — "Mengukur Bumi Pakai Tongkat" (style v2)
 * Facts: Eratosthenes (c. 240 BC), head of the Library of Alexandria. At Syene
 * (Aswan) at noon on the summer solstice the sun lit the bottom of a well (no
 * shadow); at Alexandria a vertical gnomon cast a shadow of ~7.2° = 1/50 of a
 * circle. Distance ~5,000 stadia (traditionally paced — told as "konon").
 * 5,000 × 50 = 250,000 stadia, remarkably close to the real ~40,000 km.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, lerp, seg, ease } = root.ENG;
  const EG = () => root.D.egypt;
  const char = (ctx, o) => root.D.char(ctx, o);
  const ERA = { ...root.STYLE.cast.ancient, seed: 81 };

  const S = {
    ...root.STYLE.base(),
    id: 'earth-id', lang: 'id', title: 'Mengukur Bumi Pakai Tongkat',
    packs: ['light', 'egypt'], voMode: 'continuous', vo: root.VO && root.VO['earth-id'],
    caption: { mode: 'swap', size: 78, y: 0.7, lead: 0.13, chunk: 2, chunkChars: 14, stroke: 0.11, weight: 800 },
    transition: { type: 'fade', dur: 0.2 }, shotOpts: { creep: 0.035, hop: 0.6 }, autoWhoosh: true,
    fadeIn: 0.12, fadeOut: 0, vignette: 0.28,
    pacing: { voOffset: 0.12, cutLead: 0.08, endTail: 0.35 },
    light: { dx: 1, len: 0.5, alpha: 0.26, tint: '70,45,20', shade: '#e5cfac' },
  };
  S.voice = { ...S.voice, speed: 1.2 };
  S.hype = { ...root.STYLE.hype }; // fast tempo x1.12, characters gesture/react on every word
  S.mix = { ...S.mix, compress: true, threshold: 0.2, ratio: 3 };
  const blueprint = (ctx) => { ctx.fillStyle = '#12243c'; ctx.fillRect(-400, -400, 1880, 2700); for (let x = -400; x < 1500; x += 60) root.D.line(ctx, x, -400, x, 2300, 'rgba(120,170,230,.1)', 2); for (let y = -400; y < 2300; y += 60) root.D.line(ctx, -400, y, 1500, y, 'rgba(120,170,230,.1)', 2); };
  const GROUND = 1560;

  S.scenes.push({
    id: 'hook',
    text: 'Lebih dari dua ribu tahun lalu, seseorang mengukur keliling seluruh Bumi… cuma pakai *tongkat*.',
    shots: (sc) => [{ t: 0, x: 540, y: 1100, zoom: 1.0 }, { t: sc.wt('tongkat') - 0.15, x: 660, y: 1300, zoom: 1.6 }],
    draw(ctx, lt) {
      EG().desert(ctx, { t: lt, horizon: 1250 });
      EG().stick(ctx, 660, GROUND, 1, { ang: 0.4, h: 420 });
      char(ctx, { ...ERA, x: 380, y: GROUND + 40, s: 1.0, t: lt, expr: 'smirk', look: 0.6, armR: 1.1, point: 1 });
    },
  });
  S.scenes.push({
    id: 'name', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Namanya Eratosthenes, kepala perpustakaan Aleksandria.',
    shots: (sc) => [{ t: 0, x: 540, y: 1150, zoom: 1.35 }, { t: sc.wt('perpustakaan') - 0.15, x: 540, y: 960, zoom: 1.0 }],
    draw(ctx, lt) { EG().library(ctx); char(ctx, { ...ERA, x: 540, y: 1700, s: 1.05, t: lt, expr: 'smile', armL: 0.5 }); },
  });
  S.scenes.push({
    id: 'note', trans: { type: 'push', dur: 0.34, focus: [540, 1300] },
    text: 'Suatu hari, dia membaca catatan aneh:',
    shots: () => [{ t: 0, x: 540, y: 960, zoom: 1.0, creep: 0.05 }],
    draw(ctx, lt, p, sc) {
      EG().library(ctx);
      ctx.fillStyle = 'rgba(40,25,10,.35)'; ctx.fillRect(-400, -400, 1880, 2700);
      EG().scroll(ctx, 540, 940, 1.2, { open: ease.outCubic(seg(lt, 0, 0.6)), lines: [['SYENE', 64, '#8a2a1a'], ['TENGAH HARI', 40], ['MATAHARI', 40], ['TEPAT DI ATAS', 40], ['TANPA BAYANGAN', 44, '#8a2a1a']] });
    },
  });
  S.scenes.push({
    id: 'well', trans: { type: 'whipDown', dur: 0.3 },
    text: 'di kota Syene, pada tengah hari tanggal tertentu, matahari bersinar *tepat* ke dasar sumur.',
    shots: (sc) => [{ t: 0, x: 540, y: 860, zoom: 1.0 }, { t: sc.wt('tepat') - 0.15, x: 540, y: 1330, zoom: 1.25 }],
    draw(ctx, lt, p, sc) {
      EG().desert(ctx, { t: lt, horizon: 640, sunX: 540, sunY: 230, pyramids: false });
      EG().well(ctx, 540, 760, 0.8, { t: lt, sun: ease.inOut(seg(lt, sc.wt('tepat') - 0.3, sc.wt('tepat') + 0.4)) });
      root.D.label(ctx, 'SYENE', 540, 560, { size: 54, color: '#ffffff' });
    },
  });
  S.scenes.push({
    id: 'noshadow', trans: { type: 'pull', dur: 0.32 },
    text: 'Tidak ada bayangan sama sekali.',
    shots: () => [{ t: 0, x: 540, y: 1250, zoom: 1.2, creep: 0.05 }],
    light: { dx: 1, len: 0.02, alpha: 0.3, tint: '70,45,20', shade: '#e5cfac' },
    draw(ctx, lt) {
      EG().desert(ctx, { t: lt, horizon: 1250, sunX: 540, sunY: 300 });
      EG().stick(ctx, 600, GROUND, 1, { ang: 0, h: 420 });
      root.D.label(ctx, 'SYENE · 0°', 600, 1020, { size: 50, color: '#ffffff' });
    },
  });
  S.scenes.push({
    id: 'alex', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Tapi di Aleksandria, di hari dan jam yang sama, tongkat tegak tetap punya bayangan.',
    shots: (sc) => [{ t: 0, x: 540, y: 1150, zoom: 1.0 }, { t: sc.wt('bayangan') - 0.15, x: 700, y: 1480, zoom: 1.5 }],
    draw(ctx, lt, p, sc) {
      EG().desert(ctx, { t: lt, horizon: 1250, sunX: 380, sunY: 300, pyramids: false, nile: true });
      const a = ease.outCubic(seg(lt, sc.wt('bayangan') - 0.3, sc.wt('bayangan') + 0.3));
      EG().stick(ctx, 600, GROUND, 1, { ang: 0.42 * a, h: 420 }); // shadow exaggerated for readability
      root.D.label(ctx, 'ALEKSANDRIA', 600, 1020, { size: 50, color: '#ffffff' });
    },
  });
  S.scenes.push({
    id: 'flat', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Kalau Bumi datar, bayangannya harusnya sama.',
    shots: () => [{ t: 0, x: 540, y: 1000, zoom: 1.0, creep: 0.04 }],
    draw(ctx, lt, p, sc) { blueprint(ctx); EG().flat(ctx, 540, 1150, 820, { equal: lt > sc.wt('sama') - 0.15 }); root.D.label(ctx, 'BUMI DATAR?', 540, 460, { size: 60, color: '#9fd0ff', stroke: false }); },
  });
  S.scenes.push({
    id: 'curved', trans: { type: 'cut' },
    text: 'Artinya, permukaan Bumi *melengkung*.',
    shots: (sc) => [{ t: 0, x: 540, y: 1000, zoom: 1.0 }, { t: sc.wt('melengkung') - 0.15, x: 540, y: 1100, zoom: 0.85 }],
    draw(ctx, lt, p, sc) { blueprint(ctx); EG().earth(ctx, 540, 1250, 420, { p: 0, labelA: 'SYENE', labelB: 'ALEKSANDRIA' }); },
  });
  S.scenes.push({
    id: 'angle', trans: { type: 'cut' },
    text: 'Dia mengukur sudut bayangan itu: sekitar tujuh derajat,',
    shots: (sc) => [{ t: 0, x: 540, y: 1100, zoom: 0.85 }, { t: sc.wt('tujuh') - 0.15, x: 520, y: 1020, zoom: 1.5 }],
    draw(ctx, lt, p, sc) { blueprint(ctx); EG().earth(ctx, 540, 1250, 420, { p: seg(lt, 0.2, sc.wt('tujuh') + 0.3), labelA: 'SYENE', labelB: 'ALEKSANDRIA', angleText: '≈ 7,2°' }); },
  });
  S.scenes.push({
    id: 'fifty', trans: { type: 'pull', dur: 0.3 },
    text: 'atau seperlima puluh lingkaran penuh.',
    shots: () => [{ t: 0, x: 540, y: 1000, zoom: 1.0, creep: 0.04 }],
    draw(ctx, lt, p, sc) { blueprint(ctx); EG().pie(ctx, 540, 960, 360, { n: 50, p: seg(lt, 0, 0.8), highlight: seg(lt, 0.6, 1.0), text: '1 / 50' }); },
  });
  S.scenes.push({
    id: 'walk', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Jarak kedua kota, konon diukur dengan langkah kaki:',
    shots: () => [{ t: 0, x: 520, y: 1000, zoom: 1.0, creep: 0.03 }],
    draw(ctx, lt, p, sc) { const q = seg(lt, 0, sc.dur + 1.5) * 0.6; EG().map(ctx, { t: lt, route: q, walker: q, steps: q * 1.3e6 }); },
  });
  S.scenes.push({
    id: 'dist', trans: { type: 'cut' },
    text: 'sekitar lima ribu stadia.',
    shots: () => [{ t: 0, x: 520, y: 1000, zoom: 1.0, creep: 0.05 }],
    draw(ctx, lt, p, sc) {
      const q = lerp(0.6 * seg(sc.dur, 0, sc.dur), 1, ease.outCubic(seg(lt, 0, 0.6)));
      EG().map(ctx, { t: lt, route: q, walker: q, steps: 1.3e6 * q });
      const a = ease.outBack(seg(lt, sc.wt('lima') - 0.15, sc.wt('lima') + 0.2));
      if (a > 0) root.D.label(ctx, '≈ 5.000 STADIA', 700, 900, { size: 64, color: '#c8243c', scale: a, alpha: clamp(a) });
    },
  });
  S.scenes.push({
    id: 'math', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Lima ribu dikali lima puluh…',
    shots: () => [{ t: 0, x: 540, y: 960, zoom: 1.0, creep: 0.06 }],
    draw(ctx, lt, p, sc) {
      blueprint(ctx);
      root.D.label(ctx, '5.000', 540, 760, { size: 120, color: '#ffffff', alpha: seg(lt, 0, 0.25) });
      root.D.label(ctx, '× 50', 540, 940, { size: 120, color: '#ffd76a', alpha: seg(lt, sc.wt('dikali') - 0.1, sc.wt('dikali') + 0.2) });
    },
  });
  S.scenes.push({
    id: 'result', trans: { type: 'cut' },
    text: 'dua ratus lima puluh ribu stadia.',
    shots: () => [{ t: 0, x: 540, y: 1000, zoom: 1.05, creep: 0.06 }],
    draw(ctx, lt) {
      blueprint(ctx);
      root.D.label(ctx, '5.000 × 50', 540, 760, { size: 90, color: '#9fd0ff', stroke: false });
      const a = ease.outBack(seg(lt, 0.1, 0.5));
      root.D.label(ctx, '= 250.000', 540, 960, { size: 130, color: '#ffd76a', scale: a, alpha: clamp(a) });
      root.D.label(ctx, 'STADIA', 540, 1100, { size: 60, color: '#ffffff', alpha: seg(lt, 0.4, 0.7) });
    },
  });
  S.scenes.push({
    id: 'real', trans: { type: 'pull', dur: 0.32 },
    text: 'Hasil itu sangat dekat dengan keliling Bumi sebenarnya, sekitar *empat puluh ribu* kilometer.',
    shots: (sc) => [{ t: 0, x: 540, y: 960, zoom: 1.0 }, { t: sc.wt('empat') - 0.15, x: 540, y: 820, zoom: 1.15 }],
    draw(ctx, lt, p, sc) {
      ctx.fillStyle = '#0b1530'; ctx.fillRect(-400, -400, 1880, 2700);
      root.D.stars(ctx, lt, 90, 3, 2300);
      EG().globe(ctx, 540, 960, 340, { t: lt, ring: seg(lt, sc.wt('keliling') - 0.2, sc.wt('empat') + 0.6) });
      const a = ease.outBack(seg(lt, sc.wt('empat') - 0.15, sc.wt('empat') + 0.25));
      if (a > 0) root.D.label(ctx, '≈ 40.000 km', 540, 500, { size: 84, color: '#ffd23f', scale: a, alpha: clamp(a) });
    },
  });
  S.scenes.push({
    id: 'punch', trans: { type: 'whipDown', dur: 0.32 },
    text: 'Dia mengukur seluruh planet, tanpa pernah meninggalkan Mesir.',
    shots: (sc) => [{ t: 0, x: 540, y: 1100, zoom: 1.0 }, { t: sc.wt('mesir') - 0.15, x: 480, y: 1250, zoom: 1.4 }],
    light: { dx: 1, len: 0.9, alpha: 0.3, tint: '70,30,30', shade: '#e8c0a8' },
    draw(ctx, lt) {
      EG().desert(ctx, { t: lt, horizon: 1250, sunX: 240, sunY: 900 });
      ctx.fillStyle = 'rgba(255,120,60,.18)'; ctx.fillRect(-400, -400, 1880, 2700);
      EG().stick(ctx, 700, GROUND, 1, { ang: 1.1, h: 420 });
      char(ctx, { ...ERA, x: 420, y: GROUND + 40, s: 1.0, t: lt, expr: 'smile', look: 0.7, armL: -0.3, armR: -0.3 });
    },
  });

  S.sfx = [
    { scene: 'hook', word: 'tongkat', type: 'pop' },
    { scene: 'note', at: 0, type: 'brush', dur: 0.5, gain: 0.7 },
    { scene: 'well', word: 'tepat', type: 'chime' },
    { scene: 'alex', word: 'bayangan', type: 'whoosh', gain: 0.5 },
    { scene: 'flat', word: 'sama', type: 'pop' },
    { scene: 'curved', word: 'melengkung', type: 'chime' },
    { scene: 'angle', word: 'tujuh', type: 'pop' },
    { scene: 'fifty', at: 0, type: 'pops', dur: 0.8, gain: 0.5 },
    { scene: 'walk', at: 0.1, type: 'steps', sceneDur: true, gain: 0.6 },
    { scene: 'dist', word: 'lima', type: 'thump' },
    { scene: 'math', word: 'dikali', type: 'tick' },
    { scene: 'result', at: 0.1, type: 'chime' },
    { scene: 'real', word: 'empat', type: 'gong', gain: 0.6 },
  ];
  S.music.mood = { hook: 'light', name: 'light', note: 'calm', well: 'calm', noshadow: 'calm', alex: 'tense', flat: 'tense', curved: 'light', angle: 'calm', fifty: 'calm', walk: 'light', dist: 'light', math: 'tense', result: 'action', real: 'light', punch: 'calm' };

  root.ENG.buildTimeline(S);
  root.STORY = S;
})(typeof window !== 'undefined' ? window : globalThis);
