// asset-library entries for src/packs/alps.js (velcro-id)
(function (root) {
  const add = root.LIB.add; // add(cat, pack, name, code, view?, note?)
  const cyc = (list) => `[${list.map((x) => `'${x}'`).join(', ')}][Math.floor(t) % ${list.length}]`;
  const BG = "ctx.fillStyle = '#f3efe6'; ctx.fillRect(0, 0, 1080, 1920);\n";
  add('costar', 'alps', 'anjing berbulu biji', `D.alps.dog(ctx, { x: 470, y: 1700, s: 1.1, t, burrs: 0.7, wag: true, expr: ${cyc(['neutral', 'happy', 'smug', 'shock', 'grumpy', 'proud'])} });`, [190, 960, 700, 820], 'expr berganti tiap detik');
  add('costar', 'alps', 'biji tempel (burr)', `D.alps.burr(ctx, { x: 540, y: 1260, s: 2.2, t, expr: ${cyc(['grin', 'smug', 'laugh', 'shock', 'cry'])} });`, [140, 860, 800, 800]);
  add('rig', 'alps', 'burr menempel (stretch)', "D.alps.burr(ctx, { x: 340, y: 1260, s: 1.2, t, expr: 'laugh', stretch: [260 + Math.sin(t * 5) * 120, -60] });", [140, 860, 800, 800], 'o.stretch = tarikan saat dicabut');
  add('hat', 'alps', "hat: 'alpine'", "D.char(ctx, { x: 540, y: 1700, s: 1, t, hat: 'alpine', expr: 'smile', robe: '#3f5a7a', trim: '#c9a227', mustache: true });", [310, 1060, 460, 480], "butuh pack 'alps'");
  add('hat', 'alps', "hat: 'astro'", "D.char(ctx, { x: 540, y: 1700, s: 1, t, hat: 'astro', expr: 'laugh', robe: '#e8ecf2', trim: '#c8ccd4' });", [310, 1060, 460, 480], "butuh pack 'alps'");
  add('cast', 'alps', 'George de Mestral (velcro)', "D.char(ctx, { x: 540, y: 1700, s: 1, t, robe: '#3f5a7a', trim: '#c9a227', hat: 'alpine', mustache: true, expr: 'smile' });", null, 'resep karakter');
  add('bg', 'alps', 'padang Alpen', 'D.alps.meadow(ctx, { t, ground: 1250, burdock: [200, 1560, 1] });');
  add('bg', 'alps', 'bengkel tekstil', 'D.alps.workshop(ctx, { t, floor: 1300, table: [540, 1500] });');
  add('bg', 'alps', 'kapsul antariksa 1960-an', 'D.alps.capsule(ctx, { t });');
  add('prop', 'alps', 'pita perekat (buka-tutup)', BG + 'D.alps.strip(ctx, 540, 1000, 1.4, { open: Math.abs(Math.sin(t * 2)) });');
  add('prop', 'alps', 'kait vs serat (mikroskop)', BG + 'D.alps.zoom(ctx, 540, 960, { t, r: 360, catch: (t % 3) / 2 });');
  add('prop', 'alps', 'sepatu · tas · jaket', BG + 'D.alps.shoe(ctx, 300, 1080, 0.7, { open: Math.abs(Math.sin(t * 3)) * 0.6 });\nD.alps.bag(ctx, 800, 1120, 0.8, {});\nD.alps.jacket(ctx, 540, 860, 0.8);');
})(typeof window !== 'undefined' ? window : globalThis);
