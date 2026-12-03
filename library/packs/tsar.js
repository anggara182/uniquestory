/* library/packs/tsar.js — asset-library entries for src/packs/tsar.js (beard-id) */
(function (root) {
  'use strict';
  const add = root.LIB.add; // add(cat, pack, name, code, view?, note?)
  const BG = "ctx.fillStyle = '#f3efe6'; ctx.fillRect(0, 0, 1080, 1920);\n";
  const CH = (o) => `const ch = { x: 540, y: 1700, s: 1, t, ${o} };\nD.char(ctx, ch);`;

  // co-star: the beard
  add('costar', 'tsar', 'janggut (ekspresi)', `${CH("robe: '#8a2a3a', trim: '#e8c547', hat: 'boyar', wide: true, expr: 'smile'")}
D.tsar.beardOn(ctx, ch, { len: 1.2, color: '#6a4a2e', expr: ['calm', 'proud', 'shock', 'scared', 'cry', 'smug', 'angry', 'squint'][Math.floor(t) % 8], tremble: Math.floor(t) % 8 === 3 ? 1 : 0 });`, null, 'beardOn mengikuti jump/squash/lean/tilt karakter');
  add('costar', 'tsar', 'janggut kabur', "D.tsar.beard(ctx, { x: 540, y: 1250, s: 1.6, t, len: 1, color: '#a8522e', expr: 'scared', legs: true });", null, 'legs: true = lari setelah dicukur');
  add('costar', 'tsar', 'dagu dicukur', `${CH("robe: '#8a2a3a', trim: '#e8c547', hat: 'boyar', wide: true, expr: 'shock', flush: 1")}
const [hx, hy, hs] = D.tsar.head(ch); D.tsar.stubble(ctx, hx, hy, hs);`);

  // cast recipes
  add('cast', 'tsar', 'Tsar Pyotr (beard)', CH("robe: '#2f5a3a', trim: '#b8262e', hat: 'peter', mustache: true, expr: 'smug'"), null, 'resep karakter');
  add('cast', 'tsar', 'Boyar berjanggut (beard)', `${CH("robe: '#2a4a7a', trim: '#e8c547', hat: 'boyar', wide: true, expr: 'calm'")}\nD.tsar.beardOn(ctx, ch, { len: 1.3, color: '#a6a6a6', expr: 'proud' });`, null, 'resep karakter + janggut');
  add('cast', 'tsar', 'Pedagang Rusia (beard)', `${CH("robe: '#6a3a7a', trim: '#e8c547', hat: 'ushanka', wide: true, expr: 'smile'")}\nD.tsar.beardOn(ctx, ch, { len: 1.5, w: 1.15, color: '#a8522e', expr: 'smug' });`, null, 'resep karakter + janggut');

  // hats
  for (const h of ['boyar', 'peter', 'ushanka']) add('hat', 'tsar', `hat: '${h}'`, `D.char(ctx, { x: 540, y: 1700, s: 1, t, hat: '${h}', expr: 'smile' });`, [310, 1000, 460, 540], "butuh pack 'tsar'");

  // backgrounds
  add('bg', 'tsar', 'Moskwa bersalju', 'D.tsar.moscow(ctx, { t, ground: 1250 });');
  add('bg', 'tsar', 'aula Kremlin', 'D.tsar.hall(ctx, { t, floor: 1300 });');
  add('bg', 'tsar', 'galangan kapal Belanda', 'D.tsar.shipyard(ctx, { t });');

  // props
  add('prop', 'tsar', 'pisau cukur raksasa', BG + 'D.tsar.razor(ctx, 640, 980, 1.6, { open: Math.abs(Math.sin(t)), gleam: true, t, rot: -0.3 });');
  add('prop', 'tsar', 'koin pajak janggut', BG + "D.tsar.token(ctx, 540, 960, 2, { side: 0, spin: (t % 3) / 1.5, text: ['JANGGUT', '= BEBAN', 'TAK', 'PERLU'] });", null, 'side 0 relief janggut, side 1 tulisan; spin membalik');
  add('prop', 'tsar', 'meja pemungut pajak', BG + 'D.tsar.desk(ctx, 540, 1080, 1, { t, coins: 3 + Math.floor(t) % 4 });');
  add('prop', 'tsar', 'ukaz (dekret)', BG + "D.tsar.ukaz(ctx, 540, 960, 1, { open: Math.min(1, t % 3), title: 'UKAZ 1705', lines: ['PAJAK', 'JANGGUT'] });");
  add('prop', 'tsar', 'gerbang kota', BG + 'D.tsar.gate(ctx, 540, 1320, 0.9, { open: (Math.sin(t) + 1) / 2, t });', [80, 560, 920, 860]);
})(typeof window !== 'undefined' ? window : globalThis);
