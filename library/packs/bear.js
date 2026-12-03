// asset-library entries for packs/bear.js (Wojtek, WWII soldier bear)
(function (root) {
  const add = root.LIB.add; // add(cat, pack, name, code, view?, note?)
  const cyc = (list) => `[${list.map((x) => `'${x}'`).join(', ')}][Math.floor(t) % ${list.length}]`;
  add('costar', 'bear', 'beruang Wojtek', `D.bear.bear(ctx, { x: 540, y: 1720, s: 0.9, t, expr: ${cyc(['neutral', 'happy', 'laugh', 'shock', 'sad', 'smug', 'determined', 'love'])} });`, [190, 960, 700, 820], 'expr berganti tiap detik; focus: D.bear.focus(o, "head"|"body")');
  add('costar', 'bear', 'anak beruang + botol susu', "D.bear.bear(ctx, { x: 540, y: 1720, s: 1.5, cub: true, t, bottle: 'milk', expr: 'love' });", [190, 960, 700, 820], 'cub: true = anak beruang (kepala lebih besar)');
  add('costar', 'bear', 'prajurit beruang (hormat)', "D.bear.bear(ctx, { x: 540, y: 1720, s: 0.9, t, salute: true, hat: 'beret_pl', patch: true, expr: 'smug' });", [190, 960, 700, 820]);
  add('rig', 'bear', 'beruang angkut peti', "D.bear.bear(ctx, { x: 540, y: 1760, s: 0.8, t, walk: true, crate: true, hat: 'beret_pl', expr: 'determined' });", [190, 960, 700, 820], 'crate: true mengangkat peti di atas kepala');
  add('cast', 'bear', 'Prajurit Polandia (wojtek)', "D.char(ctx, { x: 540, y: 1700, s: 1, t, robe: '#8a8458', trim: '#5f5a3a', hat: 'beret_pl', expr: 'smile' });", null, 'resep karakter — salin objeknya');
  add('hat', 'bear', "hat: 'beret_pl'", "D.char(ctx, { x: 540, y: 1700, s: 1, t, hat: 'beret_pl', expr: 'smile' });", null, "butuh pack 'bear'");
  add('hat', 'bear', "hat: 'helmet_brodie'", "D.char(ctx, { x: 540, y: 1700, s: 1, t, hat: 'helmet_brodie', expr: 'smile' });", null, "butuh pack 'bear'");
  add('hat', 'bear', "hat: 'zookeeper'", "D.char(ctx, { x: 540, y: 1700, s: 1, t, hat: 'zookeeper', expr: 'smile' });", null, "butuh pack 'bear'");
  add('bg', 'bear', 'jalan gunung Iran 1942', 'D.bear.persia(ctx, { t, trucks: true });');
  add('bg', 'bear', 'kamp tentara', 'D.bear.camp(ctx, { t });');
  add('bg', 'bear', 'dermaga + kapal pasukan', 'D.bear.dock(ctx, { t });');
  add('bg', 'bear', 'bukit Monte Cassino', 'D.bear.cassino(ctx, { t, trucks: true });');
  add('bg', 'bear', 'kebun binatang Skotlandia', 'D.bear.zoo(ctx, { t });');
  const BG = "ctx.fillStyle = '#f3efe6'; ctx.fillRect(0, 0, 1080, 1920);\n";
  add('prop', 'bear', 'buku gaji + cap kaki', BG + 'D.bear.paybook(ctx, 540, 960, 1, { stamp: (t % 3) / 1.5 });');
  add('prop', 'bear', 'lambang beruang & peluru', BG + 'D.bear.emblem(ctx, 540, 960, 300, { t });');
  add('prop', 'bear', 'peti amunisi · botol · truk', BG + "D.bear.crate(ctx, 330, 1150, 1.1);\nD.bear.bottle(ctx, 640, 1250, 1.4, 'milk');\nD.bear.bottle(ctx, 780, 1250, 1.4, 'beer');\nD.bear.truck(ctx, 540, 900, 0.8, { t, bounce: true });");
  add('prop', 'bear', 'pancuran kamp', BG + 'D.bear.shower(ctx, 520, 1330, 0.85, { t });');
  add('prop', 'bear', 'surat larangan + cap', BG + "D.bear.papers(ctx, 540, 960, 1, { title: 'PERATURAN KAPAL', lines: ['TIDAK BOLEH', 'BAWA BINATANG'], stamp: Math.min(1, (t % 3) / 1.5) });");
})(typeof window !== 'undefined' ? window : globalThis);
