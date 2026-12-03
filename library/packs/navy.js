/* library/packs/navy.js — catalog entries for src/packs/navy.js (impostor-id) */
(function (root) {
  const add = root.LIB.add; // add(cat, pack, name, code, view?, note?)
  const BG = "ctx.fillStyle = '#f3efe6'; ctx.fillRect(0, 0, 1080, 1920);\n";
  const CH = (o) => `D.char(ctx, { x: 540, y: 1700, s: 1, t, ${o} });`;
  // hats
  for (const h of ['navycap', 'sailor', 'surgeon', 'monk']) add('hat', 'navy', `hat: '${h}'`, CH(`hat: '${h}', expr: 'smile'`), null, "butuh pack 'navy'");
  // characters
  add('cast', 'navy', 'Demara, perwira (impostor)', CH("robe: '#1f2a44', trim: '#c9a227', hat: 'navycap', wide: true, seed: 131, expr: 'smug'"), null, 'resep karakter — salin objeknya');
  add('cast', 'navy', 'Dokter bedah + masker (impostor)', "const o = { x: 540, y: 1700, s: 1, t, robe: '#bfe0d6', trim: '#8fb8ac', hat: 'surgeon', wide: true, expr: 'determined' };\nD.char(ctx, o);\nD.navy.mask(ctx, o);", null, 'D.navy.mask menempel ke wajah via ENG.focus');
  add('cast', 'navy', 'Pelaut 1950-an (impostor)', CH("robe: '#f4f4f0', trim: '#1b2236', hat: 'sailor', expr: 'laugh', laugh: true"));
  // backgrounds
  add('bg', 'navy', 'laut + kapal perusak', "D.navy.sea(ctx, { t, horizon: 1050, storm: true });\nD.navy.destroyer(ctx, 560, 1260, 0.95, { t, rock: 1.2 });");
  add('bg', 'navy', 'ruang medis kapal', 'D.navy.sickbay(ctx, { t, floor: 1300 });');
  add('bg', 'navy', 'ruang tamu 1950-an', "D.navy.living(ctx, { t, floor: 1320 });\nD.navy.chair(ctx, 520, 1800, 1.1, {});");
  add('bg', 'navy', 'pangkalan AL', "D.navy.base(ctx, { t, sign: 'AL KANADA' });");
  // props
  add('prop', 'navy', 'kapal perusak 1950-an', BG + 'D.navy.destroyer(ctx, 540, 1100, 0.9, { t, rock: 0.8 });', [40, 560, 1000, 800]);
  add('prop', 'navy', 'buku kedokteran bercahaya', BG + 'D.navy.book(ctx, 540, 1150, 0.9, { t, glow: 1, flip: 3 });');
  add('prop', 'navy', 'nampan + peluru', BG + 'D.navy.tray(ctx, 540, 1100, 2, { bullet: (t % 2) / 1.2 });');
  add('prop', 'navy', 'ranjang pasien', BG + "D.navy.cot(ctx, 540, 1250, 1.2, { patient: (c) => D.navy.lying(c, 23, -150, 0.62, { robe: '#6a7a5a', trim: '#3a4a2a', t, expr: 'sleepy' }) });");
  add('prop', 'navy', 'kartu identitas dokter', BG + "D.navy.card(ctx, 540, 960, 1.1, { name: 'DR. JOSEPH CYR', photo: (c) => D.char(c, { x: 0, y: 60, s: 0.55, t, robe: '#f2f2ea', glasses: true, mustache: true, expr: 'smile', shadow: false }) });");
  add('prop', 'navy', 'koran 1950-an', BG + "D.navy.paper(ctx, { x: 540, y: 960, s: 0.95, headline: 'DOKTER KAPAL JADI PAHLAWAN!' });");
  add('prop', 'navy', 'poster film 1961', BG + "D.navy.poster(ctx, 540, 960, 0.95, { figure: (c) => D.char(c, { x: 0, y: 200, s: 0.8, t, robe: '#bfe0d6', hat: 'surgeon', wide: true, expr: 'smug', shadow: false }) });");
})(typeof window !== 'undefined' ? window : globalThis);
