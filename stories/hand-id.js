/* =========================================================================
 * stories/hand-id.js — "Dokter yang Dianggap Gila karena Cuci Tangan" (v2)
 * Facts: Vienna General Hospital, 1847. First obstetric clinic (doctors &
 * students, who also did autopsies) had maternal mortality ~10%; the second
 * clinic (midwives) far lower; women begged not to be admitted to the first.
 * Ignaz Semmelweis required hand-washing in chlorinated lime solution
 * (calcium hypochlorite ≈ "kaporit"); mortality fell to ~1–2%. Colleagues
 * rejected it; his post was not renewed; ridiculed; died 1865. Germ theory
 * was accepted later. Deaths are shown as pictograms only.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, lerp, seg, ease } = root.ENG;
  const PR = () => root.D.prison, HS = () => root.D.hospital;
  const char = (ctx, o) => root.D.char(ctx, o);
  const C = root.STYLE.cast;
  const SEMMEL = { ...C.doctor1800, beard: false, robe: '#3a3a44', seed: 61 };
  const DOC = (seed, o = {}) => ({ ...C.doctor1800, seed, ...o });
  const WARD = { colors: { back: '#d5e5dc', side: '#c2d8cc', floor: '#bdb5a6', ceil: '#eef2ef', brick: 'rgba(40,70,60,.10)' }, window: { x: 600, y: 720, w: 200, h: 150, bars: 3 }, light: { dx: -0.25 } };

  const S = {
    ...root.STYLE.base(),
    id: 'hand-id', lang: 'id', title: 'Dokter yang Dianggap Gila karena Cuci Tangan',
    packs: ['light', 'prison', 'hospital'], voMode: 'continuous', vo: root.VO && root.VO['hand-id'],
    caption: { mode: 'swap', size: 78, y: 0.7, lead: 0.13, chunk: 2, chunkChars: 14, stroke: 0.11, weight: 800 },
    transition: { type: 'fade', dur: 0.2 }, shotOpts: { creep: 0.035, hop: 0.6 }, autoWhoosh: true,
    fadeIn: 0.12, fadeOut: 0, vignette: 0.3,
    pacing: { voOffset: 0.12, cutLead: 0.08, endTail: 0.35 },
    light: { dx: 1, len: 0.45, alpha: 0.24, tint: '30,45,70', shade: '#c9d4d0' },
  };
  S.voice = { ...S.voice, speed: 1.2 };
  S.hype = { ...root.STYLE.hype }; // fast tempo x1.12, characters gesture/react on every word
  S.mix = { ...S.mix, compress: true, threshold: 0.2, ratio: 3 };
  const paper = (ctx) => { ctx.fillStyle = '#efe7d6'; ctx.fillRect(-400, -400, 3200, 2700); for (let y = -400; y < 2300; y += 54) root.D.line(ctx, -400, y, 2800, y, 'rgba(60,40,20,.06)', 3); };
  const ward = (ctx, beds = true, o = {}) => {
    const g = PR().room(ctx, { ...WARD, ...o });
    if (beds) for (const [u, m] of [[0.12, 1.45], [0.88, 1.45], [0.06, 2.0], [0.94, 2.0]]) { const [x, y] = g.floorAt(u, m); HS().bed(ctx, x, y, 0.45 * m, { seed: Math.round(u * 10 + m) }); }
    return g;
  };

  S.scenes.push({
    id: 'two',
    text: 'Tahun 1847, sebuah rumah sakit di Wina punya dua ruang bersalin.',
    shots: (sc) => [{ t: 0, x: 540, y: 1000, zoom: 1.0 }, { t: sc.wt('ruang') - 0.15, x: 330, y: 1060, zoom: 1.5 }],
    draw(ctx) { PR().corridor(ctx, { labels: ['RUANG 1', 'RUANG 2', ''], sign: 'BERSALIN' }); },
  });
  const GRID1 = { x: 160, y: 760 }, GRID2 = { x: 1300, y: 640 };
  const grids = (ctx, lt, sc, show2) => {
    paper(ctx);
    root.D.label(ctx, 'RUANG 1', 360, 560, { size: 60, color: '#1b1a2f', stroke: false });
    HS().people(ctx, GRID1.x, GRID1.y, 10, 5, { p: seg(lt, 0, 0.8), grey: lt > 1.0 ? new Set([7]) : new Set(), size: 72 });
    root.D.label(ctx, '1 : 10', 360, 1150, { size: 86, color: '#d0263c', alpha: seg(lt, 1.0, 1.3) });
    if (show2 != null) {
      root.D.label(ctx, 'RUANG 2', 1600, 460, { size: 60, color: '#1b1a2f', stroke: false });
      HS().people(ctx, GRID2.x, GRID2.y, 30, 6, { p: show2, grey: show2 > 0.9 ? new Set([22]) : new Set(), size: 64, color: '#9fd7c0' });
    }
  };
  S.scenes.push({
    id: 'first', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Di ruang pertama, satu dari sepuluh ibu meninggal.',
    shots: () => [{ t: 0, x: 380, y: 900, zoom: 1.15, creep: 0.04 }],
    draw(ctx, lt, p, sc) { grids(ctx, lt, sc); },
  });
  S.scenes.push({
    id: 'second', trans: { type: 'cut' },
    text: 'Di ruang kedua, jauh lebih sedikit.',
    shots: (sc) => [{ t: 0, x: 380, y: 900, zoom: 1.15 }, { t: 0.05, x: 1600, y: 900, zoom: 1.15, hop: 0.55 }],
    draw(ctx, lt, p, sc) { grids(ctx, 3 + lt, sc, seg(lt, 0.3, 1.4)); },
  });
  S.scenes.push({
    id: 'beg', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Para ibu sampai memohon agar tidak dimasukkan ke ruang pertama.',
    shots: (sc) => [{ t: 0, x: 540, y: 1100, zoom: 1.05 }, { t: sc.wt('memohon') - 0.15, x: 380, y: 1250, zoom: 1.55 }],
    draw(ctx, lt) {
      const g = ward(ctx);
      const [ax, ay] = g.floorAt(0.3, 2.5), [bx, by] = g.floorAt(0.72, 2.5);
      char(ctx, { robe: '#c27ba0', trim: '#f2e4d0', x: ax, y: ay, s: 0.98, t: lt, expr: 'worried', armL: -0.55, armR: -0.55, look: 0.7, seed: 71, sweat: 0.6 });
      char(ctx, { ...C.midwife, x: bx, y: by, s: 0.95, t: lt, expr: 'worried', look: -0.7, seed: 72 });
    },
  });
  S.scenes.push({
    id: 'doc', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Seorang dokter muda, Ignaz Semmelweis, mencari penyebabnya.',
    shots: (sc) => [{ t: 0, x: 540, y: 1040, zoom: 1.0 }, { t: sc.wt('semmelweis') - 0.1, x: 540, y: 1230, zoom: 1.6 }],
    draw(ctx, lt, p, sc) {
      const g = PR().corridor(ctx, { labels: ['RUANG 1', 'RUANG 2', ''], sign: 'BERSALIN' });
      const [x, y] = g.floorAt(0.5, 2.55);
      char(ctx, { ...SEMMEL, x, y, s: 1.0, t: lt, expr: 'neutral', look: 0.4, lookY: -0.5, armR: -0.55 });
      const q = seg(lt, sc.wt('mencari') - 0.2, sc.wt('mencari') + 0.3);
      if (q > 0) root.D.label(ctx, '?', x + 150, y - 560, { size: 110, color: '#ffd23f', scale: ease.outBack(q), alpha: q });
    },
  });
  S.scenes.push({
    id: 'same', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Makanannya sama. Udaranya sama. Ranjangnya pun sama.',
    shots: () => [{ t: 0, x: 540, y: 960, zoom: 1.0, creep: 0.04 }],
    draw(ctx, lt, p, sc) {
      paper(ctx);
      root.D.label(ctx, 'RUANG 1', 300, 560, { size: 50, color: '#1b1a2f', stroke: false });
      root.D.label(ctx, 'RUANG 2', 780, 560, { size: 50, color: '#1b1a2f', stroke: false });
      [['MAKANAN', 'makanannya'], ['UDARA', 'udaranya'], ['RANJANG', 'ranjangnya']].forEach(([txt, w], i) => {
        const a = ease.outBack(seg(lt, sc.wt(w) - 0.1, sc.wt(w) + 0.25)), y = 760 + i * 220;
        if (a <= 0) return;
        root.D.label(ctx, txt, 300, y, { size: 46, color: '#1b1a2f', stroke: false, alpha: clamp(a) });
        root.D.label(ctx, txt, 780, y, { size: 46, color: '#1b1a2f', stroke: false, alpha: clamp(a) });
        root.D.label(ctx, '=', 540, y, { size: 90, color: '#2f8a5a', scale: a, alpha: clamp(a) });
      });
    },
  });
  S.scenes.push({
    id: 'diff', trans: { type: 'pull', dur: 0.32 },
    text: 'Bedanya cuma satu: ruang pertama ditangani para dokter,',
    shots: (sc) => [{ t: 0, x: 540, y: 1100, zoom: 1.0 }, { t: sc.wt('dokter') - 0.15, x: 540, y: 1260, zoom: 1.45 }],
    draw(ctx, lt) {
      const g = ward(ctx);
      [[0.3, 2.45, 81], [0.52, 2.6, 82], [0.74, 2.45, 83]].forEach(([u, m, seed]) => { const [x, y] = g.floorAt(u, m); char(ctx, { ...DOC(seed), x, y, s: 0.38 * m, t: lt, expr: 'neutral', look: (u - 0.5) * -2 }); });
    },
  });
  S.scenes.push({
    id: 'autopsy', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'yang datang langsung dari ruang *otopsi*.',
    shots: (sc) => [{ t: 0, x: 540, y: 1040, zoom: 1.0 }, { t: sc.wt('otopsi') - 0.15, x: 300, y: 1050, zoom: 1.55 }],
    draw(ctx, lt, p, sc) {
      const g = PR().corridor(ctx, { open: 0, openAmt: 1, labels: ['OTOPSI', 'RUANG 1', ''], sign: 'BLOK B' });
      const k = seg(lt, 0, sc.dur);
      [[0, 81], [1, 82]].forEach(([i, seed]) => {
        const [x, y] = g.floorAt(lerp(0.1, 0.45, k) + i * 0.18, lerp(1.6, 2.3, k) + i * 0.2);
        char(ctx, { ...DOC(seed), x, y, s: lerp(0.62, 0.86, k) + i * 0.06, t: lt, walk: 1, expr: 'neutral', look: 0.5 });
        for (let j = 0; j < 6; j++) { const q = (lt * 0.9 + j / 6) % 1; root.D.ell(ctx, x - 60 - q * 140, y - 230 + Math.sin(j + lt * 4) * 20, 7, 5); root.D.fs(ctx, `rgba(90,170,70,${0.8 * (1 - q)})`, null); }
      });
    },
  });
  S.scenes.push({
    id: 'rule', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Semmelweis lalu membuat satu aturan:',
    shots: (sc) => [{ t: 0, x: 540, y: 1100, zoom: 1.05 }, { t: sc.wt('aturan') - 0.15, x: 700, y: 1180, zoom: 1.45 }],
    draw(ctx, lt) {
      const g = ward(ctx, true);
      const [bx, by] = g.floorAt(0.78, 2.5); HS().basin(ctx, bx, by, 0.9, { t: lt });
      const [x, y] = g.floorAt(0.35, 2.55);
      char(ctx, { ...SEMMEL, x, y, s: 1.0, t: lt, expr: 'smirk', armR: 1.4, point: 1, look: 0.6, talk: true });
    },
  });
  S.scenes.push({
    id: 'wash', trans: { type: 'push', dur: 0.34, focus: [700, 1250] },
    text: 'sebelum menyentuh pasien, cuci tangan pakai larutan *kaporit*.',
    shots: (sc) => [{ t: 0, x: 540, y: 1000, zoom: 1.0 }, { t: sc.wt('kaporit') - 0.15, x: 540, y: 980, zoom: 1.2 }],
    draw(ctx, lt, p, sc) {
      ctx.fillStyle = '#d5e5dc'; ctx.fillRect(-400, -400, 1880, 2700);
      root.D.lit.patch(ctx, [[-300, 200], [900, 0], [1400, 1800], [0, 2100]], { bars: 3, alpha: 0.2 });
      HS().hands(ctx, 540, 1150, 1.5, { t: lt, wash: seg(lt, sc.wt('cuci') - 0.1, sc.wt('kaporit') + 0.6) });
      const a = ease.outBack(seg(lt, sc.wt('kaporit') - 0.15, sc.wt('kaporit') + 0.2));
      if (a > 0) root.D.label(ctx, 'KAPORIT', 540, 520, { size: 92, color: '#2f8a5a', scale: a, alpha: clamp(a) });
    },
  });
  S.scenes.push({
    id: 'offended', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Para dokter tersinggung. “Tangan dokter itu bersih!”',
    shots: (sc) => [{ t: 0, x: 540, y: 1100, zoom: 1.0 }, { t: sc.wt('tangan') - 0.15, x: 330, y: 1240, zoom: 1.6, shake: 3 }],
    draw(ctx, lt, p, sc) {
      const g = PR().corridor(ctx, { labels: ['RUANG 1', 'RUANG 2', ''], sign: 'BERSALIN' });
      const yell = lt > sc.wt('tangan') - 0.2;
      const [ax, ay] = g.floorAt(0.25, 2.6), [bx, by] = g.floorAt(0.78, 2.6);
      char(ctx, { ...DOC(84), x: ax, y: ay, s: 1.0, t: lt, expr: 'angry', flush: 0.5, talk: yell, armR: 1.45, point: 1, look: 0.7 });
      char(ctx, { ...SEMMEL, x: bx, y: by, s: 0.95, t: lt, expr: 'worried', look: -0.8 });
    },
  });
  const VALUES = [0.88, 0.95, 0.82, 0.9, 0.86, 0.2, 0.12, 0.1, 0.13, 0.09, 0.11];
  S.scenes.push({
    id: 'months', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Tapi dalam beberapa bulan,',
    shots: () => [{ t: 0, x: 540, y: 980, zoom: 1.05, creep: 0.04 }],
    draw(ctx, lt, p, sc) { paper(ctx); HS().chart(ctx, { values: VALUES, p: lerp(0.1, 0.45, seg(lt, 0, sc.dur)), mark: 4.5, markText: 'CUCI TANGAN', title: 'KEMATIAN IBU · RUANG 1', labels: [['10%', 0, VALUES[0], seg(lt, 0, 0.3)]] }); },
  });
  S.scenes.push({
    id: 'drop', trans: { type: 'cut' },
    text: 'angka kematian anjlok, dari sepuluh persen jadi sekitar *satu* persen.',
    shots: (sc) => [{ t: 0, x: 540, y: 980, zoom: 1.05 }, { t: sc.wt('satu') - 0.15, x: 760, y: 1150, zoom: 1.45 }],
    draw(ctx, lt, p, sc) { paper(ctx); HS().chart(ctx, { values: VALUES, p: lerp(0.45, 1, ease.inOut(seg(lt, 0, sc.wt('satu')))), mark: 4.5, markText: 'CUCI TANGAN', title: 'KEMATIAN IBU · RUANG 1', labels: [['10%', 0, VALUES[0], 1], ['±1%', 9, VALUES[9], seg(lt, sc.wt('satu') - 0.1, sc.wt('satu') + 0.2)]] }); },
  });
  S.scenes.push({
    id: 'hero', trans: { type: 'pull', dur: 0.32 },
    text: 'Harusnya dia jadi pahlawan.',
    shots: () => [{ t: 0, x: 540, y: 1150, zoom: 1.2, creep: 0.05 }],
    draw(ctx, lt) {
      const g = ward(ctx, true);
      const [x, y] = g.floorAt(0.5, 2.55);
      root.D.lit.bloom(ctx, x, y - 300, 420, { alpha: 0.5 });
      char(ctx, { ...SEMMEL, x, y, s: 1.0, t: lt, expr: 'smile', armL: 2.5, armR: 2.5 });
      for (let k = 0; k < 14; k++) { const q = (lt * 0.6 + k / 14) % 1; root.D.ell(ctx, x + Math.sin(k * 2.3) * 300, y - 900 + q * 700, 9, 14, k); root.D.fs(ctx, ['#ffd23f', '#f3a3c8', '#9fd7c0'][k % 3], null); }
    },
  });
  S.scenes.push({
    id: 'refuse', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Tapi para dokter menolak percaya, tangan merekalah penyebabnya.',
    shots: (sc) => [{ t: 0, x: 540, y: 1100, zoom: 1.0 }, { t: sc.wt('tangan') - 0.15, x: 540, y: 1240, zoom: 1.4 }],
    draw(ctx, lt) {
      const g = PR().corridor(ctx, { labels: ['RUANG 1', 'RUANG 2', ''], sign: 'BERSALIN' });
      [[0.2, 2.5, 85], [0.5, 2.7, 86], [0.8, 2.5, 87]].forEach(([u, m, seed]) => { const [x, y] = g.floorAt(u, m); char(ctx, { ...DOC(seed), x, y, s: 0.38 * m, t: lt, expr: 'sneer', armL: -0.5, armR: -0.5, tilt: Math.sin(lt * 5 + seed) * 0.12 }); });
    },
  });
  S.scenes.push({
    id: 'fired', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Kontraknya tidak diperpanjang, dan dia dicap *gila*.',
    shots: (sc) => [{ t: 0, x: 540, y: 980, zoom: 1.0 }, { t: sc.wt('gila') - 0.15, x: 540, y: 900, zoom: 1.2, shake: 4, hop: 0.3 }],
    draw(ctx, lt) {
      paper(ctx);
      ctx.beginPath(); ctx.rect(240, 420, 600, 760); root.D.fs(ctx, '#fbf8f0', '#1b1a2f', 6);
      root.D.label(ctx, 'KONTRAK', 540, 520, { size: 60, color: '#1b1a2f', stroke: false });
      for (let k = 0; k < 9; k++) root.D.line(ctx, 300, 620 + k * 52, k % 3 === 2 ? 640 : 780, 620 + k * 52, 'rgba(27,26,47,.3)', 8);
      char(ctx, { ...SEMMEL, x: 860, y: 1820, s: 0.95, t: lt, expr: 'worried', look: -0.6 });
    },
    overlay(ctx, lt, p, sc) { HS().stamp(ctx, 540, 860, 1.1, 'GILA', ease.outBack(seg(lt, sc.wt('gila') - 0.1, sc.wt('gila') + 0.2))); },
  });
  S.scenes.push({
    id: 'germs', trans: { type: 'push', dur: 0.34, focus: [540, 900] },
    text: 'Dia meninggal tahun 1865. Baru belakangan dunia sadar: penyebabnya *kuman* yang tak terlihat.',
    shots: (sc) => [{ t: 0, x: 540, y: 960, zoom: 0.9 }, { t: sc.wt('kuman') - 0.15, x: 540, y: 960, zoom: 1.3 }],
    draw(ctx, lt, p, sc) {
      HS().microscope(ctx, 540, 960, 430, { t: lt });
      root.D.label(ctx, '1865', 540, 400, { size: 80, color: '#ffffff', alpha: 1 - seg(lt, sc.wt('baru') - 0.2, sc.wt('baru') + 0.2) });
      root.D.label(ctx, 'KUMAN', 540, 1500, { size: 80, color: '#a6d27a', alpha: seg(lt, sc.wt('kuman') - 0.1, sc.wt('kuman') + 0.3) });
    },
  });
  S.scenes.push({
    id: 'punch', trans: { type: 'pull', dur: 0.34 },
    text: 'Sekarang, cuci tangan adalah hal pertama yang diajarkan di rumah sakit. Dan orang pertama yang menyuruhnya, dulu dianggap gila.',
    shots: (sc) => [{ t: 0, x: 540, y: 1050, zoom: 1.0 }, { t: sc.wt('dan') - 0.1, x: 640, y: 1020, zoom: 1.25 }],
    draw(ctx, lt, p, sc) {
      const g = ward(ctx, false, { colors: { back: '#e3efe9', side: '#d0e3da', floor: '#c9c4b8', ceil: '#f4f7f5', brick: 'rgba(40,70,60,.06)' } });
      HS().sign(ctx, 540, 860, 0.9, [['CUCI TANGAN', 64], ['SEBELUM MENYENTUH PASIEN', 30]]);
      const [bx, by] = g.floorAt(0.5, 2.0); HS().basin(ctx, bx, by, 0.8, { t: lt, label: 'SABUN' });
      const [x, y] = g.floorAt(0.7, 2.6);
      char(ctx, { ...SEMMEL, x, y, s: 0.95, t: lt, expr: lt > sc.wt('dianggap') - 0.2 ? 'smile' : 'calm', look: -0.7 });
    },
  });

  S.sfx = [
    { t: 0, type: 'hum', dur: 'all', gain: 0.2 },
    { scene: 'first', at: 1.0, type: 'thump', gain: 0.7 },
    { scene: 'second', at: 0.3, type: 'pops', dur: 1.0, gain: 0.6 },
    { scene: 'same', word: 'makanannya', type: 'pop' },
    { scene: 'same', word: 'udaranya', type: 'pop' },
    { scene: 'same', word: 'ranjangnya', type: 'pop' },
    { scene: 'autopsy', at: 0.1, type: 'steps', sceneDur: true, gain: 0.7 },
    { scene: 'wash', word: 'cuci', type: 'pour', dur: 1.4, gain: 0.8 },
    { scene: 'offended', word: 'tangan', type: 'thump' },
    { scene: 'drop', word: 'satu', type: 'chime' },
    { scene: 'hero', at: 0, type: 'chime' },
    { scene: 'fired', word: 'gila', type: 'thump' },
    { scene: 'germs', word: 'kuman', type: 'boing', gain: 0.5 },
  ];
  S.music.mood = { two: 'calm', first: 'tense', second: 'calm', beg: 'tense', doc: 'light', same: 'light', diff: 'tense', autopsy: 'tense', rule: 'light', wash: 'light', offended: 'action', months: 'calm', drop: 'light', hero: 'light', refuse: 'tense', fired: 'tense', germs: 'calm', punch: 'calm' };

  root.ENG.buildTimeline(S);
  root.STORY = S;
})(typeof window !== 'undefined' ? window : globalThis);
