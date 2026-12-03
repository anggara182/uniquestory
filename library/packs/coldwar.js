(function (root) {
  const add = root.LIB.add; // add(cat, pack, name, code, view?, note?)
  const cyc = (l) => `[${l.map((x) => `'${x}'`).join(', ')}][Math.floor(t) % ${l.length}]`;
  add('costar', 'coldwar', 'botol soda', `D.coldwar.soda(ctx, { x: 540, y: 1700, s: 1.1, t, expr: ${cyc(['neutral', 'smug', 'shock', 'laugh', 'proud', 'worried', 'determined', 'cry', 'wink'])} });`, [190, 960, 700, 820], 'expr berganti tiap detik');
  add('costar', 'coldwar', 'soda laksamana', "D.coldwar.soda(ctx, { x: 540, y: 1700, s: 1.1, t, expr: 'proud', hat: 'admiral_soda', salute: 1, fizz: 1 });", [190, 960, 700, 820], 'hat + salute + fizz');
  add('hat', 'coldwar', "hat: 'ushanka2'", "D.char(ctx, { x: 540, y: 1700, s: 1, t, hat: 'ushanka2', robe: '#4a5240', trim: '#1c1a20', expr: 'smile' });", null, "butuh pack 'coldwar'");
  add('hat', 'coldwar', "hat: 'exec'", "D.char(ctx, { x: 540, y: 1700, s: 1, t, hat: 'exec', robe: '#2f3440', trim: '#1c1a20', tie: '#c8243c', expr: 'smile' });", null, "butuh pack 'coldwar'");
  add('hat', 'coldwar', "hat: 'admiral_soda'", "D.char(ctx, { x: 540, y: 1700, s: 1, t, hat: 'admiral_soda', robe: '#1c2436', trim: '#f2c94c', expr: 'smile' });", null, "butuh pack 'coldwar'");
  add('cast', 'cast', 'Bos soda (pepsi)', "D.char(ctx, { x: 540, y: 1700, s: 1, t, robe: '#2f3440', trim: '#1c1a20', hat: 'exec', tie: '#c8243c', expr: 'smile' });", null, 'resep karakter — salin objeknya');
  add('cast', 'cast', 'Pejabat Soviet (pepsi)', "D.char(ctx, { x: 540, y: 1700, s: 1, t, robe: '#4a5240', trim: '#1c1a20', hat: 'ushanka2', mustache: true, tie: '#8a2a2a', wide: true, expr: 'smile' });", null, 'resep karakter — salin objeknya');
  add('bg', 'coldwar', 'pameran Moskow 1959', 'D.coldwar.pavilion(ctx, { t, ground: 1250 });');
  add('bg', 'coldwar', 'kantor Soviet', "D.coldwar.office(ctx, { t, side: 'su', floor: 1300, pins: true });");
  add('bg', 'coldwar', 'ruang perundingan', "D.coldwar.table(ctx, { t, floor: 1300, tableY: 1560 });");
  add('bg', 'coldwar', 'pelabuhan + armada', "D.coldwar.port(ctx, { t, horizon: 900 });\nD.coldwar.sub(ctx, 260, 1060, 0.5, { t });\nD.coldwar.warship(ctx, 700, 1200, 0.6, { t, kind: 'cruiser' });\nD.coldwar.dock(ctx, { ground: 1560 });");
  add('bg', 'coldwar', 'tempat potong kapal', 'D.coldwar.scrapyard(ctx, { t, ground: 1400 });');
  add('bg', 'coldwar', 'pabrik botol', 'D.coldwar.line(ctx, { t, y: 1480, speed: 1.5 });');
  add('prop', 'coldwar', 'kapal selam · kapal perang', "ctx.fillStyle = '#6f98b2'; ctx.fillRect(0, 0, 1080, 1920);\nD.coldwar.sub(ctx, 540, 900, 0.9, { t, surface: Math.min(1, (t % 3)) });\nD.coldwar.warship(ctx, 540, 1250, 0.8, { t, kind: ['cruiser', 'frigate', 'destroyer'][Math.floor(t) % 3] });", [40, 560, 1000, 900]);
  add('prop', 'coldwar', 'peti vodka · uang rubel', "ctx.fillStyle = '#f3efe6'; ctx.fillRect(0, 0, 1080, 1920);\nD.coldwar.crate(ctx, 330, 1150, 1);\nD.coldwar.rouble(ctx, 740, 950, 0.9, -0.1);\nD.coldwar.vodka(ctx, 760, 1350, 1);");
  add('prop', 'coldwar', 'kontrak · telepon · stempel', "ctx.fillStyle = '#f3efe6'; ctx.fillRect(0, 0, 1080, 1920);\nD.coldwar.contract(ctx, 380, 960, 0.7, { open: Math.min(1, t % 3), signed: (t % 3) / 3, seal: true });\nD.coldwar.phone(ctx, 780, 1150, 1.3);\nD.coldwar.stamp(ctx, 760, 800, 0.6, 'KONON', (t % 2) / 0.4);");
  add('prop', 'coldwar', 'bendera AS / Soviet', "ctx.fillStyle = '#f3efe6'; ctx.fillRect(0, 0, 1080, 1920);\nD.coldwar.flag(ctx, 330, 1250, 1.2, 'us', t);\nD.coldwar.flag(ctx, 690, 1250, 1.2, 'su', t);");
})(typeof window !== 'undefined' ? window : globalThis);
