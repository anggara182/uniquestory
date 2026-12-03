(function (root) {
  const add = root.LIB.add; // add(cat, pack, name, code, view?, note?)
  add('costar', 'zoo', 'penguin raja', "D.zoo.penguin(ctx, { x: 540, y: 1700, s: 1.1, t, expr: ['neutral', 'happy', 'proud', 'smug', 'shock', 'determined', 'sleepy', 'cry', 'wink'][Math.floor(t) % 9] });", [190, 960, 700, 820], 'expr berganti tiap detik; D.zoo.focus(o) untuk framing');
  add('costar', 'zoo', 'penguin jenderal (hormat)', "D.zoo.penguin(ctx, { x: 540, y: 1700, s: 1.1, t, expr: 'proud', chest: 1, salute: (Math.sin(t * 2) + 1) / 2, hat: 'guard_no', sash: true, medal: true });", [190, 960, 700, 820], 'salute 0..1, chest, sash, medal');
  add('costar', 'zoo', 'penguin megal-megol', "D.zoo.penguin(ctx, { x: 540, y: 1700, s: 1.1, t, expr: 'happy', waddle: true, flapL: 0.9 + Math.sin(t * 10) * 0.4, flapR: 0.9 + Math.sin(t * 10 + 1) * 0.4 });", [190, 960, 700, 820], 'waddle + flapL/flapR');
  add('cast', 'zoo', 'Garda Raja Norwegia', "D.char(ctx, { x: 540, y: 1700, s: 1, t, robe: '#1c2436', trim: '#e8e4d8', hat: 'guard_no', mustache: true, expr: 'determined' });", null, 'resep karakter (penguin-id)');
  add('cast', 'zoo', 'Penjaga kebun binatang', "D.char(ctx, { x: 540, y: 1700, s: 1, t, robe: '#4f6b3a', trim: '#2f4a2a', hat: 'zookeeper', expr: 'smile' });", null, 'resep karakter');
  add('hat', 'zoo', "hat: 'guard_no'", "D.char(ctx, { x: 540, y: 1700, s: 1, t, hat: 'guard_no', expr: 'smile' });", null, "butuh pack 'zoo'");
  add('hat', 'zoo', "hat: 'zookeeper'", "D.char(ctx, { x: 540, y: 1700, s: 1, t, hat: 'zookeeper', expr: 'smile' });", null, "butuh pack 'zoo'");
  add('bg', 'zoo', 'kandang penguin', "D.zoo.enclosure(ctx, { t });");
  add('bg', 'zoo', 'Edinburgh Tattoo malam', "D.zoo.tattoo(ctx, { t });");
  add('bg', 'zoo', 'lapangan parade', "D.zoo.parade(ctx, { t });");
  add('prop', 'zoo', 'papan pangkat', "ctx.fillStyle = '#f3efe6'; ctx.fillRect(0, 0, 1080, 1920);\nconst R = [['VISEKORPORAL', 1, false], ['SERSAN', 3, false], ['GENERALMAJOR', 2, true]][Math.floor(t) % 3];\nD.zoo.rank(ctx, 540, 960, 1.2, { text: R[0], level: R[1], star: R[2] });");
  add('prop', 'zoo', 'patung perunggu', "ctx.fillStyle = '#f3efe6'; ctx.fillRect(0, 0, 1080, 1920);\nD.zoo.statue(ctx, 540, 1300, 0.95, { t });");
  add('prop', 'zoo', 'pedang · gulungan · kartu', "ctx.fillStyle = '#f3efe6'; ctx.fillRect(0, 0, 1080, 1920);\nD.zoo.sword(ctx, 300, 1150, 1, 0.3);\nD.zoo.scroll(ctx, 680, 900, 0.6, { open: Math.min(1, t % 3), title: 'KESATRIA', lines: ['SIR NILS OLAV'] });\nD.zoo.card(ctx, 640, 1250, 0.8, '2008');");
})(typeof window !== 'undefined' ? window : globalThis);
