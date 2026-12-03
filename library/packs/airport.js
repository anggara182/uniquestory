// library entries for packs/airport.js (Pria yang Tinggal 18 Tahun di Bandara)
(function (root) {
  const add = root.LIB.add; // add(cat, pack, name, code, view?, note?)
  add('bg', 'airport', 'terminal bandara 80-an', "D.airport.terminal(ctx, { t, floor: 1300, sign: 'TERMINAL 1' });", null, 'jendela besar, papan keberangkatan, pesawat lewat');
  add('bg', 'airport', 'terminal malam', "D.airport.terminal(ctx, { t, floor: 1300, night: true, board: false });");
  add('bg', 'airport', 'toilet bandara', 'D.airport.restroom(ctx, { t, floor: 1300, splash: 1 });');
  add('bg', 'airport', 'kafe bandara', 'D.airport.cafe(ctx, { t, floor: 1300 });');
  add('costar', 'airport', 'troli koper', "D.airport.cart(ctx, { x: 540, y: 1700, s: 1.3, t, expr: ['neutral', 'happy', 'sad', 'shock', 'worried', 'smug', 'sleepy'][Math.floor(t) % 7], roll: t * 2 });", null, 'expr berganti tiap detik');
  add('cast', 'airport', 'Nasseri (airport)', "D.char(ctx, { x: 540, y: 1700, s: 1, t, robe: '#7a6e5e', trim: '#4a3f33', mustache: true, expr: 'smile' });", null, 'resep karakter');
  add('cast', 'airport', 'Polisi perbatasan (airport)', "D.char(ctx, { x: 540, y: 1700, s: 1, t, robe: '#22304f', trim: '#c9ced6', hat: 'officer_fr', mustache: true, expr: 'frown' });");
  add('hat', 'airport', "hat: 'officer_fr'", "D.char(ctx, { x: 540, y: 1700, s: 1, t, hat: 'officer_fr', expr: 'smile' });", null, "butuh pack 'airport'");
  add('prop', 'airport', 'bangku merah + kardus', "ctx.fillStyle = '#f3efe6'; ctx.fillRect(0, 0, 1080, 1920);\nD.airport.bench(ctx, 500, 1250, 1, { boxes: 3, pillow: true });", [60, 640, 960, 700]);
  add('prop', 'airport', 'papan keberangkatan', "ctx.fillStyle = '#f3efe6'; ctx.fillRect(0, 0, 1080, 1920);\nD.airport.board(ctx, 540, 1000, 1.4, { t, flip: (t % 3) / 1.5 });");
  add('prop', 'airport', 'loket paspor', "ctx.fillStyle = '#f3efe6'; ctx.fillRect(0, 0, 1080, 1920);\nD.airport.booth(ctx, 540, 1300, 1, { inner: (c) => D.char(c, { x: 0, y: -40, s: 1, t, robe: '#22304f', hat: 'officer_fr', expr: 'frown' }) });");
  add('prop', 'airport', 'kamera film + clapper', "ctx.fillStyle = '#f3efe6'; ctx.fillRect(0, 0, 1080, 1920);\nD.airport.camera(ctx, 360, 1300, 1, { t });\nD.airport.clapper(ctx, 760, 900, 0.9, { clap: Math.abs(Math.sin(t * 2)) });");
  add('prop', 'airport', 'surat izin + stempel', "ctx.fillStyle = '#f3efe6'; ctx.fillRect(0, 0, 1080, 1920);\nD.airport.document(ctx, 540, 960, 0.95, { circle: (t % 2) > 1, pen: [-60, 200] });\nD.airport.stamp(ctx, 700, 1250, 0.6, 'KONON', { k: (t % 2) / 0.3 });");
  add('prop', 'airport', 'kalender tahun · jam · buku harian', "ctx.fillStyle = '#f3efe6'; ctx.fillRect(0, 0, 1080, 1920);\nD.airport.calendar(ctx, 330, 900, 0.8, { year: 1988 + Math.floor(t * 2) % 19, flip: (t * 2) % 1 });\nD.airport.clock(ctx, 800, 760, 110, { t, speed: 2 });\nD.airport.diary(ctx, 540, 1250, 0.7, { write: (t % 3) / 3 });");
})(typeof window !== 'undefined' ? window : globalThis);
