/* library/packs/bubble.js — catalog entries for packs/bubble.js (newton-id) */
(function (root) {
  const add = root.LIB.add; // add(cat, pack, name, code, view?, note?)
  const BG = "ctx.fillStyle = '#f3efe6'; ctx.fillRect(0, 0, 1080, 1920);\n";
  add('costar', 'bubble', 'apel', "D.bubble.apple(ctx, { x: 540, y: 1700, s: 1.2, t, expr: ['neutral', 'smug', 'shock', 'laugh', 'worried', 'dizzy', 'wink'][Math.floor(t) % 7] });", null, 'expr berganti tiap detik');
  add('bg', 'bubble', 'kedai kopi Exchange Alley', "D.bubble.alley(ctx, { t, floor: 1300 });");
  add('bg', 'bubble', 'Royal Mint', "D.bubble.mint(ctx, { t, floor: 1300 });");
  add('bg', 'bubble', 'ruang kerja Newton', "D.bubble.study(ctx, { t, floor: 1300 });");
  add('bg', 'bubble', 'ruang kerja (malam)', "D.bubble.study(ctx, { t, floor: 1300, night: true, beam: 0 });");
  add('prop', 'bubble', 'grafik saham naik–anjlok', BG + "D.bubble.chart(ctx, 540, 960, 0.9, { p: (t % 4) / 4, rocket: true });", null, 'o.p 0..1 waktu; o.mark + markText');
  add('prop', 'bubble', 'gelembung (bisa pecah)', BG + "D.bubble.bubble(ctx, 540, 960, 300, { t, pop: Math.max(0, (t % 3) - 2) });");
  add('prop', 'bubble', 'sertifikat · koin · kantong', BG + "D.bubble.cert(ctx, 360, 900, 1, { rot: -0.1 });\nD.bubble.coins(ctx, 700, 1150, 1.4, { n: 16 });\nD.bubble.bag(ctx, 760, 900, 1);");
  add('prop', 'bubble', 'mesin cetak koin', BG + "D.bubble.press(ctx, 540, 1250, 1.2, { spin: t * 3 });");
  add('prop', 'bubble', 'prisma + pelangi', BG + "D.bubble.prism(ctx, 540, 1060, 1.6, { beam: 1 });");
  for (const h of ['periwig', 'tricorne2', 'mobcap']) add('hat', 'bubble', `hat: '${h}'`, `D.char(ctx, { x: 540, y: 1700, s: 1, t, hat: '${h}', expr: 'smile' });`, null, "butuh pack 'bubble'");
  add('cast', 'cast', 'Isaac Newton (newton)', "D.char(ctx, { x: 540, y: 1700, s: 1, t, robe: '#5a2a3a', trim: '#c9a227', hat: 'periwig', expr: 'smug' });", null, 'resep karakter — salin objeknya');
  add('cast', 'cast', 'Pelayan 1720 (newton)', "D.char(ctx, { x: 540, y: 1700, s: 1, t, robe: '#7a8aa0', trim: '#f4f0e6', hat: 'mobcap', expr: 'smile' });", null, 'resep karakter — salin objeknya');
})(typeof window !== 'undefined' ? window : globalThis);
